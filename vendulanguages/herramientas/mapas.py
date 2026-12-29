"""Los mapas del menú (mapa_*): un mundo de plastilina por unidad, a pleno color, con la carretera que se recorre. Y las piezas del menú (n_*).
Uso: python3 mapas.py CARPETA [--rapido] nombre…    El camino es el mismo en todos (RUTA); js/mapa.js usa esos mismos puntos en tanto por ciento."""
import sys, os, math, random; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import escenas as E, kit, fondos as F, dibujos as M
from kit import *
import bmesh
from fondos import ROJO, CREMA, N, CROMO, W
AN, AL, IN = 10, 22, math.radians(36)                                     # ancho y alto en unidades, inclinación de la cámara
RUTA = [(.80, 1.12), (.66, 1.02), (.30, .80), (.71, .645), (.29, .49), (.70, .335), (.50, .232), (.42, .18)]
GENTE = [(.87, .725), (.12, .565), (.88, .415)]                           # donde se paran los personajes: aquí no crece nada
def P(u, v, z=0): return ((u - .5) * AN, ((.5 - v) * AL - z * math.cos(IN)) / math.sin(IN), z)
def nivel(y): return .16 * max(0, sum(1 for c in CAPAS if y > c)); 
CAPAS = []; FONDO = P(0, .10)[1]                                          # detrás de los cerros ya es cielo (transparente)
def capa(v, c, i, sem):
    """una lámina de plastilina con el borde ondulado; cada una va un poco más alta que la de delante"""
    random.seed(sem); f, g = random.uniform(0, 6), random.uniform(.5, .9); y0 = P(0, v)[1]; CAPAS.append(y0); bm = bmesh.new(); n = 60; pts = [(-7 + 14 * k / n, y0 + .75 * math.sin(k / n * 14 * g + f) + .3 * math.sin(k / n * 25 + f * 2)) for k in range(n + 1)] + [(7, FONDO), (-7, FONDO)]
    s = bm.faces.new([bm.verts.new((x, y, i * .16 - .5)) for x, y in pts]); r = bmesh.ops.extrude_face_region(bm, geom=[s]); bmesh.ops.translate(bm, vec=(0, 0, .5), verts=[q for q in r['geom'] if isinstance(q, bmesh.types.BMVert)]); bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('capa'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('capa', me); bpy.context.collection.objects.link(o); md = o.modifiers.new('b', 'BEVEL'); md.width = .12; md.segments = 4; md.limit_method = 'ANGLE'; me.materials.append(mat(c, .6))
def camino(espejo):
    R = [((1 - u if espejo else u), v) for u, v in RUTA]; L = []
    for i in range(len(R) - 3):
        a, b, c, d = R[i:i + 4]
        for k in range(24):
            t = k / 24; q = [.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)]; L.append(q)
    S = [L[0]]
    for q in L[1:]:
        if math.dist(P(*q)[:2], P(*S[-1])[:2]) > .16: S.append(q)
    return S
def cinta(Q, a, g, sube, c):
    """tira de plastilina que sigue los puntos, con las puntas redondas"""
    n = len(Q); T = [(Q[min(n - 1, i + 1)][0] - Q[max(0, i - 1)][0], Q[min(n - 1, i + 1)][1] - Q[max(0, i - 1)][1]) for i in range(n)]; T = [(x / math.hypot(x, y), y / math.hypot(x, y)) for x, y in T]
    A = [(x - ty * a, y + tx * a, z) for (x, y, z), (tx, ty) in zip(Q, T)]; B = [(x + ty * a, y - tx * a, z) for (x, y, z), (tx, ty) in zip(Q, T)]
    bm = bmesh.new(); V = [[bm.verts.new((x, y, z + dz)) for x, y, z in L] for L in (A, B) for dz in (sube, sube + g)]
    for i in range(n - 1): [bm.faces.new((p[i], p[i + 1], q[i + 1], q[i])) for p, q in ((V[1], V[3]), (V[0], V[1]), (V[3], V[2]), (V[2], V[0]))]
    [bm.faces.new((V[0][i], V[1][i], V[3][i], V[2][i])) for i in (0, n - 1)]; bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('via'); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('via', me); bpy.context.collection.objects.link(o); md = o.modifiers.new('b', 'BEVEL'); md.width = .05; md.segments = 3; md.limit_method = 'ANGLE'; md.angle_limit = .9; me.materials.append(mat(c, .6)); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); o.modifiers.new('w', 'WEIGHTED_NORMAL')
    if a > .5: x, y, z = Q[-1]; cil(x, y, z + sube + g / 2 - .004, a, g, c, .05, brillo=.6)
