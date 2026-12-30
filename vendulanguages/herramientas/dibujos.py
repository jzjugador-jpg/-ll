"""Dibujos de Table 9 hechos en Blender y exportados a 2D (webp con transparencia).
Uso: python3 dibujos.py CARPETA [--parte i/n] [--rapido] [nombres…]      Necesita: pip install bpy (Python 3.13)
Los personajes tienen tres caras: normal, «-b» (hablando) y «-w» (sorpresa)."""
import sys, os, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _luz
N, W, ROJO, MOST, MENTA, CREMA, AZUL, PIEL1, PIEL2, PIEL3 = '#1C2326', '#FFFDF6', '#D8432F', '#F2B632', '#7CC4B0', '#F6E7C8', '#2F6F8F', '#EDB592', '#D9946C', '#7A4A33'
import kit
TX = {'tela': (MENTA, '#3D6C8E', '#CDB48A', ROJO + 'x', '#35607F', '#DB9E1E', '#2E5A80', '#3B5C8C', '#B98A54'), 'pelo': ('#C2432B', '#A8351F', '#8B7A6B', '#15191C', '#C8642B', '#2A1B14', '#2B1C14', '#8E2B18', '#5A3A12'), 'piel': (PIEL1, PIEL2, PIEL3, '#CF8560', '#D98F7A', '#E0997A'), 'metal': ('#C9D2D0', '#E0A92E', '#C8921E', '#9AA6A6'), 'madera': ('#6E3A22', '#6E4B2A')}
kit.TX.update({c: k for k, L in TX.items() for c in L})
D = {}                                  # nombre → (función, ancho, alto, centro, altura visible)
def dib(w=520, h=520, alto=4.4, c=(0, 0, 0), caras=('',), **kw):
    def f(g):
        for k in caras: D[g.__name__ + k] = (g, k, w, h, alto, c, kw)
        return g
    return f

# ── piezas de cara: adultos, con párpado, nariz y cejas ──
def ojos(y, z, sep, r, k, iris='#3A2A20', parp=PIEL1, caido=.35):
    for s in (-1, 1):
        x = s * sep; g = 1.18 if k == '-w' else 1
        bola(x, y, z, r * g, W, (1, .55, 1.02), brillo=.2); bola(x * .96, y - r * .42 * g, z, r * .56, iris, (1, .4, 1), brillo=.15); bola(x * .96, y - r * .58 * g, z, r * .3, N, (1, .4, 1), brillo=.1)
        bola(x * .96 - r * .2, y - r * .7 * g, z + r * .25, r * .13, W, luz=1)
        if k == '-p': bola(x, y - r * .1, z, r * 1.16, parp, (1.02, .66, 1.0)); tubo([(x - r * .8, y - r * .75, z - r * .3), (x, y - r * .9, z - r * .48), (x + r * .8, y - r * .75, z - r * .3)], r * .1, '#3A2018'); continue
        if k != '-w': bola(x, y - r * .02, z + r * (1.0 - caido * .9), r * 1.13, parp, (1.02, .62, .62))
def cejas(y, z, sep, l, c, k, g=.05, inc=0):
    dz = .12 if k == '-w' else 0
    for s in (-1, 1): tubo([(s * (sep - l), y, z + dz - inc), (s * sep, y - .04, z + dz + .07), (s * (sep + l), y + .05, z + dz - .02 + inc)], g, c)
def boca(y, z, a, k, c='#8E2F2B', labio=None):
    if k in ('-b', '-w'): bola(0, y + .03, z - .02, a * (.8 if k == '-b' else .62), '#5A1A1C', (1, .35, .72 if k == '-b' else 1.15)); bola(0, y - .02, z - a * .3, a * .42, '#E8706B', (1, .4, .5)); (caja(0, y - .07, z + a * .34, a * .9, .06, a * .22, W, .03) if k == '-b' else None)
    else: tubo([(-a * .8, y + .03, z + .02), (0, y - .02, z - a * .18), (a * .8, y + .03, z + a * .14)], labio and .07 or .045, labio or c)
def cuerpo(c, ancho=1.05, z=-1.75, cuello=PIEL1):
    cil(0, .05, -.55, .27, .7, cuello, .02); bola(0, .1, z, 1.0, c, (ancho * 1.12, .68, 1.12)); 
    for s in (-1, 1): bola(s * ancho * .98, .08, z + .52, .42, c); 
def brazo(s, pts, r, c, piel, mano=.21):
    tubo(pts, r, c); x, y, z = pts[-1]; bola(x, y, z, mano, piel, (1, .8, 1.1))

def sombrero(z, e, H='#B98A54', dy=0, cinta='#5B3420'):
    """Ala doblada hacia arriba en los lados y copa hundida."""
    import bmesh
    me = bpy.data.meshes.new('ala'); o = bpy.data.objects.new('ala', me); bpy.context.collection.objects.link(o); bm = bmesh.new(); A = []
    for i in range(9):
        ro = .55 + i / 8 * 1.15; A.append([bm.verts.new((ro * math.cos(a) * 1.02 * e, dy + ro * math.sin(a) * .82 * e, z + e * (.62 * max(0, abs(ro * math.cos(a)) - .75) ** 1.7 - .13 * max(0, abs(ro * math.sin(a)) - .8)))) for a in (j * math.pi / 32 for j in range(64))])
    for i in range(8):
        for j in range(64): bm.faces.new((A[i][j], A[i + 1][j], A[i + 1][(j + 1) % 64], A[i][(j + 1) % 64]))
    bm.to_mesh(me); bm.free(); me.materials.append(mat(H)); [setattr(f, 'use_smooth', True) for f in me.polygons]
    s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .12 * e; b = o.modifiers.new('b', 'BEVEL'); b.width = .05 * e; b.segments = 4
    cil(0, dy, z + .5 * e, .92 * e, 1.05 * e, H, .22 * e, r2=.74 * e)
    for s in (-1, 1): bola(s * .36 * e, dy - .05 * e, z + 1.0 * e, .42 * e, H, (.85, 1.5, .5), (0, s * 14, 0))
    aro(0, dy, z + .1 * e, .92 * e, .09 * e, cinta); bola(0, dy - .98 * e, z + .1 * e, .1 * e, MOST, (1, .5, 1), brillo=.15)

