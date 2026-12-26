import bpy,json,math,random,sys,os,bmesh
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wcv
V='/tmp/claude-0/s/133035805680/scratchpad/vid/';d=json.load(open(V+'d.json'));random.seed(4)
FPS=24;DUR=26;XY=lambda x,y:((x-500)/100,(426-y)/100)
bpy.ops.wm.read_factory_settings(use_empty=True);sc=bpy.context.scene
def mat(n,base=(0,0,0),emi=None,st=0,rough=.35,metal=0):
    m=bpy.data.materials.new(n);m.use_nodes=True;b=m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value=(*base,1);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if emi:b.inputs['Emission Color'].default_value=(*emi,1);b.inputs['Emission Strength'].default_value=st
    return m
def E(m,c=None,s=None):
    b=m.node_tree.nodes['Principled BSDF']
    if c:b.inputs['Emission Color'].default_value=(*c,1)
    if s is not None:b.inputs['Emission Strength'].default_value=s
def obj(n,me,m,par=None):
    o=bpy.data.objects.new(n,me);sc.collection.objects.link(o)
    if m:me.materials.append(m)
    if par:o.parent=par
    return o
def poly(n,rings,ext,bev,fill,m,par):
    c=bpy.data.curves.new(n,'CURVE');c.dimensions='2D' if fill else '3D';c.fill_mode='BOTH' if fill else 'FULL';c.extrude=ext;c.bevel_depth=bev;c.bevel_resolution=0 if fill else 1
    for r in rings:
        p=[XY(*q) for q in r]
        if (Vector(p[0])-Vector(p[-1])).length<1e-4:p=p[:-1]
        s=c.splines.new('POLY');s.points.add(len(p)-1);s.use_cyclic_u=True
        for i,q in enumerate(p):s.points[i].co=(*q,0,1)
    return obj(n,c,m,par)
WARM=(1,.36,.05);RED=(1,.03,.015);TEAL=(.03,.55,.6);BONE=(1,.9,.8)
def balls(n,pts,m,par):
    bm=bmesh.new()
    for x,y,z,r in pts:
        g=bmesh.ops.create_icosphere(bm,subdivisions=1,radius=r);bmesh.ops.translate(bm,verts=g['verts'],vec=(x,y,z))
    me=bpy.data.meshes.new(n);bm.to_mesh(me);bm.free();return obj(n,me,m,par)
TOP=.16
class St:pass
ST={}
for p in d['P']:
    s=St();s.id=p['id'];s.n=p['n'];s.o=bpy.data.objects.new('e'+s.id,None);sc.collection.objects.link(s.o)
    s.body=mat('b'+s.id,(.05,.06,.075),RED,0,.5,.1);poly('s'+s.id,p['rings'],TOP-.02,.02,True,s.body,s.o)
    s.rim=mat('r'+s.id,(0,0,0),TEAL,1);k=poly('k'+s.id,p['rings'],0,.011,False,s.rim,s.o);k.location.z=TOP+.005
    s.lm=mat('l'+s.id,(0,0,0),WARM,8);pt=[]
    for c in d['C']:
        if c[0]!=s.id:continue
        x,y=XY(c[1],c[2]);pt.append((x,y,TOP+.015,.022))
        for _ in range(5):
            a=random.random()*6.28;q=abs(random.gauss(0,.09));pt.append((x+q*math.cos(a),y+q*math.sin(a),TOP+.01,.009+random.random()*.006))
    s.l=balls('L'+s.id,pt,s.lm,s.o)
    xs=[XY(*q) for r in p['rings'][:1] for q in r];big=max(p['rings'],key=len);xs=[XY(*q) for q in big]
    s.c=((min(x for x,_ in xs)+max(x for x,_ in xs))/2,(min(y for _,y in xs)+max(y for _,y in xs))/2);s.rnd=random.random();ST[s.id]=s
# barras por ciudad: altura = reportes "sin luz" en 30 dias
barm=mat('bar',(.05,0,0),RED,.85);BARS=[]
for i,cs in d['R'].items():
    for n,tot,q,x,y in cs:
        if x and q:
            bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.data.materials.append(barm);X,Y=XY(x,y);o.location=(X,Y,TOP);BARS.append((o,q/78*3.0,X,Y,n,q,i))
