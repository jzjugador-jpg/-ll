"""Hace una copia de prueba de un idioma en unas pocas páginas, para enseñarla sin publicarla. python3 vista.py CARPETA [en]
Sale index.html (con estilos y código dentro) y paquetes con dibujos y voces: a.json lo del comienzo y la clase 1; b1.json, b2.json… lo demás, que baja mientras juegas."""
import base64, json, re, subprocess, sys; from pathlib import Path
R = Path(__file__).resolve().parent.parent; out = Path(sys.argv[1]); c = sys.argv[2] if len(sys.argv) > 2 else 'en'; out.mkdir(parents=True, exist_ok=True); lee = lambda f: (R / f).read_text()
b64 = lambda f: base64.b64encode((R / f).read_bytes()).decode(); mime = {'webp': 'image/webp', 'png': 'image/png', 'jpg': 'image/jpeg', 'mp4': 'video/mp4', 'mp3': 'audio/mpeg', 'woff2': 'font/woff2'}
sw = lee('sw.js'); F = json.JSONDecoder().raw_decode(sw[sw.index('F = {') + 4:])[0]; T = [f for f in F['nucleo'] + F[c] if f.rsplit('.', 1)[-1] in ('webp', 'png', 'mp4', 'mp3')]
html = lee('index.html'); css = '\n'.join(re.sub(r'url\((\.\./[^)]+)\)', lambda m: f"url(data:{mime[m[1].rsplit('.', 1)[-1]]};base64,{b64(m[1][3:])})", lee(f)) for f in re.findall(r'href="(css/[^"]+)"', html))
# el código, en el mismo orden en que lo carga js/cursos.js
cur = lee('js/cursos.js'); orden = [f'cursos/{c}/{f}.js' for f in ['lengua', *(['textos'] if c == 'es' else [])]] + ['js/gramatica.js'] + [f'cursos/{c}/{f}.js' for f in ['escenas', 'historia', 'guion', *(['lugar'] if (R / f'cursos/{c}/lugar.js').exists() else [])]] + [f'js/{f}.js' for f in re.search(r"\.\.\.\[([^\]]+)\]\.map\(m\)", cur)[1].replace("'", '').split(', ')] + [f'cursos/{c}/propio.js', 'js/menu.js', 'js/lugar.js', 'js/app.js']
usa = set(re.findall(r'[A-Za-z0-9_-]+', ' '.join(lee(f) for f in ('js/entrada.js', 'js/cursos.js', 'js/lugar.js', f'cursos/{c}/lugar.js')))); K1 = {l['k'] + '.mp3' for l in json.loads(subprocess.run(['node', 'lineas.js', c, '1'], cwd=R / 'herramientas', capture_output=True, text=True, check=True).stdout)}
h1 = lee(f'cursos/{c}/historia.js'); i1 = h1.index('/* 2'); j1 = h1.index('PROLOGO'); usa |= set(re.findall(r'[A-Za-z0-9_-]+', h1[:i1] + h1[j1:j1 + 3000] + lee(f'cursos/{c}/guion.js')[:9000]))
def ya(f):
    n = f.rsplit('/', 1)[-1]; s = n.rsplit('.', 1)[0]
    if n.endswith('.mp3'): return n in K1
    return s in usa or any(re.sub(r'^(a|c|f|p|s|yo|l)_', '', s).startswith(u) for u in usa if len(u) > 2 and u in ('dot', 'walt', 'horse', 'moon', 'sandwich', 'chicken', 'key', 'sun', 'hat', 'coffee', 'yo', 'june', 'earl', 'l_diner', 'diner'))
A = [f for f in T if ya(f)]; B = [f for f in T if f not in A]; peso = lambda L: round(sum((R / f).stat().st_size for f in L) / 1e6, 1)
(out / 'a.json').write_text(json.dumps({f: b64(f) for f in A})); n = 0; grupo = []
def suelta():
    global n, grupo
    if grupo: n += 1; (out / f'b{n}.json').write_text(json.dumps({f: b64(f) for f in grupo})); grupo = []
for f in B:
    grupo.append(f)
    if peso(grupo) > 5: suelta()
