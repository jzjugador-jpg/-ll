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
MATE = ['mate/index.html'] + [f.relative_to(R).as_posix() for f in sorted((R / 'mate').rglob('*')) if f.is_file() and f.name != 'index.html' and 'mp3' not in f.name.replace('.mp3', '', 1)]; PUERTA = [f'mate/img/{n}.webp' for n in ('buche', 'buche-n', 'mango')]; NUC += PUERTA
CODIGO = [f for f in NUC if f.endswith(('.js', '.css', '.webmanifest', '.woff2'))]; NUC = [f for f in NUC if f not in CODIGO and f not in ('./', 'index.html')]
# cada archivo de código lleva su huella en la dirección (?v=…): si cambia, cambia la dirección y el navegador no puede sacar uno viejo
huella = lambda f: hashlib.sha1((R / f).read_bytes()).hexdigest()[:10]; con = lambda f: f'{f}?v={huella(f)}' if f.endswith(('.js', '.css', '.html', '.webmanifest', '.woff2')) else f
def suma(L): return hashlib.md5(b''.join((R / f).read_bytes() for f in L)).hexdigest()[:10]
j = lambda x: json.dumps(x, separators=(',', ':'), ensure_ascii=False)
DE_CURSO = [f'cursos/{k}/{n}.js' for k in CUR for n in ('clases', 'otro')]; VER = suma(CODIGO + DE_CURSO)
h = re.sub(r'(src|href)="((?:js|css|cursos|voz)/[^"?]+\.(?:js|css))(?:\?v=\w*)?"', lambda m: f'{m[1]}="{con(m[2])}"', lee('index.html'))
h = re.sub(r'(?:<script>window\.VERSION=.*?</script>\n)?(<script src="voz/nombres)', lambda m: f'<script>window.VERSION="{VER}";window.FRESCO={j({f: huella(f) for f in DE_CURSO})}</script>\n' + m[1], h, count=1); (R / 'index.html').write_text(h)
m = re.sub(r'(src|href)="((?:\.\./js/)?[\w/]+\.(?:js|css))(?:\?v=\w*)?"', lambda x: f'{x[1]}="{x[2]}?v={huella(x[2][3:] if x[2].startswith("../") else "mate/" + x[2])}"', lee('mate/index.html')); (R / 'mate/index.html').write_text(m)
F = {'codigo': ['index.html'] + CODIGO, 'nucleo': NUC, 'mate': MATE + ['img/mano.webp'], **F}; PARTES = ['codigo'] + PARTES
V = {k: f"vendu-{'' if k == 'nucleo' else k + '-'}{suma(F[k])}" for k in F}; FV = {k: [con(f) for f in F[k]] for k in F}
(R / 'sw.js').write_text("""/* Generado por herramientas/empaqueta.py. Con internet, la página siempre es la última publicada; lo guardado es para jugar sin internet.
   Al instalarse guarda solo el código (poco peso, para cambiar de versión enseguida); los dibujos, las voces y el curso abierto se guardan después. */
""" + f"const VER = {j(VER)}, V = {j(V)}, F = {j(FV)};" + r"""
const VIVAS = Object.values(V), SUMA = async r => [...new Uint8Array(await crypto.subtle.digest('SHA-1', await r.arrayBuffer()))].map(x => x.toString(16).padStart(2, '0')).join('').slice(0, 10);
const parte = n => /^vendu-(?:(.+)-)?[0-9a-f]{10}$/.exec(n)?.[1] || 'nucleo', viejas = async () => (await caches.keys()).filter(n => /^vendu(ES)?-/.test(n) && !VIVAS.includes(n));
/* el código se compara con su huella antes de guardarlo: si llega uno viejo, no se guarda */
const baja1 = async k => {
  const c = await caches.open(V[k]), hay = new Set((await c.keys()).map(r => r.url)), L = F[k].filter(f => !hay.has(new URL(f, location).href)); let mal = 0;
  for (let i = 0; i < L.length; i += 12) await Promise.all(L.slice(i, i + 12).map(async f => { const v = f.split('?v=')[1], r = await fetch(f, { cache: 'no-cache' }); if (!r.ok || v && await SUMA(r.clone()) !== v) throw 0; await c.put(f, r); }).map(p => p.catch(() => { mal++; })));
  if (!mal && k !== 'codigo') for (const n of await viejas()) if (parte(n) === k) await caches.delete(n); return mal;
}, YA = {}, baja = k => YA[k] ||= baja1(k).finally(() => { delete YA[k]; });
self.addEventListener('install', e => e.waitUntil(baja('codigo').then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil((async () => {
  const N = await caches.keys(), antes = (await viejas()).length && !N.some(n => n.startsWith('vendu-codigo-') && n !== V.codigo); await self.clients.claim();
  for (const n of N) if (n.startsWith('vendu-codigo-') && n !== V.codigo) await caches.delete(n);
  const P = await self.clients.matchAll({ type: 'window' });
  /* quien viene de la app anterior tiene delante una página que no sabe cambiarse sola: se le abre la nueva una vez */
  if (antes) for (const p of P) p.navigate(p.url).catch(() => { }); else for (const p of P) p.postMessage({ ver: VER });
})()));
self.addEventListener('message', e => { for (const k of [].concat(e.data?.curso || [])) if (F[k]) e.waitUntil(baja(k)); });
const guardado = async (u, o) => { for (const n of VIVAS) { const r = await (await caches.open(n)).match(u, o); if (r) return r; } }, SIN = { ignoreSearch: true };
/* la página: la de internet; sin internet o si tarda más de 4 segundos, la guardada */
const pagina = async (q, f) => { const red = fetch(q.url, { cache: 'no-cache', credentials: 'same-origin' }), r = await Promise.race([red, new Promise(s => setTimeout(s, 4000))]).catch(() => 0); if (r?.ok) return r; const u = new URL(f, location).href; return await guardado(u, SIN) || await caches.match(u, SIN) || red; };
const pide = async (q, e) => {
  const u = q.url.split('#')[0], v = /\?v=/.test(u); let r = await guardado(u, v ? {} : SIN); if (r) return r;
  try { r = await fetch(q); } catch (x) { r = await caches.match(u, SIN); if (!r) throw x; return r; }
  if (r.status === 200 && /voz.*_[a-z]+\.mp3$/.test(u)) { const c = r.clone(); e.waitUntil(caches.open(V.nucleo).then(x => x.put(u, c))); } return r;
};
/* Safari pide los sonidos por trozos: se corta el trozo del archivo guardado */
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  if (q.mode === 'navigate') { const d = new URL('./', location).pathname, p = new URL(q.url).pathname; for (const c of ['', 'mate/']) if (p === d + c || p === d + c + 'index.html') e.respondWith(pagina(q, c + 'index.html')); return; }
  e.respondWith((async () => {
    const g = /bytes=(\d+)-(\d*)/.exec(q.headers.get('range') || ''), r = await pide(g && /voz.*_[a-z]+\.mp3$/.test(q.url) ? new Request(q.url) : q, e); if (!g || r.status !== 200) return r;
    const b = await r.arrayBuffer(), a = +g[1], z = Math.min(g[2] ? +g[2] : b.byteLength - 1, b.byteLength - 1); return new Response(b.slice(a, z + 1), { status: 206, headers: { 'Content-Type': r.headers.get('Content-Type') || 'audio/mpeg', 'Content-Range': `bytes ${a}-${z}/${b.byteLength}`, 'Content-Length': z - a + 1, 'Accept-Ranges': 'bytes' } });
  })());
});
""")
kb = lambda L: sum((R / f).stat().st_size for f in L if f != './') // 1024
print('código', len(F['codigo']), kb(F['codigo']), 'KB · común', len(NUC), kb(NUC), 'KB', *[f'· {k} {len(F[k])} {kb(F[k])} KB' for k in PARTES if k != 'codigo'])
if '--lista' in sys.argv: print('nadie usa:', ' '.join(f for f in IMG if f not in base and not any(f in de[k] for k in CUR)))
