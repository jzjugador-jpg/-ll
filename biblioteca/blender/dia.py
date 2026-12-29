"""Unidad «Mi día y la hora»: el Caracamión, cartero y caracol; el sello, las puertas, la pizza del reloj y la carta de hace tres años.
Uso: python dia.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco
from antes import pon
CC, C2, PL, PA = '#F2C38A', '#F9DCB4', '#C9D3E3', '#FFF6E0'
def _sobre(x=0, y=0, z=0, k=1): caja(x, y, z, 1.5 * k, .1, 1.0 * k, W, .05); tubo([(x - .7 * k, y - .07, z + .43 * k), (x, y - .07, z - .05 * k), (x + .7 * k, y - .07, z + .43 * k)], .045 * k, '#C9A978'); bola(x, y - .08, z - .05 * k, .13 * k, R, (1, .4, 1))
def car(p, ab=False):
    """cartero: el camión de Correos es su concha. Va despacio porque saluda a todo el mundo"""
    q = FELIZ.get(p, p); caja(.1, 1.0, -.15, 3.3, 1.7, 2.5, R, .32); caja(.1, 1.0, -.55, 3.34, 1.74, .3, Y, .08); caja(.1, .9, 1.2, 2.6, 1.3, .22, '#B92B36', .1); pon(_sobre, 1.2, .1, .45, .6)
    for s in (-1, 1): cil(s * 1.25 + .1, .25, -1.6, .52, .4, N, .08, (90, 0, 0)); cil(s * 1.25 + .1, .02, -1.6, .25, .1, PL, .04, (90, 0, 0)); bola(s * 1.45 + .1, .12, -.95, .15, Y, (1, .5, 1), luz=.8)
    bola(0, -.35, -1.9, 1.15, CC, (1.0, 1.1, .33)); tubo([(0, 0, -1.7), (0, -.15, -.9), (0, -.3, .1)], .74, CC); bola(0, -.72, -.85, .52, C2, (1, .6, 1.35)); bola(0, -.4, .3, .84, CC)
    for s in (-1, 1): tubo([(s * .3, -.3, .9), (s * .42, -.35, 1.35), (s * .45, -.38, 1.7)], .13, CC); bola(s * .52, -1.05, .12, .15, '#F08A7A', (1, .4, .7))
    bola(0, -.2, .98, .58, B, (1.05, 1.05, .55)); bola(0, -.62, .9, .42, '#2F6FE4', (1.15, .9, .22)); caja(0, -.78, 1.1, .3, .06, .2, Y, .05)
    if p != 'gafas': [bola(s * .47, -.4, 1.88, .42, W) for s in (-1, 1)]
    ojos(0, -.8, 1.88, .47, .23, {'achis': 'mal'}.get(q, q)); boca(0, -1.2, .1, .27, {'mareo': 'mal'}.get(p, q), abierta=ab)
    if p == 'gafas': [caja(s * .46, -.82, 1.88, .78, .12, .5, N, .05, brillo=.08) for s in (-1, 1)]; caja(0, -.82, 1.94, .3, .1, .1, N, .03)
    tubo([(-.72, -.5, .0), (0, -.95, -.55), (.75, -.6, -1.05)], .09, M); caja(.85, -.75, -1.2, .75, .35, .58, M, .1, (0, 10, 0)); caja(.85, -.95, -1.05, .78, .08, .3, '#A56B3F', .05, (0, 10, 0))
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * .95, m[1] - .25, m[2] * .85 - .25); tubo([(s * .6, -.3, -.4), (s * 1.2, -.5, (h[2] - .4) / 2 - .25), h], .15, CC); bola(*h, .25, C2)
    if p == 'senala': pon(_sobre, 0, 0, 0, .55, dx=-1.65, dy=-.75, dz=-.6)
    if p in ('mareo', 'mal'): [bola(1.0 + i * .28, -.3, 1.6 + i * .35, .16 + i * .05, W) for i in range(3)]
D = {}
def d(f): D[f.__name__] = f; return f
# ── las puertas: cada final del verbo es una llave y abre la puerta de una persona
def _pta(c, ab):
    caja(0, .3, 0, 3.0, .3, 4.4, '#8A5A34', .1); caja(0, .1, -.05, 2.5, .3, 4.0, '#2A2F55' if ab else c, .06)
    if ab: caja(-1.75, -.6, -.05, 1.3, .2, 4.0, c, .08, (0, 0, 38)); bola(0, .0, 0, 1.0, '#FFE9A8', (1.1, .1, 1.7), luz=.9)
    else: [caja(0, -.08, z, 1.7, .08, 1.3, c, .06) for z in (.9, -1.0)]; bola(.95, -.2, -.05, .17, Y); cil(.95, -.1, -.45, .1, .06, N, .01, (90, 0, 0)); caja(0, -.1, -.05, .9, .06, .2, N, .04)
@d
def pta_yo(): _pta(R, 0)
@d
def pta_yo_a(): _pta(R, 1)
@d
def pta_tu(): _pta(B, 0)
@d
def pta_tu_a(): _pta(B, 1)
@d
def pta_el(): _pta(G, 0)
@d
def pta_el_a(): _pta(G, 1)
def _llave(c): aro(0, 0, 1.15, .62, .22, c, (90, 0, 0)); cil(0, 0, -.45, .17, 2.1, c, .05); caja(.38, 0, -1.3, .6, .22, .25, c, .06); caja(.32, 0, -.85, .46, .22, .22, c, .06)
@d
def key_yo(): _llave(R)
@d
def key_tu(): _llave(B)
@d
def key_el(): _llave(G)
# ── el reloj es una pizza
@d
def pizza_reloj():
    cil(0, 0, 0, 2.05, .4, '#D9964A', .16, (90, 0, 0)); cil(0, -.16, 0, 1.78, .2, '#FFD35E', .05, (90, 0, 0)); random.seed(8)
    for i in range(12): a = i * math.pi / 6 + .26; r = 1.15 if i % 2 else .72; cil(math.sin(a) * r, -.27, math.cos(a) * r, .2, .08, '#C8372F', .03, (90, 0, 0))
    for i in range(14): a, r = random.uniform(0, 6.28), random.uniform(.3, 1.6); bola(math.sin(a) * r, -.27, math.cos(a) * r, .07, '#4FA83D', (1.6, .4, .8), (0, random.uniform(0, 180), 0))
@d
def despertador():
    cil(0, 0, 0, 1.45, .8, T, .2, (90, 0, 0)); cil(0, -.42, 0, 1.18, .1, W, .03, (90, 0, 0)); [(cil(s * .85, 0, 1.5, .55, .35, Y, .1, (0, s * 32, 0), r2=.2), tubo([(s * .8, 0, -1.1), (s * 1.15, 0, -1.65)], .16, N)) for s in (-1, 1)]; cil(0, 0, 1.7, .1, .5, N, .03); bola(0, 0, 1.95, .17, N)
    ojos(0, -.5, .3, .4, .2, 'sorpresa'); boca(0, -.52, -.45, .28, 'feliz', abierta=True)
@d
def semana():
    caja(0, 0, 0, 3.9, .3, 3.3, W, .16); caja(0, -.06, 1.3, 3.95, .32, .75, R, .14); [cil(x, -.1, 1.75, .1, .6, PL, .04) for x in (-1.2, 0, 1.2)]
    for i in range(7): caja(-1.62 + i * .54, -.2, -.1, .42, .08, .5, [R, O, Y, G, T, B, V][i], .07); caja(-1.62 + i * .54, -.2, -.85, .42, .08, .5, '#E3E8F2', .07)
    texto('L M X J V S D', 0, -.26, 1.28, .46, W, .02)
# ── la carta de hace tres años: clase a clase se limpia la mancha de mermelada
def _carta(t, man, gir=-6):
    caja(0, 0, 0, 4.2, .16, 2.8, PA, .08, (0, gir, 0)); caja(1.55, -.1, .72, .72, .05, .85, V, .04, (0, gir, 0)); estrella(1.55, -.14, .72, .24, Y, .04); texto('PARA:', -1.2, -.12, .35, .42, N, .01, (90, -gir, 0)).data.bevel_depth = 0; texto(t, -.1, -.12, -.38, .56, N, .015, (90, -gir, 0)).data.bevel_depth = .005
    for x, z, r in man: bola(x, -.14, z, r, '#B3203A', (1.15, .22, .8), brillo=.12)
    aro(-1.35, -.12, -1.0, .3, .03, '#8A7F6A', (90, 0, 0))
@d
def carta_m1(): _carta('CARACAMIÓN', ((-1.35, -.3, .5), (-.75, -.45, .55), (-.1, -.35, .58), (.6, -.42, .55), (1.2, -.45, .5), (.2, -.75, .3)))
@d
def carta_m2(): _carta('CARACAMIÓN', ((-.75, -.45, .55), (-.1, -.35, .58), (.6, -.42, .55), (1.2, -.45, .5), (.2, -.75, .3)))
@d
def carta_m3(): _carta('CARACAMIÓN', ((-.05, -.4, .5), (.6, -.42, .55), (1.2, -.45, .5)))
@d
def carta_mia(): _carta('CARACAMIÓN', ((1.7, -.95, .13), (1.45, -1.05, .08)))
@d
def sobre_abierto():
    caja(0, 0, -.5, 3.6, .18, 2.3, PA, .06); caja(0, .06, .62, 2.05, .08, 2.05, '#EADFC4', .04, (0, 45, 0)); caja(0, -.1, .2, 3.3, .1, .9, '#B8AB8C', .03); tubo([(-1.7, -.14, .55), (0, -.14, -.6), (1.7, -.14, .55)], .06, '#C9A978'); [tubo([(-.9 + i * .9, -.1, 2.2), (-.8 + i * .9, -.1, 2.5)], .06, '#9FB2CF') for i in range(3)]; bola(-.75, -1.1, -1.0, .3, '#8FA8FF', (1, .3, .95)); [bola(-.75 + math.sin(a) * .42, -1.12, -.98 + math.cos(a) * .42, .13, '#8FA8FF', (1, .4, 1)) for a in (-.7, 0, .7, 1.7)]; bola(-.75, -1.2, -1.0, .24, W, (1, .3, .95)); [bola(-.75 + math.sin(a) * .42, -1.22, -.98 + math.cos(a) * .42, .09, W, (1, .4, 1)) for a in (-.7, 0, .7, 1.7)]
@d
def car_carta(): pon(lambda: car('feliz', True), k=.95, dz=.2); pon(lambda: _carta('PARA MÍ', ()), dy=-1.7, dz=-1.0, k=.5)
@d
def eco_correo(): pon(lambda: eco('triste'), dz=.2, k=.85, dx=-.7); pon(lambda: (caja(0, 0, .2, 1.7, 1.3, 2.2, Y, .3), cil(0, 0, -1.6, .2, 1.8, N, .05), caja(0, -.68, .6, 1.1, .08, .16, N, .04), pon(_sobre, 0, -.72, -.1, .55)), dx=1.65, dy=.2, dz=-.35)
# ── lo que se hace cada día
@d
def d_manana(): bola(0, .3, -.3, 1.15, Y, (1, .5, 1), luz=.4); [tubo([(math.cos(a) * 1.4, .3, -.3 + math.sin(a) * 1.4), (math.cos(a) * 1.85, .3, -.3 + math.sin(a) * 1.85)], .11, O) for a in (.35, .85, 1.57, 2.29, 2.79)]; caja(0, -.2, -1.2, 4.2, 1.0, 1.4, G, .4); ojos(0, -.3, .1, .32, .16, 'ok')
@d
def d_tarde(): bola(0, 0, 0, 1.15, O, luz=.25); [tubo([(math.cos(k * .785) * 1.45, 0, math.sin(k * .785) * 1.45), (math.cos(k * .785) * 1.95, 0, math.sin(k * .785) * 1.95)], .13, Y) for k in range(8)]; ojos(0, -1.0, .2, .36, .19, 'gafas'); [caja(s * .4, -1.15, .2, .66, .1, .4, N, .05, brillo=.08) for s in (-1, 1)]; boca(0, -1.1, -.4, .28, 'feliz')
@d
def d_noche(): bola(0, 0, 0, 1.4, '#FFF3B8', luz=.3); [bola(x, -1.15, z, r, '#EBDD98', (1, .3, 1)) for x, z, r in ((.7, .7, .2), (-.8, -.55, .26), (.3, -.95, .14))]; ojos(0, -1.25, .15, .4, .2, 'duerme'); boca(0, -1.35, -.35, .2, 'ok'); [estrella(x, -.2, z, .3, Y, .1) for x, z in ((-1.7, 1.2), (1.75, 1.3), (1.6, -1.2))]
@d
def d_nadar(): [tubo([(-2.0, y, z), (-1.0, y, z + .35), (0, y, z), (1.0, y, z + .35), (2.0, y, z)], .3, c) for y, z, c in ((0, -.9, B), (-.4, -1.45, '#8FD3FF'))]; bola(0, .2, .35, .85, '#F2B48C'); bola(0, .15, .65, .84, R, (1.02, 1.02, .8)); [bola(s * .36, -.55, .3, .28, T, (1, .5, .8), brillo=.08) for s in (-1, 1)]; boca(0, -.62, -.1, .2, 'feliz')
@d
def d_cantar(): cil(-.4, 0, -.7, .28, 2.2, N, .08, (0, 28, 0), r2=.42); bola(.3, 0, .75, .8, PL, brillo=.2); aro(.12, 0, .35, .6, .12, R, (0, 28, 0)); [(bola(x, 0, z, .24, V, (1.2, .8, .9)), tubo([(x + .22, 0, z), (x + .22, 0, z + .9)], .07, V)) for x, z in ((1.6, .5), (-1.5, .9))]
@d
def d_bailar(): bola(0, 0, .1, 1.3, PL, brillo=.1); random.seed(2); [caja(1.31 * math.cos(t) * math.sin(f), -1.31 * math.cos(t) * math.cos(f), .1 + 1.31 * math.sin(t), .3, .08, .3, random.choice((K, B, Y, T, W)), .02, (-math.degrees(t), 0, math.degrees(f)), brillo=.1) for t in (-.9, -.45, 0, .45, .9) for f in (-1.2, -.8, -.4, 0, .4, .8, 1.2)]; cil(0, 0, 1.8, .06, 1.0, N, .02); [estrella(x, -.6, z, .3, Y, .1) for x, z in ((-1.6, 1.2), (1.65, -.9))]
@d
def d_guitarra(): bola(0, 0, -1.0, 1.0, O, (1.1, .35, 1)); bola(0, 0, .05, .75, O, (1.1, .42, 1)); cil(0, -.36, -.65, .34, .08, N, .02, (90, 0, 0)); caja(0, -.1, 1.2, .32, .2, 2.2, M, .06); caja(0, -.1, 2.35, .55, .22, .5, N, .08); [tubo([(x, -.42, -1.35), (x, -.24, 2.2)], .018, W) for x in (-.09, 0, .09)]; caja(0, -.36, -1.35, .8, .12, .16, M, .04)
def correos(noche):
    p, s, m, l = ('#3B3F7A', '#4A3B63', '#6B5AA0', '#2A2F5E') if noche else ('#FFE7B8', '#E8B878', '#D98A4E', '#F7D08A')
    caja(0, 6, 1, 40, .4, 24, p, .01, brillo=.9); caja(0, 0, -6.4, 40, 14, 3.2, s, .05, brillo=.8); random.seed(4)
    for cx in (-8.6, 8.6):
        caja(cx, 5.2, 1.6, 7.6, 1.0, 7.4, m, .15)
        for i in range(5):
            for j in range(5):
                x, z = cx - 2.8 + i * 1.4, -1.2 + j * 1.4; caja(x, 4.75, z, 1.2, .4, 1.2, l, .05)
                if random.random() < .62: caja(x + random.uniform(-.1, .1), 4.45, z - .15, .85, .1, .6, random.choice((W, '#FFD9E3', '#CFE8FF', '#FFF0B8')), .04, (0, random.uniform(-16, 16), 0))
                elif random.random() < .4: caja(x, 4.3, z - .2, .75, .5, .65, '#C98B4E', .06); caja(x, 4.03, z - .2, .12, .04, .66, Y, .01)
    caja(-9.6, 1.5, -4.0, 6.0, 2.2, 2.0, R, .2); caja(-9.6, 1.4, -2.9, 6.5, 2.7, .3, Y, .1); pon(_sobre, -9.6, .3, -4.0, 1.1); caja(10.4, 1.5, -4.0, 1.9, 1.7, 2.6, Y, .3); caja(10.4, .6, -3.3, 1.2, .1, .2, N, .04)
    for i, (x, z, k) in enumerate(((7.2, -4.6, 1.1), (8.3, -4.75, .8), (7.4, -3.75, .7))): caja(x, 1.6, z, 1.5 * k, 1.2, 1.1 * k, '#C98B4E', .08); caja(x, .98, z, .2, .05, 1.12 * k, Y, .02)
    for x in (-3.6, 3.6): cil(x, 5, 6.0, .06, 1.6, N, .02); cil(x, 5, 5.0, .8, .6, T, .06, r2=.25); bola(x, 5, 4.7, .3, Y, luz=2.5 if noche else 1)
def todos():
    for p in POSES: yield 'car-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'car-{p}-b'
    yield from (*D, 'fondo-correos-peque', 'fondo-correos-teen')
ALTO = {'despertador': 4.5, 'semana': 4.3, 'car_carta': 6.0, 'eco_correo': 6.2, 'sobre_abierto': 4.6, 'd_guitarra': 5.2, 'd_noche': 4.4, 'pizza_reloj': 4.3}
CZ = {'d_guitarra': .3, 'sobre_abierto': .35, 'despertador': .2, 'd_manana': -.1, 'd_bailar': .3, 'd_cantar': .1, 'd_nadar': -.2}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('car-'): p = m[4:]; car(p, ab); render(f, 460, 520, 5.7, (.05, 0, .0), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): correos(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        elif m.startswith('pta_'): D[m](); render(f, 420, 560, 4.9, (-.25 if m.endswith('_a') else 0, 0, 0), 4, 0, ms)
        elif m.startswith('key_'): D[m](); render(f, 260, 420, 4.4, (.05, 0, .1), 6, 0, ms)
        elif m.startswith('carta_m'): D[m](); render(f, 560, 420, 3.9, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, CZ.get(m, 0)), 2 if m == 'pizza_reloj' else 8, 0 if m in ('pizza_reloj', 'semana', 'car_carta', 'eco_correo', 'sobre_abierto', 'd_nadar', 'd_manana') else -12, ms)
        print('hecho', n, flush=True)
