"""Dibujos de Tiza hechos con Blender (Cycles, sin interfaz).

Uso:  python arte.py CARPETA_SALIDA [nombre ...]
Necesita el paquete `bpy` (pip install bpy). Cada dibujo sale como PNG con fondo
transparente; `armar.py` los reduce y los convierte a WebP antes de meterlos en index.html.
"""
import bpy, sys, os, math
from math import radians as R

SALIDA = sys.argv[1] if len(sys.argv) > 1 else '/tmp/arte'
SOLO = sys.argv[2:]
RES, MUESTRAS = 512, 72
AZUL, AZUL2, AMAR, BLANCO, NEGRO, VERDE, NARANJA, ROJO, MORADO, GRIS = '#1e7be0', '#1560b8', '#ffc62e', '#ffffff', '#23232b', '#2fb86e', '#ff8a3d', '#ff5a5f', '#8e5be8', '#dfe3ea'
MATS = {}


def lin(h):
    h = h.lstrip('#')
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4))


def mat(color, rug=.45, luz=0, metal=0):
    k = (color, rug, luz, metal)
    if k not in MATS:
        m = bpy.data.materials.new(color)
        m.use_nodes = True
        b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
        b.inputs['Base Color'].default_value = (*lin(color), 1)
        b.inputs['Roughness'].default_value = rug
        b.inputs['Metallic'].default_value = metal
        if luz:
            b.inputs['Emission Color'].default_value = (*lin(color), 1)
            b.inputs['Emission Strength'].default_value = luz
        MATS[k] = m
    return MATS[k]


def listo(o, color, rug=.45, luz=0, metal=0):
    bpy.ops.object.shade_smooth()
    o.data.materials.append(mat(color, rug, luz, metal))
    return o


def esfera(pos, esc, color, rot=(0, 0, 0), rug=.45, luz=0, metal=0):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=64, ring_count=32, radius=1, location=pos, rotation=[R(a) for a in rot])
    o = bpy.context.object
    o.scale = esc if isinstance(esc, (tuple, list)) else (esc, esc, esc)
    return listo(o, color, rug, luz, metal)


def duro(o, bisel, seg=8):
    if bisel:
        m = o.modifiers.new('bisel', 'BEVEL')
        m.width, m.segments, m.limit_method = bisel, seg, 'ANGLE'
        o.modifiers.new('normales', 'WEIGHTED_NORMAL').keep_sharp = True
    return o


def caja(pos, esc, color, rot=(0, 0, 0), bisel=.08, rug=.45):
    bpy.ops.mesh.primitive_cube_add(size=1, location=pos, rotation=[R(a) for a in rot])
    o = bpy.context.object
    o.scale = esc
    bpy.ops.object.transform_apply(scale=True)
    return listo(duro(o, bisel), color, rug)


def cilindro(pos, r, alto, color, rot=(0, 0, 0), bisel=.04, rug=.45, r2=None, luz=0, metal=0):
    if r2 is None:
        bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=alto, location=pos, rotation=[R(a) for a in rot])
    else:
        bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r, radius2=r2, depth=alto, location=pos, rotation=[R(a) for a in rot])
    return listo(duro(bpy.context.object, bisel), color, rug, luz, metal)


def toro(pos, r, grosor, color, rot=(0, 0, 0), rug=.45, metal=0):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=grosor, major_segments=64, minor_segments=24, location=pos, rotation=[R(a) for a in rot])
    return listo(bpy.context.object, color, rug, 0, metal)


def letra(txt, pos, tam, color, rot=(90, 0, 0), fondo=.12, bisel=.035, rug=.4):
    bpy.ops.object.text_add(location=pos, rotation=[R(a) for a in rot])
    o = bpy.context.object
    d = o.data
    d.body, d.size, d.extrude, d.bevel_depth, d.bevel_resolution, d.align_x, d.align_y = txt, tam, fondo, bisel, 5, 'CENTER', 'CENTER'
    o.data.materials.append(mat(color, rug))
    return o