# ── DOT, la mesera ──
@dib(560, 640, 5.1, (0, 0, -.1), ('', '-b', '-w', '-p'))
def dot(k):
    H, P = '#C2432B', PIEL1
    cuerpo(MENTA, .95); bola(0, -.02, .35, .82, P, (.95, .92, 1.08)); bola(0, -.8, .22, .13, P, (.9, 1.2, .9))
    bola(0, .22, .72, .93, H, (1.02, .85, .95)); bola(0, .15, 1.35, .74, H, (1, .92, .95)); bola(0, .15, 1.82, .5, H, (1, .92, .8))
    for z, r in ((1.02, .84), (1.45, .73), (1.8, .53)): aro(0, .15, z, r, .09, '#A8351F', (0, 8, 0))
    tubo([(-.72, -.32, .82), (-.2, -.72, 1.02), (.45, -.62, .98), (.78, -.25, .75)], .17, H)
    ojos(-.68, .42, .3, .17, k, '#2F6F5B', '#D98F7A', .5); cejas(-.8, .75, .3, .17, '#8E2B18', k, .035, .02)
    for s in (-1, 1):
        aro(s * .31, -.86, .42, .24, .035, '#1F7D74', (90, 0, 0)); tubo([(s * .5, -.86, .52), (s * .66, -.84, .66)], .045, '#1F7D74'); bola(s * .52, -.62, .13, .13, '#EE8E7C', (1, .4, .7)); bola(s * .8, -.12, .1, .09, MOST, brillo=.15)
    tubo([(-.08, -.88, .45), (.08, -.88, .45)], .03, '#1F7D74'); boca(-.78, -.08, .2, k, labio='#C92B2B'); bola(.26, -.72, -.02, .03, '#5B3420')
    for s in (-1, 1): caja(s * .24, -.5, -.82, .46, .1, .2, W, .05, (20, s * 24, 0))
    caja(0, -.62, -1.95, 1.05, .12, 1.3, W, .1); bola(0, -.62, -.95, .06, W); caja(.5, -.68, -1.2, .82, .06, .38, CREMA, .05, (0, 0, 8)); texto('DOT', .5, -.73, -1.2, .3, ROJO, .004, (90, 0, 8))
    cil(.72, -.1, 1.35, .05, .95, MOST, .01, (0, 60, 0)); cil(1.14, -.1, 1.59, .05, .12, PIEL1, .01, (0, 60, 0), .01)
    brazo(-1, [(-1.0, 0, -1.25), (-1.3, -.3, -1.9), (-.75, -.85, -1.95)], .2, MENTA, P)
    brazo(1, [(1.0, 0, -1.25), (1.45, -.2, -1.7), (1.35, -.6, -1.05)] if k != '-w' else [(1.0, 0, -1.25), (1.5, -.2, -1.0), (1.2, -.5, -.35)], .2, MENTA, P)
    if k != '-w': caja(1.35, -.8, -.85, .42, .07, .6, '#DDEBD0', .03, (-8, 8, 0)); caja(1.35, -.85, -.6, .42, .05, .1, ROJO, .02, (-8, 8, 0))

# ── WALT, el vaquero que teme a los caballos ──
@dib(600, 640, 5.1, (0, 0, -.1), ('', '-b', '-w', '-p'))
def walt(k):
    P, H, B = PIEL2, '#B98A54', '#8B7A6B'
    cuerpo('#3D6C8E', 1.12, cuello=P); bola(0, 0, .3, .84, P, (.98, .92, 1.1)); bola(0, -.84, .24, .2, '#CF8560', (.95, 1.1, 1.05)); bola(0, -.12, -.35, .55, P, (1.1, .95, .6))
    dz = .22 if k == '-w' else 0
    sombrero(.98 + dz, .98, H, .02)
    ojos(-.7, .45, .31, .15, k, '#5A7D94', '#CF8560', .75); cejas(-.8, .72, .32, .2, B, k, .075, -.03)
    if k in ('-b', '-w'): boca(-.76, -.24, .2, k)
    for s in (-1, 1): tubo([(0, -.92, .02), (s * .3, -.95, -.02), (s * .58, -.8, -.22), (s * .78, -.66, -.08)], .125, B); bola(s * .56, -.6, .12, .15, '#DE7E5C', (1, .4, .7)); bola(s * .83, 0, .28, .17, P, (.5, .8, 1.2)); tubo([(s * .8, -.05, .75), (s * .82, -.1, .4)], .09, B)
    bola(0, -.18, -.78, .56, ROJO, (1.15, .95, .42)); caja(.0, -.72, -1.05, .5, .08, .5, ROJO, .06, (0, 45, 0))
    for x, z in ((-.1, -.95), (.12, -1.05), (0, -1.22)): bola(x, -.78, z, .035, W)
    for s in (-1, 1): caja(s * .55, -.6, -1.7, .46, .08, .42, '#35607F', .05); bola(s * .55, -.66, -1.62, .045, CREMA)
    for z in (-1.55, -1.95, -2.35): bola(0, -.7, z, .05, CREMA)
    if k == '-w':
        for s in (-1, 1): brazo(s, [(s * 1.15, 0, -1.25), (s * 1.6, -.3, -1.1), (s * 1.25, -.7, -.45)], .23, '#3D6C8E', P, .25)
    else:
        for s in (-1, 1): brazo(s, [(s * 1.15, 0, -1.25), (s * 1.5, -.35, -2.0), (s * .5, -.95, -2.15)], .23, '#3D6C8E', P, .25)

# ── JUNE, la de las gafas de sol ──
@dib(560, 640, 5.1, (0, 0, -.1), ('', '-b', '-w', '-p'))
def june(k):
    P, H, T = PIEL3, '#15191C', '#CDB48A'
    cuerpo(T, .98, cuello=P); bola(0, .16, .55, .98, H, (1.02, .92, 1.0)); 
    for s in (-1, 1): bola(s * .74, .02, .0, .42, H, (.62, .95, 1.35)); 
    bola(0, -.05, .34, .8, P, (.93, .92, 1.08)); bola(0, -.8, .2, .13, P, (.95, 1.15, .95)); tubo([(-.72, -.4, .85), (-.3, -.75, .93), (.3, -.75, .93), (.72, -.4, .85)], .16, H); tubo([(-.6, -.45, 1.05), (0, -.65, 1.15), (.6, -.45, 1.05)], .2, H)
    y = -.12 if k == '-w' else 0
    if k == '-w': ojos(-.7, .45, .3, .15, k, '#6B4226', P)
    for s in (-1, 1): bola(s * .33, -.8, .44 + y * 1.6, .31, '#101416', (1, .32, .95), brillo=.08); bola(s * .33 - .1, -.92, .54 + y * 1.6, .055, W, (1.6, .3, 1), luz=.8)
    tubo([(-.1, -.88, .5 + y * 1.6), (.1, -.88, .5 + y * 1.6)], .04, '#101416'); boca(-.76, -.12, .19, k, labio='#B3202E')
    for s in (-1, 1): bola(s * .74, -.35, -.18, .07, MOST, brillo=.1); caja(s * .42, -.3, -.8, .62, .16, .75, T, .07, (14, s * 34, s * -12)); tubo([(s * .1, -.68, -1.1), (s * .4, -.72, -1.7)], .04, '#A98F62')
    caja(0, -.6, -2.25, 1.9, .2, .22, '#8A6E44', .05); caja(0, -.74, -2.25, .36, .08, .34, MOST, .04, brillo=.15)
    for s in (-1, 1): bola(s * .3, -.78, -1.85, .06, '#5B3420')
    brazo(-1, [(-1.0, 0, -1.25), (-1.35, -.3, -1.95), (-.6, -.85, -2.1)], .2, T, P); brazo(1, [(1.0, 0, -1.25), (1.4, -.35, -1.7), (1.0, -.95, -1.15)], .2, T, P)
    cil(1.02, -1.08, -.95, .25, .4, W, .04, r2=.29); cil(1.02, -1.08, -.76, .23, .03, '#5A3218', .01)

