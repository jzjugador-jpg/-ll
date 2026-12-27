# pista original sintetizada, 120 bpm, sincronizada con los cortes de escena
import numpy as np,wave
from numpy.fft import rfft,irfft,rfftfreq
sr=44100;D=29;n=D*sr;t=np.arange(n)/sr;R=np.random.default_rng(3);L=np.zeros(n);C=np.zeros(n);Rr=np.zeros(n);K=np.ones(n)
def filt(x,lo=0,hi=2e4):
    X=rfft(x);f=rfftfreq(len(x),1/sr);X*=(1/(1+(f/hi)**6))*(1 if not lo else 1/(1+(lo/np.maximum(f,1))**6));return irfft(X,len(x))
def add(b,x,at,g):
    i=int(at*sr)
    if i>=n:return
    x=x[:n-i];b[i:i+len(x)]+=g*x
u=lambda s:np.arange(int(s*sr))/sr
def kick():x=u(.32);return np.tanh(3*np.sin(2*np.pi*(46*x+5.2*(1-np.exp(-32*x))))*np.exp(-9*x))
def snare():x=u(.22);return np.tanh(2.2*(filt(R.normal(0,1,len(x)),900,9000)*np.exp(-17*x)+.7*np.sin(2*np.pi*190*x)*np.exp(-25*x)))
def hat(d=60):x=u(.07);return filt(R.normal(0,1,len(x)),7000)*np.exp(-d*x)
def boom():x=u(2.6);return np.tanh(2*(np.sin(2*np.pi*(31*x+4*(1-np.exp(-7*x))))*np.exp(-1.7*x)+.8*filt(R.normal(0,1,len(x)),0,1400)*np.exp(-7*x)))
def gtr(f,s):
    x=u(s);y=sum(((f*m*x*(1+q))%1-.5)*a for m,a in((1,1),(1.5,.8),(2,.6)) for q in(-.004,.004))
    return filt(np.tanh(5*y),70,3000)*np.minimum(1,x/.004)*np.minimum(1,(s-x)/.02)
def blip(f,s=.045):x=u(s);return np.sign(np.sin(2*np.pi*f*x))*np.exp(-55*x)
E,F_,G_,Bb=41.2,43.65,49.0,58.27
riff=[E,E,F_,E,E,G_,F_,E,E,E,Bb,E,G_,F_,E,F_]
def drums(a,b,dense):
    x=a;i=0
    while x<b-1e-6:
        if i%4==0 or (dense and i%8 in(3,6)):add(C,kick(),x,.85);j=int(x*sr);K[j:j+9000]=np.minimum(K[j:j+9000],np.linspace(.25,1,len(K[j:j+9000])))
        if i%8==4:add(C,snare(),x,.5)
        add(L if i%2 else Rr,hat(25 if i%4==2 else 70),x,.22);x+=.125;i+=1
def guitar(a,b,g,st=.125):
    x=a;i=0
    while x<b-1e-6:
        f=riff[i%16]*2;add(L,gtr(f,st*.88),x,g);add(Rr,gtr(f*1.003,st*.88),x+.006,g);x+=st;i+=1
dr=filt(sum(((f*t*(1+q))%1-.5) for f in(41.2,61.7) for q in(-.003,.003)),30,260)*.5;C+=dr*(.6+.4*np.sin(2*np.pi*.125*t))*np.where((t>20.75)&(t<21),0,1)
for a in(0,.5,1.0,2.5,3,9,14,19,21,25,27):add(C,boom(),a,.7)
drums(3,9,False);guitar(3,9,.17,.25);drums(9,12,False);drums(12,14,True);guitar(12,14,.2)
for a in np.arange(14,19,1):add(C,kick(),a,.8);add(C,kick(),a+.25,.5)
for a,g in((19,.25),(20,.125),(20.5,.0625)):
    e={19:20,20:20.5,20.5:20.75}[a]
    for x in np.arange(a,e-1e-6,g):add(C,snare(),x,.2+.3*(x-19)/1.75)
drums(21,25,True);guitar(21,25,.24);drums(25,27,True);guitar(25,27,.2,.25)
for x in np.arange(27,28.5,.5):add(C,kick(),x,.7)
for x in np.arange(3.1,8.5,.0625):add(L if R.random()>.5 else Rr,blip(700*2**(R.integers(0,13)/6)),x,.07)
for x in np.arange(9,12,.125):add(L if R.random()>.5 else Rr,blip(300+500*(x-9)),x,.09)
for i,x in enumerate((14.7,15.2,15.7)):add(C,np.concatenate([blip(660*2**(i/6),.09),blip(990*2**(i/6),.2)]),x,.2)
for x in np.arange(16.2,18.9,.38):y=u(.5);add(C,np.sin(2*np.pi*1180*y)*np.exp(-7*y),x,.13)
for i in range(21):add(L if i%2 else Rr,filt(R.normal(0,1,2600),1500)*np.linspace(1,0,2600)**2,25.15+i*.075,.25)
for a,b in((1.8,2.5),(8,9),(17.4,19),(19,20.75),(24,25)):
    w=np.clip((t-a)/(b-a),0,1);m=(t>=a)&(t<b);C+=m*w**2.5*(filt(R.normal(0,1,n),800)*.22+.16*np.sin(2*np.pi*np.cumsum(150+1500*w**2)/sr))
def rev(b):
    x=u(1.3);ir=filt(R.normal(0,1,len(x)),200,5000)*np.exp(-4.5*x);m=n+len(ir);return irfft(rfft(b,m)*rfft(ir,m),m)[:n]/np.sqrt((ir**2).sum())
hush=np.where((t>20.8)&(t<21),0,1.);sides=[]
for s in(L,Rr):
    y=(s+C)*1;wet=rev(s+.35*C*(K>.9));y=(y*np.where(K<1,.55+.45*K,1)+.12*wet)*hush;sides.append(np.tanh(1.15*y))
o=np.stack(sides,1);o=filt(o[:,0],28),filt(o[:,1],28);o=np.stack(o,1)*np.clip((D-t)/.4,0,1)[:,None];o*=.88/abs(o).max();print('rms',np.sqrt((o**2).mean()),[round(float(np.sqrt((o[int(a*sr):int((a+1)*sr)]**2).mean())),2) for a in range(D)])
w=wave.open('music.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
