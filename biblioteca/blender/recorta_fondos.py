"""Quita la franja negra de abajo de los fondos (donde acaba el suelo): recorta y vuelve a 1600x900. Uso: python3 recorta_fondos.py carpeta"""
import sys, glob
from PIL import Image
for f in sorted(glob.glob(sys.argv[1] + '/fondo-*.webp')):
    i = Image.open(f).convert('RGB'); W, H = i.size; h = H
    while h > H * .7 and all(sum(i.getpixel((x, h - 1))) < 40 for x in range(0, W, W // 40)): h -= 1
    if h == H: continue
    h -= 4; w = round(h * W / H); x = (W - w) // 2
    i.crop((x, 0, x + w, h)).resize((W, H), Image.LANCZOS).save(f, quality=84, method=6); print(f.split('/')[-1], H, '→', h)
