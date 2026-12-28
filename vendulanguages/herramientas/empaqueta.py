"""Hace el icono y sw.js (la lista de archivos que se guardan para jugar sin internet). Ejecutar después de cambiar dibujos, voces o código."""
import hashlib, json; from pathlib import Path; from PIL import Image
R = Path(__file__).resolve().parent.parent
i = Image.new('RGBA', (512, 512), '#D8432F'); d = Image.open(R / 'img/dot.webp').convert('RGBA'); d.thumbnail((440, 440)); i.paste(d, ((512 - d.width) // 2, 512 - d.height), d); i.convert('RGB').save(R / 'img/icono.png', optimize=True)
F = sorted(str(f.relative_to(R)) for c in ('css', 'js', 'fuentes', 'img', 'voz') for f in (R / c).iterdir() if f.is_file()); h = hashlib.md5(b''.join((R / f).read_bytes() for f in F + ['index.html'])).hexdigest()[:10]
(R / 'sw.js').write_text(f"""/* Generado por herramientas/empaqueta.py. Guarda todo para jugar sin internet. */
const V = 'vendu-{h}', F = {json.dumps(['./', 'index.html', 'manifest.webmanifest'] + F, separators=(',', ':'))};
self.addEventListener('install', e => e.waitUntil((async () => {{ const c = await caches.open(V); for (let i = 0; i < F.length; i += 20) await Promise.all(F.slice(i, i + 20).map(async f => {{ const r = await fetch(f, {{ cache: 'reload' }}); if (r.ok) await c.put(f, r); }})); self.skipWaiting(); }})()));
self.addEventListener('activate', e => e.waitUntil((async () => {{ for (const k of await caches.keys()) if (k.startsWith('vendu-') && k !== V) await caches.delete(k); await self.clients.claim(); }})()));
/* Safari pide los sonidos por trozos: se corta el trozo del archivo guardado */
self.addEventListener('fetch', e => {{ if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return; e.respondWith((async () => {{ const r = await caches.match(e.request.url.split('#')[0], {{ ignoreSearch: true }}); if (!r) return fetch(e.request); const g = /bytes=(\\d+)-(\\d*)/.exec(e.request.headers.get('range') || ''); if (!g) return r; const b = await r.arrayBuffer(), a = +g[1], z = Math.min(g[2] ? +g[2] : b.byteLength - 1, b.byteLength - 1); return new Response(b.slice(a, z + 1), {{ status: 206, headers: {{ 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${{a}}-${{z}}/${{b.byteLength}}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' }} }}); }})()); }});
""")
print(len(F), 'archivos', sum((R / f).stat().st_size for f in F) // 1024, 'KB')
