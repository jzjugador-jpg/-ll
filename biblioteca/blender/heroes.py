"""Protagonistas de las unidades, el ladrón de palabras y los dibujos de la historia grande.
Un guía de unidad son doce posturas: basta con dibujar su cuerpo; brazos, piernas y cara salen de POSTURA.
Uso: python heroes.py CARPETA [nombres…]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from escenas import grupo
from iconos import estrella
R, G, B, Y, O, K, V, T, N, W, M = '#D93A45', '#34B36B', '#3E8BFF', '#FFC933', '#FF8A3D', '#FF6FA5', '#8B5CF6', '#2BC4B6', '#1B2340', '#FFFFFF', '#8A5A34'
POSTURA = {'hola': [(1.95, -.2, 1.35), (-1.7, -.2, -.6)], 'feliz': [(1.8, -.2, 1.6), (-1.8, -.2, 1.6)], 'piensa': [(.6, -1.35, -.5), (-1.7, -.2, -.6)], 'senala': [(2.2, -.3, .2), (-1.7, -.2, -.6)], 'mal': [(1.6, -.2, -.9), (-1.6, -.2, -.9)], 'baile1': [(1.75, -.2, 1.5), (-2.0, -.2, -.1)], 'baile2': [(2.0, -.2, -.1), (-1.75, -.2, 1.5)], 'achis': [(1.9, .1, .6), (-1.9, .1, .6)], 'sorpresa': [(1.75, -.2, 1.3), (-1.75, -.2, 1.3)], 'mareo': [(1.9, -.2, .1), (-1.8, -.2, -.5)], 'gafas': [(1.35, -.8, -.7), (-1.35, -.8, -.7)], 'duerme': [(1.5, -.2, -1.0), (-1.5, -.2, -1.0)]}
FELIZ = {'baile1': 'feliz', 'baile2': 'feliz'}
def cara(p, ab, y, z, s=.42, r=.24, zb=-.55, a=.27):
    ojos(0, y, z, s, r, {'achis': 'mal', **FELIZ}.get(p, p)); boca(0, y - .02, z + zb, a, {'mareo': 'mal', **FELIZ}.get(p, p), abierta=ab)
    if p == 'gafas':
        for q in (-1, 1): caja(q * s, y - .12, z + .03, .74, .12, .48, N, b=.05, brillo=.08); caja(q * s - .14, y - .19, z + .12, .18, .02, .09, '#8FB6FF', b=.01, luz=.5)
        caja(0, y - .12, z + .1, .3, .1, .1, N, b=.03)
def miembros(p, c, mano, x=1.0, z=-.1, pies=O, zp=-1.35, lp=.62):
    for s, m in zip((1, -1), POSTURA[p]): tubo([(s * x, 0, z), (s * (x + .45), -.15, (z + m[2]) / 2 - .15), m], .16, c); bola(*m, .27, mano)
    for s in (-1, 1): tubo([(s * .45, 0, zp), (s * .45, 0, zp - lp)], .17, c); bola(s * .5, -.18, zp - lp - .1, .32, pies, (1, 1.35, .7))
def tilde(x, z, c, k=1, r=.15): tubo([(x - .75 * k, 0, z - .08 * k), (x - .45 * k, 0, z + .3 * k), (x, 0, z), (x + .45 * k, 0, z - .3 * k), (x + .75 * k, 0, z + .08 * k)], r * k, c)
def pelo(r, c, n=260, y=0, z=0, esc=(1, 1, 1)):
    """bolitas repartidas por una esfera: pelusa sin sistemas de partículas"""
    random.seed(3)
    for i in range(n):
        t = math.acos(1 - 2 * (i + .5) / n); f = i * 2.39996; x, q, w = math.sin(t) * math.cos(f), math.sin(t) * math.sin(f), math.cos(t)
        if q < -.62 and -.45 < w < .7 and abs(x) < .75: continue
        bola(x * r * esc[0], y + q * r * esc[1], z + w * r * esc[2], random.uniform(.17, .25), c)
# ── el que no sabe cómo se llama: su pelo es la tilde de la Ñ, y nadie se da cuenta hasta el final
def nam(p, ab=False, etiqueta='¿?'):
    c = '#2BC4B6'; bola(0, 0, 0, 1.4, c, (1, .92, 1)); pelo(1.38, c, esc=(1, .92, 1)); miembros(p, '#1FA597', '#BFF3EC', 1.2, -.1, O)
    bola(0, -.42, .3, 1.02, '#D6FAF5', (1.05, .9, .82)); cara(p, ab, -1.3, .48); tilde(0, 1.85, O, 1.05)
    for s in (-1, 1): bola(s * .82, -1.12, .12, .17, '#FF9FB0', (1, .4, .7))
    caja(0, -1.38, -.82, 1.75, .12, .92, R, .1, (8, 0, 0)); caja(0, -1.45, -.93, 1.6, .1, .52, W, .06, (8, 0, 0)); texto('HOLA, ME LLAMO', 0, -1.49, -.5, .2, W, .01, (82, 0, 0)).data.bevel_depth = 0; texto(etiqueta, 0, -1.53, -.92, .46, N, .02, (82, 0, 0))
# ── Shhh: está hecho de silencio y no tiene boca. Al final la encuentra
def eco(p, ab=False):
    c, c2 = ('#3A3A7A', '#6E72B8') if p != 'voz' else ('#7C6BE8', '#7C6BE8')
    tubo([(0, 0, .55), (0, 0, -.2), (0, 0, -.8)], 1.25, c); bola(0, 0, .75, 1.32, c); tubo([(0, 0, 1.6), (.15, 0, 2.15), (.6, 0, 2.3)], .22, c)
    for i in range(5): bola(-1.0 + i * .5, -.1, -1.75, .34, c)
    for s in (-1, 1): bola(s * .48, -1.12, .78, .4, W, (.9, .35, 1.15), luz=.25); bola(s * .48 + (.08 if p != 'triste' else 0), -1.27, .72 if p != 'triste' else .58, .19, N, (.9, .4, 1.1)); bola(s * .48, -1.36, .86, .07, W, luz=1)
    if p == 'triste':
        for s in (-1, 1): tubo([(s * .25, -1.25, 1.35), (s * .8, -1.15, 1.18)], .07, N)
        bola(.62, -1.3, .2, .12, '#8FD3FF', (.8, .6, 1.3)); bola(.6, -1.28, -.15, .09, '#8FD3FF', (.8, .6, 1.3)); m = [(1.15, -.75, -.5), (-1.15, -.75, -.5)]
    elif p == 'voz': boca(0, -1.24, .1, .3, 'feliz', abierta=ab); m = [(2.0, -.2, 1.3), (-2.0, -.2, 1.3)]; [bola(s * .9, -.98, .32, .17, '#FF9FB0', (1, .4, .7)) for s in (-1, 1)]
    elif p == 'alegre': m = [(2.0, -.2, 1.3), (-2.0, -.2, 1.3)]; [bola(s * .82, -1.12, .3, .2, '#FF8FA8', (1, .4, .7)) for s in (-1, 1)]
    else: m = [(.12, -1.75, .12), (-1.6, -.2, -.5)]
    for s, q in zip((1, -1), m): tubo([(s * 1.1, -.1, -.1), (s * 1.6, -.5, (q[2] - .1) / 2 - .2), q], .17, c2); bola(*q, .24, c2)
    if p == 'dedo': tubo([(.12, -1.8, .2), (.12, -1.85, .72)], .12, c2)
    aro(0, 0, -.38, 1.2, .2, K if p == 'voz' else '#6E72B8', (0, 0, 0)); caja(.55, -1.2, -.85, .36, .16, .9, K if p == 'voz' else '#6E72B8', .08, (0, -10, 0))
H = {}
def he(f): H[f.__name__] = f; return f
@he
def momo(a):
    c = '#F2C230'; bola(0, 0, 0, 1.45, c, (1, .92, 1.02)); pelo(1.42, c); miembros('feliz', '#D9A512', '#FFF0B8', 1.2, 0, G); bola(0, -.45, -.1, 1.05, '#FFF0B8', (1, .9, .95)); ojos(0, -1.3, .55, .4, .22, 'ok'); boca(0, -1.4, -.15, .5, 'feliz', abierta=a); cil(0, 0, 1.6, .5, .6, W, .15); bola(0, 0, 2.0, .7, W, (1, 1, .6)); [caja(s * .16, -1.62, .02, .2, .08, .2, W, .03) for s in (-1, 1)]
@he
def lalo(a):
    c = '#55C24A'; bola(0, .1, -.5, 1.05, c, (1, .95, 1.1)); bola(0, -.15, .75, 1.05, c, (1.15, 1, .85)); bola(0, -.75, -.5, .7, '#D9F5B0', (.9, .6, 1.2)); [bola(x, -.35 + abs(x) * .3, z, .15, q, (1, 1, 1)) for x, z, q in ((-.95, .2, K), (1.0, -.2, Y), (-.9, -.8, B), (.95, -.9, O), (-1.0, -.35, V))]
    for i in range(6): bola(0, .35 + abs(i - 2) * .06, 1.65 - i * .08 + (0 if i < 3 else -.1), .2, [R, O, Y, B, V, K][i], (.6, 1, 1.4)) if i < 1 else cil(-.75 + i * .3, .1, 1.62 - abs(i - 2.5) * .12, .16, .4, [R, O, Y, B, V, K][i], r2=.03)
    for s in (-1, 1): bola(s * .85, -.45, 1.3, .5, c); bola(s * .88, -.72, 1.35, .32, W, (1, .6, 1)); bola(s * .88 + s * .05, -.9, 1.38, .16, N, (1, .5, 1)); tubo([(s * .8, -.2, -.6), (s * 1.4, -.5, -.4), (s * 1.55, -.6, .1)], .16, c); bola(s * .6, -.3, -1.65, .32, c, (1.1, 1.4, .6))
    boca(0, -1.15, .5, .34, 'feliz', abierta=a); tubo([(.9, .4, -1.2), (1.8, .5, -1.4), (2.0, .5, -.7), (1.6, .5, -.5), (1.5, .5, -.9)], .17, c)
@he
def lola(a):
    c = '#FFFFFF'; bola(0, 0, -.35, 1.2, c); pelo(1.18, c, 150, 0, -.35); bola(0, -.55, .85, .78, '#5A4B66', (.95, .9, 1)); pelo(.6, c, 60, -.25, 1.55, (1.3, 1, .7)); ojos(0, -1.22, .95, .3, .19, 'ok'); boca(0, -1.24, .52, .2, 'feliz', abierta=a)
    for s in (-1, 1): bola(s * .98, -.35, 1.05, .3, '#5A4B66', (1.4, .5, .7), (0, s * 25, 0)); cil(s * .5, 0, -1.65, .17, .6, '#5A4B66'); bola(s * .5, -.12, -1.95, .24, K, (1, 1.3, .7))
    aro(0, -.35, .2, .75, .2, R, (12, 0, 0)); caja(.45, -1.2, -.4, .4, .15, 1.0, R, .08, (0, -8, 0)); caja(.45, -1.29, -.65, .4, .05, .12, Y, .02, (0, -8, 0)); aro(0, -.4, 2.0, .4, .1, V, (0, 0, 0)); bola(0, -.4, 2.05, .42, V, (1, 1, .6))
@he
def plim(a):
    c = '#8FA8FF'; tubo([(0, 0, .9), (0, 0, 0), (0, 0, -.7)], 1.05, c); bola(0, 0, .95, 1.15, c); bola(0, 0, -1.2, 1.5, c, (1.1, .9, .35)); miembros('hola', c, c, .95, 0, c, -1.2, .1)
    bola(0, -.95, 1.05, .5, W, (1, .6, 1)); bola(.05, -1.28, 1.05, .24, N, (1, .4, 1)); bola(-.05, -1.4, 1.18, .08, W, luz=1); boca(0, -1.15, .3, .27, 'feliz', abierta=a)
    for s in (-1, 1): tubo([(s * .4, 0, 1.95), (s * .55, 0, 2.45)], .08, c); bola(s * .56, 0, 2.5, .2, K if s > 0 else Y)
@he
def coco(a):
    c = '#B57B45'; bola(0, .1, -.55, 1.2, c, (1, 1, 1.05)); caja(0, -.45, .75, 1.5, 1.6, 1.35, c, .5); caja(0, -1.2, .5, 1.15, .7, .8, '#9A6335', .3); bola(0, -1.55, .78, .3, N, (1.2, .6, .7)); ojos(0, -1.2, 1.15, .5, .17, 'ok'); boca(0, -1.58, .3, .22, 'feliz', abierta=a)
    for s in (-1, 1): bola(s * .68, -.1, 1.4, .24, c); bola(s * .6, -.3, -1.65, .32, '#7A4C26', (1, 1.4, .6)); tubo([(s * .95, -.2, -.3), (s * 1.4, -.5, -.5), (s * 1.3, -.7, .05)], .17, c)
    bola(0, -.35, 1.55, .85, '#E8CFA0', (1, 1, .55)); cil(0, -.35, 1.5, 1.25, .12, '#D9BC86', .05); aro(0, -.35, 1.6, .84, .08, R); caja(0, -1.12, -.35, .5, .15, .5, Y, .08); tubo([(-.6, -.9, .1), (0, -1.12, -.1), (.6, -.9, .1)], .05, N)
@he
def tuki(a):
    caja(-.1, 0, -.5, 2.9, 1.3, .9, B, .2); caja(-1.0, 0, .6, 1.3, 1.35, 1.6, B, .2); caja(-1.0, 0, 1.5, 1.6, 1.6, .25, R, .1); cil(.55, 0, .15, .8, 1.7, Y, .1, (0, 90, 0)); cil(.95, 0, 1.2, .22, .8, R, r2=.38); ojos(.45, -.86, .4, .33, .19, 'ok'); boca(.45, -.86, -.05, .24, 'feliz', abierta=a); caja(-1.0, -.68, .8, .7, .1, .6, '#BFEAFF', .08)
    for x in (-1.1, 0, 1.0): cil(x, -.72, -1.15, .45, .22, N, .05, (90, 0, 0)); cil(x, -.85, -1.15, .18, .1, Y, .03, (90, 0, 0))
    for x, z, r in ((1.0, 1.85, .26), (1.4, 2.2, .34), (1.95, 2.3, .22)): bola(x, 0, z, r, W)
@he
def paco(a):
    caja(0, 0, 0, 2.2, .5, 3.7, N, .28); caja(0, -.26, .05, 1.9, .1, 3.1, '#8FE3FF', .1, luz=.15); ojos(0, -.34, .65, .42, .23, 'ok'); boca(0, -.35, -.05, .3, 'feliz', abierta=a); tubo([(-.7, -.33, -.9), (-.35, -.33, -.7), (0, -.33, -1.0), (.35, -.33, -.7), (.7, -.33, -.9)], .07, B)
    for s in (-1, 1): tubo([(s * 1.1, 0, -.2), (s * 1.6, -.2, -.3), (s * 1.7, -.3, .4)], .12, N); bola(s * 1.7, -.3, .5, .22, W); tubo([(s * .5, 0, -1.8), (s * .5, 0, -2.2)], .12, N); bola(s * .52, -.15, -2.3, .26, R, (1, 1.4, .7))
@he
def madame(a):
    cil(0, 0, -.2, 1.35, 1.5, Y, .15); [bola(x, -math.sqrt(1.82 - x * x), z, r, '#E8A400', (1, .3, 1)) for x, z, r in ((-.95, -.6, .22), (.9, -.55, .28), (1.0, .2, .16), (-1.0, .1, .13), (.1, -.75, .14))]; ojos(0, -1.33, .1, .38, .2, 'ok'); boca(0, -1.36, -.35, .22, 'feliz', abierta=a)
    aro(0, 0, .62, 1.1, .3, V, (0, 0, 0)); bola(0, 0, .85, 1.1, V, (1, 1, .75)); estrella(0, -1.2, 1.05, .36, W, .1); [bola(s * 1.4, -.2, -.3, .16, K) for s in (-1, 1)]; [tubo([(s * 1.3, -.1, -.4), (s * 1.8, -.4, -.7), (s * 1.6, -.9, -.4)], .13, Y) for s in (-1, 1)]; bola(0, -1.75, -1.35, .62, '#B79BFF', brillo=.05); [bola(s * .3 - .1, -2.2, -1.2 + s * .1, .09, W, luz=1.2) for s in (-1, 1)]
# ── la historia
def letra(t, c): texto(t, 0, 0, 0, 3.4, c, .38, (90, 0, 0), brillo=.25)
def isl(x, z, k, c1, c2, y=0):
    def f(): bola(0, 0, 0, 2, c1, (1, .7, .22)); cil(0, 0, -.75, .3, 1.3, M, .15, r2=1.75); [bola(q * 1.3, -.8, .3, .28, c2) for q in (-1, 1)]; cil(.5, 0, .75, .1, .7, M); bola(.5, 0, 1.3, .5, c2); caja(-.5, 0, .65, .8, .7, .7, W, .08); cil(-.5, 0, 1.25, .7, .6, c2, .05, r2=.05)
    e = grupo(f, x, k, z); e.location.y = y
CI = ((Y, '#FFB400'), (O, '#E8702A'), (K, '#D9467A'), (V, '#6B3FD0'), (B, '#2B62C9'), (T, '#1C8F86'))
def mundo():
    cil(0, .5, -2.1, .8, 2.6, M, .3, r2=4.6); bola(0, .5, -.9, 5, '#8ED65B', (1, .6, .15))
    for i, (x, z) in enumerate(((-3.5, .1), (-2.1, .75), (-.7, .1), (.7, .75), (2.1, .1), (3.5, .75))): 
        c = CI[i]; caja(x, 1 - z, z - .1, .95, .9, 1.1, W, .1); cil(x, 1 - z, z + .8, .9, .8, c[0], .05, r2=.05); caja(x, .5 - z, z - .3, .3, .1, .55, c[1], .05)
    for x in (-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2): bola(x, -2.4, -.35, .3, '#5DB83A')
def roto():
    for i, (x, z) in enumerate(((-4.4, 1.1), (-4.0, -2.0), (-1.4, 2.1), (1.5, -2.7), (4.0, 1.6), (4.4, -1.6))): isl(x, z, .62, *CI[i])
    grupo(lambda: eco('dedo'), 0, .72, -.1)
def pieza(): estrella(0, 0, 0, 1.6, Y, .5); bola(-.5, -.6, .5, .16, W, luz=1.5)
def plaza(noche):
    s1, s2, h, h2 = ('#2A2F78', '#4B3F9A', '#3F8F6A', '#2F6E58') if noche else ('#A9DDF7', '#D8F1FB', '#9BDC6B', '#7CC94F')
    caja(0, 14, 3, 60, .4, 30, s1, .01, brillo=.95, luz=0 if noche else .45); bola(-9, 9, -6.5, 9, h2, (1.3, .5, .8)); bola(8, 9, -7.3, 10, h2, (1.4, .5, .75)); caja(0, -2, -5.6, 50, 16, 1, h, .1, brillo=.8); bola(0, -1.5, -5.0, 6.5, '#F3D9A4' if not noche else '#8C7FB8', (1.7, .6, .04))
    bola(-9.4, 12, 5.0, 1.0, '#FFF3B8' if noche else Y, (1, .3, 1), luz=1.2)
    if noche:
        random.seed(5); [bola(random.uniform(-13, 13), 12, random.uniform(1.5, 7), random.uniform(.04, .1), W, luz=3) for _ in range(40)]
    for x, z, k in ((-4.5, 4.9, 1), (5.4, 4.6, 1.2)): [bola(x + dx * k, 10, z + dz, r * k, '#5E64B8' if noche else W, (1, .4, .8)) for dx, dz, r in ((-.9, 0, .55), (0, .25, .8), (.9, 0, .6))]
    for i, x in enumerate((-11.6, -8.6, 8.6, 11.6)):
        c = (K, B, O, V)[i]; caja(x, 3, -2.9, 2.3, 2, 3.4, '#C9C4F0' if noche else W, .2); cil(x, 3, -.3, 2.0, 2.0, c, .15, r2=.1); caja(x - .45, 1.95, -3.7, .75, .2, 1.7, c, .12); caja(x + .6, 1.95, -2.7, .7, .2, .7, '#FFE38A' if noche else '#8FD3FF', .1, luz=1.0 if noche else 0)
    for s in (-1, 1):
        cil(s * 6.6, 2.5, -1.6, .12, 7, '#FFFFFF' if not noche else '#8B95F2')
    P = [(-6.6 + i * 1.1, 2.4, 1.75 - 1.1 * (1 - ((i - 6) / 6) ** 2)) for i in range(13)]; tubo(P, .04, W)
    for i, q in enumerate(P[:-1]): cil(q[0] + .5, 2.35, (q[2] + P[i + 1][2]) / 2 - .38, .04, .62, (R, Y, B, G, K, O)[i % 6], .01, r2=.32)
GUIAS = {'nam': nam}
POSES = ('hola', 'feliz', 'piensa', 'senala', 'mal', 'baile1', 'baile2', 'achis', 'sorpresa', 'mareo', 'gafas', 'duerme')
def todos():
    for g in GUIAS:
        for p in POSES: yield f'{g}-{p}'
        for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'{g}-{p}-b'
    yield from ('nam-nombre', 'nam-nombre-b', 'eco-dedo', 'eco-triste', 'eco-voz', 'eco-voz-b', 'l_n', 'l_nn', 'l_a', 'l_m', 'l_h', 'mundo', 'mundo-roto', 'pieza', 'fondo-plaza-peque', 'fondo-plaza-teen')
    for h in H: yield 'h_' + h; yield 'h_' + h + '-b'
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = [x for x in L[i::n] if not os.path.exists(f'{out}/{x}.webp')]
    elif q: L = q
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m == 'nam-nombre': nam('feliz', ab, 'ÑAM'); render(f, 460, 520, 5.6, (0, 0, .1), 6, -8, 40)
        elif m.startswith('nam-'): p = m[4:]; nam(p, ab); render(f, 460, 520, 5.6, (.1, 0, .1), 6, -10 if p not in ('mal', 'duerme') else 8, 40)
        elif m.startswith('eco-'): eco(m[4:], ab); render(f, 460, 520, 5.4, (0, 0, .2), 6, -8, 40)
        elif m.startswith('l_'): letra({'n': 'Ñ', 'nn': 'N', 'a': 'A', 'm': 'M', 'h': 'H'}[m[2:]], {'n': O, 'nn': O, 'a': K, 'm': B, 'h': B}[m[2:]]); render(f, 360, 360, 4.2, (0, 0, .2), 8, -14, 40)
        elif m == 'mundo': mundo(); render(f, 900, 620, 7.6, (0, 0, -.7), 14, 0, 40)
        elif m == 'mundo-roto': roto(); render(f, 900, 620, 8, (0, 0, -.1), 8, 0, 40)
        elif m == 'pieza': pieza(); render(f, 360, 360, 4, (0, 0, 0), 8, -14, 40)
        elif m.startswith('fondo-plaza'): plaza(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, 40)
        else: H[m[2:]](ab); render(f, 460, 460, 5.4 if m != 'h_paco' else 5.8, (0, 0, .15), 8, -10, 40)
        print('hecho', n, flush=True)
