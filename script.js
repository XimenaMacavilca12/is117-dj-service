const form = document.querySelector("#quote-form");
const errorBox = document.querySelector("#form-error");
const confirmation = document.querySelector("#confirmation");
const summary = document.querySelector("#request-summary");
const clearButton = document.querySelector("#clear-request");
const eventDate = document.querySelector("#event-date");
const STORAGE_KEY = document.body.dataset.variant === "b"
  ? "good-times-dj-demo-request-b"
  : "good-times-dj-demo-request";

if (eventDate) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split("T")[0];
  eventDate.min = localToday;
}

function showConfirmation(request) {
  form.hidden = true;
  confirmation.hidden = false;
  summary.replaceChildren();
  const rows = [
    ["Name", request.name],
    ["Event date", request.date],
    ["Location", request.location],
    ["Approximate length", request.duration],
    ["Estimated budget", request.budget || "Not provided"],
    ["Optional services", request.services?.join(", ") || "None selected"]
  ];
  rows.forEach(([label, value]) => {
    const line = document.createElement("p");
    const strong = document.createElement("strong");
    strong.textContent = label + ": ";
    line.append(strong, document.createTextNode(value));
    summary.append(line);
  });
  document.dispatchEvent(new CustomEvent("quote:confirmed", { detail: request }));
  confirmation.focus();
}

function restoreSavedRequest() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) showConfirmation(JSON.parse(saved));
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  errorBox.textContent = "";

  if (!form.reportValidity()) {
    errorBox.textContent = "Please complete the required fields and check the date and email format.";
    return;
  }

  const data = new FormData(form);
  const request = {
    name: String(data.get("name")).trim(),
    email: String(data.get("email")).trim(),
    date: String(data.get("date")),
    location: String(data.get("location")).trim(),
    duration: String(data.get("duration")),
    budget: String(data.get("budget") || "")
  };

  if (![request.name, request.email, request.date, request.location, request.duration].every(Boolean)) {
    errorBox.textContent = "Please complete every required field.";
    return;
  }

  request.services = data.getAll("services");
  if (data.has("floorLayout")) request.floorLayout = JSON.parse(data.get("floorLayout") || "[]");

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(request));
    showConfirmation(request);
  } catch {
    errorBox.textContent = "Your browser could not save this demo request. Please check your browser storage settings.";
  }
});

clearButton.addEventListener("click", () => {
  localStorage.removeItem(STORAGE_KEY);
  form.reset();
  form.hidden = false;
  confirmation.hidden = true;
  errorBox.textContent = "Demo request cleared from this browser.";
  document.querySelector("#quote").scrollIntoView({ behavior: "smooth" });
});

restoreSavedRequest();
