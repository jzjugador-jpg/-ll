/* ── LO COMÚN DE HISTORIA ── piezas que usan varias clases. Cada clase va dentro de su propia función, así los nombres no chocan */
const cosa = (n, c = '') => nodo(im(n), 'cz ' + c), plato_ = (n, c = '') => { const d = cosa(n, c); d.dataset.n = n; return d; };
/* frota con el dedo: avisa cuánto se ha movido */
function frota(z, { va, puede = () => true }) { let a = null; tira(z, { puede: () => { a = null; return puede(); }, va: (x, y) => { if (a) va(Math.hypot(x - a.x, y - a.y), x, y); a = { x, y }; }, fin: (toque, x, y) => { if (toque) va(90, x, y); } }); }
Object.assign(FX, { moneda: () => { nota(1320, 1320, .07, 0, 'triangle', .12); nota(1760, 1760, .2, .06, 'triangle', .1); }, pasa: () => nota(900, 300, .12, 0, 'sine', .08) });
const MANITA = () => `<img src="${window.IMGS?.mano || '../img/mano.webp'}" alt="">`;
/* un lienzo libre: cada cosa dice dónde va y cuánto mide, en por ciento. [x, y, ancho máximo, ancho máximo según el alto]; el segundo sitio es para pantallas apaisadas */
const lienzo = (modo, color, h) => escena('lz ' + modo, color, h);
const SITIO = ([x, y, w, k], [X, Y, W, K] = [x, y, w, k]) => `--x:${x};--y:${y};--w:${w};--h:${k};--X:${X};--Y:${Y};--W:${W};--H:${K}`;
const q_ = (h, c, P, L, at = '') => `<div class="q_ ${c}" style="${SITIO(P, L)}" ${at}>${h}</div>`, ponlo = (e, P, L) => { e.style.cssText = e.style.cssText.replace(/--[xywhXYWH]:[^;]+;?/g, '') + ';' + SITIO(P, L); };
/* alguien que puede hablar: cerrado y abierto */
const gente_ = (n, P, L, c = '') => q_(n === 'buche' ? im('buche-n', 'k') + im('buche', 'b') : im(n, 'k') + im(n + '-b', 'b'), 'gt_ ' + c, P, L, `data-q="${n}"`), solo_ = (n, P, L, c = '', at = '') => q_(im(n), c, P, L, at), ano = (t, s = '') => `<div class="num ano"><b>${t}</b><small>${s}</small></div>`;
const ancho_ = () => innerWidth >= innerHeight, entra_ = (e, o = {}) => mueve(e, [{ scale: .3, opacity: 0 }, { scale: 1.1, opacity: 1 }, { scale: 1 }], { duration: 380, fill: 'backwards', ...o }), fuera = (e, K = { opacity: 0, scale: .7 }, ms = 300) => mueve(e, [{}, K], { duration: ms, fill: 'forwards' }).then(() => { e.style.visibility = 'hidden'; });
/* espera a que toquen una de estas cosas. Si no es la buena, «mal» enseña qué pasa y se sigue */
function toca(v, L, { si = () => true, mal, ms = 5000 } = {}) {
  return new Promise(ok => {
    let oc = 0; const B = () => L.find(si), s = f => { window.RESP = () => f || B(); ayuda(B, null, ms); }; s(window.FALLA && mal && L.find(e => !si(e)));
    L.forEach(e => { e.classList.add('h-ti'); e.onpointerdown = async w => {
      if (oc || v !== VIDA) return; w.preventDefault(); ac(); oc = 1; quitaMano(); window.RESP = null;
      if (si(e)) { L.forEach(x => { x.onpointerdown = null; x.classList.remove('h-ti'); }); fx('toque'); salta(e, 1.1); return ok(e); }
      fx('casi'); salta(e, 1.05); await mal?.(e); if (v !== VIDA) return; oc = 0; s(); }; });
  }).then(async x => { await sigo(v); return x; });
}
/* arrastrar una cosa a su sitio. «metas» son los sitios abiertos; «si» dice si va ahí; «mal» enseña por qué no */
function ponle(v, C, { metas, si = () => true, mal, ms = 6000, mete = (m, e) => m.append(e) }) {
  return new Promise(ok => {
    let oc = 0, f = window.FALLA && mal; const par = x => { for (const e of C) for (const m of metas()) if (!!si(e, m) === x) return [e, m]; }, s = () => { window.RESP = () => (f && par(false)) || par(true); ayuda(() => par(true)?.[0], () => par(true)?.[1], ms); }; s();
    C.forEach(e => arrastra(e, { metas, puede: () => !oc && v === VIDA, suelta: async (m, d, tq) => {
      oc = 1; window.RESP = null; quitaMano(); if (tq && metas().length > 1) { fx('toque'); salta(e, 1.12); oc = 0; s(); return ayuda(() => e, () => metas().find(x => si(e, x)), 60); }
      const h = e.parentNode, sg = e.nextSibling, bien = si(e, m); mete(m, e); await vuela(e, d, 240, 0); if (v !== VIDA) return;
      if (bien) { C.forEach(x => { x.onpointerdown = null; x.classList.remove('asa'); }); fx('caja'); salta(m, 1.05); return ok([e, m]); }
      fx('casi'); f = 0; await mal?.(e, m); if (v !== VIDA) return; const r = caja_(e); h.insertBefore(e, sg); await vuela(e, r, 360, 30); oc = 0; s(); } }));
  }).then(async x => { await sigo(v); return x; });
}
/* un camino dibujado con puntos (0 a 100): la cosa sigue al dedo solo por el camino y nunca de vuelta. «paso» avisa; puede devolver una promesa para hacer una parada */
function camino(v, Z, e, PU, { paso, ms = 1500, cerca = 26, tope = 1, vel } = {}) {
  return new Promise(ok => {
    const P = []; for (let i = 0; i < PU.length - 1; i++) for (let j = 0; j < 24; j++) P.push([PU[i][0] + (PU[i + 1][0] - PU[i][0]) * j / 24, PU[i][1] + (PU[i + 1][1] - PU[i][1]) * j / 24]); P.push(PU.at(-1)); const N = P.length - 1; let n = 0, fin = 0, oc = 0;
    const pon = () => { const [x, y] = P[n], k = P[Math.min(N, n + 3)]; e.style.setProperty('--x', x); e.style.setProperty('--X', x); e.style.setProperty('--y', y); e.style.setProperty('--Y', y); if (Math.abs(k[0] - x) > .6) e.style.setProperty('--g', k[0] < x ? -1 : 1); }, px = i => punto(Z, P[i][0] / 100, P[i][1] / 100);
    const da = async m => { if (oc || fin) return; const de = n; n = Math.min(Math.round(N * tope), Math.max(n, m)); if (n === de) return; pon(); const r = paso?.(n / N, de / N); if (r?.then) { oc = 1; const b = await r; if (v !== VIDA) return; if (b !== undefined) { n = Math.round(b * N); pon(); } oc = 0; } if (n >= N && !fin) { fin = 1; window.RESP = null; quitaMano(); ok(); } }; pon();
    tira(Z, { puede: () => !fin && v === VIDA, va: (x, y) => { if (oc) return; const r = caja_(Z); let b = n, bd = 1e9; for (let i = n; i <= Math.min(N, n + 16); i++) { const d = Math.hypot((P[i][0] - (x - r.x) / r.w * 100) * r.w, (P[i][1] - (y - r.y) / r.h * 100) * r.h) / 100; if (d <= bd) { bd = d; b = i; } } if (bd < Math.max(70, r.w * cerca / 100)) da(b); }, fin: async tq => { if (tq) for (let i = 0; i < 22 && !fin && !oc; i++) { await da(n + 1); await espera(22); } } });
    window.RESP = () => oc ? null : ({ ruta: Array.from({ length: 9 }, (_x, i) => px(Math.min(N, n + i * 7))) }); ayuda(() => oc ? null : px(n), () => px(Math.min(N, n + 30)), ms);
  }).then(() => sigo(v));
}
/* mantener apretado: «va» recibe los segundos; «fin» dice si ya alcanzó */
function aguanta(v, e, { va, fin, seg = 2, ms = 1500 }) {
  return new Promise(ok => {
    let t0 = 0, ya = 0, r = 0; const s = () => { window.RESP = () => ({ man: e, ms: seg * 1000 + 250 }); ayuda(() => e, null, ms); }; s(); e.classList.add('h-ti');
    e.onpointerdown = w => { if (ya || t0 || v !== VIDA) return; w.preventDefault(); ac(); quitaMano(); window.RESP = null; t0 = performance.now(); const a = () => { if (!t0) return; va((performance.now() - t0) / 1000 * RAP); r = requestAnimationFrame(a); }; a();
      const z = async q => { if (q.pointerId !== w.pointerId) return; removeEventListener('pointerup', z); removeEventListener('pointercancel', z); cancelAnimationFrame(r); const t = (performance.now() - t0) / 1000 * RAP; t0 = 0; ya = 1; const b = await fin(t); if (v !== VIDA) return; if (b) { e.onpointerdown = null; e.classList.remove('h-ti'); return ok(); } ya = 0; s(); }; addEventListener('pointerup', z); addEventListener('pointercancel', z); };
  }).then(() => sigo(v));
}
