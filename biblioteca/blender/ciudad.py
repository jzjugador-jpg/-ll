"""Unidad «La ciudad y mis planes»: el Váter Volador, los edificios, los transportes, las gotas, el cinturón, el trampolín y la casa de Shhh.
Uso: python ciudad.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import R, G, B, Y, O, K, V, T, N, W, M, POSES, FELIZ, POSTURA, eco
from antes import pon
PL, PA, GR, CU = '#C9D3E3', '#FFF6E0', '#7E8BA6', '#8A5A34'
def vat(p, ab=False):
    """piloto, capitán y compañía aérea entera. Vuela muy bien; el problema es adónde"""
    q = FELIZ.get(p, p); arriba = p in ('feliz', 'baile1', 'baile2', 'hola', 'sorpresa')
    for s in (-1, 1): caja(s * 1.95, .75, .15, 1.9, .2, 1.05, R, .1, (0, s * (-22 if arriba else 14), 0)); caja(s * 2.35, .62, .15 + (.18 if arriba else -.12), .3, .24, 1.0, W, .06, (0, s * (-22 if arriba else 14), 0))
    caja(0, .75, 1.05, 2.5, .95, 2.0, W, .28); caja(0, .72, 2.1, 2.7, 1.1, .26, '#DCE5F2', .1); cil(.95, .1, 1.75, .14, .22, Y, .04, (90, 0, 0)); cil(0, .1, -1.1, .78, 1.3, W, .16, r2=1.0); bola(0, -.15, -.3, 1.2, W, (1.02, 1.05, .52)); aro(0, -.2, .08, .98, .2, '#EEF2FA', (0, 0, 0)); cil(0, -.2, .06, .85, .06, '#8FD3FF', .02, brillo=.08)
    for s in (-1, 1): cil(s * .98, .55, -1.25, .3, 1.0, '#9FB2CF', .1); cil(s * .98, .55, -2.0, .27, .7, O, .02, (180, 0, 0), r2=.03, luz=.8); cil(s * .98, .42, -1.9, .14, .45, Y, .02, (180, 0, 0), r2=.02, luz=1.5)
    bola(0, .62, 2.2, 1.05, CU, (1.05, .75, .52)); [bola(s * 1.12, .45, 1.75, .3, CU, (.6, .8, 1.3)) for s in (-1, 1)]
    if p == 'gafas': [(cil(s * .5, .02, 1.22, .46, .2, CU, .06, (90, 0, 0)), cil(s * .5, -.1, 1.22, .36, .08, '#2A2F55', .03, (90, 0, 0), brillo=.08)) for s in (-1, 1)]; caja(0, .05, 1.22, .3, .12, .14, CU, .04)
    else: [(cil(s * .45, -.12, 2.28, .36, .2, Y, .06, (90, 0, 0)), cil(s * .45, -.24, 2.28, .27, .08, '#8FD3FF', .03, (90, 0, 0), brillo=.08)) for s in (-1, 1)]; ojos(0, .24, 1.25, .5, .25, {'achis': 'mal'}.get(q, q))
    boca(0, .22, .72, .3, {'mareo': 'mal'}.get(p, q), abierta=ab); [bola(s * .95, .24, .85, .17, K, (1, .4, .75)) for s in (-1, 1)]
    tubo([(-.7, -.95, -.55), (0, -1.15, -.72), (.7, -.95, -.55)], .2, B); tubo([(.55, -1.0, -.6), (1.2, -.9, -.9), (1.75, -.6, -.7)], .17, B)
    for s, m in zip((1, -1), POSTURA[p]): h = (m[0] * .98, m[1] - .55, m[2] * .85 + .2); tubo([(s * 1.1, .2, .7), (s * 1.5, -.3, (h[2] + .7) / 2 - .15), h], .13, PL); bola(*h, .27, W)
D = {}
def d(f): D[f.__name__] = f; return f
# ── los sitios de la ciudad
def _casa(c, c2, letrero=None, col=W, w=3.2, h=2.4):
    caja(0, .3, -.5, w, 2.0, h, c, .14); caja(0, .2, h / 2 - .45, w + .3, 2.3, .3, c2, .1); caja(0, -.72, -1.15, .8, .12, 1.1, c2, .08); bola(.25, -.82, -1.15, .07, Y); [caja(s * (w / 2 - .55), -.72, -.95, .62, .1, .7, '#BFEAFF', .08) for s in (-1, 1)]
    if letrero: caja(0, -.8, .12, w * .82, .16, .6, c2, .1); texto(letrero, 0, -.9, .1, .42, col, .02)
    caja(0, 0, -1.78, w + .8, 2.9, .2, '#C9B79A', .08)
@d
def lu_cine():
    _casa('#5B3FB0', R, 'CINE', Y); caja(0, .1, 1.35, 1.9, .9, 1.0, N, .14); pon(lambda: (cil(0, 0, 0, .6, .3, W, .05, (90, 0, 0)), [cil(math.cos(a) * .32, -.17, math.sin(a) * .32, .13, .06, N, .01, (90, 0, 0)) for a in (0, 1.26, 2.5, 3.77, 5.03)]), dy=-.45, dz=1.35, k=.72); [bola(-1.4 + i * .4, -.95, .5, .08, Y, luz=2) for i in range(8)]
@d
def lu_parque():
    bola(0, 0, -1.5, 2.1, G, (1, .7, .18)); [(cil(x, .3, -.6, .16, 1.5, M, .04), bola(x, .3, z, r, c)) for x, z, r, c in ((-1.2, .55, .85, '#4FA83D'), (1.35, .3, .7, '#6CC35A'))]; tubo([(.1, -.3, -1.3), (.35, -.3, .5), (.6, -.3, -1.3)], .07, R); tubo([(-.55, -.6, .1), (-.1, -.55, -.2), (.3, -.5, -1.0), (.8, -.6, -1.25)], .16, Y); caja(-.75, -.8, -1.05, .9, .35, .12, M, .04)
@d
def lu_super(): _casa('#34B36B', '#1F7A4D', 'SÚPER'); pon(lambda: (caja(0, 0, .1, 1.0, .7, .6, PL, .1, brillo=.2), [cil(s * .3, -.2, -.35, .14, .12, N, .03, (90, 0, 0)) for s in (-1, 1)], bola(-.2, 0, .5, .26, R), bola(.2, 0, .5, .24, O), tubo([(.5, 0, .3), (.85, 0, .65)], .06, N)), dx=0, dy=-.1, dz=1.45, k=1.1)
@d
def lu_hospital(): _casa(W, '#8FD3FF'); caja(0, -.2, 1.5, 1.35, .5, 1.35, W, .2); caja(0, -.5, 1.5, .95, .1, .3, R, .06); caja(0, -.5, 1.5, .3, .1, .95, R, .06); caja(0, -.8, .12, 1.9, .16, .5, R, .1); texto('HOSPITAL', 0, -.9, .1, .3, W, .01)
@d
def lu_museo():
    caja(0, .3, -.45, 3.2, 1.8, 2.0, '#F3E3C2', .08); [cil(-1.2 + i * .8, -.8, -.5, .2, 1.8, W, .05) for i in range(4)]; caja(0, -.2, .55, 3.7, 2.2, .3, '#E8C98A', .06); [caja(0, -.2, .85 + i * .24, 3.3 - i * .75, 2.0, .26, '#F3E3C2', .05) for i in range(4)]; [caja(0, -.9 - i * .25, -1.45 - i * .15, 3.4 + i * .3, .6, .16, '#E8C98A', .03) for i in range(3)]; texto('MUSEO', 0, -1.4, .55, .36, M, .02)
@d
def lu_piscina():
    caja(0, 0, -.9, 4.2, 3.0, .5, W, .16); caja(0, 0, -.68, 3.6, 2.4, .2, '#5DB8F5', .1, brillo=.08); [tubo([(-1.5, y, -.56), (-.5, y + .15, -.56), (.5, y, -.56), (1.5, y + .15, -.56)], .05, W) for y in (-.6, .3)]; aro(.7, -.35, -.5, .42, .17, R, (0, 0, 0)); [tubo([(-1.7 + dx, .9, -.7), (-1.7 + dx, .9, .7), (-1.5 + dx, .3, .8)], .07, PL) for dx in (0, .5)]; caja(1.5, 1.1, .4, .5, .9, .16, B, .05); cil(1.5, 1.3, -.2, .12, 1.2, PL, .03)
@d
def lu_biblio(): _casa('#C98B4E', '#8A5A34', 'BIBLIOTECA', PA) if False else _casa('#C98B4E', '#8A5A34'); [caja(-1.0 + i * .42, 0, 1.3 + (i % 2) * .1, .36, .8, 1.2 + (i % 2) * .2, c, .06, (0, 14 if i == 5 else 0, 0)) for i, c in enumerate((R, Y, B, G, V, O))]; caja(0, -.8, .12, 2.6, .16, .5, '#5A3214', .1); texto('BIBLIOTECA', 0, -.9, .1, .32, W, .01)
@d
def lu_resta(): _casa('#FFE7B8', R); [caja(-1.4 + i * .47, -1.0, .2, .47, .7, .14, W if i % 2 else R, .04, (28, 0, 0)) for i in range(7)]; pon(lambda: (cil(0, 0, 0, .9, .14, W, .05, (90, 0, 0)), cil(0, -.1, 0, .6, .08, '#E3E8F2', .02, (90, 0, 0)), caja(-1.2, -.05, 0, .13, .1, 1.5, PL, .04), caja(1.2, -.05, 0, .2, .1, 1.5, PL, .06)), dz=1.55, dy=-.2, k=.75)
@d
def lu_panaderia(): _casa('#FFD9A0', '#B9743A', 'PAN', W); pon(lambda: (tubo([(-1.0, 0, -.1), (-.5, -.1, .35), (0, -.15, .45), (.5, -.1, .35), (1.0, 0, -.1)], .34, '#E0A050'), [tubo([(x, -.35, .2), (x + .15, -.25, .7)], .06, '#B9743A') for x in (-.45, 0, .4)]), dz=1.3, dy=-.2, k=1.0)
@d
def lu_estacion(): _casa('#8FA8FF', '#3E4FA8', 'TREN', W); cil(0, -.1, 1.45, .8, .5, W, .1, (90, 0, 0)); aro(0, -.3, 1.45, .8, .12, '#3E4FA8', (90, 0, 0)); tubo([(0, -.42, 1.45), (0, -.42, 1.95)], .06, N); tubo([(0, -.42, 1.45), (.35, -.42, 1.3)], .06, N)
# ── cómo voy
@d
def tp_bus(): caja(0, 0, .1, 4.0, 1.7, 1.9, R, .3); caja(0, 0, -.55, 4.06, 1.74, .24, Y, .08); [caja(-1.45 + i * .85, -.86, .5, .66, .08, .7, '#BFEAFF', .1) for i in range(3)]; caja(1.4, -.86, .15, .72, .08, 1.35, '#BFEAFF', .08); [(cil(x, -.75, -.95, .42, .3, N, .07, (90, 0, 0)), cil(x, -.92, -.95, .18, .1, PL, .03, (90, 0, 0))) for x in (-1.2, 1.1)]; caja(0, -.3, 1.2, 1.5, .8, .35, N, .1); texto('BUS', 0, -.74, 1.18, .32, Y, .01)
@d
def tp_metro(): caja(0, .6, .1, 4.2, .4, 3.4, '#3A3F63', .5); cil(0, .35, .1, 1.75, .3, N, .1, (90, 0, 0)); caja(0, 0, -.1, 2.2, 1.2, 2.4, PL, .4, brillo=.2); caja(0, -.62, .4, 1.6, .08, .8, '#2A2F55', .16, brillo=.1); caja(0, -.6, -.45, 2.24, .1, .3, B, .06); [bola(s * .7, -.66, -.85, .16, Y, (1, .5, 1), luz=1) for s in (-1, 1)]; [caja(s * .7, -.8, -1.5, .14, 1.6, .12, GR, .03) for s in (-1, 1)]; texto('M', 0, -.7, .98, .4, R, .02)
@d
def tp_avion(): tubo([(-1.8, 0, 0), (0, 0, 0), (1.7, 0, .05)], .55, W); bola(1.85, 0, .05, .5, B); caja(0, -.9, -.1, 1.0, 1.8, .14, B, .06, (0, 0, -14)); caja(-.1, .9, .15, .9, 1.4, .14, B, .06, (0, 0, 14)); caja(-1.8, 0, .8, .7, .16, 1.1, R, .07, (0, -20, 0)); [bola(x, -.52, .15, .13, '#8FD3FF', (1, .3, 1)) for x in (-1.0, -.5, 0, .5, 1.0)]
@d
def tp_pie():
    for x, z, g in ((-.75, -.35, -10), (.85, .25, 14)): caja(x, 0, z, 1.6, .9, .55, R if x < 0 else B, .24, (0, -g, 0)); caja(x - .4, 0, z + .5, .75, .8, .75, R if x < 0 else B, .2, (0, -g, 0)); caja(x, 0, z - .32, 1.75, 1.0, .2, W, .08, (0, -g, 0)); [caja(x + .05 + i * .22, 0, z + .32 - i * .05, .08, .5, .06, W, .02, (0, -g, 0)) for i in range(3)]
    [bola(x, .1, -1.35, .16, '#D9C79A', (1.4, 1, .6)) for x in (-1.9, -1.5, -.1, .3)]
# ── A + EL = AL: dos gotas que se juntan. Con LA no se mezcla: agua y aceite
def _gota(c, k=1, f='feliz'): bola(0, 0, -.35 * k, 1.15 * k, c, brillo=.08); cil(0, 0, .72 * k, .98 * k, 1.5 * k, c, .02, r2=.03, brillo=.08); ojos(0, -1.05 * k, -.2 * k, .36 * k, .19 * k, f); boca(0, -1.12 * k, -.68 * k, .22 * k, 'feliz'); bola(-.55 * k, -.8 * k, .15 * k, .16 * k, W, (.7, .4, 1.3), luz=.5)
@d
def gota_a(): _gota('#5DB8F5', f='ok')
@d
def gota_el(): _gota('#3E8BFF', f='ok')
@d
def gota_al(): _gota('#2F6FE4', 1.35)
@d
def gota_la(): bola(0, 0, 0, 1.25, '#FFC933', (1.15, 1, .95), brillo=.06); ojos(0, -1.15, .15, .38, .19, 'ok'); boca(0, -1.2, -.35, .22, 'ok'); bola(-.65, -.85, .5, .18, W, (1.2, .4, .7), luz=.5); [bola(x, -.2, z, r, '#FFD95E', brillo=.06) for x, z, r in ((1.55, .8, .2), (-1.6, -.7, .16), (1.5, -.9, .13))]
# ── EN es el cinturón: solo si hay asiento
@d
def asiento(): caja(0, .55, .75, 2.4, .6, 2.9, B, .32); caja(0, -.35, -.75, 2.6, 2.0, .75, '#2F6FE4', .28); caja(0, .45, 2.15, 1.4, .55, .75, B, .24); [caja(s * 1.45, -.2, -.1, .3, 1.7, .3, PL, .1) for s in (-1, 1)]; [cil(s * .9, -.2, -1.5, .12, .9, GR, .03) for s in (-1, 1)]
@d
def hebilla(): caja(-1.35, 0, 0, 1.8, .16, .75, N, .06); caja(1.35, 0, 0, 1.8, .16, .75, N, .06); caja(0, -.05, 0, 1.5, .4, 1.3, PL, .16, brillo=.15); caja(0, -.28, 0, .75, .12, .6, R, .08); texto('EN', 0, -.36, 0, .4, W, .02)
# ── VOY A es el trampolín
@d
def trampolin(): caja(-1.3, .2, -.6, .5, .5, 3.4, PL, .1); [caja(-1.75, -.1, -1.9 + i * .55, .7, .16, .14, GR, .04) for i in range(6)]; caja(.3, 0, 1.15, 3.7, 1.3, .26, R, .1); caja(1.9, 0, 1.16, .5, 1.32, .28, W, .08); caja(-1.3, .0, -2.25, 1.6, 1.4, .25, GR, .08)
@d
def agua_sal(): caja(0, .2, -.7, 4.6, 2.2, 1.6, '#5DB8F5', .3, brillo=.06); [tubo([(-2.1, y, .12), (-1.0, y, .32), (0, y, .12), (1.0, y, .32), (2.1, y, .12)], .16, c) for y, c in ((-.9, '#8FD3FF'), (.2, W))]
# ── direcciones
def _flecha(c, g):
    caja(0, 0, 0, 3.4, .5, 3.4, c, .5); pon(lambda: None)
    a = math.radians(g); P = lambda x, z: (x * math.cos(a) + z * math.sin(a), -.42, -x * math.sin(a) + z * math.cos(a)); tubo([P(0, -1.0), P(0, .9)], .2, W); tubo([P(-.7, .3), P(0, 1.0)], .2, W); tubo([P(.7, .3), P(0, 1.0)], .2, W)
@d
def fl_recto(): _flecha(G, 0)
@d
def fl_der(): _flecha(B, 90)
@d
def fl_izq(): _flecha(R, -90)
@d
def brujula(): cil(0, 0, 0, 1.7, .5, Y, .14, (90, 0, 0)); cil(0, -.22, 0, 1.4, .12, W, .03, (90, 0, 0)); [texto(t, x, -.32, z, .5, N, .01) for t, x, z in (('N', 0, 1.02), ('S', 0, -1.02), ('E', 1.02, 0), ('O', -1.02, 0))]; caja(.28, -.36, .28, .3, .08, .95, R, .04, (0, 45, 0)); caja(-.28, -.36, -.28, .3, .08, .95, B, .04, (0, 45, 0)); bola(0, -.4, 0, .16, N); aro(0, 0, 1.95, .28, .08, Y, (90, 0, 0))
@d
def semaforo(): caja(0, 0, .5, 1.5, 1.0, 3.2, N, .3); [bola(0, -.5, .5 + z, .42, c, (1, .5, 1), luz=l) for z, c, l in ((1.0, R, .3), (0, Y, .3), (-1.0, G, 1.6))]; cil(0, 0, -1.6, .15, 1.2, GR, .03)
@d
def cofre(): caja(0, 0, -.6, 3.2, 1.8, 1.5, M, .14); caja(0, .5, .75, 3.2, .5, 1.6, M, .16, (-22, 0, 0)); [caja(x, -.03, -.6, .3, 1.86, 1.55, Y, .05) for x in (-1.2, 1.2)]; caja(0, -.95, -.2, .6, .15, .6, Y, .08); random.seed(3); [bola(random.uniform(-1.3, 1.3), random.uniform(-.6, .4), .15 + random.uniform(0, .3), .26, Y, (1, 1, .5), brillo=.15) for _ in range(22)]
# ── la casa de Shhh
@d
def casa_shhh(): bola(0, .2, -1.75, 2.1, '#6E63B0', (1, .7, .14)); caja(0, .3, -.45, 2.2, 1.8, 2.2, '#5B5FA8', .2); cil(0, .3, 1.35, 1.75, 1.6, '#3A3A7A', .06, r2=.1); caja(0, -.65, -.85, .75, .12, 1.3, '#2A2F55', .3); bola(.22, -.74, -.85, .07, Y); caja(.0, -.65, .32, .6, .1, .5, '#FFE9A8', .12, luz=1); tubo([(.75, .3, 1.4), (.75, .3, 2.1)], .17, '#5B5FA8'); caja(-1.55, -.5, -1.2, .1, .1, 1.0, M, .03); caja(-1.55, -.55, -.65, .7, .3, .45, PL, .1)
@d
def lista_am():
    caja(0, 0, 0, 2.9, .14, 3.9, PA, .08, (0, 4, 0)); texto('AMIGOS', .05, -.1, 1.35, .56, N, .012, (90, -4, 0)).data.bevel_depth = .004; [tubo([(-1.1, -.1, .7 - i * .55), (1.1, -.1, .62 - i * .55)], .025, '#9FB2CF') for i in range(5)]; cil(1.35, -.3, -1.5, .12, 1.7, Y, .03, (0, 40, 0)); cil(.72, -.3, -2.2, .12, .35, '#F2D3A8', .01, (0, 220, 0), r2=.02)
@d
def cama_mesa():
    caja(0, 0, -1.55, 4.8, 3.0, .2, '#8A7FC0', .08); caja(-1.1, .3, -1.0, 2.0, 1.5, .55, M, .12); caja(-1.0, .3, -.62, 1.75, 1.4, .3, '#8FA8FF', .12); bola(-1.7, .3, -.35, .42, W, (.8, 1.2, .45)); caja(-2.1, .3, -.55, .18, 1.5, 1.3, M, .06); caja(1.35, 0, -.6, 1.4, 1.2, .16, M, .05); [cil(1.35 + s * .5, 0, -1.05, .09, .9, M, .02) for s in (-1, 1)]; cil(1.35, -.1, -.48, .42, .06, W, .02); caja(1.35, .9, 1.0, 1.0, .1, 1.2, PA, .04)
@d
def vat_todos():
    pon(lambda: vat('feliz', True), k=.92, dz=.15); [(bola(x, -.5, .28, .36, c), ojos(x, -.8, .34, .12, .07, 'feliz'), boca(x, -.82, .2, .07, 'feliz')) for x, c in ((-.62, O), (0, G), (.62, V))]
@d
def eco_lapiz(): pon(lambda: eco('triste'), dz=.25, dx=-.55, k=.88); pon(lista_am, dx=1.55, dy=-.4, dz=-.55, k=.52)
def ciudad(noche):
    s, su, ac = ('#2A2F78', '#4A4486', '#6D63B8') if noche else ('#A9DDF7', '#8A90A8', '#E3D7C0')
    CS = ('#4B4A94', '#5D4F9E', '#3F5A9E', '#6A4F94', '#46619A') if noche else ('#FF9F7A', '#FFD36E', '#8ED6C8', '#F49AC0', '#A9B8FF')
    caja(0, 16, 3, 60, .4, 30, s, .01, brillo=.95, luz=0 if noche else .45); random.seed(11); x = -14.5
    while x < 14.5:
        w, h = random.uniform(1.8, 2.8), random.uniform(3.5, 6.2); h = h * (.62 if abs(x + w / 2) < 5 else 1); c = random.choice(CS); caja(x + w / 2, 6, -4.8 + h / 2, w - .12, 2, h, c, .1); caja(x + w / 2, 5.9, -4.8 + h, w + .1, 2.3, .26, W if not noche else '#8A7FC0', .06)
        for i in range(2):
            for j in range(int((h - 1.2) / 1.05)): q = noche and random.random() < .55; caja(x + w * (.3 + .4 * i), 4.95, -3.3 + j * 1.05, .46, .1, .6, '#FFE08A' if q else '#5A62A8' if noche else '#EAF7FF', .06, luz=1.6 if q else 0)
        x += w
    caja(0, 1, -5.3, 60, 7, 1.0, ac, .08, brillo=.85); caja(0, -4, -6.4, 60, 7, 2.2, su, .05, brillo=.9); [caja(-12 + i * 2.7, -2.6, -5.28, 1.5, .5, .08, W, .02) for i in range(10)]
    for q in (-9.8, 9.8): cil(q, .3, -2.4, .12, 5.0, N, .03); tubo([(q, .3, .1), (q, .3, .6), (q - math.copysign(.9, q), .3, .6)], .1, N); bola(q - math.copysign(.9, q), .3, .42, .3, Y, luz=3 if noche else .4)
    [(cil(q, 2.4, -4.2, .16, 1.5, M, .04), bola(q, 2.4, -2.9, .95, '#3C8F5A' if noche else '#4FA83D')) for q in (-6.6, 6.9, 12.4, -12.6)]
    bola(9.2, 14, 5.4, .95, '#FFF3B8' if noche else Y, (1, .3, 1), luz=1.2)
    if noche: [bola(random.uniform(-13, 13), 14, random.uniform(3.5, 7), random.uniform(.04, .1), W, luz=3) for _ in range(36)]
    else: [bola(x + dx, 12, z + dz, r, W, (1, .4, .8)) for x, z in ((-5, 5.4), (3.0, 5.2)) for dx, dz, r in ((-.9, 0, .55), (0, .25, .8), (.9, 0, .6))]
def todos():
    for p in POSES: yield 'vat-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'vat-{p}-b'
    yield from (*D, 'fondo-ciudad-peque', 'fondo-ciudad-teen')
ALTO = {'tp_avion': 4.6, 'tp_metro': 4.4, 'tp_bus': 4.4, 'gota_a': 3.7, 'gota_el': 3.7, 'gota_al': 4.9, 'gota_la': 3.9, 'asiento': 5.0, 'hebilla': 4.6, 'trampolin': 5.0, 'agua_sal': 4.8, 'fl_recto': 3.6, 'fl_der': 3.6, 'fl_izq': 3.6, 'semaforo': 4.7, 'casa_shhh': 5.0, 'lista_am': 4.7, 'cama_mesa': 5.2, 'vat_todos': 6.0, 'eco_lapiz': 6.0, 'lu_piscina': 4.8, 'cofre': 4.4, 'lu_parque': 4.7, 'lu_museo': 4.7}
CZ = {'tp_metro': .1, 'gota_a': .1, 'gota_el': .1, 'gota_al': .15, 'asiento': .4, 'trampolin': -.3, 'agua_sal': -.4, 'casa_shhh': .2, 'lista_am': -.1, 'cama_mesa': -.3, 'lu_piscina': -.4, 'lu_parque': -.2, 'lu_museo': 0, 'tp_bus': .1, 'tp_avion': .1, 'brujula': .2, 'semaforo': 0}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40)); FR = ('gota_a', 'gota_el', 'gota_al', 'gota_la', 'asiento', 'hebilla', 'trampolin', 'agua_sal', 'fl_recto', 'fl_der', 'fl_izq', 'brujula', 'lista_am', 'vat_todos', 'eco_lapiz', 'semaforo', 'tp_metro')
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('vat-'): p = m[4:]; vat(p, ab); render(f, 520, 540, 6.5, (.05, 0, .2), 8, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('fondo'): ciudad(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 5.0), (0, 0, CZ.get(m, .15)), 24 if m == 'lu_piscina' else 20 if m == 'cama_mesa' else 10, 0 if m in FR else -14, ms)
        print('hecho', n, flush=True)
