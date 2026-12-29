"""El restaurante entero, de punta a punta, para recorrerlo con el dedo. Dos capas exactas: el fondo y lo que va DELANTE de los personajes.
Uso: python3 lugares.py CARPETA [--rapido] diner|celu|escritorio  → l_diner.webp + l_diner_f.webp · celu.webp · f_escritorio.webp
La cámara está lejos y no se inclina (se desplaza el encuadre): las paredes quedan rectas y no se deforman las puntas."""
import sys, os, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import kit
kit.TX.update({'#B8372A': 'barro', '#C9D2D0': 'metal', '#6E3A22': 'madera', '#8A4B28': 'madera', '#F2B632': 'tela', '#C98A62': 'piel'})
ROJO, CREMA, MENTA, N, CROMO, W = '#B8372A', '#E9D9B8', '#3F8278', '#161D1F', '#C9D2D0', '#FFFDF6'
X0, X1, Z0, Z1 = -12.6, 15.5, -1.05, 7.0
def tira(x, y, z, l, c, rot=(0, 90, 0), f=6, r=.035): cil(x, y, z, r, l, c, .01, rot, luz=f)
def foco(x, y, z, e, col=(1, .75, .45), r=.25):
    d = bpy.data.lights.new('p', 'POINT'); d.energy = e; d.color = col; d.shadow_soft_size = r; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, y, z)
def area(loc, e, tam, col, tgt): kit._luz(loc, e, tam, col, tgt)
def lampara(x, y, z, c, e=110):
    tubo([(x, y, 9), (x, y, z + .3)], .02, N); cil(x, y, z, .5, .4, c, .03, r2=.12); bola(x, y, z - .17, .16, '#FFE0A0', luz=14); foco(x, y, z - .5, e)
