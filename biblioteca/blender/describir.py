"""Unidad «¿Cómo es? Describo a mi gente»: Plim, doce vecinos para el «¿quién es?», sus copias con un detalle cambiado y los retratos por capas.
Uso: python describir.py CARPETA [nombres… | i/n]
Los retratos (re_base y rs_base) y sus piezas usan la misma cámara: en la web se ponen una encima de otra."""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import bpy
from personajes import ojos, boca
from iconos import estrella
from heroes import miembros, POSES, R, G, B, Y, O, K, V, T, N, W, M, eco
P, P2 = '#8FA8FF', '#6F8BF0'
HAIR = {'rubio': '#F7C948', 'moreno': '#5A3A28', 'negro': '#2E2740', 'pelirrojo': '#E2672E', 'blanco': '#EDEDF5', 'azul': '#3E8BFF'}
IRIS = {'azul': '#2F86FF', 'verde': '#23A95A', 'marron': '#8A4B22'}
# ── Plim: un ojo, dos antenas y ninguna idea de quién es
def ojo1(p, z=1.05):
    e = {'baile1': 'feliz', 'baile2': 'feliz', 'achis': 'mal'}.get(p, p)
    if e in ('feliz', 'mal', 'mareo', 'duerme'): ojos(0, -1.27, z, 0, .4, e) if e != 'mal' else tubo([(-.42, -1.25, z + .28), (.3, -1.27, z), (-.42, -1.25, z - .28)], .1, N)
    else:
        k = 1.2 if e == 'sorpresa' else 1; dx, dz = {'piensa': (.12, .15), 'senala': (.12, 0)}.get(e, (.03, 0)); bola(0, -.93, z, .52 * k, W, (1, .62, 1)); bola(dx, -1.27, z + dz, .3, T, (1, .4, 1)); bola(dx, -1.36, z + dz, .19, N, (1, .4, 1)); bola(dx - .1, -1.44, z + dz + .13, .08, W, luz=1)
    if e == 'gafas': caja(0, -1.45, z + .03, 1.25, .14, .62, N, .08, brillo=.08); caja(-.25, -1.54, z + .14, .3, .02, .12, '#8FB6FF', .01, luz=.5)
def antenas(z=1.95, sx=.4):
    for s in (-1, 1): tubo([(s * sx, 0, z), (s * (sx + .15), 0, z + .55)], .08, P2); bola(s * (sx + .16), 0, z + .6, .21, K if s > 0 else Y)
def plim(p, ab=False):
    tubo([(0, 0, .9), (0, 0, 0), (0, 0, -.7)], 1.05, P); bola(0, 0, .95, 1.15, P); bola(0, 0, -1.2, 1.4, P, (1.1, .9, .35)); bola(0, -.55, -.35, .7, '#C5D2FF', (1, .8, 1)); miembros(p, P2, P2, .95, 0, P, -1.2, .1); ojo1(p); boca(0, -1.12, .3, .28, {'baile1': 'feliz', 'baile2': 'feliz', 'mareo': 'mal', 'gafas': 'ok'}.get(p, p), abierta=ab); antenas(); [bola(s * .72, -.86, .5, .17, '#FF9FD0', (1, .4, .7)) for s in (-1, 1)]
# ── la gente
def _corto(c): bola(0, .22, .72, 1.27, c, (1.02, .95, .82)); [bola(x, -.72 + abs(x) * .32, 1.42 - abs(x) * .12, .36, c, (1.15, .8, .7)) for x in (-.7, -.25, .25, .7)]
def _largo(c):
    _corto(c)
    for s in (-1, 1): tubo([(s * 1.0, -.05, 1.0), (s * 1.24, -.05, .2), (s * 1.22, -.1, -.7), (s * 1.08, -.2, -1.3)], .34, c)
    tubo([(-.6, .5, .3), (-.6, .55, -1.2)], .5, c); tubo([(.6, .5, .3), (.6, .55, -1.2)], .5, c)
def _rizado(c):
    random.seed(4); bola(0, .3, .8, 1.25, c, (1.05, .85, .9))
    for i in range(150):
        t = math.acos(1 - 2 * (i + .5) / 150); f = i * 2.39996; x, q, w = math.sin(t) * math.cos(f), math.sin(t) * math.sin(f), math.cos(t)
        if w < -.5 or (q < -.3 and w < .55 and abs(x) < .85): continue
        bola(x * 1.42, .1 + q * 1.2, .5 + w * 1.25, random.uniform(.26, .36), c)
