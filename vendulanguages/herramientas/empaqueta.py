"""Hace los iconos y sw.js (lo que se guarda para jugar sin internet). Ejecutar después de cambiar dibujos, voces o código.
Al instalarse guarda lo común; lo de cada curso se guarda cuando el alumno lo elige. Los dibujos que usa cada curso se buscan por su nombre en el código.
Con --lista dice qué dibujos no usa nadie."""
import hashlib, json, os, re, sys; from pathlib import Path; from PIL import Image
R = Path(__file__).resolve().parent.parent; CUR = [d.name for d in sorted((R / 'cursos').iterdir()) if (d / 'historia.js').exists()]
def icono(quien, col, sale):
    i = Image.new('RGBA', (512, 512), col); d = Image.open(R / f'img/{quien}.webp').convert('RGBA'); d = d.crop(d.getbbox()); d.thumbnail((430, 430)); i.paste(d, ((512 - d.width) // 2, 512 - d.height - 20), d); i.convert('RGB').save(R / f'img/{sale}.png', optimize=True)
icono('dot', '#E8492F', 'icono')
lee = lambda f: (R / f).read_text(); pal = lambda s: set(re.findall(r'[A-Za-z0-9_]+', s)); MOTOR = [f.name for f in sorted((R / 'js').iterdir())]
SOLO = {'portada.jpg', 'portada_es.jpg', 'icono_es.png'}                                                        # solo las usan las redes al compartir el enlace
comun = pal('\n'.join(l for m in MOTOR for l in lee(f'js/{m}').split('\n') if 'CON_B' not in l)); suyo = {k: pal(''.join(lee(f'cursos/{k}/{f.name}') for f in (R / f'cursos/{k}').glob('*.js'))) for k in CUR}
def nombres(f):
    s = re.sub(r'-[bwp]$', '', f.rsplit('.', 1)[0]); m = re.match(r'^a_(.+)_[hjsn]$', s)
    if m: return {m[1]}
    m = re.match(r'^mapa_(en|es|fr|ja)\d$', s)
    if m: return {'mapa_' + m[1]}
    if s.startswith('l_'): return {re.sub(r'_f$', '', s)}   # el lugar y su capa de delante
    m = re.match(r'^(c|f|p|s|yo)_(.+)$', s); return {s, *([m[2], m[2].split('_')[0]] if m and m[1] == 'c' else [m[2]] if m else [])}
IMG = [f for f in sorted(os.listdir(R / 'img')) if f not in SOLO]
# lo que sale en la entrada (antes de elegir idioma) y lo que usa la mímica en cualquier curso
INI = set(re.findall(r"[wof]: '(\w+)'", lee('js/entrada.js'))) | {'f_blanco'}; MIMA = pal(lee('js/mimica.js'))
de = {k: [f for f in IMG if nombres(f) & {*suyo[k], 'mapa_' + k} or re.sub(r'\.webp$', '', f) in MIMA] for k in CUR}
enun = lambda f: f == 'icono.png' or f.startswith('n_') or re.sub(r'\.webp$', '', f) in INI or (nombres(f) & comun and not any(f in de[k] for k in CUR)); base = [f for f in IMG if enun(f)]
NUC = ['./', 'index.html', 'manifest.webmanifest'] + [f'css/{f.name}' for f in sorted((R / 'css').iterdir())] + [f'fuentes/{f.name}' for f in sorted((R / 'fuentes').iterdir()) if f.suffix == '.woff2'] + [f'js/{m}' for m in MOTOR] + ['img/' + f for f in base]
F = {k: [f'cursos/{k}/{f.relative_to(R / "cursos" / k).as_posix()}' for f in sorted((R / f'cursos/{k}').rglob('*')) if f.is_file()] + ['img/' + f for f in de[k] if f not in base] for k in CUR}
def suma(L): return hashlib.md5(b''.join((R / f).read_bytes() for f in L if f != './')).hexdigest()[:10]
j = lambda x: json.dumps(x, separators=(',', ':'), ensure_ascii=False)
(R / 'sw.js').write_text(f"""/* Generado por herramientas/empaqueta.py. Guarda lo común al instalarse y cada curso cuando se elige. */
const V = {j({'nucleo': 'vendu-' + suma(NUC), **{k: f'vendu-{k}-{suma(F[k])}' for k in CUR}})}, F = {j({'nucleo': NUC, **F})};
const VIVAS = Object.values(V), baja = async k => {{ const c = await caches.open(V[k]), hay = new Set((await c.keys()).map(r => r.url)), L = F[k].filter(f => !hay.has(new URL(f, location).href)); for (let i = 0; i < L.length; i += 12) await Promise.all(L.slice(i, i + 12).map(async f => {{ const r = await fetch(f, {{ cache: 'no-cache' }}); if (r.ok) await c.put(f, r); }}).map(p => p.catch(() => {{ }}))); }};
self.addEventListener('install', e => e.waitUntil(baja('nucleo').then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {{ for (const k of await caches.keys()) if (/^vendu(ES)?-/.test(k) && !VIVAS.includes(k)) await caches.delete(k); await self.clients.claim(); }})()));
self.addEventListener('message', e => {{ if (F[e.data?.curso] && e.data.curso !== 'nucleo') e.waitUntil(baja(e.data.curso)); }});
/* Safari pide los sonidos por trozos: se corta el trozo del archivo guardado */
self.addEventListener('fetch', e => {{ if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith((async () => {{ let r; for (const n of VIVAS) if (r = await (await caches.open(n)).match(e.request.url.split('#')[0], {{ ignoreSearch: true }})) break; if (!r) return fetch(e.request); const g = /bytes=(\\d+)-(\\d*)/.exec(e.request.headers.get('range') || ''); if (!g) return r; const b = await r.arrayBuffer(), a = +g[1], z = Math.min(g[2] ? +g[2] : b.byteLength - 1, b.byteLength - 1); return new Response(b.slice(a, z + 1), {{ status: 206, headers: {{ 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${{a}}-${{z}}/${{b.byteLength}}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' }} }}); }})()); }});
""")
kb = lambda L: sum((R / f).stat().st_size for f in L if f != './') // 1024
print('común', len(NUC), kb(NUC), 'KB', *[f'· {k} {len(F[k])} {kb(F[k])} KB' for k in CUR])
if '--lista' in sys.argv: print('nadie usa:', ' '.join(f for f in IMG if f not in base and not any(f in de[k] for k in CUR)))
