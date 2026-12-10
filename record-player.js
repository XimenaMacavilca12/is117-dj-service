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
let lastMove;
let nextScratch = 0;
let muted = false;
let filter;
let vinyl;
const discs = [...deck.querySelectorAll('.disc')];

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
  if (muted || context?.state !== 'running' || !track || player || dragging) return;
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

function prepareAudio() {
  if (context) return;
  context = new AudioContext();
  output = context.createGain();
  output.gain.value = 0.42;
  output.connect(context.destination);
  track = makeTrack();
  backward = context.createBuffer(1, track.length, track.sampleRate);
  backward.copyToChannel(track.getChannelData(0).slice().reverse(), 0);

  filter = context.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 1150;
  filter.Q.value = 0.65;
  filter.connect(output);

  vinyl = context.createBuffer(1, Math.round(context.sampleRate / 9), context.sampleRate);
  const noise = vinyl.getChannelData(0);
  for (let i = 0; i < noise.length; i++) {
    noise[i] = (Math.random() * 2 - 1) * (Math.random() > 0.99 ? 0.7 : 0.18);
  }
}

function startIfAllowed() {
  if (muted) return;
  try {
    prepareAudio();
    if (context.state === "running") {
      sound.textContent = "Mute record";
      play();
    }
  } catch {
    sound.textContent = "Record sound unavailable";
  }
}

async function unlockSound() {
  prepareAudio();
  await context.resume();
  muted = false;
  sound.textContent = "Mute record";
}

sound.addEventListener("click", async () => {
  if (!muted && context?.state === "running") {
    muted = true;
    dragging = false;
    pause();
    sound.textContent = "Enable record sound";
    return;
  }
  try {
    await unlockSound();
    play();
  } catch {
    sound.textContent = "Retry record sound";
  }
});

for (const disc of discs) {
  disc.addEventListener("pointerenter", startIfAllowed);
  disc.addEventListener("pointerleave", () => {
    if (!dragging) pause();
  });
}

deck.addEventListener("pointerdown", async (event) => {
  if (!event.target.closest(".disc") || !event.isPrimary || event.button !== 0 || muted) return;
  try {
    const ready = unlockSound();
    pause();
    dragging = true;
    lastX = event.clientX;
    lastMove = event.timeStamp;
    deck.setPointerCapture(event.pointerId);
    await ready;
  } catch {
    dragging = false;
    sound.textContent = "Retry record sound";
  }
});

deck.addEventListener("pointermove", (event) => {
  if (!dragging || !event.isPrimary || context.state !== "running") return;
  const delta = event.clientX - lastX;
  const now = context.currentTime;
  if (Math.abs(delta) < 2 || now < nextScratch) return;
  const elapsed = Math.max(12, event.timeStamp - lastMove);
  const speed = Math.min(3.2, 0.28 + Math.abs(delta) / elapsed * 1.6);
  lastX = event.clientX;
  lastMove = event.timeStamp;
  nextScratch = now + 0.025;
  position = ((position + delta * 0.003) % track.duration + track.duration) % track.duration;

  const grain = context.createBufferSource();
  const texture = context.createBufferSource();
  const envelope = context.createGain();
  grain.buffer = delta > 0 ? track : backward;
  grain.loop = true;
  grain.playbackRate.value = speed;
  texture.buffer = vinyl;
  texture.playbackRate.value = Math.max(0.6, speed);
  envelope.gain.setValueAtTime(0, now);
  envelope.gain.linearRampToValueAtTime(0.35, now + 0.005);
  envelope.gain.exponentialRampToValueAtTime(0.001, now + 0.064);
  grain.connect(envelope);
  texture.connect(envelope);
  envelope.connect(filter);
  grain.start(now, delta > 0 ? position : (track.duration - position) % track.duration);
  texture.start(now);
  grain.stop(now + 0.065);
  texture.stop(now + 0.065);
});

deck.addEventListener("lostpointercapture", () => {
  dragging = false;
  if (discs.some(disc => disc.matches(":hover"))) startIfAllowed();
});
