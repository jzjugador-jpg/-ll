"""Música y efectos de la tercera tanda, a 120 pulsos por minuto. python3 musica6.py CARPETA_VOCES 1|2|3 salida.wav   (usa los instrumentos de v4)"""
import sys,os
V4=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../v4/fuente/'); exec(open(V4+'instrumentos.py').read()); _s=open(V4+'musica.py').read()
VOZ,V,SAL=sys.argv[1],int(sys.argv[2]),sys.argv[3]; TOT={1:24,2:27,3:19.5}[V]; N=int(TOT*SR); B,MU,VX,FX=(np.zeros((N,2)) for _ in range(4)); K=np.zeros(N)
exec(_s[_s.index('AM,FA'):_s.index('if V==1:')])
VO=np.zeros(N)
def voz(k,t0,g=1.05,f=None):
    a=lee(k); a=np.tanh(1.5*filt(a,90))/np.tanh(1.5); a=f(a) if f else a; i=int(t0*SR); m=min(len(a),N-i); VO[i:i+m]+=a[:m]*g
def boing(t0,f=180,g=.5): t=t_(.55); pon(FX,np.sin(2*np.pi*np.cumsum(f*(1+.55*np.sin(2*np.pi*11*t)*np.exp(-4*t))+140*t)/SR)*np.exp(-5*t),t0,g)
def golpazo(t0,g=1): pon(FX,tan(70,.35),t0,1.2*g); pon(FX,filt(ru(.12),500,5000)*np.exp(-35*t_(.12)),t0,.9*g); boing(t0+.04,210,.4*g)
def aleteo(t0,d,g=.35): [pon(FX,filt(ru(.05),300,2600)*np.sin(np.pi*t_(.05)/.05),t0+i*.07,g*(1-i*.07/d),.4*(-1)**i) for i in range(int(d/.07))]
def zumba(t0,d,g=.16): t=t_(d); f=210+45*np.sin(2*np.pi*1.4*t)+20*np.sin(2*np.pi*3.7*t); x=filt(saw(1,np.cumsum(f)/SR),180,3800)*(1+.4*np.sin(2*np.pi*27*t))*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.1); p=np.sin(2*np.pi*.7*t); i=int(t0*SR); m=min(len(x),N-i); FX[i:i+m,0]+=(x*g*(1-p*.7))[:m]; FX[i:i+m,1]+=(x*g*(1+p*.7))[:m]
def chango(t0,g=.3): [pon(FX,filt(saw(1,np.cumsum(f*(1+.5*np.sin(np.pi*t_(.13)/.13)))/SR),300,2400)*np.sin(np.pi*t_(.13)/.13),t0+i*.17,g) for i,f in enumerate((300,330,300,420,520))]
def corneta(t0,d=.7,g=.22): t=t_(d); pon(FX,filt(np.sign(np.sin(2*np.pi*np.cumsum(420+90*np.minimum(1,t/.12)+16*np.sin(2*np.pi*24*t))/SR)),400,3000)*np.minimum(1,t/.02)*np.minimum(1,(d-t)/.12),t0,g)
def gente(t0,d,g=.35): t=t_(d); x=sum(filt(ru(d),f,f*1.8)*(1+.5*np.sin(2*np.pi*(1.3+k*.7)*t+k)) for k,f in enumerate((350,700,1200,2100))); pon(FX,x*np.minimum(1,t/.12)*np.exp(-.35*t)*np.minimum(1,(d-t)/.3),t0,g)
def sirena(t0,d,g=.13): t=t_(d); f=640+260*np.sin(2*np.pi*1.0*t-1.57); pon(FX,filt(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR)),300,2600)*np.minimum(1,(d-t)/.05),t0,g)
def bat(t0,n,ac,q=1,dura=1):
    for s in range(n):
        t=t0+s*P
        if s%4==0: pon(MU,bombo(),t,.9*q); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
        if s%16 in (3,6,11,14): pon(MU,caja(),t,.5*q)
        if s%8==4: pon(MU,palma(),t,.5*q)
        pon(MU,plato(.08 if s%4==2 else .03),t,.3 if s%4==2 else .14,.2)
        if s%8 in (0,3,6): pon(B,bajo(ac[0],.23),t,.85*q)
