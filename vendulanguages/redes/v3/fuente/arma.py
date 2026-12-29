"""Une escenas, letras y música. python3 arma.py salida.mp4 [carpeta_de_cuadros] · con --hoja t1,t2,… saca solo esos segundos a hoja.png"""
import sys,os,math,subprocess,soundfile as sf
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFont,ImageEnhance,ImageChops
AQ=os.path.dirname(os.path.abspath(__file__)); G='/home/user/-ll/vendulanguages/img/'; W,H,FPS,TOT=1080,1920,30,24.0
CD=next((a for a in sys.argv[2:] if os.path.isdir(a)),AQ+'/fin'); ESC=(('pollo',0,72),('panq',6,48),('luz',10,72),('caballo',16,96))
F={}
def fu(n,t): return F.setdefault((n,t),ImageFont.truetype(f'{AQ}/{n}.ttf',t))
def emo(ch,t):
    f=F.setdefault('e',ImageFont.truetype('/usr/share/fonts/truetype/noto/NotoColorEmoji.ttf',109)); i=Image.new('RGBA',(140,140)); ImageDraw.Draw(i).text((2,2),ch,font=f,embedded_color=True); i=i.crop(i.getbbox()); return i.resize((t,round(t*i.height/i.width)),3)
def partes(l): 
    r=['']; 
    for c in l: r[-1:]=[r[-1]+c] if ord(c)<0x2600 else [r[-1],c,'']
    return [x for x in r if x]
C={}
def letrero(lin,t,col='white',borde=9,caja=None,fn='tt800',inter=1.14,pad=(34,20)):
    """lin: lista de renglones; cada renglón es texto o lista de (texto, color)."""
    k=(str(lin),t,str(col),borde,str(caja),fn)
    if k in C: return C[k]
    f=fu(fn,t); R=[]
    for l in lin:
        tr=l if isinstance(l,list) else [(l,col)]; w=0; P=[]
        for tx,co in tr:
            for p in partes(tx):
                if ord(p[0])>=0x2600: e=emo(p,round(t*1.02)); P.append((e,w,None)); w+=e.width+4
                else: P.append((p,w,co)); w+=f.getlength(p)
        R.append((P,w))
    h=round(t*inter); m=borde+12; an=max(w for _,w in R); im=Image.new('RGBA',(int(an)+2*m+2*pad[0],h*len(R)+2*m+2*pad[1]))
    d=ImageDraw.Draw(im)
    if caja:
        for i,(P,w) in enumerate(R): x=(im.width-w)/2-pad[0]+6; d.rounded_rectangle((x,m+i*h+2,im.width-x,m+(i+1)*h+2*pad[1]-6),24,fill=caja)
    for i,(P,w) in enumerate(R):
        for p,x,co in P:
            X,Y=(im.width-w)/2+x,m+pad[1]+i*h
            if co is None: im.alpha_composite(p,(int(X),int(Y+t*.1)))
            else: d.text((X,Y-t*.04),p,font=f,fill=co,stroke_width=0 if caja else borde,stroke_fill='#0b0b0b')
    C[k]=im; return im
def pega(b,im,cx,cy,t,t0,giro=0,t1=99):
    """Entra de golpe: crece, se pasa un poco y se asienta."""
    q=t-t0
    if q<0 or t>=t1: return
    e=1 if q>.3 else .55+.45*min(1,q/.09)+.1*math.sin(min(1,max(0,q-.06)/.22)*math.pi); g=giro
    if e!=1: im=im.resize((max(1,int(im.width*e)),max(1,int(im.height*e))),2)
    if g: im=im.rotate(g,3,expand=True)
    b.paste(im,(int(cx-im.width/2),int(cy-im.height/2)),im)
