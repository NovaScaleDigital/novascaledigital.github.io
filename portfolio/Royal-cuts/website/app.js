document.documentElement.classList.add("js");

const nav = document.querySelector("#navigation");
const menu = document.querySelector("#menu");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}

menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !nav.classList.contains("open")) return;
  setMenu(false);
  const section = document.getElementById(link.hash.slice(1));
  section.setAttribute("tabindex", "-1");
  section.focus({ preventScroll: true });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

const form = document.querySelector("#booking-form");
const { service, barber, date, time } = form.elements;
const availability = document.querySelector("#availability");
const result = document.querySelector("#booking-result");
const preview = document.querySelector("#preview-button");
const dayFormatter = new Intl.DateTimeFormat("en-US", { dateStyle: "full" });

function today() {
  const current = new Date();
  const parts = [current.getFullYear(), current.getMonth() + 1, current.getDate()];
  return parts.map((part) => String(part).padStart(2, "0")).join("-");
}

function shopDay() {
  return new Date(date.value + "T12:00:00");
}

function formatTime(hour) {
  return (hour % 12 || 12) + ":00 " + (hour < 12 ? "AM" : "PM");
}

function updatePreview() {
  result.textContent = "";
  preview.disabled = time.disabled || !form.checkValidity();
}

function updateTimes() {
  date.min = today();
  const selectedDay = shopDay().getDay();
  const validDate = date.value && date.validity.valid && !Number.isNaN(selectedDay);
  time.replaceChildren(new Option(validDate ? "Choose a sample time" : "Choose a date first", ""));
  time.disabled = true;
  availability.textContent = "";

  if (date.value && !validDate) {
    availability.textContent = "Choose today or a future date.";
  } else if (validDate && selectedDay === 0) {
    availability.textContent = "The example shop is closed on Sundays. Choose another date.";
  } else if (validDate) {
    const saturday = selectedDay === 6;
    const opening = saturday ? 9 : 10;
    const closing = saturday ? 17 : 19;
    const current = new Date();
    const firstHour = date.value === date.min ? Math.max(opening, current.getHours() + 1) : opening;
    for (let hour = firstHour; hour < closing; hour += 1) {
      const label = formatTime(hour);
      time.add(new Option(label, label));
    }
    time.disabled = time.options.length === 1;
    availability.textContent = time.disabled
      ? "There are no sample times left today. Choose another date."
      : "Example times are shown in your device’s local time.";
  }
  updatePreview();
}

date.addEventListener("input", updateTimes);
for (const field of [service, barber, time]) field.addEventListener("change", updatePreview);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const selectedTime = time.value;
  updateTimes();
  time.value = selectedTime;
  updatePreview();
  if (preview.disabled) return;

  result.textContent = service.value + " with " + barber.value + " on "
    + dayFormatter.format(shopDay()) + " at " + time.value
    + ". Demo preview only. No appointment was booked.";
});
updateTimes();

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: .12 });
  for (const element of document.querySelectorAll(".section-heading, .gallery-card, .booking-form")) {
    observer.observe(element);
  }
}
