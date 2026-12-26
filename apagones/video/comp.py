import json,math,random,sys,os,subprocess
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
V='/tmp/claude-0/s/133035805680/scratchpad/vid/';W,H=1080,1920;FPS=24;N=624
d=json.load(open(V+'d.json'));_f={}
def F(n,s):
    s=int(s);return _f.setdefault((n,s),ImageFont.truetype(V+'fonts/'+{'a':'Anton-Regular.ttf','m':'ShareTechMono-Regular.ttf'}[n],s))
RED=(255,42,26);BONE=(255,240,226);TEAL=(90,220,225);GR=(150,165,170)
sm=lambda a,b,t:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
yy,xx=np.mgrid[0:H,0:W];VIG=(1-.55*np.clip(((xx/W-.5)**2*1.6+(yy/H-.46)**2*1.5)*1.7,0,1)).astype('f4')[...,None]
SCAN=(1-.06*(yy%4<2)).astype('f4')[...,None]
rn=random.Random(1);GN=[np.random.default_rng(i).normal(0,5,(H//2,W//2)).astype('f4').repeat(2,0).repeat(2,1)[...,None] for i in range(4)]
CUT=[8.5,11.6,14.6,20.0,22.5]
TOT=sum(c[2] for v in d['R'].values() for c in v)
def text(D,xy,s,f,c,an='mm',sh=0):
    if sh:
        D.text((xy[0]-sh,xy[1]),s,font=f,fill=(255,0,30),anchor=an);D.text((xy[0]+sh,xy[1]),s,font=f,fill=(0,200,215),anchor=an)
    D.text(xy,s,font=f,fill=c,anchor=an)
def frame(f):
    t=f/FPS;im=Image.open(V+f'fr/{f:04d}.png').convert('RGB').resize((W,H),Image.LANCZOS);J=json.load(open(V+f'fr/{f:04d}.json'));r=random.Random(f)
    sm_=im.resize((W//4,H//4),Image.BILINEAR).point(lambda v:max(0,v-70)*1.3)
    for rad,k in((3,.8),(14,.75)):
        im=ImageChops.add(im,sm_.filter(ImageFilter.GaussianBlur(rad)).resize((W,H),Image.BILINEAR).point(lambda v:v*k))
    D=ImageDraw.Draw(im);P=lambda q:(q[0]*W,(1-q[1])*H)
    hit=max([0]+[1-(t-c)/.35 for c in CUT if 0<=t-c<.35]);sh=int(3+16*hit)
    big=lambda y,s,z=150,c=BONE,k=1:text(D,(W/2,y),s,F('a',z*k),c,sh=sh)
    pop=lambda a:1+.5*(1-sm(a,a+.18,t))
    lab=lambda y,s,c=TEAL,z=44:text(D,(W/2,y),s,F('m',z),c)
    if t<3:
        if t>.15:big(330,'¿A QUÉ HORA',170,k=pop(.15))
        if t>.6:big(520,'SE VA LA LUZ?',170,RED,k=pop(.6))
        if t>1.5:lab(1330,'> iniciando sistema'+'.'*(int(t*6)%4),TEAL)
    elif t<8.5:
        k=sm(3.2,7.4,t);n=int(TOT*k) if k<1 else TOT
        lab(235,'> ESCANEANDO REPORTES');big(335,f'{n}',165,RED);lab(455,'reportes "sin luz" en 30 días',BONE)
        used=[]
        for b in sorted(J['bars'],key=lambda b:-b[1]):
            nme,q,i,x,y,z=b
            if q<50:continue
            u=t-(3.2+4.2*((x_of[nme]+5.4)/10.8))-.35
            if u<0 or t>8.1:continue
            px,py=P((x,y));ox={'Valencia':-190,'Barquisimeto':-190,'Maracay':0,'Caracas':170}.get(nme,0);oy={'Valencia':-25,'Caracas':-20,'Barquisimeto':25}.get(nme,-50)
            if nme=='Maracay':continue
            L=-1 if ox<0 else 1;py+=12;D.line([(px+8*L,py),(px+36*L,py)],fill=BONE,width=2);text(D,(px+46*L,py),f'{nme} {q}',F('m',40),BONE,'rm' if L<0 else 'lm')
        gx=P(J['st']['C'])[0]
        lab(1400,'x '+' '.join(f'{r.randrange(256):02X}' for _ in range(12)),(60,110,115),34)
        D.rectangle([190,1450,890,1458],fill=(30,45,50));D.rectangle([190,1450,190+700*k,1458],fill=RED)
    elif t<14.6:
        dd=min(24,1+int((t-8.5)/3*23)) if t<11.5 else 24
        if t<11.5:
            lab(235,'> REPASANDO DICIEMBRE');big(400,f'{dd} DIC',230)
        else:
            big(330,'24 DIC',230);
            if t>11.6:lab(480,'Nochebuena',BONE)
        z=d['Z'].get(str(dd),[])
        # tira de 24 h: cortes de ese dia en Zulia
        D.text((130,1385),'ZULIA · 24 HORAS',font=F('m',36),fill=TEAL)
        for h in range(24):
            on=any(a<h+1 and b>h for a,b in z);x=130+h*33.4;D.rectangle([x,1440,x+27,1500],fill=RED if on else (38,60,66))
        for h,l in((0,'12am'),(6,'6am'),(12,'12pm'),(18,'6pm')):D.text((130+h*33.4,1512),l,font=F('m',32),fill=GR)
        if t>=11.6:
            c=sum(t>11.6+i*.115 for i in range(14));text(D,(225,1120),f'{c}',F('a',190),RED,sh=sh);text(D,(225,1250),'estados con',F('m',42),BONE);text(D,(225,1300),'cortes o fallas',F('m',42),BONE)
    elif t<22.5:
        c=P(J['clk'][4])
        if t>16:
            q=(c[1]-P(J['clk'][0])[1])/2.55*1.84
            for x,y,l in((0,-q,'12am'),(q,0,'6am'),(0,q,'12pm'),(-q,52,'6pm')):text(D,(c[0]+x,c[1]+y),l,F('m',42),BONE)
        if t<20:
            lab(200,'> CALCULANDO LA HORA'+'.'*(int(t*6)%4));
            if t>15.8:
                h=(24*3*sm(15.6,19.8,t)+18*sm(19.8,20,t))%24;m=int(h*60)
                text(D,c,f'{(m//60)%12 or 12}:{m%60:02d}',F('a',104),BONE,sh=3);text(D,(c[0],c[1]+95),'pm' if m>=720 else 'am',F('m',44),TEAL)
        else:
            big(200,'MÁS RIESGO EN ZULIA',104,k=1);text(D,(c[0],c[1]-10),'5 A 7',F('a',150*pop(20)),RED,sh=sh);text(D,(c[0],c[1]+100),'PM',F('a',70),BONE)
            lab(305,'21 de 59 cortes empezaron ahí',BONE);lab(360,'un solo registro, 60 días',GR,38)
    else:
        if t<24.2:
            lab(215,'> PRUEBA CON DICIEMBRE');big(370,'ACERTÓ 14 DE 24',150,k=pop(22.55));lab(490,'días de diciembre en Zulia',BONE);lab(545,'marcando 3 franjas de 2 horas',GR,38)
        else:
            big(290,'¿Y A TI A QUÉ HORA',118,k=pop(24.2));big(430,'SE TE VA?',160,RED);
            if t>24.7:lab(1330,'Comenta tu estado y la hora',BONE,50)
        lab(1430,'experimento hecho con IA, no es exacto',GR,38)
    a=np.asarray(im).astype('f4')
    if hit>.05:
        for _ in range(int(9*hit)+1):
            y=r.randrange(H-90);hh=r.randrange(8,80);a[y:y+hh]=np.roll(a[y:y+hh],r.randrange(-90,90)*1,1)
        s=int(10*hit);a[...,0]=np.roll(a[...,0],s,1);a[...,2]=np.roll(a[...,2],-s,1)
    a=a*VIG*SCAN+GN[f%4]
    if t<.12:a*=t/.12
    if t>25.6:a*=max(0,1-(t-25.6)/.36)
    return np.clip(a,0,255).astype('u1')
x_of={n:(x-500)/100 for v in d['R'].values() for n,_,_,x,_ in v}
if __name__=='__main__':
    if sys.argv[1]=='still':
        for f in sys.argv[2:]:Image.fromarray(frame(int(f))).save(V+f'o_{f}.png')
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-threads','1','-crf','22','-preset','fast','-pix_fmt','yuv420p',V+f'part{a:04d}.mp4'],stdin=subprocess.PIPE)
        for f in range(a,b):p.stdin.write(frame(f).tobytes())
        p.stdin.close();sys.exit(p.wait())
