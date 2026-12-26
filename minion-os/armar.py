#!/usr/bin/env python3
"""Une src/ en un solo index.html que se puede descargar y abrir sin instalar nada."""
from pathlib import Path
s = Path(__file__).parent / 'src'
h = (s / 'plantilla.html').read_text(encoding='utf-8')
for marca, f in (('CSS', 'estilo.css'), ('LOGICA', 'logica.js'), ('DATOS', 'datos.js'), ('FIN', 'finanzas.js'), ('USR', 'usuarios.js'), ('REP', 'reparto.js'), ('APP', 'app.js'), ('XLSX', 'xlsx.full.min.js')):
    t = (s / f).read_text(encoding='utf-8')
    assert '</script' not in t.lower(), f + ' cerraría la etiqueta script'
    h = h.replace(f'/*{marca}*/', t, 1)
(s.parent / 'index.html').write_text(h, encoding='utf-8')
print('index.html listo,', len(h) // 1024, 'KB')