def carretera(S, c, raya, ancho=.78, borde=None):
    Z = [nivel(P(*q)[1]) for q in S]; Z = [sum(Z[max(0, i - 6):i + 7]) / len(Z[max(0, i - 6):i + 7]) for i in range(len(S))]; Q = [P(*q)[:2] + (z,) for q, z in zip(S, Z)]
    if borde: cinta(Q, ancho + .17, .14, .02, borde)
    cinta(Q, ancho, .14, .12, c); d = 0
    for (x, y, z), (x2, y2, z2) in zip(Q, Q[1:]):
        d += math.dist((x, y), (x2, y2)); g = math.degrees(math.atan2(y2 - y, x2 - x))
        if d % 1.0 < .5: caja(x, y, z + .27, .2, .13, .04, raya, .015, (0, 0, g))
    return Q
def pon(f, u, v, e=1, giro=0, espejo=False, alza=None):
    """planta en el mapa cualquier pieza ya dibujada: la apoya en el suelo sin que importe dónde tenga el centro"""
    antes = set(bpy.data.objects); f(); bpy.context.view_layer.update(); nue = [o for o in bpy.data.objects if o not in antes]; z0 = min((o.matrix_world @ Vector(q)).z for o in nue if o.type in ('MESH', 'CURVE', 'FONT') for q in o.bound_box) if alza is None else alza
    em = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(em)
    for o in nue:
        if o.type == 'LIGHT': bpy.data.objects.remove(o)
        elif o.parent is None: o.parent = em
    x, y, _ = P(1 - u if espejo else u, v); em.location = (x, y, nivel(y) - z0 * e); em.scale = (e, e, e); em.rotation_euler = (0, 0, math.radians(giro)); return em
def cosa(n): g, k, *r = M.D[n]; return lambda: g(k)
def maq(n):
    def f(): v = E.__dict__['base']; E.__dict__['base'] = lambda c: None; E.UN[n](); E.__dict__['base'] = v
    return f
# ── plantas y cositas ──
def cactus(e=1, c='#1FA66A'):
    def f(): tubo([(0, 0, 0), (0, 0, 1.7)], .34, c); tubo([(0, 0, .7), (-.75, 0, .75), (-.75, 0, 1.35)], .2, c); tubo([(0, 0, .95), (.7, 0, 1.0), (.7, 0, 1.55)], .2, c); [bola(math.cos(a) * .16, math.sin(a) * .16 - .05, 2.02, .13, '#FF5FA2') for a in (0, 1.6, 3.2, 4.8)]
    return f
def arbol(c, t='#8A5A34'):
    def f(): tubo([(0, 0, 0), (.05, 0, .8)], .16, t); [bola(x, y, z, r, c, tx='tela') for x, y, z, r in ((0, 0, 1.4, .72), (-.48, -.1, 1.15, .5), (.5, -.08, 1.2, .52), (.1, -.3, 1.75, .45))]
    return f
def mata(c, c2):
    def f(): [bola(x, y, .16, r, c, (1, 1, .85), tx='tela') for x, y, r in ((0, 0, .3), (.3, .05, .22), (-.28, .02, .2))]; [bola(x, -.22, z, .07, c2) for x, z in ((-.12, .3), (.14, .38), (.34, .22))]
    return f
def piedra(c):
    return lambda: [bola(0, 0, .12, .3, c, (1.2, .9, .75)), bola(.32, -.05, .06, .17, c, (1.1, .9, .8))]
def flor(c):
    def f(): tubo([(0, 0, 0), (.03, 0, .5)], .045, '#2C8F4E'); [bola(.15 * math.cos(a), -.04, .58 + .15 * math.sin(a), .1, c, (1, .5, 1)) for a in (i * 1.2566 for i in range(5))]; bola(0, -.1, .58, .09, '#FFD23F')
    return f
def palmera(): F2 = E.F; F2.palma(0, 0, 2.6, .72)
def casita(c, t):
    def f(): caja(0, 0, .6, 1.2, 1.1, 1.2, c, .08); caja(0, 0, 1.25, 1.35, 1.25, .14, t, .05); caja(-.25, -.56, .4, .34, .06, .8, t, .03); caja(.3, -.56, .72, .34, .06, .34, '#FFF3C4', .03)
    return f
