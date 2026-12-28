"""Unidad «Ropa, tiempo y estaciones»: Lola la oveja friolera, su ropa, el tiempo y las cuatro estaciones.
Uso: python ropa.py CARPETA [nombres… | i/n]
La muñeca de vestir (ve_base) y sus prendas (ve_PRENDA_COLOR) usan la misma cámara: en la web se ponen una encima de otra."""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import bpy
from personajes import ojos, boca
from iconos import estrella
from heroes import cara, miembros, POSES, pelo, R, G, B, Y, O, K, V, T, N, W, M, eco
GR, CR, AB, FA = '#C9D3E3', '#5A4B66', '#2E9BD6', '#F3D3C0'
def cabeza(p, ab, boina=True):
    bola(0, -.15, .75, 1.08, FA, (1, .92, 1)); [bola(s * .78, -.98, .5, .19, '#FF9FB0', (1, .4, .7)) for s in (-1, 1)]; cara(p, ab, -1.16, .9, .42, .24, -.52, .24)
    pelo(1.02, W, 90, .12, 1.12, (1.12, .95, .78)); [bola(s * .62, -.72, 1.6, .3, W) for s in (-1, 1)]; [bola(x, -.85, 1.72, .32, W) for x in (-.25, .25)]
    for s in (-1, 1): bola(s * 1.28, -.2, .85, .42, CR, (1.35, .5, .62), (0, s * 28, 0)); bola(s * 1.3, -.36, .83, .25, '#C98BA0', (1.3, .4, .55), (0, s * 28, 0))
    if boina: bola(.1, -.2, 2.12, .78, V, (1.2, 1, .42), (0, 10, 0)); cil(.18, -.2, 2.5, .07, .25, V, .02)
def bufanda(c=R):
    aro(0, -.12, -.15, .82, .25, c, (8, 0, 0)); caja(.5, -1.12, -.72, .46, .2, 1.05, c, .08, (0, -8, 0)); [caja(.5 + .03 * i, -1.24, -.6 - i * .28, .46, .06, .12, Y, .02, (0, -8, 0)) for i in range(2)]
def lola(p, ab=False, abrigo=True, buf=True):
    bola(0, .05, -1.05, 1.0, W, (1, .92, .95)); pelo(.98, W, 130, .05, -1.05)
    if abrigo:
        cil(0, .05, -1.12, 1.32, 1.55, AB, .2, r2=.98); caja(0, -1.05, -1.15, .5, .5, 1.5, W, .15, (-12, 0, 0)); [bola(.38, -1.22 + i * .09, -1.45 + i * .45, .1, Y) for i in range(3)]; [caja(s * .85, -1.0, -1.4, .5, .2, .4, '#1F78AC', .08, (-10, 0, s * 30)) for s in (-1, 1)]
        for i in range(16): a = i / 16 * 6.283; bola(math.cos(a) * 1.3, .05 + math.sin(a) * 1.3, -1.85, .23, W)
    miembros(p, AB if abrigo else W, CR if not abrigo else Y, 1.0, -.6, K, -1.55, .5)
    if buf: bufanda()
    cabeza(p, ab)
D = {}
def d(f): D[f.__name__] = f; return f
# ── prendas sueltas
@d
def ro_abrigo():
    cil(0, 0, -.35, 1.5, 2.9, AB, .25, r2=1.05); [tubo([(s * .95, 0, .85), (s * 1.75, -.1, .1), (s * 1.95, -.2, -.85)], .38, AB) for s in (-1, 1)]; [aro(s * 1.95, -.2, -.95, .3, .16, W, (0, s * -10, 0)) for s in (-1, 1)]
    caja(0, -1.25, -.4, .14, .5, 2.7, '#1F78AC', .05, (-9, 0, 0)); [bola(.28, -1.32 + i * .1, -1.2 + i * .62, .13, Y) for i in range(4)]; aro(0, -.05, 1.12, .78, .3, W, (10, 0, 0)); [caja(s * .85, -1.12, -.9, .62, .25, .5, '#1F78AC', .08, (-9, 0, s * 26)) for s in (-1, 1)]