# suelo reflectante y laser
bpy.ops.mesh.primitive_plane_add(size=60,location=(0,0,-.35));bpy.context.object.data.materials.append(mat('floor',(.004,.004,.006),rough=.18,metal=.2))
lasm=mat('las',(0,0,0),(1,.06,.03),2.5);bpy.ops.mesh.primitive_cube_add(size=1);las=bpy.context.object;las.data.materials.append(lasm)
# reloj 24 h: barras = cortes que empezaron en cada hora (ultimos 60 dias)
clk=bpy.data.objects.new('clk',None);sc.collection.objects.link(clk);CB=[];mx=max(d['H'])
def at(r,h,z=0):a=h/24*2*math.pi;return (r*math.sin(a),r*math.cos(a),z)
for h in range(24):
    m=mat(f'c{h}',(.02,.02,.025),BONE,.5);bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.data.materials.append(m);o.parent=clk;o.rotation_euler.z=-(h+.5)/24*2*math.pi;CB.append((o,m,d['H'][h]/mx,h))
for r,b,st in((1.0,.012,2),(2.12,.01,1.2)):
    bpy.ops.mesh.primitive_torus_add(major_radius=r,minor_radius=b,major_segments=96,minor_segments=6);o=bpy.context.object;o.data.materials.append(mat(f't{r}',(0,0,0),TEAL,st));o.parent=clk
tk=[]
for h in range(96):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.scale=(.012,.14 if h%24==0 else .05,.012);o.location=at(2.24,h/4);o.rotation_euler.z=-h/96*2*math.pi;o.parent=clk;tk.append(o)
    o.data.materials.append(bpy.data.materials.get('tick') or mat('tick',(0,0,0),TEAL,2))
ndm=mat('nd',(0,0,0),(1,.06,.03),2);bpy.ops.mesh.primitive_cube_add(size=1);nd=bpy.context.object;nd.data.materials.append(ndm);nd.parent=clk
clk.location=(-3.3,2.6,2.9)
# luces y camara
def area(l,c,e,s,to):
    a=bpy.data.lights.new('a','AREA');a.color=c;a.energy=e;a.size=s;o=bpy.data.objects.new('a',a);sc.collection.objects.link(o);o.visible_glossy=False;o.location=l;o.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler();return a
kl=area((-7,8,6),(.25,.6,.75),1000,6,(0,0,0));rl=area((8,5,4),(1,.05,.03),1000,5,(0,0,0))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.lens=30;cam.sensor_fit='VERTICAL';cam.sensor_height=36
sm=lambda a,b,t:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
mix=lambda a,b,k:tuple(x+(y-x)*k for x,y in zip(a,b))
# (t, posicion, objetivo)
CAM=[(0,(-6.5,-8.5,2.2),(-1,1.6,.2)),(3,(-1.5,-12.5,7),(0,1,.2)),(8.4,(3.5,-12.5,10.5),(-.1,1.0,.5)),(8.5,(-1,-6.5,15.2),(0,.5,0)),(14,(.8,-4.5,14.6),(0,.4,0)),(16,(-3.3,-5.2,4.6),(-3.3,2.6,2.9)),(22.4,(-3.3,-4.6,3.9),(-3.3,2.6,2.75)),(22.5,(0,-9,12.5),(0,.6,0)),(26,(0,-13,17),(0,.6,0))]
PRESS={5:'S M I G',6:'N B',8:'D',24:'V S L E T I K P G D J B N Z'}
ORDER='V S L T E I K P G D J B N Z'.split()
def dayat(t):return min(24,1+int((t-8.5)/3.0*23)) if t<11.5 else 24
def state(i,t):
    """0 = con luz, 1 = apagado; devuelve (apagado, destello)"""
    s=ST[i];on=sm(.2+s.rnd*1.6,.5+s.rnd*1.6,t);fl=0
    if t<2.2 and on<1 and on>0:on*=random.random()
    if 8.5<=t<11.5:
        dd=dayat(t);ph=((t-8.5)/3.0*23)%1
        if i=='V' or i in PRESS.get(dd,'').split():
            fl=1-ph;return (1 if ph<.75 else .3),fl
    elif 11.5<=t<14.5:
        if i in ORDER:
            t0=11.6+ORDER.index(i)*.115;u=t-t0
            if u>0:return (1 if u>.35 else (random.random()>.45)*1.0),max(0,1-u/.9)
    elif 14.5<=t<22.5:return (1 if i in ORDER else 0),0
    elif t>=22.5:
        u=t-(22.7+s.rnd*1.5)
        if u>0:return (1 if u>.3 else float(random.random()>.4)),max(0,1-u/.8)
    return 1-on,fl