def farol(c): return lambda: [cil(0, 0, .9, .06, 1.8, c, .02), caja(0, 0, 1.95, .34, .34, .42, '#FFE58A', .06, luz=.7), cil(0, 0, 2.24, .28, .14, c, .02, r2=.05)]
def linterna(): tubo([(0, 0, 0), (0, 0, 2.0), (.5, 0, 2.15)], .05, '#7A3E22'); bola(.5, 0, 1.62, .36, '#FF4D4D', (1, 1, 1.1), luz=.3); [aro(.5, 0, 1.62 + d, .3, .025, '#C22E2E') for d in (-.18, .18)]; cil(.5, 0, 2.02, .18, .07, N, .02); cil(.5, 0, 1.22, .18, .07, N, .02)
def sombrilla(a, b):
    def f(): cil(0, 0, .85, .05, 1.7, W, .02); [bola(.62 * math.cos(k * .785), .62 * math.sin(k * .785), 1.62, .36, (a, b)[k % 2], (1, 1, .5)) for k in range(8)]; bola(0, 0, 1.78, .55, a, (1, 1, .5)); bola(0, 0, 2.1, .09, b)
    return f
def torii(): E.F.torii(0, 0, .75)
def torre(): 
    C = '#C98A4B'; [tubo([(s * 1.0, d * .5, 0), (s * .45, d * .22, 1.6), (s * .12, 0, 4.4)], .1, C) for s in (-1, 1) for d in (-1, 1)]; [caja(0, 0, z, a, a * .6, .14, '#E0A565', .03) for z, a in ((1.0, 1.75), (2.1, 1.0), (3.3, .6))]; bola(0, 0, 4.55, .16, '#FFD23F', luz=.5); [tubo([(s * .8, -.4, .3), (-s * .45, -.3, 1.6)], .05, C) for s in (-1, 1)]
def fuji(): cil(0, 0, 1.6, 3.4, 3.2, '#6C7BE0', .1, r2=.8); cil(0, 0, 2.75, 1.42, 1.0, W, .1, r2=.72); [bola(1.28 * math.cos(a), 1.28 * math.sin(a), 2.28, .32, W) for a in (i * .628 for i in range(10))]
def cerro(c, r=2, e=.8): return lambda: bola(0, 0, 0, r, c, (1.25, .8, e), brillo=.7)
def carro(c):
    def f(): caja(0, 0, .42, 1.9, .95, .5, c, .2, brillo=.25); caja(.05, 0, .82, 1.05, .82, .5, '#FFF3DC', .2); caja(.05, -.42, .84, .8, .04, .28, '#2D6F95', .05); [cil(s * .6, d * .45, .2, .22, .16, N, .05, (90, 0, 0)) for s in (-1, 1) for d in (-1, 1)]
    return f
