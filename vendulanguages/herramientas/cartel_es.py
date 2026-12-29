"""El cartel de Venezuela: todos en la calle de la arepera y un hueco donde iba la montaña. Uso: python3 cartel_es.py SALIDA.webp [ancho] [muestras] [ancho|alto]
   «ancho» hace la portada apaisada para compartir (1200 × 630)"""
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import fondos as F, dibujos as M, escenas as ESC
from anima import Muneco
from cine import grupo
out, W, spp = os.path.abspath(sys.argv[1]), int((sys.argv + [1080, 1080])[2]), int((sys.argv + [0, 0, 36])[3]) if len(sys.argv) > 3 else 36; H = 'ancho' in sys.argv
f, loc, tgt, lente, col, fz = F.E['calle']; sc, c = F.prepara('cartel', f, *(((0, -9.2, 1.7), (0, 0, 2.55), 38) if H else ((0, -8.6, 1.5), (0, 0, 3.05), 34)), col, fz, res=W, spp=spp); sc.render.resolution_x, sc.render.resolution_y = (W, W * 21 // 40) if H else (W, W * 4 // 3)
q = lambda n, x, y, z, e, g=0, caras=('', '-b'), **k: Muneco(n, caras).pon(x, y, z, e, g).pose(**k)
yo = Muneco('yo', ('', '-w')).pon(0, -2.6, 1.62, .66); yo.pose(k='-w', al=112, ar=112, ab=10, rz=0)
q('chela', -1.75, -2.0, 1.52, .6, 16, k='-b', hz=6); q('wilmer', 1.8, -2.0, 1.52, .6, -16, ('', '-w'), k='-w', al=95, ar=95, ab=10, gorro=.5)
q('avila', 0, -.6, 3.75, .56, 0, k='-b', al=120, ar=120, ab=14, ry=5)                                      # la montaña, encima de quien se la llevó
q('chiguire', -2.75, -.4, 1.55, .6, 18, k=''); q('guacamaya', 2.55, -.5, 3.6, .5, -16, k='-b', al=80, ar=80); q('arepa', 3.0, -.3, 1.5, .55, -14, k='-b')
F.caja(0, 46, 40, 220, .1, 110, '#4FC3E8', 0, luz=1.05)                                                       # más cielo: el del decorado se queda corto por arriba
random.seed(6)
for i in range(13):
    a = -1.45 + i * .242; x, z = 2.95 * math.sin(a), 4.25 + 1.75 * math.cos(a) + random.uniform(-.2, .2); cil(x, -1.6 + random.uniform(-.5, .5), z, .27, .13, ('#F6E7BC', '#EBD39A', '#8FBF5A')[i % 3], .05, (random.uniform(25, 75), random.uniform(-35, 35), 0))
for n, x, z, e, r in (('mango', -2.35, 4.0, .2, 20), ('greca', 1.55, 4.75, .2, -18), ('caracola', -1.35, 4.9, .17, -25)):
    g = grupo(M.D[n][0], ''); g.location = (x, -2.0, z); g.scale = (e,) * 3; g.rotation_euler = (0, math.radians(r), 0)
ESC.luzp(-3.2, -7.5, 4.8, 900, (1, .85, .65), 1.4); ESC.luzp(3.6, -7.0, 3.2, 520, (1, .6, .5), 1); ESC.luzp(0, 1.4, 5.6, 600, (.55, .85, 1), .8)
sc.render.filepath = out; bpy.ops.render.render(write_still=True); print('hecho')
if W >= 700: from color import revela; from PIL import Image; revela(Image.open(out)).convert('RGB').save(out, quality=84, method=6)
