"""Unidad «La comida que me gusta»: Momo, su restaurante y la comida de verdad (sin cara: el alumno tiene que reconocerla en su cocina).
Uso: python comida.py CARPETA [nombres… | i/n]"""
import sys, os, math, random
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from personajes import ojos, boca
from escenas import grupo
from heroes import cara, miembros, pelo, POSES, R, G, B, Y, O, K, V, T, N, W, M, letra
VH, PAN, CRE = '#5FBF3F', '#D9964A', '#FFF3D6'
def momo(p, ab=False):
    c = '#F2C230'; bola(0, 0, 0, 1.45, c, (1, .92, 1.02)); pelo(1.42, c); miembros(p, '#D9A512', '#FFF0B8', 1.2, 0, G); bola(0, -.45, -.1, 1.05, '#FFF0B8', (1, .9, .95)); cara(p, ab, -1.32, .5, .4, .23, -.62, .34)
    cil(0, 0, 1.6, .5, .6, W, .15); bola(0, 0, 2.0, .7, W, (1, 1, .6)); [bola(math.cos(i * 1.05) * .42, math.sin(i * 1.05) * .42, 1.98, .36, W) for i in range(6)]
    for s in (-1, 1): bola(s * .86, -1.1, .12, .17, '#FF9FB0', (1, .4, .7))
    caja(0, -1.42, -.78, 1.25, .12, .62, R, .12, (10, 0, 0)); caja(0, -1.5, -.8, .5, .08, .34, W, .08, (10, 0, 0))
D = {}
def d(f): D[f.__name__] = f; return f
def hoja(x, z, y=0, g=30, e=1, c=VH): bola(x, y, z, .42 * e, c, (1.35, .5, .55), (0, g, 0))
def rabo(z, a=.45): tubo([(0, 0, z), (.05, 0, z + a * .5), (.18, 0, z + a)], .09, M)
def brillo(x, y, z, r=.16): bola(x, y, z, r, W, (1.1, .35, .7), (0, -30, 0))
@d
def fo_manzana(): bola(-.32, 0, -.1, 1.3, R, (1, .95, 1)); bola(.32, 0, -.1, 1.3, R, (1, .95, 1)); rabo(1.0, .7); hoja(.75, 1.5, 0, -25); brillo(-.85, -1.0, .5)
@d
def fo_pera(): tubo([(0, 0, -.65), (0, 0, .1), (.05, 0, .95)], .72, '#B9D13A'); bola(0, 0, -.65, 1.22, '#B9D13A'); rabo(1.6, .55); hoja(.6, 1.95, 0, -20, .9); brillo(-.6, -1.02, -.25)
@d
def fo_naranja():
    bola(-.15, .2, 0, 1.4, '#FF8A1E'); cil(1.0, -1.0, -.65, .95, .3, '#FF8A1E', .1, (80, 0, 12)); cil(.98, -1.16, -.62, .84, .08, '#FFE3B0', .03, (80, 0, 12))
    for i in range(8): a = i * .785; bola(.97 + .46 * math.cos(a), -1.22, -.62 + .46 * math.sin(a), .23, '#FFA63D', (1.25, .25, .8), (0, -math.degrees(a), 0))
    hoja(.2, 1.45, 0, -15); bola(-.15, .1, 1.38, .13, M)
@d
def fo_fresa():
    [bola(0, 0, .35 - i * .1, 1.17 * (1 - (i / 18) ** 1.9 * .72), '#E8323F', (1, .95, .92)) for i in range(18)]
    random.seed(2)
    for i0, n in ((0, 4), (4, 5), (8, 4), (11, 4), (14, 3)):
        z, w = .35 - i0 * .1, 1.17 * (1 - (i0 / 18) ** 1.9 * .72); z += (.55 - i0 * .06) * .6; w *= .96
        for i in range(n): x = (i - (n - 1) / 2) * w * 1.35 / n; bola(x, -math.sqrt(max(.05, w * w - x * x)) * .94, z, .07, '#FFE08A', (.8, .6, 1.4))
    for i in range(7): a = i * .9; tubo([(0, 0, 1.3), (math.cos(a) * .55, math.sin(a) * .5, 1.38), (math.cos(a) * 1.0, math.sin(a) * .85, 1.1)], .16, VH)
    tubo([(0, 0, 1.3), (.1, 0, 1.85)], .09, VH)
