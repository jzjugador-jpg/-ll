"""Unidad «Hago frases y preguntas»: el tren Tuki, sus vagones, los enganches, la caña de pescar y el pasajero que no hace ruido.
Uso: python frases.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco
from antes import pon
PL, PA, GR = '#C9D3E3', '#FFF6E0', '#7E8BA6'
def tuk(p, ab=False):
    """de frente: la caldera es la cara. Habla sin parar y no pregunta nunca"""
    q = FELIZ.get(p, p); caja(0, 1.2, .35, 2.9, 1.2, 2.9, B, .3); caja(0, 1.2, 1.9, 3.3, 1.5, .32, R, .12); [caja(s * .85, .58, 1.15, .75, .1, .75, '#BFEAFF', .12) for s in (-1, 1)]
    cil(0, .1, -.05, 1.35, 1.7, B, .16, (90, 0, 0)); cil(0, -.78, -.05, 1.22, .2, Y, .08, (90, 0, 0)); cil(0, -.1, 1.55, .32, .9, R, .08, r2=.5); cil(0, -.1, 2.02, .56, .2, Y, .07)
    caja(0, -.3, -1.55, 3.0, 1.6, .5, R, .18); [bola(s * 1.12, -1.12, -1.5, .24, Y, (1, .5, 1), luz=.8) for s in (-1, 1)]; [caja(x, -1.15, -2.0, .22, .3, .7, W if i % 2 else R, .06, (18, 0, x * -8)) for i, x in enumerate((-.9, -.45, 0, .45, .9))]
    for s in (-1, 1): cil(s * 1.55, .3, -1.6, .62, .35, N, .08, (0, 90, 0)); cil(s * 1.74, .3, -1.6, .3, .1, Y, .04, (0, 90, 0)); bola(s * .82, -.9, -.3, .19, K, (1, .4, .75))
    ojos(0, -.92, .28, .46, .25, {'achis': 'mal'}.get(q, q)); boca(0, -.94, -.42, .34, {'mareo': 'mal'}.get(p, q), abierta=ab)
    if p == 'gafas': [caja(s * .46, -1.05, .3, .78, .12, .5, N, .05, brillo=.08) for s in (-1, 1)]; caja(0, -1.05, .36, .3, .1, .1, N, .03)
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * 1.08, m[1] - .55, m[2] * .85 - .1); tubo([(s * 1.25, 0, -.2), (s * 1.7, -.4, (h[2] - .2) / 2 - .2), h], .16, GR); bola(*h, .29, W)
    H = {'feliz': 3, 'baile1': 3, 'baile2': 3, 'achis': 4, 'sorpresa': 2, 'hola': 2, 'senala': 2, 'gafas': 1, 'piensa': 1}.get(p, 0); [bola((.1 + i * .38) * (-1 if p == 'baile2' else 1), -.1, 2.35 + i * .17, .2 + i * .07, W if p not in ('mal',) else GR) for i in range(H)]
D = {}
def d(f): D[f.__name__] = f; return f
# ── los vagones, de lado: cada trabajo de la frase tiene el suyo
def _ruedas(xs, z=-1.05): [(cil(x, -.75, z, .42, .25, N, .06, (90, 0, 0)), cil(x, -.9, z, .18, .1, Y, .03, (90, 0, 0))) for x in xs]
def _vg(c): caja(0, 0, -.35, 3.6, 1.5, 1.1, c, .18); caja(0, 0, .22, 3.75, 1.6, .18, W, .06); caja(0, 0, .3, 3.3, 1.2, .1, N, .03); _ruedas((-1.1, 1.1)); [cil(s * 1.95, 0, -.75, .12, .5, GR, .04, (0, 90, 0)) for s in (-1, 1)]
@d
def vg_rojo(): _vg(R)
@d
def vg_amarillo(): _vg('#F2B21E')
@d
def vg_verde(): _vg(G)
@d
def vg_azul(): _vg(B)
@d
def loco():
    caja(.2, 0, -.55, 3.4, 1.4, .7, B, .16); caja(1.2, 0, .55, 1.4, 1.5, 1.7, B, .18); caja(1.2, 0, 1.5, 1.75, 1.75, .25, R, .1); caja(1.2, -.76, .75, .8, .1, .7, '#BFEAFF', .1); cil(-.5, 0, .2, .75, 1.9, Y, .1, (0, 90, 0)); cil(-1.0, 0, 1.2, .22, .8, R, .06, r2=.36); caja(-1.75, 0, -.75, .5, 1.2, .5, R, .1, (0, -24, 0)); _ruedas((-1.0, .15, 1.3)); ojos(-.75, -.78, .35, .26, .15, 'ok'); boca(-.75, -.8, -.02, .2, 'feliz'); [bola(-1.0 + i * .4, 0, 1.85 + i * .22, .2 + i * .07, W) for i in range(3)]
@d
def eslabon(): aro(-.62, 0, 0, .72, .22, GR, (90, 0, 0), brillo=.15); aro(.62, .05, 0, .72, .22, PL, (90, 24, 0), brillo=.15)
@d
def garfio(): cil(0, 0, 1.3, .3, .5, R, .08); tubo([(0, 0, 1.1), (0, 0, .2), (0, 0, -.5), (.35, 0, -1.2), (1.1, 0, -1.0), (1.15, 0, -.3)], .22, PL, brillo=.15)
# ── quién conduce y qué motor lleva
@d
def cochazo():
    caja(0, 0, -.45, 4.2, 1.7, .95, R, .32); caja(-.25, 0, .02, 1.9, 1.35, .3, '#5A1A22', .1); caja(.85, 0, .4, .12, 1.4, .8, '#BFEAFF', .05, (0, -22, 0), vidrio=True); caja(-1.0, 0, .3, .3, 1.2, .8, '#7A1F3D', .12); [(cil(x, -.85, -.95, .5, .3, N, .08, (90, 0, 0)), cil(x, -1.02, -.95, .22, .1, PL, .04, (90, 0, 0))) for x in (-1.25, 1.3)]; bola(2.05, -.55, -.35, .2, Y, (.5, 1, 1), luz=.8); caja(1.5, -.0, .04, 1.0, 1.3, .12, '#B92B36', .05)
@d
def motorcillo(): caja(0, 0, -.2, 2.2, 1.6, 1.5, GR, .2); [cil(-.65 + i * .65, 0, .8, .24, .6, PL, .06, brillo=.15) for i in range(3)]; cil(1.25, 0, -.2, .6, .25, Y, .06, (0, 90, 0)); cil(-1.25, 0, -.2, .4, .3, R, .06, (0, 90, 0)); ojos(0, -.88, .05, .38, .2, 'ok'); boca(0, -.9, -.45, .26, 'feliz')
# ── la caña: cada pregunta pesca una cosa distinta
@d
def cana(): tubo([(-1.9, 0, -1.7), (-.6, 0, 0), (.6, 0, 1.3), (1.6, 0, 1.75)], .12, M); cil(-1.55, -.05, -1.25, .22, 1.2, R, .06, (0, 38, 0)); cil(-1.0, -.3, -.75, .38, .3, GR, .06, (90, 0, 0)); tubo([(1.6, 0, 1.75), (1.65, 0, .6), (1.6, 0, -.5)], .03, W); tubo([(1.6, 0, -.5), (1.6, 0, -.95), (1.35, 0, -1.15), (1.15, 0, -.9)], .07, PL)
@d
def corcho(): bola(0, 0, .2, .9, R); bola(0, 0, -.05, .915, W, (1, 1, .72)); cil(0, 0, 1.2, .1, .6, N, .03)
# ── el pasajero que no hace ruido
def _ultimo(quien=False):
    caja(0, 0, .1, 4.2, 1.6, 2.5, '#8A6BD8', .28); caja(0, 0, 1.45, 4.5, 1.8, .28, '#5B3FB0', .12); caja(0, -.82, .4, 1.9, .1, 1.2, '#FFE9A8' if quien else '#2A2F55', .16, luz=.6 if quien else 0); [caja(s * 1.6, -.82, .4, .7, .1, 1.0, '#BFEAFF', .1) for s in (-1, 1)]; caja(0, -.86, -.8, 3.4, .06, .22, Y, .04); _ruedas((-1.3, 1.3), -1.35)
@d
def vg_ultimo(): _ultimo()
@d
def eco_tren(): _ultimo(True); pon(lambda: eco('triste'), dy=-1.2, dz=.46, k=.29)
@d
def toctoc():
    caja(.6, .3, 0, 2.6, .3, 3.8, '#8A6BD8', .14); bola(1.5, .02, -.1, .16, Y); tubo([(-2.0, -.5, -.6), (-1.2, -.5, .1), (-.5, -.4, .4)], .24, '#6E72B8'); bola(-.35, -.35, .45, .42, '#6E72B8'); [tubo([(-.35 + math.cos(a) * .75, -.3, .45 + math.sin(a) * .75), (-.35 + math.cos(a) * 1.15, -.3, .45 + math.sin(a) * 1.15)], .08, Y, luz=.5) for a in (.5, 1.1, 1.8, 2.5)]
@d
def lupa(): aro(-.3, 0, .5, 1.05, .2, N, (90, 0, 0)); cil(-.3, 0, .5, .95, .08, '#BFE9FF', .02, (90, 0, 0), vidrio=True); tubo([(.5, 0, -.35), (1.5, 0, -1.45)], .24, R)
@d
def sin_billete(): caja(0, 0, 0, 3.8, .16, 2.0, '#FFF1CE', .1, (0, -6, 0)); caja(-1.35, -.09, .12, .75, .05, 1.8, V, .06, (0, -6, 0)); texto('¿?', .45, -.12, 0, 1.1, V, .02, (90, 6, 0)); [bola(-.9, -.1, z - .08, .06, N) for z in (-.7, -.35, 0, .35, .7)]
@d
def tuk_todos():
    pon(lambda: tuk('feliz', True), k=.62, dx=-2.2, dz=-.1); [(caja(-.3 + i * 1.35, .4, -.75, 1.2, 1.1, .7, c, .14), cil(-.3 + i * 1.35 - .32, -.2, -1.25, .22, .18, N, .04, (90, 0, 0)), cil(-.3 + i * 1.35 + .32, -.2, -1.25, .22, .18, N, .04, (90, 0, 0))) for i, c in enumerate((R, '#F2B21E', G))]; [(bola(x, .3, -.05, .42, c), ojos(x, -.1, .02, .14, .08, 'feliz'), boca(x, -.12, -.15, .08, 'feliz')) for x, c in ((-.3, O), (1.05, T), (2.4, K))]
@d
def q_que(): caja(0, 0, 0, 2.4, 2.0, 2.2, O, .22); caja(0, 0, 1.15, 2.7, 2.3, .35, '#E8702A', .12); texto('?', 0, -1.06, -.1, 1.9, W, .05)
@d
def q_quien(): bola(0, 0, .75, .85, '#8FA8FF'); caja(0, 0, -.95, 2.4, 1.2, 1.5, '#8FA8FF', .55); texto('?', 0, -.95, .75, 1.3, W, .05)
@d
def q_donde(): tubo([(0, 0, -1.7), (0, 0, -.6), (0, 0, .4)], .35, G); bola(0, 0, .6, 1.2, G); cil(0, 0, -1.55, .5, .6, G, .05, r2=.6) if False else None; bola(0, .2, -1.85, 1.3, '#BDE8C4', (1, .7, .12)); texto('?', 0, -1.22, .6, 1.5, W, .05)
@d
def q_cuando(): cil(0, 0, 0, 1.6, .5, V, .14, (90, 0, 0)); cil(0, -.24, 0, 1.3, .1, W, .03, (90, 0, 0)); [bola(1.05 * math.sin(k * math.pi / 2), -.32, 1.05 * math.cos(k * math.pi / 2), .1, V) for k in range(4)]; texto('?', 0, -.34, 0, 1.5, V, .05)
def estacion(noche):
    s, h, p, t = ('#2A2F78', '#3D3570', '#5D559A', '#4A4486') if noche else ('#A9DDF7', '#8ED65B', '#F3D9A4', '#D98A4E')
    caja(0, 16, 3, 60, .4, 30, s, .01, brillo=.95, luz=0 if noche else .45); [bola(x, 11, -4.2, r, h, (1.5, .4, .7)) for x, r in ((-10, 4.0), (-2, 3.2), (6, 4.2), (13, 3.4))]
    caja(0, 4, -5.4, 60, 6, 1.0, '#8A7F96' if noche else '#C9B79A', .05); [caja(-14 + i * 1.3, 2.6, -4.85, .55, 2.6, .16, M, .04) for i in range(23)]; [caja(0, y, -4.68, 60, .16, .18, PL, .04, brillo=.2) for y in (1.9, 3.3)]
    caja(0, -2.2, -6.2, 60, 6, 2.0, p, .1, brillo=.85); caja(0, .7, -5.25, 60, .5, .16, Y, .04)
    caja(-10.2, 6.5, -.6, 6.4, 3, 6.6, '#5B4A8A' if noche else '#FFE7B8', .12); caja(-10.2, 6.3, 3.0, 7.4, 4.2, .5, R, .14); [caja(x, 4.95, .6, 1.3, .1, 1.7, '#FFD97A' if noche else '#BFEAFF', .12, luz=1.4 if noche else 0) for x in (-12, -9.6)]; cil(-10.2, 5.5, 4.1, 1.0, .3, W, .06, (90, 0, 0)); aro(-10.2, 5.4, 4.1, 1.0, .15, N, (90, 0, 0)); tubo([(-10.2, 5.2, 4.1), (-10.2, 5.2, 4.75)], .08, N); tubo([(-10.2, 5.2, 4.1), (-9.7, 5.2, 3.95)], .08, N)
    for x in (9.0,): cil(x, 2, -2.0, .16, 6.0, N, .04); caja(x, 1.9, 1.4, 1.1, .5, 2.5, N, .2); [bola(x, 1.6, 1.4 + dz, .34, c, (1, .5, 1), luz=l) for dz, c, l in ((.72, R, .2), (0, Y, .2), (-.72, G, 2))]
    caja(11.6, 1, -4.4, 2.8, 1.0, .25, M, .08); [caja(x, 1, -4.9, .22, .9, .8, N, .05) for x in (10.6, 12.6)]; bola(9.6, 14, 5.0, .9, '#FFF3B8' if noche else Y, (1, .3, 1), luz=1.2); random.seed(5)
    if noche: [bola(random.uniform(-7, 13), 14, random.uniform(2.5, 7), random.uniform(.04, .1), W, luz=3) for _ in range(36)]
    else: [bola(x + dx, 12, z + dz, r, W, (1, .4, .8)) for x, z in ((-2.5, 5.4), (4.5, 4.7)) for dx, dz, r in ((-.9, 0, .55), (0, .25, .8), (.9, 0, .6))]
def todos():
    for p in POSES: yield 'tuk-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'tuk-{p}-b'
    yield from (*D, 'fondo-estacion-peque', 'fondo-estacion-teen')
ALTO = {'loco': 4.6, 'cana': 4.6, 'toctoc': 4.6, 'eslabon': 3.4, 'garfio': 4.0, 'corcho': 3.0, 'motorcillo': 3.4, 'vg_ultimo': 4.9, 'eco_tren': 4.9, 'cochazo': 4.8, 'tuk_todos': 7.2, 'q_que': 3.8, 'q_quien': 4.2, 'q_donde': 4.4, 'q_cuando': 3.7}
CZ = {'loco': .3, 'cochazo': -.2, 'garfio': .0, 'corcho': .2, 'tuk_todos': -.1, 'q_donde': -.1, 'q_quien': -.1, 'q_que': .1}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('tuk-'): p = m[4:]; tuk(p, ab); render(f, 460, 520, 5.9, (.05, 0, .1), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): estacion(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        elif m in ('vg_rojo', 'vg_amarillo', 'vg_verde', 'vg_azul'): D[m](); render(f, 480, 280, 2.55, (0, 0, -.5), 6, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, CZ.get(m, 0)), 8, 0 if m in ('loco', 'eslabon', 'garfio', 'cana', 'cochazo', 'vg_ultimo', 'eco_tren', 'toctoc', 'tuk_todos', 'lupa', 'q_donde', 'q_quien', 'q_cuando', 'sin_billete') else -14, ms)
        print('hecho', n, flush=True)
