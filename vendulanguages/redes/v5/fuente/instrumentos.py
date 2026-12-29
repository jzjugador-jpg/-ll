"""Los instrumentos: batería, bajo, vientos y efectos, todo sintetizado. Lo usa musica.py."""
import numpy as np, soundfile as sf, os
from numpy.fft import rfft,irfft
SR=44100; N=0; rng=np.random.default_rng(4); VOZ=''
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
def lee(k,sr=24000): a,s=sf.read(f'{VOZ}/{k}.wav'); return np.interp(np.arange(0,len(a),s/SR),np.arange(len(a)),a)
def tono(a,semi): r=2**(semi/12); return np.interp(np.arange(0,len(a)-1,r),np.arange(len(a)),a)
B=MU=VX=FX=K=None; P=.125
def redoble(t0,d,g=.4):
    t=0
    while t<d-1e-6: pon(MU,caja(1+.5*t/d),t0+t,g*(.35+.65*t/d)); t+=P if t<d*.5 else P/2
def sube(t0,d,g=.35): t=t_(d); n=rng.normal(size=len(t)); x=sum(filt(n,a,a*2)*np.interp(t/d,[i/5-.2,i/5,i/5+.2],[0,1,0]) for i,a in enumerate((400,800,1600,3200,6400,9000))); pon(FX,x*(t/d)**1.5,t0,g); pon(FX,np.sin(2*np.pi*(220*t+330*t*t/d))*(t/d)**2*.4,t0,g)
def bum(t0,g=.9): t=t_(1.3); pon(FX,np.tanh(3*np.sin(2*np.pi*(38*t+90/9*(1-np.exp(-9*t))))*np.exp(-3.4*t)),t0,g*.8); n=filt(rng.normal(size=len(t)),3000)*np.exp(-3.2*t); pon(FX,n,t0,g*.34)
def silba(t0,d,f0,f1,g=.3): t=t_(d); f=f0+(f1-f0)*(t/d)**1.3; pon(FX,np.sin(2*np.pi*np.cumsum(f)/SR+.6*np.sin(2*np.pi*7*t))*np.minimum(1,t/.02),t0,g)
def plop(t0,f=500,g=.6): t=t_(.13); pon(FX,np.sin(2*np.pi*np.cumsum(f+1100*(t/.13)**2)/SR)*np.exp(-14*t),t0,g)
def clic(t0,g=.5): t=t_(.05); pon(FX,(np.sin(2*np.pi*1500*t)+.5*np.sin(2*np.pi*2900*t))*np.exp(-110*t),t0,g)
