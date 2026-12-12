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
