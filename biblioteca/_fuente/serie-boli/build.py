#!/usr/bin/env python3
"""Ensambla una clase de la serie Boli (ruta «Cuento lo que pasó», clases 4, 5 y 6).

Uso (desde cualquier carpeta):
    python3 material/serie-boli/build.py fondo     → clases/clase-fondo-y-accion-era-de-noche.html
    python3 material/serie-boli/build.py historia  → clases/clase-mi-mejor-historia.html
    python3 material/serie-boli/build.py todas

Qué copia y de dónde:
- El CSS entero, el núcleo JS (ayudas, sonido, voz, efectos, el SVG de Boli) y la navegación
  (menú, abrir, cerrar, estrellas) salen LITERALMENTE de la clase 3,
  clases/clase-pasado-irregular-un-dia-me-paso-algo.html. Si se cambia algo ahí, se regenera aquí.
- Cada clase aporta cuatro piezas en esta carpeta: <id>_head.html (META, título),
  <id>.css (lo que añade), <id>_body.html (pantallas) y <id>.js (actividades, plan y certificado).

La evaluación (clase 6) también se ensambla aquí, pero SIN la navegación de menú y estrellas:
tiene otro formato (tres partes con peso, se avanza con Atrás / Siguiente). Comparte el CSS,
el sonido y a Boli para que el alumno reconozca la ruta.
    python3 material/serie-boli/build.py evaluacion → clases/evaluacion-ruta-cuento-lo-que-paso.html
"""
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
LIB = os.path.normpath(os.path.join(AQUI, '..', '..'))
CLASE3 = os.path.join(LIB, 'clases', 'clase-pasado-irregular-un-dia-me-paso-algo.html')

# id → (archivo de salida, ¿lleva la navegación de menú y estrellas?)
CLASES = {
    'fondo': ('clase-fondo-y-accion-era-de-noche.html', True),
    'historia': ('clase-mi-mejor-historia.html', True),
    'evaluacion': ('evaluacion-ruta-cuento-lo-que-paso.html', False),
}


def trozos():
    src = open(CLASE3, encoding='utf-8').read()
    css = src.split('<style>\n', 1)[1].split('</style>', 1)[0]
    ini = src.index('(function(){\n"use strict";')
    fin_core = src.index('/* ════════ LOS CINCO VERBOS')
    ini_nav = src.index('/* ════════ NAVEGACIÓN')
    fin_nav = src.index('/* ════════════════════════════════════════════════════════════════\n   LAS 12 ACTIVIDADES')
    return css, src[ini:fin_core], src[ini_nav:fin_nav]


def lee(nombre):
    return open(os.path.join(AQUI, nombre), encoding='utf-8').read()


def build(cid):
    css, core, nav = trozos()
    h = (lee(cid + '_head.html').rstrip('\n') + '\n<style>\n' + css + '/* ── lo que añade esta clase ── */\n' + lee(cid + '.css') +
         '</style>\n</head>\n<body>\n' + lee(cid + '_body.html').rstrip('\n') + '\n<script>\n' + core + (nav if CLASES[cid][1] else '') + lee(cid + '.js').rstrip('\n') +
         '\n})();\n</script>\n</body>\n</html>\n')
    out = os.path.join(LIB, 'clases', CLASES[cid][0])
    open(out, 'w', encoding='utf-8').write(h)
    print('ok', os.path.relpath(out, LIB), len(h), 'bytes')


if __name__ == '__main__':
    pedido = sys.argv[1] if len(sys.argv) > 1 else 'todas'
    for c in (CLASES if pedido == 'todas' else [pedido]):
        build(c)
