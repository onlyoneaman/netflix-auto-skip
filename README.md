# Netflix Auto Skip

A Chrome extension that automatically skips intros, recaps, and outros on Netflix.

## Features

- **Skip Intro** - Automatically clicks "Skip Intro" button
- **Skip Recap** - Automatically skips episode recaps
- **Skip Outro** - Skips to next episode when credits start
- **Continue Watching** - Dismisses "Are you still watching?" prompts
- **Toggle On/Off** - Disable via popup when you want to watch intros

## Installation

### From Chrome Web Store

Coming soon!

### Manual Installation (Developer Mode)

1. Clone or download this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the `netflix-auto-skip` folder

## Usage

The extension runs automatically on Netflix. Click the extension icon to toggle it on/off.

## How It Works

The extension uses a MutationObserver to detect when skip buttons appear on the Netflix player, then automatically clicks them. It monitors for various Netflix UI elements including:

- Skip Intro button
- Skip Recap button
- Next Episode / Skip Outro button
- "Are you still watching?" continue button

## Privacy

This extension:
- Does NOT collect any personal data
- Does NOT track browsing history
- Does NOT send any data to external servers
- Only stores your on/off preference locally

See [PRIVACY.md](PRIVACY.md) for the full privacy policy.

## Author

**Aman**
[amankumar.ai](https://amankumar.ai)

## License

MIT License - see [LICENSE](LICENSE) for details.
