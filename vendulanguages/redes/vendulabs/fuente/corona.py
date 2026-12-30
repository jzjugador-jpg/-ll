import math
C,A,Cd,Ad,V='#F2604A','#FFC145','#C9402F','#E59A12','#2B0F1A'
CRE='#FFF9EF'
def tr(p,s,dx,dy,a=0,o=(0,0)):
    c,n=math.cos(math.radians(a)),math.sin(math.radians(a)); return [((x-o[0])*s*c-(y-o[1])*s*n+dx,(x-o[0])*s*n+(y-o[1])*s*c+dy) for x,y in p]
yb=171.4; xr=126+(176-yb)*.421
V3=[([(35.3,84),(91.3,84),(100,105),(72,yb)],C),([(91.3,84),(100,105),(72,yb)],Cd),([(139,12),(195,12),(xr,yb),(72,yb)],A)]
def corona(c1,c2):
    return [([(12,48),(62,90),(100,8),(138,90),(188,48),(174,182),(26,182)],c1),([(100,8),(138,90),(188,48),(174,182),(100,182)],c2)]
F={}
F['0']=V3
# la V es la corona: brazos con punta y la punta del medio detrás
F['A']=[([(100,16),(58,112),(86,172),(142,96)],Ad),([(10,54),(80,112),(100,142),(84,176),(46,176)],C),([(80,112),(100,142),(84,176)],Cd),([(190,34),(154,176),(84,176),(116,104)],A)]
F['A2']=[([(100,16),(52,110),(84,172),(146,92)],Ad),([(10,54),(84,176),(46,176)],C),([(10,54),(84,176),(100,150)],Cd),([(190,34),(154,176),(84,176)],A)]
F['B']=corona(A,'#F6AE2D')+[(tr(q,.47,101,133,0,(115,92)),{C:'#F2604A',Cd:'#A92B20',A:'#DD3F2E'}[c]) for q,c in V3]
F['A']=F.pop('A2')
F['V']=[(q,{C:'#F2604A',Cd:'#A92B20',A:'#DD3F2E'}[c]) for q,c in V3]
def svg(k):
    P=[p for q,_ in F[k] for p in q]; x0,x1=min(p[0] for p in P)-4,max(p[0] for p in P)+4; y0,y1=min(p[1] for p in P)-4,max(p[1] for p in P)+4
    m=max(x1-x0,y1-y0); return f'<svg viewBox="{(x0+x1-m)/2:.1f} {(y0+y1-m)/2:.1f} {m:.1f} {m:.1f}">'+''.join(f'<polygon points="{" ".join(f"{x:.1f},{y:.1f}" for x,y in p)}" fill="{c}" stroke="{c}" stroke-width="{3 if i or True else 5}" stroke-linejoin="round"/>' for i,(p,c) in enumerate(F[k]))+'</svg>'