@d
def ro_bufanda(): aro(0, 0, .75, 1.2, .42, R, (62, 0, 0)); caja(.75, -.75, -.9, .85, .3, 2.1, R, .12, (0, -10, 0)); caja(-.1, -.65, -.65, .8, .3, 1.6, '#C22F3B', .12, (0, 8, 0)); [caja(.72 + i * .09, -.93, -.6 - i * .5, .85, .06, .2, Y, .03, (0, -10, 0)) for i in range(3)]; [tubo([(.68 + i * .2, -.75, -1.9), (.72 + i * .22, -.75, -2.2)], .06, Y) for i in range(4)]
@d
def ro_botas():
    for x, y in ((-.95, .3), (.75, -.3)): cil(x, y, .35, .58, 1.9, Y, .1); bola(x + .35, y - .1, -.95, .66, Y, (1.35, .95, .75)); caja(x + .2, y, -1.38, 2.0, 1.1, .22, O, .1); aro(x, y, 1.28, .52, .13, O)
@d
def ro_guantes():
    for s in (-1, 1): bola(s * 1.05, 0, .35, .85, G, (.95, .5, 1.1)); bola(s * .32, -.1, .15, .36, G, (.8, .8, 1.3), (0, s * 38, 0)); cil(s * 1.05, 0, -.75, .55, .7, '#1D8A50', .1); aro(s * 1.05, 0, -.45, .55, .09, W); estrella(s * 1.05, -.45, .45, .3, W, .06)
@d
def ro_pantalon(): caja(0, 0, 1.15, 2.4, 1.0, .75, B, .18); [tubo([(s * .6, 0, 1.0), (s * .72, 0, -.4), (s * .82, 0, -1.75)], .56, B) for s in (-1, 1)]; caja(0, -.1, 1.45, 2.5, 1.05, .22, M, .06); caja(0, -.65, 1.45, .4, .1, .3, Y, .05); [caja(s * .7, -.55, .85, .55, .1, .45, '#1D4FA8', .05) for s in (-1, 1)]; [aro(s * .82, 0, -1.75, .54, .1, '#1D4FA8') for s in (-1, 1)]
@d
def ro_falda():
    cil(0, 0, -.1, 1.9, 2.2, K, .12, r2=.9); cil(0, 0, 1.1, .95, .3, V, .08); [bola(math.sin(a) * (1.75 - .3 * h), -math.cos(a) * (1.75 - .3 * h), -.75 + h * .75, .17, W, (1, 1, 1)) for h in (0, 1) for a in (-1.1 + h * .3, -.5 + h * .3, .1 + h * .3, .7 + h * .3)]; [bola(math.cos(a) * 1.9, math.sin(a) * 1.9, -1.15, .2, V) for a in [k * math.pi / 11 for k in range(22)]]
@d
def ro_vestido(): cil(0, 0, -.8, 1.75, 2.2, V, .12, r2=.7); cil(0, 0, .85, .78, 1.3, V, .15, r2=.85); [bola(s * .95, 0, 1.25, .42, V) for s in (-1, 1)]; aro(0, 0, .25, .72, .14, Y); aro(0, -.05, 1.5, .5, .13, W); [estrella(x, -1.35 + abs(z + 1) * .2, z, .24, Y, .05) for x, z in ((-.8, -1.2), (0, -.7), (.8, -1.25))]
@d
def ro_jersey():
    cil(0, 0, -.2, 1.3, 2.3, G, .3, r2=1.05); [tubo([(s * .95, 0, .7), (s * 1.6, -.1, 0), (s * 1.75, -.2, -.95)], .4, G) for s in (-1, 1)]; [aro(0, 0, z, r, .1, W) for z, r in ((-.65, 1.27), (.15, 1.17))]; aro(0, 0, -1.25, 1.24, .17, '#1D8A50'); [aro(s * 1.76, -.2, -1.05, .33, .13, '#1D8A50') for s in (-1, 1)]; cil(0, -.02, 1.05, .6, .4, '#1D8A50', .1); [bola(.0 + x, -1.25, -.25, .13, R) for x in (-.6, 0, .6)]