def fondo():
    for i in range(-15, 17):
        for j in range(-9, 6): caja(i, j - .5, -.05, 1, 1, .1, ('#E6DAC0', '#24403D')[(i + j) % 2], .01, brillo=.22)
    # pared: zócalo menta, crema arriba, luz de neón que recorre todo el local
    # 1. la puerta de la calle
    for a, b in ((-15, -11.75), (-9.05, -7.3)): m, w = (a + b) / 2, b - a; caja(m, 4.4, .75, w, .2, 1.5, MENTA, .02); caja(m, 4.45, 5.5, w, .2, 8, CREMA, .02); caja(m, 4.28, 1.52, w, .1, .1, CROMO, .03, brillo=.15)
    caja(-10.4, 4.45, 7.6, 2.7, .2, 4.8, CREMA, .02); [caja(-10.4 + s * 1.27, 4.35, 2.5, .2, .4, 5.1, CROMO, .05, brillo=.2) for s in (-1, 1)]; caja(-10.4, 4.35, 5.05, 2.74, .4, .2, CROMO, .05, brillo=.2)
    px = -10.4
    for dx, w in ((-.96, .4), (.96, .4)): caja(px + dx, 4.2, 2.45, w, .1, 4.8, ROJO, .03, brillo=.25)
    caja(px, 4.2, .95, 1.6, .1, 1.7, ROJO, .03, brillo=.25); caja(px, 4.2, 4.6, 1.6, .1, .55, ROJO, .03, brillo=.25); caja(px, 4.12, 1.6, 1.7, .12, .12, CROMO, .05, brillo=.15); caja(px, 4.12, .6, 1.8, .04, .7, CROMO, .05, brillo=.2)
    caja(px, 4.24, 3.05, 1.6, .04, 2.7, '#0E2A33', .02, luz=.3, brillo=.05); [bola(px - .6 + (i * 5.3) % 1.3, 4.18, 2.3 + (i * 1.7) % 1.7, .02, W, luz=6) for i in range(9)]
    caja(px, 4.05, 5.75, 1.7, .1, .6, N, .08); texto('EXIT?', px, 3.97, 5.75, .5, '#FF5B45', .01, luz=5)
    # 2. la barra: azulejos, repisa con frascos, cafetera, el letrero de la regla
    caja(-3.95, 4.4, 5, 6.7, .2, 10, '#2E6E66', .02)
    for i in range(13):
        for j in range(5): caja(-7.0 + i * .5 + .05, 4.27, 1.75 + j * .5, .46, .04, .46, (CREMA, '#DCCBA6')[(i * 7 + j * 3) % 5 == 0], .02, brillo=.2)
    caja(-3.95, 4.05, 4.35, 6.5, .5, .08, CROMO, .03, brillo=.12); tira(-3.95, 4.2, 4.24, 6.3, '#FF5B45', f=5)
    for i in range(8): x = -6.9 + i * .42; h = .3 + (i * 7 % 5) * .07; cil(x, 4.0, 4.4 + h / 2, .14, h, ('#F2B632', '#B8372A', CREMA, '#5E9B8B')[i % 4], .04, brillo=.2)
    caja(-5.5, 4.2, 5.95, 2.9, .12, 1.35, N, .1, brillo=.2); [tira(-5.5, 4.1, 5.95 + s * .6, 2.6, '#8FF0D8', f=5, r=.03) for s in (-1, 1)]; texto('YOU SAY IT.', -5.5, 4.12, 6.2, .4, '#FFB79A', .012, luz=5); texto('YOU GET IT.', -5.5, 4.12, 5.68, .4, '#FF6A50', .012, luz=5)
    caja(-6.55, 3.7, 2.35, 1.1, .7, 1.05, CROMO, .1, brillo=.15); caja(-6.55, 3.33, 2.1, .7, .06, .5, N, .04); cil(-6.55, 3.2, 2.0, .2, .32, '#5A3218', .04, brillo=.1); bola(-6.2, 3.32, 2.7, .05, '#FF5B45', luz=8)
    # la ventana de la cocina: el hueco donde se asoma Earl
    caja(-1.95, 4.22, 3.0, 2.5, .1, 2.1, '#3A2016', .04); caja(-1.95, 4.0, 1.95, 2.7, .6, .1, CROMO, .03, brillo=.12); caja(-1.95, 4.05, 4.08, 2.7, .4, .12, CROMO, .03, brillo=.12); [caja(-1.95 + s * 1.3, 4.1, 3.0, .12, .3, 2.2, CROMO, .03, brillo=.12) for s in (-1, 1)]
    # 3. los tres reservados, con la noche en las ventanas
    a, b = -.6, 12.75; m, w = (a + b) / 2, b - a
    caja(m, 5.1, .75, w, .2, 1.5, MENTA, .02); caja(m, 5.1, 7.2, w, .2, 5.6, CREMA, .02); caja(m, 4.96, 1.52, w, .12, .1, CROMO, .03, brillo=.15); tira(m, 4.9, 4.48, w, '#FF5B45', f=5); caja(m, 5.7, 2.9, w, .05, 3.2, '#0E2A33', 0, luz=.25); caja(m, 5.6, 1.75, w, .04, .6, '#081A1F', 0)
    for x in (a, 4.3, 8.5, b): caja(x, 5.1, 2.95, .45, .22, 2.9, CREMA, .04)
    for i in range(16): bola(a + (i * 3.77) % w, 5.55, 2.05 + (i * .37) % .4, .07, ('#FFB45E', '#FF6A4A', '#FFD78A')[i % 3], luz=8)
    al = random.Random(9); [bola(a + al.random() * w, 5.6, 2.75 + al.random() * 1.6, .007 + al.random() * .011, W, luz=6) for _ in range(70)]
    caja(a - .1, 4.75, 5, .2, .8, 10, CREMA, .02)
    # reloj de neón parado a las 3:07 y el número de tu mesa
    rx, rz = 4.3, 5.85; cil(rx, 4.95, rz, .82, .1, CREMA, .02, (90, 0, 0)); cil(rx, 4.86, rz, .7, .08, W, .02, (90, 0, 0)); aro(rx, 4.86, rz, .82, .05, ROJO, (90, 0, 0)); aro(rx, 4.9, rz, .98, .03, '#FF5B45', (90, 0, 0), luz=6)
    [caja(rx + .57 * math.sin(i * .5236), 4.8, rz + .57 * math.cos(i * .5236), .045, .03, .12, N, .01, (0, math.degrees(i * .5236), 0)) for i in range(12)]
    for g, l, an, c in ((93.5, .36, .07, N), (42, .54, .05, ROJO)): r_ = math.radians(g); caja(rx + l / 2 * math.sin(r_), 4.77, rz + l / 2 * math.cos(r_), an, .03, l, c, .01, (0, g, 0))
    cil(6.4, 4.9, 5.75, .72, .12, ROJO, .03, (90, 0, 0), brillo=.25); aro(6.4, 4.88, 5.75, .86, .03, '#FFD78A', (90, 0, 0), luz=6); texto('9', 6.4, 4.8, 5.75, 1.05, W, .02, luz=.6)
    for k, (dx, g) in enumerate(((-.62, -5), (.05, 3), (.72, -3))): caja(10.6 + dx, 4.9, 5.7 + (k % 2) * .12, .56, .03, .72, (W, '#DDEFD0', '#FFE3C2')[k], .01, (0, g, 0)); cil(10.6 + dx, 4.86, 6.02 + (k % 2) * .12, .05, .05, ROJO, .01, (90, 0, 0))
    # 4. el rincón de la rockola
    a, b = 12.75, 17; m, w = (a + b) / 2, b - a; caja(m, 4.4, .75, w, .2, 1.5, MENTA, .02); caja(m, 4.45, 5.5, w, .2, 8, '#2E6E66', .02); caja(m, 4.28, 1.52, w, .1, .1, CROMO, .03, brillo=.15); caja(a, 4.75, 5, .2, .8, 10, CREMA, .02)
    for x, c in ((-3, ROJO), (2.2, '#2E6E66'), (6.4, '#2E6E66'), (10.6, '#2E6E66'), (-6.3, ROJO)): lampara(x, 2.4 if x < 0 else 3.9, 5.0, c, 120)
    foco(-10.4, 1.4, 5.2, 170); foco(14.0, 1.4, 4.6, 80); foco(-1.95, 3.7, 3.7, 14, (1, .6, .3), .1)
