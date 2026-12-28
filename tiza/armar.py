#!/usr/bin/env python3
"""Arma tiza/index.html (un solo archivo, sin dependencias) a partir de src/.

Uso:  python3 armar.py
"""
import base64, json, os, pathlib, sys

RAIZ = pathlib.Path(__file__).parent
SRC = RAIZ / 'src'
sys.path.insert(0, str(SRC))
sys.dont_write_bytecode = True
from temas import cargar_gramatica, cargar_temas

lee = lambda p: (SRC / p).read_text(encoding='utf-8')
LENGUAS = ('es', 'en')


def programa(idioma, temas):
    """id | título | gramática | vocabulario | puede | palabras | tabla | comparación"""
    exp = {x.split('|')[0]: x.split('|')[1:] for x in lee(f'{idioma}_exp.txt').strip().split('\n')}
    filas = []
    for x, t in zip(lee(f'{idioma}.txt').strip().split('\n'), temas, strict=True):
        campos = x.split('|')
        assert len(campos) == 6 and len(exp[campos[0]]) == 2 and campos[0] == t[idioma], campos[0]
        filas.append('|'.join(campos + exp[campos[0]]))
    return '\n'.join(filas)


temas = cargar_temas(SRC / 'temas')
gram = {l: cargar_gramatica(SRC / 'temas' / f'gramatica_{l}.txt') for l in LENGUAS}
for t in temas:
    assert all(t[l] in gram[l] for l in LENGUAS), t['es']
crudo = {l: programa(l, temas) for l in LENGUAS}
js_de = lambda o: json.dumps(o, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
arte = {p.stem: 'data:image/webp;base64,' + base64.b64encode(p.read_bytes()).decode() for p in sorted((SRC / 'arte').glob('*.webp'))}
# La interfaz en inglés: una línea por texto, «español => inglés».
ui_en = dict(x.split(' => ', 1) for x in lee('interfaz_en.txt').splitlines() if x.strip())
# GOOGLE_ID: solo si quieres que el botón «Conectar con Google» salga listo para todos (ver README).
datos = f"const CRUDO={js_de(crudo)};\nconst TEMAS={js_de(temas)};\nconst GRAM={js_de(gram)};\nconst ARTE={js_de(arte)};\nconst UI_EN={js_de(ui_en)};\nconst GOOGLE_ID={js_de(os.environ.get('GOOGLE_ID', ''))};"
js = '\n'.join(lee(p.relative_to(SRC)) for p in sorted((SRC / 'js').glob('*.js')))
assert '</script>' not in js and '</script>' not in datos
html = lee('base.html').replace('/*CSS*/\n', lee('estilo.css')).replace('/*DATOS*/', datos).replace('/*JS*/\n', js)
(RAIZ / 'index.html').write_text(html, encoding='utf-8')
kb = lambda n: f'{n / 1024:.0f} KB'
print(f'index.html: {kb(len(html.encode()))} · textos: {kb(len((js_de(temas) + js_de(gram)).encode()))} · dibujos: {kb(sum(map(len, arte.values())))} ({len(arte)})')
