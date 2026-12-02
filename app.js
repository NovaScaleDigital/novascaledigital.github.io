document.documentElement.classList.add("js");

const languageButton = document.querySelector("#language");
const menuButton = document.querySelector("#menu");
const navigation = document.querySelector("#navigation");
const form = document.querySelector("#quote-form");
const status = document.querySelector("#form-status");
const description = document.querySelector('meta[name="description"]');
const englishTitle = document.title;
const englishDescription = description.content;
const translations = Array.from(document.querySelectorAll("[data-es]"), (element) => ({
  element, en: element.textContent, es: element.dataset.es
}));
const accessibleLabels = Array.from(document.querySelectorAll("[data-es-label]"), (element) => ({
  element, en: element.getAttribute("aria-label"), es: element.dataset.esLabel
}));

const copy = {
  en: {
    subject: "NovaScale Digital quote request",
    fields: ["Name", "Email", "Business name", "Requested service", "Budget", "Message"],
    draft: "If your email app opened, review the draft and send it from there.",
    example: "Preview mode. The draft uses an example address. Replace it with the business email before sending.",
    missing: "The contact address has not been configured."
  },
  es: {
    subject: "Solicitud de cotización para NovaScale Digital",
    fields: ["Nombre", "Correo electrónico", "Nombre del negocio", "Servicio solicitado", "Presupuesto", "Mensaje"],
    draft: "Si se abrió tu aplicación de correo, revisa el borrador y envíalo desde allí.",
    example: "Modo de vista previa. El borrador usa una dirección de ejemplo. Sustitúyela por el correo del negocio antes de enviarlo.",
    missing: "El correo de contacto aún no está configurado."
  }
};

let language = "en";
let statusKey = "";

function changeLanguage() {
  language = language === "en" ? "es" : "en";
  document.documentElement.lang = language === "en" ? "en-US" : "es";
  for (const { element, ...labels } of translations) element.textContent = labels[language];
  for (const { element, ...labels } of accessibleLabels) element.setAttribute("aria-label", labels[language]);
  document.title = language === "es" ? "NovaScale Digital | Web, diseño y video" : englishTitle;
  description.content = language === "es"
    ? "NovaScale Digital es una agencia digital creativa que ofrece diseño web, diseño gráfico y edición de video a pequeñas empresas de todo Estados Unidos."
    : englishDescription;
  languageButton.textContent = language === "en" ? "ES" : "EN";
  languageButton.lang = language === "en" ? "es" : "en";
  languageButton.setAttribute("aria-label", language === "en" ? "Español" : "English");
  if (statusKey) status.textContent = copy[language][statusKey];
}

function setMenu(open) {
  menuButton.setAttribute("aria-expanded", String(open));
  navigation.classList.toggle("open", open);
}

languageButton.addEventListener("click", changeLanguage);
menuButton.addEventListener("click", () => setMenu(!navigation.classList.contains("open")));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && navigation.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});
for (const link of document.querySelectorAll("[data-service]")) {
  link.addEventListener("click", () => {
    form.elements.service.value = link.dataset.service;
  });
}

const galleryDialog = document.querySelector("#portfolio-gallery");
if (typeof galleryDialog?.showModal === "function") {
  const designs = [...document.querySelectorAll("[data-gallery] a")];
  const image = galleryDialog.querySelector("img");
  const caption = galleryDialog.querySelector("figcaption");
  const closeButton = galleryDialog.querySelector("[data-gallery-close]");
  let selectedDesign = 0;
  let opener;

  function showDesign(index) {
    selectedDesign = (index + designs.length) % designs.length;
    const design = designs[selectedDesign];
    const name = design.querySelector(".art-name").textContent;
    image.alt = name;
    image.src = design.href;
    caption.textContent = (selectedDesign + 1) + " / " + designs.length + " · " + name;
  }

  for (const [index, design] of designs.entries()) {
    design.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = design;
      showDesign(index);
      galleryDialog.showModal();
      closeButton.focus();
    });
  }
  galleryDialog.querySelector("[data-gallery-prev]").addEventListener("click", () => showDesign(selectedDesign - 1));
  galleryDialog.querySelector("[data-gallery-next]").addEventListener("click", () => showDesign(selectedDesign + 1));
  closeButton.addEventListener("click", () => galleryDialog.close());
  galleryDialog.addEventListener("close", () => opener?.focus());
  galleryDialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      showDesign(selectedDesign + (event.key === "ArrowLeft" ? -1 : 1));
    }
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const email = window.NOVASCALE_CONFIG?.contactEmail?.trim();
  const messages = copy[language];
  if (!email || !/^[\w.+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email)) {
    statusKey = "missing";
    status.textContent = messages[statusKey];
    return;
  }

  const fieldNames = ["name", "email", "business", "service", "budget", "message"];
  const lines = fieldNames.map((name, index) => {
    const field = form.elements.namedItem(name);
    const value = field instanceof HTMLSelectElement
      ? field.selectedOptions[0].textContent
      : field.value.trim();
    return messages.fields[index] + ": " + value;
  });
  const subject = encodeURIComponent(messages.subject);
  const body = encodeURIComponent(lines.join("\r\n"));
  statusKey = /@example\.com$/i.test(email) ? "example" : "draft";
  status.textContent = messages[statusKey];
  window.location.href = "mailto:" + encodeURIComponent(email).replace("%40", "@") + "?subject=" + subject + "&body=" + body;
});

if ("ResizeObserver" in window) {
  const previewObserver = new ResizeObserver((entries) => {
    for (const { target, contentRect } of entries) {
      target.style.setProperty("--preview-scale", contentRect.width / 1024);
      target.classList.add("is-scaled");
    }
  });
  for (const viewport of document.querySelectorAll(".website-viewport")) {
    previewObserver.observe(viewport);
  }
}

if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        observer.unobserve(entry.target);
      }
    }
  }, { threshold: 0.12 });
  for (const element of document.querySelectorAll(".section h2, .card, .faq-list")) observer.observe(element);
}
