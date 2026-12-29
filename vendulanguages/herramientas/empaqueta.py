"""Hace los iconos y los dos sw.js (la lista de archivos que cada juego guarda para jugar sin internet). Ejecutar después de cambiar dibujos, voces o código.
Cada juego guarda solo los dibujos que usa: se buscan sus nombres en el código. Con --lista dice cuáles deja fuera cada uno."""
import hashlib, json, os, re, sys; from pathlib import Path; from PIL import Image
R = Path(__file__).resolve().parent.parent
def icono(quien, col, sale):
    i = Image.new('RGBA', (512, 512), col); d = Image.open(R / f'img/{quien}.webp').convert('RGBA'); d = d.crop(d.getbbox()); d.thumbnail((430, 430)); i.paste(d, ((512 - d.width) // 2, 512 - d.height - 20), d); i.convert('RGB').save(R / f'img/{sale}.png', optimize=True)
icono('dot', '#E8492F', 'icono'); icono('arepa', '#1F6F9A', 'icono_es')
MOTOR = ['gramatica', 'motor', 'cine', 'musica', 'juegos', 'metaforas', 'juegos2', 'app']; lee = lambda f: (R / f).read_text(); pal = lambda s: set(re.findall(r'[A-Za-z0-9_]+', s))
comun = pal('\n'.join(l for m in MOTOR for l in lee(f'js/{m}.js').split('\n') if 'CON_B' not in l)); PROPIOS = {'en': ['js/lengua.js', 'js/historia.js', 'js/propio.js', 'index.html', 'manifest.webmanifest'], 'es': ['espanol/js/lengua.js', 'espanol/js/historia.js', 'espanol/js/propio.js', 'espanol/index.html', 'espanol/manifest.webmanifest']}
suyo = {k: pal(''.join(map(lee, v))) for k, v in PROPIOS.items()}; gente = {'en': {'dot', 'walt', 'june', 'earl', 'vera', 'otis', 'kevin', 'horse', 'moon', 'sandwich', 'breakfast', 'gallina', 'portero'}, 'es': {'chela', 'wilmer', 'aurora', 'nelson', 'marisol', 'tito', 'pancho', 'avila', 'mar', 'arepa', 'chiguire', 'guacamaya', 'burro', 'mango', 'greca'}}
def nombres(f):
    s = re.sub(r'-[bwp]$', '', f.rsplit('.', 1)[0]); m = re.match(r'^a_(.+)_[hjsn]$', s)
    if m: return {m[1]}
    m = re.match(r'^(c|f|p|s|yo)_(.+)$', s); return {s, *([m[2], m[2].split('_')[0]] if m and m[1] == 'c' else [m[2]] if m else [])}
def usa(k, f):
    otro = 'es' if k == 'en' else 'en'; n = nombres(f); t = (comun - gente[otro]) | (suyo[k] - (gente[otro] - gente[k] if not n & gente[k] else set())); q = {'poster.webp', 'portada.jpg', 'icono.png'} if k == 'en' else {'cartel.webp', 'portada_es.jpg', 'icono_es.png'}
    if f in ('portada.jpg', 'portada_es.jpg'): return False                    # solo la usan las redes al compartir el enlace
    if f in ('poster.webp', 'cartel.webp', 'icono.png', 'icono_es.png'): return f in q
    if k == 'en' and f in ('f_arepera.webp',): return False
    return bool(n & t)
def sw(k):
    D = R / ('espanol' if k == 'es' else ''); a = '../' if k == 'es' else ''; propias = [f'{c}/{f.name}' for c in ('js', 'voz') for f in sorted((D / c).iterdir()) if f.is_file()]; img = [f for f in sorted(os.listdir(R / 'img')) if usa(k, f)]
    comunes = [f'css/{f.name}' for f in sorted((R / 'css').iterdir())] + [f'fuentes/{f.name}' for f in sorted((R / 'fuentes').iterdir()) if f.suffix == '.woff2'] + ['img/' + f for f in img] + ([f'js/{m}.js' for m in MOTOR] if k == 'es' else [])
    F = ['index.html', 'manifest.webmanifest'] + propias + [a + f for f in comunes]; h = hashlib.md5(b''.join((D / f).read_bytes() for f in F)).hexdigest()[:10]; P = 'venduES-' if k == 'es' else 'vendu-'
    (D / 'sw.js').write_text(f"""/* Generado por herramientas/empaqueta.py. Guarda todo para jugar sin internet. */
const V = '{P}{h}', F = {json.dumps(['./'] + F, separators=(',', ':'), ensure_ascii=False)};
self.addEventListener('install', e => e.waitUntil((async () => {{ const c = await caches.open(V); for (let i = 0; i < F.length; i += 20) await Promise.all(F.slice(i, i + 20).map(async f => {{ const r = await fetch(f, {{ cache: 'reload' }}); if (r.ok) await c.put(f, r); }})); self.skipWaiting(); }})()));
self.addEventListener('activate', e => e.waitUntil((async () => {{ for (const k of await caches.keys()) if (k.startsWith('{P}') && k !== V) await caches.delete(k); await self.clients.claim(); }})()));
/* Safari pide los sonidos por trozos: se corta el trozo del archivo guardado */
self.addEventListener('fetch', e => {{ if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith((async () => {{ const r = await (await caches.open(V)).match(e.request.url.split('#')[0], {{ ignoreSearch: true }}); if (!r) return fetch(e.request); const g = /bytes=(\\d+)-(\\d*)/.exec(e.request.headers.get('range') || ''); if (!g) return r; const b = await r.arrayBuffer(), a = +g[1], z = Math.min(g[2] ? +g[2] : b.byteLength - 1, b.byteLength - 1); return new Response(b.slice(a, z + 1), {{ status: 206, headers: {{ 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${{a}}-${{z}}/${{b.byteLength}}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' }} }}); }})()); }});
""")
    print(k, len(F), 'archivos', sum((D / f).stat().st_size for f in F) // 1024, 'KB')
    if '--lista' in sys.argv: print('  fuera:', ' '.join(f for f in sorted(os.listdir(R / 'img')) if f not in img))
if __name__ == '__main__': [sw(k) for k in ('en', 'es')]