def estrella(pos, r, color, rot=(90, 0, 0), fondo=.16, puntas=5, rug=.35, luz=0):
    v, c = [], []
    for i in range(puntas * 2):
        a = math.pi / 2 + i * math.pi / puntas
        rr = r if i % 2 == 0 else r * .5
        v.append((rr * math.cos(a), rr * math.sin(a), 0))
    me = bpy.data.meshes.new('estrella')
    me.from_pydata(v, [], [list(range(puntas * 2))])
    o = bpy.data.objects.new('estrella', me)
    bpy.context.collection.objects.link(o)
    bpy.context.view_layer.objects.active = o
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True)
    o.location, o.rotation_euler = pos, [R(a) for a in rot]
    s = o.modifiers.new('grosor', 'SOLIDIFY')
    s.thickness, s.offset = fondo, 0
    duro(o, fondo * .42, 6)
    return listo(o, color, rug, luz)


def grupo(pos, partes, rot=(0, 0, 0)):
    """Junta piezas bajo un punto de giro: así se mueve la cabeza o un ala entera."""
    bpy.ops.object.empty_add(location=pos)
    e = bpy.context.object
    bpy.context.view_layer.update()
    for p in partes:
        p.parent = e
        p.matrix_parent_inverse = e.matrix_world.inverted()
    e.rotation_euler = [R(a) for a in rot]
    return e


def escena(mira=(0, 0, 1.72), dist=8.6, alto=2.5, lente=62):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'
    sc.cycles.device, sc.cycles.samples, sc.cycles.use_denoising = 'CPU', MUESTRAS, True
    sc.render.film_transparent = True
    sc.render.resolution_x = sc.render.resolution_y = RES
    sc.render.image_settings.file_format, sc.render.image_settings.color_mode = 'PNG', 'RGBA'
    sc.view_settings.view_transform, sc.view_settings.look = 'Standard', 'None'
    w = bpy.data.worlds.new('mundo')
    sc.world = w
    w.use_nodes = True
    fondo = next(n for n in w.node_tree.nodes if n.type == 'BACKGROUND')
    fondo.inputs[0].default_value, fondo.inputs[1].default_value = (1, 1, 1, 1), .5
    for pos, fuerza, tam, color in (((-5, -6, 8), 1100, 7, (1, .97, .92)), ((6, -5, 4), 320, 8, (.9, .95, 1)), ((0, 6, 6), 600, 6, (1, 1, 1))):
        bpy.ops.object.light_add(type='AREA', location=pos)
        l = bpy.context.object
        l.data.energy, l.data.size, l.data.color = fuerza, tam, color
        apunta(l, (0, 0, 1.5))
    bpy.ops.mesh.primitive_plane_add(size=40, location=(0, 0, 0))
    bpy.context.object.is_shadow_catcher = True
    bpy.ops.object.camera_add(location=(0, -dist, alto))
    cam = bpy.context.object
    cam.data.lens = lente
    apunta(cam, mira)
    sc.camera = cam


def apunta(o, punto):
    bpy.ops.object.empty_add(location=punto)
    t = o.constraints.new('TRACK_TO')
    t.target, t.track_axis, t.up_axis = bpy.context.object, 'TRACK_NEGATIVE_Z', 'UP_Y'