PELO = {'corto': _corto, 'largo': _largo, 'rizado': _rizado}
def _ojos(c, mal=False):
    for s in (-1, 1): bola(s * .44, -.93, .45, .34, W, (1, .55, 1.05)); bola(s * .44, -1.13, .45, .21, c, (1, .4, 1)); bola(s * .44, -1.2, .45, .11, N, (1, .4, 1)); bola(s * .44 - .07, -1.26, .53, .05, W, luz=1)
def _gafas(c): [aro(s * .47, -1.24, .45, .4, .07, c, (90, 0, 0)) for s in (-1, 1)]; caja(0, -1.26, .5, .2, .09, .09, c, .03); [tubo([(s * .87, -1.18, .5), (s * 1.12, -.3, .5)], .05, c) for s in (-1, 1)]
def _barba(c):
    for e, r in ((-8, .2), (-26, .25), (-46, .29), (-66, .3)):
        for k in range(-5, 6):
            a = k * .29; g = math.radians(e)
            if abs(a) < .4 and e > -40: continue
            bola(math.cos(g) * math.sin(a) * 1.1, -math.cos(g) * math.cos(a) * 1.02, .35 + math.sin(g) * 1.18, r, c)
    tubo([(-.42, -1.1, -.0), (0, -1.17, .07), (.42, -1.1, -.0)], .11, c)
def _bigote(c): [tubo([(0, -1.2, -.0), (s * .3, -1.22, .0), (s * .58, -1.12, -.12), (s * .72, -1.05, .08)], .13, c) for s in (-1, 1)]
def _pecas(): [bola(s * .68 + x, -.98 + abs(x) * .2, .08 + z, .055, '#C9713C', (1, .5, 1)) for s in (-1, 1) for x, z in ((-.13, .03), (0, -.08), (.12, .05), (.02, .13))]
def _gorra(c): bola(0, .1, .98, 1.42, c, (1.04, 1.02, .82)); bola(0, -1.45, 1.13, .85, c, (1.15, 1, .15), (8, 0, 0)); bola(0, .1, 2.12, .13, W)
def _base(piel, camisa, cara=True):
    bola(0, 0, .35, 1.12, piel, (1, .92, 1.05)); [bola(s * 1.1, .05, .3, .24, piel, (.6, 1, 1.1)) for s in (-1, 1)]; cil(0, .05, -.85, .4, .7, piel, .05); cil(0, .1, -1.65, 1.35, 1.3, camisa, .35, r2=.85); aro(0, .05, -1.02, .5, .13, W); bola(0, -1.08, .12, .15, piel, (1, .9, .9)); [bola(s * .72, -.8, .02, .2, '#FF9FA8', (1, .4, .7)) for s in (-1, 1)]
    boca(0, -1.0, -.22, .24, 'feliz')
#        piel,      camisa, pelo,     color,      ojos,     extras
GENTE = {
    'ana': ('#FFD9BE', R, 'largo', 'rubio', 'azul', ()), 'leo': ('#FFE0CC', G, 'corto', 'pelirrojo', 'verde', ('pecas',)), 'marta': ('#A56A43', Y, 'rizado', 'negro', 'marron', ('gafas',)), 'hugo': ('#E8B48C', B, None, 'negro', 'marron', ('barba',)),
    'sara': ('#FFE0CC', V, 'largo', 'pelirrojo', 'verde', ('gafas',)), 'pablo': ('#FFD9BE', O, 'corto', 'blanco', 'azul', ('bigote',)), 'nora': ('#F2C39C', T, 'rizado', 'rubio', 'azul', ('pecas',)), 'ivan': ('#D9A077', R, 'corto', 'negro', 'verde', ('gafas',)),
    'rita': ('#FFD9BE', K, 'corto', 'azul', 'marron', ()), 'nico': ('#C98A5E', G, 'rizado', 'moreno', 'marron', ()), 'eva': ('#8A5636', O, 'largo', 'negro', 'marron', ('gorra',)), 'bruno': ('#FFE0CC', B, 'corto', 'rubio', 'azul', ('barba',))}
