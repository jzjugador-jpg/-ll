"""Dibujos de Historia (historia/img). Uso: python3 historia_dibujos.py CARPETA [--parte i/n] [--rapido] [nombres…]
Las casas y los lugares están a la misma escala y con la misma inclinación: la casa se suelta en el centro del lugar."""
import sys, os, math, time, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import mate_dibujos as m
from mate_dibujos import *
D.clear()
PAJA, PAJA2, PALO, TIERRA, ARENA, AGUA, HOJA, HOJA2 = '#D8AE5E', '#B98A3E', '#8A5A33', '#C98A4B', '#F0C987', '#2FA9C9', '#3FA055', '#2C7F45'
kit.TX.update({PAJA: 'pelo', PAJA2: 'pelo', PALO: 'madera'})

# ── quien enseña el casabe ──
@dib(640, 640, 4.75, (0, 0, -.28), ('', '-b'))
def abuela(k):
    P, H, C, R = '#A9653C', '#8E8A90', '#FFDD9E', '#C8381E'; kit.TX[P] = 'piel'; kit.TX[H] = 'pelo'; kit.TX[C] = 'tela'; kit.TX[R] = 'tela'
    cuerpo(C, .98, cuello=P); [bola(s * .98, .02, -1.28, .36, P, (1, .9, .8)) for s in (-1, 1)]
    bola(0, .28, .5, 1.08, H, (1.03, .84, 1.12)); [tubo([(s * .88, .1, .6), (s * 1.06, -.1, -.2), (s * .92, -.42, -1.1), (s * .84, -.52, -1.75)], .23, H) for s in (-1, 1)]; [aro(s * .84, -.52, -1.62, .22, .07, R, (0, 0, 0)) for s in (-1, 1)]
    bola(0, -.04, .3, .96, P, (1.04, .9, 1.02)); [bola(s * .9, .0, .3, .17, P, (.6, .8, 1.1)) for s in (-1, 1)]; bola(0, -.84, .2, .15, P, (1.05, 1.0, .85))
    bola(0, .0, 1.0, .84, H, (1.02, .96, .5)); [bola(s * .42, -.52, .96, .4, H, (1.1, .62, .42), (0, s * 20, 0)) for s in (-1, 1)]
    ojos(-.72, .4, .35, .28, k, '#3A2417', P, -.1); cejas(-.84, .8, .35, .16, '#6F6B72', k, .045, -.07); [tubo([(s * .62, -.66, .3), (s * .72, -.6, .24)], .02, '#8A4D2C') for s in (-1, 1)]; [bola(s * .58, -.64, .06, .2, '#D9714A', (1, .4, .75)) for s in (-1, 1)]; (boca(-.8, -.16, .36, k) if k else tubo([(-.36, -.72, -.04), (-.2, -.84, -.2), (0, -.88, -.25), (.2, -.84, -.2), (.36, -.72, -.04)], .05, '#7A2A1E'))
    for s in (-1, 1): tubo([(s * 1.02, .0, -1.15), (s * 1.3, -.3, -1.7), (s * .62, -.85, -1.78)], .24, P); bola(s * .48, -.92, -1.78, .24, P, (1, .8, 1)); [tubo([(s * .44, -1.0, -1.66 - j * .11), (s * .2, -1.08, -1.7 - j * .12)], .068, P) for j in range(3)]; aro(s * 1.16, -.24, -1.5, .27, .07, R, (20, s * 30, 0))
    for j, (r, z) in enumerate(((.5, -.62), (.64, -.84), (.8, -1.08))):
        for i in range(13 + j * 3): a = math.pi * (1.12 + .76 * i / (12 + j * 3)); bola(r * math.cos(a), -.18 + .62 * r * math.sin(a) - .14 * j, z + .22 * abs(math.cos(a)), .075, (R, '#FFF8EA', '#2FA9C9')[(i + j) % 3], brillo=.25)

