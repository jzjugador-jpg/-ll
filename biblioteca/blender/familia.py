"""Unidad «Mi familia y los animales»: Chispa, las personas de la familia, los animales y el álbum.
Uso: python familia.py CARPETA [nombres… | i/n]. Las fotos se montan al final con: python familia.py CARPETA fotos"""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from heroes import letra, cara, miembros, POSES, R, G, B, Y, O, K, V, T, N, W, M
C1, C2 = '#34B36B', '#8BE3AC'
def chi(p, ab=False, nombre=False):
    bola(0, 0, -.75, 1.15, C1, (1, .92, 1)); bola(0, -.45, -.8, .85, Y, (1, .85, 1.02))
    for i in range(3): caja(0, -1.12 - (.06 if i == 1 else 0), -.45 - i * .3, 1.0 - abs(i - 1) * .12, .1, .07, '#E8A400', .03)
    bola(0, 0, .85, 1.3, C1, (1.08, .95, .95)); bola(0, -.85, .4, .78, C2, (1.2, .75, .7))
    for s in (-1, 1):
        bola(s * .3, -1.42, .58, .08, N); bola(s * .95, -.98, .5, .17, '#FF9FB0', (1, .4, .7)); cil(s * .62, .1, 2.1, .23, .75, Y, rot=(0, s * 16, 0), r2=.03)
        for k, (dx, dz) in enumerate(((.55, .75), (.95, .25), (1.0, -.3))): tubo([(s * .75, .7, -.3), (s * (.75 + dx * .6), .75, -.2 + dz * .7), (s * (.75 + dx * 1.1), .8, -.25 + dz * 1.1)], .13, C1)
        bola(s * 1.25, .85, .02, .62, C2, (1, .15, .95), (0, s * 35, 0))
    for i in range(3): cil(0, .25 + i * .22, 2.12 - i * .28, .2, .5, O, rot=(-20 - i * 18, 0, 0), r2=.03)
    tubo([(.5, .5, -1.5), (1.4, .5, -1.8), (2.0, .4, -1.45)], .24, C1); cil(2.1, .4, -1.2, .3, .55, O, rot=(0, 25, 0), r2=.03)
    miembros(p, C1, C2, .95, -.45, O, -1.45, .4); cara(p, ab, -1.25, 1.18, .5, .24, -.95, .3); boca(0, -1.4, .2, .27, {'mareo': 'mal', 'baile1': 'feliz', 'baile2': 'feliz'}.get(p, p), abierta=ab)
    if nombre: album(0, -1.75, -.75, .42)
