"""Monta el video. python3 arma.py CARPETA audio.wav salida.mp4   (CARPETA: tomas de graba.mjs, final/ y shr.ttf)"""
import sys,json,subprocess,math,os; from multiprocessing import Pool; from PIL import Image,ImageDraw,ImageFont,ImageFilter
D,AU,SAL=sys.argv[1:4]; FPS=30; TOT=30.5; W,H=1080,1920
# toma, empieza en el video, segundo de la toma, velocidad, cámara al empezar y al terminar (acercamiento, centro x, centro y)
A=(1,.5,.5)
P=[('gallina',0,4.6,1,(1.85,.36,.5),(1.75,.4,.49)),('gallina',1.25,6.65,1,(1.8,.3,.5),(1.45,.36,.48)),
('gallina',2.5,1.5,1,(1.0,.5,.5),(1.35,.62,.62)),('gallina',4,3.0,1,(1.7,.3,.42),(1.85,.28,.42)),
('alaska',5,1.5,1,(1.05,.5,.5),(1.3,.6,.6)),('alaska',6.5,3.0,1,(1.65,.31,.42),(1.75,.3,.42)),('alaska',7.65,4.7,1,(1.05,.5,.46),(1.3,.55,.44)),
('caballo',10,2.58,1,(1.3,.62,.6),(1.4,.64,.62)),('caballo',10.5,3.0,1,(1.65,.31,.42),(1.75,.3,.42)),('caballo',11.75,4.42,.68,(1.2,.5,.45),(1.8,.5,.42)),
('cactus',14,2.6,1,(1.3,.62,.68),(1.4,.64,.72)),('cactus',14.5,3.0,1,(1.65,.31,.42),(1.75,.3,.42)),('cactus',15.75,4.55,.55,(1.35,.45,.47),(1.95,.33,.47)),
('fr',18,3.0,1,(1.6,.32,.42),(1.7,.3,.42)),('fr',19.2,4.75,1,(1.35,.4,.45),(1.5,.38,.42)),
('ja',20.5,3.0,1,(1.6,.32,.42),(1.7,.3,.42)),('ja',21.7,4.65,1,(1.35,.45,.45),(1.5,.45,.45)),
('entrada',23,.55,1,A,(1.04,.5,.5)),('entrada',24,3.15,1,(1.02,.5,.48),(1.08,.5,.48)),('entrada',24.75,5.1,1,A,(1.08,.5,.5)),('final',26,0,1,A,A)]
Y='#FFD84D'; C='#FFF4DC'
# aparece, se va, líneas de palabras [(palabra, color)], tamaño
T=[(0,2.45,['Esta app me','convirtió en','*GALLINA*'],128),(2.55,3.95,['Y yo solo','dije esto:'],118),(5.05,6.45,['Lo que dices,','*se cumple*'],128),(8.1,9.95,['*Y nevó*'],150),(12,13.95,['Y apareció','*un caballo*'],132),(16.1,17.95,['Y me abrazó','*el doctor*'],132),
(18.05,20.45,['En francés'],110),(20.55,22.95,['En japonés'],110)]
FO={}; 
def fu(n): return FO.setdefault(n,ImageFont.truetype(D+'/shr.ttf',n))
def lam(txt,n,col):
    f=fu(n); b=f.getbbox(txt,stroke_width=14); im=Image.new('RGBA',(b[2]-b[0]+60,int(n*1.5)),(0,0,0,0)); s=Image.new('RGBA',im.size,(0,0,0,0)); ImageDraw.Draw(s).text((30-b[0],10+14),txt,font=f,fill='#000000b0',stroke_width=14,stroke_fill='#000000b0'); im.alpha_composite(s.filter(ImageFilter.GaussianBlur(7))); ImageDraw.Draw(im).text((30-b[0],10),txt,font=f,fill=col,stroke_width=11,stroke_fill='#1B0D08'); return im
J={}
def toma(n,q):
    if n=='final': return Image.open(f'{D}/final/{min(134,int(q*30+.01)):03d}.jpg')
    t=J.setdefault(n,json.load(open(f'{D}/{n}/t.json'))['F']); g=t[0]
    for x in t:
        if x[0]<=q: g=x
        else: break
    return Image.open(f'{D}/{n}/{g[1]}')
sua=lambda u:u*u*(3-2*u)
def cuadro(i):
    t=i/FPS; k=max(j for j,p in enumerate(P) if p[1]<=t+1e-6); n,a,s,v,c0,c1=P[k]; fin=P[k+1][1] if k+1<len(P) else TOT; u=(t-a)/(fin-a); im=toma(n,s+(t-a)*v).convert('RGB')
    if n!='final':
        e=1-(1-u)**2.2; z,x,y=(p+(q-p)*e for p,q in zip(c0,c1)); z*=1+.05*max(0,1-(t-a)/.16)        # cada corte entra con un empujón
        w,h=im.width/z,im.height/z; x0=min(max(0,x*im.width-w/2),im.width-w); y0=min(max(0,y*im.height-h/2),im.height-h); im=im.resize((W,H),Image.LANCZOS,box=(x0,y0,x0+w,y0+h))
    else: im=im.resize((W,H))
    if k and t-a<.07 and n!=P[k-1][0]: im=Image.blend(im,Image.new('RGB',im.size,C),.45*(1-(t-a)/.07))
    for a,b,L,tam in T:
        if not a<=t<b: continue
        y=130 if len(L)==1 and tam<120 else 215
        for r,l in enumerate(L):
            d=t-a-r*(.12 if a==0 else .22)+(.2 if a==0 else 0)
            if d<0: continue
            q=min(1,d/.2); e=1+2.4*(q-1)**3+1.4*(q-1)**2; col=Y if l[0]=='*' else C; m=tam*(1.12 if l[0]=='*' else 1); g=lam(l.strip('*'),int(m),col); e*=1+.025*math.sin(t*math.pi*4) if l[0]=='*' else 1; g=g.resize((max(1,int(g.width*e)),max(1,int(g.height*e))),Image.BICUBIC)
            if g.width>W-40: g=g.resize((W-40,int(g.height*(W-40)/g.width)))
            im.paste(g,((W-g.width)//2,int(y+m*.6-g.height/2)),g); y+=int(m*1.08)
    im.save(f'{D}/sal/{i:04d}.jpg',quality=95)
if __name__=='__main__':
    os.makedirs(D+'/sal',exist_ok=True); [os.remove(D+'/sal/'+f) for f in os.listdir(D+'/sal')]
    with Pool(4) as p: p.map(cuadro,range(int(TOT*FPS)),chunksize=20)
    subprocess.run(['ffmpeg','-v','error','-y','-framerate',str(FPS),'-i',D+'/sal/%04d.jpg','-i',AU,'-c:v','libx264','-preset','medium','-crf','19','-pix_fmt','yuv420p','-c:a','aac','-b:a','192k','-movflags','+faststart','-t',str(TOT),SAL],check=True)
