"""Unidad «Órdenes y recetas»: el Gato Croqueta, chef; la botella con tapón, la barra de pan, el dominó y la receta del pegamento de islas.
Uso: python ordenes.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella, robot
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, cara, miembros, eco, isl, CI
from antes import pon
CR, C2, C3 = '#C98238', '#E0A65A', '#B06F2A'
PL, BE = '#C9D3E3', '#FFF4DC'
def cro(p, ab=False):
    """de pie, con gorro y delantal: un cocinero que huele demasiado bien"""
    random.seed(4); bola(0, 0, -.1, 1.3, CR, (1.05, .92, 1.08)); miembros(p, CR, C2, 1.15, -.15, C2, -1.3, .55)
    for i in range(70):
        u, v = random.uniform(0, 6.28), random.uniform(-1.4, 1.4); x, y, z = 1.36 * math.cos(v) * math.cos(u), 1.19 * math.cos(v) * math.sin(u), 1.4 * math.sin(v) - .1
        if y > -.6 or abs(x) > .9: bola(x, y, z, random.uniform(.05, .11), random.choice((C2, C3, '#EDBE78')))
    for s in (-1, 1): cil(s * .88, -.05, 1.12, .36, .7, CR, rot=(0, s * 20, 0), r2=.05); cil(s * .88, -.17, 1.1, .2, .45, K, rot=(0, s * 20, 0), r2=.03)
    cara(p, ab, -1.17, .42, .42, .23, -.6, .24); bola(0, -1.27, .1, .1, K)
    for s in (-1, 1):
        for z in (.06, -.14): tubo([(s * .55, -1.12, z), (s * 1.55, -1.12, z + (.13 if z > 0 else -.12))], .03, W)
    bola(0, -.55, -.85, .85, W, (1.0, .82, .72)); caja(0, -1.26, -.85, .62, .1, .36, R, .08, (8, 0, 0)); tubo([(-1.2, -.35, -.4), (0, -1.22, -.42), (1.2, -.35, -.4)], .06, W)
    cil(0, .05, 1.42, .62, .5, W, .1); [bola(x, y, 1.95, .46, W) for x, y in ((-.42, 0), (.42, 0), (0, -.25), (0, .3))]; bola(0, 0, 2.15, .45, W)
    tubo([(.9, .5, -1.0), (1.7, .6, -1.1), (1.95, .6, -.5), (1.7, .6, 0)], .14, CR)
D = {}
def d(f): D[f.__name__] = f; return f
# ── la botella: la S es el tapón. Se quita y la orden sale disparada
@d
def botella():
    cil(0, 0, -.7, .95, 2.4, G, .3, brillo=.12); bola(0, 0, .5, .94, G, (1, 1, .8), brillo=.12); cil(0, 0, 1.45, .34, 1.1, G, .06, brillo=.12); aro(0, 0, 1.75, .36, .07, '#1F7A4D', (0, 0, 0)); cil(0, 0, -.65, .98, 1.25, W, .06); cil(0, 0, -.65, .99, .95, Y, .04)
    [bola(x, -.93, z, r, '#C8FFE0', (1, .3, 1), luz=.3) for x, z, r in ((-.4, .55, .1), (.3, .75, .13), (.1, .35, .07))]
@d
def tapon():
    cil(0, 0, 0, 1.1, 1.0, R, .16); [caja(math.cos(a) * 1.08, math.sin(a) * 1.08, -.05, .16, .16, .8, '#B52A36', .05, (0, 0, math.degrees(a))) for a in [k * math.pi / 9 for k in range(18)]]; cil(0, 0, .52, .85, .1, '#FF7A6B', .04); texto('S', 0, -1.2, 0, 1.0, W, .06)
@d
def espuma(): [bola(x, y, z, r, W, brillo=.7) for x, y, z, r in ((0, 0, 0, .9), (-.8, 0, -.3, .65), (.8, 0, -.25, .7), (-.45, -.3, .65, .6), (.5, -.2, .7, .55), (0, -.2, 1.35, .45), (-1.35, 0, -.6, .4), (1.4, 0, -.6, .42), (.1, 0, 1.95, .25))]
# ── la barra de pan: los verbos con prisa pierden medio bocadillo
@d
def barra():
    tubo([(-3.0, 0, 0), (-1, 0, .05), (1, 0, .05), (3.0, 0, 0)], .85, '#D9964A'); [caja(-2.4 + i * 1.2, -.42, .62, .16, .8, .3, '#FFE1A8', .1, (30, 32, 0)) for i in range(5)]
@d
def migas(): random.seed(2); [bola(random.uniform(-1.6, 1.6), 0, random.uniform(-1.2, 1.2), random.uniform(.1, .3), random.choice(('#D9964A', '#FFE1A8', '#C98238'))) for _ in range(18)]
# ── el dominó
@d
def ficha():
    caja(0, 0, 0, 2.0, .6, 3.9, W, .28); caja(0, -.3, 0, 1.6, .06, .1, N, .02); [bola(x, -.31, z, .2, c, (1, .3, 1)) for x, z, c in ((-.5, 1.4, R), (.5, 1.4, R), (0, .95, R), (-.5, .5, R), (.5, .5, R), (-.45, -1.4, B), (.45, -.55, B), (0, -.95, B))]
# ── cacharros: un verbo cada uno
@d
def u_corta():
    caja(0, .1, -.9, 3.4, 1.9, .3, '#C98B4E', .1); [cil(-.9 + i * .38, -.1, -.45, .5, .16, O, .04, (0, 90, 0)) for i in range(4)]; cil(-1.45, -.1, -.4, .2, .5, G, .05, (0, 90, 0), r2=.35); caja(.85, -.1, .55, .16, .75, 1.5, PL, .05, (0, 14, 0), brillo=.12); caja(1.13, -.1, 1.7, .26, .34, 1.0, N, .1, (0, 14, 0))
@d
def u_echa():
    pon(lambda: (cil(0, 0, 0, .8, 1.7, '#8FD3FF', .15, brillo=.1), cil(0, 0, .95, .62, .35, W, .08), caja(0, -.8, 0, .9, .1, .8, W, .05)), dx=.6, dz=1.1, k=1); [bola(x, -.2, z, r, W, brillo=.7) for x, z, r in ((-.7, .5, .25), (-.85, .05, .22), (-.7, -.4, .26), (-.85, -.85, .2), (-1.0, -1.35, .55), (-.5, -1.45, .5), (-1.5, -1.5, .4))]
@d
def u_mezcla():
    bola(0, 0, -.7, 1.55, T, (1, 1, .85)); cil(0, 0, -.05, 1.62, .9, T, .1); cil(0, 0, .42, 1.42, .1, BE, .03); tubo([(-.2, -.1, .3), (.5, -.1, 1.4), (1.1, -.1, 2.3)], .16, '#C98B4E'); [aro(.0, 0, .5, r, .05, W) for r in (.5, .85)]
@d
def u_frie():
    cil(-.4, 0, -.4, 1.4, .5, N, .12, r2=1.6); cil(-.4, 0, -.14, 1.4, .08, '#5A6680', .03); caja(1.95, 0, -.2, 1.7, .36, .3, R, .12); bola(-.6, -.2, -.05, .85, W, (1.1, .9, .18)); bola(-.55, -.25, .1, .36, '#FFB400', (1, 1, .7)); [tubo([(x, -.1, .7), (x + .15, -.1, 1.05), (x, -.1, 1.4)], .08, W) for x in (-1.1, -.4, .3)]
@d
def u_abre():
    cil(0, 0, -.45, 1.15, 1.9, PL, .1, brillo=.15); cil(0, 0, -.45, 1.17, 1.2, R, .04); cil(0, 0, .5, 1.02, .08, '#B52A36', .02); texto('YAM', 0, -1.2, -.45, .62, W, .02); cil(.5, .55, 1.1, 1.08, .1, PL, .03, (-62, 0, 24), brillo=.15)
@d
def u_lava():
    tubo([(-1.1, 0, -1.3), (-1.1, 0, .9), (-.3, 0, 1.55), (.5, 0, 1.2), (.55, 0, .5)], .26, PL); [cil(-1.1, 0, .2, .5, .16, R, .04, (90, 0, 0))]; [bola(.55, 0, z, .17, '#5DB8F5', (.8, .8, 1.5)) for z in (.1, -.35, -.8)]; bola(.55, 0, -1.45, 1.1, '#5DB8F5', (1.2, .8, .3), brillo=.1); bola(.55, -.2, -1.2, .4, G)
# ── la receta y sus ingredientes
@d
def olla_v():
    cil(0, 0, -.5, 1.65, 1.9, R, .2); cil(0, 0, .46, 1.75, .2, '#FF7A6B', .08); cil(0, 0, .53, 1.5, .1, '#7A1F2B', .02); [aro(s * 1.85, 0, .05, .32, .12, N, (90, 0, 0)) for s in (-1, 1)]
@d
def receta():
    caja(0, 0, 0, 2.8, .14, 3.8, '#FFF1CE', .1, (0, 4, 0)); caja(.1, -.09, 1.35, 1.9, .05, .36, R, .08, (0, 4, 0)); [caja(-.05 + (i % 2) * -.12, -.09, .75 - i * .42, 1.9 - (i % 2) * .3, .05, .12, N, .04, (0, 4, 0)) for i in range(4)]; bola(.35, -.1, -1.15, .62, '#D9964A', (1.35, .1, .75)); bola(.95, -.1, -.75, .2, '#D9964A', (1, .1, 1)); texto('P', -.85, -.12, -1.15, .95, R, .03, (90, -4, 0))
@d
def pegamento():
    cil(0, 0, -.45, 1.3, 2.0, W, .2); cil(0, 0, -.45, 1.32, 1.2, V, .05); [bola(x, -1.25, -.45, .3, c, (1.2, .25, .7)) for x, c in ((-.45, Y), (.45, K))]; bola(0, -1.3, -.45, .14, W); cil(0, 0, .6, 1.2, .2, BE, .06); [bola(x, -.9, z, r, BE) for x, z, r in ((-.5, .45, .35), (-.55, 0, .24), (.4, .4, .4), (.75, .1, .2))]; caja(.4, .1, 1.45, .3, .2, 1.7, '#C98B4E', .08, (0, 16, 0))
@d
def bechamel():
    cil(0, 0, -.4, 1.2, 2.0, '#EAF4FF', .2, brillo=.1); cil(0, 0, -.55, 1.12, 1.6, BE, .15); cil(0, 0, .7, 1.05, .35, B, .08); caja(0, -1.22, -.45, 1.5, .1, .85, W, .08); bola(0, -1.32, -.45, .3, C2, (1.35, .3, .95)); [cil(s * .26, -1.32, -.16, .1, .2, C2, .02, (0, s * 20, 0), r2=.02) for s in (-1, 1)]
@d
def harina(): caja(0, 0, -.3, 2.2, 1.2, 2.6, '#F3E3C2', .3); caja(0, 0, 1.1, 2.0, .9, .4, '#E0C99A', .12); caja(0, -.62, -.3, 1.5, .08, 1.2, W, .06); [tubo([(0, -.7, -.75), (0, -.7, .1)], .05, '#D9964A')]; [bola(s * .18, -.7, -.3 + i * .22, .14, Y, (.7, .5, 1.2), (0, s * 30, 0)) for s in (-1, 1) for i in range(3)]; bola(.2, -.6, -1.75, .6, W, (1.8, 1, .35))
@d
def sal(): cil(0, 0, -.4, .85, 1.8, '#EAF4FF', .15, brillo=.1); cil(0, 0, -.6, .78, 1.3, W, .1); cil(0, 0, .75, .8, .6, PL, .2, brillo=.15); texto('SAL', 0, -.9, -.4, .6, B, .02); [bola(x, -.4, 1.12, .07, N) for x in (-.25, 0, .25)]
@d
def pimienta(): cil(0, 0, -.5, .8, 1.7, '#8A5A34', .15, r2=.55); cil(0, 0, .6, .55, .5, '#6E4526', .1, r2=.75); bola(0, 0, 1.15, .62, '#8A5A34'); bola(0, 0, 1.8, .2, Y); random.seed(1); [bola(random.uniform(-1.5, 1.5), -.4, random.uniform(-1.7, -1.35), .09, N) for _ in range(14)]
@d
def islas_pegadas():
    isl(-1.75, .25, .72, *CI[1]); isl(1.75, .25, .72, *CI[4]); [bola(x, -.5, z, r, BE, (1, .8, .8)) for x, z, r in ((-.45, .1, .5), (.45, .1, .5), (0, .25, .5), (-.2, -.35, .32), (.35, -.5, .24), (.1, -.85, .15))]
@d
def eco_masa():
    """Shhh limpia la cocina por la noche, con las manos llenas de bechamel"""
    pon(lambda: eco('triste'), dz=.2, k=.95); [bola(s * 1.1, -.9, -.32, .34, BE) for s in (-1, 1)]; [bola(s * 1.15 + .1, -1.1, -.65, .15, BE, (.8, .8, 1.5)) for s in (-1, 1)]; bola(-.2, -1.25, .55, .16, BE, (1.3, .4, .8))
@d
def cro_ayuda():
    """el chef aprende a preguntar: tres manos en la misma cuchara"""
    pon(lambda: cil(0, 0, -.5, 1.65, 1.9, R, .2), dz=-1.0, k=.95); pon(lambda: cil(0, 0, 0, 1.45, .12, BE, .04), dz=-.5, k=.98); pon(lambda: cro('feliz', True), dx=-1.3, dy=.9, dz=.75, k=.62); pon(robot, dx=1.4, dy=.9, dz=.7, k=.68); tubo([(0, -.3, -.4), (.05, -.2, .8), (.1, -.1, 1.7)], .14, '#C98B4E'); [bola(x, -.35, z, .24, c) for x, z, c in ((.04, .6, C2), (.05, .95, '#9FB2CF'), (.08, 1.3, '#F2B48C'))]
def _contenedor(c, c2): caja(0, 0, -.35, 2.3, 1.6, 2.6, c, .2); caja(0, -.05, 1.1, 2.5, 1.8, .4, c2, .14); caja(0, -.85, .55, 1.4, .1, .3, N, .08); tubo([(-.5, -.88, -.7), (0, -.88, 0), (.5, -.88, -.7), (-.5, -.88, -.7)], .11, W)
@d
def con_azul(): _contenedor(B, '#2B62C9')
@d
def con_amarillo(): _contenedor(Y, '#E8A400')
@d
def con_verde(): _contenedor(G, '#1F7A4D')
@d
def bo_papel(): random.seed(7); [caja(random.uniform(-.25, .25), random.uniform(-.2, .2), 0, 1.6, 1.6, 1.6, W, .1, [random.uniform(0, 90) for _ in range(3)], brillo=.8) for _ in range(5)]
@d
def bo_lata(): cil(0, 0, 0, .95, 2.4, R, .16, (0, 12, 0), brillo=.12); cil(.26, 0, 1.22, .8, .1, PL, .03, (0, 12, 0)); cil(0, 0, 0, .97, .5, W, .03, (0, 12, 0))
@d
def bo_vidrio(): cil(0, 0, -.6, .75, 2.0, '#7FDDB0', .25, brillo=.08); bola(0, 0, .4, .74, '#7FDDB0', brillo=.08); cil(0, 0, 1.2, .26, 1.0, '#7FDDB0', .06, brillo=.08); aro(0, 0, 1.65, .27, .07, '#34B36B')
def cocina(noche):
    a, b, s, m = ('#2C2F6B', '#393D85', '#5A4A7E', '#8A6FB0') if noche else ('#FFE7C2', '#FFD9A0', '#E7B98A', '#D9964A')
    caja(0, 6, 0, 40, .4, 24, a, .01, brillo=.9)
    for i in range(14):
        for j in range(4):
            if (i + j) % 2: caja(-13 + i * 2, 5.75, -3.6 + j * 2, 1.9, .1, 1.9, b, .06, brillo=.6)
    caja(0, -1, -5.9, 40, 13, 1.4, s, .15); caja(0, 4.9, -4.0, 40, 1.6, 2.6, W if not noche else '#C9C4F0', .15); caja(0, 4.7, -2.6, 40, 2.4, .3, m, .08)
    for x in (-10.4, 10.4):
        caja(x, 5.2, 2.6, 5.2, 1.1, .25, m, .06); caja(x, 5.2, 5.0, 5.2, 1.1, .25, m, .06)
        for i, (c, h) in enumerate(((R, 1.2), (T, .8), (Y, 1.4), (V, 1.0))): cil(x - 1.8 + i * 1.2, 4.9, 2.75 + h / 2, .42, h, c, .1); cil(x - 1.8 + i * 1.2, 4.9, 2.8 + h, .44, .16, W, .04)
        for i, (c, h) in enumerate(((K, .9), (O, 1.2), (B, .8), (G, 1.1))): cil(x - 1.8 + i * 1.2, 4.9, 5.15 + h / 2, .42, h, c, .1); cil(x - 1.8 + i * 1.2, 4.9, 5.2 + h, .44, .16, W, .04)
        cil(x + (.8 if x < 0 else -.8), 4.4, -1.6, 1.1, 1.6, (R, B)[x > 0], .15); cil(x + (.8 if x < 0 else -.8), 4.4, -.75, 1.2, .16, PL, .05); caja(x + (-1.4 if x < 0 else 1.4), 3.6, -4.1, 1.7, .2, 1.7, N, .1); caja(x + (-1.4 if x < 0 else 1.4), 3.48, -4.1, 1.2, .1, 1.1, '#FFB35C', .08, luz=1.0 if noche else .2)
    caja(0, 5.6, 6.3, 7, .3, 3.4, '#FFE38A' if noche else '#BFE6FA', .15, luz=.5 if noche else .2)
    [tubo([(x, 3.5, 8), (x, 3.5, 5.6)], .04, N) for x in (-5.2, 5.2)]; [cil(x, 3.5, 5.3, .8, .7, O, .05, r2=.15) for x in (-5.2, 5.2)]; [bola(x, 3.5, 4.95, .28, '#FFF3B8', luz=2 if noche else .6) for x in (-5.2, 5.2)]
def todos():
    for p in POSES: yield 'cro-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'cro-{p}-b'
    yield from (*D, 'fondo-recetas-peque', 'fondo-recetas-teen')
ALTO = {'botella': 4.6, 'tapon': 2.9, 'espuma': 4.4, 'barra': 2.6, 'migas': 3.6, 'ficha': 4.4, 'u_corta': 4.2, 'u_echa': 4.6, 'u_mezcla': 5.0, 'u_frie': 4.8, 'olla_v': 4.6, 'receta': 4.4, 'islas_pegadas': 6.0, 'eco_masa': 5.9, 'cro_ayuda': 5.4, 'con_azul': 4.2, 'con_amarillo': 4.2, 'con_verde': 4.2, 'bo_papel': 3.4, 'bo_lata': 3.4, 'sal': 3.6}
CZ = {'botella': .1, 'espuma': .5, 'u_corta': .3, 'u_echa': .2, 'u_mezcla': .3, 'u_frie': .2, 'islas_pegadas': 0, 'pegamento': .2, 'harina': -.1}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('cro-'): p = m[4:]; cro(p, ab); render(f, 460, 520, 5.7, (.1, 0, .15), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): cocina(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        elif m == 'barra': D[m](); render(f, 1080, 340, 2.45, (0, 0, .05), 10, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.4), (0, 0, CZ.get(m, 0)), {'olla_v': 30, 'u_mezcla': 28, 'u_frie': 26, 'u_corta': 20, 'bechamel': 12}.get(m, 12), 0 if m in ('botella', 'tapon', 'espuma', 'migas', 'ficha', 'receta', 'islas_pegadas', 'eco_masa', 'cro_ayuda', 'olla_v', 'u_echa') else -16, ms)
        print('hecho', n, flush=True)
