"""Une escenas, letras y música de la tercera tanda. python3 arma6.py CARPETA 1|2|3 salida.mp4   ·   --hoja t1,t2,… saca solo esos segundos a hojaN.png
CARPETA: fin/<escena>/000.png · v/<voz>.wav · m1.wav… · demo/<toma>/ (graba.mjs) y demo/tomas.json · tt800.ttf, tt700.ttf, sh.ttf"""
import os,sys
_v5=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../v5/fuente/arma.py')).read()
exec(_v5[_v5.index('import sys'):_v5.index('# ── 1 · el gringo ──')])                  # letrero, pega, canta, cierre…
import json
TOT={1:24,2:27,3:19.5}[V]
# (desde qué segundo, escena, dibujo inicial); «demo» es el juego de verdad, en un teléfono
ESC={1:[(0,'pichon',0),(18,'demo',0),(21,'pichon',216)],
 2:[(0,'mesero',0),(2.75,'cerebro',0),(12,'mesero',33),(18,'demo',0),(21,'mesero',102),(22.5,'mesero',120),(24,'cerebro',111)],
 3:[(0,'g_es',0),(2,'g_fr',0),(4,'g_ja',0),(6,'g_en',0),(8.5,'juicio',0),(10,'cuatro',0),(14,'demo',0),(17,'juicio',18)]}[V]
TOMA=json.load(open(f'{AQ}/demo/tomas.json'))[str(V)]; D_T=3/len(TOMA)
FON={1:('#F0A62B','#DB8A1C'),2:('#D9688A','#B94C70'),3:('#24356F','#18244E')}[V]
ROT={1:[['dilo como',[('se dice allá',AM)]],['y entiende',[('cada palabra',AM)]]],2:[['te lo explica',[('con calma',AM)]],['y practicas',[('sin pena',AM)]]],3:[['🇫🇷 francés',[('desde cero',AM)]],['🇯🇵 japonés',[('desde cero',AM)]],['🇺🇸 inglés',[('desde cero',AM)]]]}[V]
CJ=lambda b,l,t,t0,t1=99,y=265,tam=62,f='white',g=0: pega(b,L(l,tam,NG,0,f),W/2-10,y,t,t0,g,t1)
L=letrero
def demo(q):
    if 'fd' not in C:
        im=Image.new('RGB',(W,H),FON[1]); d=ImageDraw.Draw(im)
        for i in range(18): a=i*20; d.pieslice((-1400,-700,W+1400,H+1100),a,a+10,fill=FON[0])
        C['fd']=im; PW,PH=742,round(742*693/390); C['pq']=(PW,PH); m=Image.new('L',(PW*2,PH*2)); ImageDraw.Draw(m).rounded_rectangle((0,0,PW*2-1,PH*2-1),96,fill=255); C['mk']=m.resize((PW,PH),3)
    k=min(len(TOMA)-1,int(q/D_T+1e-6)); r=q-D_T*k; PW,PH=C['pq']; car,ini,vel=TOMA[k]; J=C.setdefault('j'+car,json.load(open(f'{AQ}/demo/{car}/t.json'))['F']); g=[x for x in J if x[0]<=ini+r*vel] or J[:1]
    p=C.get(('ph',g[-1][1],car)) or Image.open(f'{AQ}/demo/{car}/{g[-1][1]}').convert('RGB').resize((PW,PH),3); C[('ph',g[-1][1],car)]=p
    im=C['fd'].copy(); e=1-(1-min(1,q/.25))**3 if k==0 else 1; dx=round(420*(1-min(1,r/.14))**2)*(k>0); x,y=(W-PW)//2-20+dx,round(478+900*(1-e)); d=ImageDraw.Draw(im); d.rounded_rectangle((x-16,y-10,x+PW+16,y+PH+34),66,fill='#0a1418'); d.rounded_rectangle((x-13,y-13,x+PW+13,y+PH+13),60,fill='#10171b'); im.paste(p,(x,y),C['mk'])
    pega(im,letrero(ROT[k],100,'white',11),W/2-20,300,r,0 if k else .05,-2); return im
