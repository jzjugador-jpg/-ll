"""Unidad «Viajes y planes con amigos»: la Hipopatata, que dice «patata» cuando tiene vergüenza; el escaparate, el enchufe, las chinchetas y el mapa de Latinoamérica.
Uso: python viajes.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco, isl, CI
from antes import pon
PA, P2, P3, PL = '#C79A5B', '#D9B074', '#8F6A36', '#C9D3E3'
def pat(p, ab=False):
    """de pie, con pañuelo y mochila de viaje. Lleva años haciendo la maleta"""
    caja(0, .95, -.05, 1.7, .7, 1.8, B, .35); caja(0, .7, 1.0, 2.1, .5, .5, R, .24)
    bola(0, .1, .35, 1.25, PA, (1.12, .95, 1.0)); bola(0, .1, -.75, 1.15, PA, (1.08, .95, .85)); bola(0, -.75, .1, .84, P2, (1.2, .8, .72))
    for x, z in ((-1.0, 1.0), (.95, .95), (-1.05, -.6), (.75, 1.3), (1.0, -.75), (-.4, -1.15)): bola(x, -.55 if abs(x) < .8 else -.4, z, .08, P3, (1, .5, .7))
    for s in (-1, 1): bola(s * .28, -1.4, .38, .11, P3, (.7, .4, 1)); bola(s * .85, .05, 1.42, .3, PA); bola(s * .85, -.17, 1.42, .16, K)
    q = {'achis': 'mal'}.get(FELIZ.get(p, p), FELIZ.get(p, p)); ojos(0, -1.0, .92, .42, .21, q); boca(0, -1.42, -.08, .27, {'mareo': 'mal'}.get(p, q), abierta=ab)
    if p == 'gafas': [caja(s * .42, -1.2, .95, .72, .12, .46, N, .05, brillo=.08) for s in (-1, 1)]; caja(0, -1.2, 1.0, .3, .1, .1, N, .03)
    if ab: [caja(s * .13, -1.55, .02, .16, .1, .18, W, .03) for s in (-1, 1)]
    if p in ('mal', 'piensa', 'sorpresa'): [bola(s * .85, -.95, .3, .2, '#F08A7A', (1, .4, .7)) for s in (-1, 1)]
    aro(0, .02, -.55, 1.02, .16, T, (0, 0, 0)); caja(.45, -1.0, -.85, .42, .16, .6, T, .1, (0, -16, 0)); caja(.75, -.95, -.75, .36, .16, .5, '#1F9D8F', .1, (0, -40, 0))
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0], m[1] - .1, m[2] * .85 - .05); tubo([(s * 1.05, 0, -.3), (s * 1.45, -.2, (h[2] - .3) / 2 - .2), h], .24, PA); bola(*h, .3, P2)
    for s in (-1, 1): cil(s * .52, 0, -1.65, .4, .7, PA, .12); bola(s * .52, -.2, -1.95, .4, P2, (1, 1.2, .55))
D = {}
def d(f): D[f.__name__] = f; return f
# ── me gusta (en la mano) y me gustaría (detrás del cristal)
@d
def escaparate():
    caja(0, .3, .1, 4.4, .3, 3.6, '#FFE7C2', .06); [caja(s * 2.2, 0, .1, .3, .9, 3.9, V, .1) for s in (-1, 1)]; caja(0, 0, 2.05, 4.7, .9, .3, V, .1); caja(0, 0, -1.85, 4.9, 1.1, .4, V, .1)
    for i in range(8): caja(-2.1 + i * .6, -.55, 2.2, .6, 1.1, .16, W if i % 2 else K, .06, (24, 0, 0)); bola(-2.1 + i * .6, -1.05, 1.95, .3, W if i % 2 else K, (1, .3, .8))
@d
def cristal():
    caja(0, 0, 0, 4.2, .08, 3.4, '#BFE9FF', .05, vidrio=True); [caja(-.9 + i * .5, -.1, .4 - i * .1, .2 - i * .06, .02, 2.2, W, .01, (0, 28, 0), luz=.6) for i in range(2)]
@d
def helado_mano(): pass
# ── el enchufe: solo el primer verbo se enchufa a la persona
@d
def enchufe():
    caja(-.2, 0, 0, 1.5, 1.1, 1.3, W, .3); [cil(-1.2, 0, z, .11, .75, PL, .03, (0, 90, 0), brillo=.15) for z in (-.3, .3)]; tubo([(.55, 0, 0), (1.3, 0, 0), (1.6, 0, -.7), (2.1, 0, -.6)], .14, N)
@d
def toma(): caja(0, 0, 0, 2.6, .5, 2.6, W, .35); cil(0, -.26, 0, .95, .12, '#E3E8F2', .04, (90, 0, 0)); [cil(s * .33, -.33, 0, .15, .06, N, .02, (90, 0, 0)) for s in (-1, 1)]
def _bombilla(on):
    c = '#FFE066' if on else '#DCE4F2'; bola(0, 0, .55, 1.25, c, luz=1.3 if on else 0, brillo=.1); cil(0, 0, -.65, .7, .6, c, .1, r2=.95, luz=1.0 if on else 0); [cil(0, 0, -1.1 - i * .2, .62 - i * .03, .16, PL, .05, brillo=.15) for i in range(3)]; bola(0, 0, -1.7, .35, N); ojos(0, -1.12, .6, .38, .17, 'feliz' if on else 'duerme'); boca(0, -1.2, .2, .2, 'feliz' if on else 'ok')
    if on: [tubo([(math.cos(a) * 1.6, 0, .55 + math.sin(a) * 1.6), (math.cos(a) * 2.05, 0, .55 + math.sin(a) * 2.05)], .1, Y, luz=1) for a in (-.3, .4, 1.1, 1.57, 2.04, 2.74, 3.44)]
@d
def bombi_off(): _bombilla(False)
@d
def bombi_on(): _bombilla(True)
@d
def chispazo():
    estrella(0, 0, 0, 1.9, Y, .3); estrella(0, -.3, 0, 1.15, O, .3); [bola(math.cos(a) * 2.0, 0, math.sin(a) * 2.0, .16, N) for a in (.3, 1.5, 2.8, 4.0, 5.3)]
# ── quedar: con (la mano), en (la chincheta), a las (el reloj)
@d
def q_con():
    for s, c, p in ((-1, B, '#F2B48C'), (1, R, '#8A5A34')): cil(s * 1.75, 0, 0, .5, .9, c, .1, (0, 90, 0)); tubo([(s * 1.3, 0, 0), (s * .6, 0, .05), (0, 0, 0)], .38, p); bola(s * .15, -.05, 0, .52, p, (1.1, .8, .95))
    [tubo([(-.35, -.42, .3 - i * .22), (.35, -.46, .32 - i * .22)], .13, '#F2B48C') for i in range(4)]; tubo([(.35, -.1, .45), (.1, -.25, .72)], .16, '#8A5A34')
@d
def q_en(): cil(0, 0, .75, .95, .3, R, .1); cil(0, 0, .3, .5, .8, R, .08, r2=.62); cil(0, 0, -.15, .85, .2, R, .08); cil(0, 0, -1.0, .03, 1.6, PL, .01, r2=.09, brillo=.12); bola(-.35, -.55, .85, .14, W, (1, .5, .5), luz=.5); bola(.1, 0, -1.8, .9, G, (1.6, 1, .14))
@d
def q_a(): cil(0, 0, 0, 1.6, .4, B, .12, (90, 0, 0)); cil(0, -.2, 0, 1.35, .1, W, .03, (90, 0, 0)); [bola(1.08 * math.sin(a), -.3, 1.08 * math.cos(a), .1, N) for a in [k * math.pi / 6 for k in range(12)]]; tubo([(0, -.32, 0), (.42, -.32, -.62)], .1, N); tubo([(0, -.34, 0), (0, -.34, .95)], .08, R); bola(0, -.36, 0, .14, N)
# ── el viaje
def _bill(n): caja(0, 0, 0, 4.0, .16, 2.0, '#FFF1CE', .12, (0, -5, 0)); caja(-1.45, -.09, .12, .75, .05, 1.8, T, .06, (0, -5, 0)); caja(.45, -.1, .75, 2.5, .05, .26, R, .05, (0, -5, 0)); texto(n, .45, -.12, -.15, .62, N if n != '¿?' else V, .02, (90, 5, 0)); caja(.5, -.1, -.68, 1.9, .05, .12, N, .03, (0, -5, 0)); [bola(-.98, -.1, z, .06, N) for z in (-.7, -.35, 0, .35, .7)]
@d
def billete(): _bill('IDA')
@d
def billete_sin(): _bill('¿?')
@d
def pala(): cil(0, 0, .5, 1.35, .3, R, .1, (90, 0, 0)); cil(0, -.12, .5, 1.25, .12, '#FF7A6B', .04, (90, 0, 0)); caja(0, 0, -1.25, .5, .4, 1.4, '#C98B4E', .14)
@d
def eco_billete(): pon(lambda: eco('alegre'), dz=.25, k=.95); pon(lambda: _bill('¿?'), dy=-1.6, dz=-1.05, k=.62)
@d
def vater_bus():
    """la única compañía aérea de las islas, ahora con sitio para todos"""
    caja(0, 0, 0, 4.6, 1.9, 1.7, W, .5); caja(0, 0, -.35, 4.64, 1.94, .35, R, .1); [caja(-1.5 + i * 1.0, -.96, .35, .72, .1, .6, '#8FD3FF', .14, brillo=.1) for i in range(4)]; cil(-1.9, 0, 1.25, .85, .9, W, .2); caja(-1.9, 0, 1.8, 1.7, 1.4, .18, '#E3E8F2', .08); [caja(.4, s * 1.5, -.1, 1.2, 1.7, .16, R, .07, (s * 10, 0, 0)) for s in (-1, 1)]; [cil(x, 0, -1.15, .3, .5, N, .08) for x in (-1.3, 1.3)]; [cil(x, 0, -1.6, .05, .8, O, .02, r2=.3, luz=1) for x in (-1.3, 1.3)]; ojos(-1.55, -1.0, .35, .2, .01, 'ok') if False else None
@d
def viaje_todos():
    pon(vater_bus, dz=-1.0, k=.95); pon(lambda: pat('feliz', True), dx=.9, dy=.3, dz=1.25, k=.55)
    for x, c in ((-.75, G), (-.05, Y), (1.9, V)): bola(x, .2, .55, .42, c); ojos(x, -.2, .62, .14, .08, 'feliz'); boca(x, -.22, .45, .08, 'feliz')
# ── Latinoamérica: el continente de plastilina y sus dibujos
CONT = [(-117, 32), (-110, 24), (-105, 20), (-99, 16.5), (-94, 16), (-90, 13.5), (-86, 11), (-83, 8.5), (-79.5, 7.5), (-77.5, 6.5), (-80, 1), (-81, -5), (-77, -12), (-71, -18), (-71, -30), (-74, -42), (-75, -50), (-69, -55), (-66, -54), (-68, -48), (-64, -41), (-58, -37), (-53, -33), (-48, -27), (-40, -21), (-38, -12), (-35, -7), (-44, -2.5), (-51, 3), (-60, 8.5), (-66, 10.5), (-72, 12), (-76, 9), (-81, 9.2), (-83.5, 12), (-84, 15.5), (-88, 16), (-87.5, 21), (-91, 20.5), (-94, 18.3), (-97.5, 22), (-97.5, 26), (-103, 29.5), (-108, 32)]
def XY(lo, la): return ((lo + 76) * .076, (la + 11.5) * .084)
def _plano(P, c, h=.5, z=0):
    P = [q for a, b in zip(P, P[1:] + P[:1]) for q in ((a[0] * .78 + b[0] * .22, a[1] * .78 + b[1] * .22), (a[0] * .22 + b[0] * .78, a[1] * .22 + b[1] * .78))]
    cu = bpy.data.curves.new('c', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = h / 2; cu.bevel_depth = .1; cu.bevel_resolution = 4
    s = cu.splines.new('POLY'); s.points.add(len(P) - 1); s.use_cyclic_u = True
    for a, (x, y) in zip(s.points, P): a.co = (x, y, 0, 1)
    o = bpy.data.objects.new('c', cu); bpy.context.collection.objects.link(o); o.location = (0, 0, z); o.rotation_euler = (math.radians(90), 0, 0); cu.materials.append(mat(c)); return o
@d
def mapa_la():
    _plano([XY(*p) for p in CONT], '#8ED65B'); random.seed(3)
    for lo, la in ((-73.5, 7), (-76.5, 1), (-77.5, -4.5), (-74, -11), (-69, -16), (-66.5, -22), (-68.5, -28), (-69.5, -34), (-70.5, -40), (-71.5, -46)): x, z = XY(lo, la); cil(x, -.42, z, .17, .36, '#B98652', .04, r2=.03); bola(x, -.42, z + .17, .06, W)
    for _ in range(26): x, z = XY(random.uniform(-70, -50), random.uniform(-12, 1)); bola(x, -.4, z, random.uniform(.11, .17), '#4FA83D')
    for P in ([(-84.5, 22), (-80, 23.2), (-75, 20.5), (-77.5, 20), (-81, 22)], [(-73.5, 19.6), (-69, 19.4), (-69.5, 18.2), (-73.5, 18.3)], [(-67.2, 18.5), (-65.6, 18.4), (-65.8, 17.9), (-67.1, 17.9)]): _plano([XY(*p) for p in P], '#8ED65B', .4)
@d
def la_piramide():
    [caja(0, 0, -1.3 + i * .55, 3.4 - i * .7, 3.0 - i * .6, .55, '#E8C98A' if i % 2 else '#D9B074', .06) for i in range(5)]; caja(0, -.75, -.25, .6, 2.2, .1, '#C98B4E', .02, (52, 0, 0)); caja(0, -.1, 1.55, .8, .7, .6, '#E8C98A', .06); caja(0, -.48, 1.5, .3, .1, .4, N, .03)
@d
def la_palmera():
    bola(0, 0, -1.6, 1.7, '#F3D9A4', (1.1, .8, .22)); tubo([(-.2, 0, -1.5), (.1, 0, -.3), (.5, 0, 1.0)], .17, '#B98652'); [tubo([(.5, 0, 1.0), (.5 + math.cos(a) * .8, math.sin(a) * .3, 1.35), (.5 + math.cos(a) * 1.6, math.sin(a) * .6, .6)], .16, G) for a in (0, .9, 2.2, 3.14, 4.2, 5.4)]; [bola(.4 + i * .25, -.25, .85, .17, M) for i in range(2)]; caja(-1.0, -.6, -1.2, .8, .3, .32, R, .1); [cil(x, -.75, -1.38, .13, .1, N, .03, (90, 0, 0)) for x in (-1.25, -.75)]
@d
def la_perezoso():
    tubo([(-2.0, 0, 1.5), (0, 0, 1.6), (2.0, 0, 1.45)], .2, M); [bola(x, 0, 1.75, .3, G, (1.5, .5, .7)) for x in (-1.6, 1.5)]; c = '#B99A76'; bola(0, 0, -.45, 1.0, c, (1.0, .85, 1.1)); [tubo([(s * .6, 0, 0), (s * 1.1, 0, .8), (s * .85, 0, 1.6)], .24, c) for s in (-1, 1)]; bola(0, -.35, .5, .72, c); bola(0, -.75, .45, .56, '#F3E3C2', (1.1, .6, .85)); [bola(s * .3, -1.0, .5, .2, '#6E4526', (1.5, .3, .8), (0, s * 25, 0)) for s in (-1, 1)]; ojos(0, -1.1, .52, .27, .09, 'ok'); bola(0, -1.12, .33, .09, N); boca(0, -1.08, .2, .16, 'feliz')
@d
def la_cafe(): cil(0, 0, -1.2, 1.5, .16, W, .06); cil(0, 0, -.35, 1.05, 1.5, R, .2, r2=1.15); cil(0, 0, .4, 1.0, .06, '#5A3214', .02); aro(1.25, 0, -.3, .4, .13, R, (90, 0, 0)); [tubo([(x, 0, .8), (x + .15, 0, 1.15), (x, 0, 1.55)], .08, W) for x in (-.4, .1, .6)]; bola(-1.0, -1.0, -1.0, .24, '#6E4526', (1.3, .8, .8))
@d
def la_machu():
    [cil(x, 1.2, z, r, h, c, .05, r2=.15) for x, z, r, h, c in ((-.9, .2, 1.3, 3.2, '#4FA83D'), (.9, -.1, 1.2, 2.6, '#6CC35A'))]; [caja(0, .3 - i * .45, -1.6 + (3 - i) * .32, 3.8, .5, .34, '#8ED65B' if i % 2 else '#B9BDB0', .05) for i in range(4)]; [(caja(x, -.2, -.55, .55, .4, .5, '#D5D2C4', .05), caja(x, -.42, -.6, .2, .06, .3, N, .02)) for x in (-1.1, 0, 1.0)]; bola(1.35, -1.0, -1.15, .3, W, (1.3, .8, .9)); tubo([(1.6, -1.0, -1.0), (1.7, -1.0, -.55)], .12, W); bola(1.75, -1.1, -.45, .16, W)
@d
def la_estrellas():
    bola(0, .5, -1.6, 2.0, '#D98A5A', (1.1, .6, .3)); bola(0, 0, -1.1, .85, W, (1, 1, .9)); caja(0, -.1, -.45, .32, .9, .8, N, .06, (0, 0, 0)); cil(.25, -.4, .05, .24, 1.6, PL, .06, (30, 30, 0)); random.seed(6); [estrella(x, .6, z, r, Y, .06) for x, z, r in ((-1.4, 1.2, .4), (-.3, 1.6, .28), (1.4, 1.5, .34), (-1.7, .1, .22), (1.7, .5, .2))]
@d
def la_glaciar():
    bola(0, 0, -1.6, 2.0, B, (1.1, .7, .2), brillo=.1); random.seed(4); [caja(-1.4 + i * .47, .3, -.5 + (i % 3) * .16, .5, .8, 1.9 + (i % 3) * .35, '#CDEFFF' if i % 2 else '#9FDCF7', .1, (0, random.uniform(-7, 7), 0), brillo=.12) for i in range(7)]
    pon(lambda: (bola(0, 0, 0, .7, N, (1, .9, 1.35)), bola(0, -.3, -.1, .52, W, (1, .7, 1.4)), ojos(0, -.62, .45, .2, .1, 'ok'), cil(0, -.75, .25, .13, .3, O, .02, (90, 0, 0), r2=.02), bola(-.25, -.4, -.95, .2, O, (1, 1.3, .5)), bola(.25, -.4, -.95, .2, O, (1, 1.3, .5))), dx=.7, dy=-1.1, dz=-.9, k=.75)
@d
def la_carnaval():
    bola(0, 0, -.3, 1.0, '#F2B48C', (.95, .9, 1.05)); [bola(math.cos(a) * 1.45, .3, -.1 + math.sin(a) * 1.55, .42, c, (.62, .3, 1.45), (0, 90 - math.degrees(a), 0)) for a, c in zip([math.pi * k / 8 for k in range(9)], (R, O, Y, G, T, B, V, K, R))]; caja(0, -.55, .15, 1.75, .6, .4, Y, .16); estrella(0, -.95, .42, .3, K, .1); ojos(0, -.92, -.15, .34, .15, 'feliz'); boca(0, -.95, -.6, .3, 'feliz', abierta=True); [bola(s * .95, -.2, -.95, .2, Y) for s in (-1, 1)]
def puerto(noche):
    s, a1, a2, h = ('#2A2F78', '#26407E', '#355CA8', '#6E63B0') if noche else ('#A9DDF7', '#5DB8F5', '#8FD3FF', '#F3D9A4')
    caja(0, 14, 3, 60, .4, 30, s, .01, brillo=.95, luz=0 if noche else .45); caja(0, 6, -5.2, 60, 12, 3.2, a1, .1, brillo=.12); [bola(-12 + i * 2.7 + (j % 2) * 1.2, 5 - j, -3.7 - j * .35, .6, a2, (1.8, .3, .12)) for i in range(10) for j in range(2)]
    [isl(x, z, k, *CI[c], y=9) for x, z, k, c in ((-8.5, .2, .9, 3), (-3.6, 1.2, .6, 0), (4.0, 1.0, .62, 5), (9.0, .1, .95, 2))]
    caja(0, -3, -6.2, 50, 12, 1.6, h, .1, brillo=.85); [caja(-13 + i * 1.15, -1.3, -5.36, 1.0, 5.4, .16, '#C98B4E' if not noche else '#8A6FB0', .05) for i in range(24)]
    [(cil(x, 1.0, -4.5, .3, 1.8, M, .08), cil(x, 1.0, -3.55, .34, .2, W, .06)) for x in (-10.5, -6.8, 6.8, 10.5)]; [tubo([(x, 1.0, -4.0), (x + 1.85, 1.0, -4.45), (x + 3.7, 1.0, -4.0)], .08, W) for x in (-10.5, 6.8)]
    cil(-11.6, 4, -1.4, .9, 5.2, W, .1, r2=.6); [cil(-11.6, 4, z, r, .8, R, .04, r2=r - .05) for z, r in ((-2.4, .84), (-.4, .72))]; cil(-11.6, 4, 1.45, .62, .7, Y, .05, luz=2 if noche else .5); cil(-11.6, 4, 2.1, .8, .6, R, .04, r2=.05)
    bola(9.6, 12, 5.2, .95, '#FFF3B8' if noche else Y, (1, .3, 1), luz=1.2); random.seed(5)
    if noche: [bola(random.uniform(-13, 13), 12, random.uniform(2, 7), random.uniform(.04, .1), W, luz=3) for _ in range(40)]
    else: [bola(x + dx, 10, z + dz, r, W, (1, .4, .8)) for x, z in ((-5, 5.3), (4.5, 4.9)) for dx, dz, r in ((-.9, 0, .55), (0, .25, .8), (.9, 0, .6))]
D.pop('helado_mano')
def todos():
    for p in POSES: yield 'pat-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'pat-{p}-b'
    yield from (*D, 'fondo-puerto-peque', 'fondo-puerto-teen')
ALTO = {'enchufe': 4.2, 'toma': 3.4, 'bombi_off': 4.4, 'bombi_on': 5.2, 'chispazo': 4.8, 'q_con': 4.8, 'q_en': 4.0, 'q_a': 3.7, 'billete': 4.5, 'billete_sin': 4.5, 'pala': 4.4, 'eco_billete': 5.7, 'vater_bus': 5.6, 'viaje_todos': 6.0, 'la_estrellas': 4.8, 'la_carnaval': 4.6}
CZ = {'enchufe': -.1, 'bombi_on': .3, 'q_en': -.2, 'eco_billete': .1, 'viaje_todos': 0, 'la_machu': .1, 'la_carnaval': .1, 'la_palmera': 0, 'la_perezoso': .3, 'la_cafe': .1}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('pat-'): p = m[4:]; pat(p, ab); render(f, 460, 520, 5.6, (.05, 0, -.1), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): puerto(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        elif m in ('escaparate', 'cristal'): D[m](); render(f, 640, 560, 4.9, (0, 0, .15), 8, 0, ms)
        elif m == 'mapa_la': D[m](); render(f, 700, 860, 8.4, (.05, 0, .05), 16, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, CZ.get(m, 0)), {'la_cafe': 24, 'la_machu': 22, 'q_en': 14}.get(m, 10), 0 if m in ('enchufe', 'toma', 'chispazo', 'billete', 'billete_sin', 'pala', 'q_a', 'q_con', 'eco_billete', 'viaje_todos', 'bombi_on', 'bombi_off', 'la_carnaval') else -14, ms)
        print('hecho', n, flush=True)