def album(x, y, z, k): caja(x, y, z, 3.4 * k, .3 * k, 2.4 * k, R, .1 * k); caja(x, y - .17 * k, z, 3.1 * k, .1 * k, 2.1 * k, W, .05 * k); caja(x, y - .24 * k, z, .1 * k, .06, 2.1 * k, '#D8DEEC', .02); [bola(x + s * .75 * k, y - .24 * k, z + (.08 if s > 0 else -.08) * k, .42 * k, K if s > 0 else O, (1, .3, 1)) for s in (-1, 1)]
D = {}
def d(f): D[f.__name__] = f; return f
# ── personas de verdad: busto, con un rasgo claro cada una
def gente(piel, ropa, pelo, corte, k=1, gafas=None, barba=None, extra=None):
    cil(0, 0, -1.5 * k, .95 * k, 1.2 * k, ropa, .35 * k, r2=.6 * k); bola(0, 0, -.98 * k, .5 * k, ropa, (1.3, 1, .6)); bola(0, 0, .25, 1.08, piel, (1, .95, 1.02))
    for s in (-1, 1): bola(s * 1.05, 0, .15, .2, piel); bola(s * .6, -.86, -.02, .15, '#FF9FB0', (1, .4, .7)); bola(s * .95 * k, -.05, -1.45 * k, .33 * k, ropa, (.8, .9, 1.5), (0, s * -12, 0))
    ojos(0, -1.0, .32, .37, .17, 'ok'); boca(0, -1.03, -.18, .22, 'feliz'); bola(0, -1.05, .1, .1, piel)
    if corte == 'corto': bola(0, .18, .52, 1.15, pelo, (1, .95, .88)); [bola(-.7 + i * .35, -.72 + abs(i - 2) * .06, .98 - abs(i - 2) * .06, .27, pelo) for i in range(5)]
    if corte == 'largo':
        bola(0, .2, .5, 1.17, pelo, (1.02, .95, .92)); [bola(-.62 + i * .42, -.76, 1.0 - abs(i - 1) * .05, .3, pelo) for i in range(4)]
        for s in (-1, 1): tubo([(s * .95, .15, .6), (s * 1.12, .1, -.2), (s * 1.0, .05, -.95)], .32, pelo)
    if corte == 'calvo': [bola(s * .98, .2, .35 + j * .25, .27, pelo) for s in (-1, 1) for j in (-1, 0, 1)]
    if corte == 'monyo': bola(0, .2, .52, 1.17, pelo, (1, .95, .9)); bola(0, .1, 1.72, .48, pelo); [bola(-.6 + i * .4, -.74, 1.0 - abs(i - 1.5) * .06, .29, pelo) for i in range(4)]
    if corte == 'coletas':
        bola(0, .2, .5, 1.15, pelo, (1, .95, .88)); [bola(-.6 + i * .4, -.76, .97 - abs(i - 1.5) * .05, .28, pelo) for i in range(4)]
        for s in (-1, 1): tubo([(s * 1.0, .1, .9), (s * 1.6, .1, .7), (s * 1.65, .05, 0)], .27, pelo); aro(s * 1.08, .1, .88, .2, .1, K, (0, 70, 0))
    if corte == 'pelusa': tubo([(0, -.3, 1.25), (.1, -.4, 1.6), (-.12, -.5, 1.7), (-.1, -.55, 1.5)], .08, pelo)
    if gafas:
        for s in (-1, 1): aro(s * .37, -1.12, .32, .29, .055, gafas, (90, 0, 0))
        caja(0, -1.16, .34, .2, .06, .06, gafas, .02)
    if barba == 'bigote': tubo([(-.42, -1.06, -.06), (-.18, -1.12, .02), (0, -1.12, -.04), (.18, -1.12, .02), (.42, -1.06, -.06)], .09, pelo)
    if barba == 'barba': [bola(math.sin(a) * .92, -math.cos(a) * .85, -.42 - math.cos(a) * .2, .3, pelo) for a in [i * .33 for i in range(-4, 5)]]
    if extra: extra()
@d
def f_mama(): gente('#E8A983', '#E5484D', '#5B2E1E', 'largo')
@d
def f_papa(): gente('#E8A983', B, '#3A2418', 'corto', barba='barba')
@d
def f_abuela(): gente('#F0BE9C', V, '#E4E8F2', 'monyo', gafas='#7C3AED')
@d
def f_abuelo(): gente('#F0BE9C', '#2F9E77', '#D5DBE8', 'calvo', gafas=N, barba='bigote')
@d
def f_hermana(): gente('#E8A983', Y, '#5B2E1E', 'coletas', .85)
@d
def f_hermano(): gente('#E8A983', O, '#5B2E1E', 'corto', .85, extra=lambda: (bola(0, .08, .95, 1.1, R, (1, 1, .5)), bola(0, -.85, .92, .75, R, (1.1, .8, .14))))
@d
def f_bebe(): gente('#F2B995', '#BFE6F7', '#8A5A34', 'pelusa', .75, extra=lambda: (cil(0, -1.12, -.18, .24, .1, Y, .04, (90, 0, 0)), aro(0, -1.24, -.2, .16, .05, O, (90, 0, 0))))
# ── animales enteros, vistos de tres cuartos. El rasgo que se dice en clase va exagerado
def patas(c, xs=(-.75, .75), z=-1.35, h=.8, r=.27, y=.35, pie=None):
    for x in xs:
        for q in (-y, y): cil(x, q, z, r, h, c, .1); pie and bola(x, q - .06, z - h / 2, r * 1.12, pie, (1, 1.15, .6))
