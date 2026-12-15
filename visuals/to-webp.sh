#!/usr/bin/env bash
# Converts rendered photo stills (kind photo in manifest.json) into the site's WebP files: <name>.webp at 1600 wide and <name>-800.webp.
# Usage: visuals/to-webp.sh <render-dir>; writes into public/visuals/. Needs cwebp on PATH (libwebp).
# Quality is chosen so each file stays well under the 300 KB budget the redesign set for photos.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
SRC="${1:?usage: visuals/to-webp.sh <render-dir>}"
OUT="$HERE/../public/visuals"
QUALITY=72
WIDE=1600
SMALL=800
for png in "$SRC"/photo-*.png; do
  name="$(basename "$png" .png)"
  cwebp -quiet -q "$QUALITY" -resize "$WIDE" 0 "$png" -o "$OUT/$name.webp"
  cwebp -quiet -q "$QUALITY" -resize "$SMALL" 0 "$png" -o "$OUT/$name-$SMALL.webp"
  echo "$name: $(wc -c < "$OUT/$name.webp") / $(wc -c < "$OUT/$name-$SMALL.webp") bytes"
done