suelta()
arr = f"""
/* copia de prueba: los dibujos y las voces vienen en a.json, b1.json… y se convierten aquí en archivos */
const PAQ = {{}}, YA = {{}}, MIME = {json.dumps(mime)};
window.RUTA = u => YA[u] ||= PAQ[u] ? (() => {{ const s = atob(PAQ[u]), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); delete PAQ[u]; return URL.createObjectURL(new Blob([b], {{ type: MIME[u.split('.').pop()] }})); }})() : undefined;
const trae = async (f, ve) => {{ const r = await fetch(f); if (!r.ok) throw f; const t = ve ? await (async () => {{ const g = r.body.getReader(), d = new TextDecoder(); let s = '', n = 0; for (;;) {{ const {{ done, value }} = await g.read(); if (done) return s; n += value.length; s += d.decode(value, {{ stream: true }}); ve(n); }} }})() : await r.text(); Object.assign(PAQ, JSON.parse(t)); }};
"""
cod = lambda L: '\n'.join(re.sub(r"^if \(typeof module !== 'undefined'\).*$", '', lee(f), flags=re.M) for f in L)
ent = lee('js/entrada.js'); ent = ent.replace('src="img/${m.w}.webp"', 'src="${RUTA(`img/${m.w}.webp`)}"').replace('src="img/${m.o}.webp"', 'src="${RUTA(`img/${m.o}.webp`)}"').replace('.src = `img/${n}.webp`', '.src = RUTA(`img/${n}.webp`)').replace('`url(img/${m.f}.webp)`', '`url(${RUTA(`img/${m.f}.webp`)})`').replace('A_.src = `cursos/${k}/voz/${m.v}.mp3`', 'A_.src = RUTA(`cursos/${k}/voz/${m.v}.mp3`) || ""')
assert ent.count('RUTA(') == 5, ent.count('RUTA(')
cu = cur[:cur.index("  /* async = false")] + '}\n' + cur[cur.index('/* «cod»'):cur.index('const idiomas')] + "const idiomas = ahora => entrada({ ahora, elige: (id, cod) => { if (id !== IDC) { alert_('En esta copia de prueba solo está el inglés.'); return; } eligeEntrada(id, cod); } });\nconst alert_ = t => { const e = document.createElement('p'); e.textContent = t; e.style.cssText = 'position:fixed;z-index:99;left:16px;right:16px;bottom:24px;margin:auto;max-width:420px;background:#FFF3DF;color:#16262B;border-radius:16px;padding:16px;font-weight:700;font-size:18px;text-align:center'; document.body.append(e); setTimeout(() => e.remove(), 3500); };\nconst baja_ = () => { };\n"
voces = [f'cursos/{k}/voz/{v}.mp3' for k, v in re.findall(r"(\w\w): \{[^}]*?v: '(\w+)'", ent)]
extra = {f: b64(f) for f in voces if (R / f).exists() and f not in A}; d = json.loads((out / 'a.json').read_text()); d.update(extra); (out / 'a.json').write_text(json.dumps(d)); tam = (out / 'a.json').stat().st_size
cab = html[:html.index('<link rel="manifest"')]; cab = re.sub(r'<meta property=.*?\n', '\n', cab).replace('<title>VenduLanguages</title>', '<title>VenduLanguages, copia de prueba</title>'); cab = re.sub(r'(claude:search" content=")[^"]*', r'\1Copia de prueba de un juego para aprender un idioma desde cero, pensada para el teléfono. Mientes en tu currículum, te contratan de intérprete y llegas a un restaurante de carretera donde lo que dices se cumple. Trae el comienzo nuevo, el restaurante que se recorre con el dedo, el celular con mensajes y la clase 1, con personajes 3D y voces.', cab); cue = html[html.index('<body>'):html.index('<script src="js/entrada.js">')]
pag = f"""{cab}<style>
{css}
#carga_{{position:fixed;inset:0;z-index:98;background:#0B2B33;color:#FFF3DF;display:grid;place-content:center;gap:14px;text-align:center;font:600 19px/1.3 Atk,system-ui,sans-serif;padding:24px}}#carga_ i{{display:block;width:240px;height:10px;border-radius:9px;margin:auto;background:linear-gradient(90deg,#FFC245 var(--p,0%),#ffffff22 var(--p,0%))}}
</style>
</head>
{cue}<div id="carga_"><p>Encendiendo el letrero…</p><i></i></div>
<script>
{arr}
{ent}
{cu}
window.IDC_ = '{c}'; carga_('{c}');
(async () => {{ const C = document.querySelector('#carga_'); try {{ await trae('a.json', n => C.querySelector('i').style.setProperty('--p', Math.min(100, 100 * n / {tam}) + '%')); }} catch {{ C.querySelector('p').textContent = 'No cargó. Revisa tu internet y vuelve a abrir la página.'; return; }}
  const s = document.createElement('script'); s.textContent = document.querySelector('#codigo').textContent; document.body.append(s); C.remove(); for (let i = 1; i <= {n}; i++) await trae(`b${{i}}.json`).catch(() => {{ }}); }})();
</script>
<script type="text/plain" id="codigo">
{cod(orden).replace('</script', '<\\/script')}
</script>
</body>
</html>
"""
(out / 'index.html').write_text(pag); print('a.json', len(A), peso(A), 'MB ·', n, 'paquetes más', len(B), peso(B), 'MB · página', len(pag) // 1024, 'KB')