@d
def ro_banador(): caja(0, 0, .8, 2.7, 1.1, .5, '#FF7A3D', .15); [cil(s * .68, 0, -.15, .85, 1.6, '#FF7A3D', .14, r2=.7) for s in (-1, 1)]; [bola(x, -.85, z, .2, Y, (1, .3, 1)) for x, z in ((-.9, .1), (-.4, -.55), (.45, .15), (1.0, -.45))]; [tubo([(s * .05, -.6, .8), (s * .35, -.75, .4), (s * .3, -.85, .05)], .06, W) for s in (-1, 1)]
@d
def ro_gafas(): [cil(s * .95, 0, 0, .85, .25, N, .1, (90, 0, 0)) for s in (-1, 1)]; [cil(s * .95, -.12, 0, .68, .12, V, .05, (90, 0, 0)) for s in (-1, 1)]; [caja(s * .95 - .22, -.21, .22, .3, .04, .14, W, .02, (0, -30, 0), luz=.4) for s in (-1, 1)]; tubo([(-.25, 0, .15), (0, 0, .3), (.25, 0, .15)], .1, N); [tubo([(s * 1.75, 0, .15), (s * 1.95, .8, .2), (s * 1.9, 1.5, -.1)], .09, N) for s in (-1, 1)]
@d
def ro_paraguas():
    cil(0, 0, .55, 2.05, .75, R, .1, r2=1.6); cil(0, 0, 1.1, 1.62, .5, R, .12, r2=1.05); cil(0, 0, 1.5, 1.07, .4, R, .12, r2=.25); [bola(math.cos(a) * 1.8, math.sin(a) * 1.8, .25, .36, (W, Y)[k % 2], (1, 1, .75)) for k, a in enumerate([k * math.pi / 6 for k in range(12)])]
    tubo([(0, 0, .3), (0, 0, -1.7)], .09, M); tubo([(0, 0, -1.6), (0, 0, -2.0), (.3, 0, -2.15), (.55, 0, -1.9)], .12, Y); cil(0, 0, 2.0, .07, .4, Y, .02)
@d
def ro_chanclas():
    for x, y, g in ((-.85, .35, 8), (.85, -.35, -8)): caja(x, y, -.3, 1.1, 2.6, .28, T, .13, (0, 0, g)); caja(x, y, -.46, 1.12, 2.62, .12, W, .05, (0, 0, g)); [tubo([(x + .05, y - .75, -.1), (x + s * .3, y - .3, .25), (x + s * .5, y + .3, -.1)], .1, R) for s in (-1, 1)]; bola(x + .05, y - .7, .02, .17, Y)
@d
def ro_todo():
    for i, (c, w) in enumerate(((AB, 1.9), (R, 1.7), (G, 1.75), (Y, 1.5), (K, 1.6), (V, 1.35), (O, 1.2))): caja((-1) ** i * .1, 0, -1.6 + i * .42, w * 1.5, 1.6, .4, c, .19, (0, (-1) ** i * 3, 0))
    bola(.1, -.1, 1.75, .85, R, (1.1, 1, .8)); aro(.1, -.1, 1.35, .85, .2, W); bola(.1, -.1, 2.45, .28, W)
# ── el tiempo
@d
def ti_sol(): bola(0, 0, 0, 1.15, Y, luz=.25); ojos(0, -1.08, .15, .38, .2, 'feliz'); boca(0, -1.13, -.3, .3, 'feliz', abierta=True); [caja(math.cos(a) * 1.75, .1, math.sin(a) * 1.75, .75, .3, .34, O, .14, (0, -math.degrees(a), 0)) for a in [k * math.pi / 5 for k in range(10)]]
def _nube(c, z=0, k=1, y=0): [bola(x * k, y, z + h * k, r * k, c) for x, h, r in ((-1.15, -.15, .75), (0, .25, 1.05), (1.15, -.1, .8), (.5, -.35, .75), (-.5, -.35, .75))]
@d
def ti_calor(): D['ti_sol'](); tubo([(1.0, -1.1, -.2), (1.15, -1.2, -.5)], .14, '#8FD3FF'); bola(1.15, -1.2, -.6, .2, '#8FD3FF'); [caja(s * .42, -1.32, .2, .7, .1, .42, N, .05) for s in (-1, 1)]; caja(0, -1.32, .28, .3, .1, .1, N, .03); [tubo([(x, -.4, -2.3), (x + .16, -.4, -2.0), (x - .16, -.4, -1.7), (x, -.4, -1.4)], .08, R) for x in (-1.2, 0, 1.2)]
@d
def ti_viento():
    _nube('#DCE9F7', .35, 1); [bola(s * .42, -1.0, .6, .14, N) for s in (-1, 1)]; bola(0, -1.15, .05, .3, '#7D8FB3', (1, .6, 1)); [bola(s * .85, -.85, .2, .3, '#FF9FB0', (1, .4, .8)) for s in (-1, 1)]
    for z, x, l in ((-1.0, -.6, 2.4), (-1.5, .2, 2.0), (-1.95, -.8, 1.6)): tubo([(x - l / 2, -.3, z), (x + l / 4, -.3, z), (x + l * .75, -.3, z + .05), (x + l * .75, -.3, z + .45), (x + l * .5, -.3, z + .38)], .1, '#7FB4E8')
