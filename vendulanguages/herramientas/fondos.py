"""Fondos del diner. Un solo decorado 3D y varias cámaras. Uso: python3 fondos.py CARPETA [--rapido] nombre…"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _luz
import kit
kit.TX.update({'#B8372A': 'barro', '#C9D2D0': 'metal', '#6E3A22': 'madera', '#8A4B28': 'madera', '#8A6239': 'madera'})
ROJO, CREMA, MENTA, N, CROMO = '#B8372A', '#E9D9B8', '#3F8278', '#161D1F', '#C9D2D0'
def tira(x, y, z, l, c, rot=(0, 0, 0), f=6, r=.035):
    cil(x, y, z, r, l, c, .01, rot, luz=f)
def interior():
    # suelo de cuadros y pared con zócalo
    for i in range(-9, 10):
        for j in range(-3, 9): caja(i, j - 1, -.05, 1, 1, .1, ('#E6DAC0', '#24403D')[(i + j) % 2], .01, brillo=.25)
    caja(0, 5.1, .75, 19, .2, 1.5, MENTA, .02); caja(0, 5.1, 5.6, 19, .2, 2.6, CREMA, .02); caja(0, 4.96, 1.52, 19, .12, .1, CROMO, .03, brillo=.15); tira(0, 4.9, 4.42, 19, '#FF5B45', (0, 90, 0), 5)
    for x in (-6.2, -2.1, 2.1, 6.2): caja(x, 5.1, 2.9, .45, .22, 2.8, CREMA, .04)
    caja(0, 5.6, 2.9, 19, .05, 3, '#0E2A33', 0, luz=.25)                                          # noche
    for x, z, c in ((-4.7, 2.2, '#FFB45E'), (-3.4, 2.35, '#FF6A4A'), (.7, 2.2, '#FFD78A'), (4.4, 2.3, '#FF6A4A'), (5.2, 2.15, '#FFD78A')): bola(x, 5.5, z, .07, c, luz=8)
    for i in range(26): bola(-8 + (i * 5.3) % 16, 5.5, 3 + (i * 1.7) % 1.3, .018, '#FFFFFF', luz=6)
    caja(0, 5.5, 1.75, 19, .04, .5, '#081A1F', 0)
    # reservados rojos con mesa
    for x in (-4.2, 0, 4.2):
        for s in (-1, 1):
            caja(x + s * 1.55, 3.9, .5, .75, 1.9, .5, ROJO, .15, brillo=.25); caja(x + s * 1.9, 3.9, 1.25, .3, 1.9, 1.3, ROJO, .14, brillo=.25); caja(x + s * 1.9, 3.9, 1.95, .34, 1.95, .1, CROMO, .04, brillo=.12)
            for k in range(3): tubo([(x + s * 1.73, 3.3 + k * .6, .85), (x + s * 1.73, 3.3 + k * .6, 1.75)], .03, '#7E1F18')
        caja(x, 3.9, 1.05, 1.7, 1.75, .1, '#F3EBD8', .04, brillo=.15); caja(x, 3.9, 1.05, 1.76, 1.8, .06, CROMO, .02, brillo=.1); cil(x, 3.9, .5, .09, 1.0, CROMO, .01, brillo=.12)
        cil(x + .15, 4.5, 1.25, .08, .3, ROJO, .03); cil(x + .15, 4.5, 1.45, .06, .12, ROJO, .01, r2=.01); cil(x - .1, 4.5, 1.2, .08, .2, CROMO, .02, brillo=.1); caja(x - .42, 4.4, 1.22, .3, .12, .24, CROMO, .03, brillo=.1)
        tubo([(x, 3.9, 6), (x, 3.9, 4.3)], .02, N); cil(x, 3.9, 4.1, .5, .4, '#2E6E66', .03, r2=.12); bola(x, 3.9, 3.93, .16, '#FFE0A0', luz=14)
        d = bpy.data.lights.new('p', 'POINT'); d.energy = 90; d.color = (1, .75, .45); d.shadow_soft_size = .2; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, 3.9, 3.6)
def barra():
    for i in range(-9, 10):
        for j in range(-3, 6): caja(i, j - 1, -.05, 1, 1, .1, ('#E6DAC0', '#24403D')[(i + j) % 2], .01, brillo=.25)
    caja(0, 4.4, 5, 19, .2, 10, '#2E6E66', .02)
    for i in range(24):
        for j in range(4): caja(-5.75 + i * .5, 4.27, 1.75 + j * .5, .46, .04, .46, ('#E9D9B8', '#DCCBA6')[(i * 7 + j * 3) % 5 == 0], .02, brillo=.2)
    caja(0, 4.05, 3.95, 13, .5, .08, CROMO, .03, brillo=.12); tira(0, 4.2, 3.85, 12, '#FF5B45', (0, 90, 0), 5)
    for i in range(13): x = -4.8 + i * .8; h = .3 + (i * 7 % 5) * .07; cil(x, 4.0, 4.0 + h / 2, .14, h, ('#F2B632', '#B8372A', '#E9D9B8', '#5E9B8B')[i % 4], .04, brillo=.2)
    caja(0, 2.6, .85, 13, 1.2, 1.7, ROJO, .06, brillo=.25); caja(0, 2.5, 1.75, 13.2, 1.7, .14, '#F3EBD8', .05, brillo=.15); caja(0, 1.65, 1.75, 13.2, .06, .18, CROMO, .02, brillo=.1)
    for z in (.5, .8, 1.1): caja(0, 1.98, z, 13, .04, .05, CROMO, .01, brillo=.12)
    for x in (-3.2, -1.1, 1.1, 3.2): cil(x, .8, 1.12, .42, .18, '#C8402F', .07); cil(x, .8, .55, .06, 1.1, CROMO, .01, brillo=.1); aro(x, .8, 1.03, .42, .04, CROMO, brillo=.1); cil(x, .8, .04, .32, .08, CROMO, .03, brillo=.1)
    caja(3.4, 3.7, 2.35, 1.1, .7, 1.05, CROMO, .1, brillo=.15); caja(3.4, 3.33, 2.1, .7, .06, .5, N, .04); cil(3.4, 3.2, 2.0, .2, .32, '#5A3218', .04, brillo=.1); bola(3.7, 3.32, 2.7, .05, '#FF5B45', luz=8)
    cil(-3.3, 2.9, 1.95, .5, .06, W, .02); cil(-3.3, 2.9, 2.1, .4, .22, '#D99A4A', .08); bola(-3.3, 2.9, 1.98, .48, '#E8F8FC', (1, 1, 1.1), vidrio=True)
    for x in (-3, 0, 3):
        tubo([(x, 2.2, 7), (x, 2.2, 4.9)], .02, N); cil(x, 2.2, 4.7, .5, .4, ROJO, .03, r2=.12); bola(x, 2.2, 4.53, .16, '#FFE0A0', luz=14)
        d = bpy.data.lights.new('p', 'POINT'); d.energy = 110; d.color = (1, .75, .45); d.shadow_soft_size = .2; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, 2.2, 4.2)
def puerta(lugar=None):
    """Sin lugar: puerta cerrada. Con lugar: la puerta se abre a ese sitio."""
    for i in range(-9, 10):
        for j in range(-3, 6): caja(i, j - 1, -.05, 1, 1, .1, ('#E6DAC0', '#24403D')[(i + j) % 2], .01, brillo=.25)
    for s in (-1, 1): caja(s * 5.7, 4.4, .75, 9, .2, 1.5, MENTA, .02); caja(s * 5.7, 4.45, 5.5, 9, .2, 8, CREMA, .02); caja(s * 5.7, 4.28, 1.52, 9, .1, .1, CROMO, .03, brillo=.15); caja(s * 1.27, 4.35, 2.4, .2, .4, 4.9, CROMO, .05, brillo=.2)
    caja(0, 4.5, 7.2, 3.2, .2, 4.8, CREMA, .02); caja(0, 4.35, 4.85, 2.74, .4, .2, CROMO, .05, brillo=.2)
    ab = lugar is not None; hx, hy, g = (-1.16, 4.2, 0) if not ab else (-1.16, 4.1, -112)
    def hoja(dx, dy, z, sx, sy, sz, c, bb, **k): r = math.radians(g); caja(hx + dx * math.cos(r) - dy * math.sin(r), hy + dx * math.sin(r) + dy * math.cos(r), z, sx, sy, sz, c, bb, (0, 0, g), **k)
    for dx, w in ((.2, .4), (2.12, .4)): hoja(dx, 0, 2.45, w, .1, 4.6, ROJO, .03, brillo=.25)
    hoja(1.16, 0, .95, 1.6, .1, 1.6, ROJO, .03, brillo=.25); hoja(1.16, 0, 4.5, 1.6, .1, .5, ROJO, .03, brillo=.25); hoja(1.16, -.07, 1.55, 1.7, .12, .12, CROMO, .05, brillo=.15); hoja(1.16, -.07, .6, 1.8, .04, .7, CROMO, .05, brillo=.2)
    if not ab:
        hoja(1.16, .02, 3.0, 1.6, .04, 2.6, '#0E2A33', .02, luz=.3, brillo=.05)
        for i in range(9): bola(-.6 + (i * 5.3) % 1.3, 4.14, 2.3 + (i * 1.7) % 1.7, .02, '#FFFFFF', luz=6)
    else: LUGAR[lugar]()
    caja(0, 4.1, 5.35, 1.5, .1, .5, N, .08); texto('EXIT?', 0, 4.02, 5.35, .42, '#FF5B45', .01, luz=5)
    for s in (-1, 1): cil(s * 2.6, 4.2, 3.4, .55, .1, CREMA, .02, (90, 0, 0)); 
    cil(2.6, 4.12, 3.4, .46, .06, W, .02, (90, 0, 0)); [caja(2.6 + .36 * math.sin(i * .5236), 4.07, 3.4 + .36 * math.cos(i * .5236), .04, .03, .08, N, .01, (0, math.degrees(i * .5236), 0)) for i in range(12)]; caja(2.6 + .11, 4.05, 3.38, .26, .03, .05, N, .01, (0, 5, 0)); caja(2.6 + .1, 4.04, 3.51, .04, .03, .3, ROJO, .01, (0, 42, 0))
    cil(-2.6, 4.12, 3.4, .46, .06, ROJO, .02, (90, 0, 0)); texto('9', -2.6, 4.06, 3.4, .55, W, .01)
    cil(3.4, 3.7, .5, .4, 1.0, '#C2653C', .06, r2=.5); [tubo([(3.4, 3.7, 1), (3.4 + .5 * math.sin(i), 3.6 + .3 * math.cos(i), 1.7), (3.4 + 1.0 * math.sin(i), 3.5 + .5 * math.cos(i), 1.8 + .2 * (i % 3))], .06, '#4F8C50') for i in range(8)]
    for x in (-2.6, 2.6):
        d = bpy.data.lights.new('p', 'POINT'); d.energy = 130; d.color = (1, .75, .45); d.shadow_soft_size = .3; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, 2, 4.6)
# ── lo que hay al otro lado: la puerta se abre al lugar de donde dices que eres ──
def cielo(c, luz=1.0): caja(0, 40, 6, 90, .1, 60, c, 0, luz=luz)
def sol_(e, col, loc=(4, 8, 9), tgt=(0, 6, 1), tam=3): _luz(loc, e, tam, col, tgt); _luz((0, 9, 4), e * .35, 2.4, col, (0, 0, 1))
def montes(L, c):
    for x, y, r, h in L: cil(x, y, h / 2, r, h, c, .2, r2=r * .12)
def texas():
    cielo('#F08A3C', .9); caja(0, 22, -.12, 60, 35, .2, '#C9783E', 0); bola(1.1, 34, 5.2, 2.2, '#FFE29A', luz=6)
    for x, y, r, h in ((-4.6, 28, 3.4, 5.2), (5.4, 30, 3.2, 4.2), (-.6, 33, 1.5, 2.6)): cil(x, y, h / 2, r, h, '#9C4A2C', .2, r2=r * .8); cil(x, y, h * .62, r * .93, .25, '#C9683E', .05)
    for x, y, e in ((-.62, 9.5, 1.1), (1.0, 13, 1.1)): [tubo(p, .17 * e, '#3E6B4A') for p in ([(x, y, 0), (x, y, 2.4 * e)], [(x, y, .9 * e), (x - .6 * e, y, 1.0 * e), (x - .65 * e, y, 1.7 * e)], [(x, y, 1.2 * e), (x + .55 * e, y, 1.3 * e), (x + .6 * e, y, 1.9 * e)])]
    caja(.62, 7.6, .7, .1, .1, 1.4, '#6E3A22', .02); caja(.62, 7.52, 1.35, 1.05, .08, .42, '#8A4B28', .03); texto('TEXAS', .62, 7.46, 1.35, .3, W, .01); sol_(900, (1, .6, .28))
def alaska():
    cielo('#3D7FA8', .75); caja(0, 22, -.1, 60, 36, .25, '#EAF4F8', 0)
    for x, y, r, h in ((-5, 32, 5.5, 8.5), (3.2, 34, 6, 10.5), (9, 32, 5, 7)): cil(x, y, h / 2, r, h, '#5D7F93', .1, r2=.1); cil(x, y, h * .79, r * .44, h * .44, '#FFFFFF', .05, r2=.08)
    for x, y, e in ((-.75, 9, 1.0), (.95, 11, 1.25), (-.1, 17, 1.2), (1.9, 18, 1.4), (-2.2, 15, 1.4)):
        cil(x, y, .2, .1, .5, '#5B3420', .02); [cil(x, y, (.65 + i * .55) * e, (.72 - i * .17) * e, .8 * e, ('#2F6150', '#EAF4F8')[i == 2], .03, r2=.05) for i in range(3)]
    tubo([(-6, 38, 13), (-2, 38, 15.5), (2, 38, 13.5), (7, 38, 16)], .35, '#7CF5B8', luz=2.5); bola(.1, 4.7, -.08, 1.3, '#F4FAFC', (1.1, 1.0, .22)); bola(.5, 3.3, -.08, .7, '#F4FAFC', (1.3, .9, .2)); bola(-.8, 3.4, -.08, .5, '#F4FAFC', (1.3, .9, .2)); sol_(800, (.62, .85, 1))
    for i in range(70): bola(-1.6 + (i * 1.37) % 3.2, 2.2 + (i * .77) % 5, .3 + (i * 1.13) % 4.4, .022 + (i % 4) * .008, '#FFFFFF', luz=1)
def florida():
    cielo('#5CC6DD', 1.0); caja(0, 30, -.15, 60, 40, .1, '#1E9FB5', 0, brillo=.08); caja(0, 8, -.08, 30, 9, .2, '#F0DCA8', .05); bola(-1.2, 36, 9.5, 2, '#FFF3B0', luz=7)
    tubo([(-.85, 10, 0), (-.7, 10, 1.6), (-.35, 10, 3.4)], .13, '#8A6239'); [tubo([(-.35, 10, 3.4), (-.35 + .8 * math.cos(a), 10 + .5 * math.sin(a), 3.75), (-.35 + 1.5 * math.cos(a), 10 + .9 * math.sin(a), 2.9)], .11, '#4C9A4E') for a in (0, .9, 1.9, 3.0, 4.0, 5.2)]
    bola(.62, 8.4, 1.35, .34, '#F28BA8', (1.35, .8, .85)); tubo([(.9, 8.4, 1.45), (1.12, 8.4, 1.9), (.86, 8.4, 2.2), (1.08, 8.3, 2.45)], .075, '#F28BA8'); bola(1.1, 8.3, 2.45, .13, '#F28BA8'); cil(1.25, 8.25, 2.4, .05, .24, N, .01, (0, 110, 0), .02); [tubo([(.6 + s, 8.4, 1.1), (.6 + s, 8.4, 0)], .03, '#D9627F') for s in (-.06, .1)]; sol_(900, (1, .92, .7))
def newyork():
    cielo('#1B2C4A', .5); caja(0, 22, -.12, 60, 36, .2, '#2A2D31', 0, brillo=.3)
    for i, (x, h, w, y) in enumerate(((-3.6, 9, 2.2, 22), (-1.4, 13, 1.7, 26), (.4, 8, 1.5, 21), (2.0, 15, 1.7, 27), (4.2, 10, 2.2, 22), (-.6, 18, 1.4, 32))):
        caja(x, y, h / 2, w, 1.5, h, ('#3C4654', '#54483F', '#465566')[i % 3], .03); [caja(x - w * .36 + a * w * .24, y - .78, .8 + b * .8, w * .13, .04, .4, '#FFD78A', .01, luz=2.2) for a in range(4) for b in range(int(h / .8) - 1) if (a * 7 + b * 5 + i) % 3]
    cil(-.6, 32, 19.2, .12, 3, '#C9D2D0', .02); caja(.25, 8.4, .52, 1.75, .9, .5, '#F2B632', .14, brillo=.2); caja(.3, 8.4, .95, 1.0, .8, .45, '#F2B632', .16, brillo=.2); caja(.3, 7.98, .95, .8, .04, .3, '#16242A', .05, brillo=.05); caja(.3, 8.3, 1.26, .42, .2, .16, W, .03, luz=2.5); [cil(.25 + s * .55, 7.95, .3, .22, .14, N, .04, (90, 0, 0)) for s in (-1, 1)]; [caja(-.5 + i * .2, 7.93, .6, .1, .03, .1, (N, W)[i % 2], .005) for i in range(8)]; sol_(420, (1, .72, .42))
def casa_():
    cielo('#FFB98A', .95); caja(0, 22, -.12, 60, 36, .2, '#7B8F52', 0); montes(((-6, 34, 8, 8), (3, 36, 10, 10.5), (11, 34, 8, 7)), '#4E7F63'); bola(-1.0, 38, 9.6, 1.8, '#FFF0B8', luz=6)
    for i, (x, y, z) in enumerate(((-2.4, 16, 0), (-1.1, 15, 0), (.25, 14.4, 0), (1.55, 15.2, 0), (-1.8, 18, 1.2), (-.45, 18, 1.3), (.95, 18, 1.25), (2.3, 18, 1.3), (-1.1, 21, 2.5), (.3, 21, 2.6), (1.7, 21, 2.5))):
        c = ('#E0573E', '#F2B632', '#3F8FA0', '#E98CA0', '#78A85A', '#F1E2C2')[i % 6]; caja(x, y, z + .75, 1.2, 1.2, 1.5, c, .05); caja(x, y, z + 1.55, 1.34, 1.34, .14, '#9C4A2C', .03); caja(x - .25, y - .61, z + .55, .3, .04, .8, '#5B3420', .02); caja(x + .28, y - .61, z + .9, .34, .04, .36, '#FFE6A8', .02, luz=1.4)
    tubo([(-.95, 9.5, 0), (-.85, 9.5, 1.7), (-.6, 9.5, 3.0)], .11, '#8A6239'); [tubo([(-.6, 9.5, 3.0), (-.6 + .7 * math.cos(a), 9.5 + .4 * math.sin(a), 3.35), (-.6 + 1.3 * math.cos(a), 9.5 + .8 * math.sin(a), 2.6)], .1, '#4C9A4E') for a in (0, .9, 1.9, 3.0, 4.0, 5.2)]
    caja(.1, 11, .02, 1.1, 12, .06, '#D8B98A', .02); sol_(950, (1, .72, .45))
def ohio():
    cielo('#A9D3E6', 1.0); caja(0, 22, -.12, 60, 36, .2, '#D9B84E', 0)
    for i in range(60): caja(-6 + (i * 1.31) % 12, 11 + (i * .7) % 12, .35, .05, .05, .8, '#E8CB6A', .02, (0, (i * 13) % 14 - 7, 0))
    caja(.7, 19, 1.4, 3.0, 2.6, 2.8, '#B8372A', .04); [caja(.7 + s * .85, 18.9, 3.1, 2.1, 2.9, .14, '#5B3420', .03, (0, s * 38, 0)) for s in (-1, 1)]; caja(.7, 18.2, 2.95, 1.6, 1.0, 1.0, '#B8372A', .03, (0, 45, 0)); caja(.7, 17.66, .9, 1.2, .06, 1.7, W, .03); caja(.7, 17.6, .9, 1.0, .06, 1.5, '#8E2B22', .03)
    cil(-2.4, 20, 2.2, .8, 4.4, '#C9D2D0', .05, brillo=.35); bola(-2.4, 20, 4.4, .8, '#C9D2D0', brillo=.35); caja(-.6, 7.8, .55, .1, .1, 1.1, '#6E3A22', .02); caja(-.6, 7.7, 1.25, .42, .6, .34, '#2F6F8F', .14); texto('JUNE', -.6, 7.38, 1.25, .15, W, .005); caja(.15, 12, .02, 1.0, 14, .06, '#B99A6A', .02); sol_(950, (1, .93, .78))
LUGAR = dict(texas=texas, alaska=alaska, florida=florida, newyork=newyork, casa=casa_, ohio=ohio)
def exterior(dia=False):
    caja(0, 0, -.1, 60, 60, .2, '#1B2B2C' if not dia else '#B98A5E', 0); caja(0, -4.2, .01, 60, 2.8, .04, '#15191B' if not dia else '#4A4644', 0); [caja(-14 + i * 2, -4.2, .04, .9, .08, .02, '#F2B632', 0) for i in range(15)]
    caja(0, 2.5, 1.6, 7.6, 3, 2.6, '#2E6E66', .35, brillo=.25); caja(0, 2.4, 3.0, 8.2, 3.6, .3, CROMO, .14, brillo=.12); caja(0, 1.0, .55, 7.64, .1, .5, ROJO, .04); tira(0, .7, 2.8, 7.9, '#FF5B45', (0, 90, 0), 9, .05); tira(0, .95, .95, 7.4, '#6FE0D0', (0, 90, 0), 5, .03)
    for x in (-2.9, -1.75, 1.75, 2.9): caja(x, 1.0, 1.85, 1.0, .1, 1.3, '#FFCB78', .1, luz=2.2 if not dia else .5); caja(x, .93, 1.42, .5, .04, .07, '#5A2A1C', .01); caja(x, .93, 1.3, .06, .04, .26, '#5A2A1C', .01); caja(x - .4, .93, 1.42, .14, .04, .5, ROJO, .04); caja(x + .4, .93, 1.42, .14, .04, .5, ROJO, .04); cil(x, .93, 2.32, .17, .16, '#5A2A1C', .01, r2=.04)
    caja(0, 1.0, 1.45, 1.1, .12, 2.3, CROMO, .06, brillo=.15); caja(0, .94, 1.6, .75, .06, 1.6, '#FFCB78', .08, luz=1.8 if not dia else .4)
    caja(3.7, .6, 3.3, .18, .18, 6.6, CROMO, .03, brillo=.15); caja(3.2, .5, 5.7, 3.4, .3, 1.7, ROJO, .3, brillo=.3); texto('TABLE 9', 3.2, .3, 5.95, .74, '#FFF1C9', .01, luz=3); texto('OPEN 24 H', 3.2, .3, 5.28, .46, '#8FF0E0', .005, luz=2)
    [bola(3.2 + 1.62 * (1 if i % 2 else -1), .3, 5.05 + (i // 2) * .22, .05, '#FFE0A0', luz=9) for i in range(12)]
    bola(-3.6, 12, 8.2, .8, '#F4EBD0', luz=2.2) if not dia else bola(-4, 14, 3.6, 1.5, '#FFE0A0', luz=5)
    for i in range(90 if not dia else 0): bola(-12 + (i * 7.31) % 24, 14, 3 + (i * 3.77) % 12, .018 + (i % 5) * .007, '#FFFFFF', luz=6)
    for x, y, r, h in ((-9, 13, 4.5, 3.0), (-2, 14, 5, 2.2), (7, 13, 5, 3.4)): cil(x, y, h / 2, r, h, '#122527' if not dia else '#A0553A', .3, r2=r * .6)
    for x, y, e in ((-5.3, 1.2, 1), (5.9, .2, .7)): [tubo(p, .16 * e, '#2C5A45') for p in (([(x, y, 0), (x, y, 2.2 * e)]), ([(x, y, .9 * e), (x - .6 * e, y, 1.0 * e), (x - .65 * e, y, 1.7 * e)]), ([(x, y, 1.2 * e), (x + .55 * e, y, 1.3 * e), (x + .6 * e, y, 1.9 * e)]))]
W = '#FFFDF6'
# nombre: (decorado, cámara, mira, lente, color del aire, fuerza)
E = {'mesa': (interior, (0, -3.2, 2.7), (0, 4, 2.35), 34, (.28, .5, .6), .35), 'barra': (barra, (0, -4.6, 2.9), (0, 4, 2.65), 34, (.3, .5, .6), .35), 'puerta': (puerta, (0, -4.6, 2.7), (0, 4, 2.75), 32, (.3, .5, .6), .4),
     'noche': (exterior, (.4, -13, 2.4), (.4, 2, 3.7), 34, (.02, .07, .09), .4), 'dia': (lambda: exterior(True), (.4, -13, 2.4), (.4, 2, 3.7), 34, (1, .62, .42), 1.0)}
for _l in LUGAR: E['p_' + _l] = ((lambda l=_l: puerta(l)), (0, -4.6, 2.7), (0, 4, 2.75), 32, (.3, .5, .6), .4)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fondos2.py')).read(), 'fondos2.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fondos3.py')).read(), 'fondos3.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fondos4.py')).read(), 'fondos4.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'fondos5.py')).read(), 'fondos5.py', 'exec'))
def prepara(n, f, loc, tgt, lente, col, fz, res=1200, spp=40, foco=None, fstop=.9):
    limpia(); f(); sc = bpy.context.scene
    cd = bpy.data.cameras.new('c'); cd.lens = lente; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = loc; c.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.camera = c
    if foco: cd.dof.use_dof = True; cd.dof.focus_distance = foco; cd.dof.aperture_fstop = fstop
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*col, 1); b.inputs[1].default_value = fz
    if getattr(f, 'luz', '') == 'sol': _luz((-9, -9, 13), 4200, 5, (1, .88, .68), (0, 5, 1)); _luz((9, -8, 7), 1100, 6, (.7, .88, 1), (0, 5, 2)); _luz((0, 30, 22), 9000, 12, (1, .9, .72), (0, 14, 1))
    elif n in ('noche', 'camino'): _luz((-8, -8, 9), 500, 5, (.45, .8, 1), (0, 2, 2)); _luz((4, -5, 5), 300, 2, (1, .5, .35), (0, 2, 1))
    elif n == 'dia': _luz((-12, 8, 6), 5000, 5, (1, .7, .4), (0, 1, 1)); _luz((6, -10, 8), 1200, 6, (1, .85, .8), (0, 2, 2))
    else: _luz((0, -4, 6), 260, 4, (1, .82, .6), (0, 3, 2)); _luz((-6, 0, 4), 190, 3, (.35, .95, .95), (0, 3, 1)); _luz((6, 1, 3), 120, 2, (1, .45, .35), (0, 3, 2))
    sc.render.engine = 'CYCLES'; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('HILOS', 4)); sc.cycles.samples = spp; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.cycles.use_adaptive_sampling = True
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .55
    sc.render.resolution_x = sc.render.resolution_y = res; sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.quality = 80
    return sc, c
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido'] or list(E)
    for n in a:
        sc, c = prepara(n, *E[n], res=420 if rap else 960, spp=10 if rap else 16); sc.render.filepath = f'{out}/' + (n if n[:2] in ('p_', 's_') else 'f_' + n) + '.webp'; bpy.ops.render.render(write_still=True); print('hecho', n, flush=True)
        if not rap: from color import revela; from PIL import Image; revela(Image.open(sc.render.filepath)).convert('RGB').save(sc.render.filepath, quality=82, method=6)
