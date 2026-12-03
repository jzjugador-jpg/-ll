#!/usr/bin/env bash
# Renderiza los 8 clips a MP4 720p con HyperFrames.
# HyperFrames pide una carpeta de proyecto con index.html: se crea una temporal por clip.
# Requiere: npx hyperframes (npm i -g hyperframes o npx) + ffmpeg.
set -euo pipefail
cd "$(dirname "$0")"
HF="${HF:-npx --yes hyperframes@0.10.10}"
TMP="$(mktemp -d)"; mkdir -p clips/mp4
for v in look turnon push take open hide run call; do
  mkdir -p "$TMP/$v"; cp "clips/$v.html" "$TMP/$v/index.html"
  $HF render "$TMP/$v" -o "clips/mp4/$v.mp4" --crf 36 -w 2
done
rm -rf "$TMP"