def cola(pts, r, c): tubo(pts, r, c)
@d
def an_perro(collar=True):
    c = '#C98B4E'; bola(-.2, 0, -.55, 1.0, c, (1.3, .9, .85)); patas(c, (-.95, .5), pie=W); cola([(-1.3, 0, -.3), (-1.9, 0, .2), (-1.7, 0, .8)], .17, c); bola(.7, -.2, .75, .9, c); bola(.85, -.95, .5, .48, W, (1.05, .9, .8)); bola(.88, -1.38, .68, .17, N); ojos(.8, -1.02, 1.0, .36, .16, 'ok'); tubo([(.88, -1.3, .38), (.9, -1.38, .05)], .13, K)
    for s in (-1, 1): bola(.7 + s * .85, -.15, .65, .36, '#7A4C26', (.6, .8, 1.6), (0, s * -14, 0))
    if collar: aro(.55, -.1, .02, .62, .12, R, (15, 10, 0)); bola(.68, -.78, -.12, .17, Y)
@d
def an_perrito(): an_perro(False)   # sin collar: todavía no lo conocemos
@d
def l_l(): letra('L', G)
@d
def an_gato():
    bola(-.2, 0, -.6, .92, O, (1.25, .85, .85)); patas(O, (-.9, .45), h=.75, r=.22, pie=W); cola([(-1.2, 0, -.4), (-2.0, 0, 0), (-1.75, 0, .9), (-1.95, 0, 1.5)], .17, O); bola(.65, -.2, .6, .9, O, (1.08, .95, .95)); ojos(.75, -1.02, .75, .38, .18, 'ok'); bola(.78, -1.12, .45, .1, K); boca(.78, -1.1, .22, .15, 'ok')
    for s in (-1, 1): cil(.65 + s * .55, -.1, 1.45, .33, .7, O, rot=(0, s * 18, 0), r2=.03); [tubo([(.78 + s * .35, -1.02, z), (.78 + s * 1.15, -.95, z + dz)], .025, W) for z, dz in ((.45, .1), (.32, -.06))]
    for i in range(3): caja(-.75 + i * .4, -.55, .0, .12, .6, .3, '#C25A1C', .05, (35, 0, 0))
@d
def an_leon():
    c = '#F2B84B'; bola(-.3, .1, -.6, 1.0, c, (1.25, .9, .85)); patas(c, (-1.05, .4)); cola([(-1.4, 0, -.4), (-2.1, 0, -.3), (-2.1, 0, .5)], .12, c); bola(-2.1, 0, .6, .28, '#A8551E'); bola(.5, 0, .55, 1.15, '#A8551E', (1, .6, 1)); [bola(.5 + math.cos(a) * 1.15, -.1, .55 + math.sin(a) * 1.15, .4, '#A8551E' if i % 2 else '#C46A28') for i, a in enumerate([k * math.pi / 7 for k in range(14)])]
    bola(.5, -.35, .55, .9, c); bola(.5, -1.05, .28, .42, W, (1.15, .7, .75)); bola(.5, -1.36, .45, .15, N, (1.2, .7, .8)); ojos(.5, -1.12, .82, .36, .16, 'ok'); boca(.5, -1.36, .12, .16, 'feliz'); [bola(.5 + s * .72, -.4, 1.3, .26, c) for s in (-1, 1)]
@d
def an_elefante():
    c = '#8FA6C9'; bola(-.35, .1, -.35, 1.25, c, (1.2, .9, .9)); patas(c, (-1.15, .35), -1.4, .95, .4, .4, '#7288AE'); cola([(-1.8, 0, -.2), (-2.15, 0, -.6)], .08, c); bola(.6, -.2, .5, 1.0, c); tubo([(.75, -1.0, .35), (.95, -1.5, -.4), (1.25, -1.6, -1.0), (1.75, -1.6, -.85)], .27, c)
    for s in (-1, 1): bola(.6 + s * 1.2, .05, .65, .85, '#7288AE', (.95, .25, 1.1), (0, s * 10, 0)); bola(.6 + s * 1.2, -.12, .65, .6, '#F3B7C6', (.95, .2, 1.1), (0, s * 10, 0)); cil(.75 + s * .42, -1.1, -.15, .12, .55, W, rot=(35, 0, 0), r2=.03)
    ojos(.65, -1.1, .72, .4, .15, 'ok')
