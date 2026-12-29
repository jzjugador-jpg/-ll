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
    MATS.clear(); MALLAS.clear()

# de qué está hecho cada color: tela (fieltro), pelo, piel, metal, madera. Lo que no esté aquí es barro pintado
TX = {}
def mat(color, brillo=.45, luz=0, vidrio=False, tx=None):
    """Muñeco de stop-motion: cada material tiene su grano, no es plástico liso."""
    tx = tx or TX.get(color, 'barro'); k = (color, brillo, luz, vidrio, tx)
    if k in MATS: return MATS[k]
    m = bpy.data.materials.new(color); m.use_nodes = True; T = m.node_tree; L = T.links.new
    b = T.nodes['Principled BSDF']; I = b.inputs
    I['Base Color'].default_value = hexa(color); I['Roughness'].default_value = brillo
    if luz: I['Emission Color'].default_value = hexa(color); I['Emission Strength'].default_value = luz
    if vidrio: I['Alpha'].default_value = .35; I['Roughness'].default_value = .08; MATS[k] = m; return m
    esc, fz, var = {'tela': (38, .5, .22), 'pelo': (9, .75, .3), 'piel': (22, .1, .1), 'metal': (60, .03, .08), 'madera': (7, .3, .4), 'barro': (16, .12, .1)}[tx]
    co = T.nodes.new('ShaderNodeTexCoord'); n = T.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = esc; n.inputs['Detail'].default_value = 5; sal = n.outputs[0]
    if tx in ('pelo', 'madera'):
        mp = T.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 1, .16) if tx == 'pelo' else (.15, 1, 1); L(co.outputs['Object'], mp.inputs[0]); L(mp.outputs[0], n.inputs['Vector'])
    else: L(co.outputs['Object'], n.inputs['Vector'])
    bu = T.nodes.new('ShaderNodeBump'); bu.inputs['Strength'].default_value = fz; bu.inputs['Distance'].default_value = .06; L(sal, bu.inputs['Height']); L(bu.outputs[0], I['Normal'])
    # el color tampoco es plano: sube y baja un poco con el mismo grano
    if not luz:
        r = T.nodes.new('ShaderNodeValToRGB'); c = hexa(color); r.color_ramp.elements[0].position = .3; r.color_ramp.elements[1].position = .7
        r.color_ramp.elements[0].color = tuple(x * (1 - var * 1.5) for x in c[:3]) + (1,); r.color_ramp.elements[1].color = tuple(min(1, x * (1 + var)) for x in c[:3]) + (1,); L(sal, r.inputs[0]); L(r.outputs[0], I['Base Color'])
    if tx == 'tela': I['Roughness'].default_value = .95; I['Sheen Weight'].default_value = .55; I['Sheen Roughness'].default_value = .4
    elif tx == 'pelo': I['Roughness'].default_value = .5; I['Sheen Weight'].default_value = .25
    elif tx == 'piel': I['Subsurface Weight'].default_value = .3; I['Subsurface Radius'].default_value = (.18, .07, .04); I['Subsurface Scale'].default_value = .4; I['Roughness'].default_value = .52
    elif tx == 'metal': I['Metallic'].default_value = .9; I['Roughness'].default_value = max(.18, brillo)
    else: I['Coat Weight'].default_value = .2; I['Coat Roughness'].default_value = .3
    MATS[k] = m
    return m

MALLAS = {}                             # mallas base ya hechas: copiar una es mucho más rápido que pedírsela a Blender cada vez
def _malla(nom, k, hace, esc=(1, 1, 1)):
    """Objeto nuevo a partir de una malla base guardada, estirada en sus propios puntos."""
    import bmesh, numpy as np
    if k not in MALLAS:
        me = bpy.data.meshes.new(nom); bm = bmesh.new(); hace(bm); bm.normal_update(); bm.to_mesh(me); bm.free(); me.use_fake_user = True; MALLAS[k] = me.name
    me = bpy.data.meshes[MALLAS[k]].copy(); me.use_fake_user = False
    if esc != (1, 1, 1): n = len(me.vertices); co = np.empty(n * 3, 'f'); me.vertices.foreach_get('co', co); co = (co.reshape(n, 3) * np.array(esc, 'f')).ravel(); me.vertices.foreach_set('co', co); me.update()
    o = bpy.data.objects.new(nom, me); bpy.context.collection.objects.link(o); return o