def rocola(x=13.95, y=3.5):
    caja(x, y, 1.0, 1.75, .9, 2.0, '#8A4B28', .12); cil(x, y, 2.0, .875, .9, '#8A4B28', .1, (90, 0, 0)); aro(x, y - .46, 2.0, .72, .05, '#FFB84A', (90, 0, 0), luz=5); [tubo([(x + s * .72, y - .46, .3), (x + s * .72, y - .46, 2.0)], .05, '#8FF0D8', luz=4) for s in (-1, 1)]
    cil(x, y - .4, 2.0, .58, .14, N, .02, (90, 0, 0), brillo=.1); cil(x, y - .48, 2.0, .2, .04, ROJO, .01, (90, 0, 0)); cil(x, y - .5, 2.0, .03, .06, CROMO, .01, (90, 0, 0)); caja(x, y - .47, 1.12, 1.15, .06, .28, W, .03, luz=.5); [caja(x - .45 + i * .18, y - .5, 1.12, .12, .05, .18, (ROJO, '#F2B632', '#5E9B8B')[i % 3], .02) for i in range(6)]
    for i in range(5): caja(x, y - .47, .3 + i * .13, 1.1, .05, .05, CROMO, .02, brillo=.15)
def delante():
    # la barra con sus taburetes
    caja(-3.95, 2.6, .85, 6.9, 1.2, 1.7, ROJO, .06, brillo=.25); caja(-3.95, 2.5, 1.75, 7.1, 1.7, .14, '#F3EBD8', .05, brillo=.15); caja(-3.95, 1.65, 1.75, 7.1, .06, .18, CROMO, .02, brillo=.1); [caja(-3.95, 1.98, z, 6.9, .04, .05, CROMO, .01, brillo=.12) for z in (.5, .8, 1.1)]
    for x in (-6.6, -4.8, -3.0, -1.2): cil(x, .8, 1.12, .42, .18, '#C8402F', .07); cil(x, .8, .55, .06, 1.1, CROMO, .01, brillo=.1); aro(x, .8, 1.03, .42, .04, CROMO, brillo=.1); cil(x, .8, .04, .32, .08, CROMO, .03, brillo=.1)
    cil(-6.4, 2.5, 1.85, .5, .06, W, .02); cil(-6.4, 2.5, 2.0, .4, .22, '#D99A4A', .08); bola(-6.4, 2.5, 1.88, .48, '#E8F8FC', (1, 1, 1.1), vidrio=True)
    for x in (2.2, 6.4, 10.6):
        for s in (-1, 1):
            caja(x + s * 1.66, 3.6, .14, 1.0, 1.75, .3, N, .03); caja(x + s * 1.55, 3.6, .5, .75, 1.9, .5, ROJO, .15, brillo=.25); caja(x + s * 1.9, 3.6, 1.25, .3, 1.9, 1.3, ROJO, .14, brillo=.25); caja(x + s * 1.9, 3.6, 1.95, .34, 1.95, .1, CROMO, .04, brillo=.12)
        caja(x, 3.4, 1.05, 1.9, 1.5, .1, '#F3EBD8', .04, brillo=.15); caja(x, 3.4, 1.05, 1.96, 1.56, .06, CROMO, .02, brillo=.1); cil(x, 3.4, .5, .09, 1.0, CROMO, .01, brillo=.12); cil(x, 3.4, .04, .5, .08, CROMO, .03, brillo=.1)
        cil(x + .68, 3.3, 1.25, .08, .3, ROJO, .03); cil(x + .68, 3.3, 1.45, .06, .12, ROJO, .01, r2=.01); caja(x - .7, 3.3, 1.2, .26, .12, .22, CROMO, .03, brillo=.1)
    cil(1.75, 3.0, 1.14, .3, .03, W, .01); [cil(1.75, 3.0, 1.18 + i * .06, .24 - i * .01, .055, '#D99A4A', .02) for i in range(4)]; caja(1.75, 3.0, 1.42, .1, .1, .05, '#FFE08A', .02)                     # las panquecas de Walt
    caja(10.25, 2.95, 1.125, .8, .5, .02, W, .005, (0, 0, 8))                                       # el periódico de June
    cil(-8.3, 3.6, .5, .4, 1.0, '#C2653C', .06, r2=.5); [tubo([(-8.3, 3.6, 1), (-8.3 + .5 * math.sin(i), 3.5 + .3 * math.cos(i), 1.7), (-8.3 + .95 * math.sin(i), 3.4 + .5 * math.cos(i), 1.8 + .2 * (i % 3))], .06, '#4F8C50') for i in range(8)]
    rocola()