@d
def an_jirafa():
    c = '#F6C445'; q = '#B5702A'; bola(-.55, 0, -.9, .8, c, (1.2, .8, .75)); patas(c, (-1.15, .1), -1.75, 1.1, .17, .28, q); tubo([(0, 0, -.8), (.35, 0, .3), (.55, 0, 1.4)], .33, c); bola(.7, -.1, 1.75, .55, c, (1.15, 1, .95)); bola(.95, -.45, 1.55, .36, '#F9DE9C', (1.1, .9, .8)); ojos(.75, -.6, 1.92, .25, .12, 'ok'); boca(.98, -.76, 1.45, .12, 'feliz'); cola([(-1.4, 0, -.7), (-1.75, 0, -1.2)], .07, q)
    for s in (-1, 1): cil(.65 + s * .22, 0, 2.35, .06, .4, c); bola(.65 + s * .22, 0, 2.58, .12, q); bola(.7 + s * .62, 0, 2.0, .2, c, (1.3, .5, .7))
    for x, y, z, r in ((-.9, -.55, -.75, .2), (-.4, -.62, -1.0, .22), (-.5, -.55, -.5, .17), (.12, -.3, -.3, .15), (.3, -.32, .25, .16), (.42, -.32, .75, .14), (.52, -.32, 1.15, .12)): bola(x, y, z, r, q, (1, .3, 1))
@d
def an_mono():
    c = '#8A5A34'; p = '#EFC59B'; bola(0, 0, -.65, .85, c, (1, .9, 1.05)); bola(0, -.5, -.7, .58, p, (1, .6, 1.05)); bola(0, -.1, .8, .95, c); bola(0, -.7, .65, .68, p, (1.12, .55, .85)); ojos(0, -1.02, .92, .32, .16, 'ok'); boca(0, -1.08, .42, .28, 'feliz')
    for s in (-1, 1): bola(s * .98, 0, .85, .34, c, (.8, .5, 1)); bola(s * .98, -.15, .85, .2, p, (.8, .4, 1)); tubo([(s * .4, -.1, -1.3), (s * .8, -.4, -1.6), (s * .75, -.7, -1.85)], .2, c)
    tubo([(-.7, 0, -.1), (-1.4, -.2, -.6), (-1.0, -.6, -1.0)], .18, c); tubo([(.7, 0, -.1), (1.5, -.1, .4), (1.45, -.1, 1.3)], .18, c); tubo([(1.0, -.2, 1.35), (1.4, -.3, 1.75), (2.0, -.3, 1.75)], .17, Y); tubo([(-.3, .5, -1.2), (-1.7, .4, -1.3), (-2.0, .4, -.2), (-1.5, .4, .1), (-1.45, .4, -.4)], .12, c)
@d
def an_serpiente():
    c = '#5CBF4A'; aro(0, 0, -1.35, 1.35, .38, c); aro(0, 0, -.75, 1.0, .36, '#4AA83A'); tubo([(.8, .1, -.45), (.2, .1, .1), (-.3, 0, .6), (.1, 0, 1.2)], .36, c); bola(.2, -.15, 1.45, .62, c, (1.15, 1, .85)); ojos(.2, -.7, 1.62, .3, .15, 'ok'); boca(.2, -.76, 1.25, .16, 'feliz'); tubo([(.25, -.78, 1.15), (.35, -1.2, .95)], .05, R); [tubo([(.35, -1.2, .95), (.35 + s * .12, -1.35, .85)], .04, R) for s in (-1, 1)]
    for i in range(8): a = -math.pi / 2 + (i - 3.5) * .42; bola(math.cos(a) * 1.68, math.sin(a) * 1.68, -1.25, .15, Y, (1, 1, 1))
@d
def an_pez():
    c = O; bola(-.1, 0, 0, 1.3, c, (1.15, .6, .95)); [caja(x, -.02, 0, .26, 1.56 - abs(x + .1) * .35, 2.2 - abs(x + .1) * .8, W, .12) for x in (-.45, .45)]; cil(-1.85, 0, 0, .95, .9, c, .1, (0, 90, 0), r2=.15).scale = (1, .3, 1); bola(0, 0, 1.2, .55, '#E86A1E', (1.3, .3, .8)); bola(.2, -.75, -.35, .35, '#E86A1E', (1.2, .3, .8), (0, 25, 0)); ojos(.85, -.62, .3, .27, .17, 'ok'); boca(1.0, -.6, -.2, .15, 'sorpresa')
    for x, z, r in ((1.9, .8, .2), (2.1, 1.35, .14), (1.75, 1.7, .1)): bola(x, 0, z, r, '#BFE6FF', (1, 1, 1))
