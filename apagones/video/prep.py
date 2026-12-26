import re,json,datetime as T,glob,math
S='/tmp/claude-0/s/133035805680/scratchpad/'
h=open('/home/user/-ll/apagones/index.html').read()
P=[]
for i,n,d in re.findall(r'<path id="(\w+)" data-n="([^"]+)" d="([^"]+)"',h):
    rings=[[tuple(map(float,q)) for q in re.findall(r'(-?[\d.]+)[ ,](-?[\d.]+)',r)] for r in re.split(r'[Mm]',d) if r.strip()]
    P.append(dict(id=i,n=n,cmd=set(re.findall('[A-Za-z]',d)).__str__(),rings=[r for r in rings if len(r)>3]))
print(P[0]['cmd'],[(p['id'],len(p['rings'])) for p in P])
D=json.load(open(S+'data.json'));R=D['R']
t=open(S+'web/cor.html').read().replace('\\"','"')
c=sorted(set((T.datetime.fromisoformat(a),T.datetime.fromisoformat(b)) for a,b in re.findall(r'"inicio":"(20[\dT:-]+)[^"]*","fin":"(20[\dT:-]+)',t)))
H=[0]*24
for a,b in c:
    if a>=T.datetime(2026,10,26):H[a.hour]+=1
print('60d',H,sum(H),'total rep',sum(x[2] for v in R.values() for x in v))
src=open(S+'data.py').read()
g=re.search(r"adm=(\{.*?\})\n",src).group(1);adm={v:k for k,v in eval(g).items()}
geo=json.load(open(S+'geo/ve.json'));pts=[]
def w(q):
    if isinstance(q[0],(int,float)):pts.append(q)
    else:
        for i in q:w(i)
for f in geo['features']:
    if f['properties']['name'] and f['properties']['name']!='Dependencias Federales':w(f['geometry']['coordinates'])
my=lambda la:math.degrees(math.log(math.tan(math.pi/4+math.radians(la)/2)))
x0=min(p[0] for p in pts);x1=max(p[0] for p in pts);y1=max(my(p[1]) for p in pts);k=988/(x1-x0)
C=[[adm[c['admin1']],round((float(c['lng'])-x0)*k+6,1),round((y1-my(float(c['lat'])))*k+6,1)] for c in json.load(open(glob.glob(S+'npm/x_cities.json*/package/cities.json')[0])) if c['country']=='VE' and c.get('admin1') in adm]
G=json.load(open(S+'g.json'))
json.dump(dict(P=P,R=R,C=C,H=H,G=G,Z=D['Z']),open('d.json','w'))
