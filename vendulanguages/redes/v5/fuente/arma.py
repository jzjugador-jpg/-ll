"""Une escenas, letras y música. python3 arma.py CARPETA 1|2|3 salida.mp4   ·   con --hoja t1,t2,… saca solo esos segundos a hojaN.png
CARPETA tiene fin/<escena>/000.png, v/<voz>.wav, m1.wav…m3.wav y las letras tt800.ttf, tt700.ttf, sh.ttf"""
import sys,os,math,subprocess,soundfile as sf
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFont,ImageEnhance
AQ=os.path.abspath(sys.argv[1]); V=int(sys.argv[2]); W,H,FPS=1080,1920,30; TOT={1:26,2:32,3:31}[V]; INS={1:18,2:24,3:17}[V]; CX=520                 # un poco a la izquierda: a la derecha van los botones
AM,NG,CR,RJ,VD='#FFE03A','#111111','#FBF1DA','#FF5B45','#2FBF71'; JP='/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf'; F,C={},{}
ESC={1:[('gringo',0,0)],2:[('gato',0,4),('frijol',6,0),('manos',12,0),('cuello',18,0)],
 3:[('luna',0,0),('vitrina',3,0),('testigos',6.5,0),('testigos',9,30),('hablar',11.5,0),('cumple',14,0),('m_fr',17,0),('m_ja',18,0),('m_en',19,0),('m_es',20,0),('susurro',21,0)]}[V]
def fu(n,t): return F.setdefault((n,t),ImageFont.truetype(JP if n=='jp' else f'{AQ}/{n}.ttf',t))
def emo(ch,t):
    f=F.setdefault('e',ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109)); i=Image.new('RGBA',(150,150)); ImageDraw.Draw(i).text((4,4),ch,font=f,embedded_color=True); i=i.crop(i.getbbox()); return i.resize((t,max(1,round(t*i.height/i.width))),3)
es_emo=lambda c:ord(c)>=0x2600 and not 0x3000<=ord(c)<0x10000
def partes(l):
    r=['']; ant=''
    for c in l:
        if es_emo(c):
            if 0x1F1E6<=ord(c)<=0x1F1FF and ant and 0x1F1E6<=ord(ant)<=0x1F1FF and len(r[-1])==1: r[-1]+=c
            else: r.append(c)
        elif r[-1] and es_emo(r[-1][0]): r.append(c)
        else: r[-1]+=c
        ant=c
    return [x for x in r if x]
def letrero(lin,t,col='white',borde=9,caja=None,fn='tt800',inter=1.14,pad=(34,20)):
    """lin: lista de renglones; cada renglón es texto o lista de (texto, color)."""
    k=(str(lin),t,str(col),borde,str(caja),fn)
    if k in C: return C[k]
    f=fu(fn,t); R=[]
    for l in lin:
        tr=l if isinstance(l,list) else [(l,col)]; w=0; P=[]
        for tx,co in tr:
            for p in partes(tx):
                if es_emo(p[0]): e=emo(p,round(t*1.02)); P.append((e,w,None)); w+=e.width+6
                else: P.append((p,w,co)); w+=f.getlength(p)
        R.append((P,w))
    h=round(t*inter); m=borde+12; an=max(w for _,w in R); im=Image.new('RGBA',(int(an)+2*m+2*pad[0],h*len(R)+2*m+2*pad[1])); d=ImageDraw.Draw(im)
    if caja:
        for i,(P,w) in enumerate(R): x=(im.width-w)/2-pad[0]+6; d.rounded_rectangle((x,m+i*h+2,im.width-x,m+(i+1)*h+2*pad[1]-6),24,fill=caja)
    for i,(P,w) in enumerate(R):
        for p,x,co in P:
            X,Y=(im.width-w)/2+x,m+pad[1]+i*h
            if co is None: im.alpha_composite(p,(int(X),int(Y+(t*1.1-p.height)/2)))
            else: d.text((X,Y-t*.04),p,font=f,fill=co,stroke_width=(2 if fn=='jp' else 0) if caja else borde,stroke_fill=co if caja else '#0b0b0b')
    C[k]=im; return im
def pega(b,im,cx,cy,t,t0,giro=0,t1=99,op=1):
    """Entra de golpe: crece, se pasa un poco y se asienta."""
    q=t-t0
    if q<0 or t>=t1: return
    e=1 if q>.3 else .55+.45*min(1,q/.09)+.1*math.sin(min(1,max(0,q-.06)/.22)*math.pi)
    if e!=1: im=im.resize((max(1,int(im.width*e)),max(1,int(im.height*e))),2)
    if giro: im=im.rotate(giro,3,expand=True)
    if op<1: im=im.copy(); im.putalpha(im.getchannel('A').point(lambda v:int(v*op)))
    b.paste(im,(int(cx-im.width/2),int(cy-im.height/2)),im)