@d
def an_tortuga():
    c = '#7BC96F'; bola(-.3, 0, -.45, 1.35, '#8A6B2F', (1.1, 1, .8)); caja(-.3, 0, -.95, 2.6, 2.2, .35, '#EAD9A0', .17); [bola(-.3 + x, y, z, r, '#B8923F', (1, .45, 1)) for x, y, z, r in ((0, -1.12, -.15, .36), (-.8, -.9, -.25, .3), (.75, -.92, -.25, .3), (-.4, -.75, .4, .28), (.4, -.75, .4, .28))]; patas(c, (-1.15, .55), -1.35, .55, .3, .6); tubo([(.9, -.2, -.7), (1.4, -.3, -.2), (1.5, -.3, .2)], .33, c); bola(1.55, -.35, .4, .62, c); ojos(1.6, -.88, .52, .26, .14, 'ok'); boca(1.62, -.94, .15, .16, 'feliz')
@d
def an_conejo():
    c = '#F3EEF5'; bola(0, 0, -.8, .95, c, (1, .95, 1)); bola(0, -.15, .4, .85, c); ojos(0, -.92, .55, .33, .16, 'ok'); bola(0, -1.02, .3, .1, K); boca(0, -1.0, .12, .14, 'ok'); caja(0, -1.04, -.08, .24, .08, .22, W, .03); bola(-1.0, .3, -1.1, .32, c)
    for s in (-1, 1): tubo([(s * .32, 0, 1.0), (s * .42, 0, 1.7), (s * .55, 0, 2.3)], .26, c); tubo([(s * .33, -.2, 1.2), (s * .42, -.2, 1.7), (s * .53, -.2, 2.2)], .12, K); bola(s * .55, -.75, -1.6, .36, c, (.85, 1.5, .6)); bola(s * .55, -.85, -.65, .24, c, (1, 1.2, 1))
    cil(0, -1.15, -.75, .22, .9, O, rot=(0, 110, 0), r2=.04); tubo([(-.4, -1.15, -.62), (-.75, -1.15, -.45)], .1, G)
@d
def an_pajaro():
    c = B; bola(0, 0, -.2, 1.1, c, (1, .95, 1.1)); bola(0, -.45, -.45, .8, '#BFE0FF', (1, .8, 1)); ojos(0, -.98, .35, .36, .17, 'ok'); cil(0, -1.2, .0, .22, .55, Y, rot=(90, 0, 0), r2=.03)
    for s in (-1, 1): bola(s * 1.25, .1, .2, .7, '#2F6FE4', (1.2, .25, .6), (0, s * -35, 0)); tubo([(s * .35, 0, -1.2), (s * .35, -.1, -1.7)], .08, O); [tubo([(s * .35, -.1, -1.7), (s * .35 + e, -.4, -1.75)], .07, O) for e in (-.2, 0, .2)]
    for i, q in enumerate((R, Y, R)): tubo([(-.1 + i * .1, 0, .9), (-.35 + i * .35, .1, 1.5)], .13, q)
@d
def an_raton():
    c = '#A9B0C0'; bola(-.1, 0, -.8, .85, c, (1.15, .9, .9)); bola(.45, -.2, .1, .72, c, (1.05, 1, .9)); [(bola(.4 + s * .7, .05, .85, .52, c, (1, .4, 1)), bola(.4 + s * .7, -.15, .85, .36, K, (1, .3, 1))) for s in (-1, 1)]; ojos(.52, -.85, .22, .28, .14, 'ok'); bola(.55, -1.0, -.02, .12, K); boca(.55, -.95, -.22, .12, 'feliz'); tubo([(-.9, .1, -1.1), (-1.7, .1, -1.3), (-1.9, .1, -.5), (-1.5, .1, -.1)], .08, K); [bola(x, -.5, -1.5, .22, K, (1, 1.4, .6)) for x in (-.5, .4)]
    cil(1.35, -.6, -1.1, .55, .6, Y, .06, (90, 0, 0)); [bola(1.35 + x, -.92, -1.1 + z, .12, '#E8A400', (1, .3, 1)) for x, z in ((-.2, .15), (.2, -.1), (0, -.3))]