# ── EARL, el cocinero: solo se le ven las manos y los ojos por la ventanilla ──
@dib(640, 560, 4.6, (0, 0, 0), ('', '-b', '-p'))
def earl(k):
    P, B = PIEL1, '#C8642B'
    caja(0, .9, .1, 4.2, .2, 2.9, '#6E3A22', .02); caja(1.35, .75, .55, .9, .1, .1, '#2B1C14', .02); [cil(1.05 + i * .3, .7, .25, .09 + i * .03, .5, '#C9D2D0', .03, brillo=.15) for i in range(3)]
    for x, z, a, b in ((0, 1.7, 4.8, .35), (0, -1.45, 4.8, .3), (-2.25, .1, .35, 3.2), (2.25, .1, .35, 3.2)): caja(x, 0, z, a, .5, b, '#C9D2D0', .06, brillo=.2)
    caja(0, -.45, -1.3, 4.6, .9, .12, '#C9D2D0', .04, brillo=.2); bola(0, .55, -.62, .78, W, (1.7, .5, .85)); bola(0, .4, .22, .72, P, (1, .8, 1.05)); cil(0, .3, .98, .66, .45, W, .08)
    for x in (-.4, 0, .4): bola(x, .3, 1.28, .38, W)
    bola(0, .2, -.32, .62, B, (1.15, .8, .85)); [bola(x, .05, z, .22, B) for x, z in ((-.55, -.2), (.55, -.2), (-.35, -.62), (.35, -.62), (0, -.75))]
    ojos(-.2, .42, .28, .15, k if k == '-p' else '', '#5A7D94', '#D98F7A', .7); cejas(-.28, .7, .29, .2, B, k, .07, .05); bola(0, -.3, .18, .16, '#E0997A'); [tubo([(0, -.34, 0), (s * .25, -.35, -.02), (s * .5, -.2, .06)], .1, B) for s in (-1, 1)]
    if k in ('-b', '-w'): boca(-.3, -.2, .2, k)
    for s in (-1, 1): tubo([(s * 1.0, .4, -.6), (s * 1.35, 0, -.9), (s * 1.2, -.55, -1.12)], .2, W); bola(s * 1.17, -.62, -1.12, .24, P, (1.1, 1, .8))
    tubo([(1.2, -.75, -1.05), (1.45, -.75, .1)], .05, N); caja(1.52, -.75, .45, .5, .05, .65, '#C9D2D0', .03, (0, 12, 0), brillo=.15)
    for i in range(3): caja(-1.75 + i * .42, -.1, 1.38 + (.02 if i % 2 else 0), .34, .04, .5, ('#DDEBD0', CREMA)[i % 2], .01, (0, (i * 7) % 5 - 2, 0))

SUD = '#F2B633'; kit.TX[SUD] = 'tela'
# ── TÚ: sudadera mostaza. «cap» le pone la capucha a cualquier cosa en la que te conviertas ──
@dib(520, 600, 4.7, (0, 0, -.1), ('', '-b', '-w', '-p'))
def yo(k):
    cuerpo(SUD, .98); bola(0, .3, .42, 1.0, SUD, (1, .95, 1.1)); bola(0, .28, 1.0, .72, SUD, (1, 1, .85)); bola(0, -.42, .36, .72, '#5A3A12', (.98, .5, 1.04)); aro(0, -.5, .36, .8, .13, SUD, (90, 0, 0)); bola(0, -.3, .33, .72, PIEL2, (.93, .82, 1.0))
    tubo([(-.48, -.72, .72), (-.2, -.95, .82), (.15, -.95, .78), (.45, -.75, .8)], .16, '#2A1B14'); ojos(-.78, .38, .26, .15, k, '#3A2418', PIEL2, .25); cejas(-.9, .64, .26, .13, '#2A1B14', k, .035); bola(0, -.92, .2, .1, PIEL2); boca(-.83, -.02, .16, k)
    for s in (-1, 1): tubo([(s * .3, -.6, -.6), (s * .32, -.72, -1.3)], .035, W); tubo([(s * 1.0, 0, -1.25), (s * 1.3, -.3, -1.95), (s * .4, -.85, -2.05)], .21, SUD)
    caja(0, -.62, -2.2, 1.2, .3, .6, '#DB9E1E', .12)
def cara(x, y, z, e=1):
    for s in (-1, 1): bola(x + s * .26 * e, y, z, .16 * e, W, (1, .5, 1.05), brillo=.2); bola(x + s * .25 * e, y - .08 * e, z, .085 * e, N, (1, .4, 1), brillo=.1); tubo([(x + s * .16 * e, y - .04, z + .29 * e), (x + s * .38 * e, y - .02, z + .22 * e)], .03 * e, '#2A1B14')
    tubo([(x - .12 * e, y - .04, z - .27 * e), (x, y - .06, z - .33 * e), (x + .13 * e, y - .04, z - .25 * e)], .035 * e, '#5A1A1C')

# ── cosas: la carta y, con «yo_», tú convertido en eso ──
def coffee(y=0):
    cil(0, 0, -.2, .95, 1.6, W, .16, r2=1.08); cil(0, 0, .61, .98, .05, '#5A3218', .01, brillo=.12); aro(0, 0, .6, 1.04, .07, W); aro(1.18, 0, -.2, .5, .14, W, (90, 0, 0)); cil(0, 0, -1.12, 1.55, .14, W, .06); aro(0, 0, .28, 1.05, .045, ROJO); aro(0, 0, .16, 1.03, .03, ROJO)
    for i, x in enumerate((-.35, .1, .5)): tubo([(x, 0, .95), (x + .14, 0, 1.2), (x - .06, 0, 1.45), (x + .08, 0, 1.75)], .055, '#FFFFFF', luz=.4)
    if y: cara(0, -1.03, -.38, 1.2)
def key(y=0):
    o = '#E0A92E'; aro(0, 0, .85, .62, .2, o, (90, 0, 0), brillo=.15); cil(0, 0, -.55, .16, 1.9, o, .03, brillo=.15); caja(.32, 0, -1.3, .55, .2, .22, o, .05, brillo=.15); caja(.26, 0, -.9, .42, .2, .2, o, .05, brillo=.15); aro(0, 0, .22, .2, .08, o, brillo=.15)
    if y: bola(0, 0, .85, .55, o, (1, .35, 1)); cara(0, -.2, .9, 1.05)
    else: tubo([(-.4, -.1, 1.3), (-.9, -.2, 1.0), (-1.1, -.2, .4)], .04, N); caja(-1.15, -.22, -.1, .75, .12, 1.0, ROJO, .1, (0, 10, 0)); texto('9', -1.15, -.3, -.1, .6, W, .01, (90, 0, 0))
def sun(y=0):
    bola(0, 0, 0, 1.0, '#FFC32E', (1, .8, 1), luz=.25)
    for i in range(12): a = i * math.pi / 6; r = 1.5; cil(r * math.sin(a), .1, r * math.cos(a), .2, .55 if i % 2 else .42, '#FF9A2E', .02, (0, math.degrees(a), 0), .03, luz=.2)
    if y: cara(0, -.8, .05, 1.4)
