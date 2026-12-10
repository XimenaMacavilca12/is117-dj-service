(() => {
  const planner = document.querySelector(".floor-planner");
  const floor = planner.querySelector(".event-floor");
  const layer = planner.querySelector(".floor-addons");
  const status = planner.querySelector(".floor-status");
  const fields = [...planner.querySelectorAll('input[name="services"]')];
  const layoutField = planner.querySelector('[name="floorLayout"]');
  const positions = new Map();
  let dragged;

  const limit = (value, min, max) => Math.min(max, Math.max(min, value));

  function render(target, selected, layout, editable) {
    target.replaceChildren();
    for (const [index, field] of fields.entries()) {
      if (!selected.includes(field.value)) continue;
      const fallback = { x: 18 + (index % 3) * 32, y: index < 3 ? 25 : 73 };
      const point = layout.get(field.value) || fallback;
      const token = document.createElement("div");
      token.className = "floor-token";
      token.style.left = limit(Number(point.x) || fallback.x, 14, 86) + "%";
      token.style.top = limit(Number(point.y) || fallback.y, 20, 80) + "%";
      token.draggable = editable;
      token.dataset.service = field.value;
      const icon = document.createElement("span");
      icon.setAttribute("aria-hidden", "true");
      icon.textContent = field.dataset.icon;
      token.append(icon, field.value);
      target.append(token);
    }
  }

  function update() {
    const selected = fields.filter(field => field.checked).map(field => field.value);
    layoutField.value = JSON.stringify([...positions].filter(([name]) => selected.includes(name)));
    render(layer, selected, positions, true);
  }

  planner.addEventListener("change", event => {
    const field = event.target;
    if (!fields.includes(field)) return;
    if (!field.checked) positions.delete(field.value);
    status.textContent = field.value + (field.checked ? " added." : " removed.");
    update();
  });

  planner.addEventListener("dragstart", event => {
    const item = event.target.closest("[data-service]");
    if (!item) return;
    dragged = item.dataset.service;
    event.dataTransfer.effectAllowed = "copyMove";
    event.dataTransfer.setData("text/plain", dragged);
  });

  planner.addEventListener("dragend", () => {
    dragged = undefined;
    floor.classList.remove("is-drop-target");
  });

  floor.addEventListener("dragover", event => {
    if (!dragged) return;
    event.preventDefault();
    floor.classList.add("is-drop-target");
  });

  floor.addEventListener("dragleave", event => {
    if (!floor.contains(event.relatedTarget)) floor.classList.remove("is-drop-target");
  });

  floor.addEventListener("drop", event => {
    if (!dragged) return;
    event.preventDefault();
    const field = fields.find(option => option.value === dragged);
    if (!field) return;
    const bounds = layer.getBoundingClientRect();
    field.checked = true;
    positions.set(dragged, {
      x: limit((event.clientX - bounds.left) / bounds.width * 100, 14, 86),
      y: limit((event.clientY - bounds.top) / bounds.height * 100, 20, 80)
    });
    status.textContent = dragged + " placed on the floor.";
    floor.classList.remove("is-drop-target");
    dragged = undefined;
    update();
  });

  document.querySelector("#quote-form").addEventListener("reset", () => {
    positions.clear();
    status.textContent = "";
    requestAnimationFrame(update);
  });

  document.addEventListener("quote:confirmed", event => {
    const request = event.detail;
    const savedFloor = floor.cloneNode(true);
    savedFloor.classList.remove("is-drop-target");
    const savedLayout = new Map(Array.isArray(request.floorLayout) ? request.floorLayout : []);
    render(savedFloor.querySelector(".floor-addons"), request.services || [], savedLayout, false);
    const title = document.createElement("p");
    title.textContent = "Standard setup and requested add-ons";
    document.querySelector("#request-summary").append(title, savedFloor);
  });

  update();
})();
