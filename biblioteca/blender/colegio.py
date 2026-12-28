"""Unidad «Mi colegio»: Mochi la mochila, el material escolar, las asignaturas y el aula.
Uso: python colegio.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from escenas import grupo
from iconos import estrella
from heroes import cara, miembros, POSES, R, G, B, Y, O, K, V, T, N, W, M, letra, nam, eco
CRE, GR, VO = '#FFF3D6', '#C9D3E3', '#6B3FD0'
def mochi(p, ab=False, piezas=False):
    caja(0, 0, 0, 2.6, 1.35, 2.75, V, .5); caja(0, .1, 1.28, 2.62, 1.45, .55, VO, .24); aro(0, .15, 1.6, .36, .11, VO, (90, 0, 0)); miembros(p, VO, '#D9CCFF', 1.3, -.05, Y)
    caja(0, -.66, -.72, 1.95, .5, 1.0, '#A98BFF', .22); caja(0, -.93, -.42, 1.5, .08, .1, Y, .03); bola(.62, -1.0, -.55, .11, Y); cara(p, ab, -.74, .62, .42, .24, -.42, .27)
    for s in (-1, 1): bola(s * .95, -.7, .3, .17, '#FF9FB0', (1, .4, .7))
    caja(-.55, -.95, -.85, .42, .06, .42, W, .04); texto('1º', -.55, -1.0, -.85, .3, R, .01)
D = {}
def d(f): D[f.__name__] = f; return f
def brillo(x, y, z, r=.16): bola(x, y, z, r, W, (1.1, .35, .7), (0, -30, 0))
def eje(g):
    a = math.radians(g); return lambda t, y=0, q=0: (math.sin(a) * t + math.cos(a) * q, y, math.cos(a) * t - math.sin(a) * q)
def lapiz(c, g=40, dx=0, y=0, k=1, L=2.9, dz=0):
    e = eje(g); q = lambda t: tuple(a + b for a, b in zip(e(t * k), (dx, y, dz))); r = (0, g, 0)
    cil(*q(0), .3 * k, L * k, c, .06, r); cil(*q(L / 2 + .3), .3 * k, .62 * k, '#F2D2A0', .02, r, r2=.07 * k); cil(*q(L / 2 + .55), .1 * k, .24 * k, c if c != Y else N, .01, r, r2=.02)
    cil(*q(-L / 2 - .08), .32 * k, .22 * k, GR, .04, r); cil(*q(-L / 2 - .34), .3 * k, .4 * k, K, .12, r)
@d
def s_lapiz(): lapiz(Y)
@d
def s_boli():
    e = eje(40); r = (0, 40, 0); cil(*e(-.2), .3, 2.8, B, .08, r); cil(*e(1.4), .3, .5, GR, .04, r, r2=.1); cil(*e(1.72), .07, .25, N, .02, r); cil(*e(-1.75), .16, .5, N, .08, r); cil(*e(-1.0), .34, .2, GR, .04, r); caja(*e(-.75, -.4), .16, .1, 1.3, GR, .04, r)
@d
def s_goma(): caja(-.35, 0, 0, 1.5, .9, 1.35, W, .22, (0, -18, 0)); caja(.72, 0, .35, 1.4, .94, 1.4, K, .1, (0, -18, 0)); caja(.35, -.02, .23, .22, 1.0, 1.44, B, .03, (0, -18, 0)); [bola(x, -.3, -1.05, r, W) for x, r in ((-1.3, .13), (-1.65, .09), (-1.05, .08))]
@d
def s_libro():
    caja(.05, .06, 0, 2.5, .75, 3.1, W, .05, (0, 0, -14)); caja(0, -.38, 0, 2.7, .14, 3.4, R, .07, (0, 0, -14)); caja(.16, .46, 0, 2.7, .14, 3.4, R, .07, (0, 0, -14)); caja(-1.25, .3, 0, .16, .92, 3.4, '#A8222E', .07, (0, 0, -14)); estrella(.05, -.55, .35, .62, Y, .1); caja(.02, -.48, -.95, 1.5, .06, .22, W, .03, (0, 0, -14))
@d
def s_cuaderno():
    caja(0, 0, 0, 2.6, .35, 3.3, G, .1); caja(.12, -.2, .55, 1.6, .06, .85, W, .06); [caja(.12, -.24, .72 - i * .28, 1.2, .03, .06, '#8FA0BC', .01) for i in range(2)]; [aro(-1.3, 0, -1.35 + i * .45, .2, .055, '#5B6782', (90, 0, 90)) for i in range(7)]
@d
def s_regla():
    caja(0, 0, 0, 4.1, .2, .95, O, .06, (0, -32, 0)); a = math.radians(32)
    for i in range(13): t = -1.8 + i * .3; h = .42 if i % 4 == 0 else .24; q = .42 - h / 2; caja(t * math.cos(a) - q * math.sin(a), -.13, t * math.sin(a) + q * math.cos(a), .06, .04, h, N, .01, (0, -32, 0))
@d
def s_tijeras():
    for s in (-1, 1): tubo([(-s * .1, s * .06, -.1), (s * .22, s * .06, .8), (s * .5, s * .06, 1.75)], .17, GR); tubo([(-s * .1, s * .06, -.1), (-s * .4, s * .06, -.65)], .17, R); aro(-s * .68, 0, -1.15, .5, .17, R, (90, 0, 0))
    bola(0, -.22, .05, .16, N)
@d
def s_estuche():
    caja(0, 0, -.35, 3.5, 1.1, 1.6, T, .5); caja(0, -.1, .42, 3.0, .7, .1, N, .03); [lapiz(c, g, x, .05, .62, 2.2, 1.0) for x, c, g in ((-.8, R, -10), (0, Y, 3), (.8, B, 14))]; caja(0, -.55, -.4, 3.3, .12, .3, '#179C8F', .05); caja(1.55, -.35, .55, .4, .12, .2, Y, .05); [bola(s * .5, -.62, -.0, .1, W) for s in (-1, 1)]
@d
def s_pegamento(): cil(0, 0, -.45, .72, 2.1, Y, .1); cil(0, 0, .75, .6, .4, W, .05); cil(0, 0, 1.15, .55, .6, '#F4F8FF', .2); cil(0, 0, -1.55, .78, .3, R, .08); caja(0, -.66, -.45, .85, .2, .9, W, .08); bola(1.35, -.1, -1.35, .4, '#F4F8FF', (1.3, 1, .45)); cil(1.35, .2, -.1, .72, .5, R, .1, (20, 25, 0))
@d
def s_sacapuntas(): caja(-.2, 0, -.2, 1.9, 1.1, 1.5, B, .16); cil(-.2, -.58, -.1, .42, .06, N, .02, (90, 0, 0)); caja(-.2, 0, .62, 1.3, .7, .12, GR, .03, (0, 0, 12)); bola(-.2, -.02, .72, .12, N); [aro(1.2 + i * .1, -.2, -.75 + i * .28, .42 - i * .05, .09, ('#F2D2A0', Y)[i % 2], (55, 20 * i, 0)) for i in range(4)]
@d
def s_colores(): [lapiz(c, (i - 2) * 13, (i - 2) * .55, abs(i - 2) * .1, .92, 2.2, .35 - abs(i - 2) * .2) for i, c in enumerate((R, O, G, B, V))]; caja(0, -.1, -1.2, 2.5, 1.0, 1.4, W, .1); estrella(0, -.68, -1.2, .5, K, .08)
@d
def s_calculadora():
    caja(0, 0, 0, 2.3, .45, 3.4, N, .22); caja(0, -.24, 1.05, 1.8, .1, .75, '#BFE8C6', .06); texto('2+2', 0, -.31, 1.05, .5, N, .01); [caja((i % 3 - 1) * .62, -.28, .25 - (i // 3) * .52, .46, .16, .38, (W, W, W, W, W, W, W, W, W, O, W, R)[i], .08) for i in range(12)]
# ── el aula
@d
def s_pizarra(): caja(0, 0, .4, 4.6, .25, 2.9, M, .1); caja(0, -.12, .4, 4.2, .12, 2.5, '#2B6B52', .05); texto('¡Hola!', 0, -.2, .6, 1.05, W, .02); tubo([(-1.3, -.2, -.25), (0, -.2, -.4), (1.3, -.2, -.2)], .05, Y); caja(0, -.3, -1.1, 3.4, .35, .14, M, .04); caja(-.8, -.3, -.96, .5, .2, .16, W, .06); caja(.9, -.3, -.92, .8, .3, .24, B, .05)
def pupitre(x=0, c=Y):
    caja(x, 0, -.15, 2.5, 1.3, .2, '#E0A763', .08); caja(x, .05, -.42, 2.2, 1.1, .35, GR, .08); [tubo([(x + s * 1.05, -.45, -.3), (x + s * 1.12, -.5, -1.7)], .09, '#5B6782') for s in (-1, 1)]; [tubo([(x + s * 1.0, .5, -.3), (x + s * 1.05, .5, -1.6)], .09, '#5B6782') for s in (-1, 1)]
    caja(x, 1.5, .75, 1.7, .18, 1.0, c, .14); [tubo([(x + s * .7, 1.55, .6), (x + s * .7, 1.5, -1.5)], .08, '#5B6782') for s in (-1, 1)]
@d
def s_mesa(): pupitre(); lapiz(R, 75, .3, -.2, .45, 2.4, .05); caja(-.55, 0, .02, .8, .7, .12, G, .03, (0, 0, 15))
@d
def silla_mas(): pupitre(0, '#6E72B8'); caja(0, -.1, .02, 1.0, .75, .06, W, .02, (0, 0, -10)); texto('¿?', .02, -.28, .08, .5, V, .01, (0, 0, 0)); cil(0, .2, -1.85, 2.3, .1, '#FFE9A0', .03, luz=.5)
@d
def lista():
    caja(0, .08, 0, 2.9, .25, 3.9, M, .14); caja(0, -.08, -.1, 2.5, .1, 3.4, W, .05); caja(0, -.2, 1.8, 1.1, .25, .45, GR, .1)
    for i, c in enumerate((R, G, B, O)): z = 1.05 - i * .52; bola(-.85, -.18, z, .15, c, (1, .5, 1)); caja(.2, -.16, z, 1.4, .05, .14, N, .05)
    texto('¿?', .1, -.18, -1.25, .8, V, .02); bola(-.85, -.18, -1.2, .15, '#D5DDEA', (1, .5, 1))
@d
def timbre(): cil(0, 0, .1, 1.6, .5, R, .2, (90, 0, 0)); cil(0, -.35, .1, .5, .3, Y, .1, (90, 0, 0)); caja(0, .1, -1.75, 1.0, .5, .9, GR, .14); tubo([(0, -.2, -1.5), (.45, -.35, -1.2)], .1, N); bola(.5, -.35, -1.1, .22, N); [tubo([(s * 1.95, 0, .1 + z), (s * 2.3, 0, .1 + z * 1.5)], .08, Y, luz=.4) for s in (-1, 1) for z in (-.7, 0, .7)]; brillo(-.6, -.35, .8, .2)
@d
def linterna(): e = eje(65); r = (0, 65, 0); cil(*e(-.7), .42, 2.0, N, .1, r); cil(*e(.55), .42, .6, R, .05, r, r2=.8); cil(*e(1.0), .8, .4, R, .08, r); cil(*e(1.22), .7, .1, '#FFF3B8', .03, r, luz=2.5); caja(*e(-.4, -.45), .3, .15, .45, Y, .06, r)
@d
def puerta_bano(): caja(0, .1, 0, 2.7, .3, 4.0, W, .1); caja(0, -.08, -.05, 2.25, .2, 3.6, B, .1); caja(0, -.22, .75, 1.25, .08, 1.1, W, .1); texto('WC', 0, -.3, .75, .62, B, .02); bola(.8, -.35, -.45, .17, Y); caja(0, -.4, -2.0, 2.9, 1.0, .16, GR, .06)
@d
def garita(): caja(0, 0, -1.55, 1.3, 1.1, .5, '#5B6782', .12); caja(0, 0, -.4, .85, .8, 2.1, Y, .14); caja(0, 0, 1.0, .75, .7, 1.1, N, .16); bola(0, -.38, 1.24, .22, R, (1, .5, 1), luz=.6); bola(0, -.38, .74, .22, '#2F6B45', (1, .5, 1)); [caja(0, -.42, -.75 + i * .5, .87, .03, .2, N, .02, (0, 25, 0)) for i in range(3)]
@d
def garita_v(): caja(0, 0, -1.55, 1.3, 1.1, .5, '#5B6782', .12); caja(0, 0, -.4, .85, .8, 2.1, Y, .14); caja(0, 0, 1.0, .75, .7, 1.1, N, .16); bola(0, -.38, 1.24, .22, '#7A2A32', (1, .5, 1)); bola(0, -.38, .74, .22, '#3DE07A', (1, .5, 1), luz=1.4); [caja(0, -.42, -.75 + i * .5, .87, .03, .2, N, .02, (0, 25, 0)) for i in range(3)]
# ── las asignaturas
@d
def as_mates():
    for x, z, c, t in ((-.75, .75, R, '2'), (.8, .85, B, '+'), (-.7, -.8, G, '='), (.85, -.7, Y, '4')): caja(x, 0, z, 1.35, .7, 1.35, c, .2, (0, x * 6, 0)); texto(t, x, -.4, z, 1.0, W if c != Y else N, .03)
@d
def as_lengua():
    caja(0, .1, -.2, 3.3, .3, 2.6, B, .1); [caja(s * .78, -.12, -.15, 1.5, .25, 2.3, W, .12, (0, 0, s * 8)) for s in (-1, 1)]; texto('Ñ', -.75, -.32, .05, 1.2, R, .03, (90, 0, -8)); [caja(.8, -.33, .55 - i * .38, 1.0, .04, .11, '#8FA0BC', .02, (0, 0, 8)) for i in range(4)]; lapiz(Y, 25, 1.35, -.6, .55, 2.6, 1.0)
@d
def as_ingles(): bola(-.4, 0, .35, 1.4, B, (1.25, .6, 1)); cil(-1.35, 0, -1.05, .32, .8, B, .05, (0, 25, 0), r2=.05); texto('Hello', -.4, -.95, .35, .85, W, .03); bola(1.35, -.3, -.95, .8, Y, (1.2, .6, 1)); texto('Bye', 1.35, -.85, -.95, .52, N, .02)
@d
def as_ciencias():
    cil(-.3, 0, -.75, 1.35, 1.7, '#7DF0A0', .15, r2=.55); cil(-.3, 0, -.35, 1.42, 2.5, '#DFF2FF', .12, r2=.38, vidrio=True); cil(-.3, 0, 1.25, .4, .9, '#DFF2FF', .04, vidrio=True); aro(-.3, 0, 1.7, .42, .1, '#BFD9F2'); [bola(x, y, z, r, '#C9FFD9') for x, y, z, r in ((-.7, -.9, -.9, .16), (0, -.95, -.5, .12), (-.2, -.2, 1.95, .24), (.3, -.1, 2.35, .16))]; tubo([(1.7, 0, -1.55), (1.7, 0, .7)], .3, '#DFF2FF', vidrio=True); tubo([(1.7, 0, -1.5), (1.7, 0, -.4)], .24, K); aro(1.7, 0, .85, .3, .07, '#BFD9F2')
@d
def as_musica(): [bola(x, 0, z, .52, V, (1.25, .8, 1), (0, -20, 0)) for x, z in ((-1.1, -1.05), (.85, -.7))]; [tubo([(x, 0, z), (x, 0, z + 2.3)], .13, V) for x, z in ((-.6, -.95), (1.35, -.6))]; [tubo([(-.6, 0, 1.35 - k), (1.35, 0, 1.7 - k)], .2, V) for k in (0, .35)]; bola(1.9, -.3, 1.45, .28, Y); tubo([(2.15, -.3, 1.45), (2.15, -.3, 2.3)], .07, Y)
@d
def as_arte():
    bola(-.2, .1, -.1, 1.75, '#E8B978', (1.2, .16, .95)); bola(.95, -.2, -.85, .42, W, (1, .5, 1)); [bola(x, -.3, z, .36, c, (1, .5, .9)) for x, z, c in ((-1.45, .25, R), (-.9, .95, Y), (0, 1.15, G), (.95, .75, B), (-1.0, -.65, V))]; e = eje(35); q = lambda t: tuple(a + b for a, b in zip(e(t), (.75, -.6, .15))); cil(*q(0), .12, 2.6, M, .03, (0, 35, 0)); cil(*q(1.45), .17, .5, GR, .04, (0, 35, 0)); cil(*q(1.9), .2, .6, O, .1, (0, 35, 0), r2=.04)
@d
def as_deporte():
    bola(-.5, 0, -.35, 1.35, O); [aro(-.5, 0, -.35, 1.33, .05, N, q) for q in ((90, 0, 0), (90, 60, 0), (20, 0, 0))]; aro(1.5, -.2, .75, .5, .1, GR, (90, 0, 0)); cil(1.5, -.25, .75, .46, .3, Y, .08, (90, 0, 0)); bola(1.15, -.35, .4, .16, N); tubo([(1.5, .1, 1.25), (1.2, .1, 1.9), (.6, .1, 1.7)], .06, R)
@d
def as_historia():
    [caja(0, 0, -1.75 + i * .3, 3.6 - i * .4, 1.5, .3, CRE, .06) for i in range(2)]; [cil(x, 0, -.2, .27, 2.1, W, .04) for x in (-1.2, -.4, .4, 1.2)]; caja(0, 0, 1.0, 3.3, 1.3, .3, CRE, .06); o = cil(0, 0, 1.6, 1.9, 1.2, '#E9D3A0', .04, (90, 0, 0)); o.modifiers.clear(); import bpy; bpy.data.objects.remove(o)
    for i in range(6): caja(0, 0, 1.25 + i * .15, 3.0 - i * .5, 1.2, .17, '#E9D3A0', .03)
@d
def as_recreo(): caja(0, 0, .75, 3.6, .28, .28, R, .1); [tubo([(s * 1.75, y, -1.75), (s * 1.65, 0, .75)], .13, R) for s in (-1, 1) for y in (-.7, .7)]; [tubo([(x, 0, .7), (x + .25, -.4, -.75)], .05, GR) for x in (-.95, -.25, .3, 1.0)]; [caja(x, -.45, -.8, .85, .45, .14, c, .05) for x, c in ((-.35, Y), (.9, B))]; bola(0, 1, 1.75, .55, Y, luz=.5)
# ── la historia
@d
def l_h2(): letra('H', B)
@d
def l_o2(): letra('O', O)
@d
def l_a2(): letra('A', K)
@d
def mapa_trozo():
    for x, z, sx, sz, g in ((-.35, .1, 2.6, 2.9, -8), (.75, -.45, 1.6, 1.8, 16), (.5, .95, 1.5, 1.1, -22)): caja(x, .02 * x, z, sx, .16, sz, '#F1DDB0', .1, (0, g, 0))
    [tubo([(-1.3 + i * .55, -.16, -.7 + math.sin(i) * .3), (-1.05 + i * .55, -.16, -.62 + math.sin(i + .5) * .3)], .06, M) for i in range(4)]; [tubo([(1.0 - s * .28, -.16, .2), (1.0 + s * .28, -.16, .76)], .09, R) for s in (-1, 1)]; bola(-.75, -.12, .75, .5, G, (1.2, .15, .7)); caja(-.7, -.24, .85, .35, .08, .3, O, .04)
@d
def eco_rojo(): eco('dedo'); [bola(s * .82, -1.12, .28, .3, '#FF6F8E', (1, .4, .75), luz=.25) for s in (-1, 1)]
@d
def seis():
    from tienda import tos; from familia import chi; from cuerpo import lal; from comida import momo
    for f, x, z, k in ((lambda: nam('feliz', True, 'ÑAM'), -5.3, 0, .62), (lambda: tos('feliz', True), -3.2, .75, .62), (lambda: chi('feliz', True), -1.1, 0, .62), (lambda: lal('feliz', True, 4), 1.1, .75, .62), (lambda: momo('feliz', True), 3.2, 0, .62), (lambda: mochi('feliz', True), 5.3, .75, .62)): grupo(f, x, k, z)
def aula(noche):
    p, s1, mu, ve = ('#33336B', '#4A3D7A', '#5C4BA0', '#20265A') if noche else ('#FFE9BF', '#D9A066', '#8CCB9A', '#9BDCFF')
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); caja(0, 13.6, -4.2, 60, .3, 2.6, mu, .05, brillo=.9); caja(0, 13.4, -2.8, 60, .4, .3, W if not noche else '#8B80D0', .05); caja(0, -2, -5.6, 50, 26, 1, s1, .1, brillo=.7); [caja(-22 + i * 3.4, -2, -5.08, .08, 26, .05, '#B87F48' if not noche else '#3B3068', .01) for i in range(14)]
    caja(0, 13, 2.6, 11.5, .4, 5.4, M, .15); caja(0, 12.7, 2.6, 10.9, .2, 4.8, '#FFFFFF' if not noche else '#1F4B4A', .05, luz=0 if noche else .12); texto('abc', -4.4, 12.5, 4.5, .9, '#CFE9DC' if noche else '#9CC4F5', .01); texto('1+1=3', 4.1, 12.5, 4.5, .8, '#CFE9DC' if noche else '#F5B3C4', .01); caja(0, 12.3, -.1, 9, .5, .2, M, .05)
    for s in (-1, 1):
        caja(s * 11, 13, 3.2, 5.0, .4, 5.2, W if not noche else '#8B80D0', .15); caja(s * 11, 12.8, 3.2, 4.4, .2, 4.6, ve, .05, luz=.1 if noche else .5); caja(s * 11, 12.6, 3.2, .18, .2, 4.6, W if not noche else '#8B80D0', .03); caja(s * 11, 12.6, 3.2, 4.4, .2, .18, W if not noche else '#8B80D0', .03)
        caja(s * 11.6, 5, -3.1, 4.4, 1.9, 3.6, '#E0A763' if not noche else '#6A57A8', .15); [caja(s * 11.6, 4.0, -3.9 + j * 1.55, 4.0, .1, 1.3, '#C98B4E' if not noche else '#51428A', .08) for j in range(2)]
    if noche: bola(9.9, 12.5, 4.6, .6, '#FFF3B8', (1, .3, 1), luz=2)
    else: bola(-12, 12.6, 4.6, .6, Y, (1, .3, 1), luz=1); [bola(10.2 + dx, 12.5, 4.3, r, W, (1, .3, .8)) for dx, r in ((0, .45), (.6, .6), (1.2, .4))]
    [caja(-13 + i * .55, 5, -.45 - (i % 3) * .12, .42, 1.2, 1.7 - (i % 3) * .24, (R, B, Y, G, V, O)[i % 6], .05) for i in range(6)]
    bola(11.8, 5, -.2, 1.05, B, luz=0); bola(11.6, 4.2, .1, .55, G, (1.2, .5, 1)); cil(11.8, 5, -1.2, .6, .25, N, .06); aro(11.8, 5, -.2, 1.2, .07, Y, (90, 0, 20))
    for i in range(16): x = -15 + i * 2; caja(x, 5, 7.0, 1.2, .1, 1.2, (R, Y, B, G, K, O)[i % 6], .05, (0, 45, 0))
    caja(0, 4.8, 7.25, 40, .3, .7, W if not noche else '#4A4690', .05)
def todos():
    for p in POSES: yield 'moc-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'moc-{p}-b'
    yield from (*D, 'fondo-clase-peque', 'fondo-clase-teen')
ALTO = {'s_pizarra': 5.2, 's_regla': 4.8, 's_mesa': 4.6, 'silla_mas': 5.0, 'lista': 4.6, 'timbre': 5.2, 'puerta_bano': 5.0, 's_estuche': 4.7, 'as_ciencias': 5.2, 'as_musica': 5.0, 's_colores': 4.8, 's_lapiz': 4.6, 'eco_rojo': 5.6, 'as_recreo': 4.9, 'garita': 4.2, 'garita_v': 4.2}
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('moc-'): p = m[4:]; mochi(p, ab); render(f, 460, 520, 5.6, (.1, 0, -.1), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        elif m.startswith('fondo'): aula(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        elif m == 'seis': seis(); render(f, 1100, 420, 5.3, (0, 0, .3), 6, 0, ms)
        elif m == 'eco_rojo': eco_rojo(); render(f, 460, 520, 5.4, (0, 0, .2), 6, -8, ms)
        else: D[m](); render(f, 420, 420, ALTO.get(m, 4.5), (0, 0, .2 if m in ('as_ciencias', 'as_musica', 'timbre', 'as_recreo') else 0), {'silla_mas': 24, 's_mesa': 22, 's_goma': 18, 'garita': 4, 'garita_v': 4}.get(m, 10), 0 if m in ('s_regla', 's_pizarra', 'as_mates', 'lista', 'puerta_bano', 'garita', 'garita_v', 'as_ingles', 'as_lengua', 's_calculadora') else -12, ms)
        print('hecho', n, flush=True)