@d
def fo_uvas():
    for z, n in ((.75, 4), (.2, 5), (-.35, 4), (-.9, 3), (-1.4, 2), (-1.85, 1)):
        for i in range(n): bola((i - (n - 1) / 2) * .6, -.3 + (i % 2) * .16, z, .42, '#7B3FC4'); (brillo((i - (n - 1) / 2) * .6 - .12, -.68 + (i % 2) * .16, z + .14, .07))
    tubo([(0, 0, 1.0), (.1, 0, 1.5), (.4, 0, 1.85)], .11, M); hoja(-.55, 1.35, 0, 25, 1.2); hoja(.75, 1.4, 0, -25, 1)
def raja(r, c, e, y=.7):
    """media luna de sandía o de limón"""
    import bpy
    for k, (R1, col, h) in enumerate(((r, e, y), (r * .92, W, y + .06), (r * .84, c, y + .12))):
        o = cil(0, 0, r * .45, R1, h, col, .04, (90, 0, 0)); md = o.modifiers.new('c', 'BOOLEAN'); cu = caja(0, 0, r * .45 + 3, 9, 9, 6, None, .001); cu.hide_render = True; md.object = cu; md.operation = 'DIFFERENCE'
@d
def fo_sandia():
    raja(2.05, '#F2445A', '#2E8B3D')
    for x, z in ((-1.1, .45), (-.4, .5), (.4, .5), (1.1, .45), (-.75, -.1), (0, -.05), (.75, -.1), (-.3, -.55), (.35, -.55)): bola(x, -.44, z, .1, N, (.7, .5, 1.3))
@d
def fo_limon(): bola(0, 0, 0, 1.25, '#FFD83A', (1.25, 1, 1), (0, -20, 0)); bola(1.5, 0, .52, .32, '#FFD83A'); bola(-1.5, 0, -.52, .26, '#FFD83A'); brillo(-.55, -1.05, .55); hoja(1.5, 1.1, 0, -50, .9)
@d
def fo_platano():
    for k, y in ((0, 0), (1, -.4)): p = [(-1.65, y, .95 - k * .3), (-1.15, y, -.3 - k * .3), (.1, y, -.95 - k * .25), (1.35, y, -.35 - k * .2), (1.75, y, .55 - k * .1)]; tubo(p, .46, '#FFD02E' if k else '#F2BC14'); bola(-1.66, y, 1.15 - k * .3, .24, M); tubo([(1.75, y, .7 - k * .1), (1.8, y, 1.15 - k * .1)], .19, '#A8842A')
@d
def fo_tomate(): bola(0, 0, -.15, 1.5, '#E53B2E', (1.08, 1, .88)); [tubo([(0, -.05, 1.12), (math.cos(i * 1.26) * .5, math.sin(i * 1.26) * .5 - .05, 1.22), (math.cos(i * 1.26) * .95, math.sin(i * 1.26) * .85, .95)], .11, VH) for i in range(5)]; tubo([(0, 0, 1.12), (.08, 0, 1.6)], .11, VH); brillo(-.8, -1.12, .4)
@d
def fo_zanahoria():
    for i in range(9): t = i / 8; cil(1.35 - t * 2.75, -.05, .75 - t * 1.75, .62 - t * .5, .5, '#FF7E21', .12, (0, 57, 0), r2=.68 - t * .5)
    for x, z, y in ((1.0, .1, -.5), (.2, .25, -.5), (-.35, -.6, -.4)): tubo([(x - .15, y - .08, z - .1), (x + .12, y - .08, z + .12)], .04, '#D65F0C')
    for a in (-22, 0, 22, 40): r = math.radians(a + 32); tubo([(1.45, 0, .85), (1.45 + math.cos(r) * .5, 0, .85 + math.sin(r) * .55), (1.45 + math.cos(r) * 1.0, .05, .85 + math.sin(r) * 1.15)], .13, VH)
@d
def fo_lechuga():
    bola(0, .1, -.2, 1.25, '#9BD65A')
    for i, (x, z, g, c) in enumerate(((-1.0, .1, 20, VH), (1.0, .1, -20, VH), (-.6, .75, 12, '#6FCB4A'), (.6, .75, -12, '#6FCB4A'), (0, .95, 0, '#7FD455'), (-.75, -.7, 40, '#7FD455'), (.75, -.7, -40, '#7FD455'), (0, -.55, 0, '#A9E36C'))): bola(x, -.35 - .09 * i, z, .95, c, (.85, .32, 1.05), (0, g, 0)); tubo([(x * .55, -.72 - .09 * i, z - .8), (x, -.7 - .09 * i, z + .3)], .06, '#E3F7C0')