def ola(c): return lambda: [tubo([(-.7, 0, .05), (-.35, 0, .2), (0, 0, .05), (.35, 0, .2), (.7, 0, .05)], .07, c)]
def vela(c): return lambda: [bola(0, 0, .22, .6, c, (1.5, .65, .5)), cil(0, 0, 1.0, .04, 1.6, '#8A5A34', .01), bola(.32, 0, 1.0, .55, W, (.6, .12, 1.15))]
def flotador(): aro(0, 0, .3, .75, .3, '#FF5E4D'); [aro(0, 0, .3, .75, .31, W).__setattr__('scale', (1, 1, 1)) for _ in ()]; [bola(.75 * math.cos(a), .75 * math.sin(a), .34, .33, W, (.8, .8, 1)) for a in (.4, 1.97, 3.54, 5.11)]; bola(0, .1, .55, .42, '#FFD23F'); bola(0, -.1, 1.08, .3, '#FFD23F'); bola(0, -.4, 1.02, .13, '#FF8A3D', (1.2, 1, .6)); [bola(s * .12, -.35, 1.18, .05, N) for s in (-1, 1)]
def estrella(): bola(0, 0, .1, .2, '#FF7A5C', (1, 1, .6)); [tubo([(0, 0, .1), (.4 * math.cos(a), .4 * math.sin(a), .08)], .1, '#FF7A5C') for a in (i * 1.2566 + .3 for i in range(5))]
def flamenco(): tubo([(0, 0, 0), (0, 0, .8)], .04, '#FF6FA8'); bola(0, 0, 1.0, .38, '#FF6FA8', (1.3, .8, .85)); tubo([(-.35, 0, 1.05), (-.65, 0, 1.4), (-.4, 0, 1.8), (-.55, 0, 1.95)], .08, '#FF6FA8'); bola(-.55, 0, 1.95, .15, '#FF6FA8'); bola(-.75, 0, 1.9, .08, N, (1.4, 1, .8))
# ── cada mundo: capas de adelante atrás, carretera, letrero final, cosas grandes junto a cada parada y relleno ──
MU = {
 'en1': dict(capas=('#FF6B3D', '#FF8A3D', '#FFB02E', '#FFC94A', '#FF9F5A', '#FFD873'), via=('#7A4FE0', '#FFF3DC', '#5B34C4'), fin=('u1', 1.25, -14), cerros=('#F26B5B', '#FF9A6B', '#E2557A'), esp=False,
   cosas=[(cosa('pancakes'), .80, .815, .78, 0), (cosa('ketchup'), .17, .655, .62, 8), (cosa('coffee'), .80, .50, .72, 0), (cosa('icecream'), .17, .345, .62, -8), (carro('#19B5C8'), .83, .945, .85, 24)], rel=(cactus(), cactus(c='#2BC07A'), piedra('#E8523F'), piedra('#FFE0A0'), flor('#FF5FA2'), mata('#1FA66A', '#FFE14D'))),
 'en2': dict(capas=('#8E5BF0', '#B56BF2', '#F266B8', '#FF8FC0', '#FFB0A0', '#C98BFF'), via=('#FFD23F', '#FF5FA2', '#F2A51F'), fin=('u2', 1.2, 10), cerros=('#7C6BF0', '#5FA8FF', '#A98BFF'), esp=True,
   cosas=[(cosa('suitcase'), .80, .815, .68, 0), (cosa('key'), .17, .655, .68, 0), (cosa('bed'), .80, .50, .72, 10), (cosa('phone'), .18, .345, .62, 0), (carro('#19C2B5'), .83, .945, .85, 24)], rel=(palmera, flamenco, mata('#19B5A0', '#FFE14D'), flor('#FFF3DC'), piedra('#6B45D6'), flamenco)),
 'es1': dict(capas=('#19B86B', '#4CCB52', '#93DB45', '#35C98C', '#16B5A0', '#6BD85A'), via=('#FF5E4D', '#FFF3DC', '#D63C3C'), fin=('e1', 1.2, -8), cerros=('#0FA06A', '#23B57A', '#128F72'), esp=False,
   cosas=[(cosa('arepita'), .80, .815, .72, 0), (casita('#FFC22E', '#E8477A'), .13, .66, 1.05, 14), (cosa('mango'), .81, .50, .72, 0), (cosa('mochila'), .17, .345, .66, 0), (casita('#3FA9F5', '#FF7A3D'), .87, .945, 1.05, -14)], rel=(casita('#FF7AA8', '#7A4FE0'), arbol('#FFD23F'), arbol('#FF7AB6'), palmera, flor('#FF5FA2'), mata('#0E8F5A', '#FFE14D'), casita('#FF8A3D', '#17918F'))),
 'es2': dict(capas=('#FFD15C', '#FFE08A', '#22CFCB', '#16BBD6', '#1FA5E6', '#4FD8E0'), via=('#FF7A5C', '#FFF3DC', '#E2543F'), fin=('e2', 1.2, 8), cerros=('#2FBF71', '#58D06A', '#1FA98C'), esp=True,
   cosas=[(cosa('coco'), .80, .815, .72, 0), (flotador, .16, .655, 1.0, 0), (vela('#FF5FA2'), .81, .49, 1.2, 12), (cosa('caracola'), .17, .345, .62, 0), (cosa('cava'), .83, .945, .58, 16)], rel=(palmera, piedra('#FF9F6B'), sombrilla('#7A4FE0', '#FFE14D'), flor('#FF5FA2'), estrella), agua=(vela('#FFD23F'), ola(W), ola('#BFF3F2'), ola(W), vela('#7A4FE0'), ola(W), ola('#BFF3F2'))),
 'fr1': dict(capas=('#FF7F9C', '#FF9FB5', '#FFB99B', '#C79BFF', '#9B8CFF', '#FFC4DA'), via=('#3D5BE0', '#FFF3DC', '#2A3FB0'), fin=('d_fr1', .98, -10), cerros=('#8E7CF5', '#B79CFF', '#FF9CC2'), esp=False,
   cosas=[(cosa('croissant'), .80, .815, .72, 0), (torre, .15, .655, .95, 20), (cosa('macaron'), .81, .50, .74, 0), (cosa('beret'), .17, .345, .7, 0), (cosa('coffee'), .84, .945, .6, 0)], rel=(arbol('#FF6F91'), arbol('#FFD23F'), farol('#2A2F55'), casita('#FFF0D9', '#5B6BE0'), flor('#FF4D6D'), mata('#2FB57A', '#FFF3DC'))),
 'ja1': dict(capas=('#FF7A59', '#FF9E5E', '#FFC25E', '#FF8FB0', '#F56FA1', '#FFB7C9'), via=('#2F4B9E', '#FFF3DC', '#8A4B2E'), fin=('d_ja1', 1.15, 8), cerros=('#7FC96B', '#59B87A', '#A5D85F'), esp=True,
   cosas=[(cosa('onigiri'), .80, .815, .74, 0), (torii, .15, .655, 1.1, 14), (cosa('daruma'), .81, .50, .74, 0), (cosa('dango'), .17, .345, .7, 8), (cosa('tako'), .84, .945, .6, 0)], rel=(arbol('#FF9CC8'), arbol('#FFB3D1'), linterna, mata('#4FB56A', '#FF5F7A'), piedra('#B9A7E8'), arbol('#F2453D'))),
}
def camara(sc, h, w, muestras, sal):
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = max(AL, AN) if h > w else AN; cd.clip_end = 200; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = (0, -80 * math.cos(IN), 80 * math.sin(IN)); c.rotation_euler = (math.radians(90) - IN, 0, 0); sc.camera = c
    for r, e, col, a in (((44, -26, 0), 3.1, (1, .95, .86), .12), ((58, 40, 0), .8, (.75, .85, 1), .5)): d = bpy.data.lights.new('s', 'SUN'); d.energy = e; d.color = col; d.angle = a; o = bpy.data.objects.new('s', d); bpy.context.collection.objects.link(o); o.rotation_euler = [math.radians(x) for x in r]
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (.95, .93, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .55
    sc.render.engine = 'CYCLES'; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('HILOS', 4)); sc.cycles.samples = muestras; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 4; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = -.12
    sc.render.resolution_x, sc.render.resolution_y = w, h; sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.quality = 82; sc.render.filepath = sal; bpy.ops.render.render(write_still=True)
