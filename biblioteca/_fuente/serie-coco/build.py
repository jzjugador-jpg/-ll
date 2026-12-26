"""Ensambla una clase de la serie Coco.  Uso (desde esta carpeta):
    python3 build.py cfg_premios.json ../../clases/clase-comparar-2-los-premios-de-la-selva.html
El CSS sale de la clase 1, para que toda la serie se vea igual."""
import sys,json,os
AQUI=os.path.dirname(os.path.abspath(__file__))
LIB=os.path.join(AQUI,'..','..','clases','clase-comparar-la-expedicion-de-coco.html')
src=open(LIB).read()
css1=src.split('<style>',1)[1].split('</style>',1)[0]
shell=open(os.path.join(AQUI,'shell.html')).read(); core=open(os.path.join(AQUI,'core.js')).read()
def build(cfg, out):
    h=shell
    for k,v in cfg.items(): h=h.replace('{{'+k+'}}', v)
    h=h.replace('{{CSS_CLASE1}}', css1).replace('{{CORE}}', core)
    assert '{{' not in h, [l for l in h.split('\n') if '{{' in l][:3]
    open(out,'w').write(h); print('ok', out, len(h))
if __name__=='__main__':
    cfg=json.load(open(sys.argv[1])); 
    for k in ('CSS_CLASE','JS_CLASE'):
        if cfg[k].endswith(('.css','.js')): cfg[k]=open(os.path.join(AQUI,cfg[k])).read()
    build(cfg, sys.argv[2])