def loro(alaI=(0, 0), alaD=(0, 0), cabeza=(0, 0, 0), pico=0, ojos='abiertos', cuerpo=(0, 0, 0)):
    """Guacamaya azul y amarilla. ala = (grados que sube hacia fuera, grados que viene hacia delante)."""
    piezas = [esfera((0, 0, 1.2), (1.02, .92, 1.18), AZUL), esfera((0, -.47, 1.08), (.74, .56, .9), AMAR),
              esfera((0, .95, .55), (.2, .75, .16), ROJO, rot=(-28, 0, 0)), esfera((.22, .9, .5), (.16, .62, .13), AZUL2, rot=(-28, 0, 14)),
              esfera((-.22, .9, .5), (.16, .62, .13), AZUL2, rot=(-28, 0, -14))]
    for x in (-.38, .38):
        piezas.append(esfera((x, -.38, .1), (.3, .42, .13), NARANJA))
    cab = [esfera((0, 0, 2.55), (.86, .82, .8), AZUL), esfera((0, -.22, 3.28), (.13, .12, .3), VERDE, rot=(-12, 0, 0)),
           esfera((.2, -.15, 3.2), (.11, .1, .24), VERDE, rot=(-10, 28, 0)), esfera((-.2, -.15, 3.2), (.11, .1, .24), VERDE, rot=(-10, -28, 0))]
    for x in (-.36, .36):
        cab.append(esfera((x, -.5, 2.6), (.37, .34, .4), BLANCO))
        if ojos == 'feliz':
            cab.append(toro((x, -.84, 2.6), .13, .045, NEGRO, rot=(90, 0, 0)))
            cab.append(esfera((x, -.83, 2.5), (.2, .08, .12), BLANCO))
        else:
            cab.append(esfera((x, -.78, 2.63), .17, NEGRO, rug=.25))
            cab.append(esfera((x + .06, -.93, 2.7), .05, BLANCO, luz=1))
    sup = esfera((0, -.9, 2.33), (.3, .46, .25), NEGRO, rot=(38, 0, 0), rug=.28)
    inf = esfera((0, -.78, 2.13), (.2, .26, .12), '#3a3a45', rug=.3)
    lengua = esfera((0, -.8, 2.17), (.12, .17, .05), ROJO)
    cab += [sup, grupo((0, -.55, 2.2), [inf, lengua], rot=(-pico, 0, 0))]
    piezas.append(grupo((0, 0, 2.0), cab, rot=cabeza))
    for lado, (sube, delante) in ((1, alaI), (-1, alaD)):
        ala = [esfera((lado * 1.02, .05, 1.15), (.2, .5, .78), AZUL2), esfera((lado * 1.08, .05, .62), (.15, .36, .34), AMAR)]
        piezas.append(grupo((lado * .9, .05, 1.85), ala, rot=(-delante, -lado * sube, 0)))
    return grupo((0, 0, 0), piezas, rot=cuerpo)


def bocadillo(pos, color=BLANCO, tam=1.0, puntos=True):
    caja(pos, (1.5 * tam, .3 * tam, 1.05 * tam), color, bisel=.3 * tam)
    cilindro((pos[0] - .45 * tam, pos[1], pos[2] - .62 * tam), .2 * tam, .26 * tam, color, rot=(90, 0, 0), bisel=0, r2=0)
    if puntos:
        for i, c in enumerate((AZUL, VERDE, NARANJA)):
            esfera((pos[0] + (i - 1) * .38 * tam, pos[1] - .2 * tam, pos[2]), .13 * tam, c)


DIBUJOS = {}


def dibujo(f):
    DIBUJOS[f.__name__] = f
    return f


@dibujo
def hola():
    escena()
    loro(alaI=(150, 10), cabeza=(0, 8, 0), pico=14)


@dibujo
def idea():
    escena(mira=(.4, 0, 1.9), dist=9.6)
    loro(alaI=(118, 30), cabeza=(-6, -8, 0), pico=10)
    esfera((1.75, -.3, 3.35), .46, '#ffe066', rug=.2, luz=2.2)
    cilindro((1.75, -.3, 2.86), .2, .26, GRIS, bisel=.03)


@dibujo
def habla():
    escena(mira=(.75, 0, 1.95), dist=10.6)
    loro(alaI=(60, 70), cabeza=(0, 6, 0), pico=24)
    bocadillo((2.0, -.2, 3.25))


