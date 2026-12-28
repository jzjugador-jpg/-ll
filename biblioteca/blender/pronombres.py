"""Unidad «Lo, la, los, las»: Tino el pingüino detective, los dobles de las películas, los paquetes, el patinete y el remolque.
Uso: python pronombres.py CARPETA [nombres… | i/n]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos
from heroes import FELIZ, POSTURA, POSES, R, G, B, Y, O, K, V, T, N, W, M, eco
from antes import pon
C1, C2, GA, GO = '#2F3E66', '#25304F', '#B98652', '#8E5F35'
def gorra(z):
    bola(0, .05, z, .92, GA, (1.05, 1, .62)); [tubo([(x, -.86 + abs(x) * .3, z + .1), (x * .7, -.5, z + .48), (x * .3, .1, z + .6)], .035, GO) for x in (-.6, -.2, .2, .6)]
    caja(0, -.95, z - .1, 1.35, .75, .14, GO, .06, (14, 0, 0)); [bola(s * .98, .05, z - .28, .32, GA, (.45, .9, 1.1)) for s in (-1, 1)]; bola(0, .05, z + .6, .16, GO)
def pico(p, ab, z):
    if p == 'mal': cil(0, -1.3, z, .24, .5, O, .03, (112, 0, 0), r2=.04); return
    if ab or p in ('sorpresa', 'achis'): cil(0, -1.32, z + .08, .25, .55, O, .03, (74, 0, 0), r2=.04); cil(0, -1.25, z - .17, .2, .45, '#E0662A', .03, (118, 0, 0), r2=.04); bola(0, -1.12, z - .05, .16, '#7A1F3D')
    else: cil(0, -1.32, z, .26, .55, O, .03, (90, 0, 0), r2=.04)
def lupa(x, y, z, k=1): aro(x, y, z + .55 * k, .42 * k, .09 * k, Y, (90, 0, 0)); cil(x, y + .02, z + .55 * k, .38 * k, .05, '#BFE8FF', .02, (90, 0, 0), brillo=.05); tubo([(x, y, z + .1 * k), (x, y, z - .35 * k)], .09 * k, M)
def tin(p, ab=False, pies=O, zap=False):
    bola(0, 0, -.35, 1.3, C1, (1, .92, 1.18)); bola(0, -.42, -.55, 1.02, W, (.98, .82, 1.12)); bola(0, 0, .78, 1.08, C1, (1.02, .94, .92)); [bola(s * .4, -.62, .72, .5, W, (1, .75, 1.05)) for s in (-1, 1)]
    ojos(0, -1.12, .8, .38, .19, {'achis': 'mal', **FELIZ}.get(p, p)); pico(p, ab, .42); gorra(1.45); aro(0, -.05, .02, .92, .17, R, (6, 0, 0)); caja(.5, -1.12, -.5, .32, .14, .8, R, .07, (0, -8, 0))
    if p == 'gafas':
        for s in (-1, 1): caja(s * .38, -1.24, .83, .68, .12, .44, N, .05, brillo=.08); caja(s * .38 - .12, -1.31, .92, .17, .02, .09, '#8FB6FF', .01, luz=.5)
        caja(0, -1.24, .9, .3, .1, .1, N, .03)
    for s, m in zip((1, -1), POSTURA[p]):
        q = (m[0] * .95, m[1], m[2] * .85 - .1); tubo([(s * .95, 0, .0), (s * 1.3, -.12, (q[2]) / 2 - .1), q], .24, C2); bola(*q, .27, C2, (1, .7, 1))
        if s > 0 and p not in ('piensa', 'gafas', 'duerme', 'mal'): lupa(q[0] + .05, q[1] - .25, q[2] + .25, .85)
    for s in (-1, 1):
        if zap: bola(s * .55, -.45, -1.85, .5, K, (1, 1.4, .72)); aro(s * .55, -.25, -1.6, .36, .13, W); bola(s * .55, -1.05, -1.72, .17, Y)
        else: bola(s * .52, -.5, -1.9, .42, pies, (1, 1.45, .4)); [bola(s * .52 + d, -1.02, -1.93, .14, pies, (1, 1.2, .8)) for d in (-.24, 0, .24)]
D = {}
def d(f): D[f.__name__] = f; return f
def _doble(c, c2, falda=False):
    """un especialista de cine: casco, gafas de aviador, rodilleras y una estrella. No lleva cara de nadie: por eso puede ser cualquiera"""
    if falda: cil(0, 0, -.85, 1.0, 1.35, c, .15, r2=.55)
    else: bola(0, 0, -.75, .85, c, (.95, .8, 1.05))
    bola(0, 0, .65, .95, '#F2C3A0', (1, .92, .95)); bola(0, .08, .85, 1.03, c, (1.03, .96, .9)); caja(0, -.05, .98, .28, 2.0, 1.5, W, .1); caja(0, -.94, .68, 1.5, .22, .5, N, .2); [bola(s * .36, -1.04, .68, .25, '#9FE3FF', (1.1, .4, .85), brillo=.05) for s in (-1, 1)]; [bola(s * .36 - .08, -1.14, .76, .06, W, luz=1) for s in (-1, 1)]
    from personajes import boca; boca(0, -.93, .26, .2, 'feliz'); [tubo([(s * .7, 0, -.35), (s * 1.15, -.15, -.6), (s * .95, -.45, -.95)], .19, c) for s in (-1, 1)]; [bola(s * .95, -.48, -.98, .24, c2) for s in (-1, 1)]
    [tubo([(s * .38, 0, -1.3), (s * .4, 0, -1.9)], .2, c2) for s in (-1, 1)]; [bola(s * .4, -.2, -1.58, .2, Y, (1, .6, 1)) for s in (-1, 1)]; [bola(s * .43, -.15, -2.0, .28, N, (1, 1.35, .65)) for s in (-1, 1)]
def uno(m): _doble(*((R, '#B32431', True) if m else (B, '#2A66C8', False)))
@d
def do_lo(): uno(0)
@d
def do_la(): uno(1)
@d
def do_los(): pon(uno, 0, dx=-.85, dy=.3, k=.82); pon(uno, 0, dx=.85, dy=-.3, dz=-.1, k=.82)
@d
def do_las(): pon(uno, 1, dx=-.9, dy=.3, k=.82); pon(uno, 1, dx=.9, dy=-.3, dz=-.1, k=.82)
@d
def biombo():
    for i, x in enumerate((-1.45, 0, 1.45)): caja(x, (.18, -.1, .18)[i], 0, 1.5, .16, 3.4, (V, '#A98BFF', V)[i], .1, (0, 0, (-14, 0, 14)[i])); caja(x, (.08, -.2, .08)[i], .1, 1.1, .1, 2.6, '#EDE6FF', .06, (0, 0, (-14, 0, 14)[i])); bola(x, (-.05, -.3, -.05)[i], .9, .28, Y, (1, .3, 1))
@d
def aro_fuego():
    aro(0, 0, .35, 1.45, .16, '#5A6680', (90, 0, 0)); tubo([(0, 0, -1.2), (0, 0, -2.1)], .13, '#5A6680'); caja(0, 0, -2.15, 1.6, .9, .2, '#5A6680', .08)
    for k in range(16):
        a = k * math.pi / 8; x, z = math.cos(a) * 1.55, .35 + math.sin(a) * 1.55; cil(x * 1.08, -.05, z + .2, .3, .85 + .2 * (k % 2), (O, R)[k % 2], .05, (0, 90 - math.degrees(a), 0) if False else (0, 0, 0), r2=.03, luz=.5); cil(x * 1.08, -.22, z + .1, .16, .5, Y, .03, r2=.02, luz=.8)
@d
def buzon():
    tubo([(0, 0, -.9), (0, 0, -2.0)], .2, M); caja(0, 0, 0, 2.6, 1.7, 1.5, R, .2); cil(0, 0, .72, 1.3, 1.7, R, .1, (90, 0, 0)); cil(0, -.88, .72, 1.12, .1, '#B32431', .04, (90, 0, 0)); caja(0, -.88, .02, 2.25, .1, 1.35, '#B32431', .06); caja(0, -.98, .55, 1.7, .12, .32, N, .08); caja(1.45, -.2, .75, .12, .14, 1.4, Y, .04); caja(1.45, -.55, 1.3, .12, .7, .42, Y, .04)
def _caja(c='#D9A066'): caja(0, 0, 0, 2.5, 1.9, 2.0, c, .12); caja(0, -.02, 0, .42, 1.96, 2.06, R, .04); caja(0, -.02, 0, 2.56, 1.99, .4, R, .04)
@d
def paquete(): _caja(); [bola(s * .45, -.2, 1.25, .4, R, (1.2, .6, .7), (0, s * -24, 0)) for s in (-1, 1)]; bola(0, -.25, 1.2, .2, R); caja(.65, -1.02, .55, 1.1, .08, .65, W, .04, (0, 6, 0)); [tubo([(.3, -1.08, .65 - i * .2), (1.0, -1.08, .6 - i * .2)], .035, N) for i in range(2)]
@d
def etiqueta(): caja(.2, 0, 0, 2.7, .22, 1.6, '#FFF1CE', .12, (0, -8, 0)); cil(-1.2, -.02, -.15, .8, .22, '#FFF1CE', .05, (90, 0, 0)); aro(-1.35, -.15, -.18, .2, .07, Y, (90, 0, 0)); tubo([(-1.35, -.1, -.1), (-1.9, -.15, .6), (-1.6, -.1, 1.3), (-2.2, -.1, 1.6)], .06, R); [tubo([(-.5, -.15, .3 - i * .4), (1.2, -.15, .52 - i * .4)], .055, N) for i in range(2)]
@d
def patinete(): [cil(s * 1.35, 0, -1.55, .36, .22, N, .06, (90, 0, 0)) for s in (-1, 1)]; [cil(s * 1.35, -.12, -1.55, .16, .1, Y, .03, (90, 0, 0)) for s in (-1, 1)]; caja(-.1, 0, -1.25, 2.9, .75, .18, T, .08); tubo([(1.35, 0, -1.5), (1.15, 0, 1.3)], .12, '#5A6680'); tubo([(1.15, -.65, 1.35), (1.15, .65, 1.35)], .1, '#5A6680'); [bola(1.15, s * .7, 1.35, .17, K) for s in (-1, 1)]
@d
def coche_v():
    """el coche del verbo: el letrero va en la puerta y se escribe desde la página"""
    caja(0, 0, -.3, 4.4, 1.7, 1.2, Y, .35); caja(-.2, 0, .75, 2.5, 1.5, 1.2, Y, .4); [caja(-.2 + s * .62, -.72, .8, 1.0, .12, .75, '#9FE3FF', .14, brillo=.08) for s in (-1, 1)]; caja(0, -.88, -.25, 3.1, .1, .72, W, .08); [(cil(s * 1.35, -.72, -.95, .52, .35, N, .1, (90, 0, 0)), cil(s * 1.35, -.92, -.95, .24, .1, '#C9D3E3', .04, (90, 0, 0))) for s in (-1, 1)]; bola(2.15, -.5, -.2, .2, W, luz=.8); bola(-2.2, -.5, -.2, .16, R, luz=.4); aro(-2.4, -.2, -.65, .17, .06, '#5A6680', (90, 0, 0))
@d
def remolque(): caja(0, 0, -.45, 3.0, 1.6, .75, V, .14); caja(0, -.82, -.42, 2.3, .1, .45, W, .06); [(cil(x, -.72, -.98, .42, .3, N, .08, (90, 0, 0)), cil(x, -.9, -.98, .19, .08, '#C9D3E3', .03, (90, 0, 0))) for x in (0,)]; tubo([(1.4, 0, -.7), (2.2, 0, -.7)], .1, '#5A6680'); aro(2.35, 0, -.7, .17, .06, '#5A6680', (90, 0, 0))
@d
def zapatillas(): [(bola(x, y, -.4, .8, K, (.82, 1.35, .62)), aro(x, y + .35, 0, .55, .2, W, (10, 0, 0)), bola(x, y - .95, -.1, .26, Y), bola(x, y - .1, .2, .4, '#C94F82', (1, 1, .3))) for x, y in ((-.85, 0), (.95, -.35))]
@d
def libreta():
    caja(0, .1, 0, 2.6, .4, 3.5, '#3A3A7A', .14, (0, -5, 0)); caja(.05, -.13, 0, 2.35, .2, 3.25, W, .05, (0, -5, 0)); [aro(-1.15 + z * -.09, -.1, z, .17, .05, '#C9D3E3', (90, 0, 0)) for z in (-1.3, -.65, 0, .65, 1.3)]
    for i, c in enumerate((R, B, G, O)): bola(-.62 - (1 - i * .75) * .08, -.27, 1.1 - i * .72, .2, c, (1, .3, 1)); tubo([(-.25 - (1 - i * .75) * .08, -.26, 1.18 - i * .72), (.95 - (1 - i * .75) * .08, -.26, 1.08 - i * .72)], .05, N); tubo([(-.25 - (1 - i * .75) * .08, -.26, .97 - i * .72), (.6 - (1 - i * .75) * .08, -.26, .94 - i * .72)], .035, '#9FB2CF')
def _cosas(k=1):
    bola(-1.7, 0, .35, .42, R); aro(-1.7, 0, .35, .42, .05, W, (70, 20, 0)); caja(-.6, 0, .3, .55, .5, .65, B, .1); cil(.5, 0, .25, .35, .5, G, .08, r2=.2); bola(1.6, 0, .3, .4, '#B5764A'); [bola(1.6 + s * .28, -.02, .62, .16, '#B5764A') for s in (-1, 1)]
@d
def estante_p():
    """la estantería de los objetos perdidos: cada cosa con su etiqueta"""
    caja(0, .5, 0, 5.2, .2, 5.0, '#8E6BD6', .08); [caja(s * 2.5, 0, 0, .22, 1.3, 5.0, '#6B4BB0', .08) for s in (-1, 1)]; [caja(0, 0, z, 5.0, 1.3, .2, '#6B4BB0', .06) for z in (-2.4, -.75, .9, 2.4)]
    pon(_cosas, dz=-2.35); pon(lambda: (tubo([(-1.9, 0, .15), (-1.3, 0, .3), (-1.6, 0, .55)], .17, O), aro(-.4, 0, .55, .4, .1, Y, (90, 0, 0)), caja(.7, 0, .45, .5, .4, .85, T, .1), bola(1.7, 0, .4, .4, K)), dz=-.7); pon(lambda: (caja(-1.6, 0, .3, .8, .5, .55, Y, .1), bola(-.3, 0, .35, .4, G), cil(.8, 0, .4, .3, .75, R, .08), caja(1.75, 0, .35, .7, .5, .6, V, .12)), dz=.95)
    [(caja(x, -.75, z, .55, .06, .3, '#FFF1CE', .04, (0, 8, 0)), tubo([(x, -.75, z + .15), (x, -.6, z + .4)], .02, N)) for z in (-2.1, -.45, 1.2) for x in (-1.65, -.5, .65, 1.75)]
@d
def puerta_p():
    caja(0, .15, 0, 3.0, .3, 4.6, '#5A3E8C', .1); caja(0, -.05, -.05, 2.5, .25, 4.2, '#8E6BD6', .1); [caja(0, -.2, z, 1.8, .1, 1.2, '#7A57C4', .1) for z in (-1.15,)]; bola(.95, -.35, -.25, .17, Y); caja(0, -.28, .95, 2.0, .12, 1.0, '#FFF1CE', .08, (0, -4, 0)); [tubo([(-.7, -.36, 1.15 - i * .32), (.7 - i * .3, -.36, 1.25 - i * .32)], .06, N) for i in range(2)]; bola(-.95, -.36, 1.38, .08, R); bola(.95, -.36, 1.3, .08, R)
@d
def caja_sin():
    """la última caja: vacía y con la etiqueta en blanco"""
    c = '#D9A066'; caja(0, .8, -.4, 2.8, .16, 1.9, c, .05); caja(0, -.8, -.4, 2.8, .16, 1.9, c, .05); [caja(s * 1.35, 0, -.4, .16, 1.7, 1.9, c, .05) for s in (-1, 1)]; caja(0, 0, -1.3, 2.8, 1.7, .12, c, .04); caja(0, 0, -1.2, 2.5, 1.4, .06, '#8A5A34', .02); [caja(s * 1.75, 0, .62, 1.0, 1.6, .12, '#E6B47C', .04, (0, s * 28, 0)) for s in (-1, 1)]; caja(0, -.92, -.35, 1.5, .08, .85, W, .05)
@d
def tin_zapas(): tin('feliz', True, zap=True)
@d
def eco_regalo():
    pon(lambda: eco('alegre'), dx=0, dy=.6, dz=.5, k=.82); pon(_caja, B, dx=0, dy=-1.6, dz=-1.6, k=.6); [bola(x, -1.6, z, .11, c) for x, z, c in ((-1.4, .6, Y), (1.5, .4, K), (-1.7, -.5, G), (1.7, -.6, O), (-1.0, 1.7, R), (1.1, 1.9, Y))]; caja(-.35, -1.5, -.75, 1.6, 1.2, .16, B, .05, (0, 28, 0))
@d
def tin_eco(): pon(lambda: tin('hola', True, zap=True), dx=-1.45, k=.72); pon(lambda: eco('alegre'), dx=1.45, dz=-.05, k=.72)
@d
def movil():
    caja(0, 0, 0, 2.0, .34, 3.7, N, .3); caja(0, -.16, 0, 1.76, .08, 3.42, '#6FC3FF', .16, luz=.35); caja(0, -.2, 1.55, .5, .06, .13, N, .05); cil(0, -.21, -1.45, .13, .04, W, .01, (90, 0, 0))
    for i, c in enumerate((R, G, Y, V, O, W, K, T, B)): caja(-.52 + i % 3 * .52, -.22, .95 - i // 3 * .55, .38, .06, .38, c, .09)
def cuarto(noche):
    """la habitación de los objetos perdidos"""
    p, p2, s1, e1, e2 = ('#2E2A66', '#28245C', '#4B3A85', '#5A46A0', '#3B3078') if noche else ('#E4DBFF', '#DACEFF', '#C9A878', '#B79AF0', '#F3EDFF')
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); [caja(-15 + i * 2.5, 13.7, 3, 1.25, .1, 30, p2, .01, brillo=.95) for i in range(13)]; caja(0, -2, -5.6, 50, 26, 1, s1, .1, brillo=.7); J = [R, B, Y, G, O, K, T, V]
    bola(0, 1, -5.0, 5.5, '#8E6BD6' if noche else '#FFE1A8', (1.5, .6, .03))
    for s in (-1, 1):
        caja(s * 11.2, 6, 1.0, 6.2, 1.5, 12.4, e1, .2, brillo=.8); caja(s * 11.2, 5.3, 1.0, 5.6, .5, 11.8, e2, .1, brillo=.9)
        for i, z in enumerate((-3.9, -1.2, 1.5, 4.2)):
            caja(s * 11.2, 4.7, z - .1, 6.0, 1.7, .22, e1, .08)
            for k in range(3):
                x, c = s * 11.2 - 1.9 + k * 1.9, J[(k * 3 + i * 2 + (4 if s > 0 else 0)) % 8]; q = (k + i + (s > 0)) % 5
                if q == 0: bola(x, 4.4, z + .65, .6, c)
                elif q == 1: caja(x, 4.4, z + .6, 1.1, .9, 1.1, c, .15)
                elif q == 2: bola(x, 4.4, z + .55, .52, '#B5764A'); bola(x, 4.2, z + 1.2, .4, '#B5764A'); [bola(x + t * .32, 4.2, z + 1.5, .16, '#B5764A') for t in (-1, 1)]
                elif q == 3: cil(x, 4.4, z + .5, .5, .9, c, .1, r2=.32)
                else: aro(x, 4.4, z + .7, .5, .17, c, (90, 0, 0))
                caja(x + .2, 3.6, z + .25, .75, .08, .4, '#FFF1CE', .04, (0, 8, 0))
    tubo([(0, 5, 7), (0, 5, 5.6)], .05, N); cil(0, 5, 5.4, .9, .5, Y, .1, r2=.3); bola(0, 4.9, 5.05, .4, '#FFE9A0', luz=2.4 if noche else .9)
def todos():
    for p in POSES: yield 'tin-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'tin-{p}-b'
    yield from (*D, 'fondo-objetos-peque', 'fondo-objetos-teen')
ALTO = {'do_los': 5.0, 'do_las': 5.0, 'biombo': 4.8, 'aro_fuego': 5.4, 'buzon': 4.8, 'paquete': 4.4, 'etiqueta': 4.8, 'patinete': 4.4, 'coche_v': 5.2, 'remolque': 4.8, 'zapatillas': 3.8, 'libreta': 4.6, 'estante_p': 6.4, 'puerta_p': 5.4, 'caja_sin': 5.0, 'tin_zapas': 5.4, 'eco_regalo': 6.2, 'tin_eco': 6.4}
CZ = {'eco_regalo': .2, 'buzon': -.1, 'aro_fuego': 0, 'paquete': .3, 'patinete': -.1, 'zapatillas': -.1, 'coche_v': 0, 'remolque': -.5, 'caja_sin': -.2, 'tin_zapas': .1, 'do_lo': -.2, 'do_la': -.2, 'do_los': -.2, 'do_las': -.2}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('tin-'): p = m[4:]; tin(p, ab); render(f, 480, 520, 5.5, (.22, 0, 0), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        elif m.startswith('fondo'): cuarto(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.8), (0, 0, CZ.get(m, 0)), {'zapatillas': 30, 'caja_sin': 30}.get(m, 10), 0 if m in ('coche_v', 'remolque', 'patinete', 'aro_fuego', 'biombo', 'estante_p', 'etiqueta', 'libreta', 'eco_regalo', 'tin_eco') else -14, ms)
        print('hecho', n, flush=True)
