"""Unidades «Mi rutina» y «¿Qué estás haciendo?», y lo nuevo de «De compras»: el Conde Vladi, el Pollo Wifi, el espejo, los huevos que se rompen, las emociones, los vasos y las cajas.
Uso: python rutina.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco
from antes import pon
PL, PI, PV, GD = '#C9D3E3', '#F2B48C', '#E3E6F2', '#E8A400'
def vla(p, ab=False, capa=True):
    """un vampiro pequeño y presumido, con un remolino que él no sabe que tiene"""
    q = {'achis': 'mal'}.get(p, FELIZ.get(p, p))
    if capa: cil(0, .25, -.95, 1.25, 1.5, R, .1, r2=.72); [caja(s * .62, .1, -.05, .75, .22, 1.0, '#B52A36', .1, (0, s * 26, 0)) for s in (-1, 1)]
    bola(0, 0, .75, 1.15, PV); bola(0, .22, 1.05, 1.17, N); cil(0, -.98, 1.5, .42, .5, N, rot=(180, 0, 0), r2=.02)
    tubo([(.25, 0, 2.1), (.45, -.1, 2.5), (.8, -.15, 2.35), (.7, -.15, 2.1)], .1, N); tubo([(-.1, 0, 2.15), (-.2, -.1, 2.55), (-.5, -.1, 2.6)], .08, N)
    ojos(0, -1.1, .8, .42, .19, q); boca(0, -1.08, .2, .3, {'mareo': 'mal'}.get(p, q), abierta=ab)
    for s in (-1, 1): cil(s * .16, -1.24, .12, .02, .24, W, r2=.075, b=.01); cil(s * 1.15, 0, .9, .22, .5, PV, rot=(0, s * 60, 0), r2=.03); bola(s * .78, -.88, .42, .15, '#F7A8C4', (1, .4, .7))
    if p == 'gafas': [caja(s * .42, -1.22, .83, .72, .12, .44, N, .05, brillo=.08) for s in (-1, 1)]; caja(0, -1.22, .9, .3, .1, .1, N, .03)
    bola(0, -.1, -.95, .8, N, (1, .8, 1.05)); cil(0, -.78, -.55, .16, .1, R, .03, (80, 0, 0)); [cil(s * .22, -.74, -.5, .17, .35, R, .03, (0, s * 90, 0), r2=.05) for s in (-1, 1)]
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * .96, m[1] - .1, m[2] * .85 - .1); tubo([(s * .65, 0, -.55), (s * 1.15, -.2, (h[2] - .55) / 2 - .15), h], .14, N); bola(*h, .23, PV)
    for s in (-1, 1): tubo([(s * .35, 0, -1.5), (s * .37, 0, -2.05)], .14, N); bola(s * .4, -.15, -2.12, .25, '#5A2A3E', (1.1, 1.5, .65), brillo=.1)
def pow_(p, ab=False):
    """el Pollo Wifi de reportero: antena, corbata y micrófono"""
    q = {'achis': 'mal'}.get(p, FELIZ.get(p, p)); bola(0, 0, -.45, 1.2, Y, (1, .95, 1.05)); bola(0, -.1, .8, .86, Y); ojos(0, -.9, .98, .32, .2, q)
    if ab or p in ('sorpresa', 'achis'): cil(0, -1.12, .72, .22, .42, O, rot=(75, 0, 0), r2=.03); cil(0, -1.02, .44, .19, .34, O, rot=(118, 0, 0), r2=.03)
    else: cil(0, -1.12, .62, .22, .44, O, rot=(90, 0, 0), r2=.03)
    if p == 'gafas': [caja(s * .33, -1.02, 1.0, .56, .12, .36, N, .05, brillo=.08) for s in (-1, 1)]; caja(0, -1.02, 1.06, .24, .1, .08, N, .03)
    for s in (-1, 1): bola(s * .58, -.68, .62, .13, '#FF9F6B', (1, .4, .7)); tubo([(s * .42, 0, -1.5), (s * .42, 0, -2.0)], .1, O); bola(s * .44, -.22, -2.06, .27, O, (1, 1.4, .35))
    caja(0, 0, 1.68, 1.05, .62, .28, N, .08); [bola(-.3 + i * .3, -.33, 1.68, .055, G, luz=2) for i in range(3)]; [tubo([(s * .35, 0, 1.8), (s * .5, 0, 2.45)], .06, N) for s in (-1, 1)]
    if p not in ('duerme', 'mal'): [aro(0, 0, 2.15 + i * .22, .14 + i * .15, .05, T, (90, 0, 0), luz=.4) for i in range(2)]
    caja(0, -1.12, -.12, .3, .1, .26, R, .06); caja(0, -1.2, -.55, .36, .1, .72, R, .1)
    for j, (s, m) in enumerate(zip((1, -1), POSTURA[p])):
        h = (m[0], m[1] - .15, m[2] * .85 - .05); tubo([(s * .95, 0, -.3), (s * 1.4, -.2, (h[2] - .3) / 2 - .15), h], .2, '#FFB400'); bola(*h, .27, '#FFB400')
        if j: cil(h[0], h[1] - .15, h[2] + .32, .09, .6, N, .03); bola(h[0], h[1] - .15, h[2] + .72, .24, PL)
D = {}
def d(f): D[f.__name__] = f; return f
def _cama(ocupada=False):
    caja(0, 0, -.8, 3.6, 1.7, .7, '#6B3A5B', .2); caja(0, 0, -.42, 3.3, 1.45, .3, '#A98BF5', .14); caja(-1.2, 0, -.15, .8, 1.1, .36, W, .16); caja(1.82, 0, -.45, .2, 1.8, 1.3, '#4A2740', .1); caja(-1.82, 0, -.2, .24, 1.9, 1.8, '#4A2740', .12); bola(-1.82, 0, .85, .24, Y)
    if ocupada: bola(-.95, -.15, .25, .5, PV); bola(-1.05, .0, .42, .5, N); ojos(-.9, -.62, .28, .18, .09, 'duerme' if False else 'feliz'); caja(.55, -.02, -.12, 2.3, 1.55, .55, R, .22); texto('z', .1, 0, 1.0, .6, V); texto('z', .7, 0, 1.5, .85, V)
@d
def cama_v(): _cama()
def _peine(): caja(0, 0, .5, 2.0, .2, .4, K, .1); [caja(-.85 + i * .34, 0, .05, .16, .16, .75, K, .05) for i in range(6)]
@d
def ru_despierta(): _cama(True); pon(lambda: (cil(0, 0, 0, 1.2, .6, T, .15, (90, 0, 0)), cil(0, -.32, 0, .95, .1, W, .03, (90, 0, 0)), tubo([(0, -.42, 0), (0, -.42, .6)], .07, N), tubo([(0, -.42, 0), (.4, -.42, 0)], .07, N), [cil(s * .7, 0, 1.2, .4, .3, Y, .08, (0, s * 32, 0), r2=.15) for s in (-1, 1)]), dx=1.3, dy=-1.2, dz=.55, k=.55)
@d
def ru_levanta(): pon(_cama, dx=-.35, dz=-.6, k=.95); pon(lambda: vla('baile1'), dx=.75, dy=-1.1, dz=.35, k=.72)
@d
def ru_ducha():
    cil(0, .1, -1.75, 1.7, .4, W, .12); tubo([(1.5, .5, -1.6), (1.5, .5, 2.0), (.8, .2, 2.3), (.2, 0, 2.15)], .1, PL); cil(.15, 0, 2.0, .6, .22, PL, .06, r2=.3); [tubo([(-.35 + i * .25, -.2, 1.7 - (i % 2) * .3), (-.38 + i * .25, -.2, 1.35 - (i % 2) * .3)], .055, '#58B9FF') for i in range(5)]
    pon(lambda: vla('feliz', capa=False), dx=-.05, dz=-.2, k=.7); [bola(x, -.95, z, r, W) for x, z, r in ((-.55, -.9, .3), (-.1, -1.05, .36), (.4, -.9, .3), (.1, -.7, .22), (-.35, 1.15, .28), (.15, 1.25, .32))]
@d
def ru_viste(): pon(lambda: vla('piensa', capa=False), dx=-.65, k=.78); pon(lambda: (tubo([(0, 0, 1.6), (.2, 0, 1.85), (0, 0, 2.05)], .07, PL), tubo([(-.9, 0, 1.2), (0, 0, 1.6), (.9, 0, 1.2)], .08, M), cil(0, 0, .0, 1.25, 2.4, R, .1, r2=.5), caja(0, -.5, 1.1, 1.0, .3, .3, '#B52A36', .1)), dx=1.25, dy=.2, dz=-.3, k=.85)
@d
def ru_peina(): pon(lambda: vla('hola'), dx=-.3, dz=-.1, k=.85); pon(_peine, dx=1.35, dy=-.4, dz=1.25, k=.62, giro=-35) if False else pon(_peine, dx=1.2, dy=-.5, dz=1.45, k=.62)
@d
def ru_dientes(): caja(0, 0, 0, 3.6, .35, .4, T, .16, (0, -28, 0)); caja(1.35, 0, 1.05, 1.0, .3, .5, W, .08, (0, -28, 0)); [bola(1.0 + i * .26, -.05, 1.3 + i * .14, .22, ('#7FE3D6', W, K)[i % 3]) for i in range(4)]; pon(lambda: [caja(s * .28, 0, 0, .5, .3, .62, W, .12) for s in (-1, 1)] + [cil(s * .42, -.02, -.45, .02, .5, W, r2=.17, b=.01) for s in (-1, 1)], dx=-1.0, dy=-.5, dz=1.15, k=1.1)
@d
def ru_desayuna(): cil(0, 0, -1.4, 1.8, .16, PL, .06); cil(-.6, 0, -.55, .5, 1.5, '#E9F3FF', .08, r2=.6, vidrio=True); cil(-.6, 0, -.65, .47, 1.15, R, .06, r2=.54); tubo([(-.5, 0, -.2), (-.2, -.1, .9), (.1, -.1, 1.0)], .06, W); caja(.75, -.1, -.9, 1.1, .8, .8, '#E9A85B', .25); bola(.75, -.5, -.45, .25, R, (1.2, .8, .5)); bola(.75, -.3, -.45, .5, '#C98B4E', (1.1, .9, .3))
@d
def ru_acuesta(): _cama(True)
@d
def ru_cole(): caja(0, 0, -.2, 2.0, 1.0, 2.2, N, .4); caja(0, -.55, -.6, 1.4, .3, 1.0, '#3A4378', .16); bola(0, -.75, -.4, .14, Y); tubo([(-.5, 0, .9), (0, 0, 1.4), (.5, 0, .9)], .12, N); [(caja(s * 1.5, .1, .3, 1.0, .12, .8, V, .06, (0, s * 18, 0)), caja(s * 1.95, .1, -.05, .5, .12, .6, V, .06, (0, s * 40, 0))) for s in (-1, 1)]; ojos(0, -.52, .4, .32, .15, 'ok'); [cil(s * .12, -.55, .02, .02, .22, W, r2=.07, b=.01) for s in (-1, 1)]
def _espejo(dentro=None):
    cil(0, .3, .1, 1.75, .25, GD, .1, (90, 0, 0)); cil(0, .12, .1, 1.5, .1, '#CFEBFF', .03, (90, 0, 0), brillo=.12); [bola(1.75 * math.sin(a), .2, .1 + 1.75 * math.cos(a), .17, V, brillo=.15) for a in [i * math.pi / 5 for i in range(10)]]; caja(0, .3, -1.95, 1.6, .7, .3, GD, .1)
    if dentro: dentro()
    else: [tubo([(-.7 + i * .35, 0, .7 - i * .1), (-.15 + i * .35, 0, 1.2 - i * .1)], .055, W, luz=.6) for i in range(2)]
@d
def espejo_sin(): _espejo()
@d
def espejo_vla(): _espejo(lambda: pon(lambda: vla('feliz', True), dy=-.2, dz=.1, k=.55))
@d
def murcielago(): bola(0, 0, 0, .85, '#5B4B8A'); [cil(s * .45, 0, .85, .25, .55, '#5B4B8A', .03, (0, s * 15, 0), r2=.04) for s in (-1, 1)]; ojos(0, -.8, .15, .3, .16, 'ok'); boca(0, -.82, -.25, .15, 'feliz'); [(caja(s * 1.3, .1, .15, 1.2, .14, .9, '#7B68B5', .07, (0, s * -14, 0)), caja(s * 2.0, .1, -.05, .7, .14, .7, '#7B68B5', .07, (0, s * 25, 0))) for s in (-1, 1)]
@d
def cepillo(): ru_dientes()
@d
def bota():
    cil(-.45, 0, .7, .85, 2.0, '#7A4A2B', .18, r2=.95); bola(.25, 0, -.75, .95, '#8A5A34', (1.45, .85, .75)); caja(.15, 0, -1.4, 3.0, 1.5, .4, N, .16); aro(-.45, 0, 1.65, .85, .2, '#F3D9B8'); [tubo([(-.1 + i * .22, -.75, .55 - i * .4), (.5 + i * .22, -.72, .7 - i * .4)], .07, Y) for i in range(3)]
def _huevo(t, c='#FFF3DC', roto=None):
    if not roto: bola(0, 0, 0, 1.35, c, (1, .85, 1.22)); texto(t, 0, -1.12, -.05, 1.7, R, .1); return
    bola(-.75, 0, -.35, 1.1, c, (.95, .8, 1.0), (0, -16, 0)); bola(.8, 0, -.35, 1.1, c, (.95, .8, 1.0), (0, 16, 0)); bola(0, -.1, -1.25, 1.2, '#FFB400', (1.5, .8, .28)); texto(roto[0], -.78, -.98, -.25, 1.45, R, .1); texto(roto[1], .8, -.98, -.25, 1.45, R, .1); [caja(x, -.3, z, .35, .1, .35, c, .03, (0, a, 0)) for x, z, a in ((-.1, 1.0, 20), (.35, 1.3, 50), (-.5, 1.4, 70))]
@d
def hu_o(): _huevo('o')
@d
def hu_e(): _huevo('e', '#F7C98B')
@d
def hu_ue(): _huevo('', roto='ue')
@d
def hu_ie(): _huevo('', '#F7C98B', 'ie')
@d
def hu_i(): _huevo('', '#F7C98B', ' i') if False else (bola(0, 0, -.2, 1.0, '#F7C98B', (1, .85, 1.22)), texto('i', 0, -.88, -.2, 1.5, R, .1), bola(0, 0, 1.15, .3, '#F7C98B'))
# ── ¿Qué estás haciendo?
def _camara():
    caja(-.1, 0, 0, 2.3, 1.0, 1.3, N, .16); cil(1.4, 0, 0, .42, .7, '#3A4378', .08, (0, 90, 0), r2=.6); cil(1.75, 0, 0, .5, .08, '#8FD3FF', .02, (0, 90, 0), brillo=.08); [cil(x, 0, 1.0, .48, .3, '#3A4378', .06, (90, 0, 0)) for x in (-.65, .4)]
@d
def camara(): _camara(); bola(-.8, -.55, .2, .2, R, luz=3); [tubo([(0, 0, -.6), (x, y, -1.9)], .09, PL) for x, y in ((-.9, 0), (.9, 0), (0, -.8))]
@d
def rec(): cil(0, 0, 0, 1.5, .4, N, .12, (90, 0, 0)); cil(0, -.24, 0, 1.2, .2, W, .06, (90, 0, 0)); bola(0, -.35, 0, .85, R, (1, .45, 1), luz=.9)
@d
def tatu():
    bola(-1.1, 0, .9, .85, PI, (1, .8, 1)); tubo([(-1.1, 0, .9), (.1, 0, .1), (1.3, 0, .9)], .55, PI); bola(1.5, 0, 1.15, .6, PI, (1, .8, .9)); caja(-1.2, 0, 1.45, 1.5, 1.4, .7, B, .25, (0, -30, 0))
    [bola(.05 + s * .19, -.52, .35, .24, R, (1, .4, 1)) for s in (-1, 1)]; cil(.05, -.55, .08, .38, .5, R, .03, (180, 0, 0), r2=.02)
@d
def pega(): caja(0, 0, 0, 2.6, .12, 2.6, W, .3, (0, 8, 0)); bola(0, -.1, .05, 1.05, Y, (1, .16, 1)); ojos(0, -.3, .3, .35, .16, 'ok'); boca(0, -.3, -.25, .32, 'feliz'); caja(1.05, -.25, -1.0, .9, .1, .9, PL, .05, (30, 45, 0))
def _em(c, f): bola(0, 0, 0, 1.55, c, (1, .85, 1)); f()
def _llora(): ojos(0, -1.3, .3, .5, .22, 'ok'); boca(0, -1.32, -.5, .32, 'mal'); [bola(s * .55, -1.32, -.12 - (s > 0) * .3, .16, '#58B9FF', (.8, .6, 1.3)) for s in (-1, 1)]; [tubo([(s * .3, -1.25, .75), (s * .8, -1.12, .58)], .07, N) for s in (-1, 1)]
@d
def em_contento(): _em(Y, lambda: (ojos(0, -1.3, .3, .5, .24, 'feliz'), boca(0, -1.3, -.35, .5, 'feliz')))
@d
def em_triste(): _em('#7FB4F5', _llora)
@d
def em_enfadado(): _em('#F0523F', lambda: (ojos(0, -1.3, .2, .5, .22, 'ok'), [tubo([(s * .2, -1.38, .5), (s * .85, -1.15, .85)], .1, N) for s in (-1, 1)], boca(0, -1.32, -.5, .36, 'mal'), [bola(s * 1.0, 0, 1.6, .28, W) for s in (-1, 1)], [bola(s * 1.25, 0, 1.95, .2, W) for s in (-1, 1)]))
@d
def em_asustado(): _em('#B9A6F2', lambda: (ojos(0, -1.28, .35, .55, .32, 'sorpresa'), boca(0, -1.32, -.5, .34, 'sorpresa'), [bola(s * 1.1, -.95, -.35, .36, '#A38DEB') for s in (-1, 1)]))
@d
def em_nervioso(): _em('#FFB35C', lambda: (ojos(0, -1.3, .3, .5, .24, 'ok'), tubo([(-.6 + i * .2, -1.33, -.5 + (.13 if i % 2 else -.13)) for i in range(7)], .08, N), bola(1.0, -.95, .85, .2, '#58B9FF', (.8, .6, 1.3)), bola(-1.05, -.95, .6, .16, '#58B9FF', (.8, .6, 1.3))))
@d
def em_aburrido(): _em('#C9C3B0', lambda: (ojos(0, -1.3, .15, .5, .22, 'ok'), [caja(s * .5, -1.32, .33, .6, .3, .22, '#B4AD97', .08) for s in (-1, 1)], tubo([(-.4, -1.35, -.5), (.4, -1.35, -.5)], .08, N)))
@d
def em_cansado(): _em('#9ED8C9', lambda: ([tubo([(s * .5 - .25, -1.33, .28), (s * .5, -1.38, .15), (s * .5 + .25, -1.33, .28)], .07, N) for s in (-1, 1)], bola(0, -1.28, -.45, .4, '#7A1F3D', (1, .35, 1.1)), texto('z', 1.3, -.5, 1.4, .8, V)))
@d
def em_sorprendido(): _em('#FF9FC4', lambda: (ojos(0, -1.3, .35, .52, .28, 'sorpresa'), bola(0, -1.3, -.5, .28, '#7A1F3D', (1, .4, 1.4)), [tubo([(s * .3, -1.2, 1.0), (s * .5, -1.15, 1.12), (s * .75, -1.05, 1.0)], .06, N) for s in (-1, 1)]))
def _porta(): caja(0, .5, .35, 3.6, .2, 2.4, N, .12, (-8, 0, 0)); caja(0, .38, .35, 3.3, .06, 2.1, '#26315C', .06, (-8, 0, 0)); caja(0, -.6, -1.0, 3.7, 1.9, .2, PL, .08); caja(0, -.6, -.88, 3.2, 1.1, .05, '#8A93A8', .02)
def _vent(x, z, c, on=True):
    caja(x, .22, z, .98, .08, .86, c, .08, (-8, 0, 0))
    if on: bola(x, .1, z - .05, .27, W, (1, .4, 1)); ojos(x, .0, z, .1, .05, 'feliz')
@d
def seis_v(): _porta(); [_vent(-1.08 + (i % 3) * 1.08, .85 - (i // 3) * .98, (R, Y, G, B, V, O)[i]) for i in range(6)]
@d
def siete_v(): _porta(); [_vent(-1.2 + (i % 4) * .8, .85 - (i // 4) * .98, (R, Y, G, B, V, O, '#1B2340')[i], i < 6) for i in range(7)]; caja(.4, .1, -.13, .5, .05, .07, R, .02, (0, 45, 0))
@d
def eco_pantalla(): pon(_porta, dx=.75, dy=.4, dz=-.3, k=.8); pon(lambda: eco('triste'), dx=-.95, dy=-.6, dz=-.3, k=.72)
@d
def micro(): cil(0, 0, -.8, .3, 2.0, N, .1, (0, 14, 0)); bola(.35, 0, .75, .8, PL); aro(.28, 0, .35, .68, .14, R, (0, 14, 0)); caja(-.1, -.35, -.35, .9, .2, .7, T, .08, (0, 14, 0))
# ── De compras, nivel dos
def _vaso(n, c='#58B9FF'):
    cil(0, 0, 0, 1.0, 2.8, '#E9F3FF', .06, r2=1.2, vidrio=True)
    cil(0, 0, -1.4 + 2.6 * n / 2, .95, 2.6 * n, c, .05, r2=.95 + .2 * n, brillo=.1)
    if n >= 1: bola(0, 0, 1.35, 1.2, c, (1, 1, .3)); [tubo([(x, -.5, 1.4), (x * 1.18, -.75, .6), (x * 1.2, -.75, -.9)], .16, c) for x in (-1.05, .25, 1.1)]; bola(0, -.3, -1.55, 2.0, c, (1, .7, .12))
@d
def vaso_poco(): _vaso(.2)
@d
def vaso_bien(): _vaso(.72)
@d
def vaso_mucho(): _vaso(1.0)
def _abierta(): caja(0, .55, -.6, 2.6, .14, 1.7, '#C98B4E', .04); caja(0, -.75, -.6, 2.6, .14, 1.7, '#D9A066', .04); [caja(s * 1.25, -.1, -.6, .14, 1.3, 1.7, '#B97A42', .04) for s in (-1, 1)]; caja(0, -.1, -1.4, 2.5, 1.3, .1, '#8A5A34', .03); [caja(s * 1.75, -.1, .45, 1.1, 1.25, .12, '#D9A066', .04, (0, s * 28, 0)) for s in (-1, 1)]
@d
def caja_algo(): _abierta(); bola(0, 0, .45, .85, K, brillo=.2); [tubo([(s * .3, 0, 1.2), (s * .45, 0, 1.7)], .07, K) for s in (-1, 1)]; ojos(0, -.8, .55, .28, .15, 'sorpresa'); [tubo([(1.4 * math.sin(a), .3, .6 + 1.4 * math.cos(a)), (1.75 * math.sin(a), .3, .6 + 1.75 * math.cos(a))], .06, Y) for a in (-.9, -.45, 0, .45, .9)]
@d
def caja_nada(): _abierta(); tubo([(-.5, .1, .3), (-.2, .1, .7), (.1, .1, .4), (.5, .1, .9), (.3, .1, 1.3)], .03, PL); bola(.3, .1, 1.35, .16, N); [caja(.3 + s * .22, .1, 1.45, .3, .04, .16, PL, .02, (0, s * -25, 0)) for s in (-1, 1)]
@d
def candado(): caja(0, 0, -.5, 2.0, .8, 1.6, Y, .25, brillo=.2); aro(0, 0, .5, .65, .18, PL, (90, 0, 0)); [tubo([(s * .65, 0, .5), (s * .65, 0, .1)], .18, PL) for s in (-1, 1)]; cil(0, -.42, -.4, .24, .1, N, .03, (90, 0, 0)); caja(0, -.42, -.75, .16, .1, .5, N, .04)
@d
def zancos(): [(tubo([(s * .7, 0, 1.0), (s * .8, 0, -1.9)], .13, M), caja(s * .72, -.15, -.35, .55, .8, .16, O, .05), bola(s * .72, -.2, -.1, .33, R, (1, 1.4, .7)), tubo([(s * .72, 0, .1), (s * .5, 0, 1.1)], .16, B)) for s in (-1, 1)]; texto('ísimo', 0, -.2, 1.7, 1.0, R, .1)
@d
def recibo(): caja(0, 0, .1, 2.0, .1, 3.2, W, .04, (0, -6, 0)); [caja(-.2 + .03 * i, -.08, 1.1 - i * .38, 1.1, .04, .1, PL, .02, (0, -6, 0)) for i in range(5)]; [caja(.75, -.08, 1.0 - i * .38, .3, .04, .1, N, .02, (0, -6, 0)) for i in range(5)]; caja(.05, -.08, -1.0, 1.5, .04, .22, R, .03, (0, -6, 0))
@d
def devuelve(): caja(0, 0, -.4, 2.0, 1.4, 1.6, '#D9A066', .08); caja(0, -.02, -.4, .4, 1.42, 1.62, '#F3D9B8', .02); tubo([(1.6, -.6, -.2), (1.7, -.6, 1.3), (.2, -.6, 1.7), (-1.1, -.6, 1.3)], .15, R); cil(-1.35, -.6, 1.1, .42, .6, R, .03, (0, -130, 0), r2=.02)
@d
def probador(): caja(0, .7, .1, 3.2, .2, 3.8, '#6B3FD0', .1); caja(0, 0, 2.0, 3.6, 1.5, .24, GD, .08); [tubo([(s * 1.6, -.5, 1.9), (s * 1.6, -.5, -1.85)], .1, GD) for s in (-1, 1)]; [cil(-1.35 + i * .3, -.55, .0, .2, 3.6, R if i % 2 else '#B52A36', .05) for i in range(4)]; [cil(1.05 + i * .3, -.55, .0, .2, 3.6, R if i % 2 else '#B52A36', .05) for i in range(2)]; caja(.35, .55, .2, 1.0, .06, 2.4, '#CFEBFF', .04, brillo=.1)
# ── fondos
def castillo(noche):
    p, q, s, c = ('#3A2E63', '#46387A', '#2A2148', '#8FB6FF') if noche else ('#D9CCF5', '#E6DCFA', '#B99AD9', '#BDEBFF')
    caja(0, 6, 1.5, 34, .4, 18, p, .02, brillo=.9); [caja(-14 + i * 2.8 + (j % 2) * 1.4, 5.7, -3 + j * 1.7, 2.6, .15, 1.5, q, .12, brillo=.9) for i in range(11) for j in range(7)]; caja(0, -1, -5.7, 40, 13, 1, s, .1, brillo=.8); bola(0, -2.2, -5.15, 6.2, R if noche else '#F08A9B', (1.5, .6, .03))
    for x in (-7.4, 7.4):
        caja(x, 5.5, 2.2, 3.0, .3, 4.2, GD, .3); caja(x, 5.35, 2.2, 2.5, .2, 3.7, c, .2, luz=.5); caja(x, 5.2, 2.2, .14, .2, 3.7, GD, .03); caja(x, 5.2, 2.4, 2.5, .2, .14, GD, .03)
        [cil(x + s * 1.9, 5, 2.0, .4, 5.4, R, .1) for s in (-1, 1)]
    if noche: bola(7.9, 5.15, 3.4, .5, '#FFF3B8', (1, .2, 1), luz=1.5)
    tubo([(-4, 5, 6.2), (0, 5, 5.4), (4, 5, 6.2)], .08, N); [(cil(x, 5, 5.0 - abs(x) * -.1, .1, .5, W), bola(x, 5, 5.45 + abs(x) * .1, .14, Y, (1, 1, 1.5), luz=3)) for x in (-1.2, 0, 1.2)]
    pon(murcielago, dx=-3.4, dy=4.5, dz=4.4, k=.35); pon(murcielago, dx=4.0, dy=4.5, dz=3.6, k=.28)
def directo(noche):
    p, s = ('#16245A', '#0F1A42') if noche else ('#BFE6FF', '#8FC7F0')
    caja(0, 7, 1.5, 34, .4, 18, p, .02, brillo=.9, luz=0 if noche else .3); caja(0, -1, -5.7, 40, 13, 1, s, .1, brillo=.4)
    for i, (x, z, c) in enumerate(((-8.6, 3.6, R), (-5.4, 4.2, Y), (5.4, 4.2, G), (8.6, 3.6, V), (-8.8, .9, B), (8.8, .9, O))): caja(x, 6, z, 2.9, .4, 2.1, N, .18, (0, 0, -x * 1.2)); caja(x, 5.75, z, 2.6, .1, 1.8, c, .1, (0, 0, -x * 1.2), luz=.35); bola(x, 5.6, z - .1, .5, W, (1, .2, 1)); ojos(x, 5.3, z, .18, .08, 'feliz')
    [(tubo([(x, 4, 6.8), (x, 4, 5.9)], .06, N), cil(x, 4, 5.6, .55, .7, N, .06, (18, 0, 0), r2=.3), cil(x, 3.9, 5.2, .5, .08, '#FFF3B8', .02, (18, 0, 0), luz=2.5)) for x in (-3.2, 0, 3.2)]
    cil(0, 1.5, -5.0, 5.6, .35, '#3E5BD9' if noche else W, .1); aro(0, 1.5, -4.82, 5.5, .1, R, luz=.8); caja(0, 6.4, 4.4, 4.6, .3, 1.3, R, .3); texto('EN DIRECTO', 0, 6.1, 4.4, .72, W, .05, luz=.8)
P2 = {'vla': vla, 'pow': pow_}
def todos():
    for q in P2:
        for p in POSES: yield f'{q}-{p}'
        for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'{q}-{p}-b'
    yield from (*(k for k in D if k != 'cepillo'), *(f'fondo-{a}-{b}' for a in ('castillo', 'directo') for b in ('peque', 'teen')))
ALTO = {'tatu': 5.6, 'cama_v': 4.6, 'ru_despierta': 4.6, 'ru_acuesta': 4.8, 'ru_levanta': 5.2, 'ru_ducha': 5.0, 'ru_viste': 5.0, 'ru_peina': 5.0, 'murcielago': 4.9, 'camara': 4.6, 'rec': 3.6, 'eco_pantalla': 5.0, 'espejo_sin': 4.6, 'espejo_vla': 4.6, 'probador': 4.8, 'zancos': 5.6, 'ru_cole': 4.6, 'hu_i': 4.2}
CZ = {'cama_v': -.2, 'ru_despierta': .1, 'ru_acuesta': .2, 'camara': -.35, 'ru_ducha': .1, 'ru_cole': .1, 'recibo': .1, 'candado': 0, 'devuelve': .3, 'caja_algo': .1, 'zancos': .1, 'tatu': .4, 'espejo_sin': -.1, 'espejo_vla': -.1, 'ru_desayuna': -.4, 'probador': .1}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        if os.environ.get('NUEVO') and os.path.exists(f'{out}/{n}.webp'): continue
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m[:4] in ('vla-', 'pow-'): p = m[4:]; P2[m[:3]](p, ab); render(f, 460, 520, 5.7, (.05, 0, .15), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): (castillo if 'castillo' in m else directo)(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.4), (0, 0, CZ.get(m, 0)), {'vaso_poco': 20, 'caja_algo': 22, 'caja_nada': 30, 'ru_desayuna': 20}.get(m, 10), 0 if m[:3] in ('hu_', 'em_', 'esp', 'rec', 'pro', 'zan', 'mur', 'pro') else -14, ms)
        print('hecho', n, flush=True)
