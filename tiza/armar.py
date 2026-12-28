#!/usr/bin/env python3
"""Arma tiza/index.html (un solo archivo, sin dependencias) a partir de src/.

Uso:  python3 armar.py
"""
import base64, pathlib

RAIZ = pathlib.Path(__file__).parent
SRC = RAIZ / 'src'
lee = lambda p: (SRC / p).read_text(encoding='utf-8')


def programa(idioma):
    """Une las unidades (palabras, frases, preguntas) con sus explicaciones."""
    exp = {x.split('|')[0]: x.split('|')[1:] for x in lee(f'{idioma}_exp.txt').strip().split('\n')}
    filas = []
    for x in lee(f'{idioma}.txt').strip().split('\n'):
        campos = x.split('|')
        assert len(campos) == 8 and len(exp[campos[0]]) == 4, campos[0]
        filas.append('|'.join(campos + exp[campos[0]]))
    texto = '\n'.join(filas)
    assert '`' not in texto and '\\' not in texto and '${' not in texto
    return texto


arte = {p.stem: 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode() for p in sorted((SRC / 'arte').glob('*.webp'))}
datos = 'const CRUDO={es:`%s`,en:`%s`};\nconst ARTE={%s};' % (programa('es'), programa('en'), ','.join(f"{k}:'{v}'" for k, v in arte.items()))
js = '\n'.join(lee(p.relative_to(SRC)) for p in sorted((SRC / 'js').glob('*.js')))
assert '</script>' not in js
html = lee('base.html').replace('/*CSS*/\n', lee('estilo.css')).replace('/*DATOS*/', datos).replace('/*JS*/\n', js)
(RAIZ / 'index.html').write_text(html, encoding='utf-8')
print(f'index.html: {len(html.encode()) / 1024:.0f} KB · arte: {sum(len(v) for v in arte.values()) / 1024:.0f} KB · {len(arte)} dibujos')
