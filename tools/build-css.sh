#!/bin/sh
# Regenerate site.css from the classes the pages use. The version matches the
# one the pages used to load from Tailwind's CDN.
set -e
cd "$(dirname "$0")/.."
printf '@tailwind base;\n@tailwind components;\n@tailwind utilities;\n' > tools/.input.css
npx --yes tailwindcss@3.4.17 -c tools/tailwind.config.js -i tools/.input.css -o site.css --minify
rm tools/.input.css
