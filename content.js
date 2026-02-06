// Netflix Auto Skip - Content Script
// Automatically clicks skip buttons on Netflix

const SKIP_SELECTORS = [
  // Skip Intro button
  '[data-uia="player-skip-intro"]',
  'button.skip-intro',
  '.skip-intro a',

  // Skip Recap button
  '[data-uia="player-skip-recap"]',
  'button.skip-recap',

  // Skip Outro / Next Episode
  '[data-uia="next-episode-seamless-button"]',
  '[data-uia="next-episode-seamless-button-draining"]',
  'button.watch-credits-seamless-button',

  // Watch Credits (skip to next)
  '[data-uia="watch-credits-seamless-button"]',

  // Are you still watching? - Continue
  '[data-uia="interrupt-autoplay-continue"]',

  // Generic skip patterns Netflix might use
  'button[class*="skip"]',
  'a[class*="skip"]'
];

const CHECK_INTERVAL = 1000; // Check every second

let isEnabled = true;

// Load enabled state from storage
chrome.storage.sync.get(['enabled'], (result) => {
  isEnabled = result.enabled !== false; // Default to true
});

// Listen for changes from popup
chrome.storage.onChanged.addListener((changes) => {
  if (changes.enabled) {
    isEnabled = changes.enabled.newValue;
  }
});

function clickSkipButtons() {
  if (!isEnabled) return;

  for (const selector of SKIP_SELECTORS) {
    const buttons = document.querySelectorAll(selector);

    for (const button of buttons) {
      // Check if button is visible and clickable
      if (isElementVisible(button)) {
        console.log('[Netflix Auto Skip] Clicking:', selector);
        button.click();
      }
    }
  }
}

function isElementVisible(element) {
  if (!element) return false;

  const style = window.getComputedStyle(element);
  const rect = element.getBoundingClientRect();

  return (
    style.display !== 'none' &&
    style.visibility !== 'hidden' &&
    style.opacity !== '0' &&
    rect.width > 0 &&
    rect.height > 0
  );
}

// Use MutationObserver to detect when skip buttons appear
const observer = new MutationObserver(() => {
  clickSkipButtons();
});

// Start observing
observer.observe(document.body, {
  childList: true,
  subtree: true
});

// Also check periodically as a fallback
setInterval(clickSkipButtons, CHECK_INTERVAL);

// Initial check
clickSkipButtons();

console.log('[Netflix Auto Skip] Extension loaded');
