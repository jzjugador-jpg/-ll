import bpy,json,math,random,sys,os,bmesh
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as wcv
V='/tmp/claude-0/s/133035805680/scratchpad/v2/';d=json.load(open(V+'z.json'));HH=json.load(open(V+'../vid/d.json'))['H'];random.seed(4)
FPS=24;DUR=29;XY=lambda x,y:(x,y)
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

WHITE=(1,.95,.9)
class St:pass
ST={}
for n,m in d['M'].items():
    s=St();s.n=n.replace('Municipio ','');k=s.n;s.o=bpy.data.objects.new('e'+k,None);sc.collection.objects.link(s.o)
    s.body=mat('b'+k,(.05,.06,.075),RED,0,.5,.1);poly('s'+k,m['rings'],TOP-.02,.012,True,s.body,s.o)
    s.rim=mat('r'+k,(0,0,0),TEAL,1);q=poly('k'+k,m['rings'],0,.009,False,s.rim,s.o);q.location.z=TOP+.004
    s.lm=mat('l'+k,(0,0,0),WARM,1.7);pt=[];rp=d['R'].get({'San Francisco':'San Francisco','Rosario de Perijá':'Villa Rosario','Lagunillas':'Ciudad Ojeda','Miranda':'Puertos de Altagracia','Machiques':'Machiques','Maracaibo':'Maracaibo','La Guajira':'Municipio La Guajira'}.get(k,''),0)
    s.rep=rp+(d['R'].get('Lagunillas',0) if k=='Lagunillas' else 0)
    big={'Maracaibo':260,'San Francisco':150,'Cabimas':90,'Lagunillas':90}.get(k,34)
    P0=[(x,y) for x,y,_ in m['pts']] or [tuple(m['c'])]
    for x,y in P0:
        for _ in range(big//len(P0)):
            a=random.random()*6.28;r=abs(random.gauss(0,.1 if big>50 else .07));pt.append((x+r*math.cos(a),y+r*math.sin(a),TOP+.012,.007+random.random()*.009))
    s.l=balls('L'+k,pt,s.lm,s.o);s.c=tuple(m['c']);s.p=P0[0];s.rnd=random.random();ST[k]=s
ORD=sorted(ST.values(),key=lambda s:-s.c[1])
def cube(m,loc=(0,0,-50),sc_=(1,1,1),par=None):
    bpy.ops.mesh.primitive_cube_add(size=1);o=bpy.context.object;o.data.materials.append(m);o.location=loc;o.scale=sc_;o.parent=par;return o
bpy.ops.mesh.primitive_plane_add(size=90,location=(0,20,-.35));bpy.context.object.data.materials.append(mat('floor',(.004,.004,.007),rough=.14,metal=.2))
# rejilla del suelo
gm=mat('grid',(0,0,0),TEAL,.10)
for i in range(-14,15):cube(gm,(i*.8,0,-.345),(.006,24,.004));cube(gm,(0,i*.8,-.345),(24,.006,.004))
# matriz real: 36 meses x 24 horas, altura = cortes que empezaron ahi
def omat(n):
    m=bpy.data.materials.new(n);m.use_nodes=True;nt=m.node_tree;nt.nodes.clear();e=nt.nodes.new('ShaderNodeEmission');i=nt.nodes.new('ShaderNodeObjectInfo');o=nt.nodes.new('ShaderNodeOutputMaterial');nt.links.new(i.outputs['Color'],e.inputs[0]);nt.links.new(e.outputs[0],o.inputs[0]);return m
om=omat('om');MX=[];CX=lambda h:(h-11.5)*.24;CY=lambda r:40+(r-17.5)*.26
bpy.ops.mesh.primitive_cube_add(size=1);base=bpy.context.object;bme=base.data;bme.materials.append(om);base.location=(0,0,-50)
def inst(par=None):
    o=bpy.data.objects.new('i',bme);sc.collection.objects.link(o);o.location=(0,0,-50);o.parent=par;return o
for r in range(36):
    for h in range(24):MX.append((inst(),r,h,d['grid'][r][h]))
# triangulacion
NODES=[ST['Machiques'].c,ST['Baralt'].c,ST['La Guajira'].p];TGT=ST['Maracaibo'].p
bmat=mat('beam',(0,0,0),(1,.08,.04),1.6);bm2=mat('beam2',(0,0,0),TEAL,1.3);BE=[cube(bmat) for _ in range(3)]+[cube(bm2) for _ in range(6)]
def beam(o,a,b,w):
    a,b=Vector(a),Vector(b);v=b-a;o.location=(a+b)/2;o.scale=(w,w,max(.001,v.length));o.rotation_euler=v.to_track_quat('Z','Y').to_euler()
nm=mat('node',(0,0,0),WHITE,1.5);ND=[]
for _ in range(3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.13);o=bpy.context.object;o.data.materials.append(nm);ND.append(o)
RG=[]
for i in range(3):
    bpy.ops.mesh.primitive_torus_add(major_radius=1,minor_radius=.012,major_segments=64,minor_segments=5);o=bpy.context.object;o.data.materials.append(bmat);RG.append(o)
# anillo de 24 h alrededor del Zulia
RC=(-.35,.35);RR=3.95;clk=bpy.data.objects.new('clk',None);sc.collection.objects.link(clk);clk.location=(*RC,0)
def at(r,h,z=0):a=h/24*2*math.pi;return (r*math.sin(a),r*math.cos(a),z)
mx=max(HH);CB=[]
for h in range(24):
    o=inst(clk);o.rotation_euler.z=-(h+.5)/24*2*math.pi;CB.append((o,HH[h]/mx,h))
rm=mat('rm',(0,0,0),TEAL,1)
bpy.ops.mesh.primitive_torus_add(major_radius=RR,minor_radius=.014,major_segments=128,minor_segments=5);o=bpy.context.object;o.data.materials.append(rm);o.parent=clk
for q in range(96):o=cube(rm,at(RR-.12,q/4),(.012,.16 if q%4==0 else .07,.012),clk);o.rotation_euler.z=-q/96*2*math.pi
nd=cube(bmat,par=clk)
def area(l,c,e,s,to):
    a=bpy.data.lights.new('a','AREA');a.color=c;a.energy=e;a.size=s;o=bpy.data.objects.new('a',a);sc.collection.objects.link(o);o.visible_glossy=False;o.location=l;o.rotation_euler=(Vector(to)-Vector(l)).to_track_quat('-Z','Y').to_euler();return a
kl=area((-6,7,6),(.25,.6,.75),900,6,(0,0,0));rl=area((7,-5,4),(1,.05,.03),700,5,(0,0,0))
w=bpy.data.worlds.new('w');sc.world=w;w.use_nodes=True;w.node_tree.nodes['Background'].inputs[0].default_value=(0,0,0,1)
cam=bpy.data.cameras.new('c');co=bpy.data.objects.new('c',cam);sc.collection.objects.link(co);sc.camera=co;cam.lens=30;cam.sensor_fit='VERTICAL';cam.sensor_height=36
sm=lambda a,b,t:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
mix=lambda a,b,k:tuple(x+(y-x)*k for x,y in zip(a,b))
CAM=[(0,(1.6,-5.2,1.5),(-.1,1.5,.1)),(3,(-.4,-8.2,5.4),(-.35,.6,0)),
(3.001,(-3.2,-6.3,6.9),(-.4,.25,0)),(8.99,(2.4,-5.8,7.9),(-.4,.2,0)),
(9,(-1.5,33.6,1.5),(0,40,.3)),(11.2,(-3.6,37.2,4.4),(.2,41.2,.2)),(12.2,(.2,31.6,11.6),(.1,41.0,0)),(13.99,(.5,31.0,12.4),(.1,41.0,0)),
(14,(1.9,-6.4,6.2),(-.4,.4,.5)),(17.4,(-1.7,-6.2,7.0),(-.4,.5,.4)),(18.99,(.35,-2.2,5.2),(.3,1.75,.2)),
(19,(-.5,-10.0,14.2),(-.5,.25,0)),(24.99,(-.5,-7.4,15.2),(-.5,.3,0)),
(25,(-.4,-6.0,7.4),(-.4,.2,0)),(29,(-.4,-8.2,10.2),(-.4,.2,0))]
mh=[0]*36
for a,h_ in d['E']:mh[(int(a[:4])-2024)*12+int(a[5:7])-1]+=h_
def evi(t):
    """indice del corte que se esta reproduciendo (605 en total)"""
    u=min(1,max(0,(t-3.1)/5.4));return int(605*u**1.15)
def setf(f):
    t=f/FPS
    for a,b in zip(CAM,CAM[1:]):
        if a[0]<=t<=b[0]:k=(t-a[0])/(b[0]-a[0]);k=k if a[0] in(3.001,) else sm(0,1,k);pos,to=mix(a[1],b[1],k),mix(a[2],b[2],k);break
    random.seed(f);sh=.07*max([0]+[1-(t-h)/.4 for h in(3,9,14,19,21,25) if 0<=t-h<.4])
    co.location=[x+random.uniform(-sh,sh) for x in pos];co.rotation_euler=(Vector(to)-co.location).to_track_quat('-Z','Y').to_euler()
    ei=evi(t);mo=(lambda a:(int(a[:4])-2024)*12+int(a[5:7])-1)(d['E'][min(604,ei)][0])
    for j,s in enumerate(ORD):
        off=0;fl=0;lit=1
        if t<3:
            lit=sm(.1+s.rnd*.9,.3+s.rnd*.9,t)*(1 if t>1.4 else (random.random()>.25));off=0
            if t>2.5:off=1;fl=max(0,1-(t-2.5)/.4)
        elif t<9:
            # probabilidad de apagado = horas sin luz de ese mes (dato real); que municipio, ilustrativo
            rr=random.Random(int(t*8)*100+j);p=.08+.55*mh[mo]/136.6
            if t<3.3:off=1
            elif t<8.6:off=float(rr.random()<p);fl=off*(1-(t*8)%1)*.9
            else:off=1;fl=max(0,1-(t-8.6)/.4)
        elif t<19:off=0;fl=(s.rep/18)*.85*sm(14.2,15.4,t)*(1-sm(17.6,18.6,t));lit=.8
        elif t<25:
            off=sm(21,21.05,t)*1.0 if t>=21 else 0;fl=max(0,1-(t-21)/1.2)*(t>=21)
        else:
            t0=25.15+j*.075;off=float(t>t0)*(1 if t>t0+.25 else random.random()>.4);fl=max(0,1-(t-t0)/.7)*(t>t0)
        E(s.lm,None,1.8*(1-off)*lit*(.85+.15*random.random()));vis=max(off,fl if 14<=t<19 else 0)
        E(s.rim,mix(TEAL,RED,vis),(1-vis)*.75+vis*(.75+1.6*fl));E(s.body,None,.55*fl+.02*off);s.o.location.z=-.10*off+(.35*fl if 14<=t<19 else 0)
    # matriz
    on=9<=t<14
    for o,r,h,v in MX:
        if not on:o.location=(0,0,-50);continue
        t0=9.1+r/36*2.0;u=t-t0;k=0 if u<=0 else 1-math.exp(-7*u)*math.cos(13*u);z=.02+.24*v*k;hot=h in(17,18) and r>=29;o.scale=(.17,.19,z);o.location=(CX(h),CY(r),z/2-.3)
        g=min(1,v/7);c=mix((.01,.07,.085),(.06,.62,.68),g) if v else (.006,.016,.02);front=max(0,1-abs(u)/.18)
        if t>12:
            q=sm(12,12.4,t);c=mix(c,(1,.03,.015) if hot and v else tuple(x*.28 for x in c),q)
        c=mix(c,(1,.2,.1),front);o.color=(*c,1)
    # triangulacion
    tr=14<=t<19;hz=1.5;cv=sm(16.3,17.8,t)
    for i in range(3):
        a=NODES[i];b=NODES[(i+1)%3]
        if not tr:
            for o in(BE[i],BE[3+i],BE[6+i],ND[i],RG[i]):o.location=(0,0,-50)
            continue
        k=sm(14.3+i*.5,14.7+i*.5,t);pa=mix(a,TGT,cv*.93);pb=mix(b,TGT,cv*.93);ha=hz*k*(1-.3*cv)
        A=(*pa,.16+ha);ND[i].location=A;ND[i].scale=[max(.001,k)]*3;ND[i].rotation_euler=(t*2,t*3,0)
        beam(BE[3+i],(*pa,.1),A,.012)
        l=sm(15.6,16.1,t);B=mix(A,(*pb,.16+ha),l);beam(BE[i],A,B,.022) if l>0 else setattr(BE[i],'location',(0,0,-50))
        l=sm(16.0,16.5,t);beam(BE[6+i],A,mix(A,(*TGT,.2),l),.010) if l>0 else setattr(BE[6+i],'location',(0,0,-50))
        q=((t*1.3+i/3)%1);RG[i].location=(*TGT,.2);RG[i].scale=[max(.001,(1.6*(1-q))*sm(16.2,16.6,t))]*3
    # anillo
    ck=19<=t<25;clk.location=(*RC,0 if ck else -60);h=(24*4*sm(18.6,20.7,t)+18*sm(20.7,21,t))%24
    if t>=21:h=18
    nd.rotation_euler.z=-h/24*2*math.pi;nd.location=at(RR/2,h,.55);nd.scale=(.03,RR,.03)
    if t>=21:nd.location=(0,0,-90)
    for o,v,hh in CB:
        k=sm(19.05+hh/24*.8,19.35+hh/24*.8,t);near=max(0,1-min(abs(h-hh-.5),24-abs(h-hh-.5))/1.5);win=hh in(17,18);L=.08+.95*v*k;hg=.1+1.1*v*k
        if t>=21 and win:hg*=1+.12*math.sin(t*12.566)
        o.scale=(.62,L,hg);o.location=at(RR+.06+L/2,hh+.5,hg/2-.2)
        if t<21:c=mix((.10,.26,.28),(1,.08,.04),near)
        else:c=(1,.04,.02) if win else (.03,.07,.08)
        o.color=(*c,1)
    kl.energy=900*(1-.55*sm(25,27,t));bpy.context.view_layer.update()
    pj=lambda v:[round(q,4) for q in wcv(sc,co,Vector(v))]
    return dict(t=t,ei=ei,st={s.n:pj((*s.c,.25+s.o.location.z)) for s in ORD},tgt=pj((*TGT,.2)),nd=[pj(o.matrix_world.translation) for o in ND],clk=[pj(clk.matrix_world@Vector(at(RR-.62,q,.1))) for q in(0,6,12,18)],mx=[pj((CX(18)+.0,CY(35),1.2)),pj((CX(8),CY(5),2.2))],ax=[pj((CX(q),CY(0)-.45,-.3)) for q in(0,6,12,18)])
def setup(eng,w_,h_,sp):
    sc.render.engine=eng;sc.render.resolution_x=w_;sc.render.resolution_y=h_;sc.render.resolution_percentage=100;sc.render.image_settings.file_format='PNG'
    sc.view_settings.view_transform='Standard'
    if eng=='CYCLES':
        c=sc.cycles;c.device='CPU';c.samples=sp;c.use_denoising=True;c.max_bounces=3;c.diffuse_bounces=1;c.glossy_bounces=2;c.use_adaptive_sampling=False;c.caustics_reflective=False;c.caustics_refractive=False;c.sample_clamp_indirect=3;sc.render.use_persistent_data=True;c.denoising_use_gpu=False;c.denoising_quality='FAST';c.denoising_prefilter='FAST'
    else:sc.eevee.taa_render_samples=sp
