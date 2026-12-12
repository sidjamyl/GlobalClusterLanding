#!/usr/bin/env bash
# Requires POV-Ray 3.7 with its standard includes, and FFmpeg with libwebp.
set -euo pipefail
cd "$(dirname "$0")/.."
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
povray -D +Iscripts/studio.pov +KFI1 +KFF8 +W720 +H720 +A0.14 +R2 +WT4 +UA +FN "+O$work/scene.png"
mkdir -p public/assets/studio
for number in {1..8}; do
  ffmpeg -y -loglevel error -i "$work/scene$number.png" -c:v libwebp -quality 92 "public/assets/studio/$number.webp"
done

# Optional full turns. Use the same meshes as the stills, plus the rear facades.
if [[ ${1:-} == --turns ]]; then
  for number in {1..5}; do
    povray -D +Iscripts/studio.pov Declare=Model="$number" Declare=Turn=1 \
      +KFI1 +KFF84 +KF1 +KC +W520 +H520 +A0.21 +R2 +WT3 +UA +FN "+O$work/turn.png"
    ffmpeg -y -loglevel error -framerate 21 -i "$work/turn%02d.png" \
      -c:v libwebp_anim -quality 83 -loop 0 -threads 2 "public/assets/studio/turn-$number.webp"
  done
fi
