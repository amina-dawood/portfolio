"use strict";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#site-nav");
const phoneLayout = window.matchMedia("(max-width: 700px)");

function setMenuOpen(open) {
  navigation.classList.toggle("is-open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuButton.querySelector("use").setAttribute("href", open ? "#i-close" : "#i-menu");
}

document.documentElement.classList.add("nav-ready");
menuButton.hidden = false;
menuButton.addEventListener("click", () => {
  const open = !navigation.classList.contains("is-open");
  setMenuOpen(open);
  if (open) navigation.querySelector("a").focus({ preventScroll: true });
});
document.querySelector(".site-header").addEventListener("click", event => {
  if (event.target.closest("a")) setMenuOpen(false);
});
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".site-header") && navigation.classList.contains("is-open")) setMenuOpen(false);
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && navigation.classList.contains("is-open")) {
    setMenuOpen(false);
    menuButton.focus();
  }
});
phoneLayout.addEventListener("change", () => setMenuOpen(false));

// A full HTTPS destination enables the link. Unfilled links never jump to the top.
for (const link of document.querySelectorAll("[data-placeholder], [data-demo]")) {
  let ready = false;
  try { ready = new URL(link.getAttribute("href")).protocol === "https:"; }
  catch { /* An empty destination or # is a placeholder. */ }

  if (ready) {
    link.removeAttribute("aria-disabled");
    link.removeAttribute("tabindex");
    link.removeAttribute("title");
    link.hidden = false;
  } else {
    link.setAttribute("aria-disabled", "true");
    link.tabIndex = -1;
    link.title = "Link coming soon";
    link.addEventListener("click", event => event.preventDefault());
    if (link.hasAttribute("data-demo")) link.hidden = true;
  }
}

// Each supplied one-pixel image reserves its final filename for a screenshot.
function loadScreenshot(figure) {
  const image = new Image();
  image.alt = figure.dataset.alt;
  image.decoding = "async";
  image.onload = () => {
    if (image.naturalWidth <= 1) return;
    figure.classList.add("has-screenshot");
    figure.replaceChildren(image);
  };
  image.src = figure.dataset.screenshot;
}

const figures = document.querySelectorAll("[data-screenshot]");
if ("IntersectionObserver" in window) {
  const images = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      images.unobserve(entry.target);
      loadScreenshot(entry.target);
    }
  }, { rootMargin: "250px" });
  figures.forEach(figure => images.observe(figure));

  const navLinks = navigation.querySelectorAll("a");
  const sections = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of navLinks) {
        if (link.hash.slice(1) === entry.target.id) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
    }
  }, { rootMargin: "-18% 0px -81% 0px" });
  document.querySelectorAll("main section").forEach(section => sections.observe(section));
} else {
  figures.forEach(loadScreenshot);
}
