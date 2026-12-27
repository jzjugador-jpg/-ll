import json,time,urllib.request,re,io,concurrent.futures as cf
import pyarrow.parquet as pq,shapely,shapely.geometry
B='https://overturemaps-us-west-2.s3.amazonaws.com/'
g=lambda u,h={}:urllib.request.urlopen(urllib.request.Request(u,headers=h),timeout=40).read()
rel=sorted(set(re.findall(r'<Prefix>(release/2[\d.-]+/)</Prefix>',g(B+'?list-type=2&prefix=release/&delimiter=/').decode())))[-1]
x=g(B+f'?list-type=2&prefix={rel}theme=divisions/type=division_area/').decode()
K=[(k,int(s)) for k,s in re.findall(r'<Key>([^<]+)</Key>.*?<Size>(\d+)</Size>',x)];print(rel,len(K),sum(s for _,s in K)/1e9)
class R(io.RawIOBase):
    def __init__(s,u,n):s.u,s.n,s.p=u,n,0
    def seekable(s):return True
    def readable(s):return True
    def tell(s):return s.p
    def seek(s,o,w=0):s.p=o if w==0 else s.p+o if w==1 else s.n+o;return s.p
    def readinto(s,b):
        n=min(len(b),s.n-s.p)
        if n<=0:return 0
        d=g(s.u,{'Range':f'bytes={s.p}-{s.p+n-1}'});b[:n]=d;s.p+=n;return n
def job(k):
    f=pq.ParquetFile(io.BufferedReader(R(B+k[0],k[1]),1<<20));md=f.metadata;ix={md.schema.column(i).path:i for i in range(md.num_columns)};hit=[]
    for r in range(md.num_row_groups):
        rg=md.row_group(r);s=lambda c:rg.column(ix['bbox.'+c]).statistics
        if s('xmin').min<=-70.6 and s('xmax').max>=-73.4 and s('ymin').min<=11.9 and s('ymax').max>=8.3:hit.append(r)
    out=[]
    for r in hit:
        t=f.read_row_group(r,columns=['country','region','subtype','class','names','bbox'])
        rows=t.to_pylist();sel=[i for i,q in enumerate(rows) if q['country']=='VE' and q['region']=='VE-V']
        if sel:
            geo=f.read_row_group(r,columns=['geometry']).column(0)
            for i in sel:out.append((rows[i]['subtype'],rows[i]['class'],rows[i]['names']['primary'],shapely.from_wkb(geo[i].as_py())))
    return len(hit),out
a=time.time();O=[]
with cf.ThreadPoolExecutor(8) as p:
    for h,o in p.map(job,K):O+=o
print(round(time.time()-a),'s')
for s,c,n,q in sorted(O,key=lambda z:z[:3]):print(s,c,n,round(q.area,3),len(shapely.get_coordinates(q)))
json.dump([[s,c,n,shapely.geometry.mapping(q)] for s,c,n,q in O],open('zulia.json','w'))