D_={}
def dur(k):
    if k not in D_: a,s=sf.read(f'{AQ}/v/{k}.wav'); D_[k]=len(a)/s
    return D_[k]
def canta(b,t,k,t0,lin,es='',cy=1400,t1=99,tam=112,col=AM):
    """Las palabras aparecen con la voz; debajo, qué quiere decir."""
    if not t0<=t<t1: return
    ws=[w for l in lin for w in l.split()]; tot=sum(len(w)+1.2 for w in ws); a=t0; T0=[]
    for w in ws: T0.append(a); a+=dur(k)*(len(w)+1.2)/tot
    f=fu('tt800',tam); n=0; y=cy-(len(lin)-1)*tam*.56
    for l in lin:
        pal=l.split(); an=[f.getlength(w) for w in pal]; sp=f.getlength(' ')*1.15; x=W/2-(sum(an)+sp*(len(pal)-1))/2
        for w,q in zip(pal,an): act=n==len(ws)-1 or t<T0[n+1]; pega(b,letrero([w],tam,col if act or t>T0[-1]+.25 else 'white',11),x+q/2,y,t,T0[n],0); x+=q+sp; n+=1
        y+=tam*1.12
    if es: pega(b,letrero([es],54,'white',7,fn='tt700'),W/2,y-10,t,t0+dur(k)*.75)
def suave(k): k=max(0,min(1,k)); return k*k*(3-2*k)
LOGO=[[('Vendu','#FF7A5E'),('Languages',CR)]]
def cierre(b,t,t0,y=1440): pega(b,letrero(LOGO,88,'white',9,fn='sh'),W/2,y,t,t0); pega(b,letrero(['juego gratis, link en el perfil'],52,NG,0,'white',fn='tt700',pad=(26,14)),W/2,y+104,t,t0+.25)
L=letrero
# ── 1 · el gringo ──
def uno(b,t):
    pega(b,L(['POV: el gringo quería decir','que le daba pena'],62,NG,0,'white'),W/2,290,t,-1,0,2.0); canta(b,t,'a1',.25,['Estoy muy','embarazado.'],'',1510,2.0,120)
    pega(b,L(['silencio en la arepera 🦗'],66,NG,0,'white'),W/2,290,t,2.35,0,3.42)
    pega(b,L(['aquí, lo que dices'],84),W/2,270,t,3.5,-2,6); pega(b,L([[('SE CUMPLE',AM)]],140),W/2,400,t,4.5,-3,6)
    canta(b,t,'a2',6.2,['¿De cuántos','meses?'],'',330,8.0,120); canta(b,t,'a3',8.15,['No, no, no!','Embarrassed!'],'(¡que me da pena!)',1400,10.1,112)
    pega(b,L(['ay, papá 😬'],116),W/2,310,t,10.5,-3,12)
    canta(b,t,'a4',12.5,['¡Felicidades!','¡Es una arepa!'],'',330,14.0,112); canta(b,t,'a5',14.3,['Tiene mis ojos.'],'',290,15.4,118); canta(b,t,'a6',15.4,['¡Mamá!'],'',290,16.0,140)
    pega(b,L([[('embarazado',AM),(' = pregnant 🤰','white')]],70),W/2,270,t,16.1,-1,18); pega(b,L([[('«me da pena»',AM)],[("= I'm embarrassed 😳",'white')]],70),W/2,400,t,16.75,1,18); cierre(b,t,18,290)
# ── 2 · el reto ──
R2=((0,'🇫🇷 francés',"J'ai un chat dans la gorge",'«tengo un gato en la garganta»','b1',.05,('Está ronco','Se tragó un gato'),0),(6,'🇺🇸 inglés','Spill the beans!','«¡derrama los frijoles!»','b2',.55,('Limpia ese desastre','Cuenta el secreto'),1),
    (12,'🇯🇵 japonés','ねこのてもかりたい','«aceptaría hasta la mano de un gato»','b3',.15,('Tiene demasiado trabajo','Quiere un gato'),0),(18,'🇯🇵 japonés','くびをながくしてまっています','«espero con el cuello largo»','b4',.15,('Le duele el cuello','Se muere de ganas'),None))
