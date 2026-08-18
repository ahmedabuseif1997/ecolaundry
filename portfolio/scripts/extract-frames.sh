#!/usr/bin/env bash
# ════════════════════════════════════════════════════════════════
# Turn a generated Seedance clip into a scroll-scrub frame sequence.
#
#   ./scripts/extract-frames.sh hero.mp4 hero
#   ./scripts/extract-frames.sh builder.mp4 builder
#   ./scripts/extract-frames.sh closer.mp4 closer
#
# Then in js/config.js flip that clip's mode to "sequence".
# Requires ffmpeg. ~120 frames per 8s clip (15fps) is the sweet
# spot: enough for a buttery 360° scrub, light enough to preload.
# ════════════════════════════════════════════════════════════════
set -euo pipefail
SRC="${1:?usage: extract-frames.sh <clip.mp4> <hero|builder|closer> [fps]}"
NAME="${2:?usage: extract-frames.sh <clip.mp4> <hero|builder|closer> [fps]}"
FPS="${3:-15}"
DIR="$(cd "$(dirname "$0")/.." && pwd)/assets/frames/$NAME"
mkdir -p "$DIR"
rm -f "$DIR"/frame_*.webp
ffmpeg -hide_banner -loglevel error -i "$SRC" \
  -vf "fps=$FPS,scale=1600:-2:flags=lanczos" \
  -c:v libwebp -quality 82 -pix_fmt yuva420p \
  "$DIR/frame_%04d.webp"
COUNT=$(ls "$DIR"/frame_*.webp | wc -l | tr -d ' ')
printf '{ "pattern": "frame_#.webp", "pad": 4, "count": %s, "fps": %s }\n' "$COUNT" "$FPS" > "$DIR/manifest.json"
echo "✔ $COUNT frames → $DIR"
echo "  Now set clips.$NAME.mode = \"sequence\" in js/config.js"