DUR={k:len(sf.read(f'{AQ}/v/{k}.wav')[0])/24000 for k in ('w1','w2','y1','w3','g1')}
AM='#FFE03A'
def canta(b,t,k,t0,lin,es,cy=1400,t1=99,tam=118,col=AM):
    """Frase en inglés: las palabras aparecen con la voz; debajo, qué quiere decir."""
    if not t0<=t<t1: return
    ws=[w for l in lin for w in l.split()]; tot=sum(len(w)+1.2 for w in ws); a=t0; T0=[]
    for w in ws: T0.append(a); a+=DUR[k]*(len(w)+1.2)/tot
    f=fu('tt800',tam); n=0; y=cy-(len(lin)-1)*tam*.56
    for l in lin:
        pal=l.split(); an=[f.getlength(w) for w in pal]; sp=f.getlength(' ')*1.15; x=W/2-(sum(an)+sp*(len(pal)-1))/2
        for w,q in zip(pal,an): act=n==len(ws)-1 or t<T0[n+1]; pega(b,letrero([w],tam,col if act or t>T0[-1]+.25 else 'white',11),x+q/2,y,t,T0[n],0); x+=q+sp; n+=1
        y+=tam*1.12
    pega(b,letrero([es],56,'white',7,fn='tt700'),W/2,y-10,t,t0+DUR[k]*.75)