@d
def fo_patata(): bola(.35, .3, .1, 1.25, '#C98F4B', (1.25, 1, .95), (0, -20, 0)); bola(-.6, -.6, -.6, 1.0, '#D9A35F', (1.25, 1, .9), (0, 15, 0)); [bola(x, y, z, .09, '#8A5A2A', (1.3, .4, .7)) for x, y, z in ((-1.0, -1.45, -.4), (-.3, -1.55, -.75), (.9, -.85, .5), (.3, -.85, .75), (-.6, -1.5, -1.05))]
@d
def fo_cebolla(): bola(0, 0, -.25, 1.4, '#C4568A', (1.08, 1, .92)); cil(0, 0, 1.15, .6, .8, '#C4568A', .1, r2=.14); [tubo([(math.sin(a) * .2, -.15, 1.3), (math.sin(a) * 1.25, -math.cos(a) * 1.33, -.1), (math.sin(a) * .35, -.75, -1.4)], .035, '#F0B3CF') for a in (-.9, -.45, 0, .45, .9)]; [tubo([(x, 0, 1.5), (x * 2, 0, 2.0)], .06, '#E3C68A') for x in (-.08, .08)]; [tubo([(x, -.2, -1.45), (x * 1.6, -.2, -1.75)], .035, CRE) for x in (-.25, 0, .25)]
@d
def fo_brocoli():
    tubo([(0, 0, -1.6), (0, 0, -.6), (0, 0, .1)], .45, '#A6D66B'); [tubo([(0, 0, -.7), (s * .55, 0, -.2), (s * .9, 0, .15)], .28, '#A6D66B') for s in (-1, 1)]; random.seed(5)
    for x, z, r in ((-1.0, .5, .75), (1.0, .5, .75), (0, .95, .95), (-.5, 1.1, .6), (.5, 1.1, .6)):
        bola(x, 0, z, r, '#3E9E3A'); [bola(x + math.cos(i * 2.4) * r * .8 * math.sqrt((i + 1) / 16), -r * .75 + abs(i - 8) * .02, z + math.sin(i * 2.4) * r * .8 * math.sqrt((i + 1) / 16), .2, ('#4DB046', '#3E9E3A')[i % 2]) for i in range(16)]
@d
def fo_pan(): bola(0, 0, 0, 1.0, PAN, (2.0, .95, .85), (0, -12, 0)); [tubo([(x - .28, -.62, -.42 + x * .2), (x + .05, -.93, .1 + x * .2), (x + .35, -.55, .62 + x * .2)], .12, '#F7DBA5') for x in (-1.0, -.3, .4, 1.05)]
def bol(c, z=-.6): cil(0, 0, z, .85, 1.35, c, .12, r2=1.85); cil(0, 0, z + .72, 1.9, .16, c, .07); cil(0, 0, z - .78, .85, .2, c, .05)
@d
def fo_arroz():
    bol(B); bola(0, 0, .3, 1.6, W, (1, 1, .68)); random.seed(6)
    for i in range(130): a, t = random.uniform(0, 6.28), random.uniform(0, 1.35); bola(1.6 * math.sin(t) * math.cos(a), 1.6 * math.sin(t) * math.sin(a), .33 + 1.09 * math.cos(t), .1, '#FFFDF4', (1.7, .75, .75), (0, random.uniform(-80, 80), random.uniform(0, 180)))
@d
def fo_pasta():
    cil(0, 0, -1.0, 2.0, .25, W, .1); aro(0, 0, -.85, 1.95, .12, W); random.seed(9)
    for i in range(46): a = random.uniform(0, 6.28); q = random.uniform(.5, 1.45); h = 1.0 - q * .45; tubo([(q * math.cos(a + j * .8), q * math.sin(a + j * .8) * .9, -.8 + h * (1 + .25 * math.sin(j * 2 + i))) for j in range(5)], .075, ('#FFD978', '#F7C850')[i % 2])
    bola(0, 0, .3, .85, '#D9362B', (1.15, 1.1, .5)); [bola(x, y, .72, .28, '#8A4B2A') for x, y in ((-.4, -.3), (.35, -.35), (0, .3))]; hoja(.1, 1.02, -.3, 20, .6)
