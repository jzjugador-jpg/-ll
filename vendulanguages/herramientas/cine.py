"""Las escenas de película: lo que pasa cuando una frase se cumple. Cada una es un decorado, unos muñecos (anima.py) y una función que los mueve fotograma a fotograma, a 12 por segundo.
Uso: python3 cine.py CARPETA escena i/n [--rapido] [--solo a,b,c]   →  CARPETA/escena/000.png …   (luego ffmpeg, ver LEEME)"""
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import kit, fondos as F, dibujos as M, escenas as ESC
from anima import Muneco
sua = lambda k: max(0, min(1, k)) ** 2 * (3 - 2 * max(0, min(1, k)))
tr = lambda i, a, b: max(0, min(1, (i - a) / (b - a)))                      # de 0 a 1 entre los fotogramas a y b
bote = lambda k, n=3: math.exp(-4 * k) * math.cos(k * n * math.pi * 2)       # rebote que se apaga
class St: pass
def grupo(f, *a, **kw):
    antes = set(bpy.data.objects); f(*a, **kw); e = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(e)
    for o in set(bpy.data.objects) - antes - {e}: o.parent = e
    e['obs'] = 1; return e
def ver(e, si):
    for o in e.children_recursive: o.hide_render = not si
def polvo(s, n, f, sem=3):
    """Partículas: f(i, azar) devuelve un objeto ya creado; cada una guarda su propio azar."""
    random.seed(sem); s.pt = []
    for i in range(n): r = [random.uniform(-1, 1) for _ in range(6)]; s.pt.append((f(i, r), r))
def hojas_de_puerta():
    e = bpy.data.objects.new('bis', None); bpy.context.collection.objects.link(e); e.location = (-1.16, 4.1, 0); bpy.context.view_layer.update()
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and abs(o.rotation_euler.z - math.radians(-112)) < .01: mw = o.matrix_world.copy(); o.parent = e; o.matrix_parent_inverse = e.matrix_world.inverted() if False else Matrix.Translation((1.16, -4.1, 0))
    return e
from mathutils import Matrix
def camara(c, loc, tgt): c.location = loc; c.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
def tiembla(i, a, f=.08): k = max(0, 1 - (i - a) / 7) if i >= a else 0; return (math.sin(i * 9.1) * f * k, math.cos(i * 7.3) * f * k)
A = {}
def esc(n, dec, col=(.28, .5, .6), fz=.35):
    def g(cls): A[cls.__name__] = (cls, n, dec, col, fz); return cls
    return g
