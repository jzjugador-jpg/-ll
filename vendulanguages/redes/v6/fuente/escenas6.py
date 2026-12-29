"""Escenas de la tercera tanda: 1 «pichon» (venezolano hablando inglés), 2 «mesero» y «cerebro» (tu cerebro cuando te hablan en inglés), 3 el gallo en cuatro idiomas.
Uso: python3 escenas6.py CARPETA_VOCES SALIDA escena i/n [--rapido] [--solo a,b,c]     12 dibujos por segundo, 120 pulsos por minuto"""
import sys,os
sys.dont_write_bytecode=True; sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../v4/fuente'))
from tk import *
import tk,anima
es=tk.es; E=tk.E; ALL=('','-b','-w','-p')
def cuelga(e,p,z=0): e.parent=p; e.location=-Vector(p['w'])+Vector((0,0,z)); return e
def pop(i,a,d=7): return 0 if i<a else 1+.45*bote((i-a)/d,2)*(-1 if i==a else 1)*(1 if i>a else .4)
def golpe(i,a,k=.22): return math.exp(-(i-a)*k) if i>=a else 0
def pluma(i,r,c): return bola(0,0,0,.075,c,(.5,.18,1.5))
def mosca():
    for s in (-1,1):
        bola(s*.42,-.62,.46,.46,'#8E1726',(1,.75,1.15),(0,s*-14,0),brillo=.08); [bola(s*.42+.4*math.sin(a)*math.sin(b),-.62-.34*math.cos(b),.46+.47*math.cos(a)*math.sin(b),.035,'#E2566A',brillo=.1) for a in [k*.785 for k in range(8)] for b in (.35,.75)]
        bola(s*.3,-.98,.68,.09,W,(1,.4,1),luz=.8); tubo([(s*.14,-.75,.9),(s*.25,-1.0,1.15),(s*.5,-1.15,1.12)],.03,N)
def alas():
    for s in (-1,1): bola(s*1.35,.55,-.6,.95,'#CFEFF7',(1.25,.06,.55),(0,s*-24,0),vidrio=True); [tubo([(s*.35,.5,-1.0),(s*1.2,.49,-.75+d),(s*2.25,.49,-.25+d*1.6)],.018,'#5B8794') for d in (-.18,.05,.28)]
def mono():
    B_,P_='#6A4028','#E2B48C'; kit.TX.update({B_:'pelo'})
    for s in (-1,1): bola(s*1.02,.05,.42,.42,B_,(1,.5,1.05)); bola(s*1.04,-.14,.42,.27,P_,(1,.4,1.05))
    bola(0,-.74,-.1,.47,P_,(1.18,.62,.86)); [bola(s*.12,-1.03,.08,.045,'#3A2016',(1,.5,.7)) for s in (-1,1)]; tubo([(-.28,-1.0,-.2),(0,-1.06,-.3),(.28,-1.0,-.2)],.03,'#7A3B22')