CAMBIO = {'ana': {4: 'marron'}, 'leo': {5: ('pecas', 'gafas')}, 'marta': {2: 'largo'}, 'hugo': {5: ()}, 'sara': {3: 'moreno'}, 'pablo': {5: ()}, 'nora': {2: 'corto'}, 'ivan': {4: 'azul'}, 'rita': {3: 'pelirrojo'}, 'nico': {5: ('bigote',)}, 'eva': {5: ()}, 'bruno': {3: 'negro'}}
def persona(q):
    piel, cam, tipo, col, oj, ex = q; _base(piel, cam); _ojos(IRIS[oj])
    if tipo: PELO[tipo](HAIR[col])
    if 'gafas' in ex: _gafas(R if col == 'negro' else N)
    if 'barba' in ex: _barba(HAIR[col])
    if 'bigote' in ex: _bigote(HAIR[col])
    if 'pecas' in ex: _pecas()
    if 'gorra' in ex: _gorra(G)
D = {}
def d(f): D[f.__name__] = f; return f
# ── palabras sueltas: pelucas y pegatinas
def _mani(): bola(0, 0, .35, 1.12, '#F3E7DA', (1, .92, 1.05)); cil(0, .05, -.85, .4, .7, '#F3E7DA', .05); cil(0, .05, -1.3, .75, .25, M, .06)
@d
def pg_largo(): _mani(); _largo(HAIR['rubio'])
@d
def pg_corto(): _mani(); _corto(HAIR['moreno'])
@d
def pg_rizado(): _mani(); _rizado(HAIR['pelirrojo'])
@d
def pg_azules(): _ojos(IRIS['azul'])
@d
def pg_verdes(): _ojos(IRIS['verde'])
@d
def pg_marrones(): _ojos(IRIS['marron'])
@d
def pg_barba(): _mani(); _barba(HAIR['negro'])
@d
def pg_bigote(): _mani(); _bigote(HAIR['negro'])
@d
def pg_gafas(): _gafas(R)
def _figura(h, w, piel, cam, pan, pelo, extra=None):
    """una persona entera: h = altura, w = anchura"""
    z = -2.3; [tubo([(s * .32 * w, 0, z + .2), (s * .34 * w, 0, z + 1.0 * h)], .24 * w, pan) for s in (-1, 1)]; [bola(s * .36 * w, -.15, z + .12, .27, N, (1, 1.4, .7)) for s in (-1, 1)]; cil(0, 0, z + 1.5 * h, .62 * w, 1.1 * h, cam, .2, r2=.7 * w); c = z + 2.05 * h + .75
    for s, m in ((1, (1.15 * w, -.1, z + 2.4 * h)), (-1, (-1.0 * w, -.1, z + .95 * h))): tubo([(s * .62 * w, 0, z + 1.9 * h), (s * 1.0 * w, -.05, z + 1.55 * h), m], .16 * w, cam); bola(*m, .2 * w, piel)
    bola(0, 0, c, .72, piel, (1, .92, 1.05)); [bola(s * .27, -.62, c + .08, .1, N, (1, .5, 1.2)) for s in (-1, 1)]; boca(0, -.67, c - .22, .18, 'feliz'); [bola(s * .45, -.52, c - .14, .12, '#FF9FA8', (1, .4, .7)) for s in (-1, 1)]; bola(0, .14, c + .28, .78, pelo, (1.02, .95, .8)); [bola(x, -.44, c + .6, .2, pelo) for x in (-.35, 0, .35)]
    if extra: extra(c)