def _fin(o, color, rot, suave=True, bisel=0, **kw):
    o.rotation_euler = [math.radians(a) for a in rot]
    if bisel:
        md = o.modifiers.new('b', 'BEVEL'); md.width = bisel; md.segments = 6; md.limit_method = 'ANGLE'
    if suave: o.data.polygons.foreach_set('use_smooth', [True] * len(o.data.polygons)); o.data.update()
    if color: o.data.materials.append(mat(color, **kw))
    return o

def bola(x, y, z, r, c, esc=(1, 1, 1), rot=(0, 0, 0), **kw):
    import bmesh
    o = _malla('Sphere', 'bola', lambda bm: bmesh.ops.create_uvsphere(bm, u_segments=48, v_segments=24, radius=1), (r, r, r)); o.location = (x, y, z); o.scale = esc
    return _fin(o, c, rot, **kw)

def caja(x, y, z, sx, sy, sz, c, b=.08, rot=(0, 0, 0), **kw):
    import bmesh
    o = _malla('Cube', 'caja', lambda bm: bmesh.ops.create_cube(bm, size=1), (sx, sy, sz)); o.location = (x, y, z)
    return _fin(o, c, rot, bisel=min(b, min(sx, sy, sz) * .49), **kw)

def cil(x, y, z, r, h, c, b=.05, rot=(0, 0, 0), r2=None, **kw):
    import bmesh
    if r2 is None: o = _malla('Cylinder', 'cil', lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, segments=64, radius1=1, radius2=1, depth=1), (r, r, h))
    else: q = r2 / r if r else 1; o = _malla('Cone', ('cono', round(q, 4)), lambda bm: bmesh.ops.create_cone(bm, cap_ends=True, segments=64, radius1=1, radius2=max(q, .0005), depth=1), (r, r, h))
    o.location = (x, y, z); return _fin(o, c, rot, bisel=min(b, h * .45), **kw)

def aro(x, y, z, R, r, c, rot=(0, 0, 0), **kw):
    q = round(r / R, 4)
    def hace(bm):
        V = [[bm.verts.new(((1 + q * math.cos(b)) * math.cos(a), (1 + q * math.cos(b)) * math.sin(a), q * math.sin(b))) for b in (j * math.pi / 10 for j in range(20))] for a in (i * math.pi / 32 for i in range(64))]
        for i in range(64):
            for j in range(20): bm.faces.new((V[i][j], V[(i + 1) % 64][j], V[(i + 1) % 64][(j + 1) % 20], V[i][(j + 1) % 20]))
    o = _malla('Torus', ('aro', q), hace, (R, R, R)); o.location = (x, y, z); return _fin(o, c, rot, **kw)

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
    cu = bpy.data.curves.new('x', 'FONT'); cu.body = t; cu.size = tam; cu.extrude = grosor; cu.bevel_depth = min(.025, tam * .028); cu.bevel_resolution = 3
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
    wd.node_tree.nodes['Background'].inputs[0].default_value = (.85, .9, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .4
    sc.render.engine = 'CYCLES'; sc.render.threads_mode = 'FIXED' if os.environ.get('HILOS') else 'AUTO'; sc.render.threads = int(os.environ.get('HILOS', 4)); sc.cycles.samples = muestras; sc.cycles.use_denoising = True; sc.cycles.max_bounces = 5
    sc.render.film_transparent = True; sc.view_settings.view_transform = 'AgX'; sc.view_settings.look = 'AgX - Punchy'; sc.view_settings.exposure = .35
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
