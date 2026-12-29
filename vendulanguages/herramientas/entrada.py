"""La entrada: cuatro palabras de plastilina que cuelgan (w_*) y el mundo sin pintar que hay detrás (f_blanco). Uso: python3 entrada.py CARPETA [nombre…]"""
import sys, os, random
from kit import *
from kit import _luz
JP = '/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'
def gorda(t, x, z, tam, c, jp=0):
    """letra inflada: se engorda el trazo y se redondea el borde, como hecha a mano"""
    o = texto(t, x, 0, z, tam, c, .17, brillo=.32); k = o.data; k.bevel_depth = 0; k.offset = .065; k.resolution_u = 16
    if jp: k.font = bpy.data.fonts.load(JP, check_existing=True); k.offset = .075
    md = o.modifiers.new('r', 'REMESH'); md.mode = 'VOXEL'; md.voxel_size = .03; md.use_smooth_shade = True; md = o.modifiers.new('s', 'SMOOTH'); md.iterations = 9; md.factor = .6
    return o
def palabra(t, cols, tam=1.5, jp=0, paso=None):
    random.seed(t); L = []; bpy.context.view_layer.update(); x = 0
    for i, ch in enumerate(t):
        if ch == ' ': x += tam * .3; continue
        o = gorda(ch, 0, 0, tam, cols[len(L) % len(cols)], jp); bpy.context.view_layer.update(); w = o.dimensions.x; L.append((o, x + w / 2)); x += w + (.0 if not jp else -.02)
    for i, (o, cx) in enumerate(L): o.location.x = cx - x / 2; o.location.z = random.uniform(-.07, .07); o.rotation_euler = (math.radians(90), math.radians(random.uniform(-7, 7)), 0)
    tubo([(-x / 2 - .05, .22, 1.0), (0, .22, 1.12), (x / 2 + .05, .22, 1.0)], .085, '#B07A48', tx='madera'); aro(0, .22, 1.3, .16, .05, '#D9B277', (90, 0, 0), tx='metal')
    for o, cx in L: tubo([(cx - x / 2, .2, 1.05), (cx - x / 2 + .02, .16, .5)], .028, '#E9D9B5')
    return x
W = {
 'w_sun': lambda: palabra('the sun', ('#F2A71B', '#F2822F', '#FFC93C')),
 'w_mar': lambda: palabra('el mar', ('#2F9BD8', '#1F6FC2', '#46C2D6')),
 'w_lune': lambda: palabra('la lune', ('#8C6BD9', '#C9A8F2', '#5F55C2')),
 'w_kaeru': lambda: palabra('かえる', ('#4FAE4A', '#87C94A', '#2F8F5B'), 1.6, 1)}
B = '#EFE9DD'
def blanco():
    """todo de la misma plastilina, antes de pintarla: cerros, casas, un cactus, una palmera, un farol y nubes colgadas"""
    k = dict(brillo=.7); caja(0, 8, -.6, 40, 40, 1.2, B, .3, **k)
    for x, y, r, e in ((-5.5, 15, 4.2, .8), (0, 18, 5, .75), (6, 15, 4.4, .85), (-9, 20, 6, 1.0), (10, 20, 6, .95)): bola(x, y, 0, r, B, (1.2, .6, e), **k)
    for x, y, a, h in ((-3.4, 9.5, 1.5, 1.7), (-1.75, 10.4, 1.3, 2.5), (2.2, 10.4, 1.5, 2.1), (3.8, 9.6, 1.3, 1.5)): caja(x, y, h / 2, a, 1.3, h, B, .14, **k); caja(x, y, h + .08, a + .2, 1.5, .18, B, .08, **k); [caja(x + s * a * .23, y - .66, h * .62, a * .22, .08, a * .3, B, .04, **k) for s in (-1, 1)]; caja(x, y - .66, .35, a * .26, .1, .7, B, .05, **k)
    cil(-2.9, 5.6, .8, .27, 1.7, B, .25, **k); [tubo([(-2.9, 5.6, z), (-2.9 + s * .55, 5.6, z), (-2.9 + s * .55, 5.6, z + .5)], .15, B, **k) for s, z in ((-1, .8), (1, .95))]
    tubo([(2.7, 6.2, 0), (2.9, 6.2, 1.2), (2.6, 6.2, 2.4)], .13, B, **k); [tubo([(2.6, 6.2, 2.4), (2.6 + math.cos(a) * .55, 6.2 + math.sin(a) * .3, 2.72), (2.6 + math.cos(a) * 1.05, 6.2 + math.sin(a) * .5, 2.2)], .11, B, **k) for a in (0, 1.05, 2.1, 3.14, 4.2, 5.2)]
    for x, z, r in ((-3.6, 6.9, .6), (2.6, 7.6, .7), (-.4, 8.8, .5), (4.6, 5.4, .45)): [bola(x + d * r, 13, z + e * r, r * f, B, **k) for d, e, f in ((-1, 0, .7), (0, .25, 1), (1.05, 0, .75))]; tubo([(x, 13, z + r), (x, 13, 14)], .025, B, **k)
    for x, y, r in ((-1.6, 3.9, .22), (1.5, 3.4, .16), (.4, 5.2, .13), (3.3, 3.8, .2)): bola(x, y, .04, r, B, (1, 1, .7), **k)
def fondo(sal, w=900, h=1300):
    sc = bpy.context.scene; blanco(); cd = bpy.data.cameras.new('c'); cd.sensor_fit = 'VERTICAL'; cd.angle = math.radians(46); c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = (0, -5.5, 3.2); c.rotation_euler = (Vector((0, 8, 3.9)) - c.location).to_track_quat('-Z', 'Y').to_euler(); sc.camera = c
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (1, .93, .82, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = 1.0
    _luz((-9, -4, 11), 1900, 4, (1, .93, .84), (0, 8, 1)); _luz((9, 0, 6), 500, 6, (.85, .9, 1), (0, 8, 1))
    sc.render.engine = 'CYCLES'; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('HILOS', 4)); sc.cycles.samples = 18; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .5
    sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.quality = 82; sc.render.filepath = sal; bpy.ops.render.render(write_still=True)
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1])
    for n in sys.argv[2:] or [*W, 'f_blanco']:
        limpia()
        if n == 'f_blanco': fondo(f'{out}/{n}.webp')
        else: x = W[n](); render(f'{out}/{n}.webp', 640, 330, 2.9 * x / 5.2 if x > 5.2 else 2.9, (0, 0, .25), 6, 0, 32)
        print('hecho', n, flush=True)