@dibujo
def duda():
    escena(mira=(.4, 0, 1.9), dist=9.6)
    loro(alaD=(30, 95), cabeza=(0, -14, 0))
    letra('?', (1.7, -.3, 3.15), 1.5, NARANJA)


@dibujo
def fiesta():
    escena(mira=(0, 0, 2.05), dist=11)
    loro(alaI=(152, 0), alaD=(152, 0), ojos='feliz', pico=22, cabeza=(-8, 0, 0))
    for x, z, c, r in ((-1.9, 3.5, AMAR, 20), (1.95, 3.3, ROJO, -15), (-2.2, 1.9, VERDE, -10), (2.2, 1.7, MORADO, 25), (0, 4.0, NARANJA, 0)):
        estrella((x, -.3, z), .3, c, rot=(90, r, 0), luz=.3)


@dibujo
def lapiz():
    escena(mira=(.45, 0, 1.75), dist=9.6)
    loro(alaI=(62, 62), cabeza=(8, 10, 0), pico=6)
    p = [cilindro((0, 0, 0), .15, 1.5, AMAR, bisel=.02), cilindro((0, 0, -.95), .15, .4, '#f3d2a2', bisel=0, r2=0, rot=(180, 0, 0)),
         cilindro((0, 0, .83), .155, .18, ROJO, bisel=.03)]
    grupo((0, 0, 0), p, rot=(0, 28, 0)).location = (1.72, -.55, 2.05)


# ---------- íconos de las actividades ----------
ORO = '#ffb81f'


def tarjeta(x, giro, color, dibuja, z=1.45, y=0):
    piezas = [caja((x, y, z), (1.3, .14, 1.8), color, bisel=.12)] + dibuja(x, y - .09, z)
    return grupo((x, y, z), piezas, rot=(0, giro, 0))


@dibujo
def i_regla():
    escena(mira=(0, 0, 1.75), dist=8.2, alto=2.6)
    esfera((0, 0, 2.05), .95, '#ffdf4d', rug=.2, luz=1.6)
    cilindro((0, 0, 1.0), .5, .5, GRIS, bisel=.06, metal=.6, rug=.3)
    cilindro((0, 0, .68), .36, .22, '#5c6370', bisel=.05)
    for a in (25, 65, 115, 155):
        x, z = math.cos(R(a)) * 1.62, math.sin(R(a)) * 1.62
        cilindro((x, 0, 2.05 + z), .075, .42, ORO, rot=(0, 90 - a, 0), bisel=.03, luz=.6)


@dibujo
def i_palabras():
    escena(mira=(0, 0, 1.45), dist=8.2, alto=2.6)
    tarjeta(-.62, 12, BLANCO, lambda x, y, z: [letra('A', (x, y, z), 1.25, AZUL)], y=.25)
    tarjeta(.62, -10, AMAR, lambda x, y, z: [letra('a', (x, y, z + .08), 1.35, ROJO)], y=-.15)


@dibujo
def i_repaso():
    escena(mira=(0, 0, 1.6), dist=8.4, alto=2.6)
    cilindro((0, 0, 1.55), 1.25, .42, ROJO, rot=(90, 0, 0), bisel=.1)
    cilindro((0, -.2, 1.55), 1.02, .1, BLANCO, rot=(90, 0, 0), bisel=.02)
    caja((0, -.3, 1.9), (.12, .08, .72), NEGRO, bisel=.03)
    caja((.27, -.3, 1.55), (.58, .08, .12), NEGRO, bisel=.03)
    esfera((0, -.3, 1.55), .11, NEGRO)
    for x in (-.85, .85):
        esfera((x, 0, 2.72), .34, ORO, metal=.4, rug=.3)
        esfera((x * .9, 0, .3), (.2, .2, .26), '#5c6370')


@dibujo
def i_memoria():
    escena(mira=(0, 0, 1.45), dist=8.2, alto=2.6)
    for x, g, y in ((-.66, 10, .2), (.66, -10, -.1)):
        tarjeta(x, g, BLANCO, lambda x, y, z: [estrella((x, y - .03, z), .46, ORO, fondo=.1)], y=y)


