"""Uso: python3 build.py cfg2.json (o cfg3.json).
lalo1.css y lalo_core.js son el CSS y el núcleo JS copiados de la clase 1 (clase-cara-lalo-pinta-la-nariz.html).
Monta una clase de la serie Lalo: cabecera + CSS de la clase 1 + CSS propio + armazón + núcleo de la clase 1 + clase + navegación."""
import json, os, re, sys
AQUI = os.path.dirname(os.path.abspath(__file__)); os.chdir(AQUI)
def build(cfg):
    shell = open('lalo_shell.html').read()
    for k, v in cfg['ph'].items(): shell = shell.replace('{{' + k + '}}', v)
    assert '{{' not in shell, re.findall(r'\{\{\w+\}\}', shell)
    out = (open(cfg['head']).read() + open('lalo1.css').read() + '\n/* ═══ esta clase ═══ */\n' + open(cfg['css']).read() + shell +
           open('lalo_core.js').read() + open(cfg['js']).read() + open('lalo_nav.js').read() + '\n})();\n</script>\n</body>\n</html>\n')
    open(cfg['out'], 'w').write(out); print(cfg['out'], len(out))
if __name__ == '__main__':
    build(json.load(open(sys.argv[1])))
