// Construye clips/*.html (composiciones HyperFrames) y dist/locked-in.html (un solo archivo).
// Uso: node build.mjs        (también ejecuta el validador de la clase)
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const rd = p => fs.readFileSync(path.join(ROOT, p), 'utf8');
const GSAP = rd('vendor/gsap.min.js');
const RIG = rd('src/rig.js');
const CLIPS = rd('src/clips.js');
const safe = s => s.replace(/<\/script/gi, '<\\/script');

/* ---------- 1. Clips (HyperFrames) ---------- */
const VERBS = ['look', 'turnon', 'push', 'take', 'open', 'hide', 'run', 'call'];
const LOOPS = 3;
for (const v of VERBS) {
  const html = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LOCKED IN · CCTV clip · ${v}</title>
<!-- Composición HyperFrames. Render: npx hyperframes render clips/${v}.html -o clips/mp4/${v}.mp4 -->
<style>
  html,body{margin:0;background:#000;height:100%}
  body{display:grid;place-items:center}
  #root{width:1280px;height:720px;position:relative;overflow:hidden;background:#0b120e}
  #root svg{width:100%;height:100%;display:block}
  @media (max-width:1280px){#root{width:100vw;height:56.25vw}}
</style>
</head>
<body>
<div id="root" data-composition-id="root" data-width="1280" data-height="720" data-fps="30" data-start="0" data-duration="${3 * LOOPS}"></div>
<script>${safe(GSAP)}</script>
<script>${safe(RIG)}</script>
<script>${safe(CLIPS)}</script>
<script>
  const clip = window.__clip = Clips.build(${JSON.stringify(v)}, document.getElementById('root'));
  clip.tl.paused(false).repeat(${LOOPS - 1});
  const master = gsap.timeline({ paused: true });
  master.add(clip.tl, 0);
  window.__timelines = window.__timelines || {};
  window.__timelines['root'] = master;
  // Abierto a mano en el navegador: bucle infinito de vista previa
  setTimeout(() => { if (!window.__hyperframes && !window.__HF_RENDER) { master.kill(); clip.tl.repeat(-1).restart(); } }, 250);
</script>
</body>
</html>
`;
  fs.writeFileSync(path.join(ROOT, 'clips', v + '.html'), html);
}
fs.writeFileSync(path.join(ROOT, 'clips', 'index.html'), `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>LOCKED IN · CCTV clips</title>
<style>body{margin:0;background:#07080b;color:#ecedef;font:16px Inter,system-ui,sans-serif;padding:24px}h1{font:700 22px "Space Grotesk",Inter,sans-serif;letter-spacing:.02em}
.g{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px}.c{background:#12141a;border:1px solid #23262f;border-radius:12px;overflow:hidden}.c div{aspect-ratio:16/9}.c svg{width:100%;height:100%;display:block}.c p{margin:0;padding:10px 12px;display:flex;justify-content:space-between}.c a{color:#ffb224}</style></head>
<body><h1>LOCKED IN · CCTV clips (live)</h1><div class="g" id="g"></div>
<script>${safe(GSAP)}</script><script>${safe(RIG)}</script><script>${safe(CLIPS)}</script>
<script>for (const v of ${JSON.stringify(VERBS)}) { const c = document.createElement('div'); c.className = 'c'; c.innerHTML = '<div></div><p><b>' + Clips.META[v].word + '</b><span><a href="' + v + '.html">HTML</a> · <a href="mp4/' + v + '.mp4">MP4</a></span></p>'; document.getElementById('g').appendChild(c); Clips.build(v, c.firstChild).tl.repeat(-1).play(); }</script>
</body></html>`);
console.log('✔ clips/*.html (' + VERBS.length + ')');

/* ---------- 2. Demo ---------- */
if (fs.existsSync(path.join(ROOT, 'src/shell.html'))) {
  const LESSON = rd('src/lesson.js');
  const VALIDATE = rd('src/validate.js');
  const ENGINE = rd('src/engine.js');
  const WORLD = rd('src/world.js');
  const ACTIONS = rd('src/actions.js');
  const CSS = rd('src/game.css');
  let out = rd('src/shell.html');
  // voces grabadas: voices/<clave>.mp3 → base64 dentro del HTML (funciona sin internet)
  const vdir = path.join(ROOT, 'voices'); const pack = {};
  if (fs.existsSync(vdir)) for (const f of fs.readdirSync(vdir)) if (f.endsWith('.mp3')) pack[f.slice(0, -4)] = fs.readFileSync(path.join(vdir, f)).toString('base64');
  const VOICES = 'window.VOICEPACK=' + JSON.stringify(pack) + ';';
  console.log('✔ voces grabadas: ' + Object.keys(pack).length);
  const parts = { VOICES, CSS, GSAP: safe(GSAP), RIG: safe(RIG), CLIPS: safe(CLIPS), LESSON: safe(LESSON), VALIDATE: safe(VALIDATE), WORLD: safe(WORLD), ACTIONS: safe(ACTIONS), ENGINE: safe(ENGINE) };
  for (const [k, v] of Object.entries(parts)) out = out.replace(`/*@${k}*/`, () => v);
  fs.writeFileSync(path.join(ROOT, 'dist', 'locked-in.html'), out);
  // copia publicada en el catálogo de la biblioteca (../clases/), que es lo que sirve la web
  const pub = path.join(ROOT, '..', 'clases'); if (fs.existsSync(pub)) fs.writeFileSync(path.join(pub, 'locked-in.html'), out);
  console.log('✔ dist/locked-in.html · ' + (Buffer.byteLength(out) / 1024).toFixed(0) + ' KB');

  /* ---------- 3. Validador ---------- */
  const ctx = { console };
  ctx.window = ctx; ctx.globalThis = ctx;
  vm.createContext(ctx);
  vm.runInContext(LESSON, ctx);
  vm.runInContext(VALIDATE, ctx);
  const rep = ctx.validateLesson(ctx.LESSON, { clips: VERBS });
  fs.writeFileSync(path.join(ROOT, 'docs', 'validator-output.txt'), rep.text);
  console.log(rep.text);
  if (!rep.ok) process.exitCode = 1;
}