if V==1:
    merengue(0,DO,2,12); boing(1.5,240,.18); silba(1.52,.3,1500,500,.2); golpazo(1.83); aleteo(1.85,.7)
    merengue(3,FA,1,12); plop(4.75,240,1.1); boing(4.78,300,.4); zumba(4.8,1.65); [pon(MU,puntea(m,.12,2400),4.75+q*.125,.3,.2) for q,m in enumerate((72,74,76,77,76,74,72,74,76,77,79,77,76,74))]; [pon(B,bajo(36,.14),4.75+q*.25,.6) for q in range(7)]
    merengue(6.5,SO,1,11); zumba(6.5,1.35,.05); pon(FX,campana(91),6.6,.5); pon(FX,campana(96),6.7,.5)
    for q in range(4): pon(FX,tan(55,.25),7.95+q*.5,.7); pon(FX,tan(50,.2),8.09+q*.5,.45)                # la mirada
    t=t_(2.1); pon(B,filt(saw(hz(33),t,3,.004),30,500)*np.minimum(1,t/.5)*np.minimum(1,(2.1-t)/.05),7.95,.35); sube(9.2,.95,.25)
    plop(10.17,200,1.1); boing(10.2,160,.5); chango(10.3); grillo(11.0); grillo(11.45)
    merengue(12,DO,2,10); silba(13.0,.24,1300,420,.25); golpazo(13.25,1.15); [pon(FX,campana(m,.5),13.35+i*.09,.3,(-.5,.5)[i%2]) for i,m in enumerate((96,91,94,89,92))]
    merengue(14.5,FA,1,28); [(plop(14.95+i*.65,420+60*i,.6),pon(FX,campana(84+i*2),14.97+i*.65,.3)) for i in range(4)]
    for j,a in enumerate((DO,FA)): merengue(18+2*j,a,2,16 if j==0 else 8)
    clic(18.02,.5); clic(19.5,.5); bum(18,.4)
    merengue(21,SO,2,12); silba(22.4,.25,1500,500,.2); golpazo(22.67); aleteo(22.7,.6); merengue(22.5,DO,2,8); pon(MU,metal((72,76,79),.5),23.5,.7); bum(23.5,.6)
    for k,t0,g in (('a1',.08,1.15),('a2',3.05,1.1),('a7',6.55,1),('a3',7.95,1.15),('a5',11.2,1.05),('a4',12.05,1.15),('a6',21.15,1.1)): voz(k,t0,g)
