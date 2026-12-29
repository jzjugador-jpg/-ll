"""Música y efectos del video: todo sintetizado aquí, 120 pulsos por minuto, 24 segundos en bucle. Salida: mezcla.wav"""
import numpy as np, soundfile as sf, os
from numpy.fft import rfft,irfft
SR=44100; TOT=24.0; N=int(TOT*SR); rng=np.random.default_rng(4); AQ=os.path.dirname(os.path.abspath(__file__))
def t_(d): return np.arange(int(d*SR))/SR
def filt(x,lo=0,hi=22050,ord=4):
    n=len(x)+2048; X=rfft(x,n); f=np.fft.rfftfreq(n,1/SR); g=1/np.sqrt(1+(f/hi)**(2*ord))
    if lo: g*=1/np.sqrt(1+(lo/np.maximum(f,1e-3))**(2*ord))
    return irfft(X*g,n)[:len(x)]
def pon(b,x,t,g=1,pan=0):
    i=int(t*SR); 
    if i>=N: return
    x=x[:N-i]; b[i:i+len(x),0]+=x*g*np.sqrt((1-pan)/2)*1.414; b[i:i+len(x),1]+=x*g*np.sqrt((1+pan)/2)*1.414
hz=lambda m:440*2**((m-69)/12)
def saw(f,t,n=1,det=.006): return sum(2*((f*(1+det*(k-(n-1)/2))*t+k*.37)%1)-1 for k in range(n))/n
# ── batería ──
def bombo(): t=t_(.32); return np.tanh(2.2*np.sin(2*np.pi*(48*t+ (165/28)*(1-np.exp(-28*t))))*np.exp(-9*t))*.95+.25*filt(rng.normal(size=len(t)),2000)*np.exp(-300*t)
def caja(p=1): t=t_(.19); return (.55*np.sin(2*np.pi*(205*p*t+2.2*(1-np.exp(-40*t))))*np.exp(-24*t)+.75*filt(rng.normal(size=len(t)),1300*p,9500)*np.exp(-21*t))
def palma(): t=t_(.22); n=filt(rng.normal(size=len(t)),900,6500); e=sum(np.where(t>=d,np.exp(-(t-d)*95),0) for d in (0,.011,.022))+np.where(t>=.03,np.exp(-(t-.03)*19),0); return n*e*.7
def plato(d=.05): t=t_(d*3); return filt(rng.normal(size=len(t)),7500)*np.exp(-t/d*2.2)*.6
def cencerro(f=1): t=t_(.16); return filt(np.sign(np.sin(2*np.pi*562*f*t))+np.sign(np.sin(2*np.pi*845*f*t)),500,5200)*np.exp(-22*t)*.3
def bajo(m,d): t=t_(d); f=hz(m); x=np.sin(2*np.pi*f*t)+.45*filt(saw(f,t),0,650); return np.tanh(1.7*x)*np.minimum(1,t/.004)*np.minimum(1,(d-t)/.02)*np.exp(-1.6*t)*.62
def puntea(m,d=.26,br=3600): t=t_(d); f=hz(m); x=saw(f,t,3,.009)*.55+.5*np.sign(np.sin(2*np.pi*f*t))*.6; return (filt(x,180,br,2)*np.exp(-9*t)+.4*np.sin(2*np.pi*2*f*t)*np.exp(-22*t))*np.minimum(1,t/.002)*np.minimum(1,(d-t)/.02)*.5
def metal(ms,d=.34): t=t_(d); return sum(filt(saw(hz(m),t,5,.012),150,900+0*m,1)+filt(saw(hz(m),t,3,.01),300,4200,2)*np.exp(-6*t) for m in ms)/len(ms)*np.minimum(1,t/.012)*np.minimum(1,(d-t)/.05)*.75
def campana(m,d=.9): t=t_(d); f=hz(m); return sum(a*np.sin(2*np.pi*f*r*t)*np.exp(-q*t) for r,a,q in ((1,1,4),(2.01,.5,6),(3.9,.3,10),(5.4,.15,14)))*.3
def lee(k,sr=24000): a,s=sf.read(f'{AQ}/v/{k}.wav'); return np.interp(np.arange(0,len(a),s/SR),np.arange(len(a)),a)
def tono(a,semi): r=2**(semi/12); return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
ch=lee('ch'); chi=ch[:int(.17*SR)]*np.minimum(1,np.arange(int(.17*SR))[::-1]/900); mil=lee('w2'); 
B=np.zeros((N,2)); MU=np.zeros((N,2)); VX=np.zeros((N,2)); FX=np.zeros((N,2)); K=np.zeros(N)
P=.125                                                                              # una semicorchea
def compas(t0,nivel,prog,fin=False):
    """nivel: 0 filtrado · 1 medio · 2 entero"""
    r0,ac=prog; dembow=(3,6,11,14)
    for s in range(16):
        t=t0+s*P
        if s%4==0 and nivel>0: pon(MU,bombo(),t,.92); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
        if s in dembow and nivel>0: pon(MU,caja(1 if s!=14 else 1.12),t,.6)
        if s in (4,12) and nivel>1: pon(MU,palma(),t,.5)
        if nivel>0: pon(MU,plato(.09 if s%4==2 else .03),t,.34 if s%4==2 else .15,.25*(-1)**s)
        if nivel>1 and s in (0,3,6,8,11,14): pon(MU,cencerro(1 if s in(0,6,11) else .84),t,.4,-.35)
        if s in (0,3,6,8,11,14): pon(B,bajo(r0+(12 if s in (6,14) else 0),.2 if s not in (0,8) else .3),t,.85 if nivel else .5)
