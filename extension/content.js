const DIFFICULTY_VALUES = new Set(["easy", "medium", "hard"]);
const HIDDEN_ATTRIBUTE = "data-leetblind-hidden";
const HIDDEN_STYLE_ID = "leetblind-hidden-style";

let enabled = true;
let observer = null;
let frameRequested = false;

function ensureHideStyle() {
  let style = document.getElementById(HIDDEN_STYLE_ID);
  if (style) {
    return style;
  }

  style = document.createElement("style");
  style.id = HIDDEN_STYLE_ID;
  style.textContent = `
    [${HIDDEN_ATTRIBUTE}="true"] {
      display: none !important;
      visibility: hidden !important;
    }
  `;
  document.documentElement.appendChild(style);
  return style;
}

function normalizedText(element) {
  return (element.textContent || "").trim().toLowerCase();
}

function looksLikeDifficultyChip(element) {
  if (!(element instanceof HTMLElement)) {
    return false;
  }

  const text = normalizedText(element);
  if (!DIFFICULTY_VALUES.has(text)) {
    return false;
  }

  if (element.isContentEditable) {
    return false;
  }

  if (element.closest(`[${HIDDEN_ATTRIBUTE}="true"]`)) {
    return false;
  }

  const classText = `${element.className || ""}`.toLowerCase();
  const attrText = [
    element.getAttribute("data-difficulty"),
    element.getAttribute("diff"),
    element.getAttribute("aria-label"),
    element.getAttribute("class"),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  if (classText.includes("difficulty") || attrText.includes("difficulty")) {
    return true;
  }

  const tagName = element.tagName.toLowerCase();
  const rect = element.getBoundingClientRect();
  const shortChip = rect.width > 0 && rect.width <= 160 && rect.height > 0 && rect.height <= 48;
  const simpleContainer = element.children.length <= 2;
  const validTag = ["span", "div", "a", "p"].includes(tagName);

  if (!validTag || !simpleContainer || !shortChip) {
    return false;
  }

  const parentText = normalizedText(element.parentElement || element);
  const parentLooksDense = parentText.length > 40;
  if (parentLooksDense) {
    return false;
  }

  return true;
}

function hideDifficultyTags() {
  ensureHideStyle();

  const candidates = document.querySelectorAll("span, div, a, p");
  for (const element of candidates) {
    if (looksLikeDifficultyChip(element)) {
      element.setAttribute(HIDDEN_ATTRIBUTE, "true");
    }
  }
}

function scheduleApply() {
  if (frameRequested) {
    return;
  }

  frameRequested = true;
  requestAnimationFrame(() => {
    frameRequested = false;
    applyState();
  });
}

function showDifficultyTags() {
  document.querySelectorAll(`[${HIDDEN_ATTRIBUTE}="true"]`).forEach((element) => {
    element.removeAttribute(HIDDEN_ATTRIBUTE);
  });
}

function applyState() {
  if (enabled) {
    hideDifficultyTags();
  } else {
    showDifficultyTags();
  }
}

function startObserver() {
  if (observer) {
    return;
  }

  observer = new MutationObserver(() => {
    if (enabled) {
      scheduleApply();
    }
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
}

async function loadState() {
  const result = await chrome.storage.local.get({ enabled: true });
  enabled = Boolean(result.enabled);
  applyState();
  startObserver();
}

chrome.storage.onChanged.addListener((changes, areaName) => {
  if (areaName !== "local" || !changes.enabled) {
    return;
  }

  enabled = Boolean(changes.enabled.newValue);
  applyState();
});

loadState();