def hat(y=0, e=1, z=0):
    sombrero(z - .45 * e, e * 1.05)
    if y: cara(0, -.98, .12, 1.15)
def pancakes(y=0):
    cil(0, 0, -1.1, 1.7, .14, W, .06)
    for i in range(4): cil((-.06, .08, -.04, .05)[i], 0, -.85 + i * .36, 1.25, .34, ('#D99A4A', '#E3A857')[i % 2], .15); cil((-.06, .08, -.04, .05)[i], 0, -.69 + i * .36, 1.16, .06, '#B9712C', .03)
    cil(0, 0, .44, .95, .08, '#7A3B12', .04, brillo=.08)
    for x, z in ((-.6, -.1), (.2, -.35), (.75, .02)): tubo([(x, -1.0, .43), (x, -1.29, .2), (x, -1.31, z - .15)], .1, '#7A3B12', brillo=.08)
    caja(0, -.1, .58, .6, .55, .22, '#FFDF6B', .06, (0, 0, 18))
    if y: cara(-.05, -1.32, -.22, 1.1)
def water(y=0):
    cil(0, 0, 0, .8, 2.2, '#BFE6F2', .08, r2=.98, vidrio=True); cil(0, 0, -.18, .76, 1.7, '#6CC3E0', .06, r2=.9, brillo=.1); 
    for x, z, r in ((-.3, .72, 20), (.32, .66, -15), (.02, .84, 40)): caja(x, -.15, z, .48, .48, .48, '#E8F8FC', .08, (r, r, 10), brillo=.08)
    cil(.55, .1, .75, .08, 2.3, ROJO, .01, (0, 14, 0))
    if y: cara(0, -.92, -.2, 1.2)
def icecream(y=0):
    cil(0, 0, -.95, .06, 1.9, '#D99A4A', .01, r2=.82); bola(0, 0, .35, .88, '#F6B8C4'); bola(-.05, 0, 1.12, .68, CREMA); bola(.1, -.1, 1.82, .2, ROJO); tubo([(.1, -.1, 1.95), (.3, -.1, 2.25)], .03, '#4F7A3A')
    for i in range(9): a = i * .7; tubo([(.82 * math.sin(a), -.82 * math.cos(a), .15), (.88 * math.sin(a), -.88 * math.cos(a), -.2 - (i % 3) * .1)], .14, '#F6B8C4')
    if y: cara(0, -.87, .45, 1.1)
def apple(y=0):
    for s in (-1, 1): bola(s * .35, 0, 0, 1.0, ROJO, (.9, .95, 1), brillo=.15)
    tubo([(0, 0, .8), (.05, 0, 1.15), (.2, 0, 1.45)], .08, '#5B3420'); bola(.55, 0, 1.3, .35, '#6E9E3F', (1.2, .4, .5), (0, -25, 0))
    if y: cara(0, -.95, .1, 1.2)
COSAS = dict(coffee=coffee, key=key, sun=sun, hat=hat, pancakes=pancakes, water=water, icecream=icecream, apple=apple)
CAP = dict(coffee=(0, .55, .1, 1.5), key=(0, .25, .85, .98), sun=(0, .5, .1, 1.3), hat=None, pancakes=(0, .7, .0, 1.6), water=(0, .5, .1, 1.35), icecream=(0, .4, .7, 1.2), apple=(0, .5, .1, 1.4))
ALTO = dict(hat=(3.7, .3), pancakes=(3.7, -.2), water=(3.4, .15), apple=(3.0, .15), icecream=(4.3, .35))
def _cosa(n):
    def g(k): COSAS[n]()
    def y(k):
        COSAS[n](1); c = CAP[n]
        if c: x, yy, z, r = c; bola(x, yy + .35, z, r, SUD, (1, .55, 1.05)); aro(x, yy, z, r * .97, .16, '#DB9E1E', (90, 0, 0))
        for s in (-1, 1): tubo([(s * 1.15, .1, -.5), (s * 1.6, -.2, -.6), (s * 1.75, -.35, -.1)], .13, SUD); bola(s * 1.75, -.38, .02, .19, PIEL2)
    al, cz = ALTO.get(n, (4.1, .15)); D[n] = (g, '', 380, 380, al, (0, 0, cz), {}); D['yo_' + n] = (y, '', 520, 520, 4.7, (0, 0, .1), {})
for _n in COSAS: _cosa(_n)

# ── lo que pediste sin querer: el caballo, la luna o el sándwich ──
@dib(640, 640, 5.0, (0, 0, .15), ('', '-b', '-p'))
def horse(k):
    C, O, M = '#9A6238', '#6E4224', '#2B1C14'
    bola(0, .45, -1.9, 1.35, C, (1.1, .8, 1.05)); tubo([(0, .6, -1.4), (0, .35, -.4), (0, .15, .6)], .62, C); bola(0, .1, .95, .72, C, (.95, 1, 1.05)); bola(0, -.35, .35, .6, C, (.85, .9, 1.25)); bola(0, -.6, -.2, .56, '#D8B08A', (1.02, .85, .8))
    caja(0, -.62, 1.0, .22, .3, .8, CREMA, .1, (-14, 0, 0))
    for s in (-1, 1): bola(s * .2, -1.05, -.08, .08, O, (1, .5, .8)); cil(s * .42, .15, 1.75, .19, .6, C, .02, (0, s * 14, 0), .04); bola(s * .56, -.32, .95, .2, W, (.8, .6, 1.05), brillo=.15); bola(s * .56, -.44, .95, .13, N, (.8, .5, 1), brillo=.1); bola(s * .56, -.33, 1.07, .215, O, (.82, .66, .6))
    if k == '-p': [bola(s * .56, -.36, .95, .225, O, (.85, .7, 1.05)) for s in (-1, 1)]
    for i in range(5): bola((-.1, .12, -.06, .08, 0)[i], .2 - i * .02 + (.35 if i > 1 else -.2), 1.85 - i * .33, .3, M, (.9, 1, 1.1))
    bola(.05, -.4, 1.5, .26, M, (1, .8, 1.3), (20, 12, 0))
    if k in ('-b', '-w'): bola(0, -.98, -.45, .24, '#4A1518', (1, .4, .7)); caja(0, -1.05, -.36, .3, .07, .12, W, .03)
    else: tubo([(-.3, -1.0, -.4), (0, -1.08, -.46), (.3, -1.0, -.38)], .04, O)
    bola(0, -.55, -1.55, .85, W, (1.05, .42, 1.0)); aro(0, -.15, -.85, .62, .08, W, (8, 0, 0)); texto('9', 0, -.95, -1.55, .8, ROJO, .02, (90, 0, 0))
    for s in (-1, 1): tubo([(s * 1.1, .2, -1.5), (s * 1.5, -.4, -1.9), (s * 1.2, -.9, -2.0)], .27, C); cil(s * 1.15, -1.05, -2.0, .29, .3, M, .08, (75, 0, 0))