@dibujo
def i_cual():
    escena(mira=(0, 0, 1.55), dist=8.4, alto=2.6)
    p = []
    for i, (rr, c) in enumerate(((1.3, ROJO), (.98, BLANCO), (.66, ROJO), (.32, BLANCO))):
        p.append(cilindro((0, -.06 * i, 1.55), rr, .22, c, rot=(90, 0, 0), bisel=.03))
    p += [cilindro((0, -.95, 1.55), .06, 1.5, '#8b5a2b', rot=(90, 0, 0), bisel=.01), caja((0, -1.62, 1.55), (.34, .3, .05), VERDE, bisel=.02),
          caja((0, -1.62, 1.55), (.05, .3, .34), VERDE, bisel=.02)]
    grupo((0, 0, 1.55), p, rot=(-12, 0, -38))


@dibujo
def i_ordena():
    escena(mira=(0, 0, 1.15), dist=8.2, alto=2.9)
    for i, (c, n) in enumerate(((ROJO, '1'), (AMAR, '2'), (AZUL, '3'))):
        x, z, g = (i - 1) * 1.12, (.52, .52, 1.25)[i], (0, 0, 14)[i]
        grupo((x, 0, z), [caja((x, 0, z), (1, 1, 1), c, bisel=.12), letra(n, (x, -.52, z), .72, BLANCO, fondo=.04, bisel=.015)], rot=(0, g, 0))


@dibujo
def i_falta():
    escena(mira=(0, 0, 1.55), dist=8.2, alto=2.4)
    letra('?', (0, 0, 1.6), 3.4, '#ee4fa8', fondo=.34, bisel=.09)


@dibujo
def i_charla():
    escena(mira=(0, 0, 1.6), dist=8.4, alto=2.5)
    bocadillo((.75, .6, 1.25), VERDE, .95, puntos=False)
    bocadillo((-.25, 0, 2.05), BLANCO, 1.25)


@dibujo
def i_diploma():
    escena(mira=(0, 0, 1.45), dist=8.6, alto=2.8)
    caja((0, 0, .2), (1.35, 1.0, .4), '#7a4a2a', bisel=.08)
    cilindro((0, 0, .78), .17, .8, ORO, metal=.7, rug=.25)
    cilindro((0, 0, 1.78), .5, 1.25, ORO, r2=1.0, bisel=.05, metal=.7, rug=.22)
    toro((0, 0, 2.4), 1.0, .08, ORO, metal=.7, rug=.22)
    for x in (-1.0, 1.0):
        toro((x, 0, 1.85), .4, .09, ORO, rot=(90, 0, 0), metal=.7, rug=.22)
    estrella((0, -.82, 1.85), .3, BLANCO, fondo=.08, luz=.4)


@dibujo
def i_estrella():
    escena(mira=(0, 0, 1.55), dist=8.2, alto=2.4)
    estrella((0, 0, 1.55), 1.5, ORO, rot=(90, 8, 0), fondo=.5, luz=.25)


@dibujo
def i_escribe():
    escena(mira=(0, 0, 1.5), dist=8.4, alto=2.6)
    p = [cilindro((0, 0, 1.6), .32, 2.2, AMAR, bisel=.03), cilindro((0, 0, .22), .32, .58, '#f3d2a2', bisel=0, r2=.1, rot=(180, 0, 0)),
         cilindro((0, 0, -.1), .1, .2, NEGRO, bisel=0, r2=0, rot=(180, 0, 0)), cilindro((0, 0, 2.78), .33, .22, GRIS, bisel=.03, metal=.6, rug=.3),
         cilindro((0, 0, 3.05), .32, .36, ROJO, bisel=.1)]
    grupo((0, 0, 1.5), p, rot=(0, 38, 0)).location = (0, 0, 1.35)