def rinde(sal, w, h, spp, transp=False):
    sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('HILOS', 4)); sc.cycles.samples = spp; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.cycles.use_adaptive_sampling = True
    sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .55; sc.render.film_transparent = transp
    sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.image_settings.file_format = 'PNG'; sc.render.image_settings.color_mode = 'RGBA' if transp else 'RGB'; sc.render.filepath = sal; bpy.ops.render.render(write_still=True)
def mundo(col, f):
    w = bpy.data.worlds.new('w'); bpy.context.scene.world = w; w.use_nodes = True; b = w.node_tree.nodes['Background']; b.inputs[0].default_value = (*col, 1); b.inputs[1].default_value = f
def revelado(png, sal, modo='escena', q=84):
    from color import revela; from PIL import Image; i = Image.open(png); o = revela(i, modo); (o if i.mode == 'RGBA' else o.convert('RGB')).save(sal, quality=q, method=6); os.remove(png)
def diner(out, rap):
    limpia(); fondo(); atras = set(bpy.data.objects); delante(); mundo((.3, .5, .6), .35)
    for x in (-9, -2, 5, 12): area((x, -5, 7.5), 330, 4, (1, .82, .6), (x, 3, 2))
    area((-12, 0, 5), 160, 3, (.35, .95, .95), (-6, 3, 1)); area((15, 0, 4), 120, 3, (1, .45, .35), (10, 3, 2))
    an, al, d, cz = X1 - X0, Z1 - Z0, 34, 8.2; h = 300 if rap else 1240; w = round(h * an / al / 4) * 4
    cd = bpy.data.cameras.new('c'); cd.sensor_width = 36; cd.lens = 36 * (d + 3.5) / an; cd.shift_y = ((Z0 + Z1) / 2 - cz) / an; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = ((X0 + X1) / 2, -d, cz); c.rotation_euler = (math.pi / 2, 0, 0); bpy.context.scene.camera = c
    rinde(f'{out}/_a.png', w, h, 10 if rap else 20); revelado(f'{out}/_a.png', f'{out}/l_diner.webp')
    for o in atras: o.visible_camera = o.type not in ('MESH', 'CURVE', 'FONT')
    rinde(f'{out}/_b.png', w, h, 10 if rap else 20, True); revelado(f'{out}/_b.png', f'{out}/l_diner_f.webp')
    # dónde cae cada punto del local en el dibujo, en tanto por ciento (para colocar a los personajes)
    bpy.context.view_layer.update()
    for k, p in {'puerta': (-10.4, 4.2, 2.5), 'dot': (-4.4, 3.3, 1.8), 'earl': (-1.95, 4.1, 3.0), 'walt': (2.2, 4.0, 1.1), 'nueve': (6.4, 4.0, 1.1), 'june': (10.6, 4.0, 1.1), 'reloj': (4.3, 4.9, 5.85), 'regla': (-5.5, 4.2, 5.95), 'rocola': (13.95, 3, 1.4)}.items(): v = world_to_camera_view(bpy.context.scene, c, Vector(p)); print(k, round(v.x * 100, 2), round((1 - v.y) * 100, 2), flush=True)
