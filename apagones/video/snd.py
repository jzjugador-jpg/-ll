# efectos sintetizados: zumbido, latido, golpes, barrido, tictac
import numpy as np,wave
sr=44100;n=26*sr;t=np.arange(n)/sr;R=np.random.default_rng(2);o=np.zeros(n)
lp=lambda x,k:np.convolve(x,np.ones(k)/k,'same')
sm=lambda a,b:np.clip((t-a)/(b-a),0,1)
o+=.16*np.sin(2*np.pi*41*t+.6*np.sin(2*np.pi*.23*t))+.10*np.sin(2*np.pi*43.6*t)+.05*np.sin(2*np.pi*61.5*t)*(1+np.sin(2*np.pi*.5*t))/2
o+=lp(R.normal(0,1,n),260)*.5
def add(x,at,g):
    i=int(at*sr);x=x[:max(0,n-i)];o[i:i+len(x)]+=g*x
def boom(L=2.2):
    u=np.arange(int(L*sr))/sr;return np.sin(2*np.pi*(34*u+22*(1-np.exp(-9*u))/9*3))*np.exp(-2.4*u)+lp(R.normal(0,1,len(u)),30)*np.exp(-9*u)*1.4
def click(f=2400,L=.03):
    u=np.arange(int(L*sr))/sr;return np.sin(2*np.pi*f*u)*np.exp(-u*160)
for a in(.15,.6,8.5,11.6,20.0,22.5):add(boom(),a,.62)
for a in np.arange(3.2,7.4,.07):add(click(1800+R.random()*2600),a,.09)
for i in range(23):add(click(900,.05),8.5+i*3/23,.3)
for i in range(14):add(boom(.5),11.6+i*.115,.22);add(R.normal(0,1,900)*np.linspace(1,0,900),11.6+i*.115,.08)
a=15.6
while a<19.95:add(click(3000,.02),a,.28);a+=.05+.10*abs((a-17.7)/2.1)**1.5
for a,b in((7.4,8.5),(18.4,20.0),(21.5,22.5)):
    e=np.where((t>=a)&(t<b),((t-a)/(b-a))**2.5,0);o+=e*(R.normal(0,1,n)*.16+.12*np.sin(2*np.pi*np.cumsum(180+900*np.clip((t-a)/(b-a),0,1)**2)/sr))
for a in np.arange(14.6,20,.8):add(boom(.35),a,.3);add(boom(.3),a+.2,.18)
buzz=np.sign(np.sin(2*np.pi*60*t))*.05*(R.random(n//2000+1).repeat(2000)[:n]>.55);o+=buzz*((t>.2)&(t<2.1)|(t>22.7)&(t<24.4))
o=np.tanh(o*1.25);o*=np.clip(t/.05,0,1)*np.clip((26-t)/.5,0,1);o=o/abs(o).max()*.89
w=wave.open('/tmp/claude-0/s/133035805680/scratchpad/vid/fx.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((o*32767).astype('<i2').tobytes())