@d
def fi_alto(): _figura(1.5, .95, '#FFD9BE', R, B, HAIR['moreno'])
@d
def fi_bajo(): _figura(.62, 1.05, '#E8B48C', Y, G, HAIR['negro'])
@d
def fi_fuerte(): _figura(1.0, 1.5, '#C98A5E', T, N, HAIR['negro'], lambda c: [bola(s * 1.35, -.05, -.45, .36, T) for s in (-1, 1)])
@d
def fi_delgado(): _figura(1.25, .6, '#FFE0CC', O, V, HAIR['pelirrojo'])
@d
def fi_joven(): _figura(.8, .85, '#FFD9BE', K, B, HAIR['rubio'], lambda c: (_gor(c), None))
def _gor(c): bola(0, .02, c + .42, .76, B, (1.05, 1.02, .62)); bola(0, -.75, c + .5, .5, B, (1.1, 1, .15), (15, 0, 0))
@d
def fi_mayor(): _figura(.95, .95, '#FFE0CC', V, '#6B6F86', HAIR['blanco'], lambda c: ([aro(s * .27, -.7, c + .08, .2, .04, N, (90, 0, 0)) for s in (-1, 1)], tubo([(1.25, -.35, -2.3), (1.25, -.35, -.2), (1.0, -.35, .05), (.8, -.35, -.15)], .09, M)))
# ── la historia
def _marco(): caja(0, .15, 0, 3.5, .3, 3.9, '#C98B4E', .14); caja(0, -.02, 0, 2.9, .12, 3.3, '#FFF6E0', .05); [bola(x, -.05, z, .22, Y) for x in (-1.7, 1.7) for z in (-1.9, 1.9)]
def _mini(k=.55, z=-.15):
    c, c2 = '#3A3A7A', '#6E72B8'; caja(0, -.1, z - .35 * k, 2.3 * k, .1, 2.4 * k, c, .04); cil(0, -.13, z + .8 * k, 1.17 * k, .12, c, .03, (90, 0, 0)); [cil(s * .45 * k, -.2, z + .75 * k, .36 * k, .06, W, .02, (90, 0, 0)) for s in (-1, 1)]; [cil(s * .45 * k, -.26, z + .6 * k, .18 * k, .05, N, .02, (90, 0, 0)) for s in (-1, 1)]; [tubo([(s * .22 * k, -.26, z + 1.3 * k), (s * .75 * k, -.26, z + 1.15 * k)], .06 * k, N) for s in (-1, 1)]; caja(0, -.24, z - .25 * k, 2.35 * k, .1, .42 * k, R, .06); caja(.55 * k, -.26, z - .85 * k, .42 * k, .08, .95 * k, R, .05)
@d
def retrato(): _marco(); _mini(.95, 0)
@d
def marco(): _marco(); texto('?', 0, -.2, 0, 2.0, GRIS, .1, (90, 0, 0))
GRIS = '#B9C2D6'
@d
def pli_papel():
    """el dibujo que alguien le hizo a Plim cuando nadie miraba (por detrás es un trozo de mapa)"""
    caja(0, .1, 0, 3.2, .1, 3.8, '#FFF1CE', .05, (0, 4, 0)); cil(0, -.07, .55, .85, .1, P, .03, (90, 0, 0)); caja(0, -.03, -.15, 1.7, .1, 1.5, P, .03); caja(0, -.05, -.95, 2.3, .1, .35, P, .04); cil(0, -.12, .6, .42, .06, W, .02, (90, 0, 0)); cil(.03, -.17, .6, .2, .05, N, .02, (90, 0, 0)); tubo([(-.25, -.12, -.05), (0, -.12, -.2), (.25, -.12, -.05)], .06, N); [(tubo([(s * .35, -.05, 1.3), (s * .5, -.05, 1.65)], .06, P), cil(s * .52, -.08, 1.7, .15, .08, K if s > 0 else Y, .02, (90, 0, 0))) for s in (-1, 1)]
@d
def s_nota():
    """una nota de Shhh: papel arrugado, letra muy pequeña y una esquina doblada"""
    caja(0, .05, 0, 2.7, .1, 3.0, '#FFF6E0', .05, (0, -5, 0)); [tubo([(-.95 + k * .06, -.05, .85 - k * .42), (-.3, -.06, .95 - k * .42), (.3, -.05, .84 - k * .42), (.95 - (k % 2) * .5, -.05, .93 - k * .42)], .05, '#4A4A8C') for k in range(4)]; [bola(x, -.06, z, r, R, (1, .35, 1)) for x, z, r in ((.62, -.95, .2), (.92, -.95, .2), (.77, -1.06, .2), (.77, -1.2, .14), (.77, -1.3, .07))]
@d
def pli_lapiz():
    """el lápiz de Plim: punta azul y marcas de dientes"""
    a = math.radians(35); p = lambda t: (math.sin(a) * t, 0, math.cos(a) * t)
    tubo([p(-1.1), p(1.0)], .34, P); cono = [tubo([p(-1.1 - k * .11), p(-1.22 - k * .11)], .33 - k * .055, '#F2CFA0') for k in range(5)]; tubo([p(-1.62), p(-1.86)], .08, '#2F56D8'); tubo([p(1.0), p(1.18)], .36, '#D8DDE8'); tubo([p(1.2), p(1.45)], .33, K)
    for t, x in ((.35, -.1), (.55, .12), (.75, -.12), (.95, .1)): q = p(t); bola(q[0] + x * math.cos(a), -.3, q[2] - x * math.sin(a), .1, '#3C4BB0', (1, .5, .6), (0, 35, 0))