def _copo(x, z, r, c=W):
    for g in (0, 60, 120): caja(x, -.4, z, r * 2, .14, r * .3, c, .05, (0, g, 0), luz=.3)
    bola(x, -.5, z, r * .3, '#8FD3FF')
@d
def ti_nieve(): _nube('#C3D6EC', .75, 1); ojos(0, -.95, .95, .38, .19, 'ok'); boca(0, -1.02, .55, .2, 'feliz'); [_copo(x, z, r, '#9FD4FF') for x, z, r in ((-1.2, -.75, .36), (0, -1.0, .42), (1.2, -.75, .36), (-.6, -1.75, .4), (.65, -1.8, .36))]
@d
def ti_tormenta(): _nube('#7C89A8', .65, 1); ojos(0, -.95, .85, .4, .2, 'mal'); boca(0, -1.02, .42, .24, 'mal'); [caja(x, -.5, z, .42, .3, 1.0, Y, .06, (0, g, 0), luz=.6) for x, z, g in ((-.05, -.75, 25), (.15, -1.35, -50), (.1, -1.95, 25))]; [bola(x, -.3, z, .15, '#58B9FF', (.8, .8, 1.5)) for x, z in ((-1.2, -.9), (1.2, -.9), (-.9, -1.7), (1.3, -1.7))]
@d
def ti_nublado(): _nube('#A9B7CC', .35, 1.15); _nube('#D3DEEC', -.45, .85, -.7); ojos(0, -1.62, -.25, .32, .17, 'piensa'); boca(0, -1.65, -.6, .16, 'piensa')
@d
def ti_arcoiris(): [aro(0, 0, -1.1, 2.15 - i * .27, .15, c, (90, 0, 0)) for i, c in enumerate((R, O, Y, G, B, V))]; caja(0, 0, -2.45, 5, 3, 2.7, W, .01).is_holdout = True; [[bola(s * 1.45 + x, -.3, -1.05 + z, r, W) for x, z, r in ((-.4, 0, .4), (0, .15, .5), (.4, 0, .4))] for s in (-1, 1)]
# ── un árbol y cuatro estaciones
def _arb(hojas, suelo, nieve=False):
    cil(0, 0, -1.75, 2.0, .35, suelo, .16); tubo([(0, 0, -1.6), (.05, 0, -.5), (0, 0, .4)], .26, M); [tubo([(0, 0, -.3), (s * .5, 0, .2), (s * .85, 0, .7)], .16, M) for s in (-1, 1)]; [bola(x, y, z, r, c) for x, y, z, r, c in hojas]
