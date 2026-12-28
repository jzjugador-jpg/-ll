"""Kit de plastilina: piezas básicas, luces y cámara para dibujar en Blender y exportar a 2D.
Todo son funciones cortas para que un icono nuevo sean cuatro o cinco líneas."""
import bpy, math, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

MATS = {}

def hexa(h):
    h = h.lstrip('#')
    f = lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)) + (1,)

def limpia():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    MATS.clear()

def mat(color, brillo=.45, luz=0, vidrio=False):
    k = (color, brillo, luz, vidrio)
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new(color); m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = hexa(color)
    b.inputs['Roughness'].default_value = brillo
    b.inputs['Subsurface Weight'].default_value = .12
    b.inputs['Subsurface Radius'].default_value = (.12, .06, .04)
    b.inputs['Coat Weight'].default_value = .25
    b.inputs['Coat Roughness'].default_value = .3
    if luz:
        b.inputs['Emission Color'].default_value = hexa(color); b.inputs['Emission Strength'].default_value = luz
    if vidrio:
        b.inputs['Alpha'].default_value = .35; b.inputs['Roughness'].default_value = .08
    MATS[k] = m
    return m

def _fin(o, color, rot, suave=True, bisel=0, **kw):
    o.rotation_euler = [math.radians(a) for a in rot]
    if bisel:
        md = o.modifiers.new('b', 'BEVEL'); md.width = bisel; md.segments = 6; md.limit_method = 'ANGLE'
    if suave:
        for p in o.data.polygons: p.use_smooth = True
    if color: o.data.materials.append(mat(color, **kw))
    return o

def bola(x, y, z, r, c, esc=(1, 1, 1), rot=(0, 0, 0), **kw):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=48, ring_count=24, radius=r, location=(x, y, z))
    o = bpy.context.object; o.scale = esc
    return _fin(o, c, rot, **kw)

def caja(x, y, z, sx, sy, sz, c, b=.08, rot=(0, 0, 0), **kw):
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z))
    o = bpy.context.object; o.scale = (sx, sy, sz)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return _fin(o, c, rot, bisel=min(b, min(sx, sy, sz) * .49), **kw)

def cil(x, y, z, r, h, c, b=.05, rot=(0, 0, 0), r2=None, **kw):
    if r2 is None: bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=r, depth=h, location=(x, y, z))
    else: bpy.ops.mesh.primitive_cone_add(vertices=64, radius1=r, radius2=r2, depth=h, location=(x, y, z))
    return _fin(bpy.context.object, c, rot, bisel=min(b, h * .45), **kw)

def aro(x, y, z, R, r, c, rot=(0, 0, 0), **kw):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=64, minor_segments=20, location=(x, y, z))
    return _fin(bpy.context.object, c, rot, **kw)

def tubo(pts, r, c, **kw):
    """Tubo redondo que pasa por los puntos: brazos, piernas, sonrisas, cables."""
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 8; cu.use_fill_caps = True
    s = cu.splines.new('NURBS' if len(pts) > 2 else 'POLY'); s.points.add(len(pts) - 1)
    for p, q in zip(s.points, pts): p.co = (*q, 1)
    s.use_endpoint_u = True; s.order_u = min(4, len(pts)); s.resolution_u = 20
    o = bpy.data.objects.new('t', cu); bpy.context.collection.objects.link(o); cu.materials.append(mat(c, **kw))
    for q in (pts[0], pts[-1]): bola(*q, r, c, **kw)
    return o

def texto(t, x, y, z, tam, c, grosor=.08, rot=(90, 0, 0), **kw):
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = t; cu.size = tam; cu.extrude = grosor; cu.bevel_depth = .025; cu.bevel_resolution = 4
    cu.align_x = 'CENTER'; cu.align_y = 'CENTER'
    f = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'Fredoka.ttf')
    if os.path.exists(f): cu.font = bpy.data.fonts.load(f, check_existing=True)
    o = bpy.data.objects.new('x', cu); bpy.context.collection.objects.link(o)
    o.location = (x, y, z); o.rotation_euler = [math.radians(a) for a in rot]; cu.materials.append(mat(c, **kw))
    return o

def _luz(loc, e, tam, col, tgt=(0, 0, 0)):
    d = bpy.data.lights.new('l', 'AREA'); d.energy = e; d.size = tam; d.color = col
    o = bpy.data.objects.new('l', d); bpy.context.collection.objects.link(o); o.location = loc
    o.rotation_euler = (Vector(tgt) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()

def render(salida, w=512, h=512, alto=4, centro=(0, 0, 0), incl=12, giro=0, muestras=48, puntos=None):
    """Cámara ortográfica: por eso el resultado parece ilustración 2D y no una captura 3D."""
    sc = bpy.context.scene
    t = Vector(centro); a, g = math.radians(incl), math.radians(giro)
    loc = t + Vector((math.sin(g) * math.cos(a), -math.cos(g) * math.cos(a), math.sin(a))) * 14
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = alto * max(1, w / h)
    c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); c.location = loc
    c.rotation_euler = (t - loc).to_track_quat('-Z', 'Y').to_euler(); sc.camera = c
    _luz((-5, -6, 8), 900, 4, (1, .95, .88), centro); _luz((7, -5, 3), 300, 6, (.8, .88, 1), centro); _luz((2, 7, 7), 700, 3, (1, .85, .95), centro)
    wd = bpy.data.worlds.new('w'); sc.world = wd; wd.use_nodes = True
    wd.node_tree.nodes['Background'].inputs[0].default_value = (.85, .9, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .55
    sc.render.engine = 'CYCLES'; sc.cycles.samples = muestras; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'Standard'
    sc.render.resolution_x, sc.render.resolution_y = w, h
    sc.render.image_settings.file_format = 'WEBP'; sc.render.image_settings.color_mode = 'RGBA'; sc.render.image_settings.quality = 86
    sc.render.filepath = salida; bpy.context.view_layer.update()
    os.makedirs(os.path.dirname(salida), exist_ok=True)
    bpy.ops.render.render(write_still=True)
    if puntos:
        r = {}
        for k, p in puntos.items():
            v = world_to_camera_view(sc, c, Vector(p)); r[k] = [round(v.x * 100, 1), round((1 - v.y) * 100, 1)]
        return r
