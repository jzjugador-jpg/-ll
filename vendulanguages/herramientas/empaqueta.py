"""Hace los iconos y sw.js (lo que se guarda para jugar sin internet). Ejecutar después de cambiar dibujos, voces o código.
Las frases con tu nombre se guardan al oírlas (son una por nombre). Al instalarse guarda lo común; lo de cada curso se guarda cuando el alumno lo elige. Los dibujos que usa cada curso se buscan por su nombre en el código.
Con --lista dice qué dibujos no usa nadie."""
import hashlib, json, os, re, sys; from pathlib import Path; from PIL import Image
R = Path(__file__).resolve().parent.parent; CUR = [d.name for d in sorted((R / 'cursos').iterdir()) if (d / 'clases.js').exists()]
def icono(quien, col, sale):
    i = Image.new('RGBA', (512, 512), col); d = Image.open(R / f'img/{quien}.webp').convert('RGBA'); d = d.crop(d.getbbox()); d.thumbnail((430, 430)); i.paste(d, ((512 - d.width) // 2, 512 - d.height - 20), d); i.convert('RGB').save(R / f'img/{sale}.png', optimize=True)
icono('dot', '#E8492F', 'icono')
lee = lambda f: (R / f).read_text(); pal = lambda s: set(re.findall(r'[A-Za-z0-9_]+', s)); MOTOR = [f.name for f in sorted((R / 'js').iterdir())]
SOLO = {'portada.jpg', 'portada_es.jpg', 'icono_es.png'}                                                        # solo las usan las redes al compartir el enlace
comun = pal(''.join(lee(f'js/{m}') for m in MOTOR if m != 'dibujos.js') + lee('css/estilo.css') + lee('index.html')); vista = pal(lee('cursos/inicio.js') + lee('cursos/temas.js')); suyo = {k: pal(lee(f'cursos/{k}/clases.js') + (lee('cursos/pasos.js') if k == 'en' else '')) for k in CUR}
def nombres(f):
    s = re.sub(r'-[bwp]$', '', f.rsplit('.', 1)[0]); m = re.match(r'^a_(.+)_[hjsn]$', s)
    if m: return {m[1]}
    return {s, s[2:]} if s.startswith('f_') else {s}
IMG = [f for f in sorted(os.listdir(R / 'img')) if f not in SOLO]
base = [f for f in IMG if nombres(f) & comun or f.rsplit('.', 1)[0] in vista or f.startswith('f_') and f[2:-5] in vista]; de = {k: [f for f in IMG if nombres(f) & suyo[k]] for k in CUR}
VOZ = [f'voz/{f.name}' for f in sorted((R / 'voz').iterdir())]
NUC = ['./', 'index.html', 'manifest.webmanifest'] + [f'css/{f.name}' for f in sorted((R / 'css').iterdir())] + [f'fuentes/{f.name}' for f in sorted((R / 'fuentes').iterdir()) if f.suffix == '.woff2' and f.name in lee('css/estilo.css')] + [f'js/{m}' for m in MOTOR] + ['cursos/temas.js', 'cursos/pasos.js', 'cursos/inicio.js'] + VOZ + ['img/' + f for f in base]
import subprocess, tempfile; from voces import clave
with tempfile.TemporaryDirectory() as t_: subprocess.run(['node', str(R / 'herramientas/revisa.mjs'), 'lineas', t_ + '/l.json'], check=True, stdout=subprocess.DEVNULL); GUIA = {l['dir'] + clave(l['q'], l['t']) + '.mp3': l['leng'] for l in json.load(open(t_ + '/l.json')) if l.get('g') or l['q'] == 'narra'}
F = {k: [f'cursos/{k}/{f.relative_to(R / "cursos" / k).as_posix()}' for f in sorted((R / f'cursos/{k}').rglob('*')) if f.is_file() and f.name != 'otro.js' and not re.search(r'_[a-z]+\.mp3$', f.name)] + ['img/' + f for f in de[k] if f not in base] for k in CUR}
F = {**{k: [f for f in F[k] if f not in GUIA] for k in CUR}, **{f'{k}-{u}': [f for f in F[k] if GUIA.get(f) == u] + ([f'cursos/{k}/otro.js'] if u != ('en' if k == 'es' else 'es') else []) for k in CUR for u in ('es', 'en')}}; PARTES = list(F)
def suma(L): return hashlib.md5(b''.join((R / f).read_bytes() for f in L if f != './')).hexdigest()[:10]
j = lambda x: json.dumps(x, separators=(',', ':'), ensure_ascii=False)
(R / 'sw.js').write_text(f"""/* Generado por herramientas/empaqueta.py. Guarda lo común al instalarse y cada curso cuando se elige. */
const V = {j({'nucleo': 'vendu-' + suma(NUC), **{k: f'vendu-{k}-{suma(F[k])}' for k in PARTES}})}, F = {j({'nucleo': NUC, **F})};
const VIVAS = Object.values(V), baja = async k => {{ const c = await caches.open(V[k]), hay = new Set((await c.keys()).map(r => r.url)), L = F[k].filter(f => !hay.has(new URL(f, location).href)); for (let i = 0; i < L.length; i += 12) await Promise.all(L.slice(i, i + 12).map(async f => {{ const r = await fetch(f, {{ cache: 'no-cache' }}); if (r.ok) await c.put(f, r); }}).map(p => p.catch(() => {{ }}))); }};
self.addEventListener('install', e => e.waitUntil(baja('nucleo').then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {{ for (const k of await caches.keys()) if (/^vendu(ES)?-/.test(k) && !VIVAS.includes(k)) await caches.delete(k); await self.clients.claim(); }})()));
self.addEventListener('message', e => {{ for (const k of [].concat(e.data?.curso || [])) if (F[k] && k !== 'nucleo') e.waitUntil(baja(k)); }});
/* Safari pide los sonidos por trozos: se corta el trozo del archivo guardado */
self.addEventListener('fetch', e => {{ if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith((async () => {{ let r; for (const n of VIVAS) if (r = await (await caches.open(n)).match(e.request.url.split('#')[0], {{ ignoreSearch: true }})) break; if (!r && /voz.*_[a-z]+\\.mp3$/.test(e.request.url)) {{ r = await fetch(e.request.url); if (!r.ok) return r; const c = r.clone(); e.waitUntil(caches.open(V.nucleo).then(x => x.put(e.request.url, c))); }} if (!r) return fetch(e.request); const g = /bytes=(\\d+)-(\\d*)/.exec(e.request.headers.get('range') || ''); if (!g) return r; const b = await r.arrayBuffer(), a = +g[1], z = Math.min(g[2] ? +g[2] : b.byteLength - 1, b.byteLength - 1); return new Response(b.slice(a, z + 1), {{ status: 206, headers: {{ 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${{a}}-${{z}}/${{b.byteLength}}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' }} }}); }})()); }});
""")
kb = lambda L: sum((R / f).stat().st_size for f in L if f != './') // 1024
print('común', len(NUC), kb(NUC), 'KB', *[f'· {k} {len(F[k])} {kb(F[k])} KB' for k in PARTES])
if '--lista' in sys.argv: print('nadie usa:', ' '.join(f for f in IMG if f not in base and not any(f in de[k] for k in CUR)))
