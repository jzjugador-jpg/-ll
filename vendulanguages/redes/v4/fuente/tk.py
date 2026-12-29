"""Escenas de los tres videos verticales. 12 dibujos por segundo, 120 pulsos por minuto: un pulso = 6 dibujos. Aprovecha los muñecos, decorados y películas del juego (herramientas/cine*.py).
Uso: python3 tk.py CARPETA_VOCES SALIDA escena i/n [--rapido] [--solo a,b,c]"""
import sys,os
H='/home/user/-ll/vendulanguages/herramientas'; sys.path.insert(0,H); sys.dont_write_bytecode=True
from cine import *
import cine, soundfile as sf, numpy as np
VO=sys.argv[1]; T={}; E={}; HU=3.33
for q in ('tono','luces','nada','nada_','gato_','PANA','CALLE_','TEJ','AND','BAI'): globals()[q]=getattr(cine,q)
def boca(k,t,t0):
    """¿Boca abierta? Sale del volumen de la voz grabada, que empieza en t0."""
    if k not in T: T[k]=sf.read(f'{VO}/{k}.wav')
    a,sr=T[k]; i=int((t-t0)*sr); return 0<=i<len(a) and float(np.sqrt(np.mean(a[i:i+sr//12]**2)))>.07
def baile(q,f,fase=0,br=130,fu=1,**kw):
    p=(f%6)/6; b=f//6+fase; s=1 if b%2 else -1; g=math.exp(-5*p)
    d=dict(k='-b' if p<.5 else '',dz=.42*fu*math.sin(math.pi*p),sz=1-.2*fu*g+.08*math.sin(math.pi*p),sx=1+.12*fu*g,ry=9*s*fu,rz=12*s*fu,hz=-14*s,hy=8*s,al=br if s>0 else br*.45,ar=br*.45 if s>0 else br,ab=18,gorro=.35*math.sin(math.pi*p)); d.update(kw); q.pose(**d)
def corte(c,a,b,k,x=0,z=0): camara(c,Vector(a[0]).lerp(Vector(b[0]),k)+Vector((x,0,z)),Vector(a[1]).lerp(Vector(b[1]),k))
def es(n,dec,col=(.28,.5,.6),fz=.35,lens=34):
    def g(cls): E[cls.__name__]=(cls,n,dec,col,fz,lens); return cls
    return g
# ══ 1 · EL GRINGO EMBARAZADO ══
@es(240,F.arepera,(.75,.6,.4),.45,32)
class gringo:
    def __init__(s):
        s.w=Muneco('walt',('','-b','-w','-p')).pon(0,.75,HU*.52,.52); s.c=Muneco('chela',('','-b','-w','-p')).pon(-.98,1.75,HU*.46,.46,12); s.v=Muneco('wilmer',('','-b','-w','-p')).pon(.98,1.75,HU*.46,.46,-12); s.a=Muneco('arepa',('','-b')).pon(0,0,-9,.2)
        s.ba=grupo(lambda:(bola(0,0,0,1,'#3D6C8E',(1,1,1)),[bola(0,-.97*math.cos(q),.97*math.sin(q),.05,W) for q in (-.45,-.05,.35)],[F.caja(d*.42,-.86,.32,.34,.06,.3,'#345E7C',.04,(18,0,d*24)) for d in (-1,1)])); s.ba.parent=s.w.cpo; s.ba.location=(0,-.45,.92)
        s.ar=grupo(lambda:(cil(0,0,0,.62,.16,'#F3DFA6',.07),cil(0,0,.13,.6,.1,'#8FBF5A',.04),cil(0,0,.27,.62,.16,'#F3DFA6',.07),bola(.5,-.35,.13,.1,W),bola(-.45,-.4,.13,.09,'#F28C5A')))
        polvo(s,54,lambda i,r:F.caja(0,0,0,.1,.02,.14,('#FF5B45','#F2B632','#5E9BD0','#6FAE5A','#F28BA8')[i%5],.005)); s.l=ESC.luzp(0,-1.6,3.4,1,(1,.93,.8),.9)
    def mueve(s,i,c):
        t=i/12; w,ch,v=s.w,s.c,s.v; s.l.data.energy=70; w.ver(True); X=.5 if 24<=i<41 else .98; ch.raiz.location.x,v.raiz.location.x=-.3 if 72<=i<96 else -X,X
        # la barriga crece a golpes
        P=(42,48,54,60); b=sum(.25*(sua(tr(i,p,p+2))+.35*bote((i-p)/7) if i>=p+2 else .9*tr(i,p-1,p+2)) for p in P) if i>=41 else 0
        if i>=144: b=0
        tem=(i-112)/32 if 112<=i<144 else 0; b*=1+.09*tem*math.sin(i*2.6)+.12*tem; ver(s.ba,b>.02); r=max(.01,1.12*b); s.ba.scale=(r*1.02,r*.98,r*(1-.05*math.sin(i*.9))); s.ba.location=(.05*tem*(-1)**i,-.28-.42*b,.92+.03*math.sin(i*.8))
        # la arepa en la gorra de Wilmer
        ver(s.ar,i<192); e=.3; s.ar.scale=(e,e,e); q=bote(i/7,2) if i<10 else 0; s.ar.location=(X+v.cpo.location[0]*.46,1.7,HU*.46+.71+max(0,q)*.3+(v.cpo.location[2]-v.z0)*.46); s.ar.rotation_euler=(.1,.12+.1*q,0)
        for q in (ch,v): q.ver(True)
        J=i-144
        if i<24: w.pose(k='-b' if boca('a1',t,.25) else '',al=25+20*(i%8<4),ar=25+20*(i%8>3),ab=12,hz=5*math.sin(i*.9),hx=6 if i<4 else 0,dz=.05*abs(math.sin(i)),gorro=.05)
        elif i<41: w.pose(k='-p' if i in (32,33) else '',al=15,ar=15,ab=8)
        elif i<72: j=(i-42)%6; w.pose(k='-w',dz=.22*math.exp(-j*.7),sz=1+.07*math.exp(-j*.8),al=70+20*math.exp(-j*.5),ar=70+20*math.exp(-j*.5),ab=26,hx=16 if i>45 else 0,gorro=.45*math.exp(-j*.5),ry=4*(-1)**(i//6))
        elif i<96: w.pose(k='-w',al=60,ar=60,ab=26,hz=22*sua(tr(i,74,78))*-1)
        elif i<112: w.pose(k='-b' if boca('a3',t,8.15) else '-w',al=60,ar=60+50*abs(math.sin(i*.9)),ab=30,hz=20*math.sin(i*1.5) if i<106 else 0)
        elif i<144: w.pose(k='-w',dx=.07*tem*(-1)**i,al=95+20*math.sin(i*1.7),ar=95-20*math.sin(i*1.7),ab=26,sz=1+.05*math.sin(i*2.1)*tem,gorro=.25+.25*math.sin(i*1.9),hx=8)
        elif i<168: w.pose(k='-w' if J<10 else '',dz=.5*math.exp(-J*.3)*abs(math.sin(J*.8)),al=120*math.exp(-J*.2)+30,ar=120*math.exp(-J*.2)+30,ab=14,hx=14 if J>8 else 0)
        elif i<192: w.pose(k='-b' if boca('a5',t,14.3) else '',al=36,ar=36,ab=4,hx=10 if i<175 else 2,hz=10*math.sin(i*.35),ry=3*math.sin(i*.5))
        else: baile(w,i)
        # los dos de atrás
        for q,d in ((ch,0),(v,1)):
            sg=1-2*d
            if i<24: q.pose(k='-w' if d and i<8 else '',hz=sg*10,hx=0)
            elif i<41: q.pose(k='-p' if i in (31+d*3,32+d*3) else '',hz=sg*8*(1-tr(i,34,37)))
            elif i<72: j=(i-42)%6; q.pose(k='-w',hx=8,hz=sg*8,dz=.16*math.exp(-j*.7),al=70,ar=70 if d else 0,ab=12)
            elif i<96: q.pose(k=('-b' if boca('a2',t,6.2) else '') if not d else '-w',hz=sg*8-(18*sua(tr(i,74,79)) if d==0 else 0),hy=-8 if not d else 0,ar=0)
            elif i<112: q.pose(k='-p' if i in (104,105) else '',hz=sg*10)
            elif i<144: q.pose(k='-w',al=100+15*math.sin(i*1.6+d),ar=100-15*math.sin(i*1.6+d),ab=16,dx=.04*(-1)**i)
            elif i<168: q.pose(k=('-b' if boca('a4',t,12.5) else '') if not d and J>5 else '-w' if J<6 else ('-b','')[i//3%2],dz=.4*abs(math.sin(J*.52)),al=130,ar=130 if d or J<5 else 40,ab=20)
            elif i<192: q.pose(k='',hz=sg*14,hy=sg*7,ry=2*math.sin(i*.4+d))
            else: baile(q,i,1)
        # la criatura
        a=s.a; a.ver(i>=144)
        if i>=144:
            if i<168: k=min(1,J/9); a.raiz.location=(0,.05-.17*k,1.4-.2*k+1.9*math.sin(math.pi*k)); a.raiz.scale=[.08+.09*min(1,J/5)]*3; a.pose(k='-b' if J%6<3 else '',ry=720*k if k<1 else 0,sz=1+.25*bote((J-9)/8) if J>=9 else 1.1,al=40 if J>9 else 0,ar=40 if J>9 else 0)
            elif i<192: a.raiz.location=(0,-.12,1.2+.04*math.sin(i*.5)); a.raiz.scale=[.17]*3; a.pose(k='-b' if boca('a6',t,15.5) else '',ry=6*math.sin(i*.5),al=60 if i>185 else 0,ar=60 if i>185 else 0)
            else: a.raiz.location=(0,-.35,.62); a.raiz.scale=[.25]*3; baile(a,i,1,br=60)
        for n,(o,r) in enumerate(s.pt):
            f=J if i<192 else (i-192)%24; v_=max(0,f)/12; o.hide_render=i<144 or 168<=i<192 or v_>1.7; o.location=(r[0]*1.5*(.4+min(v_,.6)),.2+r[1]*.9,1.8+(2.4+r[2])*min(1,v_*3)-1.2*v_*(1+.3*r[3])); o.rotation_euler=(r[3]*4+i*.6*r[4],i*.5*r[5],r[4]*3)
        # cámara
        if i<24: corte(c,((0,-1.75,2.0),(0,1,2.0)),((0,-1.4,2.03),(0,1,2.03)),tr(i,0,23),*tiembla(i,0,.05))
        elif i<41: corte(c,((0,-1.9,2.1),(0,1.75,1.95)),((0,-1.65,2.1),(0,1.75,1.97)),tr(i,24,40)); w.ver(False)
        elif i<72: x=.0; z=sum(tiembla(i,p,.05)[1] for p in P); corte(c,((0,-2.75,1.7),(0,1,1.68)),((0,-2.5,1.55),(0,1,1.6)),tr(i,41,71),0,z)
        elif i<96: w.ver(False); ver(s.ba,False); v.ver(False); ver(s.ar,False); corte(c,((-.15,-.35,2.05),(-.3,1.75,1.93)),((-.18,-.1,2.05),(-.3,1.75,1.95)),tr(i,72,95))
        elif i<112: corte(c,((.1,-1.9,1.75),(0,1,1.8)),((.05,-1.8,1.75),(0,1,1.8)),tr(i,96,111))
        elif i<144: x,z=.06*tem*math.sin(i*5),.05*tem*math.cos(i*6); corte(c,((0,-2.7,1.65),(0,1,1.62)),((0,-1.75,1.4),(0,1,1.5)),sua(tr(i,112,143)),x,z)
        elif i<168: corte(c,((0,-2.6,1.85),(0,1,1.95)),((0,-3.1,1.85),(0,1,1.95)),sua(tr(J,0,12)),*tiembla(i,144,.14))
        elif i<192: corte(c,((0,-2.1,1.8),(0,1,1.75)),((0,-1.75,1.8),(0,1,1.78)),tr(i,168,191))
        else: corte(c,((0,-3.0,1.8),(0,1,1.75)),((0,-3.7,1.8),(0,1,1.8)),sua(tr(i,192,204)),*tiembla(i,192,.08))
# ══ 2 · EL RETO ══
@es(48,F.boulangerie,*PANA,27)
class gato(cine.A['chat'][0]): pass
@es(62,F.interior,(.3,.5,.6),.42,31)
class frijol:
    """«Spill the beans!» Que suelte los frijoles, o sea, el secreto. Los suelta."""
    def __init__(s):
        s.d=Muneco('dot',('','-b','-w')).pon(-.42,1.0,HU*.54,.54,6); s.y=Muneco('yo',('','-b','-w')).pon(1.0,1.35,HU*.46,.46,-16); polvo(s,210,lambda i,r:bola(0,0,0,.085,('#7A2E1C','#A8452A','#5A2015','#C46A3A')[i%4],(1.45,.85,.9),brillo=.1),4); s.l=ESC.luzp(-.4,-1.4,3.2,60,(1,.93,.8),.9)
    def mueve(s,i,c):
        t=i/12; K=20; j=i-K; s.y.pose(k='-b' if boca('b2',t,.15) else '-w' if j>1 else '',al=20,ar=20+60*sua(tr(i,2,6))*(1-sua(tr(i,17,20))) if j<0 else 95,ab=30,hz=10 if j<0 else 4*math.sin(i*.7),dz=.35*abs(math.sin(j*.8))*math.exp(-j*.12) if j>0 else 0)
        inf=sua(tr(i,14,K)); s.d.pose(k='' if i<13 else '-w',sz=1+.1*inf*(j<0)-(.1*bote(max(0,j)/9) if j>=0 else 0),al=70 if i>13 else 0,ar=40 if i>13 else 0,ab=12,hx=-10*inf if j<0 else 8,dx=.04*(-1)**i*(13<i<62),hz=-8 if i<13 else 3*math.sin(i*1.7),gorro=0)
        bx,by,bz=-.42,.38,1.63
        for n,(o,r) in enumerate(s.pt):
            t0=K+n*.205; u=(i-t0)/12; o.hide_render=u<0; 
            if u<0: continue
            R=1.35*math.sqrt((n*.618)%1); an=n*2.4; al_=n/210; fx=bx*.6+R*math.cos(an)*1.05; fy=.15+R*math.sin(an)*.55; fz=.08+max(0,(1.45-R))*.75*al_; d=.55; k=min(1,u/d); o.location=(bx+(fx-bx)*k,by+(fy-.35*(1-k)-by)*k-.25*math.sin(math.pi*k),bz+(fz-bz)*k+.75*math.sin(math.pi*k)*(1-.3*k)); o.rotation_euler=(r[3]*3+(1-k)*7,r[4]*3+(1-k)*5,r[5]*3)
        x,z=tiembla(i,K,.1); k=sua(tr(i,6,18))*(1-sua(tr(i,K,K+6))); camara(c,(x-.2*k,-3.7+.8*k,2.2+z),(-.12*k,1,1.95+.08*k))
@es(48,F.baiten,*BAI,27)
class manos(cine.A['nekote'][0]): pass
@es(27,F.eki,*AND,27)
class cuello(cine.A['kubi'][0]): pass
# ══ 3 · ALGUIEN SE COMIÓ LA LUNA ══
@es(36,F.toitluna,*TEJ,50)
class luna:
    def __init__(s):
        s.m=[o for o in bpy.data.objects if o.type=='MESH' and 25<o.location.y<32 and o.location.z>5.5 and o.location.x<4.5]
        for o in s.m:
            if o.location.x>1.2 or o.location.y>30.5: o.hide_render=True; o['no']=1
        s.m=[o for o in s.m if 'no' not in o]; G=max(s.m,key=lambda o:max(o.dimensions)); s.b=[]
        for x,z,R in ((1.6,11.6,1.75),(1.65,8.2,1.75),(.95,9.9,2.05)):                   # tres mordiscos de verdad, recortados en la luna
            for a in (150,185,220,60,-60,0):
                b=bola(x+R*.55*math.cos(math.radians(a)),30,z+R*.55*math.sin(math.radians(a)),R*.62,'#FFEDB8',(1,5,1),luz=2.6); b.hide_render=True
                m=G.modifiers.new('m','BOOLEAN'); m.operation='DIFFERENCE'; m.object=b; m.solver='EXACT'; s.b.append((m,b,x,z,R))
        s.G=G; luces(s); polvo(s,60,lambda i,r:bola(0,0,0,.16+.1*abs(r[5]),('#FFEDB8','#F2D084')[i%2],luz=2.2))
    def mueve(s,i,c):
        G=(6,12,18); F_=25; [setattr(m,'show_render',i>=G[n//6]) for n,(m,*_) in enumerate(s.b)]; k=0; s.G.hide_render=i>=F_
        for o in s.m:
            if 'o' not in o: o['o']=tuple(o.location); o['e']=tuple(o.scale)
        q=1-k; [(setattr(o,'location',(-.9+(o['o'][0]+.9)*q,o['o'][1],9.8+(o['o'][2]-9.8)*q)),setattr(o,'scale',[a*max(.01,q) for a in o['e']])) for o in s.m]
        for o in s.m:
            if o is not s.G: o.hide_render=i>=F_ or any(i>=G[n] and math.hypot(o['o'][0]-x,o['o'][2]-z)<R*1.25 for n,(_,_,x,z,R) in enumerate(s.b[::6]))
        m=1-.18*sum(i>=g for g in G)-.12*(i>=F_); tono(s,m,(.35,.45,1),.12)
        for n,(o,r) in enumerate(s.pt): g=(*G,F_)[n%4]; u=(i-g)/12; x,z=((1.0,11),(1.1,8.6),(.6,9.8),(-2.2,9.8))[n%4]; o.hide_render=u<0 or u>1.3; o.location=(x+r[0]*3.4*max(0,u)**.7,26,z+r[2]*2.4*max(0,u)**.6+1.5*u-6*u*u)
        x=z=0
        for g in (*G,F_): a=tiembla(i,g,.05); x+=a[0]; z+=a[1]
        corte(c,((-.2,-5,3.2),(-.4,30,8.7)),((-.3,-3.4,3.2),(-.5,30,9.0)),tr(i,0,35),x,z)
@es(42,F.vitrine,*CALLE_,34)
class vitrina:
    def __init__(s): s.p=[(o,o.data.energy) for o in bpy.data.objects if o.type=='LIGHT']; polvo(s,34,lambda i,r:bola(0,0,0,.025,'#FFF1C0',luz=8))
    def mueve(s,i,c):
        p=(i%12)/12; [setattr(o.data,'energy',e*(.8+.6*math.exp(-4*p)) if abs(o.location.x)<.5 else e) for o,e in s.p]
        for o,r in s.pt: u=(i/22+(r[3]+1)/2)%1; o.location=(r[0]*(1.0+.5*u),3.3+.3*r[1],1.2+2.2*u*(.6+.4*abs(r[2]))); seca_(o,1-u)
        if i<30: corte(c,((.5,-5.2,2.2),(0,4,2.5)),((.1,-1.1,1.9),(0,4,2.0)),sua(tr(i,0,29))*.9+.1*tr(i,0,29))
        else: corte(c,((.45,1.1,1.75),(.35,4,1.72)),((.6,1.35,1.75),(.5,4,1.72)),tr(i,30,41),*tiembla(i,30,.03))
def seca_(o,k): k=max(.05,k); o.scale=(k,k,k)
def oscura(s,m=.4): luces(s); tono(s,m,(.35,.45,1),.35)
@es(60,F.boulangerie,(.3,.32,.5),.3,34)
class testigos:
    """Los tres, uno por uno, bajo un foco. Y luego te miran a ti."""
    def __init__(s):
        s.c=Muneco('colette',('','-b','-w','-p')).pon(-1.0,1.5,HU*.48,.48,10); s.m=Muneco('marcel',('','-b','-w','-p')).pon(.1,1.75,HU*.48,.48); s.e=Muneco('escargot',('','-b','-w','-p')).pon(1.12,1.45,1.35,.46,-10); s.y=Muneco('yo',('','-b','-w','-p')).pon(0,.1,HU*.5,.5); oscura(s,.42); s.f=ESC.luzp(0,-.8,4.2,1,(1,.93,.78),.35)
    def mueve(s,i,c):
        s.y.ver(i>=30); L=((s.c,-1.0,1.5,2.0),(s.m,.1,1.75,2.0),(s.e,1.12,1.45,1.55))
        if i<30:
            n=min(2,i//10); j=i%10; q,x,y,z=L[n]; s.f.location=(x*.9,-.5,3.9); s.f.data.energy=260*(1 if j!=1 else .3); [a[0].ver(a[0] is q) for a in L]
            s.c.pose(k='-w' if n==0 and j<6 else '',al=60 if j<6 else 20,ab=12,hz=-10+3*j); s.m.pose(k='-b' if j%4<2 else '',al=110,ar=110,ab=8,hz=6*math.sin(j)); s.e.pose(k='-p' if j in (6,7) else '',hz=-8,ry=2*math.sin(j*.6),al=20)
            camara(c,(x*.8+.05*j/3,y-2.75+.03*j,z+.1),(x,y,z))
        else:
            j=i-30; s.f.location=(0,-1.3,4.0); s.f.data.energy=300; [a[0].ver(True) for a in L]; g=sua(tr(j,1,4))
            for n,(q,x,y,z) in enumerate(L): q.pose(k='-p' if j in (15+n*2,16+n*2) else '',hz=(-28 if n<2 else 28)*(1-g)+(14,0,-14)[n]*g,hx=6*g)
            s.y.pose(k='' if j<6 else '-w' if j<20 else '-b' if j%5<2 else '-w',al=20+80*sua(tr(j,6,9)),ar=20+80*sua(tr(j,6,9)),ab=40,hz=0 if j<9 else 20*math.sin((j-9)*.55)*(j<20),dx=.02*(-1)**j*(j>6),dz=.15*math.exp(-abs(j-7)*.8))
            corte(c,((0,-3.1,2.05),(0,1,1.95)),((0,-2.35,2.1),(0,1,1.95)),sua(tr(j,0,29)),*tiembla(j,0,.05))
@es(30,F.boulangerie,(.3,.32,.5),.3,34)
class hablar:
    """Abres la boca y no sale nada."""
    def __init__(s): s.y=Muneco('yo',('','-b','-w','-p')).pon(0,.9,HU*.52,.52); oscura(s,.5); s.f=ESC.luzp(0,-1.2,4.0,230,(1,.93,.78),.4)
    def mueve(s,i,c):
        s.y.pose(k='-w' if i<4 else '-b' if (i//2)%3==0 and i<16 else '' if i<18 else '-p' if i<21 else '-b' if i>23 else '',al=70*tr(i,18,24) if i>18 else 10,ar=10,ab=34,hx=-6*tr(i,18,22),hz=7*math.sin(i*.8)*(i<16),sz=1+.06*sua(tr(i,18,23)))
        corte(c,((0,-1.7,2.05),(0,1,2.0)),((0,-1.25,2.08),(0,1,2.05)),tr(i,0,29))
@es(36,F.boulangerie,*PANA,28)
class cumple(cine.A['chat'][0]):
    def mueve(s,i,c): super().mueve(min(i//2,12) if i<24 else 13+i-24,c); i<24 and i%2 and s.m.cpo.location.__setitem__(0,-.05)
@es(12,F.toit,*TEJ,40)
class m_fr:
    def __init__(s): s.g=Muneco('gargola',('','-b','-w')).pon(.5,1.6,1.95,.5,-14)
    def mueve(s,i,c): s.g.pose(k='-w',dz=.2*abs(math.sin(i*.9)),al=0,ar=0,hz=5*math.sin(i)); corte(c,((-.1,-4.0,2.9),(-.2,30,8.2)),((-.1,-3.4,2.9),(-.2,30,8.4)),tr(i,0,11))
@es(12,F.eki,*AND,30)
class m_ja:
    def __init__(s): s.r=Muneco('rana',('','-b','-w')).pon(-.15,1.0,1.17,.6); s.t=Muneco('tanuki',('','-b','-w')).pon(1.15,1.9,HU*.42,.42,-14)
    def mueve(s,i,c): s.r.pose(k='-b' if i%6<3 else '',sz=1+.06*math.sin(i*1.1),hz=0); s.t.pose(k='-w',hz=10,dz=.2*abs(math.sin(i*.8))); corte(c,((0,-3.6,2.3),(.3,2,2.45)),((.15,-3.1,2.3),(.4,2,2.5)),tr(i,0,11))
@es(12,F.interior,(.28,.5,.6),.35,33)
class m_en(cine.A['cae_horse'][0]):
    def mueve(s,i,c): super().mueve(i+5,c)
@es(12,F.valle,(.55,.8,1),.8,34)
class m_es:
    def __init__(s): s.w=Muneco('wilmer',('','-b','-w')).pon(-.65,1.0,2.2,.6,10); s.c=Muneco('chela',('','-b','-w')).pon(.75,1.0,2.2,.6,-10)
    def mueve(s,i,c): s.w.pose(k='-w',al=100,ar=100,ab=14,hz=14*math.sin(i*.9)); s.c.pose(k='-b' if i%6<3 else '-w',al=95,hz=-12*math.sin(i*.9)); c.data.lens=30; corte(c,((0,-4.0,3.4),(0,20,4.2)),((0,-3.5,3.3),(0,20,4.2)),tr(i,0,11))
@es(24,F.boulangerie,(.12,.16,.35),.12,34)
class susurro:
    """El croissant abre los ojos."""
    def __init__(s): s.l=Muneco('lune',('','-b','-w','-p')).pon(.1,.9,1.9,.6); oscura(s,.1); s.f=ESC.luzp(-.2,-1.0,2.6,90,(1,.82,.5),.5)
    def mueve(s,i,c): t=i/12; s.l.pose(k='-p' if i<5 else '-b' if boca('c8',t,.5) else '-w' if i>21 else '',ry=3*math.sin(i*.35),sz=1+.02*math.sin(i*.6)); s.f.data.energy=12+26*tr(i,2,8); corte(c,((0,-2.0,1.95),(0,1,1.92)),((-.05,-1.2,2.0),(-.08,1,1.98)),sua(tr(i,0,23)))
if __name__=='__main__':
    a=sys.argv[1:]; rap='--rapido' in a; solo=[int(x) for x in a[a.index('--solo')+1].split(',')] if '--solo' in a else None; out,n=os.path.abspath(a[1]),a[2]; i0,m=map(int,a[3].split('/'))
    cls,tot,dec,col,fz,lens=E[n]; sc,c=F.prepara('cine',dec,(0,-3.6,2.2),(0,1,2),lens,col,fz,res=480,spp=3); y=sc.cycles; y.max_bounces,y.diffuse_bounces,y.glossy_bounces,y.caustics_reflective,y.caustics_refractive=3,2,2,False,False; sc.render.resolution_x,sc.render.resolution_y=(216,384) if rap else (576,1024); sc.render.use_persistent_data=True; sc.render.image_settings.file_format='PNG'; os.makedirs(f'{out}/{n}',exist_ok=True); s=cls()
    for i in solo or range(i0,tot,m):
        f=f'{out}/{n}/{i:03d}.png'
        if os.path.exists(f) and not rap: continue
        s.mueve(i,c); sc.render.filepath=f; bpy.ops.render.render(write_still=True); print('fot',n,i,flush=True)
    print('hecho',n,i0,flush=True)