@d
def fo_huevo():
    [bola(x, -.1, z, r, W, (1, 1, .16)) for x, z, r in ((-.45, -.25, 1.5), (.7, -.25, 1.25), (.1, -.25, 1.6))]; bola(.1, -.55, -.25, 1.45, W, (1.1, 1, .16)); bola(.1, -.35, .05, .72, '#FFB81C', (1, 1, .72)); brillo(-.15, -.85, .42, .13)
@d
def fo_pollo():
    bola(-.35, 0, .3, 1.25, '#C9772F', (1.1, .95, 1), (0, -40, 0)); tubo([(-.1, 0, -.05), (.6, 0, -.75), (1.0, 0, -1.1)], .42, '#C9772F'); tubo([(1.0, 0, -1.1), (1.55, 0, -1.6)], .19, CRE); bola(1.72, 0, -1.55, .25, CRE); bola(1.5, 0, -1.8, .25, CRE); brillo(-.85, -.95, .85, .2)
@d
def fo_pescado():
    bola(-.2, 0, 0, 1.25, '#5FA8D9', (1.45, .6, .85)); bola(-.2, -.12, -.25, 1.18, '#DDF0FA', (1.4, .6, .65)); [bola(1.75, 0, s * .45, .55, '#3E82B8', (1.15, .35, .6), (0, s * -42, 0)) for s in (-1, 1)]; bola(-.1, 0, 1.0, .5, '#3E82B8', (1.4, .3, .6)); bola(-1.35, -.55, .22, .2, W, (1, .5, 1)); bola(-1.37, -.66, .22, .1, N); tubo([(-.75, -.68, .5), (-.6, -.76, 0), (-.75, -.68, -.5)], .05, '#3E82B8')
@d
def fo_queso():
    import bpy
    me = bpy.data.meshes.new('q'); v = [(-1.7, .9, -.8), (1.7, .5, -.8), (.2, -1.3, -.8)]; v += [(x, y, .55) for x, y, _ in v]; me.from_pydata(v, [], [(2, 1, 0), (3, 4, 5), (0, 1, 4, 3), (1, 2, 5, 4), (2, 0, 3, 5)]); o = bpy.data.objects.new('q', me); bpy.context.collection.objects.link(o); m = o.modifiers.new('b', 'BEVEL'); m.width = .12; m.segments = 5; o.data.materials.append(mat('#FFC933'))
    for x, z, r in ((-1.1, -.15, .26), (-.55, -.5, .17), (-.35, .12, .2), (.75, -.1, .25), (1.2, -.45, .15)): y = (-.25 - (x + .75) * 1.158) if x < .2 else (-1.3 + (x - .2) * 1.2); bola(x, y, z, r, '#E8A400', (1, .6, 1))
@d
def fo_sopa(): bol('#FF8A3D'); cil(0, 0, .2, 1.7, .1, '#F2B63D', .03); [bola(x, y, .28, .2, c, (1, 1, .5)) for x, y, c in ((-.7, -.4, '#FF7E21'), (.3, -.8, VH), (.8, .1, '#FF7E21'), (-.2, .4, VH), (-1.1, .3, '#E53B2E'), (.1, -.1, '#E53B2E'))]; [tubo([(x, .3, .75), (x + .18, .3, 1.1), (x - .1, .3, 1.45), (x + .1, .3, 1.8)], .08, W, luz=.2) for x in (-.5, .1, .7)]
@d
def fo_hamburguesa():
    cil(0, 0, -1.0, 1.55, .5, PAN, .2); cil(0, 0, -.6, 1.6, .38, '#7A3F20', .16); caja(0, 0, -.33, 2.5, 2.5, .1, Y, .03, (0, 0, 45)); [bola(1.45 * math.cos(i * .45), 1.45 * math.sin(i * .45), -.16, .32, VH, (1, 1, .4)) for i in range(14)]; cil(0, 0, .02, 1.45, .2, '#E53B2E', .08); bola(0, 0, .18, 1.6, PAN, (1, 1, .75)); cil(0, 0, .12, 1.57, .2, PAN, .08)
    for i in range(16): a = i * 2.4; t = .25 + (i % 5) * .19; bola(1.6 * math.sin(t) * math.cos(a), 1.6 * math.sin(t) * math.sin(a), .2 + 1.2 * math.cos(t), .08, CRE, (1, .8, .5))
