"""Los carteles de París y de la estación. Uso: python3 cartel3.py fr|ja SALIDA.webp [ancho] [muestras] [ancho|alto]"""
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import fondos as F, dibujos as M, escenas as ESC
from anima import Muneco
from cine import grupo, A
cur, out, W, spp = sys.argv[1], os.path.abspath(sys.argv[2]), int((sys.argv + [1080, 1080])[3]) if len(sys.argv) > 3 else 1080, int(sys.argv[4]) if len(sys.argv) > 4 else 34; H = 'ancho' in sys.argv; FR = cur == 'fr'
f, loc, tgt, lente, col, fz = F.E['toit' if FR else 'eki']; sc, c = F.prepara('cartel', f, *(((0, -9.4, 1.9), (0, 0, 2.6), 38) if H else ((0, -8.8, 1.6), (0, 0, 3.0), 34)), col, fz, res=W, spp=spp); sc.render.resolution_x, sc.render.resolution_y = (W, W * 21 // 40) if H else (W, W * 4 // 3)
q = lambda n, x, y, z, e, g=0, caras=('', '-b', '-w'), **k: Muneco(n, caras).pon(x, y, z, e, g).pose(**k)
def cosa(n, x, y, z, e, r): g = grupo(M.D[n][0], ''); g.location = (x, y, z); g.scale = (e,) * 3; g.rotation_euler = (0, math.radians(r), 0)
if FR:
    q('yo', 0, -3.2, 1.35, .72, k='-w', al=112, ar=112, ab=10); q('colette', -1.75, -2.5, 1.35, .72, 16, k='-b', hz=6); q('marcel', 1.75, -2.5, 1.35, .72, -16, k='-w', al=70, ar=40)
    q('lune', 0, -1.2, 4.55, .62, 0, k='-w', ry=-8); q('escargot', -2.7, -.6, 1.7, .56, 14, k=''); q('gargola', 2.75, -.4, 1.6, .56, -14, k='-b'); q('fromage', 2.35, -1.2, 3.5, .3, -16, k='-b', ry=-10); q('caniche', -2.4, -1.2, 3.75, .32, 14, k='-b', ry=10)
    [cosa(n, x, -1.6, z, e, r) for n, x, z, e, r in (('croissant', -1.45, 5.15, .2, 24), ('croissant', 1.5, 5.3, .17, -30), ('beret', 1.95, 4.6, .19, 14), ('coffee', -1.75, 3.0, .001, 0))]; ESC.luzp(0, -3.0, 4.6, 420, (1, .85, .5), .8)
else:
    bpy.context.view_layer.update(); [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.type in ('MESH', 'FONT') and (o.matrix_world @ Vector(o.bound_box[0])).z > 3.9 and (o.matrix_world @ Vector(o.bound_box[0])).y < 14]
    q('yo', 0, -3.2, 1.35, .72, k='-w', al=112, ar=112, ab=10); q('haruko', -1.8, -2.3, 1.45, .72, 14, k='-b'); q('tanuki', 1.85, -2.5, 1.35, .7, -16, k='-w', al=95, ar=95)
    q('rana', 0, -1.3, 4.0, .56, 0, k=''); q('kiku', 2.9, -.5, 1.7, .56, -14, k=''); q('neko', -2.85, -.5, 1.5, .5, 14, k='-b', ar=20); q('onigiri', 2.2, -1.2, 3.55, .28, -14, k='-b', ry=-10); q('daruma', -2.2, -1.2, 3.95, .28, 14, k='-b', ry=12); q('kasa', -1.3, -1.2, 4.9, .26, 10, k='-b', ry=-14)
    [cosa(n, x, -1.6, z, e, r) for n, x, z, e, r in (('dango', 1.5, 4.6, .24, 28), ('kippu', .75, 5.35, .19, -16), ('gorra', -.35, 5.75, .001, 0))]
ESC.luzp(-3.2, -7.5, 4.8, 900, (1, .85, .65), 1.4); ESC.luzp(3.6, -7.0, 3.2, 520, (1, .6, .5), 1); ESC.luzp(0, 1.0, 5.2, 420, (.55, .75, 1), .8)
bpy.context.view_layer.update(); sc.render.filepath = out; bpy.ops.render.render(write_still=True); print('hecho')
if W >= 700: from color import revela; from PIL import Image; revela(Image.open(out)).convert('RGB').save(out, quality=84, method=6)
