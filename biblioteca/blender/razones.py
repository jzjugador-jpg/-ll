"""Unidad «Doy mis razones»: Nube, que llora y no sabe por qué; la raíz de la planta, el volante, el motor y la meta.
Uso: python razones.py CARPETA [nombres… | i/n]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import FELIZ, POSTURA, POSES, R, G, B, Y, O, K, V, T, N, W, M, eco, plaza
from antes import pon, _banco
AG, GR = '#5DB8F5', '#DCE4F2'
def nub(p, ab=False, c=W, sol=False):
    for x, z, r in ((-1.35, -.1, .8), (-.7, .55, .98), (.45, .65, 1.05), (1.35, .05, .85), (0, -.2, 1.15), (-.65, -.5, .75), (.75, -.5, .78)): bola(x, 0, z, r, c, (1, .72, 1))
    q = FELIZ.get(p, p); ojos(0, -.88, .28, .47, .21, {'achis': 'mal'}.get(p, q)); boca(0, -.9, -.24, .25, {'mareo': 'mal'}.get(p, q), abierta=ab); [bola(s * .85, -.82, -.05, .19, '#FFB3C6', (1, .4, .7)) for s in (-1, 1)]
    if p == 'gafas':
        for s in (-1, 1): caja(s * .47, -1.05, .31, .8, .12, .52, N, .05, brillo=.08); caja(s * .47 - .14, -1.12, .42, .2, .02, .1, '#8FB6FF', .01, luz=.5)
        caja(0, -1.05, .4, .3, .1, .1, N, .03)
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * 1.1, m[1] - .1, m[2] * .8 - .05); tubo([(s * 1.35, -.1, -.25), (s * 1.7, -.2, h[2] / 2 - .3), h], .15, '#B9C8E6'); bola(*h, .27, c)
    if p in ('mal', 'piensa', 'duerme', 'mareo'): [bola(s * .55 + d, -1.0, z, .1, AG, (.8, .6, 1.35)) for s, d, z in ((-1, 0, -.1), (1, .05, -.35), (-1, -.1, -.55))]
    n = {'mal': 7, 'achis': 9, 'sorpresa': 5, 'mareo': 5, 'piensa': 3, 'hola': 3}.get(p, 0); [bola(-1.35 + i * 2.7 / max(1, n - 1), -.1, -1.45 - (i % 3) * .28, .13, AG, (.75, .75, 1.45)) for i in range(n)]
    [tubo([(s * .4, -.1, -1.2), (s * .42, -.1, -1.75)], .11, '#B9C8E6') for s in (-1, 1)] if not n else None; [bola(s * .45, -.25, -1.85, .24, Y, (1, 1.4, .7)) for s in (-1, 1)] if not n else None
D = {}
def d(f): D[f.__name__] = f; return f
def _flor(z=0, c=K, p='feliz'):
    tubo([(0, 0, z - 1.6), (.12, 0, z - .8), (0, 0, z + .2)], .12, G); [bola(s * .5, 0, z - .85 + s * .12, .4, G, (1.2, .4, .5), (0, s * -28, 0)) for s in (-1, 1)]
    [bola(math.cos(a) * .72, .08, z + .85 + math.sin(a) * .72, .42, c, (1, .5, 1)) for a in [k * math.pi / 4 for k in range(8)]]; bola(0, -.12, z + .85, .55, Y, (1, .6, 1)); ojos(0, -.45, z + .95, .2, .09, p); boca(0, -.46, z + .7, .12, p)
@d
def flor_r(): _flor(.2)
@d
def flor_t():
    tubo([(0, 0, -1.4), (.15, 0, -.4), (.5, -.1, .35), (1.0, -.2, .3)], .12, '#7FA35B'); [bola(s * .5, 0, -.75, .4, '#7FA35B', (1.2, .4, .5), (0, s * 28, 0)) for s in (-1, 1)]; [bola(1.05 + math.cos(a) * .6, -.12, -.25 + math.sin(a) * .6, .36, '#9FB2CF', (1, .5, 1)) for a in [k * math.pi / 4 for k in range(8)]]; bola(1.05, -.3, -.25, .48, '#E8C25A', (1, .6, 1)); ojos(1.05, -.6, -.15, .18, .08, 'mal'); boca(1.05, -.6, -.42, .11, 'mal')
@d
def raiz():
    c = '#B98652'; tubo([(0, 0, 1.6), (.05, 0, .6), (-.05, 0, -.2), (.1, 0, -1.7)], .26, c)
    for x, z, k in ((-1.3, -.7, 1), (1.35, -.5, 1), (-.95, -1.5, .8), (1.0, -1.4, .8), (-1.5, .35, .8), (1.5, .5, .8)): tubo([(0, 0, z + 1.1 * k), (x * .55, 0, z + .65 * k), (x, -.05, z)], .14 * k, c)
    ojos(0, -.3, .75, .22, .1, 'ok'); boca(0, -.32, .48, .13, 'feliz')
@d
def volante(): aro(0, 0, 0, 1.6, .24, N, (90, 0, 0)); [tubo([(0, 0, 0), (math.cos(a) * 1.5, 0, math.sin(a) * 1.5)], .16, '#5A6680') for a in (math.pi, 0, -math.pi / 2)]; cil(0, -.1, 0, .55, .35, R, .1, (90, 0, 0)); estrella(0, -.32, 0, .3, Y)
@d
def coche_n():
    """el coche de la frase, visto desde atrás y desde arriba: sigue recto, gira o abre el paraguas"""
    caja(0, 0, -.35, 2.7, 3.0, .95, T, .35); caja(0, -.1, .55, 2.1, 1.7, 1.0, T, .35); caja(0, -.98, .6, 1.6, .12, .6, '#9FE3FF', .12, brillo=.08); [caja(s * .98, -1.5, -.3, .5, .12, .3, R, .08, luz=.4) for s in (-1, 1)]; caja(0, -1.53, -.45, .9, .08, .3, W, .04); [caja(s * 1.25, y, -.85, .4, .85, .85, N, .2) for s in (-1, 1) for y in (-.95, .95)]
@d
def motor():
    """el motor de «por»: empuja desde atrás"""
    cil(.2, 0, 0, 1.0, 2.6, '#C9D3E3', .2, (0, 90, 0)); cil(-1.35, 0, 0, 1.2, .9, '#5A6680', .1, (0, 90, 0), r2=.8); [aro(x, 0, 0, 1.02, .1, R, (0, 90, 0)) for x in (-.4, .5, 1.3)]; bola(1.55, 0, 0, .98, R, (.55, 1, 1)); cil(-2.15, 0, 0, .1, 1.3, O, .03, (0, 90, 0), r2=.85, luz=.9); cil(-2.0, -.05, 0, .06, .9, Y, .02, (0, 90, 0), r2=.5, luz=1.4); caja(.3, -.9, .2, .8, .3, .5, Y, .08)
@d
def meta():
    """la meta de «para»: espera delante"""
    [tubo([(s * 1.8, 0, -2.0), (s * 1.8, 0, 1.3)], .15, W) for s in (-1, 1)]; [bola(s * 1.8, 0, 1.45, .25, Y) for s in (-1, 1)]; caja(0, 0, 1.0, 3.7, .2, 1.1, W, .04); [caja(-1.5 + i * .5, -.05, .75 + j * .5, .5, .2, .5, N, .01) for i in range(7) for j in range(2) if (i + j) % 2]; bola(0, 0, -2.05, 2.1, R, (1, .55, .06)); bola(0, 0, -1.98, 1.4, W, (1, .55, .07)); bola(0, 0, -1.92, .7, R, (1, .55, .09))
@d
def barca(): bola(0, 0, -.3, 1.9, R, (1, .55, .5)); caja(0, 0, .35, 3.9, 2.2, .7, R, .1) if False else None; aro(0, 0, .05, 1.55, .2, W).scale = (1.15, .62, 1); bola(0, 0, .02, 1.5, '#8A5A34', (1.15, .6, .1)); tubo([(0, 0, 0), (0, 0, 2.2)], .1, M); cil(.05, -.05, 1.35, .95, 1.5, W, .05, (0, 0, 0), r2=.05); bola(0, 0, 2.3, .16, Y); bola(0, 0, -1.2, 2.3, AG, (1, .6, .06))
@d
def charco(): bola(0, 0, 0, 2.0, AG, (1, .75, .07), brillo=.08); bola(-1.4, -.7, 0, .7, AG, (1, .7, .15), brillo=.08); bola(1.3, .4, 0, .85, AG, (1, .7, .14), brillo=.08); [aro(x, y, .16, r, .035, W) for x, y, r in ((-.3, 0, .55), (-.3, 0, .95), (1.1, -.5, .35))]
@d
def nub_ciudad():
    """tres días lloviendo encima de todo el mundo"""
    pon(lambda: nub('mal'), dz=1.55, k=.8); bola(0, 0, -2.2, 3.2, AG, (1, .7, .1), brillo=.1); [(caja(x, .2, z, .85, .8, 1.0, W, .1), cil(x, .2, z + .75, .75, .65, c, .06, r2=.05), caja(x, -.22, z - .05, .3, .06, .35, '#8FD3FF', .04)) for x, z, c in ((-1.9, -1.55, R), (-.65, -1.7, B), (.75, -1.6, O), (2.0, -1.5, V))]; pon(lambda: (bola(0, 0, 0, .8, R, (1, .6, .5)), bola(0, 0, .5, .35, '#F2C3A0'), bola(0, .05, .62, .36, N)), dx=.1, dy=-1.8, dz=-1.75, k=.6)
@d
def eco_nube():
    """nadie lo ve desde abajo; ella, desde arriba, sí"""
    pon(lambda: nub('mal'), dx=.9, dz=1.6, k=.66); pon(lambda: eco('triste'), dx=-.75, dz=-1.05, k=.62); bola(0, .2, -2.3, 2.6, '#8FD06A', (1, .7, .1))
@d
def letrero():
    """el cartel en blanco: falta la palabra de regalo"""
    caja(0, .1, -.5, .3, .2, 3.2, M, .08); caja(0, 0, .7, 3.5, .2, 1.8, Y, .14); caja(0, -.08, .7, 3.2, .2, 1.5, W, .1); texto('?', 0, -.24, .7, 1.15, R, .03); caja(1.35, -.3, -.1, .22, .22, 1.0, B, .08, (0, -35, 0))
@d
def eco_sol():
    """Shhh con su primera palabra regalada"""
    pon(lambda: eco('alegre'), dy=.4, dz=.2, k=.85); caja(0, -1.6, -1.25, 2.7, .2, 1.15, W, .1, (0, 4, 0)); caja(0, -1.56, -1.25, 2.95, .16, 1.4, Y, .12, (0, 4, 0)); texto('AMIGO', 0, -1.75, -1.27, .56, N, .02); [bola(x, -1.2, z, .12, c) for x, z, c in ((-1.8, 1.4, Y), (1.8, 1.6, K), (-2.0, .2, G), (2.1, .2, O))]
@d
def nub_sol(): pon(lambda: nub('feliz', True), dz=-.3, k=.92); bola(1.65, .8, 1.35, .85, Y, luz=.5); [tubo([(1.65 + math.cos(a) * 1.05, .8, 1.35 + math.sin(a) * 1.05), (1.65 + math.cos(a) * 1.4, .8, 1.35 + math.sin(a) * 1.4)], .09, Y) for a in [k * math.pi / 5 for k in range(10)]]; [tubo([(math.cos(math.pi * t / 12) * (2.5 - i * .2), 1.4, -1.2 + math.sin(math.pi * t / 12) * (2.7 - i * .2)) for t in range(13)], .11, c) for i, c in enumerate((R, O, Y, G, B))]
@d
def cubo(): cil(0, 0, -.2, .95, 2.2, B, .08, r2=1.35); cil(0, 0, .88, 1.25, .08, AG, .02, brillo=.08); aro(0, 0, .9, 1.35, .1, '#2A66C8'); tubo([(-1.35, 0, .85), (-1.0, -.4, -.2), (0, -1.3, -.55), (1.0, -.4, -.2), (1.35, 0, .85)], .07, '#C9D3E3'); bola(-.3, -.3, 1.25, .14, AG, (.8, .8, 1.4)); bola(.4, -.2, 1.6, .12, AG, (.8, .8, 1.4))
@d
def megafono(): cil(.5, 0, .3, .35, 2.2, W, .05, (0, 78, 0), r2=1.15); cil(1.55, 0, .52, 1.18, .22, R, .06, (0, 78, 0)); caja(-.75, 0, .05, .7, .8, .8, R, .15, (0, -12, 0)); tubo([(-.5, 0, -.2), (-.35, 0, -1.2)], .19, N); [tubo([(2.0 + i * .3, 0, 1.1 + i * .15), (2.2 + i * .35, 0, .6), (2.0 + i * .35, 0, .05 - i * .1)], .06, Y) for i in range(2)]
@d
def tribuna(): caja(0, 0, -.5, 2.6, 1.3, 2.6, '#C98B4E', .1); caja(0, -.68, -.4, 2.1, .1, 1.9, '#A8642F', .1); caja(0, -.1, .95, 3.0, 1.7, .25, M, .08, (14, 0, 0)); estrella(0, -.76, -.4, .5, Y); tubo([(.7, -.3, 1.0), (.75, -.4, 1.6), (.45, -.75, 1.95)], .06, N); bola(.42, -.8, 2.0, .2, '#5A6680')
def tejados(noche):
    """los tejados de la ciudad, vistos desde donde vive Nube"""
    s1, h, h2 = ('#262B70', '#4B3F9A', '#39308A') if noche else ('#BFE3F7', '#9FD0EE', '#B3DBF3')
    caja(0, 14, 3, 60, .4, 30, s1, .01, brillo=.95, luz=0 if noche else .4); bola(-9, 10, -6.5, 9, h2, (1.3, .4, .75)); bola(8, 10, -7.0, 10, h, (1.4, .4, .7)); caja(0, -2, -5.6, 50, 16, 1, '#5B53B0' if noche else '#E9EEF8', .1, brillo=.8); bola(0, -1.5, -5.0, 6.5, '#8C7FB8' if noche else W, (1.7, .6, .05))
    for x, z, k in ((-7.5, 5.2, 1.3), (7.2, 5.4, 1.5), (-2.2, 6.1, .9), (3.0, 6.2, .8)): [bola(x + dx * k, 10, z + dz * k, r * k, '#5E64B8' if noche else W, (1, .4, .8)) for dx, dz, r in ((-.95, 0, .6), (0, .25, .85), (.95, 0, .65))]
    for i, x in enumerate((-12.2, -9.6, -7.2, 7.2, 9.6, 12.2)):
        c = (R, B, O, V, G, K)[i]; z = (-3.0, -2.2, -3.6, -3.6, -2.2, -3.0)[i]; caja(x, 4, z, 2.2, 2, 4.4, '#C9C4F0' if noche else '#FFF9EF', .15); caja(x, 3.6, z + 2.35, 2.7, 2.6, .5, c, .15, (16, 0, 0)); [caja(x + q, 2.92, z + .6 - j * 1.4, .6, .1, .75, '#FFE38A' if noche else '#8FD3FF', .08, luz=1.0 if noche else 0) for q in (-.5, .5) for j in range(2)]
        if i % 2: caja(x + .6, 4, z + 3.1, .4, .5, .9, '#B5764A', .05)
def todos():
    for p in POSES: yield 'nub-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'nub-{p}-b'
    yield from (*D, 'fondo-tejados-peque', 'fondo-tejados-teen')
ALTO = {'flor_r': 4.4, 'flor_t': 4.0, 'raiz': 4.2, 'volante': 4.2, 'coche_n': 4.6, 'motor': 5.4, 'meta': 5.0, 'barca': 4.9, 'charco': 4.4, 'nub_ciudad': 6.6, 'eco_nube': 6.6, 'eco_sol': 5.4, 'nub_sol': 5.6, 'cubo': 4.0, 'megafono': 5.6, 'tribuna': 5.0}
CZ = {'flor_r': .1, 'flor_t': -.5, 'motor': 0, 'meta': -.2, 'barca': .5, 'nub_ciudad': .2, 'eco_nube': .2, 'nub_sol': .2, 'cubo': .3, 'tribuna': .1, 'megafono': .2}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('nub-'): p = m[4:]; nub(p, ab); render(f, 520, 480, 5.0, (.2, 0, -.25), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        elif m.startswith('fondo'): tejados(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, CZ.get(m, 0)), {'coche_n': 34, 'charco': 40, 'cubo': 18, 'barca': 18}.get(m, 10), 0 if m in ('flor_r', 'flor_t', 'raiz', 'volante', 'coche_n', 'motor', 'meta', 'eco_nube', 'eco_sol', 'nub_ciudad', 'nub_sol', 'charco') else -14, ms)
        print('hecho', n, flush=True)
