"""Música y efectos de los tres videos, a 120 pulsos por minuto. python3 musica.py CARPETA_VOCES 1|2|3 salida.wav"""
import sys,os
exec(open(os.path.dirname(os.path.abspath(__file__))+'/instrumentos.py').read())
VOZ,V,SAL=sys.argv[1],int(sys.argv[2]),sys.argv[3]; TOT={1:20,2:26,3:25}[V]; N=TOT*SR; B,MU,VX,FX=(np.zeros((N,2)) for _ in range(4)); K=np.zeros(N)
AM,FA,SO,MI,DO,RE=(33,(57,60,64)),(29,(57,60,65)),(31,(55,59,62)),(28,(56,59,64)),(36,(55,60,64)),(38,(57,62,65))
ru=lambda d:rng.normal(size=int(d*SR))
def tan(f=150,d=.2,g=1): t=t_(d); return (np.sin(2*np.pi*(f*t+1.2*(1-np.exp(-30*t))))*np.exp(-17*t)+.25*filt(ru(d),1200,5000)*np.exp(-60*t))*g
def guira(d=.07,g=.3): t=t_(d); return filt(ru(d),4200,11000)*np.sin(np.pi*np.minimum(1,t/d))**.6*g
def acorde(ms,d,br=2600,g=.4):
    """Acordeón: lengüetas dobles, un poco desafinadas."""
    t=t_(d); x=sum(saw(hz(m)*q,t) for m in ms for q in (1,1.006,2.003))/len(ms)/2; return filt(x,220,br,2)*np.minimum(1,t/.03)*np.minimum(1,(d-t)/.06)*(1+.16*np.sin(2*np.pi*5.6*t))*g
def grillo(t0,g=.13): [pon(FX,np.sin(2*np.pi*4300*t_(.028))*np.sin(np.pi*t_(.028)/.028),t0+i*.045,g,.5) for i in range(3)]
def infla(t0,f,d=.17,g=.3): t=t_(d); pon(FX,filt(np.sign(np.sin(2*np.pi*np.cumsum(f*(1+.9*t/d)+30*np.sin(2*np.pi*38*t))/SR)),200,2600)*np.sin(np.pi*t/d)**.5,t0-.06,g); pon(FX,tan(95,.25),t0,.8)
def crunch(t0,g=.9):
    for i in range(9): d=.035; pon(FX,filt(ru(d),700,6000)*np.exp(-70*t_(d)),t0+i*.021+rng.uniform(0,.008),g*rng.uniform(.4,1),rng.uniform(-.4,.4))
    pon(FX,tan(80,.22),t0,g)
