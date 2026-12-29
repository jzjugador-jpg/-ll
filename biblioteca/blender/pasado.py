"""Unidades «Más, menos, igual», «Hoy he hecho…» y «Ayer: lo que pasó»: Coco, el Plátano Karateka, Chip y sus cosas.
Uso: python pasado.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco
from antes import pon
PL, GD, CO, CR = '#C9D3E3', '#E8A400', '#B57B45', '#E8CFA0'
def _gafas(y, z, s=.42, a=.72):
    [caja(q * s, y, z, a, .12, .44, N, .05, brillo=.08) for q in (-1, 1)]; caja(0, y, z + .07, .3, .1, .1, N, .03)
def coc(p, ab=False):
    """un chigüire tranquilo con sombrero de explorador y un metro en el cinturón"""
    q = {'achis': 'mal'}.get(p, FELIZ.get(p, p)); bola(0, .1, -.7, 1.15, CO, (1.02, .95, 1.05)); caja(0, -.35, .75, 1.65, 1.6, 1.45, CO, .55); caja(0, -1.15, .42, 1.25, .8, .9, '#9A6335', .36); bola(0, -1.56, .68, .3, N, (1.25, .6, .7))
    ojos(0, -1.18, 1.12, .52, .19, q); boca(0, -1.58, .22, .24, {'mareo': 'mal'}.get(p, q), abierta=ab)
    for s in (-1, 1): bola(s * .82, -.05, 1.35, .24, CO); bola(s * .82, -.2, 1.35, .12, '#F2B48C'); bola(s * .86, -.95, .62, .14, '#FF9F8A', (.5, .6, .8)); tubo([(s * .5, 0, -1.55), (s * .5, 0, -2.0)], .2, CO); bola(s * .55, -.2, -2.08, .3, '#7A4C26', (1, 1.35, .62))
    if p == 'gafas': _gafas(-1.36, 1.14, .5, .8)
    bola(0, -.25, 1.62, .88, CR, (1, 1, .58)); cil(0, -.25, 1.56, 1.35, .12, '#D9BC86', .05); aro(0, -.25, 1.66, .87, .08, R)
    caja(0, -1.02, -.95, .62, .28, .62, Y, .12); caja(0, -1.18, -.95, .3, .06, .3, N, .04); tubo([(-1.05, -.2, -.85), (-.5, -.95, -.98), (.5, -.95, -.98), (1.05, -.2, -.85)], .07, N)
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * .96, m[1] - .2, m[2] * .85 - .15); tubo([(s * .85, -.05, -.35), (s * 1.3, -.25, (h[2] - .35) / 2 - .15), h], .18, CO); bola(*h, .26, '#7A4C26')
    if p in ('senala', 'baile1'): caja(1.9, -.75, POSTURA[p][0][2] * .85 + .25, .9, .06, .22, Y, .02); [caja(1.6 + i * .2, -.79, POSTURA[p][0][2] * .85 + .3, .03, .03, .1, N, .005) for i in range(4)]
def kar(p, ab=False):
    """el Plátano Karateka: cinta roja, cinturón negro y ningún miedo (eso dice)"""
    q = {'achis': 'mal'}.get(p, FELIZ.get(p, p)); tubo([(-.55, 0, 1.75), (-.15, 0, .95), (.12, 0, 0), (-.02, 0, -.9), (-.3, 0, -1.45)], .66, Y); cil(-.68, 0, 2.2, .18, .5, M, rot=(0, -25, 0)); bola(-.42, 0, -1.95, .24, M)
    aro(-.05, 0, 1.12, .68, .14, R, (0, -14, 0)); tubo([(.5, .1, 1.1), (1.0, .2, 1.4), (1.45, .2, 1.2)], .1, R); tubo([(.5, .1, 1.05), (1.05, .2, .95), (1.4, .2, .62)], .1, R)
    ojos(.06, -.66, .62, .3, .18, q); boca(.12, -.68, .1, .22, {'mareo': 'mal'}.get(p, q), abierta=ab); aro(.06, 0, -.62, .68, .15, N); caja(.06, -.72, -.74, .3, .12, .6, N, .04, (0, 12, 0))
    if q not in ('sorpresa', 'mal', 'duerme'): [caja(.06 + s * .3, -.72, .93, .34, .1, .1, M, .02, (0, s * -18, 0)) for s in (-1, 1)]
    if p == 'gafas': _gafas(-.86, .64, .32, .56)
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * .95, m[1] - .25, m[2] * .85); tubo([(s * .5, -.1, -.05), (s * 1.05, -.3, h[2] / 2 - .2), h], .16, Y); bola(*h, .27, W)
    if p in ('baile1', 'senala'): tubo([(-.35, 0, -1.4), (-.6, 0, -1.8), (-.6, 0, -2.15)], .16, Y); bola(-.6, -.15, -2.2, .27, W, (1, 1.3, .7)); tubo([(.05, 0, -1.2), (.9, -.2, -1.35), (1.6, -.3, -1.05)], .16, Y); bola(1.75, -.35, -1.0, .27, W)
    else: [(tubo([(-.12 + s * .28, 0, -1.4), (-.05 + s * .42, 0, -1.8), (-.05 + s * .42, 0, -2.15)], .16, Y), bola(-.05 + s * .44, -.15, -2.2, .27, W, (1, 1.3, .7))) for s in (-1, 1)]
def chp(p, ab=False):
    """Chip: pantalla por cara y una cinta que siempre está grabando en la barriga"""
    q = {'achis': 'mal'}.get(p, FELIZ.get(p, p)); A = '#9FB2CF'
    caja(0, 0, .75, 2.5, 1.6, 1.8, A, .34, brillo=.25); caja(0, -.78, .78, 2.05, .18, 1.35, '#B9F3EA', .2); ojos(0, -1.0, .95, .48, .24, q); boca(0, -1.0, .42, .28, {'mareo': 'mal'}.get(p, q), abierta=ab)
    if p == 'gafas': _gafas(-1.2, .97, .48, .8)
    for s in (-1, 1): cil(s * 1.32, 0, .75, .32, .26, O, rot=(0, 90, 0)); bola(s * .82, -.92, .5, .13, K, (1, .4, .7))
    tubo([(0, 0, 1.6), (0, 0, 2.15)], .07, N); bola(0, 0, 2.25, .2, '#5B6B8A' if p == 'duerme' else R, luz=0 if p == 'duerme' else .8)
    caja(0, 0, -.95, 1.9, 1.2, 1.35, A, .25, brillo=.25); caja(0, -.64, -.88, 1.45, .1, .82, W, .1); [(cil(s * .34, -.72, -.88, .27, .08, N, .02, (90, 0, 0)), cil(s * .34, -.78, -.88, .1, .06, W, .01, (90, 0, 0))) for s in (-1, 1)]; caja(0, -.72, -1.18, .7, .04, .06, M, .01)
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * 1.0, m[1] - .15, m[2] * .85 - .15); tubo([(s * .98, 0, -.65), (s * 1.45, -.2, (h[2] - .65) / 2 - .15), h], .14, '#6E7FA3'); bola(*h, .27, O)
    for s in (-1, 1): cil(s * .48, 0, -1.8, .2, .4, '#6E7FA3', .04); caja(s * .52, -.15, -2.08, .72, 1.0, .32, O, .14)
D = {}
def d(f): D[f.__name__] = f; return f
# ── Más, menos, igual
@d
def metro():
    cil(-.5, 0, 0, 1.25, .8, Y, .18, (90, 0, 0)); cil(-.5, -.42, 0, .8, .1, N, .04, (90, 0, 0)); cil(-.5, -.48, 0, .3, .1, R, .04, (90, 0, 0)); caja(1.1, 0, -1.05, 2.4, .5, .14, '#FFE07A', .03)
    [caja(.2 + i * .28, -.27, -1.0 + (.02 if i % 2 else .05), .05, .04, .16 if i % 2 else .26, N, .01) for i in range(8)]; caja(2.3, 0, -1.15, .14, .6, .5, R, .04)
@d
def sub_base(): cil(0, 0, -.5, 1.1, 1.8, R, .12, r2=.22); bola(0, 0, .5, .34, Y); cil(0, 0, -1.45, 1.35, .22, '#B52A36', .08); texto('QUE', 0, -.98, -.75, .62, W, .06)
@d
def sub_tabla(): caja(0, 0, 0, 7.4, .9, .28, B, .12); [(caja(s * 3.0, 0, .2, 1.2, 1.0, .16, Y, .06), tubo([(s * 2.2, 0, .1), (s * 2.2, 0, .75)], .08, PL), tubo([(s * 2.2, -.3, .75), (s * 2.2, .3, .75)], .09, R)) for s in (-1, 1)]
@d
def podio():
    for x, h, c, t in ((0, 2.4, Y, '1'), (-1.5, 1.7, PL, '2'), (1.5, 1.2, '#D98E4A', '3')): caja(x, 0, -1.6 + h / 2, 1.5, 1.4, h, c, .1); texto(t, x, -.76, -1.6 + h - .62, .9, N, .06)
@d
def trofeo():
    cil(0, 0, .55, .55, 1.6, Y, .08, r2=1.15, brillo=.15); cil(0, 0, -.5, .16, .6, Y, brillo=.15); cil(0, 0, -.95, .6, .22, Y, .05, brillo=.15); caja(0, 0, -1.35, 1.6, 1.1, .6, M, .1); [tubo([(s * .95, 0, 1.1), (s * 1.7, 0, 1.0), (s * 1.5, 0, .2), (s * .7, 0, .0)], .11, Y) for s in (-1, 1)]; estrella(0, -1.0, .65, .38, R, .1)
@d
def corona(): cil(0, 0, -.5, 1.2, .55, Y, .08, brillo=.15); [(cil(1.15 * math.sin(a), -1.15 * math.cos(a) * .9, .25, .38, 1.1, Y, .03, r2=.03, brillo=.15), bola(1.15 * math.sin(a), -1.15 * math.cos(a) * .9, .85, .17, R)) for a in (-1.3, -.65, 0, .65, 1.3)]; [bola(x, -1.12, -.5, .16, (B, G, B)[i], (1, .5, 1)) for i, x in enumerate((-.55, 0, .55))]
def _libro(c=R, abierto=False):
    if abierto: [caja(s * 1.05, 0, 0, 2.0, .3, 2.6, W, .08, (0, 0, s * -10)) for s in (-1, 1)]; [caja(s * 1.08, .16, -.02, 2.15, .12, 2.8, c, .08, (0, 0, s * -10)) for s in (-1, 1)]
    else: caja(0, 0, 0, 2.3, .62, 2.9, c, .12); caja(.1, 0, 0, 2.2, .5, 2.72, W, .04); caja(-1.1, 0, 0, .25, .68, 2.92, '#9C2230', .1)
@d
def libro_rec(): _libro(); estrella(.05, -.36, .55, .55, Y, .1); texto('RÉCORDS', .08, -.36, -.6, .46, W, .04)
@d
def libro_blanco(): _libro(R, True); [caja(-1.05, -.2, .8 - i * .35, 1.4, .04, .08, PL, .01, (0, 0, 10)) for i in range(5)]; texto('?', 1.05, -.3, .05, 1.5, PL, .04, (90, 0, -10))
@d
def eco_libro(): _libro('#6E72B8', True); pon(lambda: eco('triste'), dx=-1.05, dy=-.6, dz=.1, k=.42); texto('1000', 1.05, -.3, .35, .72, N, .04, (90, 0, -10)); texto('AÑOS', 1.05, -.3, -.4, .5, R, .04, (90, 0, -10))
@d
def regla(): caja(0, 0, 0, 3.8, .2, .9, '#FFE07A', .06); [caja(-1.7 + i * .378, -.12, .25 if i % 2 else .18, .05, .04, .26 if i % 2 else .42, N, .01) for i in range(10)]; texto('TAN', 0, -.12, -.2, .42, R, .03)
@d
def cesta(): cil(0, 0, -.55, 1.2, 1.5, '#D9A066', .12, r2=1.55); [aro(0, 0, -1.0 + i * .42, 1.27 + i * .11, .08, '#B97A42') for i in range(4)]; tubo([(-1.4, 0, .3), (-1.0, 0, 1.7), (1.0, 0, 1.7), (1.4, 0, .3)], .11, '#B97A42')
def _isla(c, x, k=1): bola(x, 0, .1, .95 * k, c, (1, .9, .32)); cil(x, 0, -.55 * k, .15, 1.2 * k, M, .05, (0, 0, 0), r2=.8 * k); tubo([(x, 0, .2), (x + .08, 0, .8), (x + .2, 0, 1.15)], .08, M); [bola(x + .2 + .35 * math.cos(a), -.1, 1.15 + .12 * math.sin(a), .22, G, (1.4, .6, .5)) for a in (0, 1.5, 3.1)]
@d
def mar_mide(): _isla('#FF7FA8', -1.75); _isla('#8B5CF6', 1.75); bola(0, .4, -1.1, 2.6, B, (1.15, .5, .16)); caja(0, -.5, .05, 2.5, .08, .28, '#FFE07A', .02); [caja(-1.05 + i * .3, -.56, .1, .04, .03, .15, N, .005) for i in range(8)]
@d
def coco_todos():
    bola(0, .1, -.9, 1.5, CO, (1.35, .8, .72)); caja(-1.7, -.2, -.4, 1.1, 1.1, 1.0, CO, .36); caja(-2.15, -.35, -.55, .5, .8, .6, '#9A6335', .2); bola(-2.4, -.45, -.4, .14, N); ojos(-1.85, -.78, -.15, .2, .1, 'feliz'); [cil(x, -.1, -1.85, .2, .45, CO, .06) for x in (-1.1, -.4, .5, 1.2)]
    bola(-.7, -.1, .55, .5, W); ojos(-.7, -.56, .65, .17, .09, 'feliz'); [bola(-.7 + s * .3, 0, 1.0, .14, '#F2B48C') for s in (-1, 1)]; bola(.4, -.1, .5, .52, Y); ojos(.4, -.58, .6, .17, .09, 'feliz'); cil(.4, -.62, .42, .1, .25, O, rot=(90, 0, 0), r2=.02); bola(1.35, 0, .2, .42, R); ojos(1.35, -.4, .3, .14, .08, 'feliz'); bola(-1.7, 0, .45, .34, T); ojos(-1.7, -.34, .52, .12, .07, 'feliz'); bola(.0, 0, 1.35, .36, K); ojos(0, -.35, 1.42, .12, .07, 'feliz')
def _planeta(c, r=1.45, bandas=(), anillo=None):
    bola(0, 0, 0, r, c); [aro(0, 0, z, math.sqrt(max(.01, r * r - z * z)) * .985, .09, b) for z, b in bandas]
    if anillo: cil(0, 0, 0, r * 1.75, .06, anillo, .02, (20, 14, 0)); aro(0, 0, 0, r * 1.45, .07, W, (20, 14, 0))
@d
def pl_jupiter(): _planeta('#E9A86B', 1.75, ((.9, '#C97B45'), (.45, '#F6D9B0'), (0, '#C97B45'), (-.5, '#F6D9B0'), (-1.0, '#B86A3A'))); bola(.75, -1.5, -.45, .36, R, (1.4, .4, .8))
@d
def pl_tierra(): _planeta(B, 1.35); [bola(x, -1.12 + abs(x) * .28, z, r, G, (1.2, .35, 1)) for x, z, r in ((-.45, .45, .5), (.55, -.2, .55), (-.4, -.7, .35), (.6, .8, .25))]
@d
def pl_marte(): _planeta('#D9552E', 1.1); [bola(x, -.98, z, r, '#B23F20', (1, .3, 1)) for x, z, r in ((-.35, .3, .2), (.35, -.1, .28), (-.2, -.5, .16))]
@d
def pl_saturno(): _planeta('#F2D38B', 1.2, ((.4, '#E0B25C'), (-.3, '#E0B25C')), '#D9A066')
@d
def an_ballena(): bola(0, 0, -.2, 1.55, '#4A7BD0', (1.25, .9, .82)); bola(-.2, -.2, -.65, 1.35, '#DDEBFF', (1.15, .85, .6)); tubo([(1.6, 0, 0), (2.1, 0, .5), (2.2, 0, .9)], .3, '#4A7BD0'); [bola(2.2 + s * .4, 0, 1.2, .4, '#4A7BD0', (1.2, .5, .5), (0, s * 25, 0)) for s in (-1, 1)]; ojos(-1.0, -1.05, .1, .28, .13, 'ok'); boca(-1.0, -1.2, -.35, .25, 'feliz'); tubo([(-.2, 0, 1.1), (-.2, 0, 1.6)], .09, '#8FD3FF'); [bola(-.2 + s * .3, 0, 1.75, .17, '#8FD3FF') for s in (-1, 1)]
@d
def an_guepardo():
    c = '#F6B73C'; bola(.4, 0, -.45, 1.0, c, (1.5, .75, .7)); bola(-1.0, -.2, .45, .82, c); [bola(-1.0 + s * .52, -.1, 1.1, .22, c) for s in (-1, 1)]; ojos(-1.0, -.95, .55, .28, .14, 'ok'); bola(-1.0, -.98, .22, .12, N); boca(-1.0, -.95, .02, .2, 'feliz'); [tubo([(-1.0 + s * .22, -1.0, .42), (-1.0 + s * .34, -.92, .02)], .04, N) for s in (-1, 1)]
    [bola(x, -.72, z, .12, M, (1, .4, 1)) for x, z in ((-.1, -.2), (.35, .0), (.8, -.2), (1.2, -.05), (.2, -.55), (.7, -.65), (1.25, -.5))]; tubo([(1.7, 0, -.2), (2.2, 0, .3), (2.0, 0, .9)], .14, c); tubo([(-.5, 0, -.9), (-1.1, 0, -1.4), (-1.6, 0, -1.35)], .17, c); tubo([(1.2, 0, -.9), (1.7, 0, -1.4), (2.1, 0, -1.3)], .17, c)
@d
def an_hormiga(): [bola(x, 0, z, r, '#7A2E1F', (1, .9, .9)) for x, z, r in ((-1.1, .15, .72), (.05, -.15, .5), (1.2, 0, .85))]; ojos(-1.2, -.66, .3, .25, .14, 'ok'); boca(-1.2, -.7, -.08, .18, 'feliz'); [tubo([(-1.2 + s * .2, 0, .75), (-1.25 + s * .45, 0, 1.4)], .06, '#7A2E1F') for s in (-1, 1)]; [tubo([(x, -.2, -.4), (x + k * .35, -.4, -.7), (x + k * .5, -.4, -1.3)], .07, '#7A2E1F') for x, k in ((-.4, -1), (.1, 0), (.6, 1))]; bola(.1, 0, 1.35, .6, G, (1.5, .4, .7), (0, 20, 0))
@d
def rascacielos(): caja(0, 0, -.1, 1.5, 1.3, 3.8, '#6E8FD9', .1); [caja(-.42 + (i % 3) * .42, -.67, 1.45 - (i // 3) * .5, .26, .06, .3, '#FFE9A8' if i % 4 else '#3A4378', .02, luz=.3) for i in range(18)]; tubo([(0, 0, 1.8), (0, 0, 2.6)], .06, R); caja(-1.45, .2, -1.4, 1.1, 1.0, 1.2, O, .08); caja(1.4, .2, -1.6, 1.0, 1.0, .8, G, .08)
@d
def raqueta(): aro(-.35, 0, .7, .95, .13, R, (90, 0, 0), brillo=.2); [tubo([(-.35 + x, 0, -.1), (-.35 + x, 0, 1.5)], .025, W) for x in (-.5, -.25, 0, .25, .5)]; [tubo([(-1.15, 0, .7 + z), (.45, 0, .7 + z)], .025, W) for z in (-.5, -.25, 0, .25, .5)]; tubo([(-.35, 0, -.3), (-.35, 0, -1.7)], .14, N); bola(1.1, -.2, -.8, .5, '#C9F03C')
@d
def baloncesto(): caja(0, .5, .9, 2.8, .16, 1.9, W, .08); caja(0, .4, .75, 1.0, .06, .7, R, .04); caja(0, .36, .75, .8, .08, .5, W, .03); aro(0, -.35, .25, .75, .08, O); [tubo([(.7 * math.cos(a), -.35 + .7 * math.sin(a), .2), (.45 * math.cos(a + .3), -.35 + .45 * math.sin(a + .3), -.6)], .035, W) for a in [i * math.pi / 4 for i in range(8)]]; bola(.3, -.6, -1.25, .62, O); aro(.3, -.6, -1.25, .62, .025, N, (0, 0, 0)); aro(.3, -.6, -1.25, .62, .025, N, (0, 90, 0))
# ── Hoy he hecho…
@d
def tostadora(): caja(0, 0, -.35, 2.9, 1.4, 1.9, '#E05A4B', .4, brillo=.2); [caja(0, y, .58, 2.0, .24, .1, N, .04) for y in (-.28, .28)]; caja(0, 0, -1.4, 2.5, 1.2, .2, N, .06); caja(1.62, 0, .1, .3, .4, .2, N, .06); ojos(0, -.74, -.1, .42, .17, 'feliz'); boca(0, -.76, -.55, .26, 'feliz'); cil(-1.0, -.72, -.85, .16, .1, Y, .03, (90, 0, 0))
def _pan(c, b): caja(0, 0, -.2, 2.0, .42, 1.8, b, .18); bola(-.45, 0, .7, .66, b, (1, .32, .8)); bola(.45, 0, .7, .66, b, (1, .32, .8)); caja(0, -.1, -.2, 1.7, .32, 1.5, c, .16); bola(-.42, -.12, .62, .55, c, (1, .27, .75)); bola(.42, -.12, .62, .55, c, (1, .27, .75))
@d
def pan_crudo(): _pan('#FFF3DC', '#E9C48C')
@d
def tostada(): _pan('#E9A85B', '#9A5B2C'); [bola(x, -.27, z, r, '#B8742F', (1, .1, 1)) for x, z, r in ((-.4, .4, .28), (.35, .0, .34), (-.2, -.5, .26))]; [tubo([(x, -.2, 1.45), (x + .12, -.2, 1.7), (x - .06, -.2, 1.95)], .05, W) for x in (-.5, 0, .5)]
@d
def lavadora(): caja(0, 0, 0, 2.9, 1.8, 3.2, W, .22); caja(0, -.92, 1.2, 2.7, .1, .5, '#D5DEEA', .06); [cil(x, -1.0, 1.2, .15, .14, c, .03, (90, 0, 0)) for x, c in ((.6, R), (1.0, B))]; aro(0, -.96, -.3, .98, .17, '#9FB2CF', (90, 0, 0), brillo=.2); cil(0, -.9, -.3, .92, .12, '#8FD3FF', rot=(90, 0, 0), brillo=.08); [bola(x, -1.0, z, r, W, (1, .5, 1)) for x, z, r in ((-.4, -.65, .26), (0, -.85, .3), (.4, -.6, .22), (-.1, -.45, .15))]; [bola(x, -.88, z, r, N, (1, .1, .85)) for x, z, r in ((-1.15, .55, .26), (1.2, -1.2, .3), (-1.1, -1.3, .22))]
def _album(): [caja(s * 1.15, 0, 0, 2.2, .24, 3.0, '#FFF6E2', .06, (0, 0, s * -8)) for s in (-1, 1)]; [caja(s * 1.18, .14, 0, 2.35, .12, 3.2, V, .08, (0, 0, s * -8)) for s in (-1, 1)]
@d
def album_c(): _album(); [caja(x, -.42 if abs(x) > 1 else -.3, z, .72, .05, .95, c, .06, (0, 0, -8 if x > 0 else 8)) for x, z, c in ((-1.6, .7, R), (-.7, .7, B), (-1.6, -.65, G), (-.7, -.65, PL), (.7, .7, Y), (1.6, .7, PL), (.7, -.65, PL), (1.6, -.65, O))]; estrella(-1.6, -.5, .7, .24, Y, .06); estrella(.72, -.38, .7, .24, R, .06)
def _cromo(c, b): caja(0, .06, 0, 2.7, .1, 3.3, b, .16); caja(0, 0, 0, 2.3, .1, 2.9, c, .12)
@d
def cromo_ya(): _cromo('#BFEAFF', Y); [bola(1.2, -.1, 1.5, .18, W, luz=1), bola(-1.25, -.1, -1.35, .13, W, luz=1)]
@d
def cromo_no(): _cromo('#E3E6F2', '#AEB7CF'); texto('?', 0, -.08, 0, 1.9, '#AEB7CF', .04)
def _balsa(roto=False):
    for i in range(6):
        if roto and i in (2, 3): cil(-.9 + i * .52, -.3, -.55 - (i % 2) * .4, .27, 1.9, M, .08, (60, 0, 40 if i % 2 else -35)); continue
        cil((-1.45 if not roto else -1.9 if i < 3 else -.9) + i * .58, 0, -.9, .28, 3.0, M if i % 2 else '#A46B3C', .1, (78, 0, 0 if not roto else (-12 if i < 3 else 14)))
    if not roto: tubo([(0, 0, -.8), (0, 0, 2.1)], .1, '#6B4226'); caja(.75, 0, .95, 1.5, .08, 1.6, Y, .04); tubo([(-1.7, -1.0, -.62), (1.7, -1.0, -.62)], .08, CR); bola(0, 0, 2.2, .16, R)
    else: tubo([(-.3, .2, -.6), (.7, .2, .9)], .1, '#6B4226'); caja(1.25, .2, .75, 1.3, .08, 1.0, Y, .04, (0, 38, 0)); [bola(x, -.6, -1.35, .3, '#8FD3FF', (1.6, 1, .4)) for x in (-1.6, 0, 1.6)]
@d
def balsa(): _balsa()
@d
def balsa_rota(): _balsa(True)
@d
def kar_balsa(): bola(0, .3, -2.0, 2.6, B, (1.1, .8, .2)); pon(_balsa, dz=-.55, k=.95); pon(lambda: kar('baile1'), dx=-.55, dy=-.6, dz=.35, k=.62)
@d
def lista_cien(): caja(0, 0, .1, 2.2, .1, 3.4, '#FFF6E2', .05); cil(0, 0, 1.8, .2, 2.4, '#E9C48C', .05, (0, 90, 0)); cil(0, 0, -1.6, .2, 2.4, '#E9C48C', .05, (0, 90, 0)); texto('100', 0, -.08, 1.2, .6, R, .03); [(caja(-.75, -.08, .65 - i * .4, .2, .04, .2, PL, .02), caja(.2, -.08, .65 - i * .4, 1.2, .04, .08, N, .02)) for i in range(5)]
@d
def lista_hecha(): lista_cien(); [tubo([(-.88, -.14, .66 - i * .4), (-.76, -.14, .56 - i * .4), (-.55, -.14, .82 - i * .4)], .05, G) for i in range(5)]
@d
def volcan(): cil(0, 0, -.5, 2.0, 2.4, '#8A5A44', .1, r2=.6); cil(0, 0, .75, .62, .2, R, .05, luz=.8); tubo([(-.45, -.4, .7), (-1.0, -.7, -.2), (-1.35, -.9, -1.0)], .16, O, luz=.9); tubo([(.45, -.4, .7), (.95, -.7, .0)], .14, R, luz=.8); [bola(x, 0, z, r, c) for x, z, r, c in ((0, 1.4, .4, '#8C93A8'), (.45, 1.75, .45, '#A9B0C2'), (-.4, 1.9, .38, '#A9B0C2'))]; ojos(0, -1.38, -.35, .34, .16, 'ok'); boca(0, -1.65, -.85, .26, 'sorpresa')
@d
def paracaidas(): bola(0, 0, 1.0, 1.7, R, (1, .9, .62)); [bola(x, -.35, 1.05, .55, W, (.5, 2.2, 1.6)) for x in (-.75, .75)]; cil(0, 0, .62, 1.72, .12, '#B52A36', .04); [tubo([(x, 0, .6), (x * .15, 0, -1.0)], .035, N) for x in (-1.5, -.6, .6, 1.5)]; bola(0, 0, -1.35, .5, Y); ojos(0, -.45, -1.25, .17, .1, 'sorpresa'); boca(0, -.48, -1.55, .12, 'sorpresa')
@d
def submarino(): bola(0, 0, -.3, 1.3, Y, (1.5, .85, .8)); caja(.1, 0, .85, 1.0, .7, .8, O, .16); tubo([(.1, 0, 1.2), (.1, 0, 1.75), (-.4, 0, 1.75)], .1, N); [(cil(x, -1.05, -.2, .36, .14, W, .04, (90, 0, 0)), cil(x, -1.13, -.2, .25, .08, '#8FD3FF', .02, (90, 0, 0), brillo=.08)) for x in (-.95, 0, .95)]; [caja(2.05, 0, -.3, .12, .3, 1.3, R, .05, (g, 0, 0)) for g in (0, 90)]; [bola(-1.9 - i * .1, 0, .6 + i * .45, .12 + i * .05, '#BFEAFF') for i in range(3)]
@d
def tiburon(): bola(0, 0, 0, 1.4, '#7E93B5', (1.4, .75, .72)); bola(-.2, -.2, -.35, 1.2, W, (1.25, .75, .55)); cil(.1, 0, 1.15, .5, 1.0, '#7E93B5', .03, (0, 18, 0), r2=.04); [cil(2.1, 0, s * .5, .3, 1.0, '#7E93B5', .03, (0, 90 - s * 60, 0), r2=.04) for s in (-1, 1)]; ojos(-.95, -.9, .3, .3, .14, 'ok'); caja(-1.05, -1.0, -.35, .95, .14, .34, '#7A1F3D', .1); [cil(-1.4 + i * .23, -1.1, -.25, .1, .2, W, .01, (180, 0, 0), r2=.01) for i in range(4)]
@d
def camello(): bola(.4, 0, -.1, 1.0, '#D9A35C', (1.35, .75, .8)); bola(.45, 0, .75, .6, '#D9A35C', (1, .7, .9)); tubo([(-.7, 0, .0), (-1.3, 0, .1), (-1.4, 0, 1.0)], .27, '#D9A35C'); bola(-1.6, -.05, 1.25, .5, '#D9A35C', (1.25, .85, .85)); ojos(-1.6, -.46, 1.4, .19, .1, 'ok'); boca(-1.75, -.5, 1.08, .15, 'feliz'); [tubo([(x, 0, -.6), (x, 0, -1.8)], .15, '#C08A45') for x in (-.4, .1, .8, 1.3)]; caja(.45, 0, .95, 1.0, .95, .16, R, .06)
@d
def rusa(): tubo([(-2.0, 0, -1.4), (-1.5, 0, .6), (-.9, 0, 1.4), (-.2, 0, .2), (.3, 0, -.9), (.9, 0, .3), (1.4, 0, .9), (2.0, 0, -.4)], .13, R); [tubo([(x, .1, z), (x, .1, -1.8)], .06, PL) for x, z in ((-1.5, .4), (-.9, 1.1), (-.3, .1), (.9, .1), (1.4, .5))]; pon(lambda: (caja(0, 0, 0, 1.3, .8, .55, B, .16), [cil(x, -.42, -.32, .18, .1, N, .03, (90, 0, 0)) for x in (-.4, .4)], bola(-.25, 0, .5, .32, Y), bola(.35, 0, .5, .32, K), ojos(-.25, -.3, .55, .1, .06, 'sorpresa'), ojos(.35, -.3, .55, .1, .06, 'sorpresa')), dx=-.45, dy=-.3, dz=1.3, k=.95)
@d
def eco_roca(): pon(lambda: eco('triste'), dx=.1, dy=.3, dz=.15, k=.8); [bola(x, -.9, z, r, c, (1.15, .8, .85)) for x, z, r, c in ((-1.2, -1.5, .85, '#7C86A3'), (.2, -1.75, .75, '#8D97B3'), (1.35, -1.45, .8, '#7C86A3'))]
@d
def mentira(): caja(0, 0, 0, 3.6, .3, 1.5, R, .2, (0, -8, 0)); texto('MENTIRA', 0, -.2, 0, .72, W, .05, (90, -8, 0)); tubo([(-1.5, .1, .9), (-1.9, .1, 1.6)], .09, M) if False else None
@d
def verdad(): caja(0, 0, 0, 3.6, .3, 1.5, G, .2, (0, 6, 0)); texto('VERDAD', 0, -.2, 0, .76, W, .05, (90, 6, 0))
@d
def huella(): bola(0, 0, -.45, .9, M, (.95, .3, 1.25)); [bola(-.75 + i * .5, 0, 1.0 + (.22 if i in (1, 2) else 0), .3, M, (.8, .4, 1)) for i in range(4)]
# ── Ayer
def _caja(c, t): caja(0, 0, -.35, 3.0, 2.0, 2.3, c, .1); caja(0, -1.04, -.35, 1.9, .06, .9, W, .06); texto(t, 0, -1.1, -.35, .56 if len(t) < 5 else .5, N, .03)
@d
def caja_hoy(): _caja('#D9A066', 'HOY'); [caja(s * 1.85, 0, 1.05, 1.2, 1.9, .14, '#E9BE85', .05, (0, s * 32, 0)) for s in (-1, 1)]; caja(0, 0, .82, 2.8, 1.8, .06, '#7A4C26', .02)
@d
def caja_ayer(): _caja('#B98A5C', 'AYER'); caja(0, 0, .86, 3.1, 2.1, .2, '#A4764A', .06); caja(0, -.02, .9, .55, 2.16, .2, '#F3D9B8', .02); [bola(x, -.8, 1.0, .1, PL, (1, 1, .5), brillo=.1) for x in (-1.2, -.7, .7, 1.2)]
@d
def caja_ayer_a(): _caja('#B98A5C', 'AYER'); caja(0, 0, .82, 2.8, 1.8, .06, '#6B4226', .02); [caja(s * 1.85, 0, 1.05, 1.2, 1.9, .14, '#A4764A', .05, (0, s * 32, 0)) for s in (-1, 1)]
@d
def tapa_ayer(): caja(0, 0, 0, 3.2, 1.6, .3, '#A4764A', .08); caja(0, -.03, .02, .55, 1.62, .3, '#F3D9B8', .02)
@d
def martillo(): tubo([(0, 0, -1.7), (0, 0, .7)], .18, '#C98B4E'); caja(-.15, 0, 1.1, 2.0, .85, .85, '#5B6B8A', .14, brillo=.2); cil(-1.35, 0, 1.1, .5, .3, '#5B6B8A', .08, (0, 90, 0), brillo=.2); caja(0, 0, -1.6, .46, .46, .5, R, .1)
@d
def taquilla(): caja(0, 0, 0, 2.6, 1.6, 3.9, T, .14); caja(0, -.82, 0, 2.2, .1, 3.5, '#24A395', .1); [caja(0, -.9, 1.25 - i * .22, 1.2, .06, .08, '#167A70', .02) for i in range(3)]; bola(.8, -.95, -.1, .16, Y); caja(0, -.9, .15, 1.0, .05, .5, W, .05)
@d
def taquilla_a(): caja(0, .3, 0, 2.6, 1.0, 3.9, T, .14); caja(0, -.18, 0, 2.2, .1, 3.5, '#12645C', .08); caja(1.95, -.5, 0, .14, 1.5, 3.5, '#24A395', .05, (0, 0, -25)); tubo([(-.8, -.3, 1.3), (.8, -.3, 1.3)], .06, PL)
@d
def gorro_b(): bola(0, 0, 0, 1.4, B, (1, 1, .85)); caja(0, 0, -.85, 3.2, 3.2, 1.0, B, .01) if False else None; aro(0, 0, -.35, 1.33, .12, W); [aro(0, 0, .15 + i * .4, 1.32 - i * .33, .06, W) for i in range(2)]
@d
def pinza(): [caja(s * .28, 0, 0, .34, .6, 3.0, c, .1, (0, s * 5, 0)) for s, c in ((-1, '#E9C48C'), (1, '#D9A066'))]; aro(0, 0, .45, .36, .1, '#9FB2CF', (90, 0, 0))
@d
def tortilla(): cil(0, 0, -.75, 1.9, .16, W, .06); cil(0, 0, -.35, 1.55, .7, '#F2C23E', .22); [bola(1.0 * math.cos(a) * k, 1.0 * math.sin(a) * k, .02, .2, '#E0A021', (1.3, 1, .3)) for a, k in ((0, .9), (1.2, .5), (2.4, 1), (3.6, .6), (5, .95))]; caja(.75, -1.0, -.05, .5, .8, .9, '#FFE9A8', .08, (0, 0, 40))
@d
def memoria(): caja(0, 0, 0, 2.4, .4, 2.8, '#24305E', .12); [caja(-.8 + i * .32, -.02, -1.55, .2, .3, .4, GD, .03, brillo=.2) for i in range(6)]; caja(0, -.22, .35, 1.8, .06, 1.3, W, .08); [cil(s * .42, -.28, .35, .3, .06, N, .02, (90, 0, 0)) for s in (-1, 1)]
@d
def memoria_rota(): memoria(); tubo([(-.6, -.35, 1.45), (-.1, -.35, .7), (-.45, -.35, .1), (.2, -.35, -.5), (-.1, -.35, -1.3)], .09, R); texto('?', .75, -.4, -.75, .9, Y, .06)
@d
def bum(): [cil(1.15 * math.sin(a), .2, 1.15 * math.cos(a), .5, 1.5, (R, O)[i % 2], .02, (0, math.degrees(a), 0), r2=.02) for i, a in enumerate([k * math.pi / 5 for k in range(10)])]; bola(0, 0, 0, 1.25, Y, (1, .4, 1)); texto('¡BUM!', 0, -.65, 0, .85, R, .08)
def _vecino(x, z, c, g=0, k=.62): bola(x, 0, z, k, c); ojos(x, -k * .92, z + .16, .2, .1, 'mal'); bola(x, -k * .95, z - .2, .2, '#7A1F3D', (1, .4, 1.1)); [tubo([(x + s * .12, -k, z + .42), (x + s * .36, -k * .9, z + .3)], .05, N) for s in (-1, 1)]; tubo([(x, -k * .5, z - .1), (x + g * .7, -.7, z + .25), (x + g * 1.0, -.7, z + .3)], .09, c)
@d
def plaza_grito(): cil(0, .2, -1.4, 2.7, .3, '#D9CBB8', .08); [_vecino(*a) for a in ((-1.9, -.5, R, 1), (-1.0, .45, Y, 1), (1.0, .5, G, -1), (1.95, -.5, V, -1))]; pon(lambda: tortilla(), dy=-.6, dz=-.75, k=.42); [tubo([(x, -.5, 1.5), (x + s * .25, -.5, 1.9), (x + s * .05, -.5, 1.85), (x + s * .3, -.5, 2.25)], .07, R) for x, s in ((-1.0, 1), (0, 1), (1.0, -1))]
@d
def eco_solo():
    [bola(x, .2, -1.55, 1.0, c, (1, .9, .45)) for x, c in ((-1.95, '#FF7FA8'), (1.95, '#8B5CF6'))]; [tubo([(s * 1.0, 0, -1.2), (s * .85, 0, -1.6), (s * 1.1, 0, -2.0)], .09, N) for s in (-1, 1)]; bola(0, .2, -1.75, .7, G, (1, .9, .5)); pon(lambda: eco('triste'), dy=-.3, dz=-.05, k=.62); _vecino(-2.05, -.6, R, -1, .5); _vecino(2.05, -.6, Y, 1, .5)
@d
def mesa_tele(): caja(0, 0, -.9, 4.0, 1.4, 1.3, B, .2); caja(0, -.72, -.9, 3.2, .1, .8, W, .1); texto('NOTICIAS', 0, -.8, -.9, .52, R, .04); [caja(x, -.2, -.1, .9, .7, .06, W, .02, (0, 0, g)) for x, g in ((-.9, 8), (.5, -10))]; tubo([(1.3, -.2, -.2), (1.3, -.3, .5)], .06, N); bola(1.3, -.32, .62, .2, N)
@d
def aplauso(): [pon(lambda s=s: (caja(0, 0, -.2, 1.1, .5, 1.3, '#F2B48C', .22), [caja(-.39 + i * .26, 0, .75, .22, .4, .9 if i in (1, 2) else .7, '#F2B48C', .1) for i in range(4)], caja(.62, 0, -.1, .3, .4, .7, '#F2B48C', .12, (0, 35, 0))), dx=s * .62, dy=s * .3, dz=s * .1) for s in (-1, 1)]; [tubo([(x, 0, 1.5), (x * 1.3, 0, 1.9)], .08, Y) for x in (-1.0, 0, 1.0)]
@d
def tambor(): cil(0, 0, -.3, 1.4, 1.5, R, .08); [cil(0, 0, z, 1.46, .2, Y, .05) for z in (-1.0, .4)]; cil(0, 0, .5, 1.36, .08, W, .02); [(tubo([(s * 1.6, -.4, 1.6), (s * .4, -.4, .7)], .08, M), bola(s * .4, -.4, .7, .17, W)) for s in (-1, 1)]
@d
def lu_bomberos(): caja(.35, 0, -.35, 2.9, 1.3, 1.3, R, .16); caja(-1.55, 0, -.25, 1.2, 1.3, 1.5, R, .2); caja(-1.6, -.62, .08, .8, .12, .6, '#A6DDFB', .06); caja(.35, -.68, -.6, 2.9, .06, .22, W, .02); [(cil(x, -.62, -1.05, .42, .3, N, .08, (90, 0, 0)), cil(x, -.8, -1.05, .18, .06, W, .02, (90, 0, 0))) for x in (-1.45, .15, 1.25)]; bola(-1.55, 0, .62, .22, B, luz=1.2); [caja(.45, -.3 + y * .3, .72, 3.3, .1, .12, Y, .03, (0, -12, 0)) for y in (0, 1)]; [caja(-.9 + i * .55, -.15, .44 + i * .117, .1, .4, .1, Y, .03) for i in range(6)]; ojos(-1.6, -.72, .1, .2, .11, 'hola')
# ── fondos
def _nube(x, z, k=1): [bola(x + a * k, 6.6, z + b * k, r * k, W, (1, .4, 1)) for a, b, r in ((-.8, 0, .7), (0, .25, .95), (.9, 0, .7))]
def records(noche):
    c, m, a = ('#23306E', '#1D3F8A', '#C99A5B') if noche else ('#A9E4FF', '#4FB8F0', '#FFE3A6')
    caja(0, 9, 3, 40, .4, 20, c, .02, brillo=.9, luz=0 if noche else .25); caja(0, 4, -3.7, 40, 6, 4, m, .1, brillo=.2); caja(0, -2, -5.7, 40, 10, 1.6, a, .1, brillo=.9)
    [(bola(x, 5, -1.7, 1.5 * k, q, (1.3, .8, .4)), cil(x, 5, (.4 * k - 1.5) / 2, .13, .4 * k + 1.9, M), [bola(x + .5 * math.cos(t), 4.8, .4 * k + .15 * math.sin(t), .4 * k, G, (1.5, .6, .5)) for t in (0, 1.6, 3.1)]) for x, k, q in ((-7.6, 1.1, '#FF7FA8'), (7.8, 1, '#8B5CF6'), (3.6, .6, '#34B36B'), (-3.8, .55, '#FF8A3D'))]
    caja(0, .5, -4.55, 22, .2, .5, '#FFE07A', .03); [caja(-10.6 + i * .7, .36, -4.48, .07, .05, .26 if i % 5 else .42, N, .01) for i in range(31)]
    [(tubo([(x, .7, -4.6), (x, .7, 2.6)], .1, W), caja(x + s * 1.0, .7, 2.0, 1.9, .08, 1.1, q, .04, (0, s * 6, 0))) for x, s, q in ((-9.4, 1, R), (9.4, -1, B))]; tubo([(-9.4, 2.4, 5.6), (0, 2.4, 4.6), (9.4, 2.4, 5.6)], .06, N); [cil(-7.8 + i * 1.95, 2.3, 4.65 + abs(-7.8 + i * 1.95) * .055, .5, .85, (R, Y, G, B, O)[i % 5], .02, (180, 0, 0), r2=.02) for i in range(9)]
    if noche: [bola(random.Random(i).uniform(-13, 13), 8.4, random.Random(i + 50).uniform(1.5, 6.4), .07, '#FFF3B8', luz=2) for i in range(40)]; bola(6.2, 8, 4.6, .8, '#FFF3B8', luz=1.2)
    else: _nube(-4.5, 3.4, .9); _nube(5.6, 3.0, .8)
def playa(noche):
    c, m, a = ('#3B2A63', '#2A3F8F', '#B98A5C') if noche else ('#BDEBFF', '#3FB6E8', '#FFE0A0')
    caja(0, 9, 3, 40, .4, 20, c, .02, brillo=.9, luz=0 if noche else .3); caja(0, 4, -3.3, 40, 6, 4, m, .1, brillo=.2); [bola(-12 + i * 2.6, 1.0, -4.45, 1.5, W, (1, .5, .13)) for i in range(10)]; caja(0, -2.5, -5.4, 40, 9, 1.8, a, .3, brillo=.9)
    [(tubo([(x, .5, -4.6), (x - s * .5, .5, -.5), (x + s * .4, .5, 3.4)], .34, M), [bola(x + s * .4 + 1.5 * math.cos(t), .3, 3.5 + .45 * math.sin(t * 2), 1.2, G, (1.35, .5, .34), (0, math.degrees(-math.cos(t)) * .55, 0)) for t in (0, .8, 1.6, 2.4, 3.1)], [bola(x + s * .4 + q, -.1, 3.0, .28, M) for q in (-.3, .3)]) for x, s in ((-9.0, 1), (9.2, -1))]
    pon(_balsa, dx=5.6, dy=-.6, dz=-3.75, k=.8); bola(3.2, 7.5, -.9, 1.3, '#8B5CF6' if noche else '#C9A6FF', (1.6, .6, .5)); [bola(x, .2, -4.35, .28, K if i % 2 else W, (1.2, 1, .5)) for i, x in enumerate((-6.2, -5.2, 4.0))]
    if noche: bola(-3.8, 8.4, 3.6, 1.0, '#FFB36B', luz=1.0)
    else: bola(-4.2, 8.4, 4.0, 1.0, Y, luz=.9); _nube(2.5, 4.0, .9)
def archivo(noche):
    p, q, s = ('#1E2A52', '#2A3870', '#151D3B') if noche else ('#CFE0F5', '#A9C3E8', '#8FA8CF')
    def mz(c, k=.8): u, v = [[int(z[i:i + 2], 16) for i in (1, 3, 5)] for z in (c, p)]; return '#' + ''.join('%02X' % round(x * (1 - k) + y * k) for x, y in zip(u, v))  # apagado: el fondo no compite con el texto
    caja(0, 7, 1.5, 34, .4, 18, p, .02, brillo=.9); caja(0, -1, -5.7, 40, 13, 1, s, .1, brillo=.7)
    for x in (-8.9, -6.0, 6.0, 8.9):
        caja(x, 5.8, .8, 2.7, .8, 10, q, .1)
        for i in range(6):
            z = -3.2 + i * 1.6; caja(x, 5.3, z - .7, 2.6, .5, .12, mz(q, .2), .03); r = random.Random(int(x * 10) + i)
            for j in range(5): caja(x - 1.0 + j * .5, 5.2, z, .36, .5, 1.1, mz(r.choice((R, Y, G, B, O, K, V, T))), .05); caja(x - 1.0 + j * .5, 4.93, z + .2, .22, .04, .3, mz(W, .7), .02)
    for x in (-3.0, 0, 3.0): cil(x, 6, 5.2, .8, .3, mz(N, .7), .08, (90, 0, 0)); cil(x, 5.8, 5.2, .62, .1, mz((R, Y, T)[int(x / 3) + 1], .7), .04, (90, 0, 0)); [cil(x + .34 * math.cos(t), 5.7, 5.2 + .34 * math.sin(t), .13, .1, mz(N, .7), .02, (90, 0, 0)) for t in (0, 2.1, 4.2)]
    [tubo([(-3 + k * 3, 5.7, 6.0), (-1.5 + k * 3, 5.7, 6.3), (k * 3, 5.7, 6.0)], .05, mz(M, .6)) for k in range(2)]; [bola(x, 4.6, 5.9, .16, (R, G)[i % 2], luz=2.5) for i, x in enumerate((-4.4, -3.6, 3.6, 4.4))]
P2 = {'coc': coc, 'kar': kar, 'chp': chp}; F = {'records': records, 'playa': playa, 'archivo': archivo}
def todos():
    yield from D; yield from (f'fondo-{a}-{b}' for a in F for b in ('peque', 'teen'))
    for q in P2:
        for p in POSES: yield f'{q}-{p}'
        for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'{q}-{p}-b'
ALTO = {'sub_tabla': 8.2, 'coco_todos': 5.4, 'mar_mide': 6.0, 'metro': 4.6, 'an_ballena': 5.2, 'an_guepardo': 5.0, 'trofeo': 4.4, 'corona': 3.6, 'libro_blanco': 5.0, 'eco_libro': 5.0, 'pl_saturno': 5.0, 'rascacielos': 5.6, 'podio': 5.0, 'regla': 4.4, 'album_c': 5.2, 'balsa': 5.0, 'balsa_rota': 5.0, 'kar_balsa': 6.0, 'lista_cien': 4.6, 'lista_hecha': 4.6, 'volcan': 5.0, 'paracaidas': 5.0, 'submarino': 5.0, 'tiburon': 5.0, 'camello': 5.0, 'rusa': 5.2, 'eco_roca': 5.0, 'caja_hoy': 5.4, 'caja_ayer': 5.4, 'caja_ayer_a': 5.4, 'tapa_ayer': 4.0, 'taquilla': 4.8, 'taquilla_a': 5.4, 'bum': 4.8, 'plaza_grito': 6.0, 'eco_solo': 6.0, 'lu_bomberos': 4.9, 'mesa_tele': 5.0, 'aplauso': 4.8, 'an_hormiga': 4.8, 'lavadora': 4.4}
CZ = {'metro': 0, 'podio': -.4, 'trofeo': .0, 'corona': .1, 'cesta': .1, 'mar_mide': -.2, 'coco_todos': -.3, 'an_ballena': .3, 'rascacielos': .2, 'balsa': .5, 'kar_balsa': .0, 'volcan': .2, 'paracaidas': .1, 'submarino': .2, 'camello': -.1, 'rusa': .1, 'eco_roca': -.2, 'plaza_grito': .1, 'eco_solo': -.4, 'tostada': .2, 'martillo': -.1, 'mesa_tele': -.4, 'aplauso': .4, 'tambor': .2, 'tortilla': -.2, 'sub_base': -.3, 'pl_jupiter': 0, 'baloncesto': -.1}
INC = {'cesta': 20, 'tortilla': 38, 'corona': 16, 'caja_hoy': 20, 'caja_ayer': 20, 'caja_ayer_a': 20, 'tostadora': 18, 'gorro_b': 14, 'tambor': 24, 'balsa': 16, 'balsa_rota': 24}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        if os.environ.get('NUEVO') and os.path.exists(f'{out}/{n}.webp'): continue
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m[:3] in P2 and m[3:4] == '-': p = m[4:]; P2[m[:3]](p, ab); render(f, 460, 520, 5.7, (.05, 0, .1), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): F[m.split('-')[1]](m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.4), (0, 0, CZ.get(m, 0)), INC.get(m, 10), 0 if m in ('sub_base', 'sub_tabla', 'podio', 'regla', 'bum', 'plaza_grito', 'eco_solo', 'mentira', 'verdad', 'cromo_ya', 'cromo_no', 'album_c', 'libro_blanco', 'eco_libro', 'tapa_ayer', 'pinza', 'mesa_tele', 'mar_mide', 'taquilla', 'taquilla_a', 'lavadora') else -14, ms)
        print('hecho', n, flush=True)
