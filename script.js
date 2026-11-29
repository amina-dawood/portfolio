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

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function setupTheme() {
  const root = document.documentElement;
  const button = document.querySelector(".theme-toggle");
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  const browserColor = document.querySelector('meta[name="theme-color"]');

  function sync() {
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : system.matches;
    button.setAttribute("aria-pressed", String(dark));
    button.title = dark ? "Switch to light theme" : "Switch to dark theme";
    button.querySelector("use").setAttribute("href", dark ? "#i-sun" : "#i-moon");
    browserColor.content = dark ? "#1a1c19" : "#fbfaf7";
  }

  button.addEventListener("click", () => {
    root.dataset.theme = button.getAttribute("aria-pressed") === "true" ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-theme", root.dataset.theme);
    } catch { /* The choice still applies for this visit. */ }
    sync();
  });
  system.addEventListener("change", sync);
  window.addEventListener("storage", event => {
    if (event.key !== "portfolio-theme" && event.key !== null) return;
    if (event.newValue === "light" || event.newValue === "dark") root.dataset.theme = event.newValue;
    else delete root.dataset.theme;
    sync();
  });
  sync();
  button.hidden = false;
}

function setupWorkflowControl() {
  const button = document.querySelector(".flow-control");
  const image = document.querySelector(".workflow-art");
  const src = image.getAttribute("src");
  let paused = false;

  function sync() {
    const label = paused ? "Play workflow animation" : "Pause workflow animation";
    button.title = label;
    button.setAttribute("aria-label", label);
    button.querySelector("use").setAttribute("href", paused ? "#i-play" : "#i-flow-pause");
    button.hidden = reducedMotion.matches;
  }
  button.addEventListener("click", () => {
    paused = !paused;
    image.src = paused ? src + "?static#still" : src;
    sync();
  });
  reducedMotion.addEventListener("change", sync);
  sync();
}

function setupReadingProgress() {
  const header = document.querySelector(".site-header");
  const bar = header.querySelector(".reading-progress");
  const links = header.querySelectorAll(".site-nav a, .nav-contact");
  const sections = document.querySelectorAll("main section");
  let frame = 0;
  let current;

  function update() {
    frame = 0;
    const page = document.scrollingElement;
    const end = page.scrollHeight - page.clientHeight;
    const progress = end > 0 ? Math.min(1, Math.max(0, page.scrollTop / end)) : 0;
    const boundary = header.offsetHeight + 40;
    let active = "";
    for (const section of sections) {
      if (section.getBoundingClientRect().top > boundary) break;
      active = section.id;
    }
    if (end > 0 && end - page.scrollTop <= 2) active = "contact";
    bar.style.transform = "scaleX(" + progress + ")";
    if (active === current) return;
    current = active;
    for (const link of links) {
      if (link.hash === "#" + active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    }
  }
  function schedule() {
    if (!frame) frame = requestAnimationFrame(update);
  }
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  window.addEventListener("pageshow", schedule);
  if ("ResizeObserver" in window) new ResizeObserver(schedule).observe(document.body);
  update();
}

function setupProjectFilters() {
  const controls = document.querySelector(".project-filters");
  const buttons = controls.querySelectorAll("button");
  const grid = document.querySelector(".projects-grid");
  const cards = Array.from(grid.children);
  let selected = "all";
  let timer;

  function showSelection() {
    clearTimeout(timer);
    for (const card of cards) card.hidden = selected !== "all" && card.dataset.category !== selected;
    grid.classList.remove("changing-filter");
  }
  function select(value, fade) {
    selected = value;
    clearTimeout(timer);
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.filter === value));
    if (fade && !reducedMotion.matches) {
      grid.classList.add("changing-filter");
      timer = setTimeout(showSelection, 150);
    } else {
      showSelection();
    }
  }
  for (const button of buttons) {
    button.addEventListener("click", () => {
      if (button.dataset.filter !== selected) select(button.dataset.filter, true);
    });
  }

  // A direct project link also works after its category has been filtered out.
  function includeTarget(hash, scroll) {
    const card = document.getElementById(hash.slice(1))?.closest(".project-card");
    if (!card || (!card.hidden && (selected === "all" || card.dataset.category === selected))) return;
    select("all", false);
    if (scroll) card.scrollIntoView();
  }
  document.addEventListener("click", event => {
    const anchor = event.target.closest('a[href^="#"]');
    if (anchor) includeTarget(anchor.hash, false);
  });
  window.addEventListener("hashchange", () => includeTarget(location.hash, true));
  reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) showSelection(); });
  controls.hidden = false;
}

function setupScrollReveal() {
  if (!("IntersectionObserver" in window)) return;
  const reveal = new IntersectionObserver(entries => {
    const groups = new Map();
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const element = entry.target;
      reveal.unobserve(element);
      if (reducedMotion.matches) continue;
      let order = 0;
      if (element.matches(".service-card, .project-card, .process-list li, .experience-item")) {
        const group = element.parentElement;
        order = groups.get(group) || 0;
        groups.set(group, order + 1);
      }
      element.style.setProperty("--reveal-delay", (order * 80) + "ms");
      element.classList.add("reveal-enter");
    }
  });
  const elements = document.querySelectorAll("main section:not(.hero), .service-card, .project-card, .process-list li, .experience-item");
  elements.forEach(element => reveal.observe(element));
  document.addEventListener("animationend", event => {
    if (event.animationName === "reveal-up") event.target.classList.remove("reveal-enter");
  });
}

