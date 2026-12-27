import json,math,random,sys,os,subprocess
import numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
V='/tmp/claude-0/s/133035805680/scratchpad/v2/';W,H=1080,1920;FPS=24;N=696
d=json.load(open(V+'z.json'));_f={}
def F(n,s):
    s=int(s);return _f.setdefault((n,s),ImageFont.truetype(V+'../vid/fonts/'+{'a':'Anton-Regular.ttf','m':'ShareTechMono-Regular.ttf'}[n],s))
RED=(255,42,26);BONE=(255,240,226);TEAL=(90,220,225);GR=(150,165,170)
sm=lambda a,b,t:(lambda u:u*u*(3-2*u))(min(1,max(0,(t-a)/(b-a))))
yy,xx=np.mgrid[0:H,0:W];VIG=(1-.55*np.clip(((xx/W-.5)**2*1.6+(yy/H-.46)**2*1.5)*1.7,0,1)).astype('f4')[...,None]
SCAN=(1-.06*(yy%4<2)).astype('f4')[...,None]
rn=random.Random(1);GN=[np.random.default_rng(i).normal(0,5,(H//2,W//2)).astype('f4').repeat(2,0).repeat(2,1)[...,None] for i in range(4)]
CUT=[3,9,14,19,21,25,27]
import datetime as DT
EV=[(DT.datetime.fromisoformat(x),h) for x,h in d['E']];CUM=np.cumsum([h for _,h in EV]);MES='ENE FEB MAR ABR MAY JUN JUL AGO SEP OCT NOV DIC'.split()
mh=[0]*36
for e_,h_ in EV:mh[(e_.year-2024)*12+e_.month-1]+=h_
# reportes 'sin luz' en 30 dias por municipio (sefuelaluz.app); Ciudad Ojeda y Lagunillas son del municipio Lagunillas
rp=d['R'];TOP=[('San Francisco',rp['San Francisco']),('Rosario de Perijá',rp['Villa Rosario']),('Lagunillas',rp['Ciudad Ojeda']+rp['Lagunillas']),('Miranda',rp['Puertos de Altagracia']),('Machiques',rp['Machiques']),('Maracaibo',rp['Maracaibo']),('La Guajira',rp['Municipio La Guajira'])]
assert TOP==sorted(TOP,key=lambda q:-q[1])
FULL={'Lossada':'J. E. Lossada','Semprún':'J. M. Semprún','La Cañada':'La Cañada','Machiques':'Machiques','Almirante Padilla':'Alm. Padilla','Rosario de Perijá':'Rosario de Perijá'}
CLEAR=['La Guajira','Mara','Miranda','Maracaibo','Rosario de Perijá','Machiques','Baralt','Catatumbo','Semprún','Colón','Sucre']
LAKE=['Santa Rita','Cabimas','Simón Bolívar','Lagunillas','Valmore Rodríguez','Baralt']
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
    def dec(s_,a,dur=.45):
        k=min(1,max(0,(t-a)/dur));n=int(len(s_)*k);return s_[:n]+''.join(c if c==' ' else r.choice('#%&/0123456789ABCDEF') for c in s_[n:])
    def box(x0,y0,x1,y1,al=.72):
        nonlocal im,D
        c=im.crop((x0,y0,x1,y1));im.paste(Image.blend(c,Image.new('RGB',c.size,(3,8,10)),al),(x0,y0));D=ImageDraw.Draw(im)
    def tag(x,y,s_,z,c,an='mm'):D.text((x,y),s_,font=F('m',z),fill=c,anchor=an,stroke_width=5,stroke_fill=(4,8,10))
    def names(off,only=None,z=36):
        pos={}
        for n_,q in J['st'].items():pos[n_]=list(P(q))
        lk=sorted(LAKE,key=lambda n_:pos[n_][1]);y0=None
        for n_ in lk:
            y=pos[n_][1]
            if y0 is not None:y=max(y,y0+34)
            y0=y;pos[n_].append(y)
        done=[]
        for n_,p_ in pos.items():
            if only and n_ not in only:continue
            on=off(n_);c=(255,255,255) if on else (150,205,210)
            if n_ in LAKE:
                x=p_[0]-34;y=p_[2];D.line([(x+6,y),(p_[0],p_[1])],fill=c,width=2);tag(x,y,n_,z,c,'rm')
            else:
                x,y=p_[0],p_[1];w_=F('m',z).getlength(FULL.get(n_,n_))/2+8;x=min(W-w_,max(w_,x))
                for a_ in done:
                    if abs(a_[0]-x)<a_[2]+w_ and abs(a_[1]-y)<z+3:y=a_[1]+((z+3) if y>=a_[1] else -z-3)
                done.append((x,y,w_));tag(x,y,FULL.get(n_,n_),z,c)
    dots='.'*(int(t*6)%4)
    if t<3:
        big(290,'¿Y SI SUPIERAS',150,k=pop(0));
        if t>.5:big(465,'CUÁNDO SE VA',150,k=pop(.5))
        if t>1:big(655,'LA LUZ?',190,RED,k=pop(1))
    elif t<9:
        i=min(604,J['ei']);e,h=EV[i]
        lab(215,dec('> LEYENDO CADA CORTE DEL ZULIA',3));big(360,f'{MES[e.month-1]} {e.year}',190)
        n=i+1;text(D,(300,515),f'{n}',F('a',92),RED,sh=sh);text(D,(770,515),f'{int(round(CUM[i])):,}'.replace(',','.'),F('a',92),RED,sh=sh)
        text(D,(300,590),'cortes',F('m',42),BONE);text(D,(770,590),'horas sin luz',F('m',42),BONE)
        ks=list(J['st']);mo=(EV[i][0].year-2024)*12+EV[i][0].month-1
        names(lambda n_:t<3.3 or t>=8.6 or random.Random(int(t*8)*100+ks.index(n_)).random()<.08+.55*mh[mo]/136.6,CLEAR)
        box(60,1375,1020,1625)
        for q in range(2):
            if i-q>=0:
                e,h=EV[i-q];f2=e+DT.timedelta(hours=h);s_=f'{e:%d/%m/%y}  {e:%H:%M} > {f2:%H:%M}  {h:4.1f} h'.replace('.',',')
                if q==0 and t<8.5:s_=s_[:10]+''.join(r.choice('0123456789ABCDEF:>') if r.random()<.5 else c for c in s_[10:])
                D.text((130,1430-q*46),s_,font=F('m',40),fill=RED if q==0 else (110,160,165))
        mi=min(20,max(0,int((t-3.1)/5.7*21)));nm=ks[mi]
        x,y=P(J['st'][nm]);D.ellipse([x-46,y-46,x+46,y+46],outline=BONE,width=4)
        big(1530,nm.upper(),88);lab(1605,'orden de apagado ilustrativo',GR,32)
    elif t<14:
        if t<12:lab(215,dec('> DESCIFRANDO EL PATRÓN',9)+dots);big(360,dec('HORA X MES',9.2,1.6),150)
        else:
            lab(215,'> PATRÓN ENCONTRADO',RED);big(340,'YA NO ES AL MEDIODÍA',104,k=pop(12))
            if t>12.5:big(475,'AHORA ES A LAS 6 PM',120,RED,k=pop(12.5))
        if t>12:
            for q,l in zip(J['ax'],('12am','6am','12pm','6pm')):
                x,y=P(q);text(D,(max(70,x),y+14),l,F('m',36),BONE)
            box(120,1475,960,1530);lab(1500,'cada torre: cortes por hora y mes, 2024 a 2026',GR,36)
    elif t<19:
        if t<17.5:lab(215,dec('> TRIANGULANDO 3 PISTAS',14)+dots)
        else:big(300,'COINCIDENCIA',150,RED,k=pop(17.5));lab(425,'las 3 pistas dan un mismo patrón',BONE)
        if t<17.2:
            for q,(l,v,a) in enumerate((('DÓNDE MÁS REPORTAN','San Francisco',14.7),('CUÁNTO DURA','casi 5 horas',15.2),('A QUÉ HORA','6 PM',15.7))):
                y=295+q*82
                if t>a:D.text((130,y),l,font=F('m',44),fill=TEAL);D.text((950,y-12),dec(v,a,.5),font=F('a',60),fill=BONE,anchor='ra')
                x,yy_=P(J['nd'][q])
                if t>a and t<16.6:text(D,(min(960,max(120,x)),yy_-48),('LUGAR','DURACIÓN','HORA')[q],F('m',36),BONE)
        
        if 14.5<t<17.2:names(lambda n_:True,[n_ for n_,_ in TOP],32)
        box(90,1475,990,1530);lab(1500,'hora: 60 días del Zulia · lugar: 30 días',GR,36)
    elif t<25:
        for q,l in zip(J['clk'],('12am','6am','12pm','6pm')):
            x,y=P(q);text(D,(x,y),l,F('m',36),BONE)
        if t<21:
            lab(215,'> CALCULANDO PRÓXIMO CORTE'+dots);h=(24*4*sm(18.6,20.7,t)+18*sm(20.7,21,t))%24;m=int(h*60)
            big(400,f'{(m//60)%12 or 12}:{m%60:02d} '+('PM' if m>=720 else 'AM'),210)
        else:
            big(205,'PRÓXIMO CORTE ESTIMADO',92);big(410,'5 A 7 PM',270,RED,k=pop(21))
            if t>21.5:lab(583,'duraría casi 5 horas',BONE,44)
            if t>21.8:lab(1372,'MUNICIPIOS CON MÁS REPORTES SIN LUZ',TEAL,42)
            for q,(n_,v) in enumerate(TOP[:3]):
                if t>22+q*.35:
                    y=1437+q*66;k=pop(22+q*.35);D.text((170,y),f'{q+1}. {n_.upper()}',font=F('a',58*k),fill=BONE,anchor='lm');D.text((910,y),str(v),font=F('a',58*k),fill=RED,anchor='rm')
            if t>22.5:lab(1625,'hora de todo el Zulia, no por municipio. Puede fallar.',GR,32)
    else:
        ks=list(J['st']);
        if t<27:names(lambda n_:True,[n_ for j_,n_ in enumerate(ks) if t>25.15+j_*.075 and n_ in CLEAR])
        if t<27:big(1480,ks[min(20,max(0,int((t-25.15)/.082)))].upper(),100)
        if t<27:big(300,'ZULIA YA TIENE',150,k=pop(25));big(480,'SU HORA',190,RED)
        else:
            big(370,'¿Y TU MUNICIPIO?',145,RED,k=pop(27))
            if t>27.4:big(1420,'COMENTA TU MUNICIPIO',84);big(1520,'ANTES DEL APAGÓN',84)
        lab(1610,'experimento con IA, no es exacto',GR,34)
    a=np.asarray(im).astype('f4')
    if hit>.05:
        for _ in range(int(9*hit)+1):
            y=r.randrange(H-90);hh=r.randrange(8,80);a[y:y+hh]=np.roll(a[y:y+hh],r.randrange(-90,90)*1,1)
        s=int(10*hit);a[...,0]=np.roll(a[...,0],s,1);a[...,2]=np.roll(a[...,2],-s,1)
    a=a*VIG*SCAN+GN[f%4]
    if t<.12:a*=t/.12
    if t>28.7:a*=max(0,1-(t-28.7)/.26)
    return np.clip(a,0,255).astype('u1')
if __name__=='__main__':
    if sys.argv[1]=='still':
        for f in sys.argv[2:]:Image.fromarray(frame(int(f))).save(V+f'o_{f}.png')
    else:
        a,b=int(sys.argv[2]),int(sys.argv[3]);p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-c:v','libx264','-threads','1','-crf','22','-preset','fast','-pix_fmt','yuv420p',V+f'part{a:04d}.mp4'],stdin=subprocess.PIPE)
        for f in range(a,b):p.stdin.write(frame(f).tobytes())
        p.stdin.close();sys.exit(p.wait())