# ── el barco que trae y se lleva ──
@dib(760, 660, 6.7, (.15, 0, .35), incl=10)
def barco(k):
    for i in range(3): bola(0, 0, -1.2 - i * .02, 1, (M1, M2, M3)[i], (2.75 - i * .1, 1.05, (1.15, 1.0, .8)[i]))
    t = caja(0, 0, .25, 9, 5, 2.4, '#000000', .01); bpy.context.view_layer.update()
    for o in [o for o in bpy.context.scene.objects if o.name.startswith('Sphere')]: q = o.modifiers.new('c', 'BOOLEAN'); q.object = t; q.operation = 'DIFFERENCE'
    t.hide_render = True; caja(0, 0, -.98, 5.2, 1.7, .16, M3, .05); caja(-2.1, 0, -.55, 1.4, 1.7, .95, M2, .1); caja(2.15, 0, -.72, 1.1, 1.4, .55, M2, .1); [bola(x, -1.0, -1.35, .14, MOST, (1, .5, 1)) for x in (-1.3, -.45, .4, 1.25)]; tubo([(2.4, 0, -.5), (3.3, 0, .15)], .08, M3)
    for x, h, w in ((-.75, 3.1, 1.25), (1.1, 2.5, 1.0)):
        cil(x, 0, -.9 + h / 2 + .3, .09, h + .6, M3, .02); 
        for j in range(2): e = 1 - j * .24; z = .28 + j * h * .44; caja(x, -.3, z, w * 1.8 * e, .55, h * .38, '#FFF7E8', .27); cil(x, -.12, z + h * .2, .07, w * 2.05 * e, M3, .02, (0, 90, 0))
    kit.TX[ROJO] = 'tela'; caja(-.45, 0, 2.72, .6, .05, .34, ROJO, .02)
@dib(420, 420, 3.9, (0, 0, 0), incl=0)
def sol(k):
    [bola(1.48 * math.cos(a), .2, 1.48 * math.sin(a), .34, '#FFCE1F', (1.1, .5, .62), (0, -math.degrees(a), 0), luz=.9) for a in (i * math.tau / 12 for i in range(12))]; bola(0, 0, 0, 1.2, '#FFB81F', (1, .8, 1), luz=.75)

# ── comida ──
def arepa_(y=0, z=0): cil(0, y, z, 1.35, .62, '#F4DFAE', .28); [bola(.95 * math.cos(a) * r, y + .95 * math.sin(a) * r, z + .31, .22 + .1 * r, '#B9763A', (1, 1, .1)) for a, r in ((.3, .9), (1.4, .7), (2.6, .9), (3.6, .6), (4.6, .95), (5.5, .5), (0, 0))]
@dib(420, 330, 3.2, (0, 0, 0), incl=34)
def arepa(k): arepa_()
@dib(480, 400, 3.5, (0, 0, .25), incl=24)
def arepa_q(k): cil(0, 0, -.38, 1.35, .5, '#F4DFAE', .22); cil(0, -.05, .0, 1.28, .34, '#FFFFFF', .1); [caja(-1.0 + i * .5, -1.12 + abs(i - 2) * .18, -.06, .34, .3, .5, '#FFFDF2', .1) for i in range(5)]; q = arepa_(.12, .48)
@dib(420, 340, 3.2, (0, 0, 0), incl=24)
def queso(k):
    caja(0, 0, 0, 2.3, 1.7, 1.15, '#FFF9E6', .18); random.seed(3); [bola(random.uniform(-.95, .95), -.85, random.uniform(-.4, .4), random.uniform(.05, .11), '#E8DCB8', (1, .3, 1)) for _ in range(12)]; [bola(random.uniform(-.95, .95), random.uniform(-.6, .6), .57, random.uniform(.05, .1), '#E8DCB8', (1, 1, .3)) for _ in range(9)]