if V==2:
    [pon(MU,puntea(m,.3,1500),q*.25,.3,.2) for q,m in enumerate((72,76,79,83,79,76))]; [pon(B,bajo(m,.24),q*.5,.5) for q,m in enumerate((36,43,41))]
    t=t_(1.2); pon(FX,np.sin(2*np.pi*(2600*t+500*t*t))*(t/1.2)**2,1.52,.13); [pon(FX,tan(56,.25),1.6+q*.42,.8) for q in range(3)]; clic(1.95,.5); sube(1.8,.93,.3)
    def panico(t0,n,ac,q=1):
        bat(t0,n,ac,q); [pon(MU,puntea((81,82,81,82,84,82,81,80)[s%8],.09,3600),t0+s*P,.24*q,.25*(-1)**s) for s in range(n)]
    bum(2.75,.8); sirena(2.75,1.75); panico(2.75,14,AM); sirena(4.5,3.3,.05); panico(4.5,12,FA,.75); panico(6,14,MI,.75)
    t=t_(.4); pon(FX,filt(saw(1,np.cumsum(500+300*np.sin(2*np.pi*3*t))/SR),700,3000)*np.sin(np.pi*t/.4)*.5,7.85,.22); zumba(8.0,2.2,.045); [pon(MU,puntea(m,.2,1500),7.95+q*.25,.24) for q,m in enumerate((69,0,68,0,67,0,66,0,65,0)) if m]; [pon(FX,campana(m,.8),9.75+i*.1,.25) for i,m in enumerate((76,72))]
    redoble(10.5,.9,.5); sirena(10.5,.9,.12); sube(10.5,.9,.4); bum(11.42,1.2); golpazo(11.42,.8); t=t_(.5); pon(FX,filt(saw(1,np.cumsum(260+500*t)/SR),200,2600)*np.exp(-5*t),11.45,.3)
    [pon(MU,metal((67,71,74),.18),12+q*.5,.35) for q in range(2)]; [grillo(13.4+q*.4,.15) for q in range(3)]
    silba(14.86,.2,1700,600,.25); golpazo(15.08,1.1); corneta(15.25); corneta(15.6,.5,.16); [pon(FX,campana(m),15.1+i*.07,.4,(-.5,.5)[i%2]) for i,m in enumerate((84,88,91,96))]
    merengue(15.5,DO,2,20)
    for j,a in enumerate((AM,FA,MI)): bat(18+j,8,a); [pon(MU,puntea((81,84,88,84)[s%4],.16,4200),18+j+s*P,.32,.2) for s in range(8)]; pon(MU,metal([m+12 for m in a[1]],.3),18+j,.45)
    clic(18.02,.5); clic(19.5,.5)
    [pon(MU,puntea(m,.3,1500),21+q*.25,.3,.2) for q,m in enumerate((72,76,79,83,79,76))]; [pon(FX,tan(56,.22),22.0+q*.25,.6) for q in range(2)]; redoble(22.5,1.5,.36); sube(22.5,1.48,.4)
    bum(24,1.2); gente(24,3,.42); merengue(24,DO,2,16); merengue(26,FA,2,6); corneta(24.1,.9,.16); corneta(25.2,.9,.13); [pon(FX,campana(m),24.05+i*.07,.4,(-.5,.5)[i%2]) for i,m in enumerate((84,88,91,96,100))]; pon(MU,metal((72,77,81),.4),26.6,.6)
    for k,t0,g in (('b1',.12,1.1),('b2',2.9,1.1),('bi',4.6,1.1),('b3',6.0,1.1),('b4',7.98,1.1),('b5',9.13,1.1),('b6',10.55,1.15),('b7',12.1,1.1),('b8',16.23,1.1),('b1',21.1,1.1),('b9',22.6,1.1),('b0',24.05,.75),('bg',24.08,.75),('bh',24.02,.65)): voz(k,t0,g)