@d
def eco_retrato():
    rs_base(); [tubo([(s * .48 - .32, -1.25, .68), (s * .48, -1.3, 1.02), (s * .48 + .32, -1.25, .68)], .1, W, luz=.6) for s in (-1, 1)]; aro(0, -.03, -.3, 1.2, .25, R, (4, 0, 0)); caja(0, -2.1, -.75, 1.9, .16, 2.0, '#C98B4E', .1, (-6, 0, 0)); caja(0, -2.2, -.75, 1.6, .06, 1.7, '#FFF6E0', .04, (-6, 0, 0)); caja(0, -2.27, -.95, .75, .05, .8, '#3A3A7A', .15, (-6, 0, 0)); cil(0, -2.24, -.5, .38, .05, '#3A3A7A', .02, (84, 0, 0)); [cil(s * .15, -2.3, -.5, .11, .04, W, .01, (84, 0, 0)) for s in (-1, 1)]; caja(0, -2.31, -.86, .8, .04, .16, R, .03, (-6, 0, 0)); [bola(s * .98, -2.2, -.8, .22, '#6E72B8') for s in (-1, 1)]
@d
def pli_copia(): plim('sorpresa'); _corto_en(1.05)
def _corto_en(z): bola(0, .2, z + .35, 1.28, HAIR['rubio'], (1.02, .95, .75)); [tubo([(s * 1.05, -.05, z + .4), (s * 1.25, -.1, z - .5), (s * 1.15, -.15, z - 1.2)], .28, HAIR['rubio']) for s in (-1, 1)]; [bola(x, -.72 + abs(x) * .3, z + .85, .3, HAIR['rubio']) for x in (-.65, -.22, .22, .65)]
@d
def pli_gorila(): plim('mal'); random.seed(2); [bola(math.sin(a) * 1.15, -math.cos(a) * 1.05, z, .3, HAIR['negro']) for a in (-1.2, -.8, -.4, 0, .4, .8, 1.2) for z in (-.05, -.4)]
# ── los retratos por capas
RE = {'largo': _largo, 'corto': _corto, 'rizado': _rizado}
CO = {'rojo': R, 'azul': B, 'amarillo': Y, 'negro': N, 'verde': G, 'marron': '#8A4B22'}
def re_base(): _base('#FFD9BE', T)
def rs_base():
    c, c2 = '#3A3A7A', '#6E72B8'; tubo([(0, 0, .55), (0, 0, -.2), (0, 0, -.8)], 1.25, c); bola(0, 0, .75, 1.32, c); tubo([(0, 0, 1.6), (.15, 0, 2.15), (.6, 0, 2.3)], .22, c); [bola(-1.0 + i * .5, -.1, -1.75, .34, c) for i in range(5)]; [(tubo([(s * 1.1, -.1, -.1), (s * 1.5, -.5, -.6), (s * 1.15, -.75, -.9)], .17, c2), bola(s * 1.15, -.75, -.9, .24, c2)) for s in (-1, 1)]