@d
def fo_pizza():
    import bpy
    me = bpy.data.meshes.new('p'); v = [(-1.55, -.1, 1.25), (1.55, -.1, 1.25), (0, -.1, -1.9)]; v += [(x, .18, z) for x, _, z in v]; me.from_pydata(v, [], [(0, 1, 2), (5, 4, 3), (0, 3, 4, 1), (1, 4, 5, 2), (2, 5, 3, 0)]); o = bpy.data.objects.new('p', me); bpy.context.collection.objects.link(o); m = o.modifiers.new('b', 'BEVEL'); m.width = .1; m.segments = 5; o.data.materials.append(mat('#FFD25A'))
    tubo([(-1.6, 0, 1.3), (0, 0, 1.55), (1.6, 0, 1.3)], .33, PAN); [cil(x, -.2, z, .36, .1, '#D9362B', .04, (90, 0, 0)) for x, z in ((-.7, .7), (.65, .75), (-.05, -.15), (.1, -1.0))]; [bola(x, -.2, z, .13, c, (1, .5, 1)) for x, z, c in ((0, .8, N), (-.55, -.1, VH), (.5, .05, VH), (.2, -.55, N))]; tubo([(-.4, -.05, -.95), (-.42, -.05, -1.4)], .1, '#FFD25A')
@d
def fo_ensalada():
    bol(W); random.seed(3); [bola(random.uniform(-1.3, 1.3), random.uniform(-1.1, 1.0), .35 + random.uniform(0, .45), .55, (VH, '#8FD95A', '#6FCB4A')[i % 3], (1.1, .8, .5), (random.uniform(-40, 40), random.uniform(-40, 40), 0)) for i in range(20)]
    [bola(x, y, z, .33, '#E53B2E') for x, y, z in ((-.9, -.9, .65), (.5, -1.0, .75), (1.1, -.2, .8))]; [cil(x, y, z, .36, .1, '#C8EE9A', .04, (60, g, 0)) for x, y, z, g in ((-.2, -1.05, .8, 20), (.1, -.3, 1.15, -20))]
@d
def fo_helado():
    cil(0, 0, -1.05, .1, 1.9, PAN, .03, r2=.82); [tubo([(-.62 + i * .28, -.62, -.25), (-.3 + i * .15, -.5, -1.0)], .035, '#B8752F') for i in range(5)]; bola(-.45, 0, .3, .8, K); bola(.45, 0, .3, .8, CRE); bola(0, -.1, 1.15, .82, '#7A4526'); bola(0, -.1, 2.05, .22, R); tubo([(0, -.1, 2.2), (.2, -.1, 2.5)], .04, VH)
@d
def fo_chocolate():
    caja(0, 0, 0, 2.5, .4, 3.3, '#5A2F1A', .12, (0, 12, 0))
    for i in range(3):
        for j in range(4):
            x, z = (i - 1) * .78, (j - 1.5) * .78; a = math.radians(12); caja(x * math.cos(a) + z * math.sin(a), -.25, -x * math.sin(a) + z * math.cos(a), .66, .25, .66, '#7A4526', .1, (0, 12, 0))
    caja(-.33, -.12, -1.12, 2.7, .62, 1.3, R, .1, (0, 12, 0)); caja(-.33, -.14, -1.12, 2.74, .64, .3, Y, .04, (0, 12, 0))
@d
def fo_galleta():
    cil(.45, .35, .35, 1.3, .32, '#C98A45', .13, (78, 0, 0)); cil(-.35, -.3, -.3, 1.45, .35, '#DCA25C', .15, (78, 0, 0)); [bola(-.35 + x, -.52 - z * .2, -.3 + z, .19, '#5A2F1A', (1, .6, 1)) for x, z in ((-.7, .4), (0, .8), (.65, .35), (-.2, .05), (.45, -.45), (-.6, -.55), (.05, -.95))]