def miau(t0,g=.4): d=.5; t=t_(d); f=520+330*np.sin(np.pi*np.minimum(1,t/d*1.15))-140*t/d; x=saw(1,np.cumsum(f)/SR); q=np.sin(np.pi*t/d); pon(FX,(filt(x,700,1400)*(1-q)+filt(x,900,3000)*q)*np.minimum(1,t/.05)*np.minimum(1,(d-t)/.15),t0,g)
def merengue(t0,ac,nivel=2,dur=16):
    r0,a=ac
    for s in range(dur):
        t=t0+s*P; pon(MU,guira(.07 if s%4==0 else .04,.42 if s%4==0 else .2),t,.8,.3)
        if s%4==0 and nivel: pon(MU,bombo(),t,.72); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
        if nivel>1 and s%16 in (3,6,7,10,14,15): pon(MU,tan((190,240)[s%2],.16),t,.6,-.25)
        if s%4==0: pon(B,bajo(r0+(0,7,12,7)[s//4%4]+12*(r0<30),.24),t,.8)
        if nivel>1 and s%2==0: n=(a[0],a[2],a[1]+12,a[2],a[0]+12,a[2],a[1]+12,a[1])[s//2%8]; pon(MU,puntea(n+12,.2,3400),t+(P if s%8==6 else 0),.42,.15)
        if nivel>1 and s in (0,3,6): pon(MU,metal([m+12 for m in a],.2 if s<6 else .5),t,.42)
def lineas(L):
    global VO; VO=np.zeros(N)
    for k,t0,g in L: a=lee(k); a=np.tanh(1.5*filt(a,90))/np.tanh(1.5); i=int(t0*SR); VO[i:i+len(a)]+=(a*g)[:N-i]
if V==1:
    merengue(0,DO,1); [pon(MU,puntea(m,.2,1900),q*.25,.3) for q,m in enumerate((72,76,79,76,74,72,71,67))]
    t=t_(.45); pon(FX,filt(saw(1,np.cumsum(330*np.exp(-5*t))/SR),80,1800)*np.exp(-4*t),2.0,.5)                      # se para la música
    for t0 in (2.35,2.62,2.95): grillo(t0)
    clic(2.68,.3); clic(2.94,.3)
    for i,f in enumerate((170,215,270,345)): infla(3.5+i*.5,f); pon(MU,metal((60+i*2,64+i*2,67+i*2),.25),3.5+i*.5,.55)
    plop(3.4,260,.4); bum(5.0,.5)
    for q in range(8): pon(B,bajo((36,36,43,43,41,41,43,43)[q],.16),6+q*.5,.5); pon(MU,puntea((60,64,67,64)[q%4],.12,1500),6.25+q*.5,.26)
    for q in range(8): pon(FX,tan(62,.2),10+q*.25,.55+.05*q)
    redoble(10.75,1.25,.5); sube(10,1.98,.42); [infla(10.1+q*.42,240+50*q,.14,.18) for q in range(4)]
    bum(12); merengue(12,DO); plop(12.02,300,1); silba(12.05,.55,400,1500,.2); [pon(FX,campana(m),12+i*.07,.4,(-.5,.5)[i%2]) for i,m in enumerate((84,88,91,96))]; plop(12.75,500,.7)
    for q,m in enumerate((72,79,76,79,72,79,76,74)): pon(MU,campana(m+12,.7),14+q*.25,.32)
    redoble(15.5,.5,.35)
    for j,a in enumerate((DO,FA)): merengue(16+2*j,a if j==0 else SO)
    bum(16,.8); lineas((('a1',.25,1.1),('a2',6.2,1.05),('a3',8.15,1.05),('a4',12.5,1.1),('a5',14.3,1.1),('a6',15.4,1.0)))
if V==2:
    BASE=((AM,FA),(DO,SO),(RE,AM),(AM,MI))
    for r in range(4):
        T0=6*r; a,b=BASE[r]
        def ritmo(t0,ac,n=16,g=1):
            for s in range(n):
                t=t0+s*P
                if s%4==0: pon(MU,bombo(),t,.85*g); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
                if s%16 in (3,6,11,14): pon(MU,caja(),t,.5*g)
                pon(MU,plato(.09 if s%4==2 else .03),t,.3 if s%4==2 else .13,.2)
                if s%8 in (0,3,6): pon(B,bajo(ac[0],.24),t,.85*g)
            if r==0: [pon(MU,acorde([m+12 for m in ac[1]],.2),t0+q*P,.55) for q in (0,3,6,8,11,14) if q<n]
            elif r==1: [pon(MU,puntea(m+12,.16,5200),t0+q*P,.5,.2*(-1)**q) for q,m in enumerate((ac[1]+(ac[1][1]+12,))*4) if q<n]
            else: [pon(MU,campana(m,.5)+0*1,t0+q*P,.62,.2) for q,m in zip((0,2,3,6,8,10,11,14),(69,72,76,81,79,76,72,74)) if q<n]
        ritmo(T0,a); bum(T0,.5) if r else 0
        ev={0:.75,1:1.66,2:.75,3:.5}[r]
        if r==0: plop(ev,350,1); miau(.95,.36)
        if r==1: [pon(FX,filt(ru(.03),900,5000)*np.exp(-120*t_(.03)),T0+ev+.3+i*.062+rng.uniform(0,.03),.5,rng.uniform(-.6,.6)) for i in range(50)]; plop(T0+ev,280,1)
        if r==2: [plop(T0+ev+i*.133,330+60*i,.55) for i in range(8)]
        if r==3: silba(T0+ev,.7,260,1150,.26)
        # el reloj: más agudo y más apurado hacia el final
        fin=4.75
        q=2.0
        while q<fin-.01: pon(FX,(np.sin(2*np.pi*(1050 if int(q*4)%2 else 800)*(1+.12*(q-2))*t_(.05))*np.exp(-85*t_(.05))),T0+q,.5); pon(B,bajo(a[0],.12),T0+q,.35); q+=.25 if q<3.75 else .125
        sube(T0+3.25,1.5,.2)
        if r<3: [pon(FX,campana(m),T0+fin+i*.06,.5,(-.4,.4)[i%2]) for i,m in enumerate((79,84,88,91))]; ritmo(T0+5,b,8); pon(MU,bombo(),T0+fin,.9)
        else: [pon(MU,metal((57,60,63)),T0+fin+q*.0,.8) for q in (0,)]; silba(T0+fin,.5,700,240,.2)
    for t0,a in ((24,AM),): ritmo(24,a); [pon(MU,metal([m+12 for m in a[1]],.3),24+q*P,.5) for q in (0,3,6,8,11,14)]
    bum(24,.7); lineas((('b1',.05,1.1),('b0',2.0,1),('b5',4.82,1.1),('b2',6.15,1.1),('b6',10.82,1.1),('b3',12.15,1.1),('b7',16.82,1.1),('b4',18.15,1.1),('b8',22.82,1.05)))
if V==3:
    def dron(t0,d,m=33,g=.32): t=t_(d); x=filt(saw(hz(m),t,3,.004)+.6*saw(hz(m+7),t,3,.004),30,420)*(1+.25*np.sin(2*np.pi*.35*t)); pon(B,x*np.minimum(1,t/.4)*np.minimum(1,(d-t)/.25),t0,g)
    def cajita(t0,L,g=.34,paso=.25): [pon(MU,campana(m,1.1),t0+i*paso,g,.25*(-1)**i) for i,m in enumerate(L) if m]
    dron(0,6.5); dron(6.5,7.5,33,.36)
    for g in (.5,1.0,1.5): crunch(g)
    t=t_(.3); pon(FX,np.sin(2*np.pi*np.cumsum(420*np.exp(-9*t)+60)/SR)*np.exp(-7*t),2.08,1); bum(2.1,.7)
    cajita(2.75,(81,0,76,0,72,76,81,84,83,0,80,0,76,0)); sube(5.2,1.28,.3)
    for i,(t0,ms) in enumerate(((6.5,(57,60,64)),(7.333,(56,59,64)),(8.167,(53,57,60)))): bum(t0,.55); pon(MU,acorde(ms,.6),t0,.9); clic(t0,.6); caja_=caja(.8); pon(MU,caja_,t0,.5)
    bum(9,.7); pon(MU,acorde((52,56,59,62),1.2,1800),9,.7)
    for q in range(10): pon(FX,tan(58,.22),9+q*.5,.6); pon(FX,tan(52,.2),9.14+q*.5,.42)
    cajita(11.5,(76,0,0,75,0,0,76,0,0,71),.24); sube(14.2,1.78,.42); redoble(15,1,.5); [pon(FX,filt(ru(.08),500,2500)*np.exp(-30*t_(.08)),14.4+i*.4,.2) for i in range(4)]
    bum(16.05,.6); plop(16,350,1.1); miau(16.18,.42)
    for j,a in enumerate((AM,FA,AM,MI)):
        for s in range(10 if j==3 else 16)if j<3 else ():
            t=16+2*j+s*P
            if t>=21: break
            if s%4==0: pon(MU,bombo(),t,.9); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
            if s in (3,6,11,14): pon(MU,caja(),t,.55)
            if s in (4,12): pon(MU,palma(),t,.45)
            pon(MU,plato(.08 if s%4==2 else .03),t,.3 if s%4==2 else .14,.2)
            if s in (0,3,6,8,11,14): pon(B,bajo(a[0],.22),t,.85); pon(MU,acorde([m+12 for m in a[1]],.17,3200),t,.5)
            if s%2==0: pon(MU,puntea((81,84,83,81,80,81,83,76)[s//2],.2,3800),t,.34,.2)
    for t0 in (17,18,19,20): bum(t0,.35)
    t=t_(.4); pon(FX,filt(saw(1,np.cumsum(300*np.exp(-6*t))/SR),60,1500)*np.exp(-5*t),21,.45); dron(21,2,28,.22); cajita(21.1,(88,0,0,87),.2)
    bum(23,1.1); pon(MU,acorde((45,57,60,64),1.9,1700),23,.8); cajita(23.25,(76,81,84,88),.36,.125)
    lineas((('c1',.3,1.1),('c2',3.1,1.05),('c3',6.62,1.05),('c4',9.15,1.05),('c5',11.6,1.05),('c6',14.02,1.1),('c7',17.2,1.1),('c8',21.55,1.0)))
    e=int(.085*SR); r=VO.copy(); [r.__iadd__(np.concatenate([np.zeros(e*k),VO[:-e*k]])*.16*.5**(k-1)) for k in (1,2,3)]; VO=r
def env(x,d): k=int(d*SR); return np.convolve(np.abs(x),np.ones(k)/k,'same')
lad=1-.66*np.clip(env(VO,.12)/.09,0,1); lad=np.convolve(lad,np.ones(2200)/2200,'same')
side=np.ones(N); e=np.exp(-np.arange(int(.22*SR))/(.07*SR))
for i in np.where(np.diff(K,prepend=0)>0)[0]: m=min(len(e),N-i); side[i:i+m]=np.minimum(side[i:i+m],1-.55*e[:m])
mix=(B*side[:,None]*.8+MU*.8)*lad[:,None]+FX*(.5+.5*lad)[:,None]*.75+VO[:,None]*1.05; mix=np.tanh(mix*.9)/np.tanh(1.1); mix/=np.abs(mix).max()/.97

# seis segundos de juego en pantalla, metidos en un cambio de compás: la misma música, un toque más llena y sin voz
INS={1:18,2:24,3:17}[V]; ORI=mix; N=6*SR; B,MU,VX,FX=(np.zeros((N,2)) for _ in range(4)); K=np.zeros(N)
if V==1: [merengue(2*j,a) for j,a in enumerate((DO,FA,SO))]
else:
    for j,a in enumerate(((AM,FA),(DO,SO),(AM,MI)) if V==2 else ((AM,AM),(FA,FA),(MI,MI))):
        for s in range(16):
            t=2*j+s*P; ac=a[s//8]
            if s%4==0: pon(MU,bombo(),t,.88); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
            if s in (3,6,11,14): pon(MU,caja(),t,.5)
            if s in (4,12): pon(MU,palma(),t,.45)
            pon(MU,plato(.08 if s%4==2 else .03),t,.3 if s%4==2 else .13,.2)
            if s in (0,3,6,8,11,14): pon(B,bajo(ac[0],.23),t,.85); pon(MU,acorde([m+12 for m in ac[1]],.17,3200),t,.45)
            if s%2==0: pon(MU,puntea((81,84,83,81,80,81,83,76)[s//2],.18,4200),t,.34,.2)
for t0 in (0,2,4): bum(t0,.4)
for t0 in [float(x) for x in sys.argv[4].split(',')] if len(sys.argv)>4 else (): plop(t0,520,.55); clic(t0,.45)
[pon(FX,campana(m),4.55+i*.06,.42,(-.4,.4)[i%2]) for i,m in enumerate((79,84,88,91))]
side=np.ones(N); e=np.exp(-np.arange(int(.22*SR))/(.07*SR))
for i in np.where(np.diff(K,prepend=0)>0)[0]: m=min(len(e),N-i); side[i:i+m]=np.minimum(side[i:i+m],1-.55*e[:m])
D=np.tanh((B*side[:,None]*.8+MU*.8+FX*.75)*.9)/np.tanh(1.1); ref=ORI[(INS-2)*SR:INS*SR]; D*=min(.95/np.abs(D).max(),1.0*np.sqrt(np.mean(ref**2))/np.sqrt(np.mean(D**2)))
k=int(.012*SR); r=np.linspace(0,1,k)[:,None]; A_=ORI[:INS*SR].copy(); A_[-k:]*=1-r; D[:k]*=r; D[-k:]*=1-r; Z=ORI[INS*SR:].copy(); Z[:k]*=r
mix=np.concatenate([A_,D,Z]); sf.write(SAL,mix,SR); TOT+=6
print(V,' '.join('%d:%.0f'%(a,20*np.log10(1e-5+np.sqrt(np.mean(mix[a*SR:(a+1)*SR]**2)))) for a in range(TOT)))
