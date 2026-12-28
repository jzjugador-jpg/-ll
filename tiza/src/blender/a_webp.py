"""Convierte los PNG de Blender en WebP livianos para Tiza.

Uso:  python a_webp.py CARPETA_PNG CARPETA_WEBP
Los íconos (i_*.png) salen a 176 px y el personaje a 320 px. La sombra del suelo se
desvanece antes del borde para que no se vea cortada sobre fondos de color.
"""
import sys, glob, os
from PIL import Image

ENT, SAL = sys.argv[1], sys.argv[2]
os.makedirs(SAL, exist_ok=True)
total = 0
for f in sorted(glob.glob(os.path.join(ENT, '*.png'))):
    nombre = os.path.basename(f)[:-4]
    im = Image.open(f).convert('RGBA')
    n = im.width
    px = im.load()
    for y in range(n):
        for x in range(n):
            r, g, b, a = px[x, y]
            if 0 < a < 235:  # sombra o borde suave: se apaga cerca del marco
                d = max(abs(x - n / 2), abs(y - n / 2)) / (n / 2)
                m = min(1, max(0, (1 - d) / .16))
                px[x, y] = (r, g, b, int(a * m * (.8 if a < 140 else 1)))
    lado = 176 if nombre.startswith('i_') else 320
    im = im.resize((lado, lado), Image.LANCZOS)
    sal = os.path.join(SAL, nombre + '.webp')
    im.save(sal, 'WEBP', quality=80, method=6, alpha_quality=80)
    total += os.path.getsize(sal)
    print(f'{nombre:12} {os.path.getsize(sal) / 1024:5.1f} KB')
print(f'total {total / 1024:.0f} KB')
