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
// Check if we are on Netflix or Hotstar
const isNetflix = window.location.hostname.includes('netflix.com');
const isHotstar = window.location.hostname.includes('hotstar.com');

// Load settings from storage
chrome.storage.sync.get(
  ['enabled', 'netflixEnabled', 'hotstarEnabled', 'snoozeUntil'],
  (result) => {
    const now = Date.now();

    // Global Master Switch
    isEnabled = result.enabled !== false;

    // Site Specific Switch
    if (isNetflix && result.netflixEnabled === false) isEnabled = false;
    if (isHotstar && result.hotstarEnabled === false) isEnabled = false;

    // Snooze Check
    if (result.snoozeUntil && result.snoozeUntil > now) {
      console.log(`[Auto Skip] Snoozed until ${new Date(result.snoozeUntil).toLocaleTimeString()}`);
      isEnabled = false;
    }

    console.log(`[Auto Skip] Enabled: ${isEnabled} (Netflix: ${isNetflix}, Hotstar: ${isHotstar})`);
  }
);

// Listen for changes from popup
chrome.storage.onChanged.addListener((changes) => {
  chrome.storage.sync.get(
    ['enabled', 'netflixEnabled', 'hotstarEnabled', 'snoozeUntil'],
    (result) => {
      const now = Date.now();
      let newEnabled = result.enabled !== false;

      if (isNetflix && result.netflixEnabled === false) newEnabled = false;
      if (isHotstar && result.hotstarEnabled === false) newEnabled = false;

      if (result.snoozeUntil && result.snoozeUntil > now) {
        newEnabled = false;
      }

      isEnabled = newEnabled;
      console.log('[Auto Skip] State updated:', isEnabled);
    }
  );
});

function clickSkipButtons() {
  if (!isEnabled) return;

  // 1. Try specific selectors first
  for (const selector of SKIP_SELECTORS) {
    const buttons = document.querySelectorAll(selector);
    for (const button of buttons) {
      if (isElementVisible(button)) {
        console.log('[Auto Skip] Clicking selector:', selector);
        button.click();
        return; // Click one at a time to avoid conflicts
      }
    }
  }

  // 2. Fallback: Check for buttons with specific text (useful for Hotstar/others)
  // Hotstar often uses generic classes but consistent text
  const method2Buttons = document.querySelectorAll('button, div[role="button"], a');
  for (const btn of method2Buttons) {
    if (isElementVisible(btn)) {
      const text = btn.innerText || btn.textContent || '';
      const lowerText = text.toLowerCase();
      // rigorous check to avoid false positives
      if (
        (lowerText.includes('skip') && (lowerText.includes('intro') || lowerText.includes('recap') || lowerText.includes('credits'))) ||
        lowerText === 'skip' ||
        lowerText === 'skip intro' ||
        lowerText === 'skip recap'
      ) {
        console.log('[Auto Skip] Clicking button by text:', text);
        btn.click();
        return;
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