# ── álbum y fotos: marcos vacíos que después se llenan con otros dibujos
@d
def foto0(): caja(0, 0, 0, 3.0, .15, 3.6, W, .1); caja(0, -.08, .25, 2.5, .08, 2.5, '#CBD3E3', .05)
@d
def album0():
    caja(0, .1, 0, 7.4, .3, 4.6, R, .2); caja(-1.8, 0, 0, 3.4, .3, 4.2, W, .1); caja(1.8, 0, 0, 3.4, .3, 4.2, W, .1); caja(0, -.02, 0, .3, .2, 4.3, '#C3342F', .08)
    for x in (-1.8, 1.8):
        for z in (-1.0, 1.0): caja(x, -.17, z, 2.7, .06, 1.75, '#CBD3E3', .05); [caja(x + s * 1.3, -.21, z + q * .82, .3, .05, .3, Y, .02, (0, 45, 0)) for s in (-1, 1) for q in (-1, 1)]
@d
def arbol():
    tubo([(0, 0, -2.0), (0, 0, -.6), (0, 0, .4)], .33, M); [tubo([(0, 0, -.5), (s * .8, 0, 0), (s * 1.2, 0, .5)], .2, M) for s in (-1, 1)]; [bola(x, y, z, r, c) for x, y, z, r, c in ((0, .1, 1.2, 1.15, G), (-1.25, .1, .7, .95, '#2E9F5E'), (1.25, .1, .7, .95, '#2E9F5E'), (-.6, -.1, 1.7, .8, '#4CC97F'), (.7, -.1, 1.6, .8, '#4CC97F'))]
    for x, z in ((-1.2, .7), (0, 1.0), (1.2, .7), (-.55, 1.85), (.6, 1.8)): bola(x, -1.12, z, .36, W, (1, .25, 1)); bola(x, -1.2, z, .27, K, (1, .25, 1))
