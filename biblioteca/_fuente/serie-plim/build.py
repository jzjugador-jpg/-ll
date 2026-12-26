"""Construye las clases 3 y 4 de Plim (ruta «Te lo describo»).
Uso:  python3 build.py cfg3.json   (o cfg4.json)
Monta: CSS y núcleo JS de la clase 1 (leídos de clases/) + CSS y ayudantes de color de la clase 2
(a_body.html, a_js.js) + motor de personas (personas.js/.css) + navegación (nav.js, shell_body.html)
+ las actividades de cada clase (plim3.js, plim4.js)."""
import re, sys, json
import os
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI)
LIB = '../../clases/'
c1 = open(LIB + 'clase-cuerpo-plim-cambia-de-forma.html').read()
css1 = c1.split('<style>', 1)[1].split('</style>', 1)[0]
core = c1.split('"use strict";', 1)[1].split('/* caras pequeñas de Plim en los bocadillos */', 1)[0]
body2 = open('a_body.html').read().split('</style>', 1)[0]
js2 = open('a_js.js').read().split('\n')
i0 = next(i for i, l in enumerate(js2) if l.startswith('const COL = {'))
i1 = next(i for i, l in enumerate(js2) if l.startswith('const igualCol'))
helpers = '\n'.join(js2[i0:i1 + 1])
def build(cfg):
    head = open(cfg['head']).read()
    shell = open('shell_body.html').read()
    for k, v in cfg['ph'].items(): shell = shell.replace('{{' + k + '}}', v)
    assert '{{' not in shell, re.findall(r'\{\{\w+\}\}', shell)
    out = (head + css1 + '\n/* ═══ clase 2 ═══ */' + body2 + open('personas.css').read() + (open(cfg['css_file']).read() if cfg.get('css_file') else cfg.get('css', '')) + shell +
           core + '\n/* ═══ clase 2: colores ═══ */\n' + helpers + '\n' + open('personas.js').read() + open(cfg['js']).read() +
           open('nav.js').read() + '\n})();\n</script>\n</body>\n</html>\n')
    open(cfg['out'], 'w').write(out); print(cfg['out'], len(out))
if __name__ == '__main__':
    build(json.load(open(sys.argv[1])))