def mapa(n, sal, rap):
    limpia(); CAPAS.clear(); m = MU[n]; es = m['esp']
    for i, (v, c) in enumerate(zip((1.3, .86, .70, .54, .40, .265), m['capas'])): capa(v, c, i, n + str(i))
    CAPAS.pop(0); S = camino(es); carretera(S, m['via'][0], m['via'][1], borde=m['via'][2])
    for (u, r, e), c in zip(((.08, 2.5, .62), (.92, 2.8, .72), (.5, 2.4, .5)), m['cerros']): pon(cerro(c, r, e), u, .135, 1, 0, alza=0)
    if n == 'ja1': pon(fuji, .80, .10, 1.0, 0)
    pon(maq(m['fin'][0]), .5, .195, m['fin'][1] * .78, m['fin'][2]); [pon(f, u, v, e, g, es) for f, u, v, e, g in m['cosas']]
    # relleno: donde no pise la carretera, las paradas, lo grande ni a otra planta
    random.seed(n); O = [(u if not es else 1 - u, v, 1.75) for _, u, v, *_ in m['cosas']] + [(q[0], q[1], 1.35) for q in S[::2]] + [(.5, .20, 3.0), (.5, .165, 2.6)] + [((u if not es else 1 - u), v, 1.5) for u, v in GENTE]; k = 0
    for _ in range(900):
        u, v = random.uniform(.03, .97), random.uniform(.225, 1.0); d = lambda a, b: math.hypot((a[0] - b[0]) * AN, (a[1] - b[1]) * AL)
        if all(d((u, v), o) > o[2] for o in O): pon((lambda R: R[k % len(R)])(m['rel'] if n != 'es2' or v > .73 else m['agua']), u, v, random.uniform(.5, .72), random.uniform(-25, 25)); O.append((u, v, 1.0)); k += 1
    e = .4 if rap else 1; camara(bpy.context.scene, int(2200 * e), int(1000 * e), 8 if rap else 26, sal); print(n, 'plantas', k, flush=True)