def capa(n):
    a, c = n.split('_')[1:]
    if n.startswith('re_'):
        re_base(); f = RE[a] if a in RE else {'ojos': _ojos, 'gafas': _gafas, 'barba': _barba, 'bigote': _bigote, 'gorra': _gorra}[a]; col = HAIR.get(c) if a in RE or a in ('barba', 'bigote') else IRIS[c] if a == 'ojos' else CO[c]
        for o in bpy.data.objects: o.is_holdout = True
        f(col); return
    rs_base()
    for o in bpy.data.objects: o.is_holdout = True
    if a == 'bufa': aro(0, -.03, -.36, 1.2, .27, CO[c], (4, 0, 0)); caja(.65, -1.32, -.95, .5, .2, 1.15, CO[c], .08, (0, -8, 0)); [caja(.65 + .03 * i, -1.44, -.8 - i * .3, .5, .06, .13, W, .02, (0, -8, 0)) for i in range(2)]
    elif a == 'gorro': cil(0, -.05, 2.35, .75, 1.5, CO[c], .06, r2=.06); bola(0, -.05, 3.1, .22, Y); [bola(x, -.6 + abs(x) * .4, z, .12, W) for x, z in ((-.3, 1.95), (.25, 2.2), (0, 2.6))]
    else:
        for s in (-1, 1):
            if c == 'feliz': tubo([(s * .48 - .32, -1.25, .68), (s * .48, -1.3, 1.02), (s * .48 + .32, -1.25, .68)], .1, W, luz=.6)
            elif c == 'mal': bola(s * .48, -1.12, .78, .4, W, (.9, .35, 1.15), luz=.25); bola(s * .44, -1.27, .72, .19, N, (.9, .4, 1.1)); tubo([(s * .15, -1.35, 1.05), (s * .85, -1.2, 1.4)], .11, N)
            else: bola(s * .48, -1.12, .78, .4, W, (.9, .35, 1.15), luz=.25); bola(s * .48, -1.27, .58, .19, N, (.9, .4, 1.1)); tubo([(s * .22, -1.25, 1.38), (s * .82, -1.15, 1.18)], .09, '#8FA8FF')
        if c == 'triste': bola(.62, -1.32, .2, .13, '#8FD3FF', (.8, .6, 1.3), luz=.3)
CAPAS = [f're_{a}_{c}' for a in RE for c in ('rubio', 'moreno', 'pelirrojo')] + [f're_ojos_{c}' for c in IRIS] + ['re_gafas_rojo', 're_gafas_negro', 're_barba_moreno', 're_barba_pelirrojo', 're_bigote_moreno', 're_bigote_rubio', 're_gorra_azul', 're_gorra_rojo'] + [f'rs_ojos_{c}' for c in ('triste', 'feliz', 'mal')] + [f'rs_bufa_{c}' for c in ('rojo', 'azul', 'amarillo')] + ['rs_gorro_rojo', 'rs_gorro_azul']
def todos():
    for p in POSES: yield 'pli-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'pli-{p}-b'
    for g in GENTE: yield 'ge_' + g; yield 'gx_' + g
    yield from D; yield 're_base'; yield 'rs_base'; yield from CAPAS
ALTO = {'pg_largo': 5.0, 'pg_corto': 4.6, 'pg_rizado': 4.8, 'pg_azules': 2.6, 'pg_verdes': 2.6, 'pg_marrones': 2.6, 'pg_barba': 4.4, 'pg_bigote': 4.4, 'pg_gafas': 3.0, 'retrato': 4.9, 'marco': 4.9, 'eco_retrato': 5.6, 'pli_copia': 6.0, 'pli_gorila': 6.0, 'fi_alto': 5.8, 'fi_bajo': 5.8, 'fi_fuerte': 5.8, 'fi_delgado': 5.8, 'fi_joven': 5.8, 'fi_mayor': 5.8}
CENZ = {'pg_largo': .1, 'pg_corto': .3, 'pg_rizado': .3, 'pg_azules': .45, 'pg_verdes': .45, 'pg_marrones': .45, 'pg_gafas': .45, 'pg_barba': .1, 'pg_bigote': .1, 'eco_retrato': .1, 'pli_copia': .5, 'pli_gorila': .4}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('pli-'): p = m[4:]; plim(p, ab); render(f, 460, 520, 5.9, (.05, 0, .35), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        elif m[:3] in ('ge_', 'gx_'): v = list(GENTE[m[3:]]); [v.__setitem__(k, x) for k, x in (CAMBIO[m[3:]] if m[1] == 'x' else {}).items()]; persona(v); render(f, 420, 420, 4.6, (0, 0, .1), 4, 0, ms)
        elif m[:3] == 're_': re_base() if m == 're_base' else capa(m); render(f, 460, 560, 5.2, (0, 0, .15), 4, 0, ms)
        elif m[:3] == 'rs_': rs_base() if m == 'rs_base' else capa(m); render(f, 460, 560, 6.2, (0, 0, .5), 4, 0, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.6), (0, 0, CENZ.get(m, 0)), 6, 0 if m.startswith(('pg_', 'pli_papel', 'eco')) else -10, ms)
        print('hecho', n, flush=True)