SUELO = 1.8                                                                     # altura a la que un muñeco a media escala pisa el suelo
@esc(26, F.interior)
class gallina:
    """«I'm a chicken!» y lo es."""
    def __init__(s): s.w = Muneco('walt', ('', '-b', '-w')).pon(0, .9, SUELO); s.g = Muneco('gallina', ('', '-b')).pon(0, .9, 1.42); polvo(s, 26, lambda i, r: bola(0, 0, 0, .1, ('#FFF7E6', '#E3D3BC')[i % 2], (.55, .2, 1.5)))
    def mueve(s, i, c):
        K = 10; s.w.ver(i < K); s.g.ver(i >= K)
        if i < 4: s.w.pose(k='-b', hz=(8, -6, 6, -4)[i], al=20 + i * 8, ar=60)
        elif i < K: j = i - 4; s.w.pose(k='-w', rz=j * j * 16, sx=1 - j * .05, sz=1 + j * .05, al=70, ar=70, ab=20, gorro=j * .1, dz=j * .06)
        j = i - K; s.g.pose(k='-b' if j % 3 else '', rz=max(0, 60 - j * 30), sz=1 + .28 * bote(j / 12), sx=1 - .16 * bote(j / 12), dz=.5 * abs(math.sin(j * .9)) if j > 5 else 0, hz=(-14, 14)[j // 2 % 2] if j > 4 else 0, ry=(5, -5)[j // 2 % 2] if j > 5 else 0)
        for o, r in s.pt: t = max(0, j) / 12; o.hide_render = j < 0; o.location = (r[0] * 2.6 * t ** .5, .7 + r[1] * .6, 1.9 + (r[2] * .8 + 1.7) * t - 2.1 * t * t); o.rotation_euler = (r[3] * 5 * t + i, r[4] * 6 * t, r[5] * 4)
        x, z = tiembla(i, K); k = sua(tr(i, 0, 14)); camara(c, (x, -3.5 + .5 * k, 2.0 + z), (0, 1, 1.75))
@esc(26, F.puerta, (.3, .5, .6), .4)
class llave:
    """«I'm a key.» Entras en la cerradura, y la puerta ni se inmuta."""
    def __init__(s): s.y = Muneco('yo', ('', '-b', '-w')).pon(-.3, 1.4, SUELO); s.k = grupo(M.D['yo_key'][0], ''); [bola(1.0, 3.98, 2.05, .13, '#E0A92E', (1, .5, 1.3), brillo=.15), bola(1.0, 3.92, 2.0, .045, F.N)]; polvo(s, 18, lambda i, r: bola(0, 0, 0, .035, '#FFD78A', luz=6))
    def mueve(s, i, c):
        K = 8; s.y.ver(i < K); ver(s.k, i >= K)
        if i < K: s.y.pose(k='-b' if i < 3 else '-w', rz=0 if i < 3 else (i - 2) ** 2 * 14, sx=1 - max(0, i - 3) * .08, sz=1 + max(0, i - 3) * .07, dz=max(0, i - 3) * .09, al=30 + i * 10, ar=30 + i * 10, ab=34)
        v = sua(tr(i, 12, 17)); e = .5 - .14 * v; s.k.scale = (e, e, e); s.k.location = Vector((-.3, 1.4, 1.95 + .12 * math.sin(i))).lerp(Vector((1.0, 3.45, 2.05)), v)
        g = 0 if i < 18 else (0, 45, 90, 130, 90, 130, 95, 130)[min(7, i - 18)]; s.k.rotation_euler = (math.radians(-48 * v), math.radians(g), math.radians(max(0, 11 - i) * 60))
        for o, r in s.pt: t = max(0, i - (K if i < 18 else 18)) / 9; o.hide_render = i < K or t > 1; b = (-.3, 1.2, 1.9) if i < 18 else (1.0, 3.3, 2.05); o.location = (b[0] + r[0] * 1.5 * t, b[1] - abs(r[1]) * .5 * t, b[2] + r[2] * 1.5 * t - t * t * .6)
        x, z = tiembla(i, 19, .05); k = sua(tr(i, 11, 19)); camara(c, Vector((x, -3.6, 2.2 + z)).lerp(Vector((.7 + x, .2, 2.25 + z)), k), Vector((0, 2, 2.0)).lerp(Vector((.75, 4, 2.15)), k))
@esc(28, F.interior, (.1, .2, .3), .1)
class sol:
    """«I'm the sun.» Enciendes el local entero."""
    def __init__(s):
        s.l = [(o, o.data.energy) for o in bpy.data.objects if o.type == 'LIGHT']; s.y = Muneco('yo', ('', '-b', '-w')).pon(0, .9, SUELO); s.s = grupo(M.D['yo_sun'][0], ''); s.p = ESC.luzp(0, 1.9, 4.0, 1, (1, .74, .34), .9)
        s.wa = Muneco('walt', ('', '-w')).pon(-1.3, 2.6, 1.55, .36, 12); s.d = Muneco('dot', ('', '-w')).pon(1.3, 2.6, 1.55, .36, -12); s.em = [m for m in bpy.data.materials if m.use_nodes and m.node_tree.nodes.get('Principled BSDF') and m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value > 4]; s.e0 = [m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value for m in s.em]
    def mueve(s, i, c):
        K = 11; on = 0 if i < K else min(1, .25 + (i - K) * .15); s.y.ver(i < K); ver(s.s, i >= K); m = [.05, .16, .05, .05, .13, .05][i % 6] if i < K else .05 + .95 * on
        for o, e in s.l: o.data.energy = e * m
        for a, e in zip(s.em, s.e0): a.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value = e * m
        s.p.data.energy = 30 if i < K else 60 + 900 * on; w = bpy.context.scene.world.node_tree.nodes['Background'].inputs; w[0].default_value = (.1 + .9 * on, .2 + .42 * on, .3 - .0 * on, 1); w[1].default_value = .12 + .5 * on
        s.y.pose(k='-w' if i > 4 else '-b', sz=(1, 1, 1, 1, 1, .92, .86, .84, 1.05, 1.15, 1.2)[min(i, 10)], sx=(1, 1, 1, 1, 1, 1.05, 1.1, 1.12, .96, .9, .86)[min(i, 10)], dz=(0, 0, 0, 0, 0, 0, 0, 0, .4, .8, 1.1)[min(i, 10)], al=20 if i < 8 else 120, ar=20 if i < 8 else 120, ab=34, hz=(6, -6)[i // 2 % 2] if i < 5 else 0)
        j = max(0, i - K); e = .5 * (1 + .5 * math.exp(-j * .5) * math.cos(j * 1.6)) if i >= K else .1; s.s.scale = (e, e, e); s.s.location = (0, .9, 2.45 + .1 * math.sin(i * .7)); s.s.rotation_euler = (0, math.radians(8 * math.sin(i * .6)), 0)
        for q, d in ((s.wa, 0), (s.d, 1)): q.pose(k='-w' if i > K else '', al=100 if i > K + d else 0, ar=100 if i > K + d and q.n != 'dot' else 0, ab=-10, rx=6 if i > K else 0, dz=.12 * abs(math.sin(i * 1.2)) if i > K else 0)
        x, z = tiembla(i, K, .1); k = sua(tr(i, 8, 14)); camara(c, (x, -2.6 - .9 * k, 2.1 + z), (0, 1, 2.05))
def cae(quien, qa='walt', qb='dot', y=2.3, ex=1.42, nom='cae_'):
    class _c:
        """El pedido llega. Por el techo."""
        def __init__(s): s.o = Muneco(quien, ('', '-b')).pon(0, 1.3, 1.6, .62); caja_ = F.caja; s.me = grupo(lambda: (caja_(0, .9, 1.0, 3.0, 1.5, .12, '#F3EBD8', .05, brillo=.15), caja_(0, .9, 1.0, 3.06, 1.55, .07, F.CROMO, .02, brillo=.1), cil(0, .9, .5, .11, 1, F.CROMO, .01, brillo=.12))); s.pl = [grupo(f, '') for f in (M.coffee, M.ketchup, M.plate)]; s.wa = Muneco(qa, ('', '-w')).pon(-ex, y, 1.5, .4, 18); s.d = Muneco(qb, ('', '-w')).pon(ex, y, 1.5, .4, -18); polvo(s, 22, lambda i, r: bola(0, 0, 0, .09 + .06 * abs(r[5]), '#D8CDB4', (1, 1, .8)))
        def mueve(s, i, c):
            K = 9; h = 1.62 if quien != 'horse' else 1.95; z0 = 1.06 + h * .62; k = tr(i, 5, K); j = i - K; z = z0 + 5.5 * (1 - k * k) if i < K else z0 + .35 * abs(math.sin(min(j, 6) * math.pi / 3)) * math.exp(-j * .35); s.o.raiz.location.z = z; s.o.ver(i >= 4)
            s.o.pose(k='-b' if j > 12 else '', sz=1.18 if i < K else 1 - .34 * bote(j / 9, 1.6), sx=.92 if i < K else 1 + .2 * bote(j / 9, 1.6), ry=0 if j < 8 else 4 * math.sin(j * .8), al=60 if j > 11 else 90 if i < K else 0, ar=60 if j > 11 and j % 4 < 2 else 90 if i < K else 0, ab=10)
            s.me.location.z = -.1 * max(0, bote(max(0, j) / 8, 2)) if j >= 0 else 0
            for n, (g, x, y, e) in enumerate(zip(s.pl, (-1.15, 1.2, .72), (.5, .5, .35), (.22, .2, .2))): t = max(0, j) / 11; v = 2.0 + n * .4; zz = max(0, v * t * 2 - 4.2 * t * t) if j >= 0 else 0; g.scale = (e, e, e); g.location = (x + (x * .35 * min(t * 2, 1) if j > 0 else 0), y, 1.06 + e * 1.25 + zz); g.rotation_euler = (0, math.radians(90 * t * 4 if zz > .02 else 0), 0)
            for q in (s.wa, s.d): a = i > K; q.pose(k='-w' if a else '', dz=.5 * abs(math.sin((j) * .75)) * math.exp(-j * .08) if a else 0, al=105 if a else 0, ar=105 if a and q.n != 'dot' else 0, ab=16, hx=-14 if 3 < i <= K else 0, gorro=max(0, .8 - abs(j - 3) * .2) if a else 0)
            for o, r in s.pt: t = max(0, j) / 13; o.hide_render = j < 0 or t > 1; a = r[0] * 3.14; o.location = (math.cos(a) * 2.2 * t ** .5, .8 + math.sin(a) * .7 * t, 1.1 + abs(r[2]) * .8 * t); q = max(.05, 1 - t); o.scale = (q * 1.4, q * 1.4, q)
            x, zz = tiembla(i, K, .16); camara(c, (x, -3.7, 2.35 + zz), (0, 1, 2.05))
    _c.__name__ = nom + quien; return _c
for _q in ('moon', 'horse', 'sandwich'): esc(26, F.interior)(cae(_q))
def ventisca(s, c_, n=70, r0=.03): polvo(s, n, lambda i, r: bola(0, 0, 0, r0 + abs(r[5]) * .045, c_, luz=.6))
@esc(28, lambda: F.puerta('alaska'), (.3, .5, .6), .4)
class alaska:
    """«I'm from Alaska.» Se abre la puerta y entra Alaska."""
    def __init__(s): s.h = hojas_de_puerta(); s.w = Muneco('walt', ('', '-b', '-w')).pon(-.15, .9, SUELO); ventisca(s, '#FFFFFF', 90); s.l = ESC.luzp(0, 3.0, 2.6, 1, (.5, .8, 1), .5); s.ta = F.caja(0, 4.24, 2.4, 2.36, .02, 4.7, '#0E2A33', 0); s.ch = [cil(-.15 + (q - 2) * .13, .42, 2.02 - abs(q - 2) * .02, .035, .3, '#CFEFFF', .005, (180, 0, 0), .003, brillo=.05) for q in range(5)]
    def mueve(s, i, c):
        K = 5; k = 0 if i < K else min(1.12, (i - K + 1) * .32); g = math.radians(112 - 112 * k + (8 * bote((i - K) / 12) if i > K + 2 else 0)); s.h.rotation_euler = (0, 0, g); s.ta.hide_render = i >= K; s.l.data.energy = 5 if i < K else 420
        t = i - K; frio = tr(i, 13, 21); s.w.pose(k='' if i < 3 else '-w', rz=0, rx=0 if t < 0 else -16 * math.exp(-t * .12), dz=.25 * math.exp(-t * .4) if t >= 0 else 0, al=0 if t < 0 else 95 - 60 * frio, ar=0 if t < 0 else 95 - 60 * frio, ab=20 - 40 * frio, gorro=(min(1.6, t * .4) if t < 6 else max(.1, 1.6 - (t - 6) * .3)) if t >= 0 else 0, ry=(0 if t < 0 else 4 * math.sin(i * 2.6) * (1 + frio)), dx=(.05 * (-1) ** i if frio > .3 else 0), hz=0 if t < 0 else 6 * math.sin(i * 3))
        for q in s.ch: q.hide_render = frio < .5
        for o, r in s.pt:
            o.hide_render = t < 0; p = ((t / 9 + (r[3] + 1) / 2) % 1); o.location = (r[0] * (.9 + 2.2 * p) + .3 * math.sin(p * 9 + r[1] * 5), 4.4 - 6.5 * p, 2.3 + r[2] * 2.0 + .3 * math.cos(p * 7 + r[4] * 5))
        x, z = tiembla(i, K, .07); camara(c, (x, -3.9 + .5 * sua(tr(i, 5, 20)), 2.2 + z), (0, 2, 2.05))
@esc(30, F.barra, (.3, .5, .6), .4)
class panquecas:
    """«I want a million pancakes!» Pues toma."""
    def __init__(s): s.w = Muneco('walt', ('', '-b', '-w')).pon(0, .15, SUELO); polvo(s, 74, lambda i, r: cil(0, 0, 0, .46 + .1 * r[5], .16, ('#D99A4A', '#E3A857', '#C98A3E')[i % 3], .06), 8); s.mt = F.caja(0, 0, -9, .22, .22, .09, '#FFDF6B', .03)
    def mueve(s, i, c):
        n = len(s.pt); tapa = tr(i, 10, 24); s.w.pose(k='-b' if i < 6 or i % 5 == 0 else '-w', al=130 if i < 6 else 100, ar=130 if i < 6 else 105, ab=16, hx=-12 if 5 < i < 11 else 0, sz=1 - .1 * tapa, dz=-.7 * tapa, ry=5 * math.sin(i * 1.4), gorro=.3 * max(0, bote((i - 9) / 9)) if i > 8 else 0)
        for q, (o, r) in enumerate(s.pt):
            t0 = 5 + q * .27; capa = q / n; a = q * 2.4; ra = (.75 + .95 * abs(r[1])) * (1.05 - .45 * capa); zf = .1 + capa * 1.75 + .05 * r[2]; x, y = ra * math.cos(a), .1 + ra * .55 * math.sin(a) - (.15 if q % 3 == 0 else 0); k = tr(i, t0, t0 + 4); z = zf + 5.5 * (1 - k * k); o.location = (x, y, z); o.hide_render = i < t0 - .1; v = 1 - k; o.rotation_euler = (r[3] * 3 * v + r[3] * .18, r[4] * 3 * v + r[4] * .18, 0)
        f = i >= 27; s.mt.location = (0, .05, s.w.raiz.location.z + (1.72 if f else 1.72 + (27 - i) * .8) * .75 + .1) if i > 22 else (0, 0, -9)
        x, z = tiembla(i, 8, .06); x += .035 * math.sin(i * 5) if i > 9 else 0; camara(c, (x, -4.6, 2.0 + z), (0, 1, 1.75))
@esc(28, ESC.reloj, (.28, .5, .6), .5)
class despierta:
    """TICK, TOCK: el reloj se despereza y dan las 3:08."""
    def __init__(s):
        N_, W_ = F.N, F.W; s.h = grupo(lambda: (F.caja(0, 0, .5, .13, .05, 1.1, N_, .05), bola(0, 0, 1.05, .1, N_, (1, .4, 1.4)))); s.m = grupo(lambda: (F.caja(0, 0, .72, .09, .05, 1.55, N_, .04), bola(0, 0, 1.5, .07, N_, (1, .4, 1.6)))); s.h.location = (0, 3.62, 2.7); s.m.location = (0, 3.55, 2.7); cil(0, 3.5, 2.7, .13, .1, F.ROJO, .03, (90, 0, 0)); s.o = {}
        for k, ab in (('c', 0), ('m', .5), ('a', 1)):
            def ojo():
                for q in (-1, 1):
                    x = q * .6; bola(x, 3.6, 3.32, .3, W_, (1, .3, 1.05), brillo=.15)
                    if ab: bola(x + .03, 3.5, 3.3, .15, '#2F6F5B', (1, .3, 1)); bola(x + .03, 3.46, 3.3, .08, N_, (1, .3, 1)); bola(x - .05, 3.43, 3.38, .035, W_, luz=1)
                    if ab < 1: bola(x, 3.56, 3.32 + (.14 if ab else 0), .33, '#B8372A', (1.02, .36, 1.05 if not ab else .62)); tubo([(x - .26, 3.42, 3.24 + ab * .1), (x, 3.38, 3.16 + ab * .1), (x + .26, 3.42, 3.24 + ab * .1)], .03, '#5A1A1C')
                if k == 'c': tubo([(-.16, 3.5, 1.75), (0, 3.48, 1.7), (.16, 3.5, 1.75)], .035, '#8E2F2B')
                elif k == 'm': bola(0, 3.56, 1.68, .33, '#5A1A1C', (.85, .3, 1.15)); bola(0, 3.5, 1.52, .18, '#E8706B', (1.1, .3, .7))
                else: tubo([(-.45, 3.5, 1.85), (-.2, 3.47, 1.66), (.2, 3.47, 1.66), (.45, 3.5, 1.85)], .045, '#8E2F2B')
            s.o[k] = grupo(ojo)
        s.to = [o for o in bpy.data.objects if o.parent is None and o.type in ('MESH', 'FONT') and o.location.y < 4.15] ; s.r = bpy.data.objects.new('r', None); bpy.context.collection.objects.link(s.r); s.r.location = (0, 4, 2.7)
        for o in s.to + [s.h, s.m, *s.o.values()]: o.parent = s.r; o.matrix_parent_inverse = Matrix.Translation((0, -4, -2.7))
        polvo(s, 20, lambda i, r: bola(0, 0, 0, .06, ('#F2B632', '#FF5B45', '#8FD0BF')[i % 3], luz=2))
    def mueve(s, i, c):
        K = 17; q = 'c' if i < 8 else 'm' if i < K else 'a'
        for k, e in s.o.items(): ver(e, k == q)
        mi = 7 if i < K else 8; g = 42 if i < K else 48 + 9 * bote((i - K) / 8, 2.5); g += (0 if i < 8 or i >= K else 2.2 * (-1) ** i); s.m.rotation_euler = (0, math.radians(g), 0); s.h.rotation_euler = (0, math.radians(93.5 + mi * .5), 0)
        b = sua(tr(i, 7, 13)) * (1 - sua(tr(i, 14, K))); res = .012 * math.sin(i * .8) if i < 8 else 0; j = i - K; p = .16 * bote(j / 9, 2) if j >= 0 else 0; s.r.scale = (1 + res - .05 * b + p, 1, 1 + res + .09 * b + p); s.r.rotation_euler = (0, math.radians(5 * b + (9 * bote(j / 11, 3) if j >= 0 else 0)), 0)
        for o, r in s.pt: t = max(0, j) / 10; o.hide_render = j < 0; a = r[0] * 3.14; o.location = (math.cos(a) * (2.0 + 1.6 * t), 3.4, 2.7 + math.sin(a) * (2.0 + 1.6 * t) - t * t * .6); o.scale = [max(.05, 1 - t * .7)] * 3
        x, z = tiembla(i, K, .07); k = sua(tr(i, 0, 16)); camara(c, (x, -4.3 + .7 * k, 2.7 + z), (0, 4, 2.7))
@esc(32, lambda: F.puerta('ohio'), (.3, .5, .6), .45)
class ohio:
    """June por fin cruza la puerta."""
    def __init__(s): s.h = hojas_de_puerta(); s.j = Muneco('june', ('', '-b')).pon(-.2, 1.0, SUELO); s.d = Muneco('dot', ('', '-b')).pon(-1.35, 1.3, SUELO, .46, 25); s.l = ESC.luzp(.2, 3.2, 2.6, 1, (1, .85, .55), .5)
    def mueve(s, i, c):
        k = sua(tr(i, 1, 8)); s.h.rotation_euler = (0, 0, math.radians(112 * (1 - k))); s.l.data.energy = 8 + 240 * k; p = tr(i, 9, 30); y = 1.0 + 9.5 * p ** 1.25; s.j.raiz.location = (-.2 + .32 * p, y, SUELO); s.j.raiz.rotation_euler = (0, 0, math.radians(180 * sua(tr(i, 7, 11))))
        paso = i - 9; s.j.pose(k='-b' if 3 < i < 7 else '', dz=.22 * abs(math.sin(paso * 1.25)) if paso > 0 else 0, ry=6 * math.sin(paso * 1.25) if paso > 0 else 0, sz=1, ar=0, al=70 + 30 * math.sin(i * 1.7) if i > 22 else 0, hz=0); s.d.pose(k='-b' if i % 6 < 3 and i > 12 else '', al=135 + 18 * math.sin(i * 1.6) if i > 11 else 0, ab=14, ry=3 * math.sin(i * .8))
        q = sua(tr(i, 8, 31)); camara(c, (0, -3.9 + 1.1 * q, 2.25), (0, 3, 2.1))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cine2.py')).read(), 'cine2.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'cine3.py')).read(), 'cine3.py', 'exec'))
