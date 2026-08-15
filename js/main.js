const header = document.querySelector("#site-header");
const progressBar = document.querySelector("#scroll-progress-bar");
const navToggle = document.querySelector(".nav-toggle");
const primaryNav = document.querySelector("#primary-nav");
const navLinks = [...document.querySelectorAll('.primary-nav a[href^="#"]')];
const sections = [...document.querySelectorAll("main section[id]")];
const revealItems = [...document.querySelectorAll("[data-reveal]")];
const workflowNodes = [...document.querySelectorAll(".workflow-node")];
const knowledgeNodes = [...document.querySelectorAll(".knowledge-node")];
const rotatingWord = document.querySelector("#rotating-word");
const cursorGlow = document.querySelector(".cursor-glow");
const toast = document.querySelector("#toast");
const emailCopyButton = document.querySelector(".contact-copy-email");
const downloadNoticeLinks = [...document.querySelectorAll("[data-download-notice]")];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

let scrollFrame = null;
let toastTimer = null;

function showToast(message) {
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 2200);
}

function legacyCopy(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  textarea.style.pointerEvents = "none";
  document.body.append(textarea);
  textarea.select();

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } catch {
    copied = false;
  }

  textarea.remove();
  return copied;
}

async function copyText(text) {
  let copied = false;

  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      copied = true;
    }
  } catch {
    copied = false;
  }

  if (!copied) copied = legacyCopy(text);
  showToast(copied ? "邮箱已复制" : "复制失败，请手动复制邮箱");
}

function updateScrollState() {
  const scrollTop = window.scrollY;
  const scrollRange = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
  const progress = Math.min(100, Math.max(0, (scrollTop / scrollRange) * 100));

  header?.classList.toggle("is-scrolled", scrollTop > 24);
  if (progressBar) progressBar.style.width = `${progress}%`;
  scrollFrame = null;
}

function requestScrollUpdate() {
  if (scrollFrame !== null) return;
  scrollFrame = window.requestAnimationFrame(updateScrollState);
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

function setRevealDelays() {
  const groups = [
    ".experience-grid",
    ".capability-grid",
    ".course-project-grid"
  ];

  groups.forEach((selector) => {
    document.querySelectorAll(selector).forEach((group) => {
      [...group.querySelectorAll(":scope > [data-reveal]")].forEach((item, index) => {
        item.style.setProperty("--reveal-delay", `${Math.min(index * 80, 240)}ms`);
      });
    });
  });
}

function updateWorkflow(node) {
  const step = document.querySelector("#workflow-step");
  const title = document.querySelector("#workflow-title");
  const detail = document.querySelector("#workflow-detail");
  const workflowLab = node.closest(".workflow-lab");
  const activeIndex = workflowNodes.indexOf(node);

  workflowNodes.forEach((item, index) => {
    const isActive = item === node;
    item.classList.toggle("is-active", isActive);
    item.classList.toggle("is-passed", index < activeIndex);
    item.setAttribute("aria-selected", String(isActive));
    item.tabIndex = isActive ? 0 : -1;
  });

  workflowLab?.classList.add("is-updating");
  window.setTimeout(() => {
    if (step) step.textContent = `STEP ${node.dataset.step || ""}`;
    if (title) title.textContent = node.dataset.title || "";
    if (detail) detail.textContent = node.dataset.detail || "";
    workflowLab?.classList.remove("is-updating");
  }, reduceMotion.matches ? 0 : 120);
}

function updateKnowledge(node) {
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

function animateCounters(panel) {
  const counters = [...panel.querySelectorAll("[data-count]")];

  counters.forEach((counter) => {
    const target = Number(counter.dataset.count || 0);
    const start = performance.now();
    const duration = 800;

    function tick(now) {
      const ratio = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - ratio, 3);
      counter.textContent = String(Math.round(target * eased)).padStart(2, "0");
      if (ratio < 1) window.requestAnimationFrame(tick);
    }

    window.requestAnimationFrame(tick);
  });
}

function startRotatingWords() {
  if (!rotatingWord || reduceMotion.matches) return;
  const words = [
    "多主体资金核对",
    "差异事项核查",
    "月末清理与档案归档",
    "财务分析与业务理解",
    "税法知识结构化"
  ];
  let index = 0;

  window.setInterval(() => {
    rotatingWord.classList.add("is-changing");
    window.setTimeout(() => {
      index = (index + 1) % words.length;
      rotatingWord.textContent = words[index];
      rotatingWord.classList.remove("is-changing");
    }, 260);
  }, 4000);
}

function setupCursorGlow() {
  if (!cursorGlow || reduceMotion.matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const heroEl = document.querySelector(".hero");

  function updateGlowVisibility() {
    const inHero = heroEl && window.scrollY < heroEl.offsetHeight * 0.85;
    document.body.classList.toggle("in-hero", Boolean(inHero));
  }

  updateGlowVisibility();
  window.addEventListener("scroll", updateGlowVisibility, { passive: true });

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;

  window.addEventListener("pointermove", (event) => {
    targetX = event.clientX;
    targetY = event.clientY;
  }, { passive: true });

  function moveGlow() {
    currentX += (targetX - currentX) * 0.12;
    currentY += (targetY - currentY) * 0.12;
    cursorGlow.style.transform = `translate3d(${currentX - 130}px, ${currentY - 130}px, 0)`;
    window.requestAnimationFrame(moveGlow);
  }

  window.requestAnimationFrame(moveGlow);
}

setRevealDelays();
updateScrollState();
startRotatingWords();
setupCursorGlow();

window.addEventListener("scroll", requestScrollUpdate, { passive: true });
window.addEventListener("resize", () => {
  requestScrollUpdate();
  if (window.innerWidth > 900) closeNavigation();
});

navToggle?.addEventListener("click", toggleNavigation);
navLinks.forEach((link) => link.addEventListener("click", closeNavigation));
emailCopyButton?.addEventListener("click", () => {
  copyText(emailCopyButton.dataset.copyText || "");
});
downloadNoticeLinks.forEach((link) => {
  link.addEventListener("click", () => showToast("简历已开始下载"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeNavigation();
});

workflowNodes.forEach((node, index) => {
  node.addEventListener("click", () => updateWorkflow(node));
  node.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight"].includes(event.key)) return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextNode = workflowNodes[(index + direction + workflowNodes.length) % workflowNodes.length];
    updateWorkflow(nextNode);
    nextNode.focus();
  });
});

knowledgeNodes.forEach((node) => {
  node.setAttribute("aria-pressed", String(node.classList.contains("is-active")));
  node.addEventListener("click", () => updateKnowledge(node));
  node.addEventListener("focus", () => updateKnowledge(node));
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

  const statusPanel = document.querySelector(".status-panel");
  if (statusPanel && !reduceMotion.matches) {
    const counterObserver = new IntersectionObserver(
      (entries, observer) => {
        if (!entries[0]?.isIntersecting) return;
        animateCounters(statusPanel);
        observer.disconnect();
      },
      { threshold: 0.45 }
    );
    counterObserver.observe(statusPanel);
  }
} else {
  revealItems.forEach((item) => item.classList.add("is-visible"));
}
