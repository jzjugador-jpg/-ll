"""Unidad «De compras»: el Señor Huevo, que compra lo que nadie quiere; la mano, el dedo y los prismáticos; la bomba de aire, el carrito y la balanza.
Uso: python compras.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco, plaza
from absurdones import bigote
from antes import pon
PL, PI, GD = '#C9D3E3', '#F2B48C', '#E8A400'
def huv(p, ab=False):
    """un huevo frito con chistera, corbata y modales"""
    for x, z, r in ((0, 1.25, .35 + .65), (-1.0, .75, .8), (.95, .8, .85), (-.9, -.45, .75), (.95, -.42, .7), (0, -.6, .75), (.1, .75, .95)): bola(x, .15, z if z > 0 else z - .1, r, W, (1, .28, 1))
    bola(0, -.05, .1, .98, '#FFB400', (1, .6, 1), brillo=.12); q = FELIZ.get(p, p); q = {'achis': 'mal'}.get(p, q)
    ojos(0, -.62, .34, .34, .18, q); bigote(0, -.7, -.06, .95); boca(0, -.66, -.33, .16, {'mareo': 'mal'}.get(p, q), abierta=ab)
    if p == 'gafas': aro(.34, -.86, .34, .27, .05, Y, (90, 0, 0)); tubo([(.6, -.85, .3), (.85, -.8, -.1), (.8, -.7, -.7)], .03, Y); caja(-.34, -.8, .34, .5, .08, .34, N, .05, brillo=.08)
    cil(0, -.1, 1.72, 1.0, .1, N, .03); cil(0, -.1, 2.15, .64, .85, N, .06); cil(0, -.1, 1.88, .66, .18, R)
    for s in (-1, 1): caja(s * .24, -.42, -1.12, .4, .12, .32, R, .1, (0, s * 14, 0))
    bola(0, -.5, -1.12, .13, '#B52A36')
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * 1.04, m[1] - .1, m[2] * .85); tubo([(s * 1.2, 0, -.1), (s * 1.55, -.15, (h[2] - .1) / 2 - .15), h], .11, N); bola(*h, .24, W)
    for s in (-1, 1): tubo([(s * .42, 0, -1.2), (s * .46, 0, -2.0)], .11, N); bola(s * .5, -.14, -2.08, .25, N, (1.15, 1.5, .65), brillo=.1)
D = {}
def d(f): D[f.__name__] = f; return f
# ── este, ese, aquel: lo toco, lo señalo, necesito prismáticos
def _mano(dedos): 
    cil(-1.5, 0, 0, .62, 1.0, B, .1, (0, 90, 0)); cil(-1.0, 0, 0, .68, .3, W, .08, (0, 90, 0)); bola(-.25, 0, 0, .8, PI, (1.1, .7, 1)); tubo([(-.35, -.1, .5), (-.05, -.2, 1.0), (.25, -.2, 1.2)], .24, PI)
    for i, z in enumerate((.45, .12, -.22, -.55)): 
        if dedos == 4 or i == 0: tubo([(.3, -.05, z), (.95, -.08, z * 1.1), (1.55, -.05, z * 1.15)], .22, PI)
        else: tubo([(.35, -.1, z), (.75, -.35, z), (.4, -.6, z)], .22, PI)
@d
def mano_toca(): _mano(4)
@d
def dedo(): _mano(1)
@d
def prismaticos():
    for s in (-1, 1): cil(s * .72, .1, .1, .55, 1.6, N, .1, (90, 0, 0), r2=.75); cil(s * .72, -.75, .1, .78, .3, '#5A6680', .08, (90, 0, 0)); cil(s * .72, -.92, .1, .6, .06, '#8FD3FF', .02, (90, 0, 0), brillo=.05); bola(s * .72 - .18, -.96, .32, .12, W, (1, .2, 1), luz=.5)
    caja(0, 0, .1, .6, .9, .5, '#5A6680', .1); cil(0, 0, .5, .2, .4, Y, .05); tubo([(-1.4, 0, .2), (-1.7, .1, 1.3), (0, .2, 1.75), (1.7, .1, 1.3), (1.4, 0, .2)], .07, R)
# ── muy y mucho: la bomba hincha, el carrito acumula
@d
def bomba():
    caja(0, 0, -1.75, 1.8, 1.1, .24, N, .08); cil(0, 0, -.65, .42, 2.1, R, .1); cil(0, 0, .9, .1, 1.3, PL, .03, brillo=.12); caja(0, 0, 1.55, 1.7, .32, .32, N, .14); tubo([(.4, 0, -1.4), (1.1, -.1, -1.5), (1.5, -.1, -.6), (1.9, -.1, -.3)], .11, N); cil(1.95, -.1, -.25, .12, .35, Y, .04, (0, 60, 0)); cil(0, -.43, -.5, .3, .08, W, .02, (90, 0, 0)); tubo([(0, -.5, -.5), (.14, -.5, -.36)], .03, R)
@d
def carrito():
    for z, w in ((-.55, 2.3), (0, 2.6), (.55, 2.9)): [tubo([(-w / 2, y, z), (w / 2 - .1, y, z)], .06, PL) for y in (-.7, .7)]; [tubo([(x, -.7, z), (x, .7, z)], .06, PL) for x in (-w / 2, w / 2 - .1)]
    [tubo([(-1.15 + i * .46, -.7, -.55), (-1.35 + i * .54, -.7, .55)], .045, PL) for i in range(6)]; tubo([(-1.4, 0, .55), (-1.9, 0, 1.0)], .08, N); tubo([(-1.95, -.7, 1.05), (-1.95, .7, 1.05)], .13, R); [tubo([(-1.05, y, -.55), (-1.1, y, -1.1), (1.1, y, -1.15)], .07, N) for y in (-.6, .6)]; [cil(x, y, -1.45, .24, .16, N, .05, (90, 0, 0)) for x in (-1.0, 1.0) for y in (-.6, .6)]; caja(0, 0, -.6, 2.2, 1.3, .06, PL, .02)
# ── cuesta y cuestan: la balanza
@d
def bal_base(): cil(0, 0, -1.7, 1.2, .3, M, .1); cil(0, 0, -.3, .16, 2.7, Y, .05, brillo=.15); bola(0, -.05, 1.15, .32, Y, brillo=.15)
@d
def bal_brazo():
    tubo([(-3.0, 0, 0), (0, 0, .12), (3.0, 0, 0)], .12, Y, brillo=.15)
    for s in (-1, 1): [tubo([(s * 3.0, 0, 0), (s * 3.0 + q * .95, 0, -1.55)], .035, N) for q in (-1, 1)]; bola(s * 3.0, 0, -1.75, 1.15, Y, (1, .8, .2), brillo=.15)
def _billete(t, c, c2): caja(0, 0, 0, 3.4, .16, 1.8, c, .1, (0, -6, 0)); caja(0, -.09, 0, 3.0, .04, 1.42, c2, .08, (0, -6, 0)); cil(0, -.12, 0, .62, .06, W, .02, (90, 0, 0)); texto(t, 0, -.17, 0, .62 if len(t) > 2 else .8, N, .02, (90, 6, 0)); [bola(s * 1.2, -.12, -s * .12, .16, W, (1, .2, 1)) for s in (-1, 1)]
@d
def bi_500(): _billete('500', '#7B4FE0', '#A98BF5')
@d
def bi_100(): _billete('100', '#1F9D62', '#7FDDB0')
@d
def bi_10(): _billete('10', '#E8702A', '#FFB98A')
@d
def mo_1(): cil(0, 0, 0, 1.25, .3, Y, .08, (90, 0, 0), brillo=.15); aro(0, -.14, 0, 1.05, .07, GD, (90, 0, 0)); texto('1', 0, -.2, 0, 1.3, GD, .05)
# ── la campana de la plaza y los trastos del Señor Huevo
def _campana(k=1): cil(0, 0, 0, 1.45, .3, GD, .1, brillo=.15); cil(0, 0, .75, 1.32, 1.4, Y, .1, r2=.85, brillo=.15); bola(0, 0, 1.45, .86, Y, (1, 1, .75), brillo=.15); aro(0, 0, 2.2, .28, .1, GD, (90, 0, 0)); bola(0, 0, -.3, .34, '#B5764A'); aro(0, 0, .35, 1.26, .06, GD, (0, 0, 0))
@d
def campana(): _campana()
@d
def huv_campana(): pon(_campana, dx=.75, dy=.4, dz=-.7, k=.95); pon(lambda: huv('feliz', True), dx=-.85, dz=-.1, k=.72)
@d
def eco_campana(): pon(_campana, dx=.85, dy=.5, dz=-.75, k=.95); pon(lambda: eco('triste'), dx=-.75, dz=-.35, k=.74)
@d
def tr_reloj(): cil(0, 0, 0, 1.6, .4, V, .12, (90, 0, 0)); cil(0, -.2, 0, 1.35, .1, W, .03, (90, 0, 0)); [bola(1.08 * math.sin(a), -.3, 1.08 * math.cos(a), .1, N) for a in [k * math.pi / 6 for k in range(12)]]; bola(0, -.3, 0, .12, R); [cil(s * .85, 0, 1.6, .38, .35, V, .1, (0, s * 28, 0)) for s in (-1, 1)]; [tubo([(s * .8, 0, -1.35), (s * 1.1, 0, -1.8)], .13, N) for s in (-1, 1)]
@d
def tr_taza(): cil(0, 0, -.2, 1.2, 1.9, T, .15); cil(0, 0, .74, 1.05, .12, '#17806F', .03); aro(0, 0, .8, .5, .13, T, (90, 0, 0)); caja(0, -1.2, -.2, .7, .06, .5, W, .08); texto('OH', 0, -1.27, -.2, .42, N, .02)
@d
def tr_peine(): caja(0, 0, .75, 3.4, .3, .7, K, .15); caja(-.75, 0, -.3, .2, .26, 1.6, K, .08); [caja(-1.4 + i * .32, 0, .35, .12, .22, .16, '#D9467A', .04) for i in range(10) if i != 2]
@d
def tr_silla(): caja(0, 0, -.2, 1.9, 1.7, .28, O, .1, (0, 7, 0)); caja(-.1, .75, 1.05, 1.9, .24, 1.6, O, .14, (0, 7, 0)); [tubo([(x, y, -.3 - x * .1), (x * 1.1, y, -1.8)], .14, M) for x, y in ((-.75, -.6), (.0, -.6), (-.7, .6))]; estrella(-.1, .6, 1.1, .4, W, .06)
@d
def tr_guante(): bola(0, 0, -.25, 1.05, B, (1, .5, 1.05)); [tubo([(-.75 + i * .3, 0, .4), (-1.05 + i * .42, 0, 1.55 - abs(i - 2.5) * .12)], .2, B) for i in range(6)]; tubo([(.85, 0, -.4), (1.5, 0, .1)], .23, B); cil(0, 0, -1.4, .85, .55, '#2B62C9', .14); [bola(x, -.55, -.3 + z, .1, W) for x, z in ((-.35, 0), (.35, 0), (0, .35))]
@d
def tr_lampara(): cil(0, 0, -1.55, 1.0, .28, N, .1); cil(0, 0, -.6, .12, 1.8, N, .04); cil(0, 0, .85, 1.35, 1.3, V, .06, r2=.75); bola(0, -.2, .15, .42, '#0B0E22', brillo=.1); [bola(x, -.9, z, r, '#2C2F6B', (1, .5, 1), brillo=.9) for x, z, r in ((-.9, -.35, .35), (-.35, -.5, .45), (.4, -.45, .42), (.95, -.3, .32), (0, -.85, .38))]
@d
def huevera():
    caja(0, 0, -.5, 3.6, 1.9, .8, '#A9B0BE', .25, brillo=.9)
    for j, y in enumerate((-.45, .45)):
        for i in range(4):
            x = -1.27 + i * .85; cil(x, y, -.12, .4, .12, '#7C8494', .04)
            if (i, j) != (2, 0): bola(x, y, .2, .36, W if (i + j) % 2 else '#F3D9B8', (1, 1, 1.25)); 
    for i, j in ((0, 0), (1, 0), (3, 0)): x = -1.27 + i * .85; ojos(x, -.78, .3, .1, .045, 'ok'); boca(x, -.8, .15, .06, 'feliz')
@d
def monedero(): bola(0, 0, -.35, 1.35, R, (1.1, .65, .9)); tubo([(-1.2, 0, .45), (0, 0, .75), (1.2, 0, .45)], .14, Y, brillo=.15); [bola(s * .17, 0, .95, .2, Y, brillo=.15) for s in (-1, 1)]; [cil(x, -.15, z, .42, .12, Y, .03, (70, a, 0), brillo=.15) for x, z, a in ((-.7, 1.05, 20), (.75, 1.1, -25))]
@d
def hucha(): bola(0, 0, 0, 1.4, K, (1.2, .95, 1)); bola(-1.55, -.35, .1, .42, '#FF9FC4', (.6, 1, .85)); [bola(-1.82, -.5 + s * .13, .1, .08, '#B5476F') for s in (-1, 1)]; ojos(-1.15, -.95, .5, .22, .12, 'ok'); [cil(x, y, -1.35, .3, .6, K, .1) for x in (-.8, .8) for y in (-.5, .5)]; [cil(-.7, s * .5, 1.25, .28, .5, K, .05, (s * -18, 0, 0), r2=.05) for s in (-1, 1)]; caja(.1, 0, 1.42, .8, .16, .06, N, .02); cil(.1, 0, 1.85, .45, .12, Y, .03, (90, 0, 0), brillo=.15); aro(1.75, 0, .2, .2, .07, K, (90, 0, 0))
@d
def precio(): caja(.25, 0, 0, 2.9, .2, 1.8, Y, .14, (0, -10, 0)); caja(.25, -.1, 0, 2.55, .06, 1.45, W, .1, (0, -10, 0)); aro(-1.35, 0, .25, .22, .08, N, (90, 0, 0)); tubo([(-1.4, 0, .4), (-1.8, 0, 1.0), (-1.5, 0, 1.7)], .05, R); texto('€', .3, -.17, 0, 1.1, R, .03, (90, 10, 0)) if False else [cil(.3, -.18, 0, .5, .08, Y, .03, (90, 0, 0), brillo=.15)]
@d
def puesto():
    caja(0, 0, -1.0, 3.8, 1.3, 1.5, '#C98B4E', .1); caja(0, -.05, -.2, 4.1, 1.6, .16, M, .06); [tubo([(s * 1.85, .3, -.2), (s * 1.85, .3, 1.6)], .09, W) for s in (-1, 1)]
    [caja(-1.8 + i * .6, -.15, 1.65, .6, 1.7, .2, R if i % 2 else W, .08, (18, 0, 0)) for i in range(7)]; [bola(-1.8 + i * .6, -.95, 1.35, .3, R if i % 2 else W, (1, .3, .8)) for i in range(7)]; bola(-1.2, -.2, .15, .3, O); bola(-.6, -.2, .15, .3, G); caja(.2, -.2, .15, .5, .5, .5, V, .08); cil(1.1, -.2, .2, .28, .6, B, .08)
def mercadillo(noche):
    s1, h, h2, st = ('#2A2F78', '#3F8F6A', '#2F6E58', '#6E63B0') if noche else ('#A9DDF7', '#9BDC6B', '#7CC94F', '#F3D9A4')
    caja(0, 14, 3, 60, .4, 30, s1, .01, brillo=.95, luz=0 if noche else .45); bola(-8, 9, -6.8, 9, h2, (1.4, .5, .75)); bola(9, 9, -7.4, 10, h, (1.4, .5, .75)); caja(0, -2, -5.6, 50, 16, 1, st, .1, brillo=.85)
    random.seed(8)
    for i, (x, c) in enumerate(((-11.4, R), (-7.9, B), (7.9, V), (11.4, G))):
        y = 3 if i in (1, 2) else 2; caja(x, y, -4.0, 3.0, 1.3, 1.8, '#C98B4E' if not noche else '#8A6FB0', .1); [tubo([(x + s * 1.45, y, -3.2), (x + s * 1.45, y, -.6)], .09, W) for s in (-1, 1)]
        [caja(x - 1.5 + k * .5, y - .3, -.45, .5, 2.0, .2, c if k % 2 else W, .08, (16, 0, 0)) for k in range(7)]; [bola(x - 1.5 + k * .5, y - 1.25, -.78, .25, c if k % 2 else W, (1, .3, .8)) for k in range(7)]
        [bola(x - 1.1 + k * .55, y - .3, -2.85, random.uniform(.22, .34), random.choice((R, O, G, Y, K, T))) for k in range(5)]
    P = [(-9.6 + i * 1.2, 2.4, 6.1 - 1.0 * (1 - ((i - 8) / 8) ** 2)) for i in range(17)]; tubo(P, .04, W)
    for i, q in enumerate(P): bola(q[0], 2.35, q[2] - .25, .19, (Y, R, G, K, B, O)[i % 6], luz=1.6 if noche else .25)
    if noche: [bola(random.uniform(-13, 13), 12, random.uniform(2.5, 7), random.uniform(.04, .1), W, luz=3) for _ in range(36)]
    else: [bola(x + dx, 10, 5.2 + dz, r, W, (1, .4, .8)) for x in (-5.5, 6.5) for dx, dz, r in ((-.9, 0, .55), (0, .25, .8), (.9, 0, .6))]
def todos():
    for p in POSES: yield 'huv-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'huv-{p}-b'
    yield from (*D, 'fondo-mercadillo-peque', 'fondo-mercadillo-teen')
ALTO = {'mano_toca': 4.4, 'dedo': 4.4, 'prismaticos': 4.6, 'bomba': 4.9, 'carrito': 4.6, 'bal_base': 4.4, 'bi_500': 3.9, 'bi_100': 3.9, 'bi_10': 3.9, 'mo_1': 3.2, 'campana': 4.6, 'huv_campana': 5.6, 'eco_campana': 5.2, 'puesto': 5.0, 'huevera': 4.4, 'precio': 4.4}
CZ = {'campana': .7, 'prismaticos': .3, 'bomba': 0, 'huv_campana': .2, 'hucha': .2, 'puesto': 0, 'precio': .3, 'bal_base': -.3}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('huv-'): p = m[4:]; huv(p, ab); render(f, 460, 520, 5.7, (.05, 0, .15), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): mercadillo(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        elif m == 'bal_brazo': D[m](); render(f, 1080, 320, 2.75, (0, 0, -.85), 10, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.4), (0, 0, CZ.get(m, 0)), {'tr_taza': 32, 'huevera': 34, 'carrito': 18}.get(m, 10), 0 if m[:3] in ('man', 'ded', 'bal', 'bi_', 'mo_', 'tr_', 'hue', 'huv', 'eco', 'pre', 'pri') else -16, ms)
        print('hecho', n, flush=True)