@dib(640, 640, 5.0, (0, 0, .15), ('', '-b', '-p'))
def moon(k):
    C, O = '#EDE6CF', '#CFC5A6'
    bola(0, 0, .1, 1.62, C, (1, .9, 1), luz=.12)
    for x, z, r in ((-.95, .9, .3), (.95, 1.0, .2), (1.1, -.35, .34), (-1.15, -.3, .2), (-.35, 1.35, .17), (.5, -1.1, .22), (-.6, -1.05, .3)):
        y = -math.sqrt(max(.01, 1.62 ** 2 - x * x - (z - .1) ** 2)) * .9; bola(x, y + .02, z, r, O, (1, .35, 1)); 
    ojos(-1.36, .35, .42, .24, k, '#4B5D73', '#DDD3B4', .75); bola(0, -1.55, .05, .2, C, (.9, 1, 1)); 
    for s in (-1, 1): tubo([(s * .22, -1.5, .0), (s * .45, -1.5, -.12)], .001, O); bola(s * .75, -1.25, -.1, .2, '#E6BFA0', (1, .4, .6)); tubo([(s * 1.5, 0, -.5), (s * 1.95, -.4, -1.0), (s * 1.5, -.95, -1.25)], .15, C); bola(s * 1.45, -1.02, -1.25, .24, W)
    if k in ('-b', '-w'): boca(-1.42, -.45, .28, k)
    else: tubo([(-.3, -1.45, -.52), (0, -1.5, -.44), (.3, -1.45, -.54)], .055, '#7A5B4A')
    cil(.2, .1, 1.9, .65, .5, '#3B5C8C', .1, (0, 12, 0), .32); tubo([(.28, .1, 2.1), (.9, 0, 2.35), (1.25, -.2, 1.8)], .22, '#3B5C8C'); bola(1.28, -.22, 1.65, .24, W); aro(.15, .08, 1.66, .68, .15, W, (0, 12, 0))
@dib(640, 640, 5.0, (0, 0, .15), ('', '-b', '-p'))
def sandwich(k):
    P, C = '#F0CD93', '#C07F3C'
    caja(0, .5, .15, 2.7, .34, 2.7, C, .16); caja(0, .5, .15, 2.45, .4, 2.45, P, .16); caja(.05, .22, .1, 2.8, .16, 2.75, '#7FB04A', .07, (0, 4, 0))
    for i in range(6): bola(-1.3 + i * .52, .2, 1.45 + (i % 2) * .08, .2, '#7FB04A', (1.3, .8, .7))
    caja(0, .05, .1, 2.6, .14, 2.6, '#FFC940', .05, (0, -5, 0)); caja(0, -.1, .15, 2.55, .15, 2.5, '#E98C86', .07, (0, 3, 0)); caja(0, -.38, .15, 2.7, .36, 2.7, C, .16); caja(0, -.44, .15, 2.42, .36, 2.42, P, .16)
    ojos(-.68, .55, .42, .24, k, '#4F7A3A', '#E2B877', .45); cejas(-.75, 1.0, .42, .22, '#8A5424', k, .06, .04); bola(0, -.75, .3, .14, '#E2B877')
    if k in ('-b', '-w'): boca(-.72, -.2, .3, k)
    else: tubo([(-.35, -.68, -.12), (0, -.72, -.24), (.4, -.68, -.06)], .055, '#8E2F2B')
    for s in (-1, 1): tubo([(s * 1.3, 0, -.3), (s * 1.8, -.3, -.7), (s * 1.55, -.7, -.15)], .12, C); bola(s * 1.52, -.75, -.05, .23, W); tubo([(s * .55, 0, -1.2), (s * .55, -.2, -1.9)], .13, C); bola(s * .6, -.4, -2.0, .27, ROJO, (1, 1.4, .65))
    caja(0, -.72, -.78, .3, .1, .22, ROJO, .05); 
    for s in (-1, 1): caja(s * .3, -.72, -.78, .4, .1, .34, ROJO, .08, (0, s * 14, 0))
    tubo([(.7, 0, 1.4), (.7, 0, 2.05)], .035, '#D99A4A'); bola(.7, 0, 2.15, .2, '#6E8F3A')

# ── objetos perdidos: colección ──
@dib(420, 460, 4.8, (0, 0, .1), ('', '-b', '-p'))
def cactus(k):
    cil(0, 0, -1.55, .72, .8, '#C2653C', .1, r2=.9); bola(0, 0, -.1, .85, '#5E9B55', (1, .95, 1.55)); sombrero(1.15, .72)
    for s in (-1, 1): tubo([(s * .7, 0, -.4), (s * 1.3, 0, -.3), (s * 1.4, -.05, .5 - s * .2)], .24, '#5E9B55')
    for i in range(18): a = i * 2.4; z = -1.0 + (i % 6) * .36; r = .86 * math.sqrt(max(0, 1 - ((z + .1) / 1.32) ** 2)); (None if math.cos(a) > .55 and -.35 < z < .75 else cil(r * math.sin(a), -r * math.cos(a), z, .02, .16, W, .004, (90, 0, math.degrees(a))))
    ojos(-.76, .35, .27, .17, k, '#3A2418', '#5E9B55', .5); boca(-.84, -.12, .2, k); 
@dib(420, 460, 4.8, (0, 0, .1), ('', '-b', '-p'))
def pigeon(k):
    G = '#8D9AA8'; bola(0, .15, -.7, 1.05, G, (1, 1, 1.05)); bola(0, -.05, .1, .62, '#4F8C80', (1, .95, .8)); bola(0, -.05, .85, .62, G)
    for s in (-1, 1): bola(s * .95, .2, -.75, .6, '#6E7B8A', (.4, 1, 1.1), (0, s * -14, 0)); tubo([(s * .35, 0, -1.6), (s * .35, -.05, -2.0)], .06, '#E07A5A'); bola(s * .35, -.2, -2.05, .2, '#E07A5A', (1, 1.3, .3)); bola(s * .27, -.58, .98, .24, N, (1, .35, .8), brillo=.08); bola(s * .27 - .08, -.67, 1.05, .04, W, luz=.8)
    tubo([(-.08, -.64, 1.02), (.08, -.64, 1.02)], .03, N); cil(0, -.75, .7, .13, .4, MOST, .01, (100 if k else 90, 0, 0), .02); (cil(0, -.7, .58, .1, .3, MOST, .01, (125, 0, 0), .02) if k else None)
    aro(0, -.03, .28, .6, .06, MOST, (10, 0, 0), brillo=.1); cil(0, -.68, .02, .17, .06, MOST, .02, (90, 0, 0), brillo=.1); texto('NY', 0, -.73, .02, .17, N, .005)
@dib(420, 460, 4.8, (0, 0, .1), ('', '-b', '-p'))
def breakfast(k):
    for i in range(3): cil(0, 0, -.3 + i * .42, 1.35, .4, ('#D99A4A', '#E3A857')[i % 2], .18); cil(0, 0, -.11 + i * .42, 1.25, .06, '#B9712C', .03)
    cil(0, 0, .8, 1.05, .1, '#7A3B12', .05, brillo=.08); caja(0, -.1, 1.0, .65, .6, .26, '#FFDF6B', .07, (0, 0, 20))
    for x in (-.75, .85): tubo([(x, -1.0, .8), (x, -1.18, .5), (x, -1.2, .1)], .11, '#7A3B12', brillo=.08)
    ojos(-1.3, .3, .3, .2, k, '#3A2418', '#E3A857', .35); boca(-1.32, -.12, .2, k)
    for s in (-1, 1): tubo([(s * .5, 0, -.5), (s * .6, -.1, -1.2), (s * .5, -.1, -1.8)], .11, W); bola(s * .55, -.3, -1.92, .28, AZUL, (1, 1.45, .6)); tubo([(s * 1.3, 0, .1), (s * 1.75, -.2, -.1), (s * 1.65, -.4, .6)], .1, '#D99A4A'); bola(s * 1.65, -.42, .72, .2, W)
