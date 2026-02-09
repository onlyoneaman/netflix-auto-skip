#!/bin/bash

# Extract version from manifest.json
VERSION=$(grep '"version":' manifest.json | cut -d '"' -f 4)

# Create dist directory if it doesn't exist
mkdir -p dist

# Zip filename
ZIP_FILE="dist/netflix-auto-skip-v$VERSION.zip"

# Remove existing zip if any
rm -f "$ZIP_FILE"

# Create new zip
echo "Creating $ZIP_FILE..."
zip -r "$ZIP_FILE" \
    manifest.json \
    content.js \
    popup.html \
    popup.js \
    icons/ \
    LICENSE \
    PRIVACY.md \
    README.md \
    STORE_LISTING.md \
    -x "*.DS_Store" \
    -x "icons/icon_source.png"

echo "Done! Upload $ZIP_FILE to the Chrome Web Store."