# ── 1 · venezolanos hablando inglés ──
LIS=(('échale pichón','go for it!'),('ponte mosca','stay sharp!'),('a papá mono…',"you can't fool me!"),('chao, pescao','see you later, alligator!'))
def uno(b,t):
    CJ(b,['venezolanos','hablando inglés 🇻🇪'],t,-1,3.0,275,70)
    canta(b,t,'a1',.08,['Throw it,','pigeon!'],'',1520,2.9,132); pega(b,L(['«échale pichón»'],58,'white',8,fn='tt700'),W/2,425,t,.75,0,3.0)
    canta(b,t,'a2',3.05,['Put yourself','fly!'],'«ponte mosca»',290,4.7,132); pega(b,L(['bzzzzz 🪰'],96),W/2,1500,t,5.0,-4,6.45)
    canta(b,t,'a7',6.55,['Free money!','Just sign here.'],'',1500,7.85,96,'white')
    canta(b,t,'a3',7.95,['To daddy monkey,','with green banana?'],'«a papá mono con cambur verde»',270,10.0,100)
    canta(b,t,'a5',11.2,['What?'],'',1480,12,130); canta(b,t,'a4',12.05,['Bye, fish!'],'«chao, pescao»',260,13.15,150)
    if 14.5<=t<18:
        k=min(1,(t-14.5)/.12); im=Image.new('RGBA',(1010,int(505*k)+4)); ImageDraw.Draw(im).rounded_rectangle((0,0,1009,int(505*k)),40,fill='#10171be0'); b.paste(im,(35,165),im)
        CJ(b,['lo que quería decir:'],t,14.5,18,232,56,AM)
        for n,(a,z) in enumerate(LIS): pega(b,L([[(a+' ',AM),('= '+z,'white')]],47 if n<3 else 45,'white',5),W/2,340+n*88,t,14.95+n*.55,0,18)
    canta(b,t,'a6',21.15,['¡Échale pichón,','pana!'],'',1400,22.66,124)
    if t>=22.72: pega(b,L(LOGO,92,'white',9,fn='sh'),W/2,240,t,22.72); pega(b,L(['juego gratis, link en el perfil'],52,NG,0,'white',fn='tt700',pad=(26,14)),W/2,345,t,22.9); pega(b,L(['mándaselo al que',[('habla inglés así 😂',AM)]],80),W/2,1420,t,23.0,-2)
# ── 2 · tu cerebro ──
def dos(b,t):
    CJ(b,['tu cerebro cuando','te hablan en inglés 🧠'],t,-1,2.75,275,70); canta(b,t,'b1',.12,["Hey! What's",'your name?'],'(¿cómo te llamas?)',1430,1.5,122)
    canta(b,t,'b2',2.9,['¡NOS HABLARON','EN INGLÉS!'],'',330,4.45,102); canta(b,t,'bi',4.6,['¿Cómo nos','llamamos?'],'',330,5.95,128); canta(b,t,'b3',6.0,['¡Eso lo vimos','en bachillerato!'],'',330,7.8,114)
    canta(b,t,'b4',7.98,['Aquí solo dice:'],'',290,9.1,104); canta(b,t,'b5',9.13,['The pencil','is red.'],'(el lápiz es rojo)',290,10.5,124); canta(b,t,'b6',10.55,['¡Manda','cualquier cosa!'],'',330,12,120)
    canta(b,t,'b7',12.1,['Happy','birthday!'],'(feliz cumpleaños)',1430,13.5,138); CJ(b,['🦗  🦗  🦗'],t,13.6,14.83)
    pega(b,L([['aquí, lo que dices'],[('SE CUMPLE',AM)]] and ['aquí, lo que dices',[('SE CUMPLE',AM)]],98),W/2,300,t,15.12,-2,18); canta(b,t,'b8',16.23,['Thank you…'],'(gracias)',1545,18,118)
    CJ(b,['después de practicar…'],t,20.9,23.9,250,66); canta(b,t,'b1',21.1,["Hey! What's",'your name?'],'',1450,22.5,118,'white'); canta(b,t,'b9',22.6,["I'm Ana!",'And you?'],'(soy Ana, ¿y tú?)',1430,24,136)
    pega(b,L([[('¡GOOOOL!',AM)]],172,AM,14),W/2,330,t,24.05,-4,25.4)
    if t>=25.4: pega(b,L(LOGO,92,'white',9,fn='sh'),W/2,240,t,25.4); pega(b,L(['juego gratis, link en el perfil'],52,NG,0,'white',fn='tt700',pad=(26,14)),W/2,345,t,25.6); pega(b,L(['mándaselo al que se',[('queda en blanco 😶',AM)]],80),W/2,1420,t,25.75,-2)
# ── 3 · el gallo ──
G3=((0,2,'🇻🇪 español',['¡Quiquiriquí!'],'',.4),(2,4,'🇫🇷 francés',['Cocorico !'],'',2.35),(4,6,'🇯🇵 japonés',['コケコッコー！'],'kokekokkō',4.35),(6,8.5,'🇺🇸 inglés',['Cock-a-','doodle-doo!'],'',6.45))
def tres(b,t):
    CJ(b,['el mismo gallo','en 4 idiomas 🐓'],t,-1,8.5,265,72)
    for a,z,p,w,r,t0 in G3:
        if a<=t<z:
            pega(b,L([p],56,NG,0,AM,fn='tt700',pad=(26,14)),W/2-10,440,t,a-(1 if a==0 else 0)); jp=a==4; q=t-t0; s=1+.05*math.sin(q*24)*math.exp(-q*1.5) if q>0 else 1
            tam=round((130 if jp else 146 if a!=6 else 138)*s); pega(b,L(w,tam,AM,12 if not jp else 11,fn='jp' if jp else 'tt800'),W/2-10,1430 if a!=6 else 1400,t,t0,-3)
            if r: pega(b,L([r],72,'white',9),W/2-10,1550,t,t0+.3)
    if 8.5<=t<10: pega(b,L(['…'],150),W/2,420,t,8.6,0,9.15); canta(b,t,'c5',9.15,['¿Perdón?'],'',520,10,160)
    if 14<=t<17: return
    if t>=17: pega(b,L(['¿y en tu país',[('cómo canta? 👇',AM)]],112),W/2-10,330,t,17,-2); pega(b,L(LOGO,84,'white',9,fn='sh'),W/2-10,560,t,17.6); pega(b,L(['juego gratis, link en el perfil'],50,NG,0,'white',fn='tt700',pad=(26,14)),W/2-10,655,t,17.8)
