#!/usr/bin/env bash
# Cuts public/hero.mp4 into evenly spaced WebP frames (first..last):
# 100 frames at 1280px (public/frames) and 60 frames at 800px (public/frames-mobile).
set -euo pipefail
cd "$(dirname "$0")/.."
dur=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/hero.mp4)

cut() { # dir count width quality
  rm -rf "$1" && mkdir -p "$1"
  # tpad keeps the final frame from being dropped by the fps filter
  ffmpeg -v error -y -i public/hero.mp4 \
    -vf "tpad=stop_mode=clone:stop=2,fps=$(($2 - 1))/${dur},scale='min($3,iw)':-2" -frames:v "$2" -c:v libwebp -quality "$4" \
    "$1/frame-%03d.webp"
  echo "$1: $(ls "$1" | wc -l) frames"
}

cut public/frames 100 1280 75
cut public/frames-mobile 60 800 70