def celu(out, rap):
    """Tu mano con tu celular. La pantalla queda negra y lisa: encima va la de verdad, hecha en la página."""
    limpia(); A, P = '#F2B632', '#C98A62'
    caja(0, 0, 0, 4.0, .34, 8.2, '#10181B', .42, brillo=.18); caja(0, -.03, 0, 4.06, .22, 8.26, '#2B3A3F', .42, brillo=.2, tx='metal'); caja(0, -.175, 0, 3.7, .02, 7.86, '#050B0D', .3, brillo=.1); cil(0, -.19, 3.72, .06, .02, '#1E2E34', .005, (90, 0, 0))
    # dedos que asoman por la derecha y el pulgar por la izquierda, más abajo de la mitad
    for i, z in enumerate((-.9, -1.65, -2.4, -3.1)): tubo([(2.5, .5, z - .15), (2.42, 0, z), (2.12, -.3, z + .04), (1.86, -.34, z + .05)], .3 - i * .012, P)
    tubo([(-2.9, .3, -3.6), (-2.5, -.1, -2.7), (-2.2, -.34, -1.8), (-1.98, -.36, -1.2)], .36, P); bola(-1.95, -.62, -1.14, .2, '#E3B08C', (1, .4, 1.25), tx='piel')
    bola(0, 1.1, -3.7, 2.7, P, (1, .45, .62)); cil(0, 1.0, -6.1, 2.35, 2.6, A, .5, r2=2.05); aro(0, 1.0, -4.95, 2.0, .28, '#E0A21F', tx='tela')
    from color import revela; from PIL import Image
    render(f'{out}/_c.webp', 420 if rap else 940, 900 if rap else 2015, 10.4, (0, 0, -.95), 0, 0, 16 if rap else 40); im = revela(Image.open(f'{out}/_c.webp'), 'suave'); im.save(f'{out}/celu.webp', quality=86, method=6); os.remove(f'{out}/_c.webp'); print('celu', im.size)
