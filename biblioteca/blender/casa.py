"""Unidad «Mi casa y dónde está todo»: Tomate el gato, los muebles y el cuarto del desastre.
Uso: python casa.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import cara, miembros, POSES, R, G, B, Y, O, K, V, T, N, W, M, eco
GR, OS, PA = '#C9D3E3', '#C25A1C', '#F1DDB0'
def tomate(p, ab=False, papel=True):
    """El trozo de mapa va pegado en la cabeza desde la primera clase: todos lo ven menos él."""
    bola(0, .1, -1.0, 1.0, O, (1.05, .9, .9)); bola(0, -.62, -1.05, .62, '#FFD9B0', (.95, .55, .95)); miembros(p, O, '#FFF3E0', .85, -.65, W, -1.55, .5)
    tubo([(.7, .5, -1.4), (1.7, .7, -1.5), (2.05, .7, -.7), (1.75, .7, .0)], .2, O); bola(1.75, .7, .05, .24, OS)
    bola(0, 0, .62, 1.32, O, (1.12, .95, .92)); cara(p, ab, -1.17, .8, .48, .24, -.62, .24); bola(0, -1.28, .42, .13, K, (1.25, .8, .8))
    for s in (-1, 1):
        cil(s * .85, 0, 1.75, .5, .95, O, .08, (0, s * 20, 0), r2=.05); cil(s * .84, -.2, 1.7, .3, .62, '#FFB3C4', .04, (0, s * 20, 0), r2=.04)
        for z, q in ((.42, .14), (.24, -.08)): tubo([(s * .6, -1.2, z), (s * 1.65, -1.05, z + q)], .032, W)
        bola(s * .92, -.95, .32, .19, '#FF9FB0', (1, .4, .7))
    for x in (-.24, 0, .24): caja(x, -.86, 1.42, .1, .3, .42, OS, .04, (-42, 0, 0))
    if papel:
        caja(.18, -.18, 1.98, 1.25, 1.0, .1, PA, .04, (28, 0, -12)); caja(-.3, -.05, 2.1, .6, .7, .1, '#E7CF98', .04, (18, 24, 14))
        for g in (45, -45): caja(.4, -.42, 1.98, .42, .1, .08, R, .03, (28, 0, g - 12))
        tubo([(-.15, -.55, 1.85), (.1, -.5, 1.9)], .035, M)
D = {}
def d(f): D[f.__name__] = f; return f
MA = '#C98B4E'
@d
def ca_sofa():
    caja(0, .5, .35, 4.0, .8, 2.0, R, .35); caja(0, -.2, -.65, 3.4, 1.8, .8, '#E8525D', .25); [caja(s * 1.85, -.1, -.35, .75, 2.0, 1.5, R, .32) for s in (-1, 1)]; [caja(s * .78, -.35, -.18, 1.5, 1.6, .45, '#FF7A84', .2) for s in (-1, 1)]; [cil(s * 1.7, -.8, -1.3, .13, .4, M, .03) for s in (-1, 1)]; caja(-1.0, -.45, .35, .9, .4, .9, Y, .2, (0, 20, 0))
@d
def ca_silla(): caja(0, 0, -.3, 1.9, 1.7, .25, MA, .1); [cil(x, y, -1.25, .13, 1.8, M, .04) for x in (-.75, .75) for y in (-.6, .6)]; [cil(x, .75, .9, .13, 2.3, M, .04) for x in (-.75, .75)]; [caja(0, .75, z, 1.6, .16, .42, MA, .08) for z in (.75, 1.5)]
@d
def ca_mesa(): caja(0, 0, .5, 4.1, 2.0, .3, MA, .12); [cil(s * 1.7, y, -.65, .17, 2.1, M, .04) for s in (-1, 1) for y in (-.7, .7)]
def _arm(abre):
    caja(0, .2, 0, 3.0, 1.3, 3.7, T, .14); caja(0, .15, 2.0, 3.3, 1.5, .25, '#179C8F', .08); [bola(s * 1.2, -.2, -1.95, .2, M) for s in (-1, 1)]
    if not abre: [caja(s * .72, -.5, .02, 1.36, .15, 3.4, '#4CD0C0', .08) for s in (-1, 1)]; [bola(s * .2, -.66, 0, .13, Y) for s in (-1, 1)]
    else:
        caja(0, -.44, .02, 2.75, .1, 3.45, '#173F4A', .05); [caja(s * 2.05, -1.0, .02, 1.3, .15, 3.4, '#4CD0C0', .08, (0, 0, s * 38)) for s in (-1, 1)]; cil(0, -.55, 1.3, .06, 2.6, GR, .02, (0, 90, 0))
@d
def ca_armario(): _arm(0)
@d
def ca_armario_a(): _arm(1); [caja(x, -.62, .45, .62, .25, 1.35, c, .18) for x, c in ((-.85, R), (-.1, Y), (.65, B))]; [caja(x, -.62, -1.35, .7, .3, .3, c, .1) for x, c in ((-.6, V), (.5, O))]
@d
def eco_armario():
    _arm(1); bola(0, -.62, -.5, .95, '#2B2F63', (.9, .5, 1.15)); [bola(s * .32, -1.1, -.2, .2, W, (1, .4, 1.2)) for s in (-1, 1)]; [bola(s * .3, -1.2, -.24, .1, N, (1, .4, 1)) for s in (-1, 1)]; bola(0, -1.05, -.95, .62, '#4A5096', (1.3, .4, .3))
@d
def ca_lampara(): cil(0, 0, -1.75, .85, .2, N, .08); cil(0, 0, -.3, .1, 2.9, N, .03); cil(0, 0, 1.25, 1.25, 1.2, Y, .08, r2=.7, luz=.55); bola(0, 0, .6, .35, W, luz=1.5)
@d
def ca_banera():
    caja(0, 0, -.55, 4.1, 1.8, 1.5, W, .5); caja(0, 0, .2, 4.4, 2.0, .28, '#EAF1FA', .12); caja(0, -.05, .3, 3.7, 1.4, .16, '#8FD8FF', .06); [bola(x, y, z, r, W) for x, y, z, r in ((-1.2, -.3, .55, .42), (-.6, .1, .65, .5), (.05, -.3, .55, .4), (-.9, -.5, .45, .3), (.6, .1, .5, .3))]; tubo([(1.7, .4, .3), (1.7, .4, 1.5), (1.15, .3, 1.6), (1.1, .2, 1.3)], .13, GR); [bola(s * 1.5, -.6, -1.4, .24, Y) for s in (-1, 1)]
@d
def ca_estante():
    caja(0, .3, 0, 3.2, .9, 3.9, MA, .1); caja(0, -.1, 0, 2.8, .3, 3.5, '#8A5A2B', .04); [caja(0, -.2, z, 2.9, .8, .16, MA, .04) for z in (-.6, .6)]
    for z, k in ((1.1, 0), (-.1, 2), (-1.25, 4)): [caja(-1.05 + i * .36, -.3, z + (i % 3) * .03, .28, .5, .8 + (i % 3) * .1, (R, B, Y, G, V, O)[(i + k) % 6], .04) for i in range(4)]; bola(.85, -.35, z - .15, .3, (G, K, T)[k // 2])
@d
def ca_tele(): caja(0, 0, .3, 4.1, .35, 2.6, N, .16); caja(0, -.18, .3, 3.7, .1, 2.2, '#58B9FF', .06, luz=.35); caja(0, 0, -1.2, .4, .3, .6, N, .05); caja(0, 0, -1.5, 1.8, .9, .16, N, .06); bola(-.6, -.25, .15, .5, Y, (1, .2, 1)); bola(.7, -.25, -.2, .7, G, (1.6, .2, .6)); bola(1.2, -.25, .9, .3, W, (1.5, .2, .7))
@d
def ca_ventana():
    caja(0, .1, 0, 3.4, .3, 3.4, W, .12); caja(0, -.05, 0, 2.9, .15, 2.9, '#9BDCFF', .04, luz=.35); bola(.75, -.15, .75, .4, Y, (1, .2, 1), luz=.8); bola(-.6, -.15, -.1, .4, W, (1.5, .2, .8)); [caja(0, -.25, 0, *q, W, .04) for q in ((.18, .15, 2.9), (2.9, .15, .18))]; caja(0, -.4, -1.8, 3.8, .7, .2, W, .08); [caja(s * 1.6, -.4, .1, .75, .2, 3.3, K, .14, (0, s * -4, 0)) for s in (-1, 1)]
@d
def ca_alfombra(): [cil(0, 0, -.2 + i * .05, 2.2 - i * .55, .16, c, .06) for i, c in enumerate((V, W, K, Y))]; [bola(math.cos(a) * 2.25, math.sin(a) * 2.25, -.2, .12, Y) for a in [k * math.pi / 10 for k in range(20)]]
@d
def ca_horno():
    caja(0, 0, -.2, 2.9, 1.7, 3.2, W, .16); caja(0, -.88, -.6, 2.3, .1, 1.6, '#2A3350', .1); caja(0, -.95, -.6, 1.9, .06, 1.15, '#FF9A4D', .08, luz=.7); tubo([(-.9, -1.05, .35), (.9, -1.05, .35)], .08, GR); [cil(-.95 + i * .63, -.92, .95, .19, .18, R if i % 2 else N, .05, (90, 0, 0)) for i in range(4)]; caja(0, 0, 1.45, 3.0, 1.8, .14, N, .05); cil(-.6, -.2, 1.85, .6, .6, B, .1); cil(-.6, -.2, 2.18, .64, .1, '#2459C4', .04); bola(-.6, -.2, 2.3, .13, N)
@d
def ca_planta(): cil(0, 0, -1.25, .62, 1.2, '#D2693C', .08, r2=.85); cil(0, 0, -.62, .92, .25, '#E07B4C', .08); [bola(math.sin(a) * .85, -.1 * (i % 2), .15 + math.cos(a) * .75, .62, G if i % 2 else '#2FA968', (.42, .3, 1.15), (0, math.degrees(a), 0)) for i, a in enumerate((-1.3, -.8, -.3, .25, .75, 1.25))]
@d
def ca_caja():
    c = '#D9A45F'; caja(0, .85, -.4, 3.2, .16, 2.3, '#B98545', .04); [caja(s * 1.55, 0, -.4, .16, 1.8, 2.3, '#C8944F', .04) for s in (-1, 1)]; caja(0, 0, -1.5, 3.2, 1.8, .16, '#9B6C34', .04); caja(0, -.85, -.4, 3.2, .16, 2.3, c, .04)
    caja(0, 1.2, .95, 3.1, .12, .9, '#C8944F', .04, (-50, 0, 0)); [caja(s * 1.95, 0, .95, .95, 1.7, .12, '#E4B373', .04, (0, s * -28, 0)) for s in (-1, 1)]; caja(0, -.95, -.35, .55, .05, 2.2, '#F2D9A8', .02); caja(-.95, -.96, -1.0, .5, .05, .5, R, .05, (0, 45, 0))
@d
def ca_caja_d(): caja(0, -.85, -.4, 3.2, .16, 2.3, '#D9A45F', .04); caja(0, -.95, -.35, .55, .05, 2.2, '#F2D9A8', .02); caja(-.95, -.96, -1.0, .5, .05, .5, R, .05, (0, 45, 0))
@d
def ca_pin(): cil(0, 0, 1.2, .95, .4, R, .14); cil(0, 0, .55, .5, 1.2, R, .08, r2=.7); cil(0, 0, -.1, .95, .25, '#A8222E', .08); cil(0, 0, -1.25, .09, 2.1, GR, .01, r2=.02); bola(-.4, -.75, 1.3, .16, W, (1.4, .3, .6))
@d
def ca_llave(): aro(0, 0, 1.15, .72, .22, Y, (90, 0, 0)); cil(0, 0, -.65, .19, 2.4, Y, .05); caja(.42, 0, -1.6, .7, .28, .28, Y, .06); caja(.36, 0, -1.05, .55, .28, .26, Y, .06)
@d
def ca_cojin(): caja(0, 0, 0, 3.0, 1.0, 2.6, K, .48, (0, 12, 0)); estrella(0, -.6, 0, .75, W, .12); [bola(x, 0, z, .2, Y) for x, z in ((-1.7, -.95), (-1.2, 1.6), (1.7, .95), (1.2, -1.6))]
@d
def ca_zapato(): bola(.75, 0, -.55, .85, B, (1.35, .8, .65)); caja(-.6, 0, -.1, 1.5, 1.2, 1.5, B, .35); caja(.15, 0, -1.05, 3.4, 1.35, .32, W, .14); [caja(.25 + i * .33, -.1, .12 - i * .16, .1, .8, .12, W, .04, (0, 25, 0)) for i in range(3)]; cil(-.65, 0, .68, .55, .1, '#1D4FA8', .03); bola(-.6, -.62, -.25, .28, Y, (1, .3, 1))
@d
def ca_escoba(): tubo([(-1.3, 0, 1.9), (.5, 0, -.6)], .13, MA); caja(.68, 0, -.85, .9, .5, .4, R, .1, (0, 36, 0)); [tubo([(.75 + i * .16, 0, -.95 + i * .11), (1.05 + i * .28, 0, -1.95 + i * .2)], .12, Y) for i in range(-3, 4)]
@d
def ca_basura(): cil(0, 0, -.45, 1.0, 2.5, GR, .1, r2=1.25); cil(0, 0, 1.0, 1.35, .3, '#9FB2CF', .1); aro(0, 0, 1.25, .35, .1, N, (90, 0, 0)); [caja(x, -1.05, -.4, .12, .16, 1.7, '#9FB2CF', .04) for x in (-.55, 0, .55)]; bola(1.6, -.4, -1.45, .32, W); bola(-1.6, -.4, -1.5, .27, Y)
@d
def ca_mando(): caja(0, 0, 0, 1.35, .45, 3.6, N, .22, (0, 18, 0)); [bola((i % 3 - 1) * .33 + (.35 - (i // 3) * .45) * .32, -.26, .35 - (i // 3) * .45 - (i % 3 - 1) * .1, .13, (W, Y, G, B)[i // 3 % 4], (1, .5, 1)) for i in range(9)]; bola(.42, -.27, 1.35, .22, R, (1, .5, 1), luz=.4)
@d
def ca_lio():
    random.seed(4); [caja(random.uniform(-1.5, 1.5), random.uniform(-.4, .6), -1.5 + i * .19, random.uniform(.7, 1.4), .8, random.uniform(.4, .7), c, .16, (random.uniform(-15, 15), random.uniform(-35, 35), 0)) for i, c in enumerate((R, B, Y, V, G, K, O, T, W, B, R, Y))]
    aro(.3, -.3, 1.2, .45, .13, Y, (70, 20, 0)); bola(-1.4, -.7, -1.35, .5, O); [aro(-1.4, -.7, -1.35, .5, .03, N, q) for q in ((90, 0, 0), (0, 0, 0))]; tubo([(.9, -.7, -.9), (1.5, -.8, -.4), (1.2, -.8, .2)], .22, K); caja(1.6, -.7, -1.5, .9, .5, .35, B, .15)
@d
def ca_rabo(): tubo([(0, 0, -1.6), (-.1, 0, -.4), (.7, 0, .5), (.3, 0, 1.6)], .3, O); bola(.3, 0, 1.65, .36, OS); [aro(x, 0, z, .3, .09, OS, r) for x, z, r in ((-.03, -.9, (0, 0, 0)), (.05, -.25, (0, 20, 0)))]
def _mapa6(n):
    for i in range(6):
        x, z = (i % 3 - 1) * 1.45, .75 - (i // 3) * 1.5; ok = i < n; caja(x, 0, z, 1.36, .16, 1.4, PA if ok else '#D5DDEA', .1, (0, (-1) ** i * 2.5, 0))
        if ok: [((lambda: (bola(x, -.12, z + .1, .45, G, (1.2, .15, .7)), caja(x + .1, -.24, z + .2, .3, .08, .28, O, .04))) if i % 2 == 0 else (lambda: [tubo([(x - .45 + k * .3, -.14, z - .2 + k * .12), (x - .28 + k * .3, -.14, z - .12 + k * .12)], .05, M) for k in range(3)]))()]
        else: texto('?', x, -.14, z, .8, '#8FA0BC', .02)
@d
def mapa1(): _mapa6(1)
@d
def mapa2(): _mapa6(2)
@d
def mapa3(): _mapa6(3)
@d
def mapa4(): _mapa6(4)
@d
def mapa5(): _mapa6(5)
@d
def mapa6(): _mapa6(6); [caja(1.45, -.2, -.75, .6, .1, .14, R, .04, (0, g, 0)) for g in (45, -45)]
def todos():
    for p in POSES: yield 'tom-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'tom-{p}-b'
    yield from ('tomate_sin', *D)
ALTO = {'ca_escoba': 5.4, 'ca_sofa': 5.2, 'ca_mesa': 4.8, 'ca_armario': 5.0, 'ca_armario_a': 6.0, 'eco_armario': 6.0, 'ca_lampara': 4.9, 'ca_banera': 5.2, 'ca_estante': 4.9, 'ca_tele': 4.9, 'ca_ventana': 4.9, 'ca_alfombra': 5.2, 'ca_horno': 5.0, 'ca_caja': 5.4, 'ca_caja_d': 5.4, 'ca_basura': 4.8, 'ca_lio': 5.0, 'ca_silla': 5.0}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('tom-') or m == 'tomate_sin': p = m[4:] if '-' in m else 'feliz'; tomate(p, ab, '-' in m); render(f, 460, 520, 5.8, (.15, 0, .12), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, .15), {'ca_alfombra': 34, 'ca_mesa': 18, 'ca_caja': 16, 'ca_caja_d': 16, 'ca_silla': 16, 'ca_banera': 18}.get(m, 9), 0 if m.startswith(('mapa', 'ca_tele', 'ca_ventana', 'ca_arm', 'eco_arm', 'ca_caja', 'ca_llave', 'ca_pin', 'ca_estante')) else -14, ms)
        print('hecho', n, flush=True)
