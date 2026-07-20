const header = document.querySelector("#site-header");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = [...document.querySelectorAll("[data-reveal]")];
const knowledgeNodes = [...document.querySelectorAll(".knowledge-node")];
const tooltip = document.querySelector("#knowledge-tooltip");
const toast = document.querySelector("#toast");

let toastTimer;

function updateHeader() {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
}

function closeNavigation() {
  navToggle?.setAttribute("aria-expanded", "false");
  const label = navToggle?.querySelector(".sr-only");
  if (label) label.textContent = "打开导航菜单";
  primaryNav?.classList.remove("is-open");
  document.body.classList.remove("nav-open");
}

function toggleNavigation() {
  if (!navToggle || !primaryNav) return;
  const willOpen = navToggle.getAttribute("aria-expanded") !== "true";
  navToggle.setAttribute("aria-expanded", String(willOpen));
  const label = navToggle.querySelector(".sr-only");
  if (label) label.textContent = willOpen ? "关闭导航菜单" : "打开导航菜单";
  primaryNav.classList.toggle("is-open", willOpen);
  document.body.classList.toggle("nav-open", willOpen);
}

function setActiveNavigation(sectionId) {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${sectionId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}

function showToast(message) {
  if (!toast || !message) return;
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("is-visible");
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function updateKnowledgeDetail(node) {
  const title = document.querySelector("#knowledge-detail-title");
  const formula = document.querySelector("#knowledge-detail-formula");
  const note = document.querySelector("#knowledge-detail-note");

  knowledgeNodes.forEach((item) => {
    const isActive = item === node;
    item.classList.toggle("is-active", isActive);
    item.setAttribute("aria-pressed", String(isActive));
  });

  if (title) title.textContent = node.dataset.title || "";
  if (formula) formula.textContent = node.dataset.formula || "";
  if (note) note.textContent = node.dataset.note || "";
}

function positionTooltip(event) {
  if (!tooltip || tooltip.hidden) return;
  const gap = 16;
  const width = tooltip.offsetWidth;
  const height = tooltip.offsetHeight;
  const left = Math.min(event.clientX + gap, window.innerWidth - width - 12);
  const top = Math.min(event.clientY + gap, window.innerHeight - height - 12);
  tooltip.style.left = `${Math.max(12, left)}px`;
  tooltip.style.top = `${Math.max(12, top)}px`;
}

function showKnowledgeTooltip(node, event) {
  if (!tooltip || window.matchMedia("(hover: none)").matches) return;
  tooltip.textContent = `${node.dataset.title}｜${node.dataset.formula}`;
  tooltip.hidden = false;
  positionTooltip(event);
}

function hideKnowledgeTooltip() {
  if (tooltip) tooltip.hidden = true;
}

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
navToggle?.addEventListener("click", toggleNavigation);

navLinks.forEach((link) => {
  link.addEventListener("click", closeNavigation);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeNavigation();
    hideKnowledgeTooltip();
  }
});

if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("reveal-ready");

  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -5% 0px" }
  );

  revealItems.forEach((item) => revealObserver.observe(item));

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntries = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

      if (visibleEntries[0]) setActiveNavigation(visibleEntries[0].target.id);
    },
    { rootMargin: "-22% 0px -58% 0px", threshold: [0.01, 0.2, 0.5] }
  );

  sections.forEach((section) => sectionObserver.observe(section));
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}

knowledgeNodes.forEach((node) => {
  node.setAttribute("aria-pressed", String(node.classList.contains("is-active")));
  node.addEventListener("click", () => updateKnowledgeDetail(node));
  node.addEventListener("focus", () => updateKnowledgeDetail(node));
  node.addEventListener("mouseenter", (event) => showKnowledgeTooltip(node, event));
  node.addEventListener("mousemove", positionTooltip);
  node.addEventListener("mouseleave", hideKnowledgeTooltip);
  node.addEventListener("blur", hideKnowledgeTooltip);
});

document.querySelectorAll(".placeholder-action").forEach((button) => {
  button.addEventListener("click", () => showToast(button.dataset.placeholder));
});

document.querySelectorAll(".knowledge-card").forEach((card) => {
  card.addEventListener("toggle", () => {
    if (!card.open) return;
    document.querySelectorAll(".knowledge-card[open]").forEach((otherCard) => {
      if (otherCard !== card) otherCard.open = false;
    });
  });
});

document.querySelectorAll("[data-carousel]").forEach((carousel) => {
  const slides = [...carousel.querySelectorAll(".volunteer-slide")];
  const dots = [...carousel.querySelectorAll("[data-carousel-dot]")];
  const previousButton = carousel.querySelector("[data-carousel-prev]");
  const nextButton = carousel.querySelector("[data-carousel-next]");
  const currentLabel = carousel.querySelector("[data-carousel-current]");
  const totalLabel = carousel.querySelector("[data-carousel-total]");
  const caption = carousel.querySelector("[data-carousel-caption]");
  let currentIndex = 0;
  let pointerStartX = null;

  if (totalLabel) totalLabel.textContent = String(slides.length).padStart(2, "0");

  function showSlide(nextIndex) {
    currentIndex = (nextIndex + slides.length) % slides.length;

    slides.forEach((slide, index) => {
      const isCurrent = index === currentIndex;
      slide.classList.toggle("is-current", isCurrent);
      slide.setAttribute("aria-hidden", String(!isCurrent));
    });

    dots.forEach((dot, index) => {
      const isCurrent = index === currentIndex;
      dot.classList.toggle("is-current", isCurrent);
      if (isCurrent) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });

    if (currentLabel) currentLabel.textContent = String(currentIndex + 1).padStart(2, "0");
    if (caption) caption.textContent = slides[currentIndex]?.dataset.caption || "";
  }

  previousButton?.addEventListener("click", () => showSlide(currentIndex - 1));
  nextButton?.addEventListener("click", () => showSlide(currentIndex + 1));

  dots.forEach((dot) => {
    dot.addEventListener("click", () => showSlide(Number(dot.dataset.carouselDot)));
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      showSlide(currentIndex - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showSlide(currentIndex + 1);
    }
  });

  carousel.addEventListener("pointerdown", (event) => {
    pointerStartX = event.clientX;
  });

  carousel.addEventListener("pointerup", (event) => {
    if (pointerStartX === null) return;
    const distance = event.clientX - pointerStartX;
    pointerStartX = null;
    if (Math.abs(distance) < 48) return;
    showSlide(currentIndex + (distance < 0 ? 1 : -1));
  });
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 900) closeNavigation();
});