# ── las piezas sueltas del menú ──
def ojazos(x, y, z, e, m=.12): [(bola(x + s * e * 1.08, y, z, e, W, (1, .55, 1.1), brillo=.15), bola(x + s * e * (1.08 - m), y - e * .42, z - e * .05, e * .52, N, (1, .5, 1.05), brillo=.1), bola(x + s * e * (1.08 - m) - e * .16, y - e * .68, z + e * .18, e * .15, W, luz=.6)) for s in (-1, 1)]
def pedestal(a, b, c): cil(0, 0, .16, 1.5, .5, b, .16, brillo=.35); cil(0, 0, .5, 1.36, .36, a, .15, brillo=.3); aro(0, 0, .69, 1.05, .07, c, brillo=.3)
def sabana():
    c = '#F4EEFF'; bm = bmesh.new(); n, m = 72, 22; V = []
    for j in range(m + 1):
        t = j / m; r = 1.0 * math.sin(min(1, t * 1.7) * math.pi / 2) * (1 + .22 * max(0, t - .5)); z = 1.05 + 1.0 * math.cos(min(1, t * 1.7) * math.pi / 2) - 1.75 * max(0, t - .5) * 1.15; V.append([bm.verts.new((r * (1 + .13 * max(0, t - .3) * math.cos(9 * k / n * 2 * math.pi)) * math.cos(k / n * 2 * math.pi), .9 * r * (1 + .13 * max(0, t - .3) * math.cos(9 * k / n * 2 * math.pi)) * math.sin(k / n * 2 * math.pi), z + .05 * t * math.cos(9 * k / n * 2 * math.pi + 1))) for k in range(n)])
    [bm.faces.new((V[j][k], V[j + 1][k], V[j + 1][(k + 1) % n], V[j][(k + 1) % n])) for j in range(m) for k in range(n)]; bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=.0005); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); me = bpy.data.meshes.new('s'); bm.to_mesh(me); bm.free(); me.polygons.foreach_set('use_smooth', [True] * len(me.polygons)); me.materials.append(mat(c, .8, tx='tela')); o = bpy.data.objects.new('s', me); bpy.context.collection.objects.link(o); bola(0, 0, .8, .8, '#8B7BC9', (1, .85, 1.2))
    ojos_ = [bola(s * .3, -.80, 1.32, .13, '#2A2150', (1, .4, 1.25)) for s in (-1, 1)]; texto('?', 0, -1.02, .62, .8, '#FF5FA2', .05)
def regalo(): caja(0, 0, .6, 1.7, 1.5, 1.2, '#FF4D7E', .12); caja(0, 0, 1.3, 1.9, 1.7, .34, '#FF7AA0', .1); caja(0, 0, .75, .36, 1.56, 1.46, '#FFD23F', .06); caja(0, 0, .75, 1.76, .36, 1.42, '#FFD23F', .06); [aro(s * .36, 0, 1.75, .32, .11, '#FFD23F', (90, s * 25, 0)) for s in (-1, 1)]; bola(0, -.05, 1.62, .18, '#F2B01E'); ojazos(0, -.80, .72, .2)
def gafete(): caja(0, 0, 0, 2.3, .3, 1.7, '#35B8F0', .26, brillo=.25); caja(0, -.14, -.2, 2.02, .1, 1.05, '#FFF8E8', .12); ojazos(0, -.24, -.05, .25); tubo([(-.28, -.24, -.48), (0, -.26, -.6), (.28, -.24, -.48)], .05, '#C22334'); caja(0, -.02, 1.02, .8, .22, .36, '#FFD23F', .1, brillo=.2); [tubo([(s * .25, .1, 1.1), (s * .8, .2, 1.9)], .07, '#FF4D6D') for s in (-1, 1)]
def reloj_():
    cil(0, 0, 0, 1.15, .5, '#A45CF0', .16, (90, 0, 0), brillo=.25); cil(0, -.24, 0, .93, .1, '#FFF8E8', .03, (90, 0, 0)); [bola(s * .72, 0, 1.05, .42, '#FFD23F', (1, .8, .75), (0, s * 35, 0), brillo=.15) for s in (-1, 1)]; [tubo([(s * .6, 0, -.95), (s * .85, 0, -1.35)], .12, '#FFD23F') for s in (-1, 1)]; ojazos(0, -.33, .22, .24); tubo([(0, -.34, -.3), (-.42, -.34, -.12)], .06, N); tubo([(0, -.34, -.3), (.5, -.34, -.42)], .05, '#FF4D4D'); bola(0, -.36, -.3, .09, N)
