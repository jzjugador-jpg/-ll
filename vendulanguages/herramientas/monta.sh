#!/bin/bash
# Une los fotogramas de cine.py en vídeos para la web: bash monta.sh CARPETA_DE_FOTOGRAMAS [escena…]   →  ../img/c_escena.mp4 y .webp (la última imagen). Aplica el revelado de color (revelado.cube)
D=$1; shift; L=$(dirname "$(realpath "$0")")/revelado.cube; I=$(dirname "$(realpath "$0")")/../img; cd "$D" || exit 1
for e in ${@:-$(ls -d */ | tr -d /)}; do
  ffmpeg -loglevel error -y -framerate 12 -i "$e/%03d.png" -vf "lut3d=$L" -c:v libx264 -preset veryslow -tune animation -crf 24 -pix_fmt yuv420p -movflags +faststart -an "$I/c_$e.mp4" && u=$(ls "$e"/*.png | tail -1) && ffmpeg -loglevel error -y -i "$u" -vf "lut3d=$L" -quality 80 "$I/c_$e.webp" && ls -la "$I/c_$e.mp4" "$I/c_$e.webp" | awk '{print $5,$9}'
done
