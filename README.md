# Netflix Auto Skip

A Chrome extension that automatically skips intros, recaps, and outros on Netflix.

## Features

- **Skip Intro** - Automatically clicks "Skip Intro" button
- **Skip Recap** - Automatically skips episode recaps
- **Skip Outro** - Skips to next episode when credits start
- **Continue Watching** - Dismisses "Are you still watching?" prompts
- **Toggle On/Off** - Disable via popup when you want to watch intros

## Installation

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the `netflix-auto-skip` folder

## Usage

The extension runs automatically on Netflix. Click the extension icon to toggle it on/off.

## How It Works

The extension uses a MutationObserver to detect when skip buttons appear on the Netflix player, then automatically clicks them. It checks for various Netflix UI elements including:

- `[data-uia="player-skip-intro"]`
- `[data-uia="player-skip-recap"]`
- `[data-uia="next-episode-seamless-button"]`
- And more...

## License

MIT