P5 = ((-.9, 0, .75, .72), (.9, 0, .75, .72), (0, .1, 1.35, .92), (0, -.35, .7, .72))
@d
def es_primavera(): _arb([(*q, '#7ED67A') for q in P5], '#8FDB7C'); [bola(x, y, z, .17, c) for x, y, z, c in ((-1.0, -.7, .9, K), (.5, -.85, 1.7, W), (.95, -.7, .6, K), (-.3, -1.05, .75, W), (-.45, -.8, 1.6, K), (.35, -1.05, .45, K))]; [(tubo([(x, -1.2, -1.6), (x, -1.2, -1.25)], .05, G), bola(x, -1.2, -1.1, .2, c), bola(x, -1.38, -1.1, .09, Y)) for x, c in ((-1.2, R), (1.1, V), (.5, K))]
@d
def es_verano(): _arb([(*q, '#2FA968') for q in P5], '#F4D58A'); bola(1.55, .4, 2.1, .5, Y, luz=.6); [bola(x, y, z, .2, R) for x, y, z in ((-.95, -.7, .75), (.4, -.95, 1.1), (.95, -.7, .95))]; bola(-1.1, -1.2, -1.3, .42, W); [aro(-1.1, -1.2, -1.3, .42, .06, c, g) for c, g in ((R, (90, 0, 0)), (B, (0, 40, 0)))]; caja(1.1, -1.2, -1.5, 1.1, .8, .1, T, .04, (0, 0, 12))
@d
def es_otono(): _arb([(*q, c) for q, c in zip(P5, (O, '#E8A33A', '#D9622B', O))], '#C98B4E'); [caja(x, -1.0 + (i % 2) * .3, z, .3, .08, .24, (O, R, Y)[i % 3], .05, (20 * i, 30 * i, 0)) for i, (x, z) in enumerate(((-1.5, -.2), (1.4, -.6), (-1.0, -1.45), (.6, -1.4), (1.3, -1.45), (-.4, -1.35), (-1.6, -.9), (.9, .0)))]
@d
def es_invierno(): _arb([], W); [bola(x, y, z, r, W) for x, y, z, r in ((0, 0, .55, .32), (-.95, 0, .85, .26), (.95, 0, .85, .26))]; [bola(1.15, -.9, z, r, W) for z, r in ((-1.25, .5), (-.55, .36))]; cil(1.15, -1.3, -.55, .06, .35, O, .01, (90, 0, 0), r2=.01); [bola(1.15 + s * .13, -1.22, -.42, .05, N) for s in (-1, 1)]; cil(1.15, -.9, -.18, .3, .06, N, .02); cil(1.15, -.9, -.0, .2, .3, N, .03); [_copo(x, z, .2, '#9FD4FF') for x, z in ((-1.5, 1.6), (-.5, 2.0), (.6, 1.6), (1.5, 1.9), (-1.6, .2))]
# ── sitios
@d
def zo_playa(): cil(0, 0, -1.4, 2.1, .4, '#F4D58A', .18); caja(0, 1.1, -1.25, 3.4, 1.4, .3, '#58C4F0', .14); tubo([(-.9, .2, -1.2), (-.7, .2, 0), (-.2, .2, 1.0)], .19, M); [bola(-.2 + math.cos(a) * .75, .2, 1.05 + math.sin(a) * .35, .6, G, (1.2, .5, .3), (0, -math.degrees(a) * .6, 0)) for a in (.1, 1.2, 2.0, 3.0)]; [bola(x, 0, .9, .17, M) for x in (-.35, .0)]; tubo([(1.0, -.4, -1.2), (1.1, -.4, .3)], .07, W); cil(1.1, -.4, .3, 1.0, .5, R, .05, r2=.1); caja(1.0, -1.1, -1.15, 1.1, .6, .1, T, .04)
@d
def zo_monte(): cil(0, 0, -1.45, 2.1, .4, '#8FDB7C', .18); cil(-.55, .2, .1, 1.4, 2.9, '#8792AB', .1, r2=.08); cil(-.55, .2, 1.08, .66, 1.05, W, .05, r2=.06); cil(.95, 0, -.4, 1.0, 1.9, '#6F7B96', .1, r2=.06); cil(.95, 0, .24, .47, .72, W, .04, r2=.04); [(cil(x, -1.1, -1.0, .06, .4, M, .01), cil(x, -1.1, -.55, .3, .8, G, .03, r2=.02)) for x in (-1.2, .1, 1.3)]
@d
def zo_bosque(): cil(0, 0, -1.45, 2.1, .4, '#6CC46A', .18); [(cil(x, y, -1.0, .14, .7, M, .02), cil(x, y, -.2, .8 * k, 1.2 * k, c, .06, r2=.1), cil(x, y, .5 * k, .6 * k, 1.1 * k, c, .06, r2=.05)) for x, y, k, c in ((-1.1, .3, 1, G), (.1, .6, 1.35, '#2FA968'), (1.2, .2, 1.05, G), (-.4, -.8, .8, '#2FA968'), (.75, -.8, .75, G))]; cil(-1.35, -1.0, -1.15, .1, .3, W, .02); bola(-1.35, -1.0, -.95, .24, R, (1, 1, .7))
@d
def zo_pueblo(): cil(0, 0, -1.45, 2.1, .4, '#8FDB7C', .18); [(caja(x, y, -1.25 + h / 2, 1.0, .9, h, c, .08), cil(x, y, -1.25 + h + .35, .85, .75, t, .05, (0, 0, 45), r2=.06), caja(x, y - .47, -1.0, .3, .06, .5, M, .03), caja(x, y - .47, -1.45 + h, .32, .06, .3, Y, .03, luz=.4)) for x, y, h, c, t in ((-1.05, 0, 1.3, W, R), (.05, .4, 2.0, '#FFE3B0', B), (1.1, -.1, 1.45, '#FFC8D6', V))]
# ── la maleta y la historia
def _maleta(abre):
    c = '#E0637F'
    if not abre: caja(0, 0, -.2, 3.6, 1.3, 2.5, c, .3); [caja(x, -.02, -.2, .3, 1.36, 2.54, '#A83E58', .1) for x in (-1.0, 1.0)]; tubo([(-.6, 0, 1.0), (-.5, 0, 1.6), (.5, 0, 1.6), (.6, 0, 1.0)], .14, N); [caja(x, -.72, .2, .4, .12, .3, Y, .05) for x in (-1.0, 1.0)]; estrella(0, -.7, -.3, .55, Y, .08); [cil(x, 0, -1.55, .2, .5, N, .05, (90, 0, 0)) for x in (-1.3, 1.3)]
    else: caja(0, 0, -.95, 3.8, 2.4, .9, c, .22); caja(0, -.02, -.52, 3.4, 2.0, .12, '#7A2A40', .05); caja(0, 1.25, .75, 3.8, .55, 2.5, c, .22, (-10, 0, 0)); caja(0, .98, .75, 3.3, .1, 2.0, '#FFB3C4', .1, (-10, 0, 0)); [caja(x, -1.22, -.9, .35, .1, .35, Y, .05) for x in (-1.1, 1.1)]; tubo([(-.5, -1.25, -.75), (-.4, -1.5, -.75), (.4, -1.5, -.75), (.5, -1.25, -.75)], .1, N)