def ic_ruta():
    for i, c in enumerate(('#35C98C', '#FFD23F', '#35B8F0')): caja((i - 1) * .92, 0, 0, .98, .16, 2.2, c, .06, (0, 0, (18, -18, 18)[i]))
    tubo([(-1.2, -.25, -.7), (-.5, -.3, -.1), (.1, -.3, -.55), (.6, -.3, .1)], .09, '#FFF3DC'); bola(.55, -.45, .95, .55, '#FF4D4D', brillo=.25); cil(.55, -.45, .32, .02, .9, '#FF4D4D', .01, r2=.42, brillo=.25); ojazos(.55, -.92, 1.0, .19)
def ic_caso(): aro(0, 0, .3, 1.0, .2, '#FFB02E', (90, 0, 0), brillo=.2); cil(0, .05, .3, .95, .1, '#9BE8FF', .02, (90, 0, 0), brillo=.08); bola(0, -.1, .3, .62, W, (1, .5, 1), brillo=.12); bola(.08, -.38, .28, .34, '#7A4FE0', (1, .4, 1), brillo=.12); bola(.1, -.5, .28, .18, N, (1, .4, 1), brillo=.1); bola(.0, -.56, .4, .07, W, luz=.8); tubo([(.72, 0, -.45), (1.35, 0, -1.2)], .24, '#E8433F')
def ic_palabras(): maquina(1)
def ic_yo():
    C = '#FFC22E'; bola(0, .05, .1, 1.2, C, (1, .85, 1.08), tx='tela'); bola(0, -.42, .02, .88, '#C98A62', (1, .7, 1), tx='piel'); aro(0, -.62, .04, .9, .2, C, (90, 0, 0), tx='tela'); bola(0, -.75, .55, .55, '#2A1B18', (1.2, .35, .5)); ojazos(0, -1.02, .02, .2); tubo([(-.2, -1.02, -.4), (0, -1.06, -.48), (.2, -1.02, -.4)], .05, '#8E2F2B'); bola(.15, .1, 1.38, .2, C)
CB = ('#FF4D6D', '#FFC22E', '#35C98C', '#35B8F0', '#A45CF0')
def maquina(mini=0):
    """la máquina de palabras: traga nada y escupe bolas por la boca"""
    random.seed(7); cil(0, 0, -1.35, 1.15, .3, '#B3264A', .1); cil(0, 0, -.65, 1.05, 1.3, '#FF4D6D', .22, r2=.92, brillo=.25); aro(0, 0, .02, .98, .14, '#FFD23F', brillo=.2)
    R = 1.22; T = []
    for _ in range(2600):
        x, y, z = (random.uniform(-1, 1) for _ in range(3)); q = .24
        if x * x + y * y + z * z < (1 - q / R) ** 2 and z < .42 and all((x - a) ** 2 + (y - b) ** 2 + (z - c) ** 2 > (1.72 * q / R) ** 2 for a, b, c in T): T.append((x, y, z))
    [bola(x * R, y * R, 1.15 + z * R, .24, CB[i % 5], brillo=.22) for i, (x, y, z) in enumerate(T)]; g = bola(0, 0, 1.15, R, '#DFF6FF', vidrio=True); MATS_ = g.data.materials[0].node_tree.nodes['Principled BSDF'].inputs; MATS_['Alpha'].default_value = .13
    [bola(-.55, -.86, 1.75, .16, W, (1.3, .3, 1.7), (0, 30, 0), luz=.8)]; cil(0, 0, 2.36, .62, .2, '#FFD23F', .08, brillo=.2); cil(0, 0, 2.52, .3, .2, '#FF4D6D', .08)
    ojazos(0, -.98, -.28, .2); bola(0, -.93, -.95, .36, '#7A1230', (1.35, .5, .72)); aro(0, -.98, -.95, .4, .085, '#FFD23F', (90, 0, 0), brillo=.2).__setattr__('scale', (1.2, .75, 1))
    if mini: cil(1.12, -.1, -.5, .3, .16, '#FFD23F', .05, (0, 90, 0))