AM=(33,(57,60,64)); FA=(29,(57,60,65)); SO=(31,(55,59,62)); MI=(28,(56,59,64))
RIFF={0:[(0,76),(2,76),(3,74),(6,72),(8,74),(10,72),(11,71),(14,69)],1:[(0,77),(2,77),(3,76),(6,74),(8,76),(10,74),(11,72),(14,71)]}
def riff(t0,k,g=.55,oct=0,br=3600):
    for s,m in RIFF[k]: pon(MU,puntea(m+oct,.24,br),t0+s*P,g,.12); pon(MU,puntea(m+oct-12,.24,br*.7),t0+s*P,g*.5,-.2)
def golpes(t0,ac,g=.5):
    for s in (3,6,11,14): pon(MU,metal(ac),t0+s*P,g,.1)
def pollo_canta(t0,sm=(0,0,3,0,0,5,3),g=.8):
    """chi-chi-chicken, chi-chicken"""
    for s,q,largo in ((0,sm[0],0),(1.5,sm[1],0),(3,sm[2],1),(8,sm[3],0),(9.5,sm[4],0),(11,sm[5],1)): pon(VX,tono(ch if largo else chi,q+2),t0+s*P,g)
def redoble(t0,d,g=.4):
    t=0
    while t<d-1e-6: pon(MU,caja(1+.5*t/d),t0+t,g*(.35+.65*t/d)); t+=P if t<d*.5 else P/2
def sube(t0,d,g=.35): t=t_(d); n=rng.normal(size=len(t)); x=sum(filt(n,a,a*2)*np.interp(t/d,[i/5-.2,i/5,i/5+.2],[0,1,0]) for i,a in enumerate((400,800,1600,3200,6400,9000))); pon(FX,x*(t/d)**1.5,t0,g); pon(FX,np.sin(2*np.pi*(220*t+330*t*t/d))*(t/d)**2*.4,t0,g)
def bum(t0,g=.9): t=t_(1.3); pon(FX,np.tanh(3*np.sin(2*np.pi*(38*t+90/9*(1-np.exp(-9*t))))*np.exp(-3.4*t)),t0,g*.8); n=filt(rng.normal(size=len(t)),3000)*np.exp(-3.2*t); pon(FX,n,t0,g*.34)
def silba(t0,d,f0,f1,g=.3): t=t_(d); f=f0+(f1-f0)*(t/d)**1.3; pon(FX,np.sin(2*np.pi*np.cumsum(f)/SR+.6*np.sin(2*np.pi*7*t))*np.minimum(1,t/.02),t0,g)
def plop(t0,f=500,g=.6): t=t_(.13); pon(FX,np.sin(2*np.pi*np.cumsum(f+1100*(t/.13)**2)/SR)*np.exp(-14*t),t0,g)
def clic(t0,g=.5): t=t_(.05); pon(FX,(np.sin(2*np.pi*1500*t)+.5*np.sin(2*np.pi*2900*t))*np.exp(-110*t),t0,g)
# ── el guion ──
compas(0,1,AM); redoble(1.25,.75,.5); sube(.8,1.2); silba(1.42,.55,420,1900,.22); riff(0,0,.3,0,1500)
for t0,a,k,p in ((2,AM,0,1),(4,FA,1,0)): compas(t0,2,a); riff(t0,k,.5); golpes(t0,a[1],.34)
bum(2); pollo_canta(2,g=.75); plop(5.5,350,.9)
compas(6,1,SO); riff(6,0,.26,0,1400); redoble(7.25,.75,.5); sube(6.8,1.2)
compas(8,2,AM); riff(8,0,.6); golpes(8,AM[1],.45); bum(8)
for i,q in enumerate((0,0,3,5,3,7)): pon(VX,tono(mil[int(.36*SR):int(.36*SR)+int(.3*SR)]*np.minimum(1,np.arange(int(.3*SR))[::-1]/900),q+1),8+(0,1.5,3,8,9.5,11)[i]*P,.7)
for i in range(22): t=t_(.09); pon(FX,filt(rng.normal(size=len(t)),120,900)*np.exp(-45*t),8.02+i*.085,.55,rng.uniform(-.6,.6))
for t in (10.0,10.12): clic(t,.4)
pon(FX,np.concatenate([np.sin(2*np.pi*np.cumsum(400*np.exp(-5*t_(.7)))/SR)*np.exp(-3*t_(.7))]),10.25,.6)
for s in range(0,16): pon(MU,plato(.02),10.5+s*.25,.16,.3*(-1)**s) if 10.5+s*.25<13.9 else 0
for t0,a in ((10.5,AM),(12.0,MI)):
    for s in (0,3,6,8,11): (pon(B,bajo(a[0],.22),t0+s*P,.55) if t0+s*P<13.6 else 0)
