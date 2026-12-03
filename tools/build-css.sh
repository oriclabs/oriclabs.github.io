#!/bin/sh
# Regenerate site.css from tools/theme.css (the colour roles) and the classes
# the pages use.
set -e
cd "$(dirname "$0")/.."
npx --yes tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/theme.css -o site.css --minify