def perilla(): cil(0, 0, 0, .9, .3, '#FFD23F', .12, (90, 0, 0), brillo=.2); caja(0, -.28, 0, .42, .36, 1.75, '#FFF3DC', .16, brillo=.25); cil(0, -.4, 0, .14, .3, '#F2A51F', .05, (90, 0, 0))
def esfera(c): bola(0, 0, 0, 1, c, brillo=.2); aro(0, 0, 0, 1.0, .06, W, (0, 0, 0), brillo=.3)
def nube(): [bola(x, y, z, r, '#FFFFFF', tx='tela') for x, y, z, r in ((-1.1, 0, 0, .62), (-.35, 0, .3, .85), (.55, 0, .22, .74), (1.25, 0, -.02, .52), (.1, -.2, -.1, .7))]
PZ = {'n_ped_a': (lambda: pedestal('#FF4D4D', '#C22334', '#FFD23F'), 420, 300, (0, 0, .4), 3.3, 36), 'n_ped_h': (lambda: pedestal('#FFD23F', '#E09A14', '#FFF3DC'), 420, 300, (0, 0, .4), 3.3, 36), 'n_ped_c': (lambda: pedestal('#E9E2FA', '#A99BD0', '#C9BDE8'), 420, 300, (0, 0, .4), 3.3, 36),
      'n_sabana': (sabana, 360, 400, (0, 0, .95), 2.75, 20), 'n_regalo': (regalo, 380, 380, (0, 0, .95), 2.7, 18), 'n_gafete': (gafete, 300, 340, (0, 0, .4), 2.7, 8), 'n_reloj': (reloj_, 300, 320, (0, 0, .05), 2.8, 8), 'n_ruta': (ic_ruta, 240, 240, (0, 0, .2), 3.2, 8), 'n_caso': (ic_caso, 240, 240, (.2, 0, -.05), 3.1, 6), 'n_palabras': (ic_palabras, 240, 240, (0, 0, .55), 4.2, 8), 'n_yo': (ic_yo, 240, 240, (0, 0, .15), 3.0, 4),
      'n_maquina': (maquina, 640, 900, (0, 0, .55), 4.25, 8), 'n_perilla': (perilla, 260, 260, (0, 0, 0), 2.2, 4), 'n_nube': (nube, 420, 240, (.05, 0, .2), 3.7, 6), **{f'n_bola{i}': ((lambda c: lambda: esfera(c))(c), 220, 220, (0, 0, 0), 2.2, 14) for i, c in enumerate(CB)}}
def pieza(n, sal, rap):
    f, w, h, c, ancho, inc = PZ[n]; limpia(); f(); sc = bpy.context.scene; cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = ancho; a = math.radians(inc); o = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(o); o.location = Vector(c) + Vector((0, -20 * math.cos(a), 20 * math.sin(a))); o.rotation_euler = (math.radians(90) - a, 0, 0); sc.camera = o
    kit._luz((-5, -7, 8), 1000, 4, (1, .96, .9), c); kit._luz((6, -6, 3), 380, 6, (.85, .9, 1), c); kit._luz((1, 6, 7), 600, 3, (1, .85, .95), c); wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (.95, .93, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .55
    sc.render.engine = 'CYCLES'; sc.render.threads_mode = 'FIXED'; sc.render.threads = int(os.environ.get('HILOS', 4)); sc.cycles.samples = 10 if rap else 48; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 6; sc.cycles.transparent_max_bounces = 8; sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'; sc.view_settings.exposure = -.1
    sc.render.resolution_x, sc.render.resolution_y = (w // 2, h // 2) if rap else (w, h); sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.quality = 86; sc.render.filepath = sal; bpy.ops.render.render(write_still=True)
def recorta(f):
    from PIL import Image; i = Image.open(f).convert('RGBA'); i.crop(i.getchannel('A').point(lambda a: 255 * (a > 12)).getbbox()).save(f, quality=86, method=6)
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido']
    for n in a or [*('mapa_' + k for k in MU), *PZ]: (mapa(n[5:], f'{out}/{n}.webp', rap) if n[:5] == 'mapa_' else pieza(n, f'{out}/{n}.webp', rap)); recorta(f'{out}/{n}.webp') if n in PZ else None; print('hecho', n, flush=True)