def cola_(): tubo([(.3,.5,-2.2),(1.3,.6,-2.3),(1.75,.6,-1.5),(1.45,.6,-.95),(1.15,.6,-1.2)],.11,'#6A4028')
def cambur(): tubo([(-1.7,0,.75),(-.95,-.1,-.05),(0,-.12,-.35),(.95,-.1,-.05),(1.7,0,.75)],.4,'#8CBF3F',brillo=.3); tubo([(1.72,0,.8),(1.95,0,1.2)],.13,'#5F7F2A'); bola(-1.8,0,.86,.15,'#3E4A1E'); [tubo([(-1.4+d,-.42,.42-abs(d)*.0),(0,-.52,-.42),(1.4,-.42,.42)],.025,'#6FA02F') for d in (0,)]
def papel(t,t2): caja(0,0,0,1.0,.03,1.25,W,.02); texto(t,0,-.03,.32,.25,'#2FA35A',.004); texto(t2,0,-.03,.0,.25,'#D8432F',.004); [caja(0,-.025,-.25-.12*k,.7,.01,.03,'#9AA6A6',0) for k in range(2)]; caja(0,-.025,-.5,.6,.01,.02,N,0)
# ══ 1 · VENEZOLANO HABLANDO INGLÉS ══
@es(252,F.arepera,(.75,.6,.4),.45,32)
class pichon:
    def __init__(s):
        s.w=Muneco('walt',ALL).pon(0,.75,HU*.52,.52); s.v=Muneco('wilmer',ALL).pon(0,.75,HU*.52,.52); s.p=Muneco('pigeon',('','-b')).pon(0,0,-9,.3); s.p2=Muneco('pigeon',('','-b')).pon(0,0,-9,.3); s.f=grupo(M.D['fish'][0],''); s.f.scale=(.42,)*3
        s.mo=cuelga(grupo(mosca),s.w.cab); s.al=cuelga(grupo(alas),s.w.cpo); s.mn=cuelga(grupo(mono),s.v.cab); s.co=cuelga(grupo(cola_),s.v.cpo); s.cb=grupo(cambur); s.pa=grupo(papel,'FREE','MONEY!'); s.pa.scale=(.5,)*3
        s.ar=grupo(lambda:(cil(0,0,0,.62,.16,'#F3DFA6',.07),cil(0,0,.13,.6,.1,'#8FBF5A',.04),cil(0,0,.27,.62,.16,'#F3DFA6',.07))); s.ar.scale=(.8,)*3
        s.g2=cuelga(grupo(lambda:(bola(0,.02,1.02,.95,'#1E7A72',(1.02,1,.72),tx='tela'),caja(0,-1.0,1.0,1.2,.8,.09,'#F08A3C',.04,(10,0,0),tx='tela'),bola(0,0,1.7,.09,'#F08A3C'),cil(0,-.93,1.2,.28,.06,W,.02,(72,0,0)))),s.w.cab)
        s.wg=[o for o,_ in s.w.obs if o.parent is s.w.gor]; polvo(s,64,lambda i,r:pluma(i,r,('#8D9AA8','#6E7B8A','#E9EEF0')[i%3])); s.l=ESC.luzp(0,-1.6,3.4,70,(1,.93,.8),.9)
    def mueve(s,i,c):
        t=i/12; w,v,p=s.w,s.v,s.p; X=lambda *q:[ver(o,False) for o in q]; X(s.mo,s.al,s.mn,s.co,s.cb,s.pa,s.f,s.ar,s.g2); p.ver(False); s.p2.ver(False); w.ver(False); v.ver(False); [setattr(o,'hide_render',True) for o,_ in s.pt]
        w.raiz.location=(0,.75,HU*.52); v.raiz.location=(0,.75,HU*.52); w.raiz.rotation_euler.z=v.raiz.rotation_euler.z=0
        def plumas(a,x,y,z,f=2.2):
            for o,r in s.pt: u=(i-a)/12; o.hide_render=u<0 or u>1.6; o.location=(x+r[0]*f*(1-math.exp(-3*max(0,u))),y+r[1]*.8-.3*u,z+r[2]*1.6*(1-math.exp(-3*max(0,u)))-.9*u*u+.3*u); o.rotation_euler=(r[3]*3+u*3*r[4],u*4*r[5],r[4]*3)
        def palo(dx=0,dz=0,k=''): p.ver(); p.raiz.location=(dx+w.cpo.location[0]*.5,.62,HU*.52+1.13+dz+(w.cpo.location[2]-w.z0)*.52); p.raiz.scale=(.24,)*3; p.pose(k=k,hz=14*math.sin(i*.5),hy=10*(i//5%2),sz=1+.03*math.sin(i))
        if i<18:                                     # échale pichón
            v.ver(); h=boca('a1',t,.1); v.pose(k='-b' if h or i<1 else '',al=30,ar=128+16*math.sin(i*1.5),ab=16,ry=6*math.sin(i*.7),hz=-6+5*math.sin(i*.9),dz=.14*abs(math.sin(i*.75)),gorro=.05)
            corte(c,((0,-1.55,2.0),(0,1,2.03)),((0,-1.2,2.05),(0,1,2.07)),tr(i,0,17),*tiembla(i,0,.06))
        elif i<36:
            H_=22; w.ver(); ver(s.ar,True); q=golpe(i,H_,.3); j=i-H_; s.ar.location=(0,.05-.4*sua(tr(i,H_,H_+3)),1.62-1.3*tr(i,H_,H_+5)**2); s.ar.rotation_euler=(.35+2*tr(i,H_,H_+5),0,0)
            w.pose(k='-b' if i<H_ else '-w' if j<10 else '-p' if j in (11,12) else '-w',al=62 if j<0 else 95,ar=62 if j<0 else 95,ab=2 if j<0 else 24,hx=-30*q,rx=-16*q,hz=12*q*math.sin(j*2),sz=1-.12*q,gorro=.55*golpe(i,H_,.18) if j>=0 else 0)
            if j<0: k=tr(i,18,H_); p.ver(); p.raiz.location=(.9-.85*k,-1.5+1.65*k,2.45-.3*k); p.raiz.scale=(.33,)*3; p.pose(k='-b',ry=-50*(1-k)+20*math.sin(i*2),rx=30); p.raiz.rotation_euler.z=math.pi*.85
            else:
                k=sua(tr(j,3,9)); p.ver(); p.raiz.rotation_euler.z=math.pi*.85*(1-k); p.raiz.location=(.05*(1-k),.15+.47*k,2.15+(HU*.52+1.13-2.15)*k); p.raiz.scale=(.33-.09*k,)*3; p.pose(k='-b' if j%4<2 else '',sz=1-.35*golpe(i,H_,.5),sx=1+.3*golpe(i,H_,.5),ry=20*math.sin(j*1.4)*(1-k)); plumas(H_,0,.1,2.15)
            corte(c,((0,-2.5,1.95),(0,1,1.95)),((0,-2.15,2.0),(0,1,2.05)),tr(i,18,35),*tiembla(i,H_,.16))
        elif i<54:                                   # ponte mosca
            v.ver(); h=boca('a2',t,3.05); v.pose(k='-b' if h else '',ar=66+10*math.sin(i*1.2),al=16,ab=-10,hx=6,hz=6*math.sin(i*.8),ry=-4,sz=1+.03*math.sin(i)); corte(c,((.05,-1.45,2.0),(0,1,2.0)),((.05,-1.1,2.03),(0,1,2.05)),tr(i,36,53),*tiembla(i,36,.05))
        elif i<78:
            A_=57; j=i-A_; w.ver(); 
            if j<0: w.pose(k='-w' if i>54 else '',al=20,ar=20,ab=8); palo()
            else:
                z=pop(i,A_); ver(s.mo,True); ver(s.al,True); s.mo.scale=(1,1,1); s.al.scale=(max(.05,z),1,max(.05,z)*(1 if i%2 else .72)); s.al.rotation_euler=(.25*(-1)**i,0,0); u=tr(j,4,20); x=.95*math.sin(u*9)*u; dz=1.0*sua(tr(j,3,9))+.35*math.sin(u*14)*u
                w.raiz.location=(x,.75,HU*.52+dz*.5); w.pose(k='-b' if j%6<4 else '-w',al=50+25*(-1)**i,ar=50-25*(-1)**i,ab=20,ry=22*math.cos(u*9)*u,dz=.06*(-1)**i,hz=12*math.sin(i*1.3)); palo(x,dz*.5,'-b')
                w.ver()
            corte(c,((0,-2.7,1.95),(0,1,1.95)),((0,-3.0,2.1),(0,1,2.2)),sua(tr(i,57,68)),*tiembla(i,A_,.12))
        elif i<94:                                   # plata gratis
            w.ver(); ver(s.mo,True); ver(s.al,True); ver(s.pa,True); s.al.scale=(.8,1,.75); s.al.rotation_euler=(.12*(-1)**i,0,0); s.mo.scale=(1,1,1); h=boca('a7',t,6.55); w.pose(k='-b' if h else '',al=30,ar=72+4*math.sin(i),ab=6,hz=8*math.sin(i*.6),ry=4*math.sin(i*.5)); palo()
            k=sua(tr(i,78,82)); s.pa.location=(.42,-.42*k+.2,1.35+.45*k); s.pa.rotation_euler=(-.05,.1*math.sin(i*.9),-.1); corte(c,((0,-2.35,1.95),(0,1,1.95)),((0,-2.0,1.95),(0,1,1.95)),tr(i,78,93))
        elif i<120:                                  # a papá mono con cambur verde
            v.ver(); h=boca('a3',t,7.95); v.pose(k='-b' if h else '-p' if i in (117,118) else '',ar=20+60*sua(tr(i,100,104)),al=14,ab=-6,hz=-14+22*sua(tr(i,96,108)),hy=8,hx=4,ry=-3); corte(c,((.1,-1.7,2.0),(0,1,1.98)),((.02,-.82,2.12),(0,1,2.1)),sua(tr(i,94,119)))
        elif i<144:
            A_=122; j=i-A_; v.ver(); w.ver(); w.raiz.location=(-.78,1.1,HU*.52); w.raiz.rotation_euler.z=.25; v.raiz.location=(.68,.95,HU*.52); ver(s.mo,True); ver(s.al,True); s.al.scale=(.6,1,.7); s.al.rotation_euler=(.1*(-1)**i,0,0); s.mo.scale=(1,1,1)
            if j>=0: z=max(.05,pop(i,A_)); ver(s.mn,True); ver(s.co,True); ver(s.cb,True); s.mn.scale=(1,1,1); s.co.rotation_euler=(0,.12*math.sin(i*.8),0); s.cb.scale=(.4*z,)*3; s.cb.location=(.62,.1,1.2+.1*golpe(i,A_)*abs(math.sin(j*1.2))); s.cb.rotation_euler=(.1,.08*math.sin(i*.7)*golpe(i,A_,.15),0)
            h=boca('a5',t,11.2); v.pose(k='' if j<14 else '-p' if j in (15,16) else '',dz=.35*golpe(i,A_,.4)*abs(math.sin(j)),al=70,ar=70,ab=6,hz=8*(j>6),hx=4); w.pose(k='-b' if h else '-w',al=10,ar=10,hz=30*sua(tr(i,126,130))*1,hy=-10*sua(tr(i,128,132))); p.ver(); p.raiz.rotation_euler.z=0; p.raiz.scale=(.24,)*3; p.raiz.location=(-.78,1.0,HU*.52+1.13); p.pose(k='',hz=34*sua(tr(i,128,131)))
            corte(c,((0,-3.55,1.9),(0,1,1.93)),((0,-3.15,1.92),(0,1,1.97)),tr(i,120,143),*tiembla(i,A_,.14))
        elif i<156:                                  # chao, pescao
            v.ver(); ver(s.mn,True); s.mn.scale=(1,1,1); h=boca('a4',t,12.05); v.pose(k='-b' if h else '',ar=118,al=10,ab=14+24*math.sin(i*1.3),hz=10*math.sin(i*.65),ry=5*math.sin(i*.65)); corte(c,((0,-1.5,2.02),(0,1,2.03)),((0,-1.25,2.05),(0,1,2.06)),tr(i,144,155))
        else:
            H_=159; j=i-H_
            if i<216:
                w.ver(); ver(s.mo,i<174 or True); ver(s.al,True); s.mo.scale=(1,1,1); s.al.scale=(.7,1,.6); s.al.rotation_euler=(.1*(-1)**(i//2),.12,0); ver(s.f,i>156); q=golpe(i,H_,.28)
                if j<0: k=tr(i,156,H_); s.f.location=(-1.7+1.5*k,.0,2.3-.2*k); s.f.rotation_euler=(0,-.9+1.2*k,0)
                else: k=sua(tr(j,1,7)); s.f.location=(-.2-.42*k,.05+.42*k,2.1-.3*k+.35*math.sin(math.pi*k)); s.f.rotation_euler=(0,.3-6.28*k+.05*math.sin(i*1.8)*(j>8),.2)
                w.pose(k='' if j<0 else '-w' if j<9 else '-p' if i%26 in (3,4) else '',ry=16*q,hy=34*q,hz=-26*q+(4*math.sin(i*.35) if j>10 else 0),sz=1-.08*q,al=20+60*q,ar=20+60*q,ab=10,hx=0 if j<14 else 9,gorro=.3*q); palo(0,.25*q,'-b' if 0<=j<8 and j%3<2 else '')
                if i<174: corte(c,((0,-2.35,1.98),(0,1,1.98)),((0,-2.2,2.0),(0,1,2.0)),tr(i,156,173),*tiembla(i,H_,.16))
                else: corte(c,((0,-3.0,2.55),(0,1,2.55)),((0,-2.6,2.5),(0,1,2.5)),tr(i,174,215))
            else:                                    # ya es de aquí
                a=i-216; w.ver(); v.ver(); w.raiz.location=(-.55,.8,HU*.52); v.raiz.location=(.6,.95,HU*.52); ver(s.g2,True); h=boca('a6',i/12-18,.15); H2=20
                q=golpe(a,H2,.3); w.pose(k='-b' if h else '' if a<H2 else '-w',al=20,ar=118+14*math.sin(i*1.5) if a<H2 else 60,ab=12,dz=.12*abs(math.sin(i*.75))*(a<H2),hz=6*math.sin(i*.7)); v.pose(k='-w' if 6<a<14 else '-b' if a>=14 else '',al=95 if a>6 else 10,ar=95 if a>6 else 10,ab=20,dz=.2*abs(math.sin(a*.8))*(a>8),hy=-10,hz=-14 if a<H2 else 0,hx=-24*q)
                if a<H2: k=tr(a,14,H2); p.ver(k>0); p.raiz.location=(2.3-1.7*k,-.9+1.2*k,2.7-.5*k); p.raiz.rotation_euler.z=2.4
                else: k=sua(tr(a,H2+3,H2+9)); p.ver(); p.raiz.location=(.6,.3+.5*k,2.2+(HU*.52+1.1-2.2)*k); p.raiz.rotation_euler.z=2.4*(1-k); plumas(216+H2,.6,.2,2.2)
                p.raiz.scale=(.3,)*3; p.pose(k='-b',ry=20*math.sin(i*2) if a<H2 else 0,sz=1-.3*golpe(a,H2,.5)); [setattr(o,'hide_render',True) for o in s.wg]; corte(c,((0,-3.1,1.9),(0,1,1.95)),((0,-2.7,1.95),(0,1,2.0)),tr(a,0,35),*tiembla(a,H2,.14))
# ══ 2 · TU CEREBRO CUANDO TE HABLAN EN INGLÉS ══
def torta():
    cil(0,0,.22,.95,.44,'#F6D5DE',.08); cil(0,0,.62,.66,.4,W,.08); [bola(.95*math.cos(a),.95*math.sin(a),.44,.1,'#E8573E') for a in [k*.524 for k in range(12)]]; [bola(.66*math.cos(a),.66*math.sin(a),.82,.08,'#F2B632') for a in [k*.785 for k in range(8)]]
    for k,x in enumerate((-.4,-.2,0,.2,.4)): cil(x,-.05,1.0,.04,.36,('#5E9BD0','#E8573E','#F2B632','#6FAE5A','#C46A9A')[k],.01); bola(x,-.05,1.26,.06,'#FFC24A',(1,1,1.7),luz=9)
def mesa_(): caja(0,.0,.95,3.6,1.6,.13,'#F3EBD8',.05,brillo=.15); caja(0,-.8,.95,3.6,.06,.17,CR_,.02,brillo=.1)
CR_='#C9D2D0'
@es(138,F.interior,(.3,.5,.6),.42,32)
class mesero:
    """0-17 Walt pregunta · 18-32 te quedas en blanco · 33-66 contestas y él se queda mirando · 67-101 la torta · 102-119 otra vez · 120-137 ahora sí"""
    def __init__(s):
        s.w=Muneco('walt',ALL).pon(0,.95,HU*.52,.52); s.y=Muneco('yo',ALL).pon(0,.95,HU*.52,.52); s.t=grupo(torta); s.m=grupo(mesa_); s.s=cuelga(grupo(lambda:(cil(.25,-.2,2.1,.34,.8,'#E8573E',.02,(-6,14,0),.03),bola(.36,-.24,2.55,.13,'#F2B632',tx='tela'),[aro(.25+z*.1,-.2,1.95+z*.25,.3-z*.09,.025,W,(-6,14,0)) for z in (0,1)])),s.w.gor)
        s.la=[bola(q*.33*.52,.95-.86*.52,0,.05,'#8FD3EE',(1,.6,1.5),brillo=.03) for q in (-1,1)]
        polvo(s,60,lambda i,r:F.caja(0,0,0,.1,.02,.14,('#FF5B45','#F2B632','#5E9BD0','#6FAE5A','#F28BA8')[i%5],.005)); s.l=ESC.luzp(0,-1.6,3.4,80,(1,.93,.8),.9)
    def mueve(s,i,c):
        w,y=s.w,s.y; w.ver(False); y.ver(False); ver(s.t,False); ver(s.s,False); ver(s.m,False); [setattr(o,'hide_render',True) for o,_ in s.pt]; [setattr(o,'hide_render',True) for o in s.la]; t=i/12
        if i<18: w.ver(); w.pose(k='-b' if boca('b1',t,.15) or i<1 else '',ar=60+18*math.sin(i*.9),al=12,ab=10,hz=8*math.sin(i*.55),hx=5,ry=3*math.sin(i*.5)); corte(c,((0,-1.6,1.98),(0,1,2.02)),((0,-1.12,2.06),(0,1,2.1)),tr(i,0,17))
        elif i<33:
            j=i-18; y.ver(); y.pose(k='' if j<4 else '-w' if j<7 or j>9 else '-p',hz=0,dx=.025*(-1)**i*(j>8),al=0,ar=0); k=sua(tr(j,5,14))**1.6; corte(c,((0,-1.8,2.05),(0,1,2.03)),((0,.02,2.24),(0,1,2.27)),k)
        elif i<51: j=i-33; t=j/12; y.ver(); h=boca('b7',t,.1); y.pose(k='-b' if h or j<1 else '-w',al=130,ar=130,ab=26+8*math.sin(j),dz=.25*abs(math.sin(j*.5))*(j<13),hz=8*math.sin(j*.7)*(j<13)); corte(c,((0,-1.95,1.95),(0,1,1.98)),((0,-1.7,1.98),(0,1,2.0)),tr(j,0,17),*tiembla(j,0,.08))
        elif i<67: j=i-51; w.ver(); w.pose(k='-p' if j in (6,7,11) else '',hz=12*sua(tr(j,8,12)),hy=10*sua(tr(j,8,12))); corte(c,((0,-1.7,2.0),(0,1,2.03)),((0,-1.4,2.03),(0,1,2.07)),tr(j,0,15))
        elif i<102:
            j=i-67; A_=3; w.ver(); ver(s.m,True); ver(s.t,True); ver(s.s,j>=A_); q=golpe(j,A_,.35); s.t.location=(0,-.05,1.02+2.6*(1-tr(j,0,A_))); s.t.scale=(.43*(1+.14*q),.43*(1+.14*q),.43*(1-.22*q*math.cos(j*1.3)))
            h=boca('b8',j/12,1.4); w.pose(k='-w' if j<14 else '-b' if h else '',al=30+60*golpe(j,A_,.1),ar=30+60*golpe(j,A_,.1),ab=10,hx=8,hz=6*math.sin(j*.3)*(j>14),dz=.18*q,gorro=.4*q,sz=1+.02*math.sin(j*1.6)*(j>14))
            for n,o in enumerate(s.la): u=((j-14)/12+n*.35)%1; o.hide_render=j<15; o.location.z=2.1-.42*u
            for o,r in s.pt: u=(j-A_)/12; o.hide_render=u<0; o.location=(r[0]*1.6,.2+r[1]*1.0,3.1+r[2]*.9-1.15*max(0,u)+.6*golpe(j,A_,.2)); o.rotation_euler=(r[3]*4+j*.5*r[4],j*.4*r[5],r[4]*3)
            corte(c,((0,-2.7,2.2),(0,1,1.86)),((0,-2.1,2.2),(0,1,1.88)),sua(tr(j,5,34)),*tiembla(j,A_,.14))
        elif i<120: j=i-102; w.ver(); ver(s.s,True); w.pose(k='-b' if boca('b1',j/12,.1) or j<1 else '',ar=62+16*math.sin(i*.9),al=12,ab=10,hz=8*math.sin(j*.6),hx=5); corte(c,((0,-1.6,1.98),(0,1,2.05)),((0,-1.3,2.04),(0,1,2.1)),tr(j,0,17))
        else: j=i-120; y.ver(); y.pose(k='-b' if boca('b9',j/12,.1) or j<1 else '',ar=40+30*sua(tr(j,7,10)),al=14,ab=8,hz=7*math.sin(j*.5),hy=-5,dz=.06*abs(math.sin(j*.6))); corte(c,((0,-1.75,2.0),(0,1,2.0)),((0,-1.4,2.03),(0,1,2.05)),tr(j,0,17))
def cerebro_():
    import random; r=random.Random(4); C_=('#E98FA6','#E0809A','#F0A0B2'); [kit.TX.__setitem__(q,'piel') for q in C_]
    caja(0,0,-.1,14,14,.2,'#C96A86',0); [tubo([(-7+k*1.0,-3+j*1.15+.35*math.sin(k*1.7+j*2.1),-.06) for k in range(15)],.3,C_[(j+1)%3]) for j in range(8)]
    for j in range(13): tubo([(-6.5+k*.62,4.8+.22*math.sin(k*1.1+j),.25+j*.52+.26*math.sin(k*1.45+j*2.4+r.random()*.6)) for k in range(22)],.33,C_[j%3])
    for s in (-1,1): [tubo([(s*(4.1+.2*math.sin(k+j)),-3+k*.7,.3+j*.55+.25*math.sin(k*1.5+j*2)) for k in range(12)],.34,C_[(j+1)%3]) for j in range(12)]
    # los dos ojos, vistos por dentro: lo que ves tú
    im=os.path.join(sys.argv[2],'mesero','008.png')
    for s in (-1,1):
        cil(s*1.0,4.45,3.55,.98,.3,'#F9E3DC',.1,(90,0,0)); o=cil(s*1.0,4.27,3.55,.84,.04,'#7FC4D8',.0,(90,0,0),luz=1.2)
        if os.path.exists(im):
            m=bpy.data.materials.new('ojo'); m.use_nodes=True; T_=m.node_tree; T_.nodes.clear(); q=T_.nodes.new('ShaderNodeTexImage'); q.image=bpy.data.images.load(os.path.abspath(im),check_existing=True); q.extension='EXTEND'; e=T_.nodes.new('ShaderNodeEmission'); e.inputs[1].default_value=1.5; u=T_.nodes.new('ShaderNodeOutputMaterial'); g=T_.nodes.new('ShaderNodeTexCoord'); mp=T_.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value=(.44/.84,.2475/.84,1); mp.inputs['Location'].default_value=(.5,.46,0)
            T_.links.new(g.outputs['Object'],mp.inputs[0]); T_.links.new(mp.outputs[0],q.inputs[0]); T_.links.new(q.outputs[0],e.inputs[0]); T_.links.new(e.outputs[0],u.inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
    # archivo
    for k,(t,c_) in enumerate((('INGLÉS','#8C8F94'),('BACHILLERATO','#5E9BD0'),('CLAVE DEL WIFI','#F2B632'),('CANCIONES','#6FAE5A'),('PENAS DE 2011','#E8573E'))[::-1]): z=.5+k*.62; caja(2.45,3.35,z,1.75,1.0,.58,'#5B7A8C',.05,brillo=.3); caja(2.45,2.83,z,1.6,.05,.46,c_ if t!='INGLÉS' else '#6D8796',.03); caja(2.45,2.8,z+.05,1.36,.03,.2,W,.01); texto(t,2.45,2.77,z+.05,.17 if len(t)<13 else .145,N,.002); cil(2.45,2.77,z-.14,.035,.4,'#C9D2D0',.01,(0,90,0))
    caja(-2.7,3.4,1.0,1.7,.9,2.0,'#5B7A8C',.08,brillo=.3); [bola(-3.25+k*.37,2.93,1.5+j*.3,.09,('#FF5B45','#F2B632','#7CF5B8')[(k+j)%3],luz=2.5) for k in range(4) for j in range(2)]; caja(-2.7,2.93,.9,1.3,.04,.5,'#10242A',.03); tubo([(-3.25+k*.1,2.89,.9+.16*math.sin(k*1.4)*(1 if 3<k<9 else .2)) for k in range(12)],.02,'#7CF5B8',luz=4)
    cil(0,3.9,5.35,.36,.2,'#3A3F44',.05); bola(0,3.9,5.55,.3,'#FF3B30',(1,1,1.15),luz=3)
def consola(): caja(0,0,.72,2.0,.7,1.44,'#3E5A66',.12); caja(0,-.12,1.5,2.1,.95,.12,'#F3EBD8',.05,(14,0,0)); cil(0,-.2,1.56,.42,.12,'#F2B632',.03,(14,0,0))
@es(150,cerebro_,(.95,.6,.7),.42,30)
class cerebro:
    """0-20 alarma · 21-38 ¿cómo nos llamamos? · 39-60 bachillerato · 61-92 el archivo · 93-110 el botón · 111-149 goool"""
    def __init__(s):
        s.c=Muneco('chela',ALL).pon(0,1.9,HU*.5,.5); s.n=Muneco('nelson',ALL).pon(-1.55,2.0,HU*.48,.48,16); s.a=Muneco('aurora',ALL).pon(1.5,2.2,HU*.48,.48,-14); s.k=grupo(consola); s.k.location=(0,.95,0); s.b=grupo(lambda:cil(0,0,0,.33,.2,'#FF2E22',.08,brillo=.15,luz=.7)); s.k.scale=(.8,.8,.86)
        s.g=grupo(lambda:(caja(0,0,0,1.6,.05,.46,'#6D8796',.03),caja(0,.45,-.04,1.5,.9,.4,'#4A6472',.02),caja(0,-.03,.05,1.36,.03,.2,W,.01),texto('INGLÉS',0,-.06,.05,.17,N,.002),[caja(0,.2+k*.16,.12,1.3,.03,.4,(W,'#F2D9A0')[k%2],.01,(8,0,0)) for k in range(4)]))
        s.h=grupo(lambda:(caja(0,0,0,1.15,.03,1.4,W,.02),texto('The pencil',0,-.03,.42,.2,N,.004),texto('is red.',0,-.03,.18,.2,N,.004),tubo([(-.3,-.05,-.42),(.18,-.05,-.12)],.08,'#D8432F'),cil(.25,-.05,-.075,.08,.16,'#F0C890',.0,(0,58,0),.01),bola(-.34,-.05,-.445,.085,'#F28BA8'),texto('19/20',.36,-.03,-.52,.16,'#D8432F',.003,(90,-14,0)))); s.h.scale=(.54,)*3
        s.po=grupo(lambda:(bola(0,0,0,.05,'#8A7B6B',(1,1.8,1)),[bola(q*.12,0,.02,.12,'#CDBFA8',(1,.7,.12),(0,q*-20,0)) for q in (-1,1)]))
        polvo(s,60,lambda i,r:caja(0,0,0,.3,.015,.4,(W,'#F2D9A0','#DCEBF2')[i%3],.005) if i<28 else F.caja(0,0,0,.12,.02,.16,('#FF5B45','#F2B632','#5E9BD0','#6FAE5A',W)[i%5],.005)); s.si=ESC.luzp(0,2.2,5.0,10,(1,.1,.08),.4); s.l=ESC.luzp(0,-1.6,4.2,150,(1,.92,.88),1.0); s.l2=ESC.luzp(-2.5,1,4.6,90,(1,.85,.8),1.0)
        s.so=[m for m in bpy.data.materials if m.name.startswith('#FF3B30')]
    def mueve(s,i,c):
        C_,n,a=s.c,s.n,s.a; t=i/12; [q.ver() for q in (C_,n,a)]; ver(s.k,True); ver(s.h,False); ver(s.po,False); al=i<111; r=.5+.5*math.sin(i*1.05); s.si.data.energy=(420*r if al else 0); s.l.data.energy=150*(1-.35*r*al); s.b.location=(0,.8,1.36+.06); s.b.rotation_euler=(.24,0,0); ver(s.b,True); s.g.location=(2.45,2.8,.5+4*.62)
        C_.raiz.location=(0,1.9,HU*.5); n.raiz.location=(-1.55,2.0,HU*.48); a.raiz.location=(1.5,2.2,HU*.48); n.raiz.rotation_euler.z=.28; a.raiz.rotation_euler.z=-.25
        pan=lambda q,f=0:dict(al=112+26*math.sin(i*1.5+f),ar=112-26*math.sin(i*1.5+f),ab=18,dx=.05*(-1)**i,dz=.14*abs(math.sin(i*.9+f)))
        for k,(o,r_) in enumerate(s.pt):
            if k<28 and al: u=((i/30+(r_[3]+1)/2)%1); o.hide_render=False; o.location=(r_[0]*2.8+.3*math.sin(i*.3+k),1.7+r_[1]*1.2,4.6-4.3*u); o.rotation_euler=(r_[4]*2+i*.12,i*.1*r_[5],r_[3]*3)
            elif k>=28 and not al: u=(i-111)/12-abs(r_[3])*.7; o.hide_render=u<0; o.location=(r_[0]*2.4,1.2+r_[1]*1.2,4.8-1.5*u+.2*math.sin(i*.4+k)); o.rotation_euler=(r_[3]*4+i*.5*r_[4],i*.4,r_[4]*3)
            else: o.hide_render=True
        if i<21: C_.pose(k='-b' if boca('b2',t,.15) else '-w',**pan(0)); n.pose(k='-w',**pan(0,1)); a.pose(k='-w',**pan(0,2)); corte(c,((0,-3.0,2.6),(0,3,2.55)),((0,-1.9,2.45),(0,3,2.45)),sua(tr(i,0,20)),*tiembla(i,0,.12))
        elif i<39: j=i-21; h=boca('bi',j/12,.1); n.pose(k='-b' if h else '-w',al=70+20*math.sin(i*1.3),ar=70-20*math.sin(i*1.3),ab=22,hz=22*math.sin(i*.9)*(not h)+6,dx=.03*(-1)**i); C_.pose(k='-w',hz=-24); a.pose(k='-w'); corte(c,((-1.35,-.75,2.35),(-1.5,2.2,2.1)),((-1.4,-.3,2.35),(-1.52,2.2,2.15)),tr(j,0,17))
        elif i<61: j=i-39; h=boca('b3',j/12,.1); C_.pose(k='-b' if h else '',al=20,ar=100+18*math.sin(i*1.4),ab=10,hz=-16+6*math.sin(i*.8),hx=6,ry=-3); n.pose(k='-w',hz=20); a.pose(k=''); corte(c,((.05,-.75,2.42),(0,2,2.18)),((.05,-.3,2.4),(0,2,2.2)),tr(j,0,21))
        elif i<93:
            j=i-61; a.raiz.location=(1.35,1.75,HU*.48); k=sua(tr(j,1,5)); s.g.location.y=2.8-.55*k*1.0; h1,h2=boca('b4',j/12,.1),boca('b5',j/12,1.3); a.pose(k='-b' if h1 or h2 else '-p' if j in (28,29) else '',al=74 if j>5 else 20,ar=74 if j>5 else 100,ab=-4,hx=14 if j<16 else 2,hz=5*math.sin(i*.4)); C_.ver(False); n.ver(False); ver(s.k,False); ver(s.b,False)
            q=sua(tr(j,5,9)); ver(s.h,j>4); s.h.location=(1.3,.72,.98+.36*q); s.h.rotation_euler=(-.12,.04*math.sin(i*.6),0); ver(s.po,j>1); s.po.location=(1.9+.5*math.sin(j*.33),1.3+.3*math.cos(j*.4),2.9+.2*math.sin(j*.9)+.012*j); s.po.scale=(1,1,1); s.po.rotation_euler=(0,.7*(-1)**j,.5); corte(c,((1.35,-1.25,2.35),(1.35,2.2,2.12)),((1.32,-.7,2.3),(1.32,2.2,2.02)),sua(tr(j,8,31)))
        elif i<111:
            j=i-93; B_=11; q=tr(j,B_-3,B_); C_.pose(k='-b' if boca('b6',j/12,.05) else '-w',al=60,ar=140*(1-q)+34*q if j<B_ else 34,ab=6,rx=-6+16*q,dz=.22*(1-q)*tr(j,4,7),hx=4+10*q); s.b.location.z-=.06*(j>=B_); n.pose(k='-w',**pan(0,1)); a.pose(k='-w',**pan(0,2)); corte(c,((0,-1.6,2.75),(0,2,2.1)),((0,-1.0,2.85),(0,2,1.95)),tr(j,0,17),*tiembla(j,B_,.2))
        else:
            j=i-111; s.k.location.z=0
            for q,f in ((C_,0),(n,1),(a,2)): e=abs(math.sin((j+f)*math.pi/6)); q.pose(k='-b' if (j+f)%6<5 else '-w',dz=.95*e,sz=1-.14*(1-e)+.06*e,al=140+15*math.sin(j+f),ar=140-15*math.sin(j+f),ab=20,hz=12*math.sin(j*.5+f),ry=6*math.sin(j*.5+f),gorro=.3*e)
            corte(c,((0,-2.1,2.5),(0,3,2.6)),((0,-2.9,2.55),(0,3,2.65)),sua(tr(j,0,10)),*tiembla(j,0,.12))
# ══ 3 · EL MISMO GALLO EN CUATRO IDIOMAS ══
PAIS=dict(es=('#C4532D','#F2A93B','#1F6B5E'),fr=('#F3EFE6','#EADFC8','#26406B'),ja=('#F7F3EA','#E9C36A','#1C2326'),en=('#8E3B22','#D98A34','#2B3A55'))
anima.CU['gallo']=(-.55,(1.0,.1,-1.0),None,-2.5)
def gallo(p):
    G,O,Q=PAIS[p]; kit.TX.update({G:'tela',O:'tela',Q:'tela'})
    def f(k):
        ab=k in('-b','-w'); gr=k=='-b'
        bola(0,.25,-1.15,1.05,G,(1,1.12,1.0)); bola(0,-.12,-.75,.78,O,(1,.95,1.15)); [bola(.74*math.sin(a),-.12-.72*math.cos(a),-1.0-.1*(q%2),.2,(O,G)[q%2],(1,.5,1.7),(14*math.cos(a),0,math.degrees(a))) for q,a in enumerate([z*.45-1.8 for z in range(9)])]
        antes=set(bpy.data.objects)
        for n_ in range(7): a=(n_-3)*.24; tubo([(a*.6,1.0,-.9),(a*1.6,1.7,.2+.1*abs(n_-3)),(a*2.6,2.2,.75-.16*abs(n_-3)),(a*3.4,2.4,.1-.3*abs(n_-3))],.15,(Q,O,Q)[n_%3])
        for o in set(bpy.data.objects)-antes: o['cx'],o['cy'],o['cz']=0,1,-1.5
        for s in (-1,1): dibuja_ala(s,G,Q,O); tubo([(s*.38,.1,-1.95),(s*.4,.02,-2.65)],.075,'#E8A33C'); [tubo([(s*.4,.02,-2.68),(s*.4+d,-.32,-2.74)],.06,'#E8A33C') for d in (-.18,0,.18)]
        bola(0,-.05,.05,.52,O,(1,.95,1.35)); bola(0,-.1,.5,.56,G if p!='ja' else W,(1,.95,1.0))
        [bola(0,-.32+q*.24,1.02+(.16,.26,.24,.1)[q],.2,'#E2322B',(.5,1,1.35)) for q in range(4)] if p in('es','ja') else [bola(0,.18+q*.2,.98,.15,'#E2322B',(.5,1,1.2)) for q in range(2)]
        for s in (-1,1): bola(s*.3,-.5,.42,.17,'#E8544B',(1,.5,1)); bola(s*.13,-.62,.0 if not gr else -.14,.15,'#E2322B',(.75,.6,1.5))
        if gr: [tubo([(s*.14,-.62,.68),(s*.27,-.66,.76),(s*.4,-.58,.66)],.04,N) for s in (-1,1)]
        else: M.ojos(-.52,.68,.24,.16,k,'#5A2E12',G if p!='ja' else W,.3)
        if ab: cil(0,-.84,.53 if gr else .48,.2,.66,'#F2B02E',.01,(70 if gr else 82,0,0),.02,brillo=.25); cil(0,-.74,.13 if gr else .22,.18,.52,'#D9932A',.01,(138 if gr else 118,0,0),.02,brillo=.25); bola(0,-.62,.33,.15,'#7A1A1C',(1,.7,1.2)); bola(0,-.74,.27,.08,'#E8706B',(1,1.5,.5))
        else: cil(0,-.86,.42,.19,.56,'#F2B02E',.01,(98,0,0),.02,brillo=.25)
        if p=='fr': M.boina(0,-.02,1.02,.62,'#C8322F'); tubo([(-.5,-.3,-.12),(0,-.68,-.22),(.5,-.3,-.12)],.13,'#2D5FA8',tx='tela'); [tubo([(-.02,-.7,.42),(s*.2,-.76,.36),(s*.42,-.62,.5)],.05,'#2A1B14') for s in (-1,1)]
        if p=='ja': aro(0,-.1,.92,.5,.08,W,(-8,0,0)); bola(0,-.6,.88,.13,'#D8302A',(1,.35,1)); [tubo([(.1,.4,.95),(.3*s+.1,.75,.85+.15*s),(.55*s+.1,.95,.7+.2*s)],.06,W) for s in (-1,1)]
        if p=='en': M.sombrero(1.0,.62); bola(0,-.42,-.18,.42,'#D8432F',(1.2,.75,.35),tx='tela')
        if p=='es': [caja(0,-.66+.02*0,-.42-.0,.01,.01,.01,W,0)]; tubo([(-.52,-.22,-.2),(0,-.66,-.42),(.52,-.22,-.2)],.05,'#F4C542'); tubo([(-.54,-.24,-.28),(0,-.7,-.5),(.54,-.24,-.28)],.05,'#2D5FA8'); tubo([(-.56,-.26,-.36),(0,-.74,-.58),(.56,-.26,-.36)],.05,'#D8302A')
    return f
def dibuja_ala(s,G,Q,O):
    antes=set(bpy.data.objects); bola(s*1.0,.2,-1.0,.62,G,(.34,1.1,.85)); [bola(s*(1.06),.35+q*.26,-1.25-.09*q,.4,(Q,O,Q)[q],(.26,1.0,.4),(-18,0,0)) for q in range(3)]
    for o in set(bpy.data.objects)-antes: o['brazo']=s
def canto(q,i,k,t0,dur,s=1):
    """Toma aire, se estira entero, sacude la cresta."""
    a=t0*12; j=i-a; h=boca(k,i/12,t0); m=sua(tr(i,0,a)) if j<0 else 0; v=math.exp(-max(0,j-dur*12)*.4) if j>=0 else 0
    q.pose(k='-b' if h or 0<=j<dur*12-1 else '',sz=(1-.16*m) if j<0 else 1+.17*v+.025*math.sin(i*2.7)*v,sx=(1+.1*m) if j<0 else 1-.06*v,rx=8*m if j<0 else -9*v,hx=16*m if j<0 else -11*v,hz=3*math.sin(i*2.9)*v,al=20*m if j<0 else (95+30*math.sin(i*2.2))*v,ar=20*m if j<0 else (95-30*math.sin(i*2.2))*v,ab=(10*m) if j<0 else 40*v,dz=.0 if j<0 else .2*v)
def solo_(nom,dec,amb,lens,p,k,t0,dur,cam,n=24,x=0,y=1.2,e=.66,z0=0,gi=40):
    class g:
        def __init__(s): s.g=Muneco('gallo',ALL,f=gallo(p)).pon(x,y,e*2.72+z0,e,gi); s.l=ESC.luzp(x+.4,y-2.6,3.6,130,(1,.93,.82),.8)
        def mueve(s,i,c): canto(s.g,i,k,t0,dur); j=max(0,i-t0*12); q=.5*sua(tr(i,t0*12-1,t0*12+3)); a,b=cam; corte(c,(a,b),((a[0]*.7,a[1]+.75,a[2]+.1),(b[0],b[1],b[2]+.12)),.25*tr(i,0,t0*12)+q+.25*tr(i,t0*12,n),*tiembla(i,t0*12,.12 if n==24 else .2))
    g.__name__=nom; es(n,dec,*amb,lens)(g)
    class d(g):
        def __init__(s): super().__init__(); polvo(s,24,lambda i,r:bola(0,0,0,.06,PAIS[p][i%3],(.5,.18,1.5)))
        def mueve(s,i,c):
            f=i%12; b=f//6; u=(f%6)/6; g_=math.exp(-5*u); s_=1 if b else -1; s.g.pose(k='-b' if u<.6 else '',dz=.55*math.sin(math.pi*u),sz=1-.2*g_+.1*math.sin(math.pi*u),sx=1+.12*g_,ry=10*s_,rz=16*s_,hz=-16*s_,hx=-10*math.sin(math.pi*u),al=110 if s_>0 else 40,ar=40 if s_>0 else 110,ab=30)
            for o,r in s.pt: v=((f/12+(r[3]+1)/2)%1); o.location=(x+r[0]*1.7,y-.4+r[1]*.6,3.6-3.2*v); o.rotation_euler=(r[4]*3+v*6.28,r[5]*3,0)
            a,b_=cam; corte(c,((a[0],a[1]-.35,a[2]),b_),(a,b_),0)
    d.__name__='b_'+nom; es(12,dec,*amb,lens)(d)
CAM=((0,-3.1,2.15),(0,1.2,2.12))
solo_('g_es',lambda:(F.valle(True),F.caja(0,1.2,-.1,9,3.4,.2,'#C2653C',.05),[F.caja(0,2.9,.35,9,.18,.7,'#F1E2C2',.04)]),((.55,.8,1),.8),32,'es','c1',.4,.95,CAM)
solo_('g_fr',lambda:(F.toitluna(),),tk.TEJ,34,'fr','c2',.35,1.05,CAM,z0=.05,gi=-40)
solo_('g_ja',F.eki,tk.AND,31,'ja','c3',.35,1.1,CAM)
solo_('g_en',lambda:(F.ohio(),[F.caja(-3.5+k*1.0,2.6,.45,.14,.1,.95,W,.02) for k in range(8)],[F.caja(0,2.55,z,8,.08,.14,W,.02) for z in (.4,.72)],F.caja(0,.5,-.1,16,8,.2,'#C9A648',0)),((.6,.8,1),.8),32,'en','c4',.45,1.5,CAM,n=30,gi=-40)
F.valle.luz='sol'
@es(48,lambda:(F.ohio(),[F.caja(-3.5+k*1.0,2.6,.45,.14,.1,.95,W,.02) for k in range(8)],[F.caja(0,2.55,z,8,.08,.14,W,.02) for z in (.4,.72)],F.caja(0,.5,-.1,16,8,.2,'#C9A648',0)),(.6,.8,1),.8,32)
class juicio:
    """0-17 los otros tres lo miran en silencio · 18-41 pelea: todos cantan a la vez"""
    def __init__(s): s.q=[Muneco('gallo',ALL,f=gallo(p)).pon(x,y,.5*2.72,.5,g) for p,x,y,g in (('fr',-.92,1.7,24),('es',0,1.2,14),('ja',.92,1.7,-24))]; s.e=Muneco('gallo',ALL,f=gallo('en')).pon(0,-9,-9,.5); s.l=ESC.luzp(.3,-1.7,3.8,150,(1,.93,.82),.9); polvo(s,40,lambda i,r:bola(0,0,0,.06,('#C4532D','#F3EFE6','#26406B','#F2A93B')[i%4],(.5,.18,1.5)))
    def mueve(s,i,c):
        [setattr(o,'hide_render',True) for o,_ in s.pt]; s.e.ver(False)
        if i<18:
            for n,q in enumerate(s.q): g=sua(tr(i,2+n*2,5+n*2)); q.pose(k='-b' if n==1 and boca('c5',i/12,.65) else '-p' if i in (13+n,14+n) else '',hy=(-16,14,16)[n]*g,hz=(10,0,-10)[n]*(1-g))
            corte(c,((0,-3.3,1.85),(0,1.2,1.8)),((0,-2.7,1.85),(0,1.2,1.82)),tr(i,0,17))
        else:
            j=i-18; s.e.ver(); P_=((-.95,1.55),(-.33,.85),(1.0,1.55),(.42,1.0))
            for n,q in enumerate((*s.q,s.e)): a=(j+n*2)%6; u=a/6; q.raiz.location=(P_[n][0]+.06*math.sin(j*2.1+n),P_[n][1],.5*2.72); q.raiz.rotation_euler.z=(.5,-.35,-.5,.35)[n]; q.pose(k='-b' if (j+n)%5<4 else '-w',dz=.4*abs(math.sin((j+n)*.9)),hx=-14+18*math.sin(j*1.3+n*2),hz=20*math.sin(j*1.1+n),al=100+35*math.sin(j*2+n),ar=100-35*math.sin(j*2+n),ab=36,ry=8*math.sin(j*1.2+n))
            for o,r in s.pt: v=((j/20+(r[3]+1)/2)%1); o.hide_render=False; o.location=(r[0]*2.0,.4+r[1]*.9,1.5+r[2]*1.6+1.0*math.sin(v*3.14)); o.rotation_euler=(r[4]*3+v*7,r[5]*3+v*4,0)
            corte(c,((0,-3.0,1.95),(0,1.2,1.85)),((0,-3.5,2.0),(0,1.2,1.95)),tr(j,0,24),*tiembla(j%8,0,.1))
if __name__=='__main__':
    a=sys.argv[1:]; rap='--rapido' in a; solo=[int(x) for x in a[a.index('--solo')+1].split(',')] if '--solo' in a else None; out,n=os.path.abspath(a[1]),a[2]; i0,m=map(int,a[3].split('/'))
    cls,tot,dec,col,fz,lens=E[n]; sc,c=F.prepara('cine',dec,(0,-3.6,2.2),(0,1,2),lens,col,fz,res=480,spp=3); y=sc.cycles; y.max_bounces,y.diffuse_bounces,y.glossy_bounces,y.caustics_reflective,y.caustics_refractive=3,2,2,False,False; sc.render.resolution_x,sc.render.resolution_y=(270,480) if rap else (576,1024); sc.render.use_persistent_data=True; sc.render.image_settings.file_format='PNG'; os.makedirs(f'{out}/{n}',exist_ok=True); s=cls()
    for i in solo or range(i0,tot,m):
        f=f'{out}/{n}/{i:03d}.png'
        if os.path.exists(f) and not rap: continue
        s.mueve(i,c); sc.render.filepath=f; bpy.ops.render.render(write_still=True); print('fot',n,i,flush=True)
    print('hecho',n,i0,flush=True)
