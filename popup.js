// Popup script for Netflix Auto Skip

const toggle = document.getElementById('enabled');

// Load current state
chrome.storage.sync.get(['enabled'], (result) => {
  toggle.checked = result.enabled !== false; // Default to true
});

// Save state on change
toggle.addEventListener('change', () => {
  chrome.storage.sync.set({ enabled: toggle.checked });
});