@dibujo
def i_tarea():
    escena(mira=(0, 0, 1.4), dist=8.4, alto=2.8)
    p = [caja((0, 0, 1.4), (1.9, .5, 2.4), AZUL, bisel=.08), caja((.08, -.02, 1.4), (1.82, .4, 2.28), BLANCO, bisel=.03),
         caja((0, -.24, 1.4), (1.9, .06, 2.4), AZUL, bisel=.02), estrella((0, -.3, 1.55), .42, ORO, fondo=.08), caja((.55, -.2, 2.35), (.22, .1, .7), ROJO, bisel=.03)]
    grupo((0, 0, 1.4), p, rot=(0, -8, 24))


@dibujo
def i_rueda():
    escena(mira=(0, 0, 1.6), dist=8.4, alto=2.4)
    p, col = [], (ROJO, AMAR, AZUL, VERDE, '#ff9f43', '#a55eea')
    for i, c in enumerate(col):
        a, b = R(i * 60 + 1), R(i * 60 + 59)
        n = 8
        vs = [(0, y, 0) for y in (-.12, .12)] + [(1.25 * math.cos(a + (b - a) * j / n), y, 1.25 * math.sin(a + (b - a) * j / n)) for j in range(n + 1) for y in (-.12, .12)]
        fs = [(0, *[2 + 2 * j for j in range(n + 1)]), (1, *[3 + 2 * j for j in range(n, -1, -1)]), (0, 1, 3, 2), (1, 0, 2 + 2 * n, 3 + 2 * n)] + [(2 + 2 * j, 3 + 2 * j, 5 + 2 * j, 4 + 2 * j) for j in range(n)]
        me = bpy.data.meshes.new('gajo')
        me.from_pydata(vs, [], fs)
        o = bpy.data.objects.new('gajo', me)
        bpy.context.collection.objects.link(o)
        me.materials.append(mat(c))
        p.append(o)
    p += [toro((0, 0, 0), 1.27, .09, BLANCO, rot=(90, 0, 0)), esfera((0, -.16, 0), (.24, .16, .24), BLANCO)]
    grupo((0, 0, 0), p, rot=(0, 14, 16)).location = (0, 0, 1.5)
    cilindro((0, -.3, 2.86), .24, .5, NEGRO, rot=(180, 0, 16), bisel=0, r2=.02)


@dibujo
def i_historia():
    escena(mira=(0, 0, 1.5), dist=8.4, alto=2.5)
    p = [caja((0, 0, 1.5), (1.65, .22, 2.75), NEGRO, bisel=.1), caja((0, -.12, 1.5), (1.42, .06, 2.42), '#8fd3f4', bisel=.03), caja((0, -.15, .62), (1.42, .05, .66), '#7ac74f', bisel=.02),
         caja((-.32, -.2, 1.12), (.5, .1, .55), AMAR, bisel=.03), cilindro((-.32, -.2, 1.55), .42, .36, ROJO, rot=(0, 0, 45), bisel=0, r2=.02),
         esfera((.36, -.2, 1.02), (.17, .08, .17), '#f2c79b'), caja((.36, -.2, .74), (.26, .1, .36), '#a55eea', bisel=.06), esfera((.3, -.18, 2.35), (.17, .05, .17), '#ffe066')]
    grupo((0, 0, 1.5), p, rot=(0, -6, 18))


@dibujo
def i_escucha():
    escena(mira=(0, 0, 1.6), dist=8.4, alto=2.4)
    p = []
    for i in range(25):
        a = R(i * 7.5)
        p.append(esfera((1.02 * math.cos(a), 0, 1.6 + 1.02 * math.sin(a)), .13, NEGRO))
    for s in (-1, 1):
        p += [cilindro((s * 1.02, 0, 1.35), .52, .34, AZUL, rot=(0, 90, 0), bisel=.12), cilindro((s * .8, 0, 1.35), .42, .3, '#dfe6ff', rot=(0, 90, 0), bisel=.12), esfera((s * 1.22, 0, 1.35), (.05, .22, .22), AMAR)]
    grupo((0, 0, 1.5), p, rot=(0, 8, 26))


