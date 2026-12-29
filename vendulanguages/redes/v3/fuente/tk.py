"""Escenas del video para TikTok/Instagram. 12 dibujos por segundo, 120 pulsos por minuto: un pulso = 6 dibujos.
Uso: python3 tk.py CARPETA escena i/n [--rapido] [--solo a,b,c]"""
import sys,os
H='/home/user/-ll/vendulanguages/herramientas'; sys.path.insert(0,H); sys.dont_write_bytecode=True
from cine import *
import soundfile as sf, numpy as np
AQ=os.path.dirname(os.path.abspath(__file__)); T={}
VOZ={'w1':.25,'w2':6.35,'y1':12.6,'w3':16.45,'g1':19.35}                  # segundo en que empieza cada frase
def boca(k,t):
    """¿Boca abierta en el segundo t? Sale del volumen de la voz grabada."""
    if k not in T: T[k]=sf.read(f'{AQ}/v/{k}.wav')
    a,sr=T[k]; i=int((t-VOZ[k])*sr)
    if i<0 or i>=len(a): return False
    return float(np.sqrt(np.mean(a[i:i+sr//12]**2)))>.075
def habla(k,t): return VOZ[k]-.05<=t<=VOZ[k]+len(T.get(k,(sf.read(f'{AQ}/v/{k}.wav')[0],))[0])/24000
def baile(q,f,fase=0,br=130,fu=1,**kw):
    p=(f%6)/6; b=f//6+fase; s=1 if b%2 else -1; g=math.exp(-5*p)
    d=dict(k='-b' if p<.5 else '',dz=.42*fu*math.sin(math.pi*p),sz=1-.2*fu*g+.08*math.sin(math.pi*p),sx=1+.12*fu*g,ry=9*s*fu,rz=12*s*fu,hz=-14*s,hy=8*s,al=br if s>0 else br*.45,ar=br*.45 if s>0 else br,ab=18,gorro=.35*math.sin(math.pi*p)); d.update(kw); q.pose(**d)
def corte(c,a,b,k,x=0,z=0): camara(c,Vector(a[0]).lerp(Vector(b[0]),k)+Vector((x,0,z)),Vector(a[1]).lerp(Vector(b[1]),k))
E={}
def es(t0,n,dec,col=(.28,.5,.6),fz=.35):
    def g(cls): E[cls.__name__]=(cls,t0,n,dec,col,fz); return cls
    return g
@es(0,72,F.interior)
class pollo:
    def __init__(s):
        s.w=Muneco('walt',('','-b','-w')).pon(0,.9,SUELO); s.g=Muneco('gallina',('','-b')).pon(0,.9,1.42); s.d=Muneco('dot',('','-b','-w')).pon(.92,2.5,1.5,.4,-14); s.y=Muneco('yo',('','-b','-w')).pon(-.92,2.5,1.5,.4,14)
        s.h=bola(0,0,0,.21,'#FFF3DC',(1,1,1.3),brillo=.2); polvo(s,44,lambda i,r:bola(0,0,0,.1,('#FFF7E6','#E3D3BC')[i%2],(.55,.2,1.5)))
    def mueve(s,i,c):
        t=i/12; K=24; s.w.ver(i<K); s.g.ver(i>=K); j=i-K
        if i<K:
            if i<13: s.w.pose(k='-b' if boca('w1',t) else '',hz=5*math.sin(i*1.3),hx=-4 if i<3 else 0,al=20+10*(i%4),ar=95 if 3<i<13 else 30,ab=14,dz=.06*abs(math.sin(i*1.1)))
            elif i<17: s.w.pose(k='',al=20,ar=20,ab=8,ry=0)                                    # se queda tan tranquilo
            else: q=i-17; s.w.pose(k='-w',rz=q*q*20,sx=1-q*.06,sz=1+q*.07,al=80,ar=80,ab=20,gorro=q*.14,dz=q*.07)
            k=sua(tr(i,16,23)); x,z=tiembla(i,17,.05); corte(c,((0,-1.35-.022*min(i,16),1.98),(0,1,2.06)),((0,-2.9,1.9),(0,1,1.72)),k,x,z)
        else:
            if j<4: s.g.pose(k='-b',rz=[60,30,10,0][j],sz=[1.4,.7,1.25,.95][j],sx=[.8,1.25,.9,1.04][j],dz=.1)
            elif i<48: baile(s.g,i)
            elif i<60: baile(s.g,i,fu=.7)
            else: q=i-60; s.g.pose(k='' if q<6 else '-b',sz=[.9,.84,.8,.78,.8,.76,1.3,1.12,.95,1.05,1,1][q],sx=[1.05,1.08,1.1,1.12,1.1,1.14,.86,.95,1.03,.98,1,1][q],dz=.55 if q==6 else .3 if q==7 else 0,ry=0 if q<6 else 3*(-1)**q,dx=.03*(-1)**q if q<6 else 0)
            x,z=tiembla(i,K,.12)
            if i<36: corte(c,((0,-2.35,1.55),(0,1,1.42)),((0,-2.75,1.55),(0,1,1.42)),sua(tr(j,0,8)),x,z)
            elif i<48: corte(c,((1.35,-1.35,.75),(0,.9,1.45)),((.9,-1.5,.75),(0,.9,1.45)),tr(i,36,47))
            else: x,z=tiembla(i,66,.07); corte(c,((-.1,-2.6,1.15),(0,1,1.32)),((0,-2.35,1.0),(0,1,1.22)),tr(i,48,71),x,z)
        for q,d in ((s.d,0),(s.y,1)):
            q.pose(k='-w' if i>=K else '',al=100 if i>=K else 0,ar=100 if i>=K and q.n!='dot' else 0,ab=30 if q.n=='yo' else -8,rx=5 if i>=K else 0,dz=.15*abs(math.sin(j*.9+d)) if 0<=j<30 else 0,hz=6*math.sin(i*.8+d) if j>30 else 0)
        q=i-66; s.h.hide_render=q<0
        if q>=0: s.h.location=(.02*q,.05-.13*q,(.35,.75,.85,.62,.36,.5)[min(q,5)]); s.h.rotation_euler=(-q*.5,.2,0)
        for o,r in s.pt: v=max(0,j)/12; o.hide_render=j<0 or v>1.6; o.location=(r[0]*2.3*v**.5,.4+r[1]*.9,1.8+(r[2]*.8+1.9)*v-2.0*v*v); o.rotation_euler=(r[3]*5*v+i,r[4]*6*v,r[5]*4)
@es(6,48,F.barra,(.3,.5,.6),.4)
class panq:
    def __init__(s):
        s.w=Muneco('walt',('','-b','-w')).pon(0,.15,SUELO); polvo(s,92,lambda i,r:cil(0,0,0,.44+.1*r[5],.16,('#D99A4A','#E3A857','#C98A3E')[i%3],.06),8); s.mt=F.caja(0,0,-9,.22,.22,.09,'#FFDF6B',.03)
    def mueve(s,i,c):
        t=6+i/12; n=len(s.pt); tapa=tr(i,26,42); a=habla('w2',t)
        if i<20: s.w.pose(k='-b' if boca('w2',t) else '',al=40+95*sua(tr(i,8,13)),ar=40+95*sua(tr(i,8,13)),ab=20,hz=7*math.sin(i*1.1),dz=.12*abs(math.sin(i*1.05)) if a else 0,ry=4*math.sin(i*.9))
        elif i<24: s.w.pose(k='',hx=-20*tr(i,20,23),al=30,ar=30,ab=8)                              # mira hacia arriba
        else: s.w.pose(k='-w',al=105,ar=110,ab=18,sz=1-.1*tapa,dz=-.75*tapa,ry=7*math.sin(i*1.5),gorro=.7*max(0,bote((i-24)/9)))
        for q,(o,r) in enumerate(s.pt):
            t0=20.5+q*.225; capa=q/n; g=q*2.4; ra=(.62+.75*abs(r[1]))*(1.05-.45*capa); zf=.1+capa*1.85+.05*r[2]; x,y=ra*math.cos(g),.1+ra*.6*math.sin(g)-(.15 if q%3==0 else 0); k=tr(i,t0,t0+3.5); o.location=(x,y,zf+5.0*(1-k*k)); o.hide_render=i<t0-.1; v=1-k; o.rotation_euler=(r[3]*3*v+r[3]*.18,r[4]*3*v+r[4]*.18,0)
        s.mt.location=(0,.05,s.w.raiz.location.z+(1.72+max(0,45-i)*.8)*.75+.12-.38*tapa) if i>40 else (0,0,-9)
        x,z=tiembla(i,24,.12); x+=.04*math.sin(i*5) if 24<i<44 else 0
        if i<24: corte(c,((0,-2.05,1.95),(0,.6,2.0)),((0,-2.35,1.95),(0,.6,2.0)),tr(i,0,23))
        else: corte(c,((0,-3.0,1.35),(0,.6,1.7)),((0,-3.8,2.1),(0,.6,1.5)),sua(tr(i,24,44)),x,z)
@es(10,72,F.interior,(.1,.2,.3),.1)
class luz:
    def __init__(s):
        s.l=[(o,o.data.energy) for o in bpy.data.objects if o.type=='LIGHT']; s.y=Muneco('yo',('','-b','-w')).pon(0,.9,SUELO); s.s=grupo(M.D['yo_sun'][0],''); s.p=ESC.luzp(0,1.9,4.0,1,(1,.74,.34),.9); s.m=ESC.luzp(-1.3,-1.6,3.3,1,(.45,.65,1),1.2); s.m2=ESC.luzp(1.6,3.3,3.4,1,(.35,.55,1),.6)
        s.wa=Muneco('walt',('','-b','-w')).pon(-.95,2.5,1.5,.4,12); s.d=Muneco('dot',('','-b','-w')).pon(.95,2.5,1.5,.4,-12)
        s.em=[m for m in bpy.data.materials if m.use_nodes and m.node_tree.nodes.get('Principled BSDF') and m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value>.2]; s.e0=[m.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value for m in s.em]
        polvo(s,36,lambda i,r:bola(0,0,0,.05,('#FFD78A','#FFB45E')[i%2],luz=5))
    def mueve(s,i,c):
        t=10+i/12; K=48; osc=i>=3 and i!=5 and i<K; on=0 if i<K else min(1,.45+(i-K)*.2); s.y.ver(i<K); ver(s.s,i>=K); m=.03 if osc else 1 if i<K else .1+.9*on
        for o,e in s.l: o.data.energy=e*m
        for a,e in zip(s.em,s.e0): a.node_tree.nodes['Principled BSDF'].inputs['Emission Strength'].default_value=e*m
        s.m.data.energy=190 if osc else 0; s.m2.data.energy=130 if osc else 0; s.p.data.energy=0 if i<K else 1000*on; w=bpy.context.scene.world.node_tree.nodes['Background'].inputs; w[0].default_value=(1,.62,.3,1) if i>=K else (.1,.2,.3,1); w[1].default_value=.14 if i<K else .15+.45*on
        if i<3: s.y.pose(k='',al=10,ar=10,ab=20)
        elif i<16: s.y.pose(k='-w',dz=.3*math.exp(-(i-3)*.5),al=70,ar=70,ab=40,hz=22*math.sin((i-3)*.7))
        elif i<31: s.y.pose(k='',hz=8*math.sin(i*.5),hx=4,ar=60 if i>19 else 20,al=10,ab=30)
        elif i<41: s.y.pose(k='-b' if boca('y1',t) else '',al=60+7*(i-31),ar=60+7*(i-31),ab=38,dz=.05*(i%2))
        else: q=min(i-41,6); s.y.pose(k='-w',sz=(.92,.86,.82,.84,1.05,1.12,1.18)[q],sx=(1.05,1.1,1.14,1.12,.95,.88,.8)[q],dz=(0,0,0,0,.15,.3,.45)[q],al=125,ar=125,ab=38,dx=.04*(-1)**q)
        j=max(0,i-K); p=(i%6)/6; e=.46*(1+.6*math.exp(-j*.5)*math.cos(j*1.6))*(1+.1*math.exp(-5*p)) if i>=K else .1; s.s.scale=(e,e,e); s.s.location=(0,.9,2.1+.25*math.sin(math.pi*p)); s.s.rotation_euler=(0,math.radians(12 if (i//6)%2 else -12),0)
        for q,d in ((s.wa,0),(s.d,1)):
            if i>=K+6: baile(q,i,d,al=0 if q.n=='dot' and 0 else 120)
            else: q.pose(k='-w' if osc or i>=K else '',al=100 if i>=K else 0,ar=100 if i>=K and q.n=='walt' else 0,hz=16*math.sin(i*.6+d) if osc else 0)
        for o,r in s.pt: v=j/14; o.hide_render=i<K or v>1; a=r[0]*3.14; o.location=(math.cos(a)*2.2*v**.6,.3,2.1+math.sin(a)*2.4*v**.6)
        x,z=tiembla(i,K,.14)
        if i<K: corte(c,((0,-2.3,1.75),(0,1,1.45)),((0,-2.05,1.8),(0,1,1.55)),tr(i,3,47),*tiembla(i,3,.05))
        else: corte(c,((0,-1.7,1.9),(0,1,1.95)),((0,-3.0,1.9),(0,1,1.85)),sua(tr(i,K,K+9)),x,z)
@es(16,96,F.interior)
class caballo:
    def __init__(s):
        cj=F.caja; s.o=Muneco('horse',('','-b','-p')).pon(0,1.3,1.6,.62); s.me=grupo(lambda:(cj(0,.9,1.0,3.0,1.5,.12,'#F3EBD8',.05,brillo=.15),cj(0,.9,1.0,3.06,1.55,.07,F.CROMO,.02,brillo=.1),cil(0,.9,.5,.11,1,F.CROMO,.01,brillo=.12))); s.pl=[grupo(f,'') for f in (M.coffee,M.ketchup,M.plate)]
        s.wa=Muneco('walt',('','-b','-w','-p')).pon(-.98,2.3,1.5,.42,10); s.d=Muneco('dot',('','-b','-w')).pon(.98,2.3,1.5,.42,-10); s.g=Muneco('gallina',('','-b')).pon(-.62,-.75,.92,.33,12); s.y=Muneco('yo',('','-b')).pon(.66,-.75,1.25,.34,-12)
        s.s=grupo(M.D['yo_sun'][0],''); s.lu=Muneco('moon',('','-b')).pon(.95,3.0,3.55,.3); polvo(s,30,lambda i,r:bola(0,0,0,.09+.06*abs(r[5]),'#D8CDB4',(1,1,.8)))
        random.seed(5); s.cf=[(cj(0,0,0,.09,.02,.13,('#FF5B45','#F2B632','#5E9BD0','#5E9B8B','#F28BA8')[q%5],.005),[random.uniform(-1,1) for _ in range(6)]) for q in range(60)]
    def mueve(s,i,c):
        t=16+i/12; K=36; fin=i>=72; j=i-K; f=i-72; h=1.95; z0=1.06+h*.62; k=tr(i,K-3,K); s.o.raiz.location.z=z0+5.5*(1-k*k) if i<K else z0+.4*abs(math.sin(min(j,6)*math.pi/3))*math.exp(-j*.35); s.o.ver(i>=K-3)
        if fin: baile(s.o,i,fu=.6,br=100)
        else: s.o.pose(k='-b' if boca('g1',t) else '-p' if j in (30,31) else '',sz=1.18 if i<K else 1-.36*bote(j/9,1.6),sx=.92 if i<K else 1+.2*bote(j/9,1.6),hz=5*math.sin(j*.6) if j>6 else 0,ar=50 if 11<j<24 else 0,ab=10)
        s.me.location.z=-.1*max(0,bote(max(0,j)/8,2)) if j>=0 else 0
        for n,(g,x,y,e) in enumerate(zip(s.pl,(-1.1,1.15,.72),(.5,.5,.35),(.2,.2,.2))): v=max(0,j)/11; b=2.2+n*.4; zz=max(0,b*v*2-4.2*v*v) if j>=0 else 0; g.scale=(e,e,e); g.location=(x+(x*.3*min(v*2,1) if j>0 else 0),y,1.06+e*1.25+zz); g.rotation_euler=(0,math.radians(90*v*4 if zz>.02 else 0),0)
        s.wa.ver(not fin); s.g.ver(fin); s.y.ver(fin); s.lu.ver(fin); ver(s.s,fin)
        if i<24: s.wa.pose(k='-b' if boca('w3',t) else '',al=20,ar=20+60*sua(tr(i,6,10)),ab=10,hz=4*math.sin(i*.9),hx=3)
        elif i<K: s.wa.pose(k='-p' if i in (27,28) else '',hz=0 if i<31 else 0,hx=0 if i<32 else -16)
        elif i<48: s.wa.pose(k='-w',dz=.5*abs(math.sin(j*.75))*math.exp(-j*.12),al=105,ar=105,ab=16,gorro=max(0,.9-abs(j-3)*.2))
        else: s.wa.pose(k='-p' if i in (64,65) else '',hz=26 if i<62 else 0,al=10,ar=10)
        if fin: baile(s.d,i,1)
        else: a=j>=0; s.d.pose(k='-w' if a and i<66 else '',dz=.5*abs(math.sin(j*.75+.4))*math.exp(-j*.12) if a else 0,al=105 if a and i<52 else 0,ab=16,hz=-24 if i>=50 else (14*math.sin(i*.5) if 24<=i<31 else 0),hx=-16 if 32<=i<K else 0)
        if fin:
            baile(s.g,i,1); baile(s.y,i,br=120,ab=42); baile(s.lu,i,1,br=0); p=(i%6)/6; e=.3*(1+.12*math.exp(-5*p)); s.s.scale=(e,e,e); s.s.location=(-.95,3.0,3.55+.12*math.sin(math.pi*p)); s.s.rotation_euler=(0,math.radians(14 if (i//6)%2 else -14),0)
        for o,r in s.pt: v=max(0,j)/13; o.hide_render=j<0 or v>1; a=r[0]*3.14; o.location=(math.cos(a)*2.2*v**.5,.8+math.sin(a)*.7*v,1.1+abs(r[2])*.8*v); q=max(.05,1-v); o.scale=(q*1.4,q*1.4,q)
        for o,r in s.cf: v=max(0,f)/12; o.hide_render=not fin; o.location=(r[0]*1.5*(.4+min(v,.6)),r[1]*1.2-.2,1.6+(2.6+r[2])*min(1,v*3)-1.1*v*(1+.3*r[3])); o.rotation_euler=(r[3]*4+i*.6*r[4],i*.5*r[5],r[4]*3)
        if i<24: corte(c,((-.8,-.15,1.95),(-.95,2.3,1.82)),((-.85,.15,1.95),(-.95,2.3,1.82)),tr(i,0,23))
        elif i<K+8: x,z=tiembla(i,K,.2); corte(c,((0,-3.2,2.2),(0,1,1.95)),((0,-3.3,2.2),(0,1,2.0)),tr(i,24,40),x,z)
        elif i<61: corte(c,((0,-1.35,2.35),(0,1.3,2.35)),((0,-1.1,2.4),(0,1.3,2.42)),tr(i,44,60))
        elif i<72: corte(c,((-1.25,.6,1.9),(-.95,2.3,1.72)),((-1.2,.78,1.9),(-.95,2.3,1.72)),tr(i,61,71))
        else: x,z=tiembla(i,72,.1); corte(c,((0,-3.7,1.9),(0,1,2.0)),((0,-4.9,1.95),(0,1,1.95)),sua(tr(i,72,82)),x,z)
if __name__=='__main__':
    a=sys.argv[1:]; rap='--rapido' in a; solo=[int(x) for x in a[a.index('--solo')+1].split(',')] if '--solo' in a else None; out,n=os.path.abspath(a[0]),a[1]; i0,m=map(int,a[2].split('/'))
    cls,t0,tot,dec,col,fz=E[n]; sc,c=F.prepara('cine',dec,(0,-3.6,2.2),(0,1,2),34,col,fz,res=480,spp=3 if rap else 4); sc.cycles.max_bounces=3; sc.cycles.diffuse_bounces=2; sc.render.resolution_x,sc.render.resolution_y=(180,320) if rap else (576,1024); sc.render.use_persistent_data=True; sc.render.image_settings.file_format='PNG'; os.makedirs(f'{out}/{n}',exist_ok=True); s=cls()
    for i in solo or range(i0,tot,m):
        f=f'{out}/{n}/{i:03d}.png'
        if os.path.exists(f) and not rap: continue
        s.mueve(i,c); sc.render.filepath=f; bpy.ops.render.render(write_still=True); print('fot',n,i,flush=True)
    print('hecho',n,i0,flush=True)
