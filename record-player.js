const deck = document.querySelector(".hero-art");
const sound = document.querySelector("#deck-sound");
let context;
let track;
let backward;
let output;
let player;
let startedAt;
let position = 0;
let dragging = false;
let lastX;

function makeTrack() {
  const beat = 60 / 116;
  const frames = Math.round(beat * 16 * context.sampleRate);
  const buffer = context.createBuffer(1, frames, context.sampleRate);
  const data = buffer.getChannelData(0);
  const bass = [110, 130.81, 146.83, 98];
  for (let i = 0; i < frames; i++) {
    const t = i / context.sampleRate;
    const pulse = t % beat;
    const eighth = t % (beat / 2);
    const root = bass[Math.floor(t / (beat * 4)) % bass.length];
    const kick = Math.sin(2 * Math.PI * (48 * pulse + 4 * (1 - Math.exp(-32 * pulse)))) * Math.exp(-20 * pulse);
    const shaker = (Math.random() * 2 - 1) * Math.exp(-55 * eighth);
    const groove = Math.sin(2 * Math.PI * root * eighth) * Math.exp(-10 * eighth);
    const chord = [2, 2.4, 3].reduce((sum, harmonic) => sum + Math.sin(2 * Math.PI * root * harmonic * eighth), 0);
    data[i] = (0.46 * kick + 0.11 * shaker + 0.23 * groove + 0.045 * chord * Math.exp(-14 * eighth))
      * Math.min(1, i / 120, (frames - i - 1) / 120);
  }
  return buffer;
}

function play() {
  if (!track || player || dragging) return;
  player = context.createBufferSource();
  player.buffer = track;
  player.loop = true;
  player.connect(output);
  startedAt = context.currentTime;
  player.start(0, position);
}

function pause() {
  if (!player) return;
  position = (position + context.currentTime - startedAt) % track.duration;
  player.stop();
  player = undefined;
}

sound.addEventListener("click", async () => {
  if (track) {
    pause();
    dragging = false;
    track = undefined;
    sound.disabled = true;
    await context.close();
    sound.disabled = false;
    sound.textContent = "Enable record sound";
    return;
  }
  sound.disabled = true;
  try {
    context = new AudioContext();
    await context.resume();
    output = context.createGain();
    output.gain.value = 0.42;
    output.connect(context.destination);
    track = makeTrack();
    backward = context.createBuffer(1, track.length, track.sampleRate);
    backward.copyToChannel(track.getChannelData(0).slice().reverse(), 0);
    position = 0;
    sound.textContent = "Mute record";
    play();
  } catch {
    sound.textContent = "Retry record sound";
  } finally {
    sound.disabled = false;
  }
});

deck.addEventListener("pointerenter", play);
deck.addEventListener("pointerleave", pause);
deck.addEventListener("pointerdown", (event) => {
  if (!track || !event.isPrimary || event.button !== 0) return;
  pause();
  dragging = true;
  lastX = event.clientX;
  deck.setPointerCapture(event.pointerId);
});

deck.addEventListener("pointermove", (event) => {
  if (!dragging || !event.isPrimary) return;
  const delta = event.clientX - lastX;
  if (Math.abs(delta) < 2) return;
  lastX = event.clientX;
  position = ((position + delta * 0.004) % track.duration + track.duration) % track.duration;
  const grain = context.createBufferSource();
  const envelope = context.createGain();
  const now = context.currentTime;
  grain.buffer = delta > 0 ? track : backward;
  grain.loop = true;
  grain.playbackRate.value = Math.min(2.6, 0.55 + Math.abs(delta) / 16);
  envelope.gain.setValueAtTime(0, now);
  envelope.gain.linearRampToValueAtTime(0.23, now + 0.008);
  envelope.gain.linearRampToValueAtTime(0, now + 0.065);
  grain.connect(envelope).connect(output);
  grain.start(now, delta > 0 ? position : (track.duration - position) % track.duration);
  grain.stop(now + 0.07);
});

deck.addEventListener("lostpointercapture", () => {
  dragging = false;
  if (deck.matches(":hover")) play();
});