@d
def fo_patatas():
    random.seed(4); [caja((i % 7 - 3) * .33, (i // 7) * .3 - .15, .75 + random.uniform(-.25, .45), .24, .24, 2.0, ('#FFD65A', '#F7C43A')[i % 2], .05, (random.uniform(-6, 6), (i % 7 - 3) * 5, 0)) for i in range(21)]
    cil(0, 0, -.75, .95, 1.9, R, .08, r2=1.4).scale = (1, .55, 1); [caja(x, -.62 - .02 * abs(x), -.75, .22, .12, 1.8, W, .04, (-9, x * 12, 0)) for x in (-.62, 0, .62)]
def vaso(c, z=.55):
    h = 1.85 + z * .7; cil(0, 0, -1.7 + h / 2, 1.03, h, c, .1, r2=1.03 + .25 * h / 3); cil(0, 0, -.2, 1.0, 3.0, '#DFF2FF', .1, r2=1.25, vidrio=True)
@d
def fo_agua(): vaso('#6CB8F5'); [caja(x, -.1, z, .5, .5, .5, '#D6EFFF', .1, (20, g, 0)) for x, z, g in ((-.4, .6, 20), (.4, .7, -25))]; brillo(-.75, -1.0, .4, .12)
@d
def fo_leche(): vaso('#FFFFFF', .9); aro(0, 0, .72, 1.1, .05, '#DCE6F0')
@d
def fo_zumo(): vaso('#FF8A14', .9); tubo([(.3, 0, -.6), (.6, 0, 1.6), (1.1, 0, 2.05)], .12, R); cil(-1.0, -.35, 1.25, .62, .16, '#FF8A1E', .05, (80, 0, 0)); cil(-1.0, -.45, 1.25, .52, .08, '#FFD08A', .03, (80, 0, 0))
# ── el restaurante
def _carta(llena):
    caja(0, .1, 0, 3.0, .3, 3.9, '#8E2F3A', .15); caja(0, -.08, 0, 2.6, .14, 3.5, CRE, .06); texto('LA CARTA', 0, -.18, 1.3, .48, R, .02); caja(0, -.17, .95, 1.8, .05, .06, Y, .02)
    if llena:
        for i, c in enumerate((R, '#FF8A1E', VH, '#7B3FC4')): z = .45 - i * .55; bola(-.85, -.25, z, .2, c, (1, .5, 1)); caja(.2, -.17, z, 1.5, .05, .13, N, .05)
    else: texto('?', 0, -.18, -.5, 1.9, '#D8C9A8', .02)
@d
def carta_vacia(): _carta(False)
@d
def carta_llena(): _carta(True)
def silla(x, z=0, c=B, y=0): caja(x, y + .35, z + .35, 1.1, .2, 1.4, c, .12); caja(x, y, z - .45, 1.1, 1.0, .2, c, .08); [caja(x + s * .42, y - .3, z - 1.05, .16, .16, 1.1, M, .04) for s in (-1, 1)]
def plato(x, z, y=0, k=1): cil(x, y, z, .75 * k, .12, W, .05); cil(x, y, z + .07, .5 * k, .05, '#E6EDF5', .02)
@d
def mesa_uno(): silla(1.35, .1, R, .3); cil(-.45, 0, -.1, 1.5, .2, '#C98B4E', .08); cil(-.45, 0, -1.0, .18, 1.7, M); cil(-.45, 0, -1.8, .75, .16, M, .06); plato(-.45, .08, -.2); tubo([(-1.35, -.3, .08), (-1.35, -.9, .08)], .06, '#AEB9CC'); tubo([(.4, -.3, .08), (.4, -.9, .08)], .06, '#AEB9CC')
@d
def mesa_todos():
    for i, c in enumerate((R, Y, B, G, V)): silla(-2.6 + i * 1.3, .55, c, 1.0)
    caja(0, 0, -.1, 6.4, 1.8, .25, '#C98B4E', .1); [caja(x, -.5, -1.0, .25, .25, 1.6, M, .06) for x in (-2.9, 2.9)]; [plato(-2.4 + i * 1.2, .1, -.35, .75) for i in range(5)]; [bola(x, .2, .35, .3, c) for x, c in ((-1.8, R), (-.6, '#FF8A1E'), (.6, VH), (1.8, Y))]
@d
def plato_vacio(): cil(0, 0, -.2, 2.0, .2, W, .08); aro(0, 0, -.08, 1.9, .12, W); cil(0, 0, -.06, 1.25, .06, '#DDE6F0', .03)
@d
def bandeja(): cil(0, 0, 0, 2.3, .16, '#C9D3E3', .06); aro(0, 0, .08, 2.25, .11, '#AEB9CC')
def media(z, r, c):
    o = bola(0, 0, z, r, c, brillo=.15); m = o.modifiers.new('c', 'BOOLEAN'); q = caja(0, 0, z - 5, 9, 9, 10, None, .001); q.hide_render = True; m.object = q; m.operation = 'DIFFERENCE'
@d
def tapa(): cil(0, 0, -1.0, 2.1, .16, '#C9D3E3', .06); media(-.95, 1.75, '#DCE4F0'); cil(0, 0, -1.08, 2.15, .28, '#C9D3E3', .1); bola(0, 0, 1.0, .25, Y); brillo(-.8, -1.35, .1, .25)
@d
def olla(): cil(0, 0, -.45, 1.6, 1.9, R, .2); cil(0, 0, .52, 1.68, .18, '#AEB9CC', .06); cil(0, 0, .58, 1.5, .12, '#7ED957', .04); [tubo([(s * 1.55, 0, .1), (s * 2.05, 0, .1), (s * 2.05, 0, -.3), (s * 1.55, 0, -.3)], .13, N) for s in (-1, 1)]; [bola(x, -.3, .75, r, '#A9F07A') for x, r in ((-.7, .3), (.1, .4), (.8, .25))]; [bola(x, 0, z, r, '#D9FFC2') for x, z, r in ((-.4, 1.4, .18), (.4, 1.75, .13), (.0, 2.1, .09))]
@d
def campanilla(): cil(0, 0, -.95, 1.7, .4, N, .1); media(-.8, 1.4, Y); cil(0, 0, .6, .12, .3, N); bola(0, 0, .8, .24, N); brillo(-.6, -1.1, -.1, .2)
@d
def reserva(): caja(0, 0, -.2, 3.4, .25, 2.3, W, .12, (-8, 0, 0)); texto('RESERVADO', 0, -.24, .4, .47, R, .02, (82, 0, 0)); texto('1', 0, -.22, -.55, 1.15, N, .03, (82, 0, 0)); caja(0, .3, -1.4, 3.7, 1.0, .2, M, .08)
@d
def iman():
    tubo([(-1.05, 0, .9), (-1.05, 0, -.1), (-.75, 0, -1.05), (0, 0, -1.4), (.75, 0, -1.05), (1.05, 0, -.1), (1.05, 0, .9)], .42, R); [cil(x, 0, 1.15, .45, .75, '#E6EDF5', .06) for x in (-1.05, 1.05)]; [tubo([(x, 0, 1.75), (x + .14, 0, 1.95), (x - .1, 0, 2.1), (x + .04, 0, 2.3)], .06, Y, luz=.5) for x in (-1.05, 1.05)]
@d
def dentadura():
    for z, s in ((.62, 1), (-.62, -1)):
        [bola(1.35 * math.sin(a), -1.25 * math.cos(a) + .4, z + s * .12, .42, '#F06A8A', (1, .9, .75)) for a in [i * .3 for i in range(-5, 6)]]; [caja(1.35 * math.sin(a), -1.45 * math.cos(a) + .4, z - s * .22, .36, .26, .5, W, .1, (0, 0, math.degrees(a))) for a in [i * .29 for i in range(-4, 5)]]
    [bola(s * .42, -.95, 1.35, .34, W) for s in (-1, 1)]; [bola(s * .42 + .05, -1.24, 1.36, .16, N) for s in (-1, 1)]; [bola(s * .6, -.95, -1.45, .34, O, (1.1, 1.5, .55)) for s in (-1, 1)]; cil(1.75, .3, 0, .1, .6, Y, .03, (0, 90, 0)); aro(2.15, .3, .2, .2, .08, Y, (90, 0, 0)); aro(2.15, .3, -.2, .2, .08, Y, (90, 0, 0))
@d
def pajita():
    P = [(-.5, 0, -1.9), (-.1, 0, -.2), (.15, 0, .85), (.5, 0, 1.45), (1.4, 0, 1.6)]; tubo(P, .26, W); [aro(-.5 + k * .1, 0, -1.65 + k * .42, .24, .1, R, (0, 13, 0)) for k in range(6)]; bola(1.55, 0, 1.6, .17, N, (.5, 1, 1)); [bola(1.9 + k * .02, 0, 1.6 - k * .42, .16 - k * .02, '#6CB8F5', (1, 1, 1.25)) for k in range(1, 4)]
@d
def corazon(): bola(-.62, 0, .45, .85, '#F2334C'); bola(.62, 0, .45, .85, '#F2334C'); [bola(0, 0, .2 - i * .19, 1.18 - i * .135, '#F2334C', (1.08, .74, .8)) for i in range(9)]; brillo(-.8, -.72, .85, .2)
@d
def l_l2(): letra('L', Y)
def cocina(noche):
    p, p2, s1, mu = ('#2E3A66', '#273259', '#4A3D7A', '#5C4BA0') if noche else ('#DDF3EA', '#CFEBDF', '#E9B36B', '#7CCBB5')
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); [caja(-17 + (i % 14) * 2.6, 13.75, -4 + (i // 14) * 2.6, 2.5, .1, 2.5, p2 if (i + i // 14) % 2 else p, .06, brillo=.9) for i in range(98)]; caja(0, -2, -5.6, 50, 26, 1, s1, .1, brillo=.7)
    for s in (-1, 1):
        caja(s * 11.2, 6, -3.2, 6.6, 2.2, 4.2, mu, .2, brillo=.8); caja(s * 11.2, 5.6, -1.0, 7.0, 2.8, .35, CRE if not noche else '#C9BFF0', .1); [caja(s * 11.2 + k * 1.6, 4.85, -3.2, 2.7, .15, 3.4, mu, .12) for k in (-1, 1)]; [bola(s * 11.2 + k * .5, 4.65, -2.6, .16, Y) for k in (-1, 1)]
        caja(s * 11.2, 6, 3.0, 6.0, 1.7, .25, M, .08)
    cil(-11.6, 5, .05, 1.15, 1.6, R, .15); cil(-11.6, 5, .95, 1.2, .2, '#AEB9CC', .06); bola(-11.6, 5, 1.15, .2, N); [cil(-12.6 + i * 1.5, 5, 3.75, .5, 1.2, c, .1) for i, c in enumerate((Y, G, K))]; [cil(-12.6 + i * 1.5, 5, 4.4, .53, .22, W, .05) for i in range(3)]
    for i in range(3): bola(10.2 + i * 1.1, 5, -.3, .55, (R, '#FF8A1E', '#B9D13A')[i])
    [cil(9.6 + i * 1.6, 5, 3.4 + i * .1, .75, .25, W, .06, (75, 0, 0)) for i in range(3)]
    for i in range(14): x = -13 + i * 2; caja(x, 5, 7.1, 2.0, 2.4, .3, (G, W)[i % 2], .05, (-24, 0, 0)); cil(x, 3.9, 6.55, 1.0, .3, (G, W)[i % 2], .05, (90, 0, 0))
    for x in (-5, 0, 5): tubo([(x, 5, 7), (x, 5, 5.5)], .05, N); cil(x, 5, 5.2, .75, .6, R, .08, r2=.2); bola(x, 5, 4.9, .36, '#FFE9A0', luz=2.0 if noche else .8)
def todos():
    for p in POSES: yield 'mom-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'mom-{p}-b'
    yield from (*D, 'fondo-cocina-peque', 'fondo-cocina-teen')
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('mom-'): p = m[4:]; momo(p, ab); render(f, 460, 520, 5.5, (.1, 0, .1), 6, 8 if p in ('mal', 'duerme') else -8, ms)
        elif m.startswith('fondo'): cocina(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else:
            D[m](); a = {'mesa_todos': 7.2, 'mesa_uno': 4.9, 'fo_helado': 5.2, 'fo_uvas': 4.9, 'fo_zumo': 4.8, 'fo_patatas': 4.7, 'bandeja': 5, 'tapa': 4.8, 'olla': 5.0, 'campanilla': 4.4}.get(m, 4.5); inc = {'fo_huevo': 52, 'fo_pasta': 28, 'fo_sopa': 32, 'fo_ensalada': 26, 'fo_arroz': 20, 'plato_vacio': 40, 'bandeja': 22, 'fo_pizza': 8, 'fo_queso': 22, 'mesa_uno': 20, 'mesa_todos': 22, 'olla': 20}.get(m, 10)
            render(f, 420, 420, a, (0, 0, {'fo_helado': .2, 'fo_zumo': .25, 'olla': .3}.get(m, 0)), inc, 0 if m in ('fo_pizza', 'fo_sandia', 'fo_pescado', 'carta_vacia', 'carta_llena', 'reserva', 'bandeja', 'plato_vacio', 'mesa_todos') else -12, ms)
        print('hecho', n, flush=True)