@dib(420, 360, 3.3, (.15, 0, .05), incl=24)
def cafe(k): cil(0, 0, 0, .85, 1.4, '#2F5BFF', .12, r2=1.1, brillo=.2); aro(0, 0, .68, 1.06, .08, '#FFFFFF', brillo=.2); cil(0, 0, .6, .98, .1, '#3B1D10', .02, brillo=.15); tubo([(1.0, 0, .4), (1.65, 0, .35), (1.6, 0, -.35), (.9, 0, -.4)], .14, '#2F5BFF', brillo=.2)
@dib(420, 360, 3.1, (0, 0, 0), incl=52)
def huevo(k): bola(0, 0, 0, 1.15, '#FFFFFF', (1.1, 1, .14), brillo=.25); [bola(math.cos(a) * .85, math.sin(a) * .75, 0, .55, '#FFFFFF', (1, 1, .22), brillo=.25) for a in (.4, 1.7, 2.9, 4.1, 5.4)]; bola(.05, .0, .16, .52, '#FFB21F', (1, 1, .7), brillo=.15)
@dib(520, 320, 4.2, (.1, 0, 0), incl=10)
def pescado(k):
    bola(0, 0, 0, 1.25, '#F0654A', (1.28, .55, .72), brillo=.25); bola(-.1, -.3, -.25, 1.0, '#FFD9C4', (1.2, .5, .5), brillo=.25); [bola(1.75, 0, s * .36, .52, '#D8472E', (.9, .3, .62), (0, s * -42, 0)) for s in (-1, 1)]; bola(.1, 0, .86, .6, '#D8472E', (1.25, .25, .5)); bola(.1, -.66, -.1, .34, '#D8472E', (1.1, .3, .6), (0, 25, 0))
    bola(-1.05, -.5, .2, .24, '#FFFFFF', (1, .5, 1)); bola(-1.07, -.62, .2, .13, N, (1, .4, 1)); tubo([(-1.55, -.3, -.12), (-1.3, -.45, -.22)], .04, '#8E2F1B')
@dib(340, 420, 3.5, (0, 0, .1), incl=12)
def aguacate(k): bola(0, .1, -.35, 1.15, '#2F6B34', (1, .62, 1)); bola(0, .1, .55, .78, '#2F6B34', (1, .62, 1.15)); bola(0, -.3, -.35, 1.0, '#E4E77A', (1, .5, 1)); bola(0, -.3, .5, .64, '#C9DC62', (1, .5, 1.15)); bola(0, -.72, -.4, .52, '#7A4522', (1, .6, 1), brillo=.2)
@dib(320, 460, 4.5, (0, 0, .45), incl=8)
def pina(k):
    bola(0, 0, -.55, 1.05, '#F2A72B', (.95, .9, 1.2))
    for i in range(6):
        z = -1.45 + i * .36; r = .98 * math.sqrt(max(.05, 1 - ((z + .55) / 1.26) ** 2)); [bola(r * math.cos(a), r * .95 * math.sin(a), z, .17, ('#D98418', '#F7BE45')[j % 2], (1, 1, .9)) for j, a in enumerate((n + i % 2 * .5) * math.tau / 11 for n in range(11))]
    [tubo([(0, 0, .55), (.3 * math.cos(a), .3 * math.sin(a), 1.2), (.75 * math.cos(a) * s, .75 * math.sin(a) * s, 1.6 + (1 - s) * 1.2)], .13, (HOJA, HOJA2)[i % 2]) for i, (a, s) in enumerate([(n * math.tau / 7, 1) for n in range(7)] + [(n * math.tau / 5 + .4, .4) for n in range(5)])]

# ── el casabe ──
def raiz(t0, t1, c, mas=0):
    """cuerpo de la yuca entre t0 y t1: gordo arriba, torcido y en punta"""
    import bmesh; me = bpy.data.meshes.new('ra'); o = bpy.data.objects.new('ra', me); bpy.context.collection.objects.link(o); bm = bmesh.new(); A = []
    for i in range(61):
        t = t0 + (t1 - t0) * i / 60; r = (.34 + .52 * min(1, t * 7) ** .6) * (1 - t ** 2.6) ** .75 + .05 + mas + .02 * math.sin(t * 40) * (mas > 0); x = .2 * math.sin(t * 5.2) + .1 * t; A.append([bm.verts.new((x + r * math.cos(a), r * math.sin(a), 1.85 - 4.0 * t)) for a in (k * math.tau / 48 for k in range(48))])
    for i in range(60):
        for k in range(48): bm.faces.new((A[i][k], A[i + 1][k], A[i + 1][(k + 1) % 48], A[i][(k + 1) % 48]))
    bm.faces.new(A[0]); bm.faces.new(A[-1][::-1]); bm.normal_update(); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free(); me.materials.append(mat(c)); [setattr(f, 'use_smooth', len(f.vertices) < 5) for f in me.polygons]