clic(11.75); clic(12.25); plop(11.0,300,.35); sube(12.7,1.3,.42); redoble(13.0,1.0,.5)
compas(14,2,FA); riff(14,1,.6,0,5200); golpes(14,FA[1],.48); bum(14); [pon(FX,campana(m),14+i*.0625,.5,(-.5,.5)[i%2]) for i,m in enumerate((81,84,88,93,96))]; pollo_canta(14,(3,3,7,3,3,8,7),.0)
for i,q in enumerate((0,0,0,0,0)): pass
su=lee('y1'); so=su[int(.42*SR):]; [pon(VX,tono(so,q),14+s*P,.75) for s,q in ((3,2),(6,5),(11,3),(14,7))]
for s in (0,4,8,12): pon(B,bajo(33,.3),16+s*P,.6); pon(MU,plato(.06),16+s*P+.25,.25)
for i,m in enumerate((69,72,76,72)): pon(MU,puntea(m,.3,1800),16+i*.5,.35)
[pon(FX,campana(100,.12),18.02+i*.055,.10) for i in range(3)]; [pon(FX,campana(100,.12),18.27+i*.055,.08) for i in range(3)]
silba(18.4,.6,1700,320,.34); bum(19,1.2)
for i in range(7): t=t_(.25); pon(FX,filt(np.sin(2*np.pi*(1900+i*430)*t)+.5*rng.normal(size=len(t)),1200)*np.exp(-22*t),19.03+i*.05,.22,(-.5,.5)[i%2])
compas(20,0,AM); [pon(MU,plato(.03),20+s*P*2,.2) for s in range(8)]; redoble(21.25,.75,.5); sube(20.7,1.3)
compas(22,2,AM); riff(22,0,.55); golpes(22,AM[1],.42); bum(22); pollo_canta(22,(0,0,3,0,0,7,5),.8)
# ── voces ──
import re
for k,t0,g in (('w1',.25,1.15),('n1',2.55,.95),('n2',4.12,.95),('w2',6.35,1.1),('n3',10.35,.95),('y1',12.6,1.1),('w3',16.45,1.05),('g1',19.35,1.15),('n5',22.45,1.0)):
    a=lee(k); a=np.tanh(1.5*filt(a,90))/np.tanh(1.5); r=np.zeros(N); i=int(t0*SR); r[i:i+len(a)]=a*g; VO=globals().setdefault('VO',np.zeros(N)); VO+=r
# la música se aparta de la voz y del bombo
def env(x,d): k=int(d*SR); return np.convolve(np.abs(x),np.ones(k)/k,'same')
lad=1-.68*np.clip(env(VO,.12)/.09,0,1); lad=np.convolve(lad,np.ones(2200)/2200,'same')
side=np.ones(N); e=np.exp(-np.arange(int(.22*SR))/(.07*SR))
for i in np.where(np.diff(K,prepend=0)>0)[0]: m=min(len(e),N-i); side[i:i+m]=np.minimum(side[i:i+m],1-.55*e[:m])
mix=(B*side[:,None]*.8+MU*.8)*lad[:,None]+VX*(.35+.65*lad)[:,None]*.75+FX*(.5+.5*lad)[:,None]*.75+VO[:,None]*1.0
mix=np.tanh(mix*.9)/np.tanh(1.1); mix/=np.abs(mix).max()/.97
sf.write(f'{AQ}/mezcla.wav',mix,SR); sf.write(f'{AQ}/solomusica.wav',((B*side[:,None]*.8+MU*.8+VX*.75+FX*.75))/2.2,SR)
for a,b in ((0,2),(2,4),(4,6),(6,8),(8,10),(10,14),(14,16),(16,18),(18,19),(19,22),(22,24)): print(a,b,'%.1f dB'%(20*np.log10(np.sqrt(np.mean(mix[int(a*SR):int(b*SR)]**2)))))
