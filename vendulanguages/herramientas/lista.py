"""Escribe js/dibujos.js: qué caras (b, p, w) y qué gestos (h, j, n, s) tiene dibujados cada personaje."""
import re; from pathlib import Path
R = Path(__file__).resolve().parent.parent; C, G = {}, {}
for f in sorted((R / 'img').glob('*.webp')):
    if m := re.match(r'^a_(.+)_([hjns])$', f.stem): G[m[1]] = G.get(m[1], '') + m[2]
    elif m := re.match(r'^(.+)-([bpw])$', f.stem): C[m[1]] = C.get(m[1], '') + m[2]
j = lambda d: '{ ' + ', '.join(f"{k}: '{v}'" for k, v in d.items()) + ' }'
(R / 'js/dibujos.js').write_text(f"/* Generado por herramientas/lista.py: caras y gestos dibujados de cada personaje */\nconst CARAS = {j(C)};\nconst GEST = {j(G)};\n")