@dib(340, 600, 4.9, (.05, 0, 0), incl=8)
def yuca(k):
    """la raíz, con su concha marrón arriba y pelada por abajo"""
    C, B = '#7A4A2C', '#FFF4DC'; kit.TX[C] = 'madera'; raiz(.02, 1, B); raiz(0, .36, C, .07); cil(.05, 0, 2.05, .2, .5, C, .06)
    [bola(x, y, z, .07, '#DCC59A', (2.2, .5, .5)) for x, y, z in ((.1, -.84, .15), (-.25, -.68, -.35), (.02, -.66, -.8))]
@dib(460, 620, 5.0, (0, 0, 0), incl=8)
def rallo(k):
    caja(0, 0, 0, 2.7, .3, 4.3, PALO, .2); caja(0, -.14, -.1, 2.1, .2, 3.3, M1, .12); [bola(-.85 + i * .34 + (j % 2) * .17, -.26, -1.5 + j * .28, .085, '#F5F0E6', (1, 1.3, 1), brillo=.2) for j in range(11) for i in range(6 - j % 2)]
@dib(260, 800, 6.3, (0, 0, 0), incl=4)
def sebucan(k):
    cil(0, 0, 0, .68, 4.6, PAJA, .2); cil(0, 0, 2.45, .68, .5, PAJA2, .1, r2=.3); cil(0, 0, -2.45, .3, .5, PAJA2, .1, r2=.68)
    for s in (-1, 1):
        for n in range(6): a0 = n * math.tau / 6; tubo([(.7 * math.cos(a0 + s * t * .5), .7 * math.sin(a0 + s * t * .5), -2.2 + t * .4) for t in range(12)], .05, (PAJA2, '#9C4A25')[s > 0])
    aro(0, 0, 2.85, .2, .07, PALO, (90, 0, 0)); aro(0, 0, -2.85, .2, .07, PALO, (90, 0, 0))
@dib(460, 340, 3.8, (0, 0, 0), incl=18)
def olla(k): bola(0, 0, -.2, 1.5, '#B5562B', (1, 1, .78)); cil(0, 0, .72, 1.0, .5, '#B5562B', .1, r2=1.25); aro(0, 0, .96, 1.2, .14, '#8E3E1C'); cil(0, 0, .9, 1.12, .1, '#4A1F10', .02); [bola(1.5 * math.cos(a), 1.5 * math.sin(a), -.1, .11, '#FFF3DC', (1, 1, 1)) for a in (math.pi + (i + .5) * math.pi / 9 for i in range(9))]
@dib(700, 700, 5.3, (0, 0, 0), incl=89)
def budare(k): [tubo([(1.3 * math.cos(a), 1.3 * math.sin(a), -.7), (2.5 * math.cos(a), 2.5 * math.sin(a), -.6)], .22, (PALO, M3)[i % 2]) for i, a in enumerate(i * math.tau / 9 + .2 for i in range(9))]; [bola(2.14 * math.cos(a), 2.14 * math.sin(a), -.5, .34, ('#F2400F', '#FF9A0A')[i % 2], (1.5, .7, .6), (0, 0, math.degrees(a)), luz=.25) for i, a in enumerate(i * math.tau / 18 for i in range(18))]; cil(0, 0, 0, 2.1, .3, '#9A4A28', .14); aro(0, 0, .14, 2.0, .09, '#7E3A1E')
def torta(c1, c2, motas, n):
    cil(0, 0, 0, 2.0, .2, c1, .09); random.seed(7)
    for i in range(n): a, r = random.random() * math.tau, 1.82 * math.sqrt(random.random()); bola(r * math.cos(a), r * math.sin(a), .1 - i * .00005, .03 + random.random() ** 2 * .1, motas[i % len(motas)], (1, 1, .22))