def carta(tx,c,img=None):
    k=('c',tx)
    if k in C: return C[k]
    im=Image.new('RGBA',(250,300)); d=ImageDraw.Draw(im); d.rounded_rectangle((6,14,244,298),30,fill='#00000070'); d.rounded_rectangle((4,4,246,288),30,fill=c); d.rounded_rectangle((4,26,246,288),28,fill='#FBF1DA'); f=fu('tt800',52)
    if img: g=Image.open(G+img).convert('RGBA'); g=g.crop(g.getbbox()); g.thumbnail((150,150)); im.alpha_composite(g,(125-g.width//2,46)); d.text((125,240),tx,font=f,fill='#16211F',anchor='mm')
    else: d.text((125,158),tx,font=fu('tt800',70),fill='#16211F',anchor='mm')
    C[k]=im; return im
def suave(k): k=max(0,min(1,k)); return k*k*(3-2*k)
def cartas(b,t):
    if not 11.0<=t<12.62: return
    A=[('a key','#3E8E5A','key.webp',215,None),("I'm",'#F2B632',None,540,11.75),('the sun','#3E8E5A','sun.webp',865,12.25)]; hueco={1:415,2:675}
    for i,(tx,c,g,x,tt) in enumerate(A):
        y=1390; k=suave((t-tt)/.16) if tt else 0; X=x+(hueco.get(i,x)-x)*k; Y=y-330*k; im=carta(tx,c,g); 
        pega(b,im,X,Y+(8*math.sin(t*5+i) if not k else 0),t,11.0+i*.07,(3,-2,3)[i]*(1-k),12.6)
    # el dedo
    pts=[(11.2,900,1750),(11.7,560,1440),(11.85,560,1440),(12.2,880,1440),(12.4,880,1440),(12.62,1000,1800)]
    for (a,x0,y0),(z,x1,y1) in zip(pts,pts[1:]):
        if a<=t<z:
            k=suave((t-a)/(z-a)); x,y=x0+(x1-x0)*k,y0+(y1-y0)*k; pul=1-.2*max(0,1-abs(t-11.77)/.08)-.2*max(0,1-abs(t-12.27)/.08); e=emo('👆',int(170*pul)); b.paste(e,(int(x-60),int(y-10)),e)
def cuadro(n):
    t=n/FPS; e,t0,c=[x for x in ESC if x[1]<=t+1e-6][-1]; i=min(c-1,int((t-t0)*12+1e-6)); p=f'{CD}/{e}/{i:03d}.png'
    im=Image.open(p).convert('RGB') if os.path.exists(p) else Image.new('RGB',(720,1280),'#444'); w,h=im.size
    fuerte=2<=t<6 or 8<=t<10 or 14<=t<16 or t>=22; z=1+(.045*math.exp(-6*((t%.5)/.5)) if fuerte else 0)+(.012*(t%.5) if not fuerte else 0); z*=1+.11*suave((t-22.1)/.7) if t>22.1 else 1; mx,my=w*(1-1/z)/2,h*(1-1/z)/2; ab=1.75 if t>22 else 1
    im=im.resize((W,H),3,(mx,my*ab,w-mx,h-my*(2-ab))); osc=10.25<=t<14
    im=ImageEnhance.Brightness(im).enhance(1.42 if osc else 1.04 if 14<=t<16 else 1.2); im=ImageEnhance.Contrast(im).enhance(1.1); im=ImageEnhance.Color(im).enhance(1.22)
    for g in (2,8,14,19,22):
        q=t-g
        if 0<=q<.12: im=Image.blend(im,Image.new('RGB',(W,H),'#FFF6DC'),.55*(1-q/.12))
    L=letrero; NG='#111111'
    pega(im,L(['POV: quieres pollo','y no sabes inglés'],70,NG,0,'white'),W/2,300,t,-1,0,1.95)
    canta(im,t,'w1',.25,["I'm a chicken!"],'(soy un pollo)',1440,1.97,126)
    pega(im,L(['no pidió pollo'],100),W/2,300,t,2.45,-2,3.38); pega(im,L([[('ES',AM),(' un pollo 💀','white')]],112),W/2,300,t,3.4,2,4.08)
    pega(im,L(['aquí lo que dices','en inglés…'],92),W/2,290,t,4.12,0,5.48); pega(im,L([[('SE CUMPLE',AM)]],136),W/2,300,t,5.5,-3,6)
    pega(im,L(['tenía hambre'],70,NG,0,'white'),W/2,260,t,6.0,0,7.97); canta(im,t,'w2',6.35,['I want a million','pancakes!'],'(quiero un millón de panquecas)',1475,7.97,112)
    pega(im,L(['literal 💀'],124),W/2,330,t,9.0,-3,10)
    pega(im,L(['se fue la luz'],70,NG,0,'white'),W/2,260,t,10.3,0,11.0); pega(im,L([[('¿TÚ',AM),(' qué dices?','white')]],108),W/2,290,t,11.0,-2,12.6); cartas(im,t); canta(im,t,'y1',12.6,["I'm the sun!"],'(soy el sol)',1440,13.97,130)
    pega(im,L(['ok, esa estuvo buena 😎'],80),W/2,300,t,14.5,-2,16)
    pega(im,L(['por fin lo dice bien'],70,NG,0,'white'),W/2,260,t,16.0,0,18.0); canta(im,t,'w3',16.45,['I want chicken,','please.'],'(quiero pollo, por favor)',1535,18.0,118)
    g=DUR['g1']; canta(im,t,'g1',19.35,["I'm Gary.","I'm your order."],'(soy tu pedido)',1510,21.05,108)
    pega(im,L(['pidió pollo','llegó Gary'],104),W/2,310,t,21.1,-2,22)
    pega(im,L([[('¿y ',"white"),('tú',AM),(' qué dirías?','white')]],116),W/2,290,t,22.0,-2); pega(im,L([[('Vendu','#FF7A5E'),('Languages','#FBF1DA')]],84,'white',9,fn='sh'),W/2,1475,t,22.5); pega(im,L(['juego gratis, link en el perfil'],52,NG,0,'white',fn='tt700',pad=(26,14)),W/2,1575,t,22.75)
    return im
def trozo(a):
    k,m,out=a; n0,n1=int(TOT*FPS*k/m),int(TOT*FPS*(k+1)/m); o=f'{AQ}/parte{k}.mp4'
    q=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-c:v','libx264','-threads','1','-preset','medium','-crf','21','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',o],stdin=subprocess.PIPE)
    for n in range(n0,n1): q.stdin.write(cuadro(n).tobytes())
    q.stdin.close(); q.wait(); return o
if __name__=='__main__':
    if '--hoja' in sys.argv:
        ts=[float(x) for x in sys.argv[sys.argv.index('--hoja')+1].split(',')]; co=8; S=Image.new('RGB',(270*co,480*-(-len(ts)//co)))
        for i,t in enumerate(ts): S.paste(cuadro(round(t*FPS)).resize((270,480),1),(270*(i%co),480*(i//co)))
        S.save(f'{AQ}/hoja.png'); sys.exit()
    m=8
    with Pool(4) as p: P=p.map(trozo,[(k,m,0) for k in range(m)],1)
    open(f'{AQ}/l.txt','w').write('\n'.join(f'file {x}' for x in P))
    subprocess.run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{AQ}/l.txt','-i',f'{AQ}/mezcla.wav','-af','loudnorm=I=-13:TP=-1:LRA=11,aresample=48000','-c:v','copy','-c:a','aac','-b:a','256k','-movflags','+faststart','-t',str(TOT),sys.argv[1]],check=True)
