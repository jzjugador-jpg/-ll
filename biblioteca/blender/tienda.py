"""Unidad «Colores y números»: Pulpo Tostón, su tienda y los juguetes.
Cada juguete tiene SU color, porque en clase se dice «la pelota roja». Uso: python tienda.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from iconos import estrella
from heroes import cara, POSTURA, POSES, R, G, B, Y, O, K, V, T, N, W, M, letra
V2, V3 = '#8B5CF6', '#C9B2FF'; MAR = '#8A5A34'
def tos(p, ab=False, num=False):
    """ocho patas: dos levantadas y seis abajo. La que señala (derecha) es la que él se olvida de contar"""
    bola(0, 0, .85, 1.32, V2, (1, .92, 1)); bola(0, 0, -.35, .98, V2, (1, .85, .8))
    for i in range(6):
        k = i - 2.5; y = -.55 if i % 2 else .1; s = 1 if k > 0 else -1; e = (k * .66, y - .5, -1.95)
        tubo([(k * .3, y * .5, -.5), (k * .54, y - .1, -1.25), e, (e[0] + s * .24, e[1] - .15, -1.72)], .23, V2); bola(e[0] + s * .24, e[1] - .15, -1.72, .23, V2)
        if num: bola(e[0], e[1] - .3, -1.72, .3, W, (1, .3, 1)); texto(str(i + 2), e[0], e[1] - .42, -1.72, .42, N, .02)
        else: bola(e[0], e[1] - .22, -1.75, .1, V3, (1, .4, 1))
    for i, (s, m) in enumerate(zip((1, -1), POSTURA[p])):
        tubo([(s * .75, 0, 0), (s * 1.4, -.2, (m[2] + 0) / 2 - .35), (m[0], m[1], m[2]), (m[0] - s * .22, m[1] - .05, m[2] + .3)], .23, V2); bola(m[0] - s * .22, m[1] - .05, m[2] + .3, .23, V2)
        if num: bola(m[0], m[1] - .25, m[2] + .1, .32, W, (1, .3, 1)); texto('8' if s > 0 else '1', m[0], m[1] - .37, m[2] + .1, .45, R if s > 0 else N, .02)
    cara(p, ab, -1.24, 1.05, .46, .25)
    for s in (-1, 1): bola(s * .86, -1.0, .68, .17, '#FF9FC0', (1, .4, .7))
    caja(0, -.05, 2.18, 1.0, .95, .2, '#E0A65A', .08, (0, 12, 0)); caja(0, -.05, 2.33, .62, .6, .15, Y, .06, (0, 12, 0))
    caja(0, -.92, -.42, 1.25, .16, .95, G, .12, (6, 0, 0)); caja(0, -1.02, -.5, .85, .1, .5, W, .05, (6, 0, 0)); texto('8 €' if num else '? €', 0, -1.09, -.5, .36, N, .02, (84, 0, 0))
D = {}
def d(f): D[f.__name__] = f; return f
def ruedas(xs, z, r=.42, y=-.75):
    for x in xs: cil(x, y, z, r, .3, N, .08, (90, 0, 0)); cil(x, y - .16, z, r * .45, .08, W, .03, (90, 0, 0))
@d
def t_pelota(c=R): bola(0, 0, 0, 1.6, c); aro(0, 0, 0, 1.58, .09, W, (20, 25, 0)); aro(0, 0, 0, 1.58, .09, W, (90, 25, 0)); bola(-.6, -1.35, .75, .2, W, (1, .3, .7))
@d
def t_barco():
    cil(0, 0, -.8, .95, 1.0, R, .15, r2=1.7).scale = (1.15, .6, 1); caja(0, -.0, .0, 1.6, .8, .7, W, .12); cil(.35, 0, .85, .27, 1.0, N); cil(.35, 0, 1.15, .29, .25, R)
    for x in (-.45, .05): bola(x, -.42, .02, .15, B, (1, .4, 1))
    for i in range(5): bola(-1.6 + i * .8, -.5, -1.45, .42, '#7CCBFF', (1.1, .6, .5))
@d
def t_coche(c=B): caja(0, 0, -.25, 3.3, 1.5, .95, c, .35); caja(-.1, 0, .55, 1.9, 1.35, 1.0, c, .35); caja(-.1, -.66, .55, 1.5, .1, .6, '#D6F1FF', .1); caja(-.1, -.72, .55, .12, .06, .62, c, .02); ruedas((-1.0, 1.0), -.75); bola(1.62, -.4, -.15, .17, Y, luz=.4)
@d
def t_cometa():
    e = caja(0, 0, .5, 1.9, .16, 1.9, Y, .1, (0, 45, 0)); caja(0, -.12, .5, .08, .06, 2.6, '#E8A400', .02); caja(0, -.12, .5, 2.6, .06, .08, '#E8A400', .02); tubo([(0, 0, -.85), (.35, 0, -1.2), (-.2, 0, -1.6), (.3, 0, -2.0)], .05, W)
    for x, z in ((.3, -1.2), (-.12, -1.65)): bola(x - .2, -.05, z, .2, Y, (1.2, .5, .8)); bola(x + .2, -.05, z, .2, Y, (1.2, .5, .8))
    ojos(0, -.2, .75, .3, .14, 'ok'); boca(0, -.2, .42, .18, 'feliz')
@d
def t_pato(): bola(0, 0, -.55, 1.35, Y, (1.15, .9, .8)); bola(.5, 0, .85, .85, Y); cil(-1.4, 0, -.15, .4, .9, Y, .1, (0, -50, 0), r2=.08); bola(1.35, -.2, .72, .4, O, (1.1, .9, .5)); bola(-.2, -1.0, -.45, .6, '#FFDB66', (1.2, .4, .75)); ojos(.72, -.78, 1.0, .26, .13, 'ok')
@d
def t_dino():
    c = G; bola(-.1, 0, -.5, 1.1, c, (1.1, .9, 1)); tubo([(.35, 0, 0), (.6, 0, .8), (.8, 0, 1.2)], .5, c); bola(.95, 0, 1.3, .68, c, (1.2, .9, .9)); tubo([(-.8, 0, -.9), (-1.6, 0, -1.0), (-2.1, 0, -.5)], .33, c); bola(-.05, -.7, -.55, .65, '#BFF0C9', (1, .5, 1))
    for x in (-.55, .45): cil(x, -.35, -1.45, .3, .7, c, .12)
    for i, (x, z) in enumerate(((-1.45, -.5), (-.95, .25), (-.35, .75), (.2, 1.3), (.55, 1.85))): cil(x, 0, z, .22, .5, Y, .05, (0, -40 + i * 10, 0), r2=.02)
    ojos(1.05, -.6, 1.45, .26, .13, 'ok'); boca(1.1, -.64, 1.1, .17, 'feliz')
@d
def t_oso():
    c = MAR; bola(0, 0, -.75, 1.1, c, (1, .9, 1)); bola(0, 0, .75, .98, c); bola(0, -.75, -.75, .65, '#D8B08A', (1, .5, 1)); bola(0, -.8, .5, .42, '#D8B08A', (1.1, .7, .8)); bola(0, -1.12, .62, .15, N); ojos(0, -.88, .98, .34, .14, 'ok'); boca(0, -1.1, .36, .13, 'feliz')
    for s in (-1, 1): bola(s * .75, 0, 1.5, .34, c); bola(s * .75, -.22, 1.5, .18, '#D8B08A'); bola(s * 1.15, -.3, -.3, .38, c, (.9, .9, 1.4), (0, s * -35, 0)); bola(s * .65, -.55, -1.6, .42, c, (1, 1.2, .85)); bola(s * .65, -1.0, -1.6, .2, '#D8B08A', (1, .4, 1))
@d
def t_globo(c='#7C3AED'): bola(0, 0, .6, 1.35, c, (1, 1, 1.15)); cil(0, 0, -1.0, .2, .25, c, .04, r2=.05); tubo([(0, 0, -1.1), (.25, 0, -1.5), (-.15, 0, -1.9), (.1, 0, -2.3)], .045, W); bola(-.5, -1.15, 1.2, .2, W, (.8, .3, 1.2))
@d
def t_moto():
    for x in (-1.15, 1.15): aro(x, 0, -.8, .58, .2, N, (90, 0, 0)); cil(x, -.05, -.8, .25, .3, '#C9D3E3', .05, (90, 0, 0))
    caja(-.1, 0, -.35, 1.6, .55, .55, W, .2); bola(.15, 0, .1, .6, W, (1.2, .6, .7)); caja(-.85, 0, .1, 1.1, .5, .25, N, .1); tubo([(1.15, 0, -.8), (.75, 0, .55), (.5, -.1, .8)], .11, '#C9D3E3'); tubo([(.55, -.5, .85), (.6, 0, .75), (.55, .5, .85)], .1, N); bola(.98, -.1, .4, .26, Y, luz=.4)
@d
def t_gorra(): bola(-.3, .1, 0, 1.4, '#2A2F45', (1.05, 1, .78)); cil(-.3, .1, -.75, 1.42, .4, '#3B4260', .1); bola(.75, -.9, -.85, 1.35, '#3B4260', (1.05, .95, .12), (6, 8, 0)); bola(-.3, .1, 1.1, .17, W); estrella(-.25, -1.3, .15, .42, Y, .12)
@d
def tarta(): cil(0, 0, -.7, 2.35, .18, W, .08); cil(0, 0, -.1, 2.0, 1.1, K, .2); cil(0, 0, .48, 2.04, .3, W, .14); [bola(2.0 * math.sin(a), -2.0 * math.cos(a), .22, .24, W, (1, 1, 1.5)) for a in [i * .42 for i in range(-3, 4)]]; ojos(0, -2.02, -.2, .4, .17, 'ok'); boca(0, -2.04, -.52, .2, 'feliz')
@d
def vela(): cil(0, 0, -.35, .28, 1.9, Y, .08); [aro(0, 0, z, .27, .06, W, (12, 0, 0)) for z in (-.9, -.4, .1)]; tubo([(0, 0, .6), (0, 0, .85)], .04, N); bola(0, 0, 1.15, .24, O, (1, 1, 1.5), luz=1); bola(0, -.12, 1.05, .13, Y, (1, 1, 1.4), luz=2)
@d
def vela10(): cil(0, 0, -.2, .75, 2.8, V, .15); texto('10', 0, -.8, -.2, .85, W, .04); tubo([(0, 0, 1.2), (0, 0, 1.5)], .06, N); bola(0, 0, 1.9, .36, O, (1, 1, 1.5), luz=1); bola(0, -.2, 1.75, .2, Y, (1, 1, 1.4), luz=2)
@d
def moneda(): cil(0, 0, 0, 1.6, .35, Y, .1, (90, 0, 0)); aro(0, -.18, 0, 1.3, .08, '#E8A400', (90, 0, 0)); texto('1', 0, -.22, 0, 1.7, '#C98500', .06)
@d
def telefono():
    caja(0, 0, -.7, 2.8, 1.5, 1.1, R, .35); cil(0, -.72, -.55, .62, .16, W, .05, (75, 0, 0)); [bola(.4 * math.cos(a), -.88, -.55 + .4 * math.sin(a), .1, B, (1, .5, 1)) for a in [i * .785 for i in range(8)]]; tubo([(-1.35, 0, .55), (-.9, 0, .85), (.9, 0, .85), (1.35, 0, .55)], .27, Y); [bola(s * 1.4, 0, .4, .45, Y) for s in (-1, 1)]; [cil(s * .7, 0, 0, .15, .8, R) for s in (-1, 1)]; [cil(s * .95, -.4, -1.35, .3, .25, N, .06, (90, 0, 0)) for s in (-1, 1)]
@d
def pincel(): caja(.0, 0, -.6, .42, .42, 2.4, O, .18, (0, 28, 0)); caja(.62, 0, .55, .55, .5, .5, '#C9D3E3', .08, (0, 28, 0)); bola(.95, 0, 1.15, .5, B, (.8, .7, 1.25), (0, 28, 0)); bola(1.1, -.05, 1.5, .28, B, (.8, .7, 1.2), (0, 28, 0))
def _cartel(n, abierto):
    tubo([(-1.5, 0, 1.0), (0, 0, 2.1), (1.5, 0, 1.0)], .06, N); bola(0, 0, 2.1, .16, Y); caja(0, 0, -.1, 4.4, .3, 2.5, '#C98B4E', .2); caja(0, -.14, -.1, 4.0, .16, 2.1, '#FFF3D6', .12)
    texto('LA TIENDA DE LAS', 0, -.24, .55, .42, N, .02); texto(n, -.95, -.26, -.3, 1.05, R, .05); texto('PATAS', .75, -.24, -.3, .6, N, .03); caja(0, -.2, -1.65, 2.2, .2, .6, G if abierto else R, .1); texto('ABIERTO' if abierto else 'CERRADO', 0, -.32, -1.65, .36, W, .02)
@d
def cartel(): _cartel('¿?', False)
@d
def cartel8(): _cartel('8', True)
@d
def caja_magica(): caja(0, 0, -.7, 3.4, 1.8, 1.9, B, .2); caja(0, -.02, -.7, 3.45, 1.85, .3, Y, .06); estrella(0, -1.0, -.7, .55, Y, .15); caja(0, 1.2, 1.0, 3.5, .3, 1.7, V, .15, (-12, 0, 0)); caja(0, 0, .22, 3.0, 1.5, .08, '#1B2F7A', .02)
@d
def caja_cerrada(): caja(0, 0, -.7, 3.4, 1.8, 1.9, B, .2); caja(0, -.02, -.7, 3.45, 1.85, .3, Y, .06); estrella(0, -1.0, -.7, .55, Y, .15); caja(0, 0, .42, 3.6, 2.0, .5, V, .18); bola(0, -.2, .85, .28, Y)
@d
def registradora():
    caja(0, 0, -.75, 3.2, 1.7, 1.2, R, .2); caja(0, .2, .15, 2.8, 1.1, .9, R, .2, (-18, 0, 0)); caja(.1, .3, 1.15, 1.9, .5, .8, N, .12); texto('8', .1, .02, 1.15, .6, '#7CFFB2', .02); caja(0, -.9, -.95, 2.7, .15, .5, '#B52C36', .08); bola(0, -1.02, -.95, .14, Y)
    for i in range(8): cil(-.95 + (i % 4) * .63, -.62 + (i // 4) * .35, .05 + (i // 4) * .32, .2, .2, (Y, W, T, W)[i % 4], .06, (55, 0, 0))
@d
def l_o(): letra('O', G)
D['t_pelota_azul'] = lambda: t_pelota(B); D['t_coche_rojo'] = lambda: t_coche(R); D['t_globo_rojo'] = lambda: t_globo(R); D['t_globo_verde'] = lambda: t_globo(G); D['t_globo_amarillo'] = lambda: t_globo(Y)
PINT = dict(rojo=R, azul='#2F6FE4', amarillo=Y, verde=G, naranja='#FF7A1A', rosa='#FF7FB5', morado='#7C3AED', blanco=W, negro='#23283A', marron=MAR)
def bote(c):
    cil(0, 0, -.5, 1.25, 2.1, '#C9D3E3', .1); cil(0, 0, -.45, 1.28, 1.2, c, .03); cil(0, 0, .58, 1.3, .2, '#AEB9CC', .06); cil(0, 0, .68, 1.12, .12, c, .03)
    for x, l in ((-.55, .9), (-.1, 1.4), (.4, .7)): tubo([(x, -math.sqrt(1.72 - x * x), .7), (x, -math.sqrt(1.78 - x * x), .7 - l)], .17, c)
    tubo([(-1.25, 0, .5), (-1.0, 0, 1.5), (0, 0, 1.95), (1.0, 0, 1.5), (1.25, 0, .5)], .06, '#8892A6'); bola(1.0, -1.1, -1.5, .45, c, (1.3, 1, .3)); ojos(0, -1.36, -.55, .32, .15, 'ok') if c != '#23283A' else [bola(s * .32, -1.3, -.5, .17, W, (1, .4, 1)) for s in (-1, 1)]
def tiendaf(noche):
    p, p2, s1, e1 = ('#3B2F7D', '#33286E', '#5A3E8C', '#6B4BB0') if noche else ('#FFE9C2', '#FFDFA8', '#E9B36B', '#F6C98A')
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); [caja(-15 + i * 2.5, 13.7, 3, 1.25, .1, 30, p2, .01, brillo=.95) for i in range(13)]; caja(0, -2, -5.6, 50, 26, 1, s1, .1, brillo=.7)
    random.seed(8); J = [R, B, Y, G, O, K, V, T]
    for s in (-1, 1):
        caja(s * 11.2, 6, 1.0, 6.2, 1.5, 12.4, e1, .2, brillo=.8); caja(s * 11.2, 5.3, 1.0, 5.6, .5, 11.8, p2 if noche else '#FFF4DF', .1, brillo=.9)
        for z in (-3.6, -.4, 2.8):
            caja(s * 11.2, 4.7, z - .1, 6.0, 1.7, .25, e1, .08)
            for k in range(3):
                x, c = s * 11.2 - 1.9 + k * 1.9, J[(k + int(z * 3) + (4 if s > 0 else 0)) % 8]; q = (k + int(z)) % 3
                if q == 0: bola(x, 4.4, z + .75, .7, c); aro(x, 4.4, z + .75, .7, .07, W, (70, 20, 0))
                elif q == 1: caja(x, 4.4, z + .65, 1.25, 1, 1.25, c, .15); caja(x, 3.9, z + .65, .25, .1, 1.27, W, .02); caja(x, 3.9, z + .65, 1.27, .1, .25, W, .02)
                else: [cil(x, 4.4, z + .3 + i * .42, .62 - i * .14, .36, J[(k + i * 2) % 8], .12) for i in range(4)]
    for i in range(14):
        x = -13 + i * 2; caja(x, 5, 7.1, 2.0, 2.4, .3, (R, W)[i % 2], .05, (-24, 0, 0)); cil(x, 3.9, 6.55, 1.0, .3, (R, W)[i % 2], .05, (90, 0, 0))
    for x in (-5, 0, 5): tubo([(x, 5, 7), (x, 5, 5.3)], .05, N); bola(x, 5, 5.0, .42, '#FFE9A0', luz=2.0 if noche else .8)
def todos():
    for p in POSES: yield 'tos-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'tos-{p}-b'
    yield from ('tos-nombre', 'tos-nombre-b', *D, *('p_' + c for c in PINT), 'fondo-tienda-peque', 'fondo-tienda-teen')
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m == 'tos-nombre': tos('hola', ab, True); render(f, 460, 520, 5.6, (.1, 0, .1), 6, -6, 40)
        elif m.startswith('tos-'): p = m[4:]; tos(p, ab); render(f, 460, 520, 5.6, (.1, 0, .1), 6, -8 if p not in ('mal', 'duerme') else 8, 40)
        elif m.startswith('p_'): bote(PINT[m[2:]]); render(f, 360, 360, 4.6, (0, 0, 0), 12, -10, 40)
        elif m.startswith('fondo'): tiendaf(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, 40)
        else: D[m](); render(f, 420, 420, 5.2 if m in ('cartel', 'cartel8', 'tarta') else 5.4 if m == 'vela10' else 4.6 if m != 't_dino' else 4.9, (0, 0, .45 if m == 'vela10' else 0), 9 if m != 'tarta' else 14, 0 if m in ('cartel', 'cartel8', 'tarta', 'vela', 'vela10') else -14, 40)
        if m in ("vela", "vela10", "tarta"):  # sin margen, para poner las velas justo encima
            from PIL import Image; i = Image.open(f).convert("RGBA"); i.crop(i.getchannel("A").point(lambda v: 255 * (v > 30)).getbbox()).save(f, quality=88)
        print('hecho', n, flush=True)