def setf(f):
    t=f/FPS;random.seed(f)
    for a,b in zip(CAM,CAM[1:]):
        if a[0]<=t<=b[0]:k=sm(a[0],b[0],t);pos,to=mix(a[1],b[1],k),mix(a[2],b[2],k);break
    sh=.05*max([0]+[1-(t-h)/.5 for h in(8.5,11.6,22.5,20.0) if 0<=t-h<.5])
    co.location=[x+random.uniform(-sh,sh) for x in pos];co.rotation_euler=(Vector(to)-co.location).to_track_quat('-Z','Y').to_euler()
    ck=sm(14.6,16,t)*(t<22.5);dim=1-.75*ck
    for i,s in ST.items():
        off,fl=state(i,t);E(s.lm,None,1.7*(1-off)*dim*(.85+.15*random.random()))
        E(s.rim,tuple(a*(1-off)+b*off for a,b in zip(TEAL,RED)),((1-off)*.7+off*(.75+2*fl))*dim);E(s.body,None,.8*fl+.02*off);s.o.location.z=-.16*off
    g=sm(3.2,7.4,t);lx=-5.4+10.8*g;scan=3.0<t<7.7
    las.location=(lx,.4,.35) if scan else (0,0,-50);las.scale=(.02,9.4,.02)
    for o,hh,X,Y,n,q,i in BARS:
        u=t-(3.2+4.2*(X+5.4)/10.8);k=0
        if u>0:k=1-math.exp(-5*u)*math.cos(11*u)
        k*=1-sm(8.0,8.45,t);z=max(.001,hh*k);o.scale=(.07,.07,z);o.location=(X,Y,TOP+z/2 if k>.002 else -50)
    clk.location=(-3.3,2.6,2.9) if ck>0 else (0,0,-60);clk.scale=[max(.001,ck)]*3
    clk.rotation_euler=(math.radians(74),0,0)
    turn=24*3*sm(15.6,19.8,t)+18*sm(19.8,20.0,t);h=turn%24;nd.rotation_euler.z=-h/24*2*math.pi;nd.scale=(.03,1.05,.03);nd.location=at(1.55,h,.06)
    for o,m,v,hh in CB:
        k=sm(15.6+hh/24*1.4,16.0+hh/24*1.4,t);L=.06+1.0*v*k;o.scale=(.17,L,.12+.35*v*k);o.location=at(1.03+L/2,hh+.5,0)
        near=max(0,1-min(abs(h-hh-.5),24-abs(h-hh-.5))/1.5);win=hh in(17,18) and t>20
        if t<20:E(m,mix(BONE,RED,near),.16+.3*v*k+1.2*near)
        else:E(m,RED if win else BONE,(1.1+.4*math.sin(t*14)) if win else .12)
    kl.energy=1000*(1-.6*sm(22.6,24.2,t));rl.energy=1000*(1+2*(.0 if t<11.6 or t>13 else 1-(t-11.6)/1.4))
    bpy.context.view_layer.update()
    pj=lambda v:[round(q,4) for q in wcv(sc,co,Vector(v))]
    return dict(t=t,st={i:pj((*s.c,.3)) for i,s in ST.items()},bars=[[n,q,i]+pj((X,Y,TOP+hh)) for o,hh,X,Y,n,q,i in BARS if q>=30],clk=[pj(clk.matrix_world@Vector(at(2.55,hh))) for hh in(0,6,12,18)]+[pj(clk.matrix_world.translation)])
def setup(eng,w_,h_,sp):
    sc.render.engine=eng;sc.render.resolution_x=w_;sc.render.resolution_y=h_;sc.render.resolution_percentage=100;sc.render.image_settings.file_format='PNG'
    sc.view_settings.view_transform='Standard'
    if eng=='CYCLES':
        c=sc.cycles;c.device='CPU';c.samples=sp;c.use_denoising=True;c.max_bounces=3;c.diffuse_bounces=1;c.glossy_bounces=2;c.use_adaptive_sampling=False;c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=3;sc.render.use_persistent_data=True;c.denoising_use_gpu=False;c.denoising_quality='FAST';c.denoising_prefilter='FAST'
    else:sc.eevee.taa_render_samples=sp