@dib(640, 640, 4.2, (0, 0, 0), incl=89)
def masa(k): torta('#FBF3DF', 0, ('#FFFFFF', '#EFE2C2'), 170)
@dib(640, 640, 4.2, (0, 0, 0), incl=89)
def casabe(k): torta('#F2D697', 0, ('#FBE9BE', '#E0AE62', '#CF9144'), 260); aro(0, 0, .03, 1.93, .07, '#D9A055')

# ── casas y lugares ──
def palma(x, y, z=0, h=1.5, e=1):
    tubo([(x, y, z), (x + .08, y, z + h * .6), (x + .03, y, z + h)], .07 * e, PALO); [tubo([(x, y, z + h), (x + .34 * e * math.cos(a), y + .34 * e * math.sin(a), z + h + .18 * e), (x + .68 * e * math.cos(a), y + .68 * e * math.sin(a), z + h - .12 * e)], .075 * e, (HOJA, HOJA2)[i % 2]) for i, a in enumerate(i * math.tau / 8 for i in range(8))]
def mata(x, y, e=1, c=HOJA): tubo([(x, y, 0), (x, y, .8 * e)], .1 * e, PALO); [bola(x + dx * e, y + dy * e, (.95 + dz) * e, r * e, c if i % 2 else HOJA2) for i, (dx, dy, dz, r) in enumerate(((0, 0, .25, .5), (-.35, 0, 0, .4), (.36, .05, .02, .4), (0, -.25, -.05, .36)))]
def cardon(x, y, h=1.4):
    C = '#5FA65A'; tubo([(x, y, 0), (x, y, h)], .15, C)
    for s, a, b in ((-1, .45, .95), (1, .62, 1.1)): tubo([(x, y, h * a), (x + s * .36, y, h * a + .05), (x + s * .38, y, h * b)], .11, C)
def losa(c, c2): caja(0, 0, -.3, 6.4, 3.5, .5, c2, .24); caja(0, 0, -.08, 6.3, 3.4, .16, c, .08)
L = dict(w=920, h=560, alto=7.0, c=(0, 0, .32), incl=32)
@dib(**L)
def rio(k): losa(AGUA, TIERRA); [caja(s * 2.75, 0, .0, .95, 3.4, .2, '#7FBF5A', .1) for s in (-1, 1)]; [palma(*p) for p in ((-2.8, .9, .1, 1.7), (-2.5, -.6, .1, 1.2), (2.75, .8, .1, 1.5), (2.9, -.7, .1, 1.2))]; [tubo([(x, y, .01), (x + .3, y, .05), (x + .6, y, .01)], .03, '#A9E4F2') for x, y in ((-1.9, 1.2), (1.1, 1.25), (-1.7, -1.3), (.9, -1.35), (-.4, 1.45))]
@dib(**L)
def selva(k): losa('#7FBF5A', TIERRA); [mata(x, y, e * (.74 if y > 1 else .86)) for x, y, e in ((-2.8, 1.1, 1.1), (-2.0, 1.4, 1.2), (-1.0, 1.5, 1.1), (0, 1.55, 1.25), (1.0, 1.5, 1.1), (2.0, 1.4, 1.2), (2.8, 1.1, 1.1), (-2.85, .1, 1), (2.85, .1, 1), (-2.8, -1.0, .8), (2.8, -1.0, .8))]
@dib(**L)
def seco(k): losa(ARENA, TIERRA); [cardon(*p) for p in ((-2.6, .9, 1.7), (-2.1, -1.0, 1.0), (2.5, 1.0, 1.5), (2.2, -1.0, .9), (1.6, 1.35, 1.2))]; [bola(x, y, .05, r, '#D9A566', (1.3, 1, .6)) for x, y, r in ((-1.5, 1.2, .18), (.9, -1.4, .14), (-.9, -1.45, .2), (2.9, .0, .16))]
def techo(x, y, z, sx, sy, h, c=PAJA):
    import bmesh; me = bpy.data.meshes.new('te'); o = bpy.data.objects.new('te', me); bpy.context.collection.objects.link(o); bm = bmesh.new(); V = [bm.verts.new(p) for p in ((x - sx, y - sy, z), (x + sx, y - sy, z), (x + sx, y + sy, z), (x - sx, y + sy, z), (x - sx * .72, y, z + h), (x + sx * .72, y, z + h))]; [bm.faces.new([V[i] for i in f]) for f in ((0, 1, 5, 4), (2, 3, 4, 5), (1, 2, 5), (3, 0, 4), (3, 2, 1, 0))]; bm.normal_update(); bm.to_mesh(me); bm.free(); me.materials.append(mat(c)); q = o.modifiers.new('b', 'BEVEL'); q.width = .07; q.segments = 4
    [tubo([(x - sx * (1 - .28 * t / 4) , y - sy * (1 - t / 4) - .02, z + h * t / 4 + .02), (x + sx * (1 - .28 * t / 4), y - sy * (1 - t / 4) - .02, z + h * t / 4 + .02)], .045, PAJA2) for t in range(4)]
