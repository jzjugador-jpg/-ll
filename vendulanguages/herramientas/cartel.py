"""El cartel: todos delante del diner, de noche. Uso: python3 cartel.py SALIDA.png [ancho] [muestras]"""
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import fondos as F, dibujos as M, escenas as ESC
from anima import Muneco
from cine import grupo
out, W, spp = os.path.abspath(sys.argv[1]), int((sys.argv + [1080])[2]) if len(sys.argv) > 2 else 1080, int(sys.argv[3]) if len(sys.argv) > 3 else 36
f, loc, tgt, lente, col, fz = F.E['noche']; sc, c = F.prepara('cartel', f, (.4, -17.2, 2.7), (.4, 0, 3.95), 40, col, fz, res=W, spp=spp); sc.render.resolution_x, sc.render.resolution_y = W, W * 4 // 3
yo = Muneco('yo', ('', '-b')).pon(.4, -8.6, 1.52, .62); yo.pose(k='-b', al=125, ar=60, ab=26, rz=-6)
dot = Muneco('dot', ('', '-b')).pon(-1.42, -8.0, 1.6, .56, 14); dot.pose(k='', hz=6)
walt = Muneco('walt', ('', '-w')).pon(2.35, -8.0, 1.55, .58, -14); walt.pose(k='-w', al=95, ar=95, ab=6, gorro=.55)
june = Muneco('june', ('',)).pon(-2.5, -6.6, 2.55, .56, 16); june.pose(hz=-5)
earl = Muneco('earl', ('', '-b')).pon(3.35, -6.6, 2.5, .56, -14); earl.pose(k='-b')
cab = Muneco('horse', ('',)).pon(.45, -6.2, 3.25, .7); cab.pose(ry=4)
random.seed(4)
for i in range(11):
    a = -1.25 + i * .25; x, z = .4 + 3.0 * math.sin(a), 4.1 + 2.0 * math.cos(a) + random.uniform(-.25, .25); cil(x, -7.2 + random.uniform(-.6, .6), z, .26, .1, ('#D99A4A', '#E3A857', '#C98A3E')[i % 3], .04, (random.uniform(20, 75), random.uniform(-35, 35), 0))
for n, x, z, e, r in (('key', -1.9, 4.35, .2, 25), ('coffee', -2.75, 3.5, .2, -14), ('ketchup', -.95, 5.3, .17, -30)):
    g = grupo(lambda n=n: getattr(M, n)(*(() if n == 'key' or n == 'coffee' and False else ('',)))); g.location = (x, -8.2, z); g.scale = (e,) * 3; g.rotation_euler = (0, math.radians(r), 0)
ESC.luzp(-2.6, -12.5, 5.5, 2100, (1, .8, .6), 1.4); ESC.luzp(4.2, -11.5, 3.6, 1150, (1, .5, .38), .9); ESC.luzp(.4, -4.2, 6.0, 900, (.45, .8, 1), .8)
ESC.luzp(.4, -14.5, 1.6, 420, (1, .85, .7), 1.6)
sc.render.filepath = out; bpy.ops.render.render(write_still=True); print('hecho')