def zapatos(X, Y=0):
    """Los zapatos cerrados del anuncio. También son la única foto que se conoce de la jefa."""
    for s, g in ((-1, 8), (1, -6)):
        x = X + s * .8; bola(x, Y - 5.6, .42, .62, '#3A2016', (1, 1.55, .72), (0, 0, g), tx='barro', brillo=.18); bola(x - s * .02, Y - 6.35, .46, .56, '#3A2016', (1, 1.5, .8), (0, 0, g), tx='barro', brillo=.18); bola(x - s * .02, Y - 6.55, .74, .38, '#120904', (1, 1.5, .5), (0, 0, g), brillo=.9); [tubo([(x - .22, Y - 5.55 - i * .24, .84 - i * .015), (x + .22, Y - 5.55 - i * .24, .84 - i * .015)], .04, '#E9D9B8') for i in range(3)]
def escritorio(out, rap, W_=0):
    """Tu mesa, vista desde arriba, a las 12 y pico de la noche. En el centro va tu currículum. W_=1: apaisada, para computadora."""
    cx, cy, lx, ly, zx, zy = (9.5, 3.2, -11.5, -2.6, 9.8, 2.0) if W_ else (3.0, 5.6, -3.4, -5.3, 2.6, 0)
    limpia(); caja(0, 0, -.2, 40, 22, .4, '#6E3A22', .02, brillo=.4); [caja(-18 + i * 2.0, 0, .005, .03, 22, .02, '#4A2414', .005) for i in range(19)]
    # café, lápiz, los zapatos cerrados
    cil(cx, cy, .35, .75, .7, W, .08, brillo=.2); cil(cx, cy, .68, .64, .06, '#4A2616', .01, brillo=.08); aro(cx + .95, cy - .2, .35, .32, .09, W, (90, 0, 20)); cil(cx, cy, .03, 1.25, .08, CREMA, .03)
    tubo([(lx, ly, .14), (lx + 1.9, ly - .9, .14)], .11, '#F2B632', tx='barro'); cil(lx + 2.12, ly - 1.0, .14, .11, .4, '#E9C9A0', .01, (0, 90, -25), r2=.02)
    zapatos(zx, zy)
    mundo((.12, .25, .32), .5); area((-5, 7, 9), 1500, 2.2, (1, .72, .4), (0, 0, 0)); area((7, -8, 8), 260, 5, (.3, .75, .9), (0, 0, 0))
    if W_: area((8, 0, 9), 700, 3, (1, .75, .45), (8, -1, 0))
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = 27 if W_ else 15.6; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = (0, 0, 20); bpy.context.scene.camera = c
    w, h = (1700, 956) if W_ else (1000, 1560); n = 'f_escritorio_w' if W_ else 'f_escritorio'; rinde(f'{out}/_{n}.png', w // 2 if rap else w, h // 2 if rap else h, 10 if rap else 24); revelado(f'{out}/_{n}.png', f'{out}/{n}.webp', q=80)
def jefa(out, rap):
    limpia(); caja(0, 0, -.2, 40, 40, .4, '#E9A93A', .02, brillo=.5); zapatos(0)
    mundo((.9, .75, .5), .9); area((-5, 3, 9), 1500, 3, (1, .85, .6), (0, -6, 0)); area((6, -10, 7), 500, 4, (.6, .8, 1), (0, -6, 0))
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = 4.7; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = (0, -6.05, 20); bpy.context.scene.camera = c
    rinde(f'{out}/_j.png', 260, 260, 32); revelado(f'{out}/_j.png', f'{out}/jefa.webp', q=84)
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a
    for n in [x for x in a if x != '--rapido'] or ['diner', 'celu', 'escritorio', 'escritorio_w', 'jefa']: {'jefa': jefa, 'diner': diner, 'celu': celu, 'escritorio': escritorio, 'escritorio_w': lambda o, r: escritorio(o, r, 1)}[n](out, rap); print('hecho', n, flush=True)