@dibujo
def i_caza():
    escena(mira=(0, 0, 1.5), dist=8.4, alto=2.4)
    p = [toro((0, 0, 0), .86, .15, ROJO, rot=(90, 0, 0)), cilindro((0, 0, 0), .8, .06, '#d9f1ff', rot=(90, 0, 0), bisel=0, rug=.1), letra('X', (0, -.12, 0), 1.0, '#ee3f4d', fondo=.06),
         cilindro((0, 0, -1.5), .17, 1.15, '#8a5a34', bisel=.06), cilindro((0, 0, -.98), .12, .22, GRIS, metal=.6, rug=.3)]
    grupo((0, 0, 0), p, rot=(0, -38, 12)).location = (-.32, 0, 1.95)


@dibujo
def i_traduce():
    escena(mira=(0, 0, 1.5), dist=8.4, alto=2.5)
    for x, z, c, t, g in ((-.62, 2.05, AZUL, 'ES', -6), (.62, 1.0, '#ff9f43', 'EN', 6)):
        grupo((x, 0, z), [caja((x, 0, z), (1.35, .3, .98), c, bisel=.14), letra(t, (x, -.2, z), .72, BLANCO, fondo=.05)], rot=(0, g, 0))
    for x, z, s in ((.72, 2.15, 1), (-.72, .9, -1)):
        toro_ = cilindro((x, 0, z), .09, .5, NEGRO, rot=(0, 90, 0))
        cilindro((x + s * .36, 0, z), .22, .34, NEGRO, rot=(0, 90 * s, 0), bisel=0, r2=.01)


@dibujo
def i_mision():
    escena(mira=(0, 0, 1.5), dist=8.4, alto=2.6)
    esfera((0, .1, .2), (1.35, 1.1, .6), '#7ac74f', rug=.8)
    cilindro((-.25, 0, 1.75), .07, 2.5, '#8a5a34')
    caja((.38, 0, 2.5), (1.2, .1, .8), ROJO, bisel=.05)
    estrella((.38, -.1, 2.5), .27, AMAR, fondo=.06)
    esfera((-.25, 0, 3.04), .13, ORO, metal=.5, rug=.3)
    for i, (x, y) in enumerate(((.95, -.85), (.72, -.72), (.35, -.62))):
        esfera((x, y, .42 + i * .13), (.12, .07, .04), BLANCO)


@dibujo
def i_pueblo():
    escena(mira=(0, 0, 1.4), dist=8.4, alto=2.7)
    for x, y, c, t, h in ((-.55, .3, AMAR, ROJO, 1.7), (.62, -.05, '#8ecae6', AZUL, 1.15)):
        caja((x, y, h / 2), (1.05, .95, h), c, bisel=.06)
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=.92, radius2=0, depth=.75, location=(x, y, h + .36), rotation=(0, 0, R(45)))
        t_ = bpy.context.object
        t_.data.materials.append(mat(t))
        duro(t_, .05, 4)
        caja((x, y - .5, .32), (.3, .06, .62), '#8a5a34', bisel=.03)
        caja((x - .26, y - .5, h - .38), (.26, .06, .28), BLANCO, bisel=.02)
        caja((x + .26, y - .5, h - .38), (.26, .06, .28), BLANCO, bisel=.02)


if __name__ == '__main__':
    os.makedirs(SALIDA, exist_ok=True)
    for nombre, f in DIBUJOS.items():
        if SOLO and nombre not in SOLO:
            continue
        f()
        bpy.context.scene.render.filepath = os.path.join(SALIDA, nombre + '.png')
        bpy.ops.render.render(write_still=True)
        print('listo', nombre, flush=True)