if V==3:
    def cresta(d=0):
        """Sube al final y tiembla, como un gallo de verdad."""
        def f(a): u=np.linspace(0,1,len(a)); r=np.interp(u,[0,.45,.68,.88,1],[1.0,1.03,1.2,1.15,.94])*2**(d/12)*(1+.03*np.sin(2*np.pi*8*u*len(a)/SR)*(u>.55)); x=np.cumsum(r); y=np.interp(np.arange(0,x[-1]-1),x,np.arange(len(a))) if 0 else x; y=y[y<len(a)-1]; return np.tanh(1.6*np.interp(y,np.arange(len(a)),a))/np.tanh(1.6)
        return f
    CAN=(('c1',.4),('c2',2.35),('c3',4.35),('c4',6.45))
    # cada país, su orquesta
    merengue(0,DO,2,16)
    for s in range(16):
        t=2+s*P
        if s%6==0: pon(B,bajo((36,43,41)[s//6%3],.3),t,.75)
        if s%6 in (2,4): pon(MU,acorde((72,76,79),.16),t,.6)
        t=4+s*P
        if s%4==0: pon(MU,bombo(),t,.5); pon(B,bajo((33,40)[s//4%2],.25),t,.6)
        if s%2==0: pon(MU,campana((81,84,88,84,86,84,81,76)[s//2],.7),t,.7,.2*(-1)**s)
    for s in range(20):
        t=6+s*P
        if s%4==0: pon(B,bajo((36,31)[s//4%2]+(0 if s%8==0 else 12)*0,.22),t,.8); pon(MU,bombo(),t,.6)
        if s%4==2: pon(MU,caja(1.2),t,.35)
        pon(MU,puntea((72,76,79,84,79,76,81,79)[s%8],.12,5600),t,.42,.2)
    [bum(t0,.35) for t0 in (2,4,6)]; [silba(t0-.13,.12,500,1400,.15) for t0 in (2,4,6)]
    pon(MU,metal((60,63,66),.3),8.5,.35); [grillo(8.75+q*.42,.15) for q in range(3)]; sube(9.6,.4,.35)
    def remix(t0,ini=0):
        for s in range(32):
            t=t0+s*P; a=(AM,FA,DO,SO)[s//8]
            if s%4==0: pon(MU,bombo(),t,1.0); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
            if s%16 in (3,6,11,14): pon(MU,caja(),t,.6)
            if s%8==4: pon(MU,palma(),t,.55)
            pon(MU,plato(.08 if s%4==2 else .03),t,.32 if s%4==2 else .15,.2)
            if s%8 in (0,3,6): pon(B,bajo(a[0],.23),t,1.0); pon(MU,metal([m+12 for m in a[1]],.16),t,.5)
            if s%2==0: pon(MU,puntea((81,84,88,84,81,84,89,88)[s//2%8],.16,4600),t,.3,.2)
    bum(10,1.0); remix(10); bat(14,24,AM); [pon(MU,metal([m+12 for m in a[1]],.22),14+j,.55) for j,a in enumerate((AM,FA,SO))]; [pon(MU,puntea((81,84,88,84,86,84,81,76)[s%8],.16,4600),14+s*P,.32,.2) for s in range(24)]; [clic(14.02+j,.5) for j in range(3)]
    bum(17,.7); merengue(17,FA,2,16); merengue(19,SO,1,4)
    for k,t0 in CAN: voz(k,t0,1.3,cresta(0))
    for n,(k,d) in enumerate((('c1',0),('c2',2),('c3',3),('c4',-2))): voz(k,10+n*1.0-(.0 if n<3 else .05),1.05,cresta(d))
    def pica(k,t0,n,d,paso=.125,g=.9):                    # el pedacito que se repite
        a=cresta(d)(np.tanh(1.5*filt(lee(k),90))); a=a[:int(paso*SR)]*np.minimum(1,(paso-t_(paso))/.012)[:int(paso*SR)]
        for i in range(n): j=int((t0+i*paso)*SR); VO[j:j+len(a)]+=a*g
    pica('c1',13.5,4,3); pica('c3',14.0,2,5,.25,.6)
    voz('c5',9.15,1.15); [voz(k,17.05+i*.13,.62,cresta((0,2,3,-2)[i])) for i,k in enumerate(('c1','c2','c3','c4'))]; [voz(k,18.3+i*.1,.5,cresta((3,5,0,1)[i])) for i,k in enumerate(('c3','c4','c1','c2'))]
_c=_s[_s.index('def env('):_s.index("mix=(B*side")]
exec(_c); lad=np.convolve(lad,np.ones(400)/400,'same')
mix=(B*side[:,None]*.8+MU*.8)*lad[:,None]+FX*(.5+.5*lad)[:,None]*.75+VO[:,None]*1.05; mix=np.tanh(mix*.9)/np.tanh(1.1); mix/=np.abs(mix).max()/.97; sf.write(SAL,mix,SR)
print(V,' '.join('%d:%.0f'%(a,20*np.log10(1e-5+np.sqrt(np.mean(mix[a*SR:(a+1)*SR]**2)))) for a in range(int(TOT))))
