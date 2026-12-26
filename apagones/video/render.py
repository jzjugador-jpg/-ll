import sys,time,os,json;sys.path.insert(0,'/tmp/claude-0/s/133035805680/scratchpad/vid')
from scene import *
k,n,w,h,sp,lim=map(int,sys.argv[1:7]);setup('CYCLES',w,h,sp);sc.render.threads_mode='FIXED';sc.render.threads=4//n
c=0;a=time.time()
for f in range(k,FPS*DUR,n):
    p=f'{V}fr/{f:04d}.png'
    m=setf(f);json.dump(m,open(f'{V}fr/{f:04d}.json','w'))
    if os.path.exists(p):continue
    sc.render.filepath=V+f'fr/tmp{k}.png';bpy.ops.render.render(write_still=True);os.replace(V+f'fr/tmp{k}.png',p);c+=1
    if c%40==0 or c==lim:print('LISTO',k,c,round((time.time()-a)/c,2),flush=True)
    if c==lim:break