if __name__ == '__main__':
    a = sys.argv[1:]; rap = '--rapido' in a; solo = [int(x) for x in a[a.index('--solo') + 1].split(',')] if '--solo' in a else None; out, n = os.path.abspath(a[0]), a[1]; i0, m = map(int, a[2].split('/')) if len(a) > 2 and '/' in a[2] else (0, 1)
    cls, tot, dec, col, fz = A[n]; sc, c = F.prepara('cine', dec, (0, -3.6, 2.2), (0, 1, 2), 34, col, fz, res=480, spp=4 if rap else 5); y = sc.cycles; y.max_bounces, y.diffuse_bounces, y.glossy_bounces, y.caustics_reflective, y.caustics_refractive = 3, 2, 2, False, False; sc.render.resolution_x, sc.render.resolution_y = (180, 240) if rap else (480, 640); sc.render.use_persistent_data = True; sc.render.image_settings.file_format = 'PNG'; os.makedirs(f'{out}/{n}', exist_ok=True); s = cls()
    for i in solo or range(i0, tot, m):
        f = f'{out}/{n}/{i:03d}.png'
        if os.path.exists(f) and not rap: continue
        s.mueve(i, c); sc.render.filepath = f; bpy.ops.render.render(write_still=True); print('fot', n, i, flush=True)
    print('hecho', n, i0, flush=True)