@dib(420, 460, 4.8, (0, 0, .1))
def banana(k):
    tubo([(-.9, 0, 1.6), (-.2, 0, .9), (.1, 0, 0), (-.2, 0, -.9), (-.9, 0, -1.6)], .48, '#F7CF3D'); cil(-1.1, 0, 1.9, .16, .5, '#6E4B2A', .03, (0, -40, 0)); bola(-1.2, 0, -1.8, .2, '#6E4B2A')
    for i in range(9): caja(.36 + (-.04 if i // 3 != 1 else .0), -.3 + (i % 3) * .28 - .1, .32 - (i // 3) * .3, .12, .18, .2, W, .04) if 0 else bola((i % 3 - 1) * .22 + .02, -.48, .35 - (i // 3) * .3, .085, N, (1, .5, 1))
    tubo([(-.95, 0, -1.7), (-.4, -.2, -2.0), (.2, -.2, -1.75), (.7, -.2, -2.0), (1.2, -.2, -1.7), (1.5, -.2, -1.1)], .07, ROJO)
@dib(420, 460, 4.8, (0, 0, .1))
def mug(k):
    cil(0, 0, -.3, 1.0, 1.9, '#2F8F86', .16, r2=1.1); cil(0, 0, .64, 1.0, .06, '#5A3218', .01, brillo=.1); aro(1.22, 0, -.3, .5, .15, '#2F8F86', (90, 0, 0)); ojos(-1.05, .15, .33, .2, k, '#3A2418', '#23756D', .6)
    for s in (-1, 1): tubo([(0, -1.15, -.3), (s * .4, -1.15, -.38), (s * .75, -.95, -.2), (s * .85, -.85, .02)], .13, '#2A1B14')
    for s in (-1, 1): tubo([(s * .45, 0, -1.2), (s * .45, -.1, -1.75)], .1, N); bola(s * .5, -.25, -1.85, .24, N, (1, 1.4, .6))
    cil(0, 0, .95, .62, .1, N, .03); cil(0, 0, 1.4, .42, .8, N, .05); aro(0, 0, 1.08, .43, .06, ROJO)
@dib(460, 460, 4.8, (0, 0, .1))
def fish(k):
    C = '#EF8354'; bola(0, 0, 0, 1.15, C, (1.35, .75, 1)); 
    for s in (1, -1): cil(1.85, 0, s * .35, .5, .75, '#D9622F', .05, (0, 90 - s * 35, 0), .1)
    cil(-.1, 0, 1.2, .5, .6, '#D9622F', .05, (0, 20, 0), .12); ojos(-.68, .3, .0, .001, k); 
    for x in (-.85, -.2): bola(x, -.72, .3, .25, W, (1, .5, 1.05), brillo=.15); bola(x - .02, -.86, .3, .13, N, (1, .4, 1)); 
    bola(-1.35, -.35, -.25, .2, '#B84A20', (.7, 1, .8)); caja(-.45, -.8, -.6, .24, .1, .2, AZUL, .04); caja(-.45, -.82, -1.1, .34, .1, .85, AZUL, .08); 
    for z in (-.9, -1.2): caja(-.45, -.89, z, .34, .03, .08, MOST, .01, (0, 25, 0))
    caja(1.0, -.75, -1.15, .95, .3, .7, '#6E4224', .1); aro(1.0, -.75, -.75, .2, .05, '#4A2A14', (90, 0, 0)); caja(1.0, -.92, -1.05, .16, .04, .14, MOST, .02, brillo=.15); tubo([(.5, -.5, -.3), (.85, -.7, -.5), (1.0, -.75, -.62)], .12, C)
@dib(420, 460, 4.8, (0, 0, .1))
def egg(k):
    bola(0, 0, 0, 1.25, '#AEB9BF', (1, .95, 1.25), brillo=.1); import random; random.seed(3)
    for i in range(110):
        u, v = random.uniform(-1.5, 1.5), random.uniform(-1.3, 1.3); x, y, z = 1.25 * math.cos(v) * math.sin(u), -1.19 * math.cos(v) * math.cos(u), 1.56 * math.sin(v)
        if abs(x) < .72 and -.55 < z < .65: continue
        caja(x, y, z, .2, .05, .2, random.choice(('#E9F1F2', '#7FD0D8', '#F2A7B5', '#F5CF6B', '#C8D2D6')), .02, (-math.degrees(v), 0, math.degrees(u)), brillo=.05)
    ojos(-1.14, .25, .28, .18, k, '#3A2418', '#AEB9BF', .5); boca(-1.18, -.2, .22, '-b'); tubo([(0, 0, 1.5), (0, 0, 2.3)], .03, '#7C878C')
    for s in (-1, 1): tubo([(s * 1.1, 0, .1), (s * 1.55, -.2, .4 * s), (s * 1.6, -.3, 1.0 * s + .1)], .1, N); bola(s * 1.6, -.3, 1.08 * s + .1, .18, W); tubo([(s * .45, 0, -1.4), (s * .55, -.1, -1.95)], .1, N); bola(s * .6, -.3, -2.02, .24, W, (1, 1.4, .6))
@dib(420, 460, 4.8, (0, 0, .1))
def lamp(k):
    cil(0, 0, -1.7, .85, .2, '#6E4B2A', .06); tubo([(0, 0, -1.6), (.3, 0, -.8), (-.1, 0, 0), (0, 0, .5)], .13, '#C29A4B'); cil(0, 0, 1.1, 1.25, 1.3, '#F4DFA8', .05, r2=.75, luz=.5); aro(0, 0, .47, 1.25, .06, ROJO); aro(0, 0, 1.75, .76, .05, ROJO)
    ojos(-1.08, 1.05, .28, .17, k, '#3A2418', '#E6CB8A', .6); tubo([(-.18, -1.18, .7), (0, -1.2, .64), (.2, -1.18, .74)], .04, '#8E2F2B')
    for i in range(6): bola(-1.1 + i * .44, -1.0 + abs(i - 2.5) * .3, .3, .09, MOST)
    cil(.55, -.1, -1.0, .25, .5, ROJO, .05, r2=.18); 

# ── WALT convertido en gallina: dijo «I'm a chicken» y aquí las metáforas se cumplen ──
kit.TX.update({'#F3EADA': 'tela', '#E3D3BC': 'tela'})
@dib(600, 640, 5.1, (0, 0, -.1), ('', '-b', '-p'))
def gallina(k):
    G, G2, B = '#F3EADA', '#E3D3BC', '#8B7A6B'
    bola(0, .2, -1.35, 1.32, G, (1.08, .95, 1.0)); bola(0, .05, -.2, .72, G, (1, .95, 1.2)); bola(0, 0, .55, .66, G, (1, .95, 1.0))
    for i in range(16): a = i * .3927; bola(.62 * math.sin(a), -.62 * math.cos(a) * .95, -.62 - (i % 2) * .16, .24, G2 if i % 2 else G, (1, .5, 1.3), (18, 0, math.degrees(a)))
    for s in (-1, 1):
        for i in range(4): bola(s * (1.28 - i * .06), -.1 + i * .16, -1.05 - i * .28, .5 - i * .05, (G, G2)[i % 2], (.35, .8, .62), (0, s * 14, 0))
        tubo([(s * .5, -.1, -2.3), (s * .52, -.2, -2.7)], .08, '#E08A3C')
    for i in range(5): bola(-.9 + i * .45, 1.1, -.4 + (.25 if i % 2 else 0), .5, G2, (.5, .4, 1.3), (-30, (i - 2) * 16, 0))
    sombrero(1.02, .72, dy=.02); ojos(-.52, .62, .25, .15, k, '#5A7D94', G2, .55); cejas(-.6, .88, .26, .16, B, k, .06, -.03)
    cil(0, -.82, .38, .17, .5, '#E8A33C', .01, (104 if k == '-b' else 92, 0, 0), .02)
    if k == '-b': cil(0, -.72, .2, .13, .36, '#D08A2C', .01, (128, 0, 0), .02)
    for s in (-1, 1): tubo([(s * .06, -.72, .22), (s * .3, -.72, .16), (s * .52, -.56, .26)], .09, B); bola(s * .1, -.68, .02, .13, ROJO, (.8, .6, 1.3))
    bola(0, -.3, -.42, .5, ROJO, (1.15, .85, .32), tx='tela'); caja(0, -.72, -.66, .4, .08, .4, ROJO, .05, (0, 45, 0), tx='tela')
    for s in (-1, 0, 1): bola(s * .14, -.78, -.64 - (.1 if s == 0 else 0), .03, W)

# ── DO, el portero de las preguntas: no significa nada, solo abre ──
kit.TX['#7E1F2B'] = 'tela'
@dib(520, 680, 5.4, (0, 0, .1), ('', '-b', '-p'))
def portero(k):
    R, O = '#7E1F2B', '#E0A92E'
    cuerpo(R, .92, cuello='#C9D2D0'); bola(0, 0, .35, .98, O, (1, 1, .86), brillo=.12); cil(0, 0, -.24, 1.12, .16, '#C8921E', .06, brillo=.12); cil(0, 0, .06, 1.02, .05, '#C8921E', .02, brillo=.12)
    ojos(-.88, .42, .32, .17, k, '#2A2A2A', O, .8); tubo([(-.2, -1.0, -.02), (0, -1.03, -.03), (.2, -1.0, -.02)], .045, '#5B3420') if k != '-b' else bola(0, -.98, -.02, .13, '#5A1A1C', (1.3, .4, .9))
    cil(0, 0, 1.38, .5, .42, R, .06, tx='tela'); cil(0, 0, 1.2, .52, .12, O, .03, brillo=.15); cil(0, 0, 1.62, .1, .16, '#C9D2D0', .02); bola(0, 0, 1.76, .14, '#C9D2D0')
    for z in (-1.1, -1.5, -1.9, -2.3):
        for s in (-1, 1): bola(s * .3, -.7, z, .075, O, brillo=.12)
        tubo([(-.3, -.72, z), (0, -.76, z - .05), (.3, -.72, z)], .025, O, brillo=.15)
    for s in (-1, 1): cil(s * .98, .05, -.92, .34, .1, O, .04, (0, s * 18, 0), brillo=.15); [cil(s * (.98 + .24 * math.sin(i)), .05 - .24 * math.cos(i), -1.05, .035, .2, O, .01, brillo=.2) for i in range(6)]
    brazo(-1, [(-.95, 0, -1.25), (-1.3, -.3, -1.9), (-.7, -.8, -2.05)], .2, R, W); brazo(1, [(.95, 0, -1.25), (1.5, -.3, -1.2), (1.75, -.5, -.45)], .2, R, W); [cil(1.62 + i * .1, -.52, -.12, .055, .34, W, .02, (0, 6 * i - 6, 0)) for i in range(4)]

# ── la tele del diner: se enciende sola ──
@dib(760, 640, 4.9, (0, 0, .1))
def tele(k):
    caja(0, .3, -.35, 4.6, 1.5, 3.3, '#8A4B28', .3, tx='madera'); caja(-.5, -.45, -.3, 3.35, .2, 2.75, '#C9D2D0', .3, brillo=.2); caja(-.5, -.5, -.3, 3.0, .2, 2.4, '#0F1E20', .5, brillo=.05)
    caja(1.72, -.46, -.3, .82, .14, 2.75, '#2B1C14', .1); [cil(1.72, -.58, z, .26, .2, '#C9D2D0', .05, (90, 0, 0), brillo=.15) for z in (.6, -.1)]; [caja(1.72, -.55, -.7 - i * .14, .6, .06, .05, '#C9D2D0', .02) for i in range(6)]; bola(1.72, -.55, .95, .06, '#FF5B45', luz=6)
    for s in (-1, 1): tubo([(s * .15, .3, 1.3), (s * 1.0, .3, 2.45)], .035, '#C9D2D0'); bola(s * 1.0, .3, 2.45, .09, '#C9D2D0'); cil(s * 1.7, .2, -2.12, .1, .4, '#2B1C14', .02, (0, s * -12, 0), .07)
    bola(0, .3, 1.3, .32, '#2B1C14', (1, 1, .6))

# ── metáforas ──
@dib(520, 380, 5.0)
def plate(k):
    cil(0, 0, 0, 1.5, .14, W, .06, (72, 0, 0)); aro(0, -.08, 0, 1.42, .09, W, (72, 0, 0)); aro(0, -.12, 0, .95, .03, ROJO, (72, 0, 0))
    caja(2.1, 0, .35, .22, .06, 1.7, '#C9D2D0', .1, brillo=.15); caja(2.1, 0, -.9, .18, .1, .9, ROJO, .05); caja(-2.1, 0, -.6, .16, .08, 1.5, '#C9D2D0', .05, brillo=.15); caja(-2.1, 0, .35, .52, .08, .2, '#C9D2D0', .05, brillo=.15); [caja(-2.1 + x, 0, .8, .1, .07, .8, '#C9D2D0', .03, brillo=.15) for x in (-.21, 0, .21)]
@dib(360, 480, 4.8)
def stool(k): cil(0, 0, 1.0, 1.15, .42, ROJO, .18); aro(0, 0, .8, 1.15, .1, '#C9D2D0', brillo=.12); cil(0, 0, -.5, .16, 2.6, '#C9D2D0', .02, brillo=.12); aro(0, 0, -.9, .7, .06, '#C9D2D0', brillo=.12); cil(0, 0, -1.85, .95, .18, '#C9D2D0', .07, brillo=.12)
@dib(360, 440, 4.4)
def pin(k): bola(0, 0, .7, .95, ROJO); cil(0, 0, -.55, .03, 1.9, ROJO, .01, r2=.72); cil(0, -.82, .75, .45, .4, W, .05, (90, 0, 0)); cil(0, 0, -1.6, 1.1, .06, '#2A3B3A', .02)
@dib(440, 380, 4.0, (0, 0, -.15))
def bell(k): cil(0, 0, -.95, 1.45, .3, N, .1); bola(0, 0, -.75, 1.25, '#E0A92E', (1, 1, .95), brillo=.1); cil(0, 0, -.85, 1.32, .16, '#C8921E', .06, brillo=.1); cil(0, 0, .55, .1, .35, '#C9D2D0', .02); bola(0, 0, .78, .2, '#C9D2D0', brillo=.1)
@dib(360, 360, 3.6)
def coin(k): cil(0, 0, 0, 1.4, .26, '#E0A92E', .08, (90, 0, 0), brillo=.12); aro(0, -.14, 0, 1.2, .06, '#C8921E', (90, 0, 0), brillo=.12); texto('¢', 0, -.18, 0, 1.5, '#A87714', .03)
@dib(420, 440, 4.6)
def claw(k):
    cil(0, 0, 1.5, .09, 1.6, '#9AA6A6', .01, brillo=.12); cil(0, 0, .6, .5, .5, ROJO, .1); cil(0, 0, .25, .32, .3, '#C9D2D0', .05, brillo=.12)
    for a in (-90, 30, 150):
        x, y = math.cos(math.radians(a)), math.sin(math.radians(a)); tubo([(x * .25, y * .25, .15), (x * 1.0, y * 1.0, -.2), (x * 1.15, y * 1.15, -.9), (x * .55, y * .55, -1.45)], .1, '#C9D2D0', brillo=.12)
    for s in (-1, 1): tubo([(s * .25, -.2, .15), (s * 1.05, -.2, -.2), (s * 1.2, -.2, -.9), (s * .6, -.2, -1.45)], .1, '#C9D2D0', brillo=.12)
def _plancha(ab):
    def g(k):
        c = '#C9D2D0'; caja(0, 0, -.9, 3.4, 2.0, .5, N, .14); caja(0, 0, -.6, 3.1, 1.8, .16, c, .05, brillo=.15)
        a = 48 if ab else 0; z = .55 if ab else -.32
        caja(0, .75 if ab else 0, z, 3.4, 2.0, .42, ROJO, .16, (a, 0, 0)); caja(0, -.5 if ab else -1.35, .85 if ab else -.3, 1.2, .22, .22, N, .09)
        for s in (-1, 1): caja(s * .5, -.2 if ab else -1.15, .85 if ab else -.3, .14, .6, .14, N, .04, (a * .3, 0, 0))
        if not ab: [tubo([(x, -1.1, .1), (x + .15, -1.1, .4), (x - .05, -1.1, .7), (x + .1, -1.1, 1.0)], .05, W, luz=.4) for x in (-1.2, 1.2)]
    return g
D['press'] = (_plancha(1), '', 520, 440, 4.7, (0, 0, .35), {}); D['press-c'] = (_plancha(0), '', 520, 440, 4.7, (0, 0, .35), {})
@dib(420, 440, 4.4)
def suitcase(k): caja(0, 0, -.25, 2.9, .95, 2.2, '#A8552F', .2); [caja(x, -.02, -.25, .24, 1.02, 2.24, '#6E3218', .06) for x in (-.85, .85)]; tubo([(-.5, 0, .9), (-.42, 0, 1.3), (.42, 0, 1.3), (.5, 0, .9)], .1, '#6E3218'); [caja(x, -.55, .35, .32, .08, .26, MOST, .04, brillo=.15) for x in (-.85, .85)]; [bola(x, -.3, -1.42, .13, N) for x in (-1.1, 1.1)]
@dib(500, 440, 4.4)
def box(k):
    caja(0, 0, -.5, 3.0, 2.0, 1.9, '#C39360', .05); caja(0, .1, .45, 2.8, 1.8, .06, '#4A3118', .01)
    for s in (-1, 1): caja(s * 1.75, 0, .72, .9, 2.0, .07, '#D3A673', .02, (0, s * -35, 0))
    caja(0, -1.02, -.5, 2.1, .05, .95, CREMA, .02); texto('LOST &', 0, -1.07, -.3, .42, ROJO, .01); texto('FOUND', 0, -1.07, -.72, .42, ROJO, .01)
@dib(420, 380, 3.8)
def phone(k):
    caja(0, .1, -.6, 2.4, 1.7, 1.0, ROJO, .28); cil(0, -.72, -.5, .62, .12, W, .04, (72, 0, 0)); [bola(.42 * math.sin(i * .628), -.82 - .02, -.48 + .42 * math.cos(i * .628), .07, N) for i in range(10)]
    tubo([(-1.35, 0, .3), (-.9, 0, .72), (.9, 0, .72), (1.35, 0, .3)], .2, ROJO); [bola(s * 1.35, 0, .2, .38, ROJO, (1, 1, .75)) for s in (-1, 1)]; [caja(s * .7, .1, .1, .3, .7, .35, ROJO, .08) for s in (-1, 1)]
@dib(420, 440, 4.4)
def ketchup(k): cil(0, 0, -.4, .75, 2.1, ROJO, .15, brillo=.15); cil(0, 0, .95, .72, .5, ROJO, .1, r2=.3, brillo=.15); cil(0, 0, 1.55, .3, .8, W, .02, r2=.06); caja(0, -.74, -.4, .9, .08, .8, CREMA, .06); texto('9', 0, -.8, -.4, .6, ROJO, .01)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dibujos2.py')).read(), 'dibujos2.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dibujos3.py')).read(), 'dibujos3.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dibujos4.py')).read(), 'dibujos4.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'dibujos5.py')).read(), 'dibujos5.py', 'exec'))
def luz_noche(centro):
    _luz((-4.5, -6, 6), 820, 3.5, (1, .9, .76), centro); _luz((6, -4, 2), 230, 5, (.62, .9, .95), centro); _luz((3.5, 5, 5), 900, 2.5, (.45, .95, .95), centro); _luz((-5, 4, 3), 420, 2.5, (1, .5, .38), centro)
def saca(n, out, rapido):
    g, k, w, h, alto, c, kw = D[n]; limpia(); g(k)
    import kit; viejo = kit._luz; kit._luz = lambda *a, **q: None; luz_noche(c)
    try: render(os.path.join(out, n + '.webp'), w if not rapido else w // 2, h if not rapido else h // 2, alto / max(1, w / h) if w > h else alto, c, 7, 0, 20 if rapido else 56)
    finally: kit._luz = viejo
    if not rapido: from color import revela; from PIL import Image; f = os.path.join(out, n + '.webp'); im = Image.open(f).convert('RGBA'); revela(im, 'suave').save(f, quality=86, method=6)
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido']; i, m = 0, 1
    if '--parte' in a: j = a.index('--parte'); i, m = map(int, a[j + 1].split('/')); del a[j:j + 2]
    L = [n for n in D if not a or n in a or n.split('-')[0] in a][i::m]
    for n in L: t = time.time(); saca(n, out, rap); print(n, round(time.time() - t, 1), flush=True)
