import sys,os
H='/home/user/-ll/vendulanguages/herramientas'; sys.path.insert(0,H); sys.dont_write_bytecode=True
import cine; from cine import *
# salida escena fotograma ancho alto spp  camy camz tgtz
out,n,i,w,h,spp,cy,cz,tz=sys.argv[1],sys.argv[2],*map(int,sys.argv[3:7]),*map(float,sys.argv[7:10])
cls,tot,dec,col,fz=A[n]; sc,c=F.prepara('cine',dec,(0,-3.6,2.2),(0,1,2),34,col,fz,res=480,spp=spp)
sc.render.resolution_x,sc.render.resolution_y=w,h; sc.render.image_settings.file_format='PNG'; s=cls(); s.mueve(i,c)
if 'luz' in sys.argv: ESC.luzp(-1.2,-1.5,3.2,60,(.45,.65,1),1.2)
x=0
if 'walt' in sys.argv: s.w.pose(k='-w',al=70,ar=70,ab=30,gorro=.12,ry=-4)
if 'pollo' in sys.argv: s.g.pose(k='-b',ry=5,hz=-10,sz=1.03)
if 'mira' in sys.argv: s.o.pose(k='',ry=0,al=0,ar=0,ab=10)
if 'limpio' in sys.argv:
    for o,r in s.pt: o.hide_render=o.hide_render or abs(o.location.x)<1.0
if 'noche' in sys.argv:
    for m in bpy.data.materials:
        n=m.use_nodes and m.node_tree.nodes.get('Principled BSDF')
        if n and n.inputs['Emission Strength'].default_value>.3: n.inputs['Emission Strength'].default_value*=.02
    s.y.pose(k='-w',al=60,ar=60,ab=30,hz=5); s.wa.pose(k='-w',al=100,ar=100,ab=-10); s.d.pose(k='-w',al=100,ab=-10); s.p.data.energy=0
    ESC.luzp(-1.6,-2.2,3.4,150,(.5,.7,1),1.5); ESC.luzp(2.2,3.4,3.6,90,(.35,.55,1),.6)
camara(c,(0,cy,cz),(0,1,tz)); sc.render.filepath=out; bpy.ops.render.render(write_still=True)