@d
def ma_abierta(): _maleta(1)
@d
def ma_cerrada(): _maleta(0)
@d
def ma_llena(): _maleta(1); [caja(x, y, z, .95, .8, .5, c, .18, (0, g, 0)) for x, y, z, c, g in ((-1.1, 0, -.3, B, 8), (0, -.1, -.2, Y, -6), (1.1, 0, -.3, G, 5), (-.5, -.2, .2, R, -9), (.6, -.1, .22, V, 8), (0, 0, .6, O, 3))]
@d
def ar_locos():
    """el armario donde es invierno y verano a la vez"""
    caja(0, .2, 0, 3.2, 1.3, 3.9, '#B57BE0', .14); caja(0, .15, 2.1, 3.5, 1.5, .25, '#8E55C2', .08); caja(-.72, -.44, .02, 1.4, .1, 3.6, '#BFE6FF', .05); caja(.72, -.44, .02, 1.4, .1, 3.6, '#FFD98A', .05); caja(0, -.5, 0, .12, .2, 3.6, '#8E55C2', .04)
    [caja(s * 2.1, -1.0, .02, 1.3, .15, 3.6, '#CFA3F0', .08, (0, 0, s * 38)) for s in (-1, 1)]; [_copo(x, z, .22, W) for x, z in ((-1.0, 1.3), (-.5, .7), (-1.0, .1), (-.5, -.5))]; bola(-.75, -.6, -1.35, .55, W, (1.1, .5, .8)); bola(.75, -.6, 1.05, .42, Y, luz=.5); [caja(.75 + math.cos(a) * .62, -.6, 1.05 + math.sin(a) * .62, .24, .1, .12, O, .04, (0, -math.degrees(a), 0)) for a in [k * math.pi / 4 for k in range(8)]]; caja(.75, -.65, -1.5, 1.2, .5, .4, '#F4D58A', .12); bola(.55, -.8, -1.1, .3, R); tubo([(1.05, -.7, -1.3), (1.05, -.7, -.3)], .05, W); cil(1.05, -.7, -.3, .5, .3, T, .03, r2=.05)
