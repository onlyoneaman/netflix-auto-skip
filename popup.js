// P// Popup Logic
const masterToggle = document.getElementById('masterToggle');
const netflixToggle = document.getElementById('netflixToggle');
const hotstarToggle = document.getElementById('hotstarToggle');
const snoozeBtn = document.getElementById('snoozeBtn');
const siteSettings = document.getElementById('siteSettings');

let snoozeInterval;

// Initialize UI with stored values
chrome.storage.sync.get(
  ['enabled', 'netflixEnabled', 'hotstarEnabled', 'snoozeUntil'],
  (data) => {
    // Defaults
    const enabled = data.enabled !== false; // Default true
    const netflix = data.netflixEnabled !== false; // Default true
    const hotstar = data.hotstarEnabled !== false; // Default true
    const snoozeUntil = data.snoozeUntil || 0;

    // Set toggle states
    masterToggle.checked = enabled;
    netflixToggle.checked = netflix;
    hotstarToggle.checked = hotstar;

    // Handle UI state based on master toggle and snooze
    updateUIState(enabled, snoozeUntil);
  }
);

// Toggle Listeners
masterToggle.addEventListener('change', () => {
  const isEnabled = masterToggle.checked;
  chrome.storage.sync.set({ enabled: isEnabled }, () => {
    // Refresh UI to show/dim site settings
    chrome.storage.sync.get(['snoozeUntil'], (data) => {
      updateUIState(isEnabled, data.snoozeUntil || 0);
    });
  });
});

netflixToggle.addEventListener('change', () => {
  chrome.storage.sync.set({ netflixEnabled: netflixToggle.checked });
});

hotstarToggle.addEventListener('change', () => {
  chrome.storage.sync.set({ hotstarEnabled: hotstarToggle.checked });
});

// Snooze Listener
snoozeBtn.addEventListener('click', () => {
  chrome.storage.sync.get(['snoozeUntil'], (data) => {
    const now = Date.now();
    const currentSnooze = data.snoozeUntil || 0;

    if (currentSnooze > now) {
      // Already snoozed -> Cancel snooze
      chrome.storage.sync.set({ snoozeUntil: 0 }, () => {
        updateUIState(masterToggle.checked, 0);
      });
    } else {
      // Start snooze for 1 hour
      const snoozeEnd = now + (60 * 60 * 1000);
      chrome.storage.sync.set({ snoozeUntil: snoozeEnd }, () => {
        updateUIState(masterToggle.checked, snoozeEnd);
      });
    }
  });
});

function updateUIState(masterEnabled, snoozeUntil) {
  const now = Date.now();
  const isSnoozed = snoozeUntil > now;

  // 1. Handle Site Settings Visibility
  if (masterEnabled) {
    siteSettings.style.opacity = '1';
    siteSettings.style.pointerEvents = 'auto';
    netflixToggle.disabled = false;
    hotstarToggle.disabled = false;
  } else {
    siteSettings.style.opacity = '0.5';
    siteSettings.style.pointerEvents = 'none';
    netflixToggle.disabled = true;
    hotstarToggle.disabled = true;
  }

  // 2. Handle Snooze Button
  if (isSnoozed) {
    snoozeBtn.classList.add('active');
    snoozeBtn.innerHTML = '🛑 Stop Snooze'; // Initial text
    if (snoozeInterval) clearInterval(snoozeInterval);

    // Update countdown
    updateSnoozeTimer(snoozeUntil);
    snoozeInterval = setInterval(() => {
      updateSnoozeTimer(snoozeUntil);
    }, 1000);
  } else {
    snoozeBtn.classList.remove('active');
    snoozeBtn.innerHTML = '💤 Snooze for 1h';
    if (snoozeInterval) clearInterval(snoozeInterval);
  }
}

function updateSnoozeTimer(endTime) {
  const now = Date.now();
  const diff = endTime - now;

  if (diff <= 0) {
    // Timer expired
    clearInterval(snoozeInterval);
    chrome.storage.sync.set({ snoozeUntil: 0 }); // Reset in storage
    updateUIState(masterToggle.checked, 0); // Reset UI
    return;
  }

  const minutes = Math.floor(diff / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);
  snoozeBtn.innerHTML = `🛑 Snoozing... (${minutes}:${seconds < 10 ? '0' : ''}${seconds})`;
}

// Handle footer links
document.querySelectorAll('a[href]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    chrome.tabs.create({ url: link.href });
  });
});
