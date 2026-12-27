import json,re,datetime as T,math,statistics as st,collections
import shapely,shapely.geometry as G,shapely.ops as so
from PIL import Image,ImageDraw
S='/tmp/claude-0/s/133035805680/scratchpad/'
z=json.load(open('zulia.json'));C=[(n,c,G.shape(g)) for s,c,n,g in z if s=='county'];print([(n,c,round(g.area,3)) for n,c,g in C])
land=[G.shape(g) for s,c,n,g in z if s=='region' and c=='land'][0]
print('land',land.bounds,'interior lake?',land.contains(G.Point(-71.5,9.8)),'loc',collections.Counter(s for s,*_ in z))
k=math.cos(math.radians(10));P=lambda x,y:((x+71.8)*k*2.05,(y-9.85)*2.05)
M={}
for n,c,g in C:
    if c!='land':continue
    g=g.buffer(0).simplify(.004)
    ps=[p for p in (g.geoms if hasattr(g,'geoms') else [g]) if p.area>.0006]
    rp=max(ps,key=lambda p:p.area).representative_point()
    M[n]=dict(rings=[[P(*q) for q in p.exterior.coords[:-1]] for p in ps],c=P(rp.x,rp.y),pts=[])
print(len(M),sum(len(r) for m in M.values() for r in m['rings']))
polys={n:g.buffer(0) for n,c,g in C if c=='land'}
import glob
for c in json.load(open(glob.glob(S+'npm/x_cities.json*/package/cities.json')[0])):
    if c['country']!='VE':continue
    x,y=float(c['lng']),float(c['lat'])
    if -73.5<x<-70.5 and 8<y<12:
        for n,g in polys.items():
            if g.contains(G.Point(x,y)):M[n]['pts'].append((*P(x,y),c['name']));break
print({n:len(m['pts']) for n,m in M.items()})
t=open(S+'web/cor.html').read().replace('\\"','"');f=T.datetime.fromisoformat
cuts=sorted(set((a,b) for a,b in re.findall(r'"inicio":"(20[\dT:-]+)[^"]*","fin":"(20[\dT:-]+)',t)));baj=sorted(set(re.findall(r'"tipo":"bajon","timestamp":"(20[\dT:-]+)',t)))
E=[(f(a),(f(b)-f(a)).total_seconds()/3600) for a,b in cuts];print(len(E),len(baj),sum(d for _,d in E))
for lab,s in(('60d',T.datetime(2026,10,26)),('dic',T.datetime(2026,12,1)),('90d',T.datetime(2026,9,26))):
    e=[(a,d) for a,d in E if a>=s and d>=0];n=len(e);w=sum(a.hour in(17,18) for a,_ in e);print(lab,n,'5-7pm',w,w/n,'mediana dur',st.median(d for _,d in e),'dias con corte',len({a.date() for a,_ in e}),(T.datetime(2026,12,25)-s).days, 'dur 5-7pm',st.median([d for a,d in e if a.hour in(17,18)]))
grid=[[0]*24 for _ in range(36)]
for a,_ in E:grid[(a.year-2024)*12+a.month-1][a.hour]+=1
print('max',max(map(max,grid)));[print(i,r) for i,r in enumerate(grid[24:])]
R={c[0]:c[2] for c in json.load(open(S+'vid/d.json'))['R']['V']}
json.dump(dict(M=M,E=[[a.isoformat(),round(d,2)] for a,d in E],B=baj,grid=grid,R=R),open('z.json','w'))
im=Image.new('RGB',(900,1000));D=ImageDraw.Draw(im);q=lambda p:(450+p[0]*130,480-p[1]*130)
for n,m in M.items():
    for r in m['rings']:D.polygon([q(p) for p in r],outline=(0,255,255),fill=(20,40,50))
    for x,y,_ in m['pts']:D.ellipse([q((x,y))[0]-2,q((x,y))[1]-2,q((x,y))[0]+2,q((x,y))[1]+2],fill=(255,170,0))
    D.text(q(m['c']),n[-22:],fill='white')
im.save('z.png')
