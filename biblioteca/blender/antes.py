"""Unidad «Antes y ahora»: la Abuela Tanque, el tiovivo, el rayo, la cámara de fotos y las cosas de antes.
Uso: python antes.py CARPETA [nombres… | i/n]"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import bpy
from personajes import ojos, boca
from iconos import estrella
from heroes import cara, POSTURA, POSES, R, G, B, Y, O, K, V, T, N, W, M, eco
PI, CA, VE, VO = '#F2C3A0', '#E1E4EE', '#7FA35B', '#5E7C42'
def _mueve(antes, dx=0, dy=0, dz=0, k=1):
    """mueve y encoge todo lo dibujado después de `antes`"""
    bpy.context.view_layer.update()
    e = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(e)
    for o in list(bpy.data.objects):
        if o not in antes and o is not e: o.parent = e
    e.location = (dx, dy, dz); e.scale = (k, k, k); bpy.context.view_layer.update()
def pon(f, *a, **q):
    b = set(bpy.data.objects); f(*a); _mueve(b, **q)
def tanque(barra=False):
    caja(0, 0, -1.95, 3.5, 1.8, .8, N, .36); [cil(x, -.93, -1.95, .31, .15, '#9FB2CF', .04, (90, 0, 0)) for x in (-1.2, -.4, .4, 1.2)]
    caja(0, 0, -1.32, 2.9, 1.65, .62, VO, .18); cil(0, 0, -.85, 1.08, .6, VE, .14); cil(1.55, -.35, -.98, .17, 1.3, VO, .04, (0, 84, 0)); cil(2.2, -.35, -.9, .25, .3, '#4E6B34', .05, (0, 84, 0))
    bola(-1.0, -.85, -1.3, .24, K, (1, .3, 1)); bola(-1.0, -.92, -1.3, .11, Y, (1, .4, 1))
    if barra: tubo([(-1.25, .3, -1.2), (-1.25, .3, 2.6)], .1, Y); [cil(-1.25, .3, -.6 + i * .55, .125, .2, R, .02) for i in range(6)]; [bola(x, -.95, -1.05, .11, Y if i % 2 else R, luz=.5) for i, x in enumerate((-.4, 0, .4, .8, 1.2))]
def cabeza(p, ab, z=.75, pelo=CA):
    bola(0, -.05, z, .98, PI, (1.03, .95, .97)); bola(0, .16, z + .2, 1.05, pelo, (1.06, .95, .98)); bola(0, .12, z + 1.25, .46, pelo); bola(0, -.12, z + 1.0, .2, K, (1.7, .7, .6))
    [bola(s * .55, -.72, z + .62, .34, pelo, (1.15, .6, .7), (0, s * 24, 0)) for s in (-1, 1)]
    cara(p, ab, -.98, z + .05, .38, .2, -.5, .22)
    if p != 'gafas': [aro(s * .38, -1.04, z + .05, .3, .05, V, (90, 0, 0)) for s in (-1, 1)]; tubo([(-.1, -1.06, z + .08), (.1, -1.06, z + .08)], .045, V)
    [bola(s * .74, -.76, z - .28, .16, '#FF8FA3', (1, .4, .7)) for s in (-1, 1)]; [bola(s * 1.02, -.1, z - .3, .11, Y) for s in (-1, 1)]
def busto(p):
    cil(0, .02, -.42, .82, .95, K, .25, r2=.6); [bola(x, -.72, -.12, .1, W) for x in (-.34, 0, .34)]; [bola(s * .17, -.7, -.12, .1, W) for s in (-1, 1)]
    for s, m in zip((1, -1), POSTURA[p]): q = (m[0] * .82, m[1], m[2] * .75 - .05); tubo([(s * .62, 0, -.3), (s * 1.05, -.2, (q[2] - .3) / 2 - .15), q], .17, K); bola(*q, .24, PI)
def abu(p, ab=False): tanque(); busto(p); cabeza(p, ab)
D = {}
def d(f): D[f.__name__] = f; return f
@d
def abu_nina():
    """la Abuela cuando era pequeña: las mismas gafas, dos moños y un caballito de palo"""
    cil(0, .05, -1.0, 1.05, 1.5, K, .2, r2=.6); [bola(math.sin(a) * .9, -math.cos(a) * .9, -1.35, .12, W) for a in (-.9, -.3, .3, .9)]; [tubo([(s * .35, 0, -1.6), (s * .38, 0, -2.2)], .15, PI) for s in (-1, 1)]; [bola(s * .4, -.15, -2.3, .26, R, (1, 1.3, .7)) for s in (-1, 1)]
    [tubo([(s * .6, 0, -.55), (s * 1.1, -.2, -.35), (s * 1.45, -.25, .35)], .16, PI) for s in (-1, 1)]
    c = '#C9753A'; bola(0, -.05, .75, .98, PI, (1.03, .95, .97)); bola(0, .2, .95, 1.05, c, (1.06, .95, 1)); [bola(s * 1.05, .1, 1.55, .45, c) for s in (-1, 1)]; [bola(s * .85, -.05, 1.3, .17, Y, (1.4, 1, .8)) for s in (-1, 1)]; [bola(x, -.72, 1.42, .3, c, (1.2, .6, .7)) for x in (-.45, 0, .45)]
    cara('feliz', True, -.98, .78, .38, .2, -.5, .26); [aro(s * .38, -1.04, .78, .3, .05, V, (90, 0, 0)) for s in (-1, 1)]; [bola(s * .74, -.76, .45, .16, '#FF8FA3', (1, .4, .7)) for s in (-1, 1)]; [bola(x, -1.02, .52, .035, '#B5764A') for x in (-.5, -.6, .5, .6)]
def caballo(c=W, silla=R, crin=Y):
    bola(0, 0, 0, .85, c, (1.35, .75, .8)); tubo([(.75, 0, .2), (1.15, 0, .75), (1.2, 0, 1.15)], .38, c); bola(1.5, -.02, 1.25, .42, c, (1.35, .85, .85), (0, 18, 0)); bola(1.9, -.02, 1.12, .24, '#FFD9C2')
    [cil(1.1 + i * .12, (-.18, .18)[i], 1.7, .11, .35, c, .02, r2=.02) for i in range(2)]; [bola(.95 - i * .16, 0, 1.55 - i * .3, .25, crin) for i in range(5)]; [bola(1.5, s * .36, 1.38, .09, N) for s in (-1, 1)]
    tubo([(-1.05, 0, .2), (-1.5, 0, .35), (-1.6, 0, -.35)], .2, crin); [tubo([(x, y, -.4), (x + w, y, -.95), (x + w * .3, y, -1.4)], .17, c) for x, y, w in ((.65, -.25, .4), (.55, .25, .6), (-.65, -.25, -.35), (-.6, .25, -.5))]
    bola(0, 0, .3, .62, silla, (1.05, 1.1, .7)); [bola(x, -.62, .05, .1, crin) for x in (-.4, 0, .4)]
@d
def tv_caballo(): caballo(); tubo([(0, 0, -1.9), (0, 0, 2.6)], .1, Y)
@d
def tv_rosa(): caballo('#FFC2DA', V, T); tubo([(0, 0, -1.9), (0, 0, 2.6)], .1, Y)
def techo(z=0):
    n = 12
    for i in range(n):
        a = i / n * 2 * math.pi; caja(math.cos(a) * 1.75, math.sin(a) * 1.75, z - .1, .16, 1.02, .62, (R, W)[i % 2], .06, (0, 0, math.degrees(a))); bola(math.cos(a + .26) * 1.86, math.sin(a + .26) * 1.86, z - .42, .1, Y, luz=.7)
    cil(0, 0, z + .75, 1.85, 1.15, R, .08, r2=.18); [cil(0, 0, z + .32 + i * .34, 1.6 - i * .5, .13, W, .05) for i in range(3)]; bola(0, 0, z + 1.5, .24, Y, luz=.4)
@d
def tv_techo(): techo(-.4)
@d
def tv_base(): cil(0, 0, 0, 2.0, .35, R, .1); cil(0, 0, .22, 1.85, .16, '#FFE9B8', .05); [bola(math.cos(a) * 1.98, math.sin(a) * 1.98, 0, .13, Y, luz=.7) for a in [k * math.pi / 9 for k in range(18)]]
def carrusel(tanq=True):
    tv_base_z = -2.1; cil(0, 0, tv_base_z, 2.1, .35, R, .1); cil(0, 0, tv_base_z + .22, 1.95, .16, '#FFE9B8', .05); [bola(math.cos(a) * 2.08, math.sin(a) * 2.08, tv_base_z, .13, Y, luz=.7) for a in [k * math.pi / 9 for k in range(18)]]
    cil(0, 0, -.4, .42, 3.3, '#FFE9B8', .05); [aro(0, 0, z, .43, .07, R) for z in (-1.4, -.4, .6)]
    b = set(bpy.data.objects); techo(1.55); _mueve(b, k=1.0)
    pon(lambda: (caballo(), tubo([(0, 0, -1.6), (0, 0, 3.6)], .14, Y)), dx=1.15, dy=-1.0, dz=-.75, k=.5)
    if tanq: pon(lambda: tanque(True), dx=-.95, dy=-1.2, dz=-.75, k=.44)
    else: tubo([(-1.15, -1.0, -1.9), (-1.15, -1.0, 1.2)], .07, Y); aro(-1.15, -1.0, -1.85, .5, .05, '#C98B4E')
@d
def tv_entero(): carrusel()
@d
def tv_hueco(): carrusel(False)
@d
def tanque_tv(): tanque(True)
@d
def rayo():
    P = [(.75, 2.1), (-1.15, -.25), (-.15, -.25), (-.75, -2.1), (1.2, .45), (.2, .45), (1.35, 2.1)]; n = len(P)
    m = bpy.data.meshes.new('r'); m.from_pydata([(x, y, z) for y in (-.3, .3) for x, z in P], [], [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(i, i + n, (i + 1) % n + n, (i + 1) % n) for i in range(n)]); m.update()
    o = bpy.data.objects.new('r', m); bpy.context.collection.objects.link(o); b = o.modifiers.new('b', 'BEVEL'); b.width = .1; b.segments = 5; m.materials.append(mat(Y, luz=.45))
def _banco():
    for z in (-.55, ): [caja(0, -.55 + i * .38, z, 3.8, .3, .2, '#C98B4E', .06) for i in range(3)]
    [caja(0, .62 + i * .05, z, 3.8, .2, .36, '#C98B4E', .07, (-8, 0, 0)) for i, z in enumerate((.05, .55))]; [tubo([(s * 1.5, -.6, -.6), (s * 1.5, -.7, -1.6)], .13, VO) for s in (-1, 1)]; [tubo([(s * 1.5, .5, -1.6), (s * 1.5, .6, -.5), (s * 1.5, .85, .85)], .13, VO) for s in (-1, 1)]; [tubo([(s * 1.75, .6, .15), (s * 1.75, -.6, .15), (s * 1.75, -.65, -.5)], .1, VO) for s in (-1, 1)]
@d
def banco(): _banco()
def _galleta(x, y, z, r=.42): cil(x, y, z, r, .16, '#D9964A', .06); [bola(x + r * .55 * math.cos(a), y + r * .55 * math.sin(a), z + .08, r * .17, '#5A3214') for a in (0, 1.3, 2.6, 3.9, 5.2)]
@d
def banco_galleta(): _banco(); cil(.5, -.35, -.38, .62, .08, W, .03); _galleta(.5, -.35, -.25); cil(-.75, -.35, -.1, .28, .5, B, .06); aro(-1.08, -.35, -.1, .17, .06, B, (90, 0, 0)); cil(-.75, -.35, .13, .24, .06, '#6B3A1C', .02)
@d
def abu_eco(): _banco(); pon(lambda: (busto('feliz'), cabeza('feliz', False)), dx=-.95, dy=-.35, dz=.35, k=.78); pon(lambda: eco('dedo'), dx=.95, dy=-.35, dz=.55, k=.6); _galleta(0, -.85, -.2, .3)
@d
def eco_tiovivo(): carrusel(True); pon(lambda: eco('alegre'), dx=-1.0, dy=-1.25, dz=-.2, k=.42)
@d
def cuaderno():
    caja(0, .1, 0, 2.9, .5, 3.6, V, .14, (0, 6, 0)); caja(.08, -.12, 0, 2.7, .3, 3.4, W, .05, (0, 6, 0)); caja(0, -.32, 0, 2.9, .14, 3.6, V, .1, (0, 6, 0)); caja(.05, -.42, .45, 1.9, .06, 1.4, '#FFF1CE', .04, (0, 6, 0)); caja(.05, -.46, .5, 1.55, .04, 1.0, '#8FD0FF', .03, (0, 6, 0)); bola(-.25, -.5, .35, .3, '#6CC35A', (1.3, .15, .8)); bola(.45, -.5, .75, .16, Y, (1, .2, 1))
    [tubo([(-.75 - .1 * k, -.42, -.75 - k * .4), (.55, -.42, -.75 - k * .4)], .055, Y) for k in range(2)]; [aro(-1.42 + z * .1, -.1, z, .2, .06, '#C9D3E3', (90, 0, 0)) for z in (-1.3, -.65, 0, .65, 1.3)]
@d
def tele_vieja():
    caja(0, 0, 0, 3.4, 1.6, 2.5, '#A8642F', .3); caja(-.35, -.8, 0, 2.2, .15, 1.8, '#5E3B20', .25); caja(-.35, -.88, 0, 1.9, .15, 1.5, '#9FD0E8', .3, brillo=.1); [cil(1.2, -.85, z, .2, .16, Y, .04, (90, 0, 0)) for z in (.55, 0)]; [caja(1.2, -.82, -.5 - i * .17, .5, .08, .07, '#5E3B20', .02) for i in range(3)]; [tubo([(0, 0, 1.2), (s * .9, 0, 2.2)], .05, '#C9D3E3') for s in (-1, 1)]; [bola(s * .9, 0, 2.2, .12, R) for s in (-1, 1)]; [tubo([(s * 1.2, 0, -1.2), (s * 1.4, -.1, -1.8)], .1, '#5E3B20') for s in (-1, 1)]
@d
def tel_viejo():
    cil(0, 0, -.55, 1.55, 1.3, R, .2, r2=1.0); cil(0, -1.12, -.35, .72, .2, W, .06, (62, 0, 0)); [cil(math.cos(a) * .48, -1.22 + math.sin(a) * .22, -.33 + math.sin(a) * .42, .12, .1, N, .03, (62, 0, 0)) for a in [k * math.pi / 4 for k in range(8)]]; cil(0, -1.24, -.31, .2, .1, Y, .03, (62, 0, 0))
    tubo([(-1.5, 0, .55), (-.9, 0, .95), (.9, 0, .95), (1.5, 0, .55)], .27, '#B32431'); [bola(s * 1.5, 0, .4, .46, '#B32431', (1, 1, .75)) for s in (-1, 1)]; [caja(s * .5, 0, .35, .25, .5, .5, '#B32431', .06) for s in (-1, 1)]
@d
def peonza(): cil(0, 0, .15, 1.45, .75, R, .15); cil(0, 0, -.75, .12, 1.3, B, .04, r2=1.4); aro(0, 0, .3, 1.4, .13, Y); cil(0, 0, .75, .95, .5, G, .1, r2=.4); cil(0, 0, 1.4, .15, .9, M, .04); bola(0, 0, 1.85, .22, Y); cil(0, 0, -1.55, .05, .4, '#9FB2CF', .01, r2=.1)
@d
def bici():
    [(aro(s * 1.35, 0, -.75, .85, .13, N, (90, 0, 0)), aro(s * 1.35, 0, -.75, .7, .04, '#C9D3E3', (90, 0, 0)), bola(s * 1.35, 0, -.75, .14, Y)) for s in (-1, 1)]; [tubo([(s * 1.35, 0, -.75), (s * 1.35 + .85 * .82 * math.cos(a), 0, -.75 + .7 * math.sin(a))], .025, '#C9D3E3') for s in (-1, 1) for a in [k * math.pi / 3 for k in range(6)]]
    L = [((-1.35, -.75), (-.65, .45)), ((-.65, .45), (.85, .5)), ((-.65, .45), (0, -.75)), ((0, -.75), (.85, .5)), ((-1.35, -.75), (0, -.75)), ((1.35, -.75), (.75, 1.1))]; [tubo([(a[0], 0, a[1]), (b[0], 0, b[1])], .11, T) for a, b in L]; bola(-.72, 0, .75, .3, M, (1.5, .8, .5)); tubo([(.72, -.55, 1.25), (.7, 0, 1.15), (.72, .55, 1.25)], .09, N); cil(0, 0, -.75, .24, .2, Y, .04, (90, 0, 0)); caja(1.15, -.05, .75, .75, .9, .5, '#E6B26A', .1)
@d
def polaroid():
    caja(0, 0, 0, 3.1, 1.3, 2.5, W, .3); caja(0, -.02, -.95, 3.12, 1.34, .55, '#E9EDF6', .12); cil(0, -.8, .15, .88, .5, N, .1, (90, 0, 0)); cil(0, -1.05, .15, .62, .16, V, .05, (90, 0, 0), brillo=.1); bola(-.2, -1.15, .4, .13, W, luz=.7); caja(-1.0, -.68, .85, .6, .1, .42, '#FFF6D8', .06, luz=.8); caja(1.0, -.68, .85, .45, .1, .35, N, .05); bola(1.05, -.2, 1.3, .24, R, (1, 1, .7))
    [caja(-1.15 + .12 * i, -.68, -.2, .1, .05, 1.0, c, .02) for i, c in enumerate((R, O, Y, G, B))]; caja(0, -.85, -1.75, 1.7, .08, 1.3, W, .04, (-10, 0, 0)); caja(0, -.94, -1.65, 1.4, .05, .85, '#8FD0FF', .03, (-10, 0, 0)); bola(.1, -.98, -1.75, .2, Y, (1, .2, 1))
@d
def jarron(): bola(0, 0, -.55, 1.15, B, (1, 1, 1.05)); cil(0, 0, .75, .5, .9, B, .06, r2=.62); aro(0, 0, 1.2, .62, .12, W); aro(0, 0, -.45, 1.15, .1, W); [bola(math.sin(a) * 1.12, -math.cos(a) * 1.12, -.55, .17, Y, (1, .4, 1)) for a in (-.8, 0, .8)]; [(tubo([(x * .3, 0, 1.0), (x, -.05, 1.9)], .06, G), bola(x, -.1, 2.0, .3, c), bola(x, -.35, 2.0, .13, Y)) for x, c in ((-.65, K), (0, R), (.65, V))]
@d
def jarron_roto():
    [caja(x, y, z, sx, .16, sz, B, .04, (gx, g, 0)) for x, y, z, sx, sz, gx, g in ((-1.2, -.3, -.9, .9, 1.0, 70, 20), (.1, -.7, -1.05, .8, .9, 80, -30), (1.2, -.2, -.9, 1.0, .9, 65, 40), (-.35, .5, -.55, 1.1, 1.0, 20, -15), (.75, .55, -.6, .9, .9, 25, 25))]; aro(-.1, .1, -.75, .55, .12, W, (70, 0, 20)); [(tubo([(x, -.7, -1.1), (x + w, -.9, -.95)], .06, G), bola(x + w, -.95, -.9, .28, c), bola(x + w, -1.15, -.88, .12, Y)) for x, w, c in ((-.9, -.9, K), (.3, .9, R), (.9, 1.0, V))]; bola(0, .1, -1.25, 1.9, '#8FD3FF', (1, .7, .05))
@d
def plaza_antes():
    """la plaza de la isla antes de romperse: tiovivo, árbol, fuente y banco"""
    cil(0, 0, -2.0, 3.6, .35, '#8FD06A', .12); cil(0, 0, -1.8, 2.7, .1, '#FFE9B8', .03); pon(lambda: carrusel(True), dx=-1.1, dy=.6, dz=-.35, k=.62); pon(_banco, dx=1.6, dy=-1.1, dz=-1.05, k=.42); cil(2.3, .8, -1.1, .2, 1.5, M, .05); [bola(2.3 + x, .8 + y, z, r, G) for x, y, z, r in ((0, 0, .1, .75), (-.5, -.2, -.3, .5), (.5, -.2, -.25, .5), (0, -.3, .6, .5))]
    cil(-.3, -2.0, -1.65, .7, .3, '#C9D3E3', .08); cil(-.3, -2.0, -1.5, .58, .08, '#58B9FF', .02); cil(-.3, -2.0, -1.25, .12, .6, '#C9D3E3', .04); [tubo([(-.3, -2.0, -.95), (-.3 + s * .25, -2.1, -.75), (-.3 + s * .45, -2.15, -1.35)], .06, '#58B9FF') for s in (-1, 1)]
@d
def plaza_ahora():
    """la misma plaza hoy: sin tiovivo, con el banco vacío"""
    cil(0, 0, -2.0, 3.6, .35, '#B9BF9A', .12); cil(0, 0, -1.8, 2.7, .1, '#E9DDBB', .03); aro(-1.1, .6, -1.76, 1.3, .06, '#C98B4E'); pon(_banco, dx=1.6, dy=-1.1, dz=-1.05, k=.42); cil(2.3, .8, -1.1, .2, 1.5, M, .05); tubo([(2.3, .8, -.5), (2.7, .8, .3)], .1, M); tubo([(2.3, .8, -.5), (1.85, .8, .4)], .1, M); cil(-.3, -2.0, -1.65, .7, .3, '#C9D3E3', .08); cil(-.3, -2.0, -1.5, .55, .06, '#8A93A8', .02)
    caja(-1.2, .9, -.6, .9, .3, 1.7, '#5A6680', .08); caja(-1.2, .72, -.55, .7, .05, 1.2, '#9FE3FF', .03, luz=.4); tubo([(-1.2, .9, .2), (-1.2, .9, .9)], .05, '#5A6680'); [aro(-1.2, .9, .95 + i * .2, .15 + i * .14, .04, T, (90, 0, 0)) for i in range(2)]
@d
def eco_banco(): _banco(); pon(lambda: eco('triste'), dx=.6, dy=-.35, dz=.75, k=.68)
def todos():
    for p in POSES: yield 'abu-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'abu-{p}-b'
    yield from D
ALTO = {'abu_nina': 5.4, 'tv_caballo': 4.8, 'tv_rosa': 4.8, 'tv_techo': 4.4, 'tv_base': 4.6, 'tv_entero': 6.0, 'tv_hueco': 6.0, 'tanque_tv': 5.4, 'rayo': 4.6, 'banco': 4.4, 'banco_galleta': 4.4, 'eco_banco': 4.9, 'abu_eco': 5.0, 'eco_tiovivo': 6.0, 'cuaderno': 4.6, 'tele_vieja': 5.0, 'tel_viejo': 4.2, 'peonza': 4.6, 'bici': 5.2, 'polaroid': 5.4, 'jarron': 5.0, 'jarron_roto': 5.0, 'plaza_antes': 7.6, 'plaza_ahora': 7.6}
CZ = {'tv_entero': .4, 'tv_hueco': .4, 'eco_tiovivo': .4, 'polaroid': -.4, 'jarron': .35, 'jarron_roto': -.6, 'tanque_tv': .2, 'tele_vieja': .2, 'eco_banco': .3, 'abu_eco': .4, 'tv_caballo': .3, 'tv_rosa': .3, 'plaza_antes': -.5, 'plaza_ahora': -.5, 'abu_nina': -.2, 'bici': -.2}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('abu-'): p = m[4:]; abu(p, ab); render(f, 460, 520, 5.7, (.1, 0, -.1), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, CZ.get(m, 0)), {'tv_base': 26, 'plaza_antes': 24, 'plaza_ahora': 24, 'banco': 16, 'banco_galleta': 20, 'jarron_roto': 24}.get(m, 10), 0 if m in ('rayo', 'polaroid', 'abu_eco', 'abu_nina', 'tele_vieja', 'tv_techo', 'tv_base') else -14, ms)
        print('hecho', n, flush=True)
