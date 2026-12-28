"""Fondos del diner. Un solo decorado 3D y varias cámaras. Uso: python3 fondos.py CARPETA [--rapido] nombre…"""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
from kit import _luz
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
def puerta():
    for i in range(-9, 10):
        for j in range(-3, 6): caja(i, j - 1, -.05, 1, 1, .1, ('#E6DAC0', '#24403D')[(i + j) % 2], .01, brillo=.25)
    caja(0, 4.4, .75, 19, .2, 1.5, MENTA, .02); caja(0, 4.45, 5.5, 19, .2, 8, CREMA, .02); caja(0, 4.28, 1.52, 19, .1, .1, CROMO, .03, brillo=.15)
    caja(0, 4.35, 2.4, 2.7, .3, 4.9, CROMO, .06, brillo=.18); caja(0, 4.2, 2.45, 2.25, .1, 4.5, ROJO, .08, brillo=.25); caja(0, 4.13, 3.1, 1.6, .06, 2.5, '#0E2A33', .3, luz=.35, brillo=.05)
    for i in range(9): bola(-.6 + (i * 5.3) % 1.3, 4.08, 2.7 + (i * 1.7) % 1.4, .02, '#FFFFFF', luz=6)
    caja(0, 4.05, 1.55, 1.7, .12, .12, CROMO, .05, brillo=.1); caja(0, 4.05, .6, 1.8, .04, .7, CROMO, .05, brillo=.15)
    caja(0, 4.1, 5.35, 1.5, .1, .5, N, .08); texto('EXIT?', 0, 4.02, 5.35, .42, '#FF5B45', .01, luz=7)
    for s in (-1, 1): cil(s * 2.6, 4.2, 3.4, .55, .1, CREMA, .02, (90, 0, 0)); 
    cil(-2.6, 4.12, 3.4, .46, .06, W, .02, (90, 0, 0)); [caja(-2.6 + .36 * math.sin(i * .5236), 4.07, 3.4 + .36 * math.cos(i * .5236), .04, .03, .08, N, .01, (0, math.degrees(i * .5236), 0)) for i in range(12)]; caja(-2.6 + .11, 4.05, 3.38, .26, .03, .05, N, .01, (0, 5, 0)); caja(-2.6 + .1, 4.04, 3.51, .04, .03, .3, ROJO, .01, (0, 42, 0))
    cil(2.6, 4.12, 3.4, .46, .06, ROJO, .02, (90, 0, 0)); texto('9', 2.6, 4.06, 3.4, .55, W, .01)
    cil(3.4, 3.7, .5, .4, 1.0, '#C2653C', .06, r2=.5); [tubo([(3.4, 3.7, 1), (3.4 + .5 * math.sin(i), 3.6 + .3 * math.cos(i), 1.7), (3.4 + 1.0 * math.sin(i), 3.5 + .5 * math.cos(i), 1.8 + .2 * (i % 3))], .06, '#4F8C50') for i in range(8)]
    for x in (-2.6, 2.6):
        d = bpy.data.lights.new('p', 'POINT'); d.energy = 130; d.color = (1, .75, .45); d.shadow_soft_size = .3; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, 2, 4.6)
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
E = {'mesa': (interior, (0, -3.2, 2.7), (0, 4, 2.35), 34, (.28, .5, .6), .35), 'barra': (barra, (0, -4.6, 2.9), (0, 4, 2.65), 34, (.3, .5, .6), .35), 'puerta': (puerta, (0, -4.6, 2.7), (0, 4, 2.75), 32, (.3, .5, .6), .4),
     'noche': (exterior, (.4, -13, 2.4), (.4, 2, 3.7), 34, (.02, .07, .09), .4), 'dia': (lambda: exterior(True), (.4, -13, 2.4), (.4, 2, 3.7), 34, (1, .62, .42), 1.0)}
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido'] or list(E)
    for n in a:
        f, loc, tgt, lente, col, fz = E[n]; limpia(); f(); sc = bpy.context.scene
        cd = bpy.data.cameras.new('c'); cd.lens = lente; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = loc; c.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); sc.camera = c
        w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*col, 1); b.inputs[1].default_value = fz
        if n == 'noche': _luz((-8, -8, 9), 500, 5, (.45, .8, 1), (0, 2, 2)); _luz((4, -5, 5), 300, 2, (1, .5, .35), (0, 2, 1))
        elif n == 'dia': _luz((-12, 8, 6), 5000, 5, (1, .7, .4), (0, 1, 1)); _luz((6, -10, 8), 1200, 6, (1, .85, .8), (0, 2, 2))
        else: _luz((0, -4, 6), 160, 5, (1, .85, .65), (0, 3, 2)); _luz((-6, 0, 4), 120, 3, (.4, .95, .9), (0, 3, 1))
        sc.render.engine = 'CYCLES'; sc.cycles.samples = 16 if rap else 40; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5; sc.view_settings.view_transform = 'Standard'
        sc.render.resolution_x = sc.render.resolution_y = 500 if rap else 1000; sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.quality = 82; sc.render.filepath = f'{out}/f_{n}.webp'; bpy.ops.render.render(write_still=True)
