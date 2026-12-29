"""Las viñetas de cine: decorado + personajes, con enfoque. Y las animaciones, fotograma a fotograma.
Uso: python3 escenas.py CARPETA [--rapido] nombre…   ·   animación: python3 escenas.py CARPETA v_camino i/n (luego ffmpeg, ver LEEME)"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _luz
import kit, fondos as F, dibujos as M
from fondos import ROJO, CREMA, MENTA, N, CROMO, W, tira, caja
P = '#DDEBD0'; kit.TX.update({'#B98A5E': 'madera'})
def pon(f, k, x, y, z, e=.5, giro=0, **kw):
    """Pone un personaje de dibujos.py dentro de un decorado."""
    antes = set(bpy.data.objects); f(k, **kw); em = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(em)
    for o in set(bpy.data.objects) - antes - {em}: o.parent = em
    em.location = (x, y, z); em.scale = (e, e, e); em.rotation_euler = (0, 0, math.radians(giro)); return em
def luzp(x, y, z, e, c, s=.2):
    d = bpy.data.lights.new('p', 'POINT'); d.energy = e; d.color = c; d.shadow_soft_size = s; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, y, z); return o
def cuenta(x, y, z, l, e=1, giro=0, tinta='#23413A', incl=0, sello=None):
    caja(x, y, z, 1.0 * e, .03, 1.35 * e, P, .01, (incl, giro, 0)); caja(x, y - .02, z + .56 * e, 1.0 * e, .02, .18 * e, ROJO, .005, (incl, giro, 0))
    for i, q in enumerate(l): texto(q, x, y - .035, z + (.28 - i * .28) * e, .2 * e, tinta, .002, (90 + incl, giro, 0))
    if sello: texto(sello, x, y - .05, z - .4 * e, .3 * e, ROJO, .003, (90, giro - 12, 0))
# ── las reglas del sitio, en neón ──
def regla():
    for i in range(-10, 11):
        for j in range(-6, 12): caja(i * .7, 4.2, j * .7, .66, .06, .66, ('#2E6E66', '#2A655E')[(i * 3 + j) % 4 == 0], .03, brillo=.15)
    caja(0, 4.05, 2.7, 5.2, .16, 3.3, '#1A1412', .3, brillo=.3)
    for s in (-1, 1): tira(0, 3.95, 2.7 + s * 1.5, 4.7, '#6FE0D0', (0, 90, 0), 5, .035); tira(s * 2.45, 3.95, 2.7, 2.7, '#6FE0D0', (0, 0, 0), 5, .035)
    texto('YOU SAY IT.', 0, 3.9, 3.25, .78, '#FFE9B8', .01, luz=4); texto('YOU GET IT.', 0, 3.9, 2.2, .78, '#FF5B45', .01, luz=5); luzp(0, 2.6, 2.2, 70, (1, .4, .3), .6); luzp(0, 2.6, 3.6, 60, (1, .8, .5), .6)
    for s in (-1, 1): [tubo([(s * 1.7, 4, 4.3), (s * 1.75, 3.9, 5.5), (s * 1.6, 3.9, 8)], .025, N)]
def reloj():
    for i in range(-8, 9): caja(i * .9, 4.3, 3, .88, .1, 12, CREMA, .03)
    cil(0, 4.0, 2.7, 2.15, .4, CROMO, .12, (90, 0, 0), brillo=.18); cil(0, 3.86, 2.7, 1.95, .2, '#FFF6E2', .03, (90, 0, 0)); aro(0, 3.74, 2.7, 1.98, .07, ROJO, (90, 0, 0), brillo=.2); aro(0, 3.9, 2.7, 2.35, .05, '#FF5B45', (90, 0, 0), luz=4)
    for i in range(60):
        a = i * math.pi / 30; g = i % 5 == 0; caja(1.76 * math.sin(a), 3.74, 2.7 + 1.76 * math.cos(a), .07 if g else .025, .03, .2 if g else .09, N, .005, (0, math.degrees(a), 0))
    for i in range(1, 13): a = i * math.pi / 6; texto(str(i), 1.42 * math.sin(a), 3.74, 2.7 + 1.42 * math.cos(a), .42, ROJO if i in (3, 9) else N, .005)
    texto('TABLE 9', 0, 3.74, 3.35, .22, '#8A4B28', .003)
# ── el sol que dejaste encendido ──
def sol():
    F.interior(); pon(M.sun, 1, 0, 3.3, 4.15, .62); luzp(0, 2.6, 3.4, 520, (1, .62, .22), .6)
    pon(M.walt, '-w', -1.42, 2.9, 1.62, .36, 14); pon(M.june, '', 1.45, 2.95, 1.62, .36, -14)
    for i in range(5): bola(-1.42 + (i - 2) * .17, 2.45, 2.0 + (i * 7 % 3) * .1, .035, '#9FDDF0', (1, 1, 1.5), brillo=.05)
# ── el riel de los pedidos ──
def cuentas():
    for i in range(-10, 11):
        for j in range(-6, 12): caja(i * .6, 4.4, j * .6, .57, .06, .57, ('#E9D9B8', '#DCCBA6')[(i * 7 + j * 3) % 5 == 0], .02, brillo=.2)
    caja(0, 4.0, 4.15, 9, .3, .22, CROMO, .06, brillo=.18); [bola(-4 + i * .5, 3.85, 4.12, .08, CROMO, brillo=.1) for i in range(17)]
    for x, l, g in ((-2.75, ('TABLE 7', 'coffee'), 3), (-1.62, ('TABLE 2', 'pancakes'), -2), (1.62, ('TABLE 5', 'water'), 2), (2.75, ('TABLE 1', 'a hat'), -3)): cuenta(x, 3.9, 3.2, l, .95, g, sello='PAID')
    cuenta(0, 3.55, 2.75, ('TABLE 9',), 1.55, -3, sello='OPEN'); caja(0, 3.48, 2.72, 1.15, .02, .34, '#8E1F16', .15, (0, 6, 0), brillo=.1); bola(.3, 3.47, 2.55, .13, '#8E1F16', (1, .2, 1.4), brillo=.1); caja(0, 3.52, 3.9, .3, .1, .42, ROJO, .05)
    luzp(0, 1.8, 3.2, 140, (1, .5, .35), .3); cil(3.3, 3.9, 1.1, .35, .7, CROMO, .05, brillo=.2); cil(-3.3, 3.9, 1.15, .3, .8, '#B8372A', .08); caja(0, 3.7, .62, 12, 1.6, .16, CROMO, .05, brillo=.2)
# ── la mesa de June ──
def mesa4(taza=True):
    F.interior()
    caja(0, 1.2, 1.06, 3.4, 2.0, .1, '#F3EBD8', .05, brillo=.2); caja(0, .18, 1.06, 3.5, .06, .16, CROMO, .02, brillo=.2)
    pon(M.coffee, '', -.62, .95, 1.42, .27)
    for i in range(7): a = i * .5 - .2; tubo([(-.62, .8, 1.62), (-.62 + .75 * math.cos(a), .85 + .2 * math.sin(a * 2), 1.62 + .55 * math.sin(a) - .3)], .006, W)
    for rr in (.28, .45, .62): tubo([(-.62 + rr * math.cos(i * .5 - .2), .84 + .2 * rr * math.sin((i * .5 - .2) * 2), 1.62 + (.55 * math.sin(i * .5 - .2) - .3) * rr / .75) for i in range(7)], .005, W)
    bola(-.2, .82, 1.72, .045, N); [tubo([(-.2, .82, 1.72), (-.2 + s * .09, .8, 1.76 + .02 * i), (-.2 + s * .12, .78, 1.68 + .05 * i)], .007, N) for s in (-1, 1) for i in range(3)]
    caja(.52, .8, 1.14, 1.25, .95, .04, '#E3D8BC', .01, (0, 0, -9)); texto('THE DAILY', .56, 1.1, 1.17, .2, N, .001, (0, 0, -9)); texto('1987', .5, .82, 1.17, .4, ROJO, .001, (0, 0, -9)); [caja(.46 - i * .012, .58 - i * .07, 1.165, .95, .02, .005, '#8A8270', .001, (0, 0, -9)) for i in range(4)]
    cil(1.35, 1.5, 1.32, .1, .42, ROJO, .04); luzp(0, .6, 3.4, 60, (1, .75, .45), .2)
# ── la carretera ──
def carro(x, y, giro=0):
    antes = set(bpy.data.objects); C = '#C9B489'
    caja(0, 0, .62, 3.6, 1.5, .5, C, .2, brillo=.25); caja(.2, 0, 1.1, 1.9, 1.3, .6, C, .25, brillo=.25); caja(.2, -.02, 1.12, 1.7, 1.33, .38, '#16242A', .12, brillo=.05); caja(.2, 0, 1.12, .1, 1.36, .5, C, .02); caja(-1.35, 0, 1.12, .95, 1.3, .06, C, .02, (0, -48, 0)); caja(-1.83, 0, .55, .12, 1.5, .16, CROMO, .05, brillo=.2); caja(1.83, 0, .55, .12, 1.5, .16, CROMO, .05, brillo=.2)
    for wx in (-1.1, 1.15):
        for s in (-1, 1): cil(wx, s * .72, .36, .36, .22, N, .06, (90, 0, 0)); cil(wx, s * .84, .36, .19, .04, CROMO, .02, (90, 0, 0), brillo=.2)
    for s in (-1, 1): bola(1.88, s * .55, .72, .1, '#FF5B45', luz=3); bola(-1.82, s * .5, .72, .13, '#7A725C')
    for i in range(6): bola(-1.15 + (i % 3) * .16 - i * .05, .1 * (i % 2), 1.55 + i * .3, .2 + i * .07, '#8FA3A6', (1, 1, .9), tx='tela')
    caja(-.6, -.76, .75, .5, .02, .03, CROMO, .005); em = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(em)
    for o in set(bpy.data.objects) - antes - {em}: o.parent = em
    em.location = (x, y, 0); em.rotation_euler = (0, 0, math.radians(giro)); return em
def camino(): F.exterior(); carro(-1.3, -6.4, 8); pon(M.yo, '', .95, -7.1, 1.0, .26, -20); luzp(-2.8, -8.5, 1.6, 40, (1, .7, .4), .3)
# ── el tablero del caso y la tele ──
def corcho():
    caja(0, 4.4, 2.7, 9, .1, 9, '#A8743F', 0, tx='tela')
    import random; random.seed(4)
    for i in range(420): r = random.uniform(.008, .03); bola(random.uniform(-3.6, 3.6), 4.34, random.uniform(-.9, 6.3), r, random.choice(('#8A5F38', '#C39360', '#5B3A22')), (1.4, .3, 1), (0, random.uniform(0, 180), 0))
    luzp(0, 1.5, 5.4, 190, (1, .8, .5), .4)
# ── lo que viene después: el motel ──
def motel():
    F.caja(0, 0, -.1, 60, 60, .2, '#17262A', 0); caja(0, 3, 1.4, 11, 2.5, 2.8, '#C98F7A', .1); caja(0, 2.6, 2.95, 11.6, 3.6, .25, '#2E6E66', .08)
    for i, x in enumerate((-4, -1.35, 1.35, 4)):
        on = i == 2; caja(x, 1.7, 1.05, .85, .08, 1.95, ROJO if on else '#5A3A36', .04); caja(x + .95, 1.7, 1.45, .8, .08, .85, '#FFCB78' if on else '#22343A', .04, luz=2 if on else 0); texto(('10', '11', '12', '13')[i], x, 1.6, 1.6, .34, '#FFE9B8', .01, luz=3 if on else .3); bola(x, 1.35, 2.55, .09, '#FFD78A', luz=8 if on else 1)
    luzp(1.35, .6, 2.3, 60, (1, .7, .4)); caja(-3.9, .2, 3.1, .16, .16, 6.2, CROMO, .03); caja(-3.3, .1, 5.5, 3.0, .25, 1.5, '#2F6F8F', .25); texto('MOTEL', -3.3, -.06, 5.7, .7, '#FFE9B8', .01, luz=4); texto('ROOM 12', -3.3, -.06, 5.1, .36, '#FF5B45', .01, luz=4)
    for i in range(70): bola(-12 + (i * 7.31) % 24, 14, 4 + (i * 3.77) % 10, .02 + (i % 5) * .007, '#FFFFFF', luz=6)
I = (.28, .5, .6)
E = {'s_regla': (regla, (0, -3.4, 2.7), (0, 4, 2.7), 40, I, .3), 's_reloj': (reloj, (0, -3.4, 2.7), (0, 4, 2.7), 42, I, .5), 's_sol': (sol, (0, -3.0, 2.8), (0, 4, 2.75), 34, (1, .55, .25), .4), 's_cuentas': (cuentas, (0, -3.2, 2.9), (0, 4, 2.75), 42, I, .4, 7.0),
     's_mesa4': (mesa4, (0, -2.5, 2.9), (0, 1.3, 1.5), 34, I, .35, 3.6, .5), 's_camino': (camino, (.2, -14.5, 1.9), (.2, 0, 3.1), 34, (.02, .07, .09), .4, 8.0, .6), 's_corcho': (corcho, (0, -3.4, 2.7), (0, 4, 2.7), 40, I, .3), 's_motel': (motel, (0, -10, 1.9), (0, 3, 3.0), 34, (.03, .06, .1), .5)}
# ── maquetas del mapa: una por unidad ──
def _rev(f): from color import revela; from PIL import Image; revela(Image.open(f), 'suave').save(f, quality=84, method=6)
def base(c): cil(0, 0, -.25, 3.1, .5, c, .12); cil(0, 0, -.55, 2.9, .3, '#3A2A20', .1)
def u1():
    base('#8C6A45'); caja(0, .2, .85, 3.4, 1.7, 1.5, '#2E6E66', .2, brillo=.25); caja(0, .2, 1.68, 3.7, 2.0, .2, CROMO, .09, brillo=.2); caja(0, -.68, .3, 3.42, .06, .3, ROJO, .03); tira(0, -.82, 1.56, 3.5, '#FF5B45', (0, 90, 0), 6, .04); [caja(x, -.67, .98, .72, .06, .7, '#FFCB78', .05, luz=2.4) for x in (-1.15, 1.15)]; caja(0, -.68, .75, .6, .08, 1.2, '#FFCB78', .04, luz=1.8)
    caja(1.95, -.9, 1.5, .1, .1, 3, CROMO, .02); caja(1.75, -.95, 2.85, 1.5, .16, .8, ROJO, .16); texto('9', 1.75, -1.06, 2.85, .75, '#FFE9B8', .01, luz=4); [tubo(p, .1, '#3E6B4A') for p in ([(-2.2, -.9, 0), (-2.2, -.9, 1.1)], [(-2.2, -.9, .5), (-2.5, -.9, .55), (-2.52, -.9, .9)])]
def u2():
    base('#5E5148'); caja(.1, .5, .75, 3.6, 1.2, 1.4, '#C98F7A', .08); caja(.1, .3, 1.5, 3.9, 1.8, .14, '#2E6E66', .05); [caja(-1.2 + i * 1.2, -.12, .6, .42, .06, 1.0, ROJO if i == 1 else '#5A3A36', .03) for i in range(3)]; [caja(-.7 + i * 1.2, -.12, .8, .4, .06, .45, '#FFCB78' if i == 1 else '#22343A', .02, luz=2 if i == 1 else 0) for i in range(3)]
    caja(-2.1, -.9, 1.4, .1, .1, 2.8, CROMO, .02); caja(-1.75, -.95, 2.6, 1.7, .16, .75, '#2F6F8F', .14); texto('MOTEL', -1.75, -1.06, 2.6, .42, '#FFE9B8', .01, luz=4)
def u3():
    base('#4E5A5E'); caja(0, -.6, .02, 5.2, .9, .05, '#23292C', .02); [caja(-2 + i * .8, -.6, .06, .4, .07, .02, W, .005) for i in range(6)]; cil(1.3, 1.1, 1.1, .32, 2.2, CREMA, .04, r2=.24); cil(1.3, 1.1, 2.4, .5, .5, '#16242A', .05, r2=.72, brillo=.05); cil(1.3, 1.1, 2.74, .74, .16, ROJO, .05); bola(1.3, 1.1, 3.0, .08, '#FF5B45', luz=8)
    caja(-1.0, 1.1, .5, 2.4, 1.0, 1.0, '#7C949A', .1); caja(-1.0, .58, .55, 2.0, .05, .5, '#FFCB78', .04, luz=1.8); a = -.4; bola(a, -.7, 1.15, .34, W, (3.4, 1, 1), (0, -12, 0)); caja(a, -.7, 1.1, .6, 2.6, .07, '#C9D2D0', .03, (0, -12, 8)); caja(a - .98, -.7, 1.25, .34, .07, .62, ROJO, .03, (0, -12, 0)); [bola(a - .5 + i * .3, -1.03, 1.12 + i * .064, .05, '#2F6F8F') for i in range(5)]
def u4():
    base('#54605A'); caja(0, .3, .85, 3.5, 1.9, 1.6, '#E9D9B8', .08); caja(0, -.68, .75, 2.9, .06, 1.0, '#BFE6C8', .04, luz=1.3); caja(0, -.72, 1.75, 3.6, .2, .5, '#3F8278', .06); texto('24 HOURS', 0, -.85, 1.75, .36, '#FFE9B8', .01, luz=4)
    [caja(-1.1 + i * .73, -.72, .55 + j * .3, .5, .05, .16, (ROJO, '#F2B632', '#2F6F8F')[(i + j) % 3], .03) for i in range(4) for j in range(3)]; caja(1.0, -1.7, .5, .8, .5, .42, CROMO, .05, brillo=.25); [cil(1.0 + s * .3, -1.7, .12, .1, .08, N, .02, (90, 0, 0)) for s in (-1, 1)]; tubo([(.6, -1.7, .7), (.35, -1.7, .95), (.35, -1.7, .95)], .04, ROJO); bola(1.0, -1.7, .82, .22, '#E0573E')
def u5():
    base('#33414A'); caja(0, 1.2, 1.7, 4.0, .2, 2.4, '#1A1412', .06); caja(0, 1.06, 1.7, 3.7, .04, 2.1, '#CFE3E8', .03, luz=1.5); bola(-.55, 1.0, 1.75, .5, '#2A2F33', (1, .1, 1.15)); bola(.55, 1.0, 1.75, .5, '#2A2F33', (1, .1, 1.15)); [caja(s * 1.6, 1.3, .4, .16, .16, 1.2, '#6E3A22', .02) for s in (-1, 1)]
    for x, y, c in ((-1.3, -.7, ROJO), (.2, -.7, '#F2B632'), (1.6, -.7, '#7CC4B0'), (-.6, -1.8, '#C9B489'), (.95, -1.8, '#2F6F8F')): caja(x, y, .3, .8, 1.1, .3, c, .12, brillo=.25); caja(x, y + .05, .55, .68, .6, .28, c, .12, brillo=.25); [bola(x + s * .28, y - .56, .32, .06, '#FF5B45', luz=4) for s in (-1, 1)]
UN = dict(u1=u1, u2=u2, u3=u3, u4=u4, u5=u5)
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'maquetas2.py')).read(), 'maquetas2.py', 'exec'))
exec(compile(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'maquetas3.py')).read(), 'maquetas3.py', 'exec'))
# ── animaciones: (decorado, fotogramas, función que mueve la cámara o las cosas) ──
def sua(k): return k * k * (3 - 2 * k)
def v_camino(i, n, sc, c): k = sua(i / (n - 1)); c.location = Vector((.2, -14.5, 1.9)).lerp(Vector((0, -5.4, 1.75)), k); t = Vector((.2, 0, 3.1)).lerp(Vector((0, 1, 1.75)), k); c.rotation_euler = (t - c.location).to_track_quat('-Z', 'Y').to_euler(); c.data.dof.use_dof = False
def v_dia(i, n, sc, c):
    k = sua(i / (n - 1)); b = sc.world.node_tree.nodes['Background']; mez = lambda a, z: tuple(p + (q - p) * k for p, q in zip(a, z)); b.inputs[0].default_value = (*mez((.03, .08, .12), (1, .58, .38)), 1); b.inputs[1].default_value = .4 + .6 * k
    for o in bpy.data.objects:
        if o.name.startswith('SOL'): o.location.z = -2.2 + 6.0 * k
        if o.type == 'LIGHT' and o.name.startswith('AMA'): o.data.energy = 6000 * k ** 1.5; o.location.z = 1 + 6 * k
        if o.name.startswith('ESTR'): o.scale = [max(.01, 1 - 1.6 * k)] * 3
def dia_anim():
    F.exterior(True)
    for o in list(bpy.data.objects):
        if o.type == 'MESH' and abs(o.location.y - 14) < .1 and abs(o.location.x + 4) < .1: o.name = 'SOL'
    for i in range(70): bola(-12 + (i * 7.31) % 24, 16, 4 + (i * 3.77) % 11, .03, '#FFFFFF', luz=5).name = 'ESTR'
    d = bpy.data.lights.new('l', 'AREA'); d.size = 5; d.color = (1, .62, .35); o = bpy.data.objects.new('AMA', d); bpy.context.collection.objects.link(o); o.location = (-10, 8, 2); o.rotation_euler = (Vector((0, 1, 1)) - Vector((-10, 8, 5))).to_track_quat('-Z', 'Y').to_euler()
V = {'v_camino': (E['s_camino'][:6], 40, v_camino), 'v_dia': ((dia_anim, (.4, -13, 2.4), (.4, 2, 3.7), 34, (1, .62, .42), 1.0), 36, v_dia)}
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido']
    if a and a[0] in V:
        (d, n, mu), (i0, m) = V[a[0]], map(int, a[1].split('/')); sc, c = F.prepara('camino' if a[0] == 'v_camino' else a[0], *d, res=480, spp=8); sc.render.use_persistent_data = True; sc.render.image_settings.file_format = 'PNG'; os.makedirs(f'{out}/{a[0]}', exist_ok=True)
        for i in range(i0, n, m): mu(i, n, sc, c); sc.render.filepath = f'{out}/{a[0]}/{i:03d}.png'; os.path.exists(sc.render.filepath) or bpy.ops.render.render(write_still=True); print('fot', i, flush=True)
        sys.exit()
    for n in a or [*E, *UN]:
        if n in UN: limpia(); UN[n](); M._luz((-4, -6, 7), 700, 3, (1, .85, .65)); M._luz((5, -3, 3), 260, 4, (.4, .85, .95)); M._luz((2, 6, 5), 500, 3, (1, .5, .4)); vj = kit._luz; kit._luz = lambda *a, **k: None; render(f'{out}/{n}.webp', 260 if rap else 560, 260 if rap else 560, 6.6 if n[0] == 'u' and n != 'u2' else 6.8, (0, 0, .85 if n[0] == 'u' and n != 'u2' else 1.05 if n == 'e4' else .75), 26, 24, 12 if rap else 28); kit._luz = vj; rap or _rev(f'{out}/{n}.webp')
        else: e = E[n]; sc, c = F.prepara(n[2:], *e[:6], res=420 if rap else 960, spp=10 if rap else 16, foco=e[6] if len(e) > 6 else None, fstop=e[7] if len(e) > 7 else .9); sc.render.filepath = f'{out}/{n}.webp'; bpy.ops.render.render(write_still=True)
        print('hecho', n, flush=True)