@d
def llave_mi(): aro(-1.1, 0, .5, .75, .24, Y, (90, 0, 0)); caja(.5, 0, .5, 2.4, .4, .4, Y, .12); caja(1.3, 0, .1, .35, .4, .6, Y, .1); caja(.75, 0, .15, .3, .4, .5, Y, .1); bola(-1.1, -.1, .5, .5, R, (1, .4, 1)); texto('MI', -1.1, -.36, .5, .55, W, .03)
def sala(noche):
    p, q, s, z = ('#33407F', '#2C3870', '#5A3E8C', '#6B77C9') if noche else ('#FFD9C9', '#FFCBB6', '#D99A6C', '#FFFFFF')
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); [bola(-15 + (i % 11) * 3 + (1.5 if (i // 11) % 2 else 0), 13.6, -2.2 + (i // 11) * 2.6, .32, q, (1, .2, 1), brillo=.95) for i in range(44)]; caja(0, -2, -5.6, 50, 26, 1, s, .1, brillo=.7); caja(0, 13.4, -4.4, 50, .5, 1.3, z, .1); cil(0, 3, -5.06, 7, .12, V if noche else T, .05); cil(0, 3, -5.0, 5.6, .1, K if noche else W, .04)
    for x, h, w, a, c in ((-11.6, 4.2, 2.6, 3.0, Y), (-8.6, 2.7, 1.9, 1.9, T), (-12.0, .8, 2.0, 2.0, K), (-9.0, .1, 2.4, 2.0, B), (9.2, 3.9, 2.0, 2.6, R), (12.0, 3.4, 2.4, 2.0, G), (9.0, .9, 2.2, 1.9, O), (12.0, .7, 2.0, 2.5, V)): caja(x, 13.0, h, w, .4, a, c, .15); caja(x, 12.75, h, w - .5, .2, a - .5, '#2A3260' if noche else '#EEF1F8', .05)
    for s_, c in ((-1, O), (1, R)): caja(s_ * 12.2, 8, -3.6, 5.4, 2.6, 1.6, c, .5); caja(s_ * 12.2, 9, -2.2, 5.4, .9, 2.4, c, .4); [caja(s_ * 12.2 + k * 2.6, 7.8, -2.9, .8, 2.8, 1.6, c, .35) for k in (-1, 1)]; caja(s_ * 12.2, 7.4, -2.2, 1.3, .5, 1.3, Y, .3, (0, 15, 0))
    [(cil(s_ * 7.6, 9, -3.2, .1, 4.4, N), cil(s_ * 7.6, 9, -.5, 1.1, 1.3, '#FFE9A0', .08, r2=.7, luz=1.4 if noche else .3)) for s_ in (-1, 1)]
def fotos(out):
    """pega dibujos ya hechos dentro de los marcos (fotos borrosas, foto con Shhh al fondo y álbum lleno)"""
    from PIL import Image, ImageFilter, ImageOps
    A = lambda n: Image.open(f'{out}/{n}.webp').convert('RGBA')
    def mete(base, n, cx, cy, h, modo=''):
        i = A(n); i = i.crop(i.getchannel('A').point(lambda v: 255 * (v > 30)).getbbox()); i = i.resize((round(i.width * h / i.height), round(h)), Image.LANCZOS)
        if modo: g = Image.new('RGBA', i.size, '#7C88A6'); g.putalpha(i.getchannel('A')); p = Image.new('RGBA', base.size); p.paste(g, (round(cx - i.width / 2), round(cy - i.height / 2)), g); i = p.filter(ImageFilter.GaussianBlur(5)); base.alpha_composite(i); return
        base.alpha_composite(i, (round(cx - i.width / 2), round(cy - i.height / 2)))
    f = A('foto0'); w, h = f.size; u = h / 4.0; cx, cy = w / 2, h / 2 - .25 * u
    for n, q in (('foto_a', 'a_huevo'), ('foto_b', 'a_vaca'), ('foto_c', 'a_abuela')): b = f.copy(); mete(b, q, cx, cy, 2.2 * u, 'x'); b.save(f'{out}/{n}.webp', quality=86); b = f.copy(); mete(b, q, cx, cy, 2.25 * u); b.save(f'{out}/{n}2.webp', quality=88)
    b = f.copy(); mete(b, 'chi-feliz', cx + .15 * u, cy + .2 * u, 1.9 * u); mete(b, 'eco-triste', cx - .98 * u, cy + .75 * u, .5 * u); b.save(f'{out}/foto_d.webp', quality=90)
    a = A('album0'); w, h = a.size; u = w / 7.9; L = [('a_huevo', -1.8, 1.0), ('a_vaca', 1.8, 1.0), ('a_abuela', -1.8, -1.0), ('chi-feliz', 1.8, -1.0)]
    for n, x, z in L: mete(a, n, w / 2 + x * u, h / 2 - z * u, 1.65 * u)
    a.save(f'{out}/album1.webp', quality=88)
def todos():
    for p in POSES: yield 'chi-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'chi-{p}-b'
    yield from ('chi-nombre', 'chi-nombre-b', *D, 'fondo-casa-peque', 'fondo-casa-teen')
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q == ['fotos']: fotos(out); sys.exit()
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('chi-'): p = m[4:]; chi('feliz' if p == 'nombre' else p, ab, p == 'nombre'); render(f, 460, 520, 5.7, (.1, 0, .1), 6, 8 if p in ('mal', 'duerme') else -8, 40)
        elif m.startswith('fondo'): sala(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, 40)
        elif m == 'album0': D[m](); render(f, 760, 500, 5.2, (0, 0, 0), 0, 0, 40)
        elif m == 'foto0': D[m](); render(f, 380, 420, 4.0, (0, 0, 0), 0, 0, 40)
        elif m == 'l_l': D[m](); render(f, 360, 360, 4.2, (0, 0, .2), 8, -14, 40)
        elif m.startswith('f_'): D[m](); render(f, 420, 420, 4.7, (0, 0, -.1), 6, -6, 40)
        else: D[m](); render(f, 420, 420, 5.7 if m in ('an_jirafa', 'an_conejo') else 5.0, (.05, 0, .1), 9, -12, 40)
        print('hecho', n, flush=True)