K = dict(w=560, h=440, alto=4.26, c=(0, 0, .6), incl=32)
@dib(**K)
def palafito(k):
    [cil(x, y, .28, .07, 1.0, PALO, .02) for x in (-.9, -.3, .3, .9) for y in (-.5, .5)]; caja(0, 0, .72, 2.5, 1.5, .12, M2, .04); [cil(x, y, 1.1, .06, .8, PALO, .02) for x in (-.95, 0, .95) for y in (-.5, .5)]; techo(0, 0, 1.42, 1.4, .95, .72)
    tubo([(-.55, -.45, 1.3), (-.1, -.55, .98), (.45, -.45, 1.3)], .07, '#F06A3C'); [tubo([(1.2, -.78, .05 + i * .22), (1.5, -.78, .05 + i * .22)], .035, M3) for i in range(4)]; [tubo([(x, -.8, -.2), (x, -.78, .85)], .04, M3) for x in (1.2, 1.5)]
@dib(**K)
def shabono(k):
    """un aro de techo inclinado, abierto al cielo en el centro"""
    import bmesh
    for i in range(26):
        a = i * math.tau / 26; c, s = math.cos(a), math.sin(a); cil(.98 * c, .78 * s, .42, .045, .84, PALO, .01); cil(1.5 * c, 1.18 * s, .12, .045, .3, PALO, .01)
        tubo([(1.62 * c, 1.28 * s, .2), (.84 * c, .67 * s, .95)], .17, (PAJA, PAJA2)[i % 2])
    cil(0, 0, .0, .9, .04, '#D9A566', .01); bola(0, 0, .1, .14, '#FF8A1F', luz=.8); [tubo([(.2 * math.cos(a), .2 * math.sin(a), .03), (0, 0, .1)], .035, M3) for a in (0, 2, 4)]
@dib(**K)
def guajira(k):
    """paredes de madera de cardón y al lado la enramada, con su chinchorro"""
    caja(-.5, .1, .45, 1.5, 1.2, .9, '#C98F5C', .06); [cil(-1.2 + i * .1, -.52, .45, .05, .92, ('#B97B48', '#D9A873')[i % 2], .01) for i in range(15)]; caja(-.5, -.56, .36, .42, .06, .72, '#5A3420', .03); techo(-.5, .1, .9, .98, .85, .42, '#C79A62')
    [cil(x, y, .45, .05, .95, PALO, .01) for x in (.72, 1.6) for y in (-.55, .6)]; caja(1.15, .0, .96, 1.15, 1.4, .1, '#C79A62', .04); tubo([(.74, -.5, .72), (1.16, -.55, .32), (1.58, -.5, .72)], .08, '#E0337A')
