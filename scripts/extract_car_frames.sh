#!/bin/bash
# Description: Extract frames from the source MP4 into WEBP format for progressive loading.

mkdir -p public/flipbook/car

# Extract frames to WEBP (keep 24fps)
ffmpeg -i "public/Car_transforms_explodedview_state_delpmaspu_.mp4" \
  -vf "fps=24" -q:v 80 -start_number 0 \
  "public/flipbook/car/frame_%04d.webp"

# Poster (first frame)
ffmpeg -i "public/Car_transforms_explodedview_state_delpmaspu_.mp4" \
  -vf "select=eq(n\,0)" -frames:v 1 -q:v 80 \
  "public/flipbook/car/poster.webp"

echo "Frames extracted successfully!"
