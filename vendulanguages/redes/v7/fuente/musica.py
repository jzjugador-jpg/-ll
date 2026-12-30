"""Ritmo, efectos y voces, a 120 pulsos por minuto. python3 musica.py CARPETA_TOMAS salida.wav   (usa los instrumentos de v4)"""
import sys,os,subprocess
V4=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../v4/fuente/'); APP=os.path.join(V4,'../../../'); exec(open(V4+'instrumentos.py').read()); _s=open(V4+'musica.py').read()
VOZ,SAL=sys.argv[1]+'/voz',sys.argv[2]; TOT=30.5; N=int(TOT*SR); B,MU,VX,FX=(np.zeros((N,2)) for _ in range(4)); K=np.zeros(N); VO=np.zeros(N)
exec(_s[_s.index('AM,FA'):_s.index('if V==1:')])
def voz(k,t0,g=1.1):
    if '/' in k: a=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i',APP+k,'-f','f32le','-ac','1','-ar',str(SR),'-'],capture_output=True).stdout,np.float32).astype(float); a=a/np.abs(a).max()*.9
    else: a=lee(k)
    a=np.tanh(1.5*filt(a,90))/np.tanh(1.5); i=int(t0*SR); m=min(len(a),N-i); VO[i:i+m]+=a[:m]*g
AC=(AM,FA,DO,SO); GAN=(81,0,84,81,0,79,81,0,76,0,79,81,0,84,79,76)          # el estribillo: se queda pegado
def ritmo(t0,t1,nivel=2):
    """nivel 1: solo percusión y bajo, para que se oiga la frase · 2: completo"""
    for s in range(round((t1-t0)/P)):
        t=t0+s*P; g=round(t/P); ac=AC[(g//16)%4]
        if g%4==0: pon(MU,bombo(),t,.95 if nivel==2 else .6); K[int(t*SR):int(t*SR)+int(.16*SR)]=1
        if g%8==4: pon(MU,palma(),t,.7 if nivel==2 else .4); nivel==2 and pon(MU,caja(),t,.35)
        if g%16 in (3,6,10,14): pon(MU,cencerro(1),t,.32,.3)
        pon(MU,plato(.07 if g%4==2 else .03),t,.34 if g%4==2 else .13,.2)
        if g%8 in (0,3,6): pon(B,bajo(ac[0],.24),t,.95 if nivel==2 else .6)
        if nivel==2:
            if g%8 in (2,5): pon(MU,acorde([m+12 for m in ac[1]],.14),t,.5,-.3)
            m=GAN[g%16]; m and pon(MU,puntea(m,.18,4200),t,.42,.25)
def boing(t0,f=180,g=.5): t=t_(.55); pon(FX,np.sin(2*np.pi*np.cumsum(f*(1+.55*np.sin(2*np.pi*11*t)*np.exp(-4*t))+140*t)/SR)*np.exp(-5*t),t0,g)
def cacarea(t0,g=.34): [pon(FX,filt(saw(1,np.cumsum(f*(1+e*np.sin(np.pi*t_(d)/d)))/SR),500,3600)*np.sin(np.pi*t_(d)/d)**.6,t0+a,g) for a,f,d,e in ((0,430,.07,.3),(.12,440,.07,.3),(.24,450,.07,.3),(.37,520,.3,.9))]
def brillo(t0): [pon(FX,campana(m,.6),t0+i*.05,.34,(-.5,.5)[i%2]) for i,m in enumerate((84,88,91,96))]
def ventisca(t0,d,g=.3): t=t_(d); pon(FX,filt(ru(d),500,2600)*(.6+.4*np.sin(2*np.pi*1.1*t))*np.minimum(1,t/.1)*np.minimum(1,(d-t)/.6),t0,g)
def relincha(t0,g=.22): d=.95; t=t_(d); f=(900-420*t/d)*(1+.13*np.sin(2*np.pi*15*t)); pon(FX,filt(saw(1,np.cumsum(f)/SR),500,3600)*np.minimum(1,t/.05)*(1-t/d)**.7,t0,g)
def rasga(t0): [pon(FX,filt(ru(.03),1500,7000)*np.exp(-90*t_(.03)),t0+i*.035,.6) for i in range(6)]
ritmo(0,2.5); bum(0,.8); brillo(.45); bum(.5,.7); cacarea(.75); plop(1.52,300,1.1); boing(1.55,240,.35); cacarea(1.8,.2)
silba(2.4,.3,1500,500,.18); ritmo(2.5,4.75,1); clic(3.95,.8); sube(4.2,.75,.3)
bum(5,.9); ritmo(5,6.5); clic(6.45,.8); ritmo(6.5,7.5,1); sube(7,.98,.4)
bum(8,1.1); ventisca(7.9,2.1); brillo(8); ritmo(8,10); clic(10.45,.8); ritmo(10,11.5,1); redoble(11.5,.45,.35)
bum(12,1.1); plop(11.97,260,1); relincha(12.95); ritmo(12,14); clic(14.45,.8); ritmo(14,15.5,1); sube(15.3,.65,.35)
rasga(16); boing(16.05,170,.6); bum(16,1); ritmo(16.5,18)
bum(18,.6); ritmo(18,19.25,1); brillo(19.4); bum(19.5,1); ritmo(19.5,20.5); ritmo(20.5,21.75,1); brillo(21.95); bum(22,1); ritmo(22,23)
bum(23,.7); ritmo(23,26); silba(23.3,.2,500,1400,.12); pon(FX,tan(80,.3),24.3,1.3); sube(25.3,.7,.35)
bum(26,.9); ritmo(26,28,1); pon(FX,tan(60,.35),28.08,1.7); bum(28.08,.5); redoble(28.4,.55,.3); bum(29,1.1); brillo(29); ritmo(29,30.25); pon(MU,metal((72,76,81),.4),30.25,.7)
E_='cursos/en/voz/'
for k,t0,g in (('n1',.04,1.2),('n2',2.52,1.15),(E_+'1kgvoso1hw570i.mp3',4.0,1.1),('n3',5.05,1.2),(E_+'jrphxb1jvloch.mp3',6.5,1.1),('n4',8.2,1.25),(E_+'c24q8z194iwe1.mp3',10.5,1.1),('n5',12.1,1.2),(E_+'arlmkzyfdzzp.mp3',14.5,1.1),('n6',16.2,1.2),('cursos/fr/voz/7r2si01u5qw0a.mp3',18.05,1.1),('cursos/ja/voz/162y07515lt6ct.mp3',20.55,1.1),('n9',23.05,1.15),('n10',26.05,1.2)): voz(k,t0,g)
_c=_s[_s.index('def env('):_s.index("mix=(B*side")]
exec(_c); lad=np.convolve(lad,np.ones(400)/400,'same')
mix=(B*side[:,None]*.8+MU*.8)*lad[:,None]+FX*(.5+.5*lad)[:,None]*.75+VO[:,None]*1.05; mix=np.tanh(mix*.9)/np.tanh(1.1); mix/=np.abs(mix).max()/.97; sf.write(SAL,mix,SR)
print(' '.join('%d:%.0f'%(a,20*np.log10(1e-5+np.sqrt(np.mean(mix[a*SR:(a+1)*SR]**2)))) for a in range(int(TOT))), 'mín lad %.2f'%lad.min())