@dib(1000, 620, 8.5, (0, 0, .55), incl=30)
def pueblo(k):
    caja(0, 0, -.32, 7.4, 4.4, .5, TIERRA, .26); caja(0, .2, -.09, 7.3, 3.9, .18, '#7FBF5A', .08); caja(0, -1.72, -.08, 7.3, .9, .19, ARENA, .08); [bola(x, 1.9, 0, r, c, (1.3, .6, .9)) for x, r, c in ((-2.5, 1.5, '#4E9E58'), (-.4, 1.9, '#3C8A4B'), (1.8, 1.55, '#4E9E58'), (3.0, 1.1, '#3C8A4B'))]
    for x, y, e in ((-1.9, .1, 1.0), (.2, .35, 1.2), (2.2, .1, .95)): cil(x, y, .32 * e, .72 * e, .62 * e, '#C98F5C', .05); cil(x, y, 1.12 * e, 1.05 * e, 1.1 * e, PAJA, .05, r2=.06); [aro(x, y, (.68 + j * .28) * e, (.98 - j * .25) * e, .05 * e, PAJA2) for j in range(3)]; caja(x, y - .72 * e, .28 * e, .34 * e, .06, .5 * e, '#4A2A18', .03)
    [palma(*p) for p in ((-3.2, -.3, 0, 1.6), (3.3, -.6, 0, 1.4), (-.9, .9, 0, 1.6))]; [tubo([(x, -.55 - j * .22, 0), (x, -.55 - j * .22, .34)], .05, HOJA) for x in (.9, 1.15, 1.4, 1.65) for j in range(2)]; [bola(x, -.55 - j * .22, .36, .07, '#FFCE1F', (1, 1, 1.4)) for x in (.9, 1.15, 1.4, 1.65) for j in range(2)]
    bola(-.9, -.65, .1, .16, '#FF8A1F', luz=.8); [tubo([(-.9 + .26 * math.cos(a), -.65 + .26 * math.sin(a), .02), (-.9, -.65, .14)], .05, M3) for a in (0, 1.3, 2.5, 3.8, 5)]; bola(-2.2, -1.65, .08, 1, M2, (.85, .2, .14)); bola(-2.2, -1.68, .15, 1, '#5A3420', (.72, .13, .1))

# ── las palabras ──
@dib(620, 420, 4.9, (0, 0, .05), incl=30)
def hamaca(k):
    C = ('#E0337A', '#FFCE1F', '#2F5BFF', '#FF8A1F', '#1CC8AE'); n = 13
    for s in (-1, 1): [tubo([(s * 2.3, 0, .95), (s * 1.62, (j - 6) * .13, .42)], .03, '#F7EBD0') for j in range(n)]; aro(s * 2.32, 0, .97, .1, .04, PALO, (90, 0, 0)); tubo([(s * 1.62, (j - 6) * .13, .42 + abs(j - 6) * .03) for j in range(n)], .07, '#F7EBD0')
    for j in range(n): y = (j - 6) / 6; tubo([(x, y * (.78 + .32 * (1 - (x / 1.62) ** 2)), .42 - .95 * (1 - (x / 1.62) ** 2) * (1 - .55 * y * y)) for x in (-1.62 + q * .324 for q in range(11))], .105, C[j % 5], tx='tela')
@dib(640, 320, 5.3, (0, 0, 0), incl=26)
def canoa(k):
    for i in range(2): bola(0, 0, .1, 1, (PALO, '#4A2A18')[i], (2.4 - i * .18, .78 - i * .14, .72 - i * .1))
    t = caja(0, 0, 1.1, 9, 5, 2.0, '#000000', .01); bpy.context.view_layer.update()
    a, b = [o for o in bpy.context.scene.objects if o.name.startswith('Sphere')][:2]; [(lambda q, x: (setattr(q, 'object', x), setattr(q, 'operation', 'DIFFERENCE')))(a.modifiers.new('c', 'BOOLEAN'), x) for x in (t, b)]; t.hide_render = True; b.hide_render = True
    [caja(x, 0, .02, .28, 1.2, .1, M1, .04) for x in (-.9, .8)]; tubo([(-1.4, -.75, -.1), (1.0, -.55, .42)], .06, M1); bola(-1.7, -.8, -.16, .3, M1, (1.3, .3, .8), (0, 12, 0))

def principal():
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido']; i, n_ = 0, 1
    if '--parte' in a: j = a.index('--parte'); i, n_ = map(int, a[j + 1].split('/')); del a[j:j + 2]
    for n in [n for n in D if not a or n in a or n.split('-')[0] in a][i::n_]: t = time.time(); m.saca(n, out, rap); print(n, round(time.time() - t, 1), flush=True)
if __name__ == '__main__': principal()