def opcion(tx,le,est):
    k=('o',tx,est)
    if k in C: return C[k]
    f=fu('tt800',58); w=860; im=Image.new('RGBA',(w+20,150)); d=ImageDraw.Draw(im); fo,ti={'':('white',NG),'si':(VD,'white'),'no':('#D9D9D9','#8A8A8A')}[est]; d.rounded_rectangle((10,16,w+10,146),36,fill='#00000060'); d.rounded_rectangle((10,6,w+10,136),36,fill=fo); d.ellipse((30,22,128,120),fill={'':'#2D5FA8','si':'white','no':'#B5B5B5'}[est]); d.text((79,72),'✓' if 0 else le,font=fu('tt800',60),fill={'si':VD}.get(est,'white'),anchor='mm')
    while f.getlength(tx)>w-160: f=fu('tt800',f.size-2)
    d.text((152,72),tx,font=f,fill=ti,anchor='lm'); C[k]=im; return im
def dos(b,t):
    if t>=24: 
        pega(b,L([[('¿Cuántas',"white")],[('sacaste?',AM)]],130),W/2,370,t,24,-2); pega(b,L(['dime la 4 en los comentarios 👇'],52,NG,0,'white'),W/2,590,t,24.35); return cierre(b,t,24.5)
    r=min(3,int(t//6)); T0,idi,fr,li,vz,tv,op,ok=R2[r]; q=t-T0; jp=r>1
    pega(b,L([f'{idi} · {r+1} de 4'],50,NG,0,AM,fn='tt700',pad=(26,14)),W/2,232,t,T0-(1 if r==0 else 0)); pega(b,L([fr],(72 if r<3 else 62) if jp else 74 if r==0 else 100,NG if jp else 'white',9,'white' if jp else None,fn='jp' if jp else 'tt800',pad=(26,18)),W/2,345,t,T0+(tv if r else -1)); pega(b,L([li],50,'white',7,fn='tt700'),W/2,455 if jp else 445,t,T0+tv+.55)
    if q>=2: 
        pega(b,L(['¿qué quiere decir?'],64,AM,9),CX,1130,t,T0+2,0,T0+4.75)
        for n,o in enumerate(op):
            est='' if q<4.75 or ok is None else 'si' if n==ok else 'no'; pega(b,opcion(o,'AB'[n],est),CX,1335+n*150,t,T0+(4.75 if est=='si' else 2.1+n*.12))
        if q<4.75:
            k=1-(q-2)/2.75; d=ImageDraw.Draw(b); y=1202; d.rounded_rectangle((90,y,950,y+34),17,fill='#0b0b0b'); d.rounded_rectangle((96,y+6,96+max(22,848*k),y+28),11,fill=AM if k>.4 else RJ)
        elif ok is None: pega(b,L([[('esta no te la digo ',"white"),('🤐','white')]],78,'white',10),CX,1165,t,T0+4.75,-2)
        else: pega(b,L([[('¡'+op[ok]+'!',AM)]],80 if len(op[ok])<20 else 66,AM,10),CX,1165,t,T0+4.75,-2)
# ── 3 · la luna ──
S3=((-1,2.95,[['Anoche, alguien'],[('se comió la luna.',AM)]],108),(3.1,4.95,[['Y esta mañana, en una'],['panadería de París…']],82),(5.1,6.48,[[('apareció esto.',AM)]],112),(9.15,10.0,[['Y estás ',('tú.',AM)]],130),(10.05,11.5,[['Que ',('no hablas',AM)],[('francés.',AM)]],118),
    (11.6,12.75,[['Para salir de aquí…']],92),(12.75,14.0,[['vas a tener'],['que ',('hablar.',AM)]],118),(14.1,14.9,[['Pero cuidado.']],112),(14.95,16.0,[['Lo que dices…']],112),(16.0,17.0,[[('SE CUMPLE',AM)]],150))
def tres(b,t):
    for a,z,l,tam in S3:
        if a<=t<z: pega(b,L([[x if isinstance(x,tuple) else (x,'white') for x in q] for q in l],tam,'white',11),W/2,1480 if 9<t<14 else 1400,t,a)
    if 14.3<=t<17: pega(b,L(["J'ai un chat dans la gorge."],58,NG,0,'white'),W/2,290,t,14.3); pega(b,L(['«tengo un gato en la garganta»'],50,'white',7,fn='tt700'),W/2,395,t,14.7)
    for a,z,n,s in ((6.5,7.333,'COLETTE','la panadera'),(7.333,8.167,'MARCEL','el mimo que no se calla'),(8.167,9,'ESCARGOT','inspector. muy lento')):
        pega(b,L([n],120,AM,11),W/2,1415,t,a,-3,z); pega(b,L([s],56,NG,0,'white',fn='tt700',pad=(24,14)),W/2,1530,t,a+.12,0,z)
    if 11.5<=t<14: [pega(b,L([w],s,'white',8,fn='sh'),x,y,t,a,g,op=.95) for w,s,x,y,a,g in (('Bonjour ?',84,300,330,11.7,-8),('Je suis…',84,770,440,12.1,6),('Euh…',84,330,540,12.5,-4))]
    for a,n,s in ((17,'🇫🇷 FRANCÉS','se perdió la luna'),(18,'🇯🇵 JAPONÉS','siempre son las 5:55'),(19,'🇺🇸 INGLÉS','un pedido sin nombre'),(20,'🇻🇪 ESPAÑOL','se perdió la montaña')): pega(b,L([n],96,AM,11),W/2,290,t,a,0,a+1); pega(b,L([s],60,NG,0,'white',fn='tt700',pad=(24,14)),W/2,405,t,a+.1,0,a+1)
    canta(b,t,'c8',21.55,['Ne me mange pas.'],'(no me comas)',1450,23,104)
    if t>=23: pega(b,L([['¿Quién se comió'],[('la luna?',AM)]] and [[('¿Quién se comió','white')],[('la luna?',AM)]],116),W/2,760,t,23.05); pega(b,L(LOGO,96,'white',9,fn='sh'),W/2,1120,t,23.5); pega(b,L(['juego gratis, link en el perfil'],54,NG,0,'white',fn='tt700',pad=(26,14)),W/2,1235,t,23.75)
def dibujo(e,i):
    N=C.setdefault(('n',e),sum(f.endswith('.png') for f in os.listdir(f'{AQ}/fin/{e}')) if os.path.isdir(f'{AQ}/fin/{e}') else 0)
    fin={'gato':48,'manos':48,'frijol':62,'cuello':27,'gringo':240}.get(e,999)
    if e=='cuello' and i>=26: j=(i-26)%24; i=26-j if j<=12 else 14+(j-12)
    elif e in('gato','manos') and i>=48: j=(i-48)%36; i=47-j if j<18 else 29+(j-18)
    i=min(i,fin-1); p=f'{AQ}/fin/{e}/{i:03d}.png'
    while not os.path.exists(p) and i>0: i-=1; p=f'{AQ}/fin/{e}/{i:03d}.png'
    if not os.path.exists(p) and os.path.isdir(f'{AQ}/pr/{e}'): p=f'{AQ}/pr/{e}/'+sorted(os.listdir(f'{AQ}/pr/{e}'))[0]
    return Image.open(p).convert('RGB') if os.path.exists(p) else Image.new('RGB',(576,1024),'#445')
OSC=dict(luna=1.06,m_fr=1.15,susurro=.98,vitrina=.88)
# ── el juego de verdad, dentro de un teléfono ── demo/V/0,1,2: capturas de graba.mjs; TOMA dice en qué segundo empieza cada una y a qué velocidad va
import json
TOMA=json.load(open(f'{AQ}/demo/tomas.json')); FON={1:('#0F5A62','#0B3E46'),2:('#4B2A5C','#331B42'),3:('#24356F','#18244E')}[V]
ROT=[['1. aprendes',[('la palabra',AM)]],['2. armas',[('la frase',AM)]],['3. la dices…',[('y se cumple',AM)]]] if V!=2 else [['te explica',[('cada palabra',AM)]],['practicas',[('sin apuro',AM)]],['hablas…',[('y se cumple',AM)]]]
def demo(q):
    if 'fd' not in C:
        im=Image.new('RGB',(W,H),FON[1]); d=ImageDraw.Draw(im)
        for i in range(18): a=i*20; d.pieslice((-1400,-700,W+1400,H+1100),a,a+10,fill=FON[0])
        C['fd']=im; PW,PH=742,round(742*693/390); C['pq']=(PW,PH); m=Image.new('L',(PW*2,PH*2)); ImageDraw.Draw(m).rounded_rectangle((0,0,PW*2-1,PH*2-1),96,fill=255); C['mk']=m.resize((PW,PH),3)
    k=min(2,int(q//2)); r=q-2*k; PW,PH=C['pq']; T_=TOMA[str(V)][k]; car,ini,vel=T_[:3]; J=C.setdefault('j'+car,json.load(open(f'{AQ}/demo/{car}/t.json'))['F']); s=ini+r*vel if len(T_)<4 or r<T_[3] else T_[4]+(r-T_[3])*T_[5]; g=[x for x in J if x[0]<=s] or J[:1]
    p=C.get(('ph',g[-1][1],car)) or Image.open(f'{AQ}/demo/{car}/{g[-1][1]}').convert('RGB').resize((PW,PH),3); C[('ph',g[-1][1],car)]=p
    im=C['fd'].copy(); e=1-(1-min(1,q/.28))**3 if k==0 else 1; dx=round(420*(1-min(1,r/.16))**2)*(k>0); x,y=(W-PW)//2-20+dx,round(478+900*(1-e)); d=ImageDraw.Draw(im); d.rounded_rectangle((x-16,y-10,x+PW+16,y+PH+34),66,fill='#00000050' if 0 else '#0a1418'); d.rounded_rectangle((x-13,y-13,x+PW+13,y+PH+13),60,fill='#10171b'); im.paste(p,(x,y),C['mk'])
    pega(im,letrero([ROT[k][0],ROT[k][1]],104,'white',11),W/2-20,300,r,0 if k else .05,-2); return im
def cuadro(n):
    t=n/FPS
    if INS<=t<INS+6: return demo(t-INS)
    if t>=INS+6: t-=6
    n=round(t*FPS); return cuadro_(n)
def cuadro_(n):
    t=n/FPS; e,t0,i0=[x for x in ESC if x[1]<=t+1e-6][-1]; im=dibujo(e,i0+int((t-t0)*12+1e-6)); w,h=im.size; p=(t%.5)/.5
    fuerte=(12<=t<14 or t>=16 or 3.5<=t<6) if V==1 else (t%6<2 or t%6>=4.75) if V==2 else 16<=t<21; z=1+(.035*math.exp(-6*p) if fuerte else 0)
    if V==2 and t<24: q=t%6; z*=1+(.05*suave((q-2)/2.7) if q<4.75 and e in('frijol','manos') else 0)
    s_=suave((t%6-1.7)/.4) if V==2 and t<24 and e in('frijol','manos') else 0; z*=1+.13*s_; mx,my=w*(1-1/z)/2,h*(1-1/z)/2; a_=1+s_*.95; im=im.resize((W,H),3,(mx,my*a_,w-mx,h-my*(2-a_)))
    im=ImageEnhance.Brightness(im).enhance(OSC.get(e,1.2)); im=ImageEnhance.Contrast(im).enhance(1.1); im=ImageEnhance.Color(im).enhance(1.22)
    if V==3 and t>=23: im=ImageEnhance.Brightness(im).enhance(max(.13,1-(t-23)*6))
    if V==2 and t>=24: im=ImageEnhance.Brightness(im).enhance(.62)
    for g in {1:(3.5,4,4.5,5,12,16),2:(4.75,6,10.75,12,16.75,18,24),3:(6.5,7.333,8.167,16,17,18,19,20)}[V]:
        q=t-g
        if 0<=q<.1: im=Image.blend(im,Image.new('RGB',(W,H),'#FFF6DC'),.5*(1-q/.1))
    (uno,dos,tres)[V-1](im,t); return im
def trozo(a):
    k,m=a; n0,n1=int(TOT*FPS*k/m),int(TOT*FPS*(k+1)/m); o=f'{AQ}/p{V}_{k}.mp4'
    q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-threads','1','-preset','medium','-crf','21','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o],stdin=subprocess.PIPE)
    for n in range(n0,n1): q.stdin.write(cuadro(n).tobytes())
    q.stdin.close(); q.wait(); return o
if __name__=='__main__':
    if '--hoja' in sys.argv:
        ts=[float(x) for x in sys.argv[sys.argv.index('--hoja')+1].split(',')]; co=8; S=Image.new('RGB',(270*co,480*-(-len(ts)//co)))
        for i,t in enumerate(ts): S.paste(cuadro(round(t*FPS)).resize((270,480),1),(270*(i%co),480*(i//co)))
        S.save(f'{AQ}/hoja{V}.png'); sys.exit()
    m=8
    with Pool(4) as p: P=p.map(trozo,[(k,m) for k in range(m)],1)
    open(f'{AQ}/l{V}.txt','w').write('\n'.join(f'file {x}' for x in P))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{AQ}/l{V}.txt','-i',f'{AQ}/m{V}.wav','-af','loudnorm=I=-13:TP=-1:LRA=11,aresample=48000','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','-t',str(TOT),sys.argv[3]],check=True)