def lee_(e,i):
    d=f'{AQ}/fin/{e}'; p=f'{d}/{i:03d}.png'
    while not os.path.exists(p) and i>0: i-=1; p=f'{d}/{i:03d}.png'
    if not os.path.exists(p):                                                       # todavía sin render: la prueba rápida más cercana
        q=f'{AQ}/pr/{e}'; o=sorted(os.listdir(q)) if os.path.isdir(q) else []; return Image.open(f'{q}/'+min(o,key=lambda x:abs(int(x[:3])-i))).convert('RGB').resize((576,1024)) if o else Image.new('RGB',(576,1024),'#445')
    return Image.open(p).convert('RGB')
LIM=dict(pichon=251,mesero=137,cerebro=149,g_es=23,g_fr=23,g_ja=23,g_en=29,juicio=47)
def cuatro(q):
    """Los cuatro a la vez; el que canta crece y se enciende."""
    im=Image.new('RGB',(W,H),'#111'); i=int(q*12+1e-6)%12; tu=int(q)%4 if q<3.5 else -1; o=(('es','🇻🇪','¡Quiquiriquí!'),('fr','🇫🇷','Cocorico !'),('ja','🇯🇵','コケコッコー！'),('en','🇺🇸','Cock-a-doodle-doo!'))
    for n,(p,fl,w) in enumerate(o):
        a=lee_('b_g_'+p,(i+(n%2)*6)%12); on=n==tu or tu<0; z=1.0 if not on else 1.1+.05*math.exp(-6*((q%.5)/.5)); w_,h_=a.size; k=.80/z; cw,ch=w_*k,w_*k*(H/2)/(W/2); cx,cy=w_/2,h_*.62; a=a.resize((W//2-6,H//2-6),3,(max(0,cx-cw/2),max(0,min(h_-ch,cy-ch/2)),min(w_,cx+cw/2),max(0,min(h_-ch,cy-ch/2))+ch)); a=ImageEnhance.Brightness(a).enhance(1.25 if on else .62); a=ImageEnhance.Color(a).enhance(1.22 if on else .7); X,Y=(n%2)*(W//2)+3,(n//2)*(H//2)+3; im.paste(a,(X,Y))
        t0=n if tu>=0 else 3.5
        e=emo(fl,92); im.paste(e,(X+26,Y+(26 if n>1 else 190)),e)
        if on: pega(im,L([w],{0:70,1:80,2:58,3:50}[n],AM,9,fn='jp' if n==2 else 'tt800'),X+W//4-3,Y+(H//2-150 if n<2 else H//2-440+0),q,t0,-4)
    if q>=1.9: pega(im,L(['¿cuál es el correcto?'],78,NG,0,'white'),W/2,H/2,q,1.9,-2)
    return im
FLA={1:(1.83,4.75,10.17,13.25,22.67),2:(2.75,6,11.42,15.08,24),3:(.4,2.35,4.35,6.45,10,11,12,13,17)}[V]; CORTE={1:(),2:(),3:()}[V]
def cuadro(n):
    t=n/FPS; a,e,i0=[x for x in ESC if x[0]<=t+1e-6][-1]
    if e=='demo': return demo(t-a)
    if e=='cuatro': im=cuatro(t-a)
    else:
        im=lee_(e,min(30 if V==2 and e=='mesero' and i0==0 else 101 if V==2 and i0==33 else LIM[e],i0+int((t-a)*12+1e-6)) if not (V==3 and e=='juicio' and i0) else min(47,i0+int((t-a)*12+1e-6))); w,h=im.size; p=(t%.5)/.5
        fuerte=(4.75<=t<6.5 or 14.5<=t<18 or t>=21) if V==1 else (2.75<=t<7.8 or 15.5<=t<18 or t>=24) if V==2 else (t<8.5 or t>=17); z=1+(.028*math.exp(-6*p) if fuerte else 0)+.004
        mx,my=w*(1-1/z)/2,h*(1-1/z)/2; im=im.resize((W,H),3,(mx,my,w-mx,h-my)); im=ImageEnhance.Brightness(im).enhance({'cerebro':1.12,'g_fr':1.12}.get(e,1.2)); im=ImageEnhance.Contrast(im).enhance(1.1); im=ImageEnhance.Color(im).enhance(1.24)
    for g in FLA:
        q=t-g
        if 0<=q<.1: im=Image.blend(im,Image.new('RGB',(W,H),'#FFF6DC'),(.5 if V!=3 or g>=10 else .22)*(1-q/.1))
    (uno,dos,tres)[V-1](im,t); return im
exec(_v5[_v5.index('def trozo(a):'):])