setupTheme();
setupWorkflowControl();
setupReadingProgress();
setupProjectFilters();
setupScrollReveal();

// Keep the linked thumbnail as the fallback and create the player on demand.
function setupQaDemo() {
  const demo = document.querySelector(".qa-demo");
  const link = demo.querySelector(".qa-demo-link");
  const card = demo.closest(".project-card");
  // YouTube requires an HTTP referrer for embeds. A local file uses the watch link.
  if (location.protocol === "file:") return;
  link.setAttribute("role", "button");
  link.addEventListener("keydown", event => {
    if (event.key === " ") {
      event.preventDefault();
      link.click();
    }
  });
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement("iframe");
    player.title = "General QA Agent demo";
    player.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    player.allowFullscreen = true;
    player.referrerPolicy = "strict-origin-when-cross-origin";
    player.src = link.dataset.player;
    demo.replaceChildren(player);
    player.focus({ preventScroll: true });
  });

  // Stop playback if a project filter hides the entire card.
  const visibility = new MutationObserver(() => {
    if ((card.hidden || card.inert) && !demo.contains(link)) demo.replaceChildren(link);
  });
  visibility.observe(card, { attributes: true, attributeFilter: ["hidden", "inert"] });
}

function setupDecoderSteps() {
  const details = document.querySelector(".decoder-checks");
  const list = details.querySelector(".decoder-steps");
  const playback = details.querySelector(".step-playback");
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let active = 0;
  let paused = false;
  let visible = false;
  let timer;

  const buttons = Array.from(list.children, (item, index) => {
    const button = document.createElement("button");
    button.type = "button";
    const number = document.createElement("span");
    number.className = "step-number";
    number.setAttribute("aria-hidden", "true");
    number.textContent = index + 1;
    button.append(number, item.textContent);
    button.addEventListener("click", () => {
      paused = true;
      select(index);
      syncPlayback();
    });
    item.replaceChildren(button);
    return button;
  });
  list.classList.add("interactive");

  function select(index) {
    buttons[active].removeAttribute("aria-current");
    active = index;
    buttons[active].setAttribute("aria-current", "step");
  }

  function syncPlayback() {
    window.clearInterval(timer);
    playback.hidden = motion.matches || !("IntersectionObserver" in window);
    playback.toggleAttribute("data-paused", paused);
    playback.setAttribute("aria-label", paused ? "Resume automatic steps" : "Pause automatic steps");
    if (!paused && !motion.matches && details.open && visible && !document.hidden) {
      timer = window.setInterval(() => select((active + 1) % buttons.length), 3000);
    }
  }

  if ("IntersectionObserver" in window) {
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    });
    view.observe(list);
  }
  playback.addEventListener("click", () => {
    paused = !paused;
    syncPlayback();
  });
  details.addEventListener("toggle", syncPlayback);
  document.addEventListener("visibilitychange", syncPlayback);
  motion.addEventListener("change", syncPlayback);
  select(0);
  syncPlayback();
}

function setupScreenshotViewer() {
  const viewer = document.querySelector(".screenshot-viewer");
  if (typeof viewer.showModal !== "function") return;
  const stage = viewer.querySelector(".viewer-stage");
  const pan = viewer.querySelector(".viewer-pan");
  const smaller = viewer.querySelector(".viewer-zoom-out");
  const larger = viewer.querySelector(".viewer-zoom-in");
  const close = viewer.querySelector(".viewer-close");
  let opener;
  let imageWidth;
  let imageHeight;
  let size = "original";

  function resizeImage() {
    if (!viewer.open) return;
    const image = pan.firstElementChild;
    const fit = Math.min(1, stage.clientWidth / imageWidth, stage.clientHeight / imageHeight);
    const scales = { fit, original: 1, enlarged: 2 };
    image.style.width = Math.max(1, Math.floor(imageWidth * scales[size])) + "px";
    smaller.disabled = scales[size] <= fit;
    larger.disabled = size === "enlarged";
  }

  for (const link of document.querySelectorAll(".project-visual > a")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      opener = link;
      const preview = link.querySelector("img");
      const image = new Image();
      image.alt = preview.alt;
      image.src = link.href;
      imageWidth = Number(preview.getAttribute("width"));
      imageHeight = Number(preview.getAttribute("height"));
      pan.replaceChildren(image);
      size = "original";
      viewer.showModal();
      resizeImage();
      pan.scrollTo({ left: 0, top: 0, behavior: "instant" });
    });
  }

  smaller.addEventListener("click", () => {
    size = size === "enlarged" ? "original" : "fit";
    resizeImage();
    if (smaller.disabled) larger.focus();
  });
  larger.addEventListener("click", () => {
    size = size === "fit" ? "original" : "enlarged";
    resizeImage();
    if (larger.disabled) smaller.focus();
  });
  close.addEventListener("click", () => viewer.close());
  let pressedOutside = false;
  viewer.addEventListener("pointerdown", event => { pressedOutside = event.target === viewer; });
  viewer.addEventListener("click", event => {
    if (pressedOutside && event.target === viewer) viewer.close();
  });
  viewer.addEventListener("close", () => {
    pan.replaceChildren();
    opener.focus({ preventScroll: true });
  });
  window.addEventListener("resize", resizeImage);
}

setupQaDemo();
setupDecoderSteps();
setupScreenshotViewer();
