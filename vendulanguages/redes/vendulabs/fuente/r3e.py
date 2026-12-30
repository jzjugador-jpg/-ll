import bpy, sys, math
sys.path.insert(0,'.'); from corona import *
bpy.ops.wm.read_factory_settings(use_empty=True); s=bpy.context.scene
def mat(n,h,r=.38):
    m=bpy.data.materials.new(n); m.use_nodes=True; b=m.node_tree.nodes['Principled BSDF']; l=[(int(h[i:i+2],16)/255) for i in (1,3,5)]; b.inputs['Base Color'].default_value=(*[c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4 for c in l],1); b.inputs['Roughness'].default_value=r; return m
def pieza(p,c,z,h,dx=0,dy=0):
    cu=bpy.data.curves.new('p','CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=h/2; cu.bevel_depth=.025; cu.bevel_resolution=6; cu.offset=-.028; sp=cu.splines.new('POLY'); sp.points.add(len(p)-1)
    for q,(x,y) in zip(sp.points,p): q.co=((x-100)/50+dx,(100-y)/50+dy,0,1)
    sp.use_cyclic_u=True; o=bpy.data.objects.new('p',cu); o.location.z=z; cu.materials.append(mat('m',c)); s.collection.objects.link(o)
G=.12
K=sys.argv[1]
Z={'B':[(.3,.5),(.3,.5),(.62,.2),(.615,.2),(.66,.28)],'V':[(.28,.44),(.27,.44),(.42,.72)],'0':[(.28,.44),(.5,.06),(.42,.72)],'A':[(.16,.24),(.3,.5),(.31,.5),(.42,.74)]}[K]
if K=='B': F[K][0]=([(12,48),(62,90),(100,8),(100,182),(26,182)],F[K][0][1])
for (p,c),(z,h) in zip(F[K],Z): pieza(p,c,z,h)
bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.data.materials.append(mat('f','#FBEBD3',.9))
def luz(l,e,t,c=(1,1,1)):
    d=bpy.data.lights.new('l','AREA'); d.energy=e; d.size=t; d.color=c; o=bpy.data.objects.new('l',d); o.location=l; s.collection.objects.link(o); import mathutils; o.rotation_euler=(-mathutils.Vector(l)).to_track_quat('-Z','Y').to_euler()
luz((-3.5,4,8),300,4,(1,.95,.88)); luz((5,-2,6),110,5)
w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.95,.9,1); w.node_tree.nodes['Background'].inputs[1].default_value=.35
import mathutils
c=bpy.data.cameras.new('c'); c.lens=62; o=bpy.data.objects.new('c',c); o.location=(.12,-3.6,8.6); o.rotation_euler=(mathutils.Vector((.12,.02,.2))-o.location).to_track_quat('-Z','Y').to_euler(); s.collection.objects.link(o); s.camera=o
s.view_settings.exposure=.42; s.render.engine='CYCLES'; s.cycles.samples=40; s.cycles.use_denoising=True; s.view_settings.view_transform='Standard'; s.render.resolution_x=s.render.resolution_y=1000; s.render.filepath=sys.argv[-1]; bpy.ops.render.render(write_still=True)
