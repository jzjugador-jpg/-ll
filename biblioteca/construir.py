#!/usr/bin/env python3
"""Genera index.html a partir de mapa.json y de los metadatos de cada clase.
Para publicar una clase nueva: guarda el .html en clases/, escribe su nombre (sin .html)
en el hueco que le toca de mapa.json y ejecuta: python3 construir.py"""
import json, re, sys
from pathlib import Path
A = Path(__file__).resolve().parent

def clase(x):
    f = A / 'clases' / f'{x}.html'
    if not f.exists():
        if ' ' not in x and '-' in x: sys.exit(f'mapa.json nombra «{x}» pero no existe clases/{x}.html')
        return {'titulo': x}
    m = re.search(r'<!--META\s*(.*?)-->', f.read_text('utf-8'), re.S)
    d = dict((p.strip() for p in l.split(':', 1)) for l in (m[1] if m else '').splitlines() if ':' in l)
    r = {k: d[k] for k in ('titulo', 'tema', 'objetivo', 'nivel', 'edad', 'duracion') if d.get(k)}
    r.setdefault('titulo', x); r['archivo'] = f'clases/{x}.html'
    if (A / 'tareas' / f'{x}.pdf').exists(): r['pdf'] = f'tareas/{x}.pdf'
    if 'assets/motor.js' in f.read_text('utf-8'): r['modos'] = 1
    return r

m = json.loads((A / 'mapa.json').read_text('utf-8')); usadas = []
for g in [u for n in m['niveles'] for u in n['unidades']] + m['aparte']:
    for k in ('clases', 'extra'):
        if k in g: usadas += g[k]; g[k] = [clase(x) for x in g[k]]
    if (s := g.get('serie')): usadas += s['clases']; s['clases'] = [clase(x) for x in s['clases']]
for f in sorted((A / 'clases').glob('*.html')):
    if f.stem not in usadas: print('Sin sitio en mapa.json:', f.stem)
t = (A / 'plantilla.html').read_text('utf-8').replace('/*DATOS*/', json.dumps(m, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
(A / 'index.html').write_text(t, 'utf-8')
# datos para el certificado de cada unidad
us = [(n, u) for n in m['niveles'] for u in n['unidades']]
d = {u['id']: {'t': u['titulo'], 'n': n['id'], 'c': n['color'], 'i': u['icono'], 'p': u['puede'], 'l': [x['titulo'] for x in u['clases']], 's': us[k + 1][1]['titulo'] if k + 1 < len(us) else ''} for k, (n, u) in enumerate(us)}
for n, u in us:  # las miniseries llevan su propio certificado
    if (s := u.get('serie')): d[s['id']] = {'t': s['titulo'], 'n': n['id'], 'c': n['color'], 'i': s['icono'], 'p': s['puede'], 'l': [x['titulo'] for x in s['clases']], 's': ''}
r = {}
for f in (A / 'clases').glob('*.html'):
    h = f.read_text('utf-8')
    if (q := re.search(r"unidad:'([^']+)', n:(\d)", h)): r.setdefault(q[1], {})[int(q[2]) - 1] = re.search(r"puede:'([^']+)'", h)[1]
for k, v in r.items(): d[k]['r'] = [v.get(i, d[k]['l'][i]) for i in range(4)]
(A / 'assets/unidades.js').write_text('window.UNIDADES=' + json.dumps(d, ensure_ascii=False) + ';', 'utf-8')
mt = A / 'assets/motor.js'; ims = ' '.join(sorted(f.stem for f in (A / 'assets/img').glob('*.webp')))
mt.write_text(re.sub(r"DIBUJOS = new Set\('[^']*'", f"DIBUJOS = new Set('{ims}'", mt.read_text('utf-8')), 'utf-8')
c = [x for n in m['niveles'] for u in n['unidades'] for x in u['clases']]
print(f"index.html listo: {sum('archivo' in x for x in c)} de {len(c)} clases del mapa publicadas.")