@d
def cal(): caja(0, 0, -.2, 3.0, .35, 3.1, W, .16); caja(0, -.05, 1.15, 3.05, .4, .75, R, .12); [cil(x, -.1, 1.6, .11, .6, GR, .04) for x in (-.8, .8)]; [caja(-1.0 + (i % 4) * .67, -.2, .3 - (i // 4) * .6, .45, .06, .4, (K, Y, G, B, V, O, T, R)[i % 8], .06) for i in range(12)]
@d
def cabina(): caja(0, 0, -.4, 2.6, 1.6, 1.5, W, .4); caja(0, -.05, -.75, 2.65, 1.65, .5, R, .2); cil(0, 0, 1.5, 1.6, .6, R, .08, r2=.3); [cil(s * 1.05, 0, .75, .08, 1.4, GR, .02) for s in (-1, 1)]; aro(0, 0, 2.05, .3, .1, Y, (90, 0, 0))
@d
def regalo(): caja(0, 0, -.45, 2.6, 2.2, 2.1, V, .14); caja(0, 0, .75, 2.85, 2.45, .5, '#B08BFF', .12); caja(0, -.02, -.1, .45, 2.5, 2.3, Y, .06); [aro(s * .42, -.1, 1.4, .36, .15, Y, (90, s * 24, 0)) for s in (-1, 1)]; bola(0, -.15, 1.15, .24, O)
@d
def huellas(): cil(0, 0, 0, 2.3, .3, W, .14); [[bola(x, y, .16, .24, '#9CC4EA', (1, 1, .2)), *[bola(x + k * .17, y + .3, .16, .09, '#9CC4EA', (1, 1, .2)) for k in (-1, 0, 1)]] for x, y in ((-.7, -1.4), (.1, -.7), (-.6, 0), (.25, .65), (-.45, 1.3))]
@d
def eco_bufanda():
    eco('feliz'); aro(0, -.05, -.28, 1.2, .27, R, (6, 0, 0)); caja(.75, -1.32, -.85, .55, .2, 1.1, R, .08, (0, -8, 0)); [caja(.75 + .03 * i, -1.44, -.7 - i * .3, .55, .06, .13, Y, .02, (0, -8, 0)) for i in range(2)]
@d
def lola_dos():
    lola('hola'); [(tubo([(s * .4, -.2, 2.3), (s * .6, -.2, 3.0)], .08, '#8FA8FF'), bola(s * .62, -.2, 3.05, .22, K if s > 0 else Y)) for s in (-1, 1)]
@d
def lola_sin(): lola('feliz', False, False, False)
# ── la muñeca de vestir: la ropa se dibuja con el cuerpo «recortado» para que encaje encima
C3 = {'rojo': R, 'azul': B, 'amarillo': Y}
OSC = {'rojo': '#A8222E', 'azul': '#1D4FA8', 'amarillo': '#D99A12'}
def base():
    bola(0, .05, -.75, .95, W, (1, .9, 1)); pelo(.92, W, 110, .05, -.75, (1, .85, 1)); [tubo([(s * .42, 0, -1.5), (s * .45, 0, -2.6)], .2, CR) for s in (-1, 1)]; [bola(s * .48, -.18, -2.75, .28, CR, (1, 1.3, .7)) for s in (-1, 1)]
    for s in (-1, 1): tubo([(s * .85, 0, -.35), (s * 1.35, -.1, -.7), (s * 1.75, -.2, -1.2)], .19, CR); bola(s * 1.8, -.22, -1.28, .26, CR)
    cabeza('feliz', False, False)
def _mangas(c, r, corta=False):
    for s in (-1, 1): tubo([(s * .7, 0, -.15), (s * 1.15, -.06, -.5), (s * 1.35, -.1, -.75)] if corta else [(s * .7, 0, -.15), (s * 1.35, -.1, -.66), (s * 1.68, -.18, -1.1)], r, c)
def gorro(c, o): bola(0, -.1, 1.85, 1.2, c, (1.12, 1, .72)); aro(0, -.12, 1.62, 1.18, .24, W, (-6, 0, 0)); bola(0, -.1, 2.85, .32, W)
def gorra(c, o): bola(0, -.1, 1.9, 1.15, c, (1.08, 1, .7)); bola(0, -1.45, 1.55, .82, o, (1.25, 1, .14), (30, 0, 0)); bola(0, -.1, 2.72, .13, Y)
def gafas(c, o): [cil(s * .43, -1.42, .92, .36, .12, c, .05, (90, 0, 0)) for s in (-1, 1)]; [cil(s * .43, -1.5, .92, .27, .06, N, .03, (90, 0, 0)) for s in (-1, 1)]; caja(0, -1.42, .98, .25, .1, .1, c, .03); [tubo([(s * .78, -1.35, .98), (s * 1.05, -.6, 1.0)], .06, c) for s in (-1, 1)]
def bufa(c, o): aro(0, -.12, -.08, .8, .26, c, (8, 0, 0)); caja(.45, -1.16, -.72, .46, .2, 1.15, c, .08, (0, -8, 0)); [caja(.45 + .03 * i, -1.28, -.6 - i * .28, .46, .06, .12, W, .02, (0, -8, 0)) for i in range(2)]
def camiseta(c, o): cil(0, .03, -.82, 1.13, 1.45, c, .16, r2=1.0); _mangas(c, .36, True); estrella(0, -1.12, -.8, .34, W, .08)
def abrigo(c, o): cil(0, .03, -1.05, 1.4, 1.95, c, .2, r2=1.08); _mangas(c, .37); caja(0, -1.28, -1.1, .1, .12, 1.8, o, .03, (-9, 0, 0)); [bola(.24, -1.33 + i * .07, -1.7 + i * .5, .11, W) for i in range(3)]; aro(0, 0, -.12, .92, .27, W, (6, 0, 0)); [caja(s * .8, -1.1, -1.45, .5, .2, .36, o, .06, (-9, 0, s * 30)) for s in (-1, 1)]
def pantalon(c, o): cil(0, .03, -1.45, 1.02, .55, c, .16); [tubo([(s * .42, 0, -1.55), (s * .47, 0, -2.42)], .39, c) for s in (-1, 1)]; [aro(s * .47, 0, -2.42, .36, .08, o) for s in (-1, 1)]
def falda(c, o): cil(0, .03, -1.6, 1.55, .95, c, .1, r2=.98); aro(0, .03, -2.02, 1.5, .11, o); [bola(math.sin(a) * 1.3, -math.cos(a) * 1.3, -1.65, .13, W) for a in (-.9, -.3, .3, .9)]
def botas(c, o): [(cil(s * .46, 0, -2.4, .37, .85, c, .08), bola(s * .5, -.3, -2.75, .4, c, (1, 1.35, .72)), aro(s * .46, 0, -2.0, .34, .1, o)) for s in (-1, 1)]
def guantes(c, o): [(bola(s * 1.82, -.24, -1.32, .4, c), aro(s * 1.68, -.18, -1.08, .25, .11, o, (0, s * -40, 0))) for s in (-1, 1)]
def paraguas(c, o): tubo([(1.78, -.45, -1.6), (1.78, -.45, 1.75)], .07, M); cil(1.72, -.45, 1.95, .98, .7, c, .08, r2=.1); [bola(1.72 + math.cos(a) * .9, -.45 + math.sin(a) * .9, 1.62, .14, o) for a in [k * math.pi / 5 for k in range(10)]]
VE = {f.__name__: f for f in (gorro, gorra, gafas, bufa, camiseta, abrigo, pantalon, falda, botas, guantes, paraguas)}
def prenda(n, c):
    base()
    for o in bpy.data.objects: o.is_holdout = True
    VE[n](C3[c], OSC[c])
def todos():
    for p in POSES: yield 'lol-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'lol-{p}-b'
    yield from D; yield 've_base'
    for v in VE:
        for c in C3: yield f've_{v}_{c}'
ALTO = {'ro_abrigo': 5.0, 'ro_botas': 4.6, 'ro_guantes': 4.4, 'ro_gafas': 4.4, 'ro_paraguas': 5.4, 'ro_todo': 5.4, 'ti_sol': 4.7, 'ti_calor': 5.2, 'ti_viento': 5.0, 'ti_nieve': 5.0, 'ti_tormenta': 5.2, 'ti_arcoiris': 5.0, 'ma_abierta': 5.2, 'ma_llena': 5.2, 'ar_locos': 6.4, 'eco_bufanda': 5.6, 'huellas': 5.0, 'lola_dos': 7.0, 'lola_sin': 6.0, 'cabina': 4.8, 'ro_vestido': 5.0, 'es_verano': 5.4, 'es_invierno': 5.2, 'es_primavera': 5.2, 'es_otono': 5.2, 'zo_playa': 4.9, 'zo_monte': 4.8, 'zo_bosque': 4.9, 'zo_pueblo': 4.8}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('lol-'): p = m[4:]; lola(p, ab); render(f, 460, 520, 5.9, (.05, 0, .1), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        elif m == 've_base': base(); render(f, 460, 560, 6.6, (0, 0, .1), 5, 0, ms)
        elif m.startswith('ve_'): prenda(*m[3:].split('_')); render(f, 460, 560, 6.6, (0, 0, .1), 5, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, .5 if m == 'lola_dos' else 0 if m not in ('ro_todo', 'cabina') else .3), {'ro_chanclas': 42, 'huellas': 50, 'ma_abierta': 24, 'ma_llena': 24, 'regalo': 18, 'es_primavera': 14, 'es_verano': 14, 'es_otono': 14, 'es_invierno': 14, 'zo_playa': 24, 'zo_monte': 16, 'zo_bosque': 18, 'zo_pueblo': 18}.get(m, 8), 0 if m.startswith(('ti_', 'ar_', 'cal', 'ro_gafas', 'ro_guantes', 'eco', 'zo_', 'es_')) else -14, ms)
        print('hecho', n, flush=True)
