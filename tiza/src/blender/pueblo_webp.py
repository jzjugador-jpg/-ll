"""Convierte los PNG del pueblo (pueblo.py) en WebP livianos.

Uso:  python pueblo_webp.py CARPETA_PNG CARPETA_WEBP
Vecinos (v_*): 240x320 con transparencia, sin la sombra larga del suelo. Lugares (l_*): 450x800.
"""
import sys, glob, os
from PIL import Image

ENT, SAL = sys.argv[1], sys.argv[2]
os.makedirs(SAL, exist_ok=True)
total = 0
for f in sorted(glob.glob(os.path.join(ENT, '*.png'))):
    nombre = os.path.basename(f)[:-4]
    im = Image.open(f)
    if nombre.startswith('v_'):
        im = im.convert('RGBA')
        px = im.load()
        for y in range(im.height):
            for x in range(im.width):
                r, g, b, a = px[x, y]
                if a < 200:  # la sombra la dibuja el reproductor
                    px[x, y] = (r, g, b, 0 if a < 150 else a)
        im = im.resize((240, 320), Image.LANCZOS)
        op = dict(quality=74, method=6, alpha_quality=80)
    else:
        im = im.convert('RGB').resize((450, 800), Image.LANCZOS)
        op = dict(quality=62, method=6)
    sal = os.path.join(SAL, nombre + '.webp')
    im.save(sal, 'WEBP', **op)
    total += os.path.getsize(sal)
print(f'total {total / 1024:.0f} KB')
