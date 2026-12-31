/* NÚCLEO: el estado, los niveles que suben y bajan, y el archivo de avance. La verdad vive en el archivo, no en el navegador. */
const VERSION = 1, FORMATO = 'el-maullido';
const nuevoEstado = () => ({ v: VERSION, alumno: '', gatos: [{ nombre: 'Flaco', pelo: 'naranja', g: 'o' }, { nombre: 'Enorme', pelo: 'gris', g: 'o' }], bautizados: false, sig: 1, w: {}, e: {}, frases: [], hechas: [], comp: [], cur: null, creado: new Date().toISOString() });
let E = nuevoEstado(), sinGuardar = false;
const PELOS = { naranja: ['naranja', 'orange'], negro: ['negr{o}', 'black'], gris: ['gris', 'gray'], blanco: ['blanc{o}', 'white'], esmoquin: ['de esmoquin', 'tuxedo'], atigrado: ['atigrad{o}', 'tabby'], siames: ['siamés', 'siamese'], tricolor: ['tricolor', 'calico'] };

/* ---------- textos con los nombres de los gatos ---------- */
function nom(t, x) {
  const f = {};
  E.gatos.forEach((g, i) => { const L = 'AB'[i], m = g.g !== 'a'; Object.assign(f, { [L]: g.nombre, ['o' + L]: g.g, ['H' + L]: m ? 'He' : 'She', ['h' + L]: m ? 'he' : 'she', ['hi' + L]: m ? 'his' : 'her', ['Hi' + L]: m ? 'His' : 'Her', ['hm' + L]: m ? 'him' : 'her' }); });
  f.oAB = f.oA === f.oB ? f.oA : 'o/a';
  if (x != null) { f.X = E.gatos[x].nombre; f.oX = E.gatos[x].g; }
  return String(t).replace(/\{(\w+)\}/g, (_, k) => f[k] ?? _);
}
/* el dibujante de páginas: nada de lo que llega de fuera se interpreta como código */
function h(tag, at, ...hijos) {
  const e = document.createElement(tag);
  for (const k in at || {}) { const v = at[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); }
  hijos.flat(9).forEach(c => c != null && c !== false && e.append(c));
  return e;
}
/* texto en español con su significado escondido debajo */
const tx = (par, tag = 'p', cls = '', x) => h(tag, { class: 't ' + cls }, h('span', { class: 'es', lang: 'es' }, nom(par[0], x)), par[1] ? h('span', { class: 'en', lang: 'en' }, nom(par[1], x)) : null);

/* ---------- niveles ----------
   Palabras: 0 se escapó · 1 con ayuda · 2 solo · 3 en una frase suya.
   Suben con pruebas y bajan con pruebas; el tiempo no baja nada, solo la trae de vuelta. */
const sesion = () => E.cur ? E.cur.n : E.sig;
function ponPal(id, m, tipo) {
  const w = E.w[id] || (E.w[id] = { n: null, r: 0, t: 0, h: [] }), a = w.n ?? 0, s = sesion();
  if (tipo === 'f') { w.n = 3; w.r++; }
  else if (m === 3) { w.n = Math.max(a, 2); w.r++; }
  else { w.n = m === 2 ? (a >= 2 ? a - 1 : 1) : (a >= 2 ? a - 2 : 0); w.r = 0; }
  w.t = s + (w.n <= 1 ? 1 : w.n === 2 ? (w.r > 1 ? 4 : 2) : (w.r > 1 ? 8 : 4));
  w.h.push([s, m, w.n, tipo]);
}
function ponEnt(id, ok) { const w = E.w[id] || (E.w[id] = { n: null, r: 0, t: 0, h: [] }); w.c = ok ? 1 : 0; w.h.push([sesion(), ok ? 1 : 0, w.n, 'c']); }
/* Estructuras: cuentan las cuatro últimas veces. Así un buen día no engaña y un mal día no borra. */
function nivelEst(hist) {
  const u = hist.slice(-4); if (!u.length) return null;
  const p = u.reduce((s, x) => s + x[1], 0) / u.length, b = p >= 2.5 ? 2 : p >= 1.5 ? 1 : 0;
  return b === 2 && u.some(x => x[3] === 'f') ? 3 : b;
}
function ponEst(ids, m, tipo) { (typeof ids === 'string' ? ids.split(' ') : ids).forEach(id => { if (!ESTR[id]) return; const e = E.e[id] || (E.e[id] = { n: null, h: [] }); e.h.push([sesion(), m, 0, tipo]); e.n = nivelEst(e.h); e.h[e.h.length - 1][2] = e.n; }); }
const nivel = id => E.w[id] ? E.w[id].n : null;
const entiende = id => { const w = E.w[id]; return !!w && (w.c === 1 || w.n >= 2); };
const ultimaVez = id => { const w = E.w[id]; if (!w) return null; const u = w.h.filter(x => x[3] !== 'c').pop(); return u ? u[0] : null; };
const porComprobar = id => { const w = E.w[id], u = ultimaVez(id); return !!w && w.n >= 2 && u != null && w.t <= sesion() && sesion() - u >= 3; };

/* ---------- qué vuelve hoy ---------- */
const azar = (sem) => { let s = sem * 7919 + 13; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
function baraja(l, sem) { const r = azar(sem), a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function eligeRescate(n, cuantas) {
  const c = baraja(ORDEN, n).filter(id => (PALABRAS[id].ses < n || nivel(id) >= 2) && (!E.w[id] || E.w[id].n == null || E.w[id].t <= n));
  const peso = id => { const w = E.w[id]; return !w || w.n == null ? 1.5 : w.n * 10 - (n - w.t); };
  const flojas = c.filter(id => !(nivel(id) >= 2)).sort((a, b) => peso(a) - peso(b)), firmes = c.filter(id => nivel(id) >= 2).sort((a, b) => E.w[a].t - E.w[b].t);
  const f = firmes.slice(0, Math.max(2, cuantas - flojas.length)), d = flojas.slice(0, cuantas - f.length);
  if (!f.length) return d;                       // empieza y acaba con una que sabe
  const r = [f.shift(), ...d]; if (f.length) r.push(f.shift()); r.splice(2, 0, ...f); return r;
}
/* dos de las más flojas y una que lleva tiempo sin salir: así también se comprueba si lo firme sigue firme */
function eligeEstr(n, cuantas) {
  const ult = id => E.e[id].h[E.e[id].h.length - 1][0], l = ESTR_ORDEN.filter(id => E.e[id] && RESC[id]).sort((a, b) => (E.e[a].n - E.e[b].n) || (ult(a) - ult(b)));
  const viejas = l.filter(id => n - ult(id) >= 3).sort((a, b) => ult(a) - ult(b)), r = [];
  for (const id of [l[0], viejas.find(x => x !== l[0]), ...l]) if (id && !r.includes(id) && r.length < cuantas) r.push(id);
  return r.map(id => [id, E.e[id].h.length % RESC[id].length]);
}
function pasosDe(n) {
  const S = SES[n - 1], p = [{ t: 'charla', f: 0 }];
  if (!E.bautizados) p.push({ t: 'gatos', f: 0 });
  if (n === 1 || S.final) MEDIDA.forEach((l, g) => p.push({ t: 'medida', f: 1, p: baraja(l, n * 31 + g), g }));
  else {
    const r = eligeRescate(n, n === 12 ? 9 : 7), e = eligeEstr(n, n < 4 ? 2 : 3);
    if (r.length) p.push({ t: 'rescate', f: 1, p: r });
    if (e.length) p.push({ t: 'frases', f: 1, x: e });
  }
  const nue = ORDEN.filter(id => PALABRAS[id].ses === n && !(nivel(id) >= 2));
  if (nue.length) p.push({ t: 'nuevas', f: 2, p: baraja(nue, n) });
  S.comp.forEach(c => p.push({ t: 'comp', f: 2, c }));
  if (S.mis.length) p.push({ t: 'mision', f: 2 });
  p.push({ t: 'defensa', f: 3 }, { t: 'portada', f: 4 });
  return p;
}
function empezar(n) {
  const foto = o => Object.fromEntries(Object.entries(o).map(([k, v]) => [k, v.n]));
  E.cur = { n, pasos: null, i: 0, sub: {}, seg: 0, sig: 0, f: new Date().toISOString(), ini: { w: foto(E.w), e: foto(E.e) } };
  E.cur.pasos = pasosDe(n);
}
function cambios() {
  const c = E.cur; if (!c) return { sube: [], baja: [], nuevas: [], eSube: [], eBaja: [] };
  const r = { sube: [], baja: [], nuevas: [], eSube: [], eBaja: [] };
  for (const id of ORDEN) { const a = c.ini.w[id] ?? null, b = nivel(id); if (b == null || a === b) continue; if (a == null) { if (b >= 2) r.nuevas.push(id); } else (b > a ? r.sube : r.baja).push(id); }
  for (const id of ESTR_ORDEN) { const a = c.ini.e[id] ?? null, b = E.e[id] ? E.e[id].n : null; if (a == null || b == null || a === b) continue; (b > a ? r.eSube : r.eBaja).push(id); }
  return r;
}
function cerrarSesion() {
  const c = E.cur, k = cambios(), S = SES[c.n - 1];
  const def = c.def || {};
  E.hechas = E.hechas.filter(x => x.n !== c.n); E.hechas.push({ n: c.n, f: c.f, seg: c.seg, sig: c.sig, sube: k.sube.concat(k.nuevas), baja: k.baja, eSube: k.eSube, eBaja: k.eBaja, def }); E.hechas.sort((a, b) => a.n - b.n);
  E.sig = Math.min(17, Math.max(E.sig, c.n + 1)); E.cur = null;
}
function apuntaFrase({ t, e, w, solo }) {
  t = String(t).trim().slice(0, 400); if (!t) return;
  e = (e || []).filter(x => ESTR[x]); w = (w || []).filter(x => PALABRAS[x]);
  E.frases.push({ s: sesion(), t, e, w, solo: !!solo, f: new Date().toISOString() });
  if (solo) { w.forEach(id => ponPal(id, 3, 'f')); if (e.length) ponEst(e, 3, 'f'); }
  else if (e.length) ponEst(e, 2, 'a');
}
const titular = n => { const l = E.frases.filter(f => f.s === n); if (!l.length) return null; const l2 = l.filter(f => f.port); return (l2.length ? l2[l2.length - 1] : l.slice().sort((a, b) => b.t.length - a.t.length)[0]).t; };
const cuenta = () => { const c = { 0: 0, 1: 0, 2: 0, 3: 0, x: 0 }; ORDEN.forEach(id => c[nivel(id) ?? 'x']++); return { ...c, vistas: ORDEN.length - c.x, dice: c[2] + c[3], ent: ORDEN.filter(entiende).length, total: ORDEN.length }; };

/* ---------- el archivo ---------- */
function suma(t) { let a = 0x811c9dc5, b = 5381; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; } return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0'); }
const aTexto = est => { const d = JSON.stringify(est); return `{"formato":"${FORMATO}","version":${VERSION},"suma":"${suma(d)}",\n"datos":${d}}`; };
function revisa(d) {
  const num = x => Number.isInteger(x), ok = d && typeof d === 'object' && Array.isArray(d.gatos) && d.gatos.length === 2 && d.gatos.every(g => g && typeof g.nombre === 'string' && PELOS[g.pelo] && (g.g === 'o' || g.g === 'a')) && num(d.sig) && d.sig >= 1 && d.sig <= 17 && d.w && d.e && typeof d.w === 'object' && typeof d.e === 'object' && Array.isArray(d.frases) && Array.isArray(d.hechas) && Array.isArray(d.comp);
  if (!ok) return false;
  if (!Object.values(d.w).every(w => w && Array.isArray(w.h) && (w.n === null || (num(w.n) && w.n >= 0 && w.n <= 3)))) return false;
  if (!Object.values(d.e).every(e => e && Array.isArray(e.h) && e.h.length)) return false;
  if (!d.frases.every(f => f && typeof f.t === 'string' && Array.isArray(f.e) && Array.isArray(f.w))) return false;
  const c = d.cur; if (c && !(num(c.n) && c.n >= 1 && c.n <= 16 && Array.isArray(c.pasos) && num(c.i) && c.i >= 0 && c.i < c.pasos.length && c.pasos.every(p => p && PASOS[p.t]) && c.sub && c.ini)) return false;
  return true;
}
/* devuelve {ok, est} o {ok:false, por:[es,en]}. Nunca toca el avance que hay en pantalla. */
function leeArchivo(t) {
  let o; const mal = (es, en) => ({ ok: false, por: [es, en] });
  try { o = JSON.parse(t); } catch { return mal('El archivo está dañado o incompleto. No se ha cambiado nada: prueba con una copia anterior.', 'The file is damaged or incomplete. Nothing was changed: try an earlier copy.'); }
  if (!o || o.formato !== FORMATO) return mal('Ese archivo no es un avance de esta web. No se ha cambiado nada.', 'That file is not a progress file from this site. Nothing was changed.');
  if (!(o.version <= VERSION)) return mal('Ese avance se guardó con una versión más nueva de la web. Abre el enlace actualizado. No se ha cambiado nada.', 'That file was saved with a newer version of the site. Open the updated link. Nothing was changed.');
  if (suma(JSON.stringify(o.datos)) !== o.suma) return mal('El archivo está dañado: su contenido cambió después de guardarlo. No se ha cambiado nada: prueba con una copia anterior.', 'The file is damaged: its content changed after it was saved. Nothing was changed: try an earlier copy.');
  if (!revisa(o.datos)) return mal('Al archivo le falta información. No se ha cambiado nada: prueba con una copia anterior.', 'The file is missing information. Nothing was changed: try an earlier copy.');
  return { ok: true, est: o.datos };
}
const dos = n => String(n).padStart(2, '0');
const nombreArchivo = () => { const d = new Date(), n = E.cur ? E.cur.n : Math.min(16, E.sig); return `avance-el-maullido-s${dos(n)}-${d.getFullYear()}${dos(d.getMonth() + 1)}${dos(d.getDate())}-${dos(d.getHours())}${dos(d.getMinutes())}.json`; };
let _desc = null, DESC; const descargas = () => _desc || (_desc = (async () => { try { return window.claude && claude.use ? await claude.use('downloads') : null; } catch { return null; } })());
/* DESC ya resuelto: así la descarga sale dentro del mismo clic */
async function guardaComo(nombre, datos, tipo) {
  if (DESC) { await DESC.save({ filename: nombre, data: datos }); return; }
  if (window.claude && claude.use) { const d = await Promise.race([descargas(), new Promise(r => setTimeout(r, 6000))]); if (!d) throw new Error('sin-descargas'); await d.save({ filename: nombre, data: datos }); return; }
  const u = URL.createObjectURL(datos instanceof Blob ? datos : new Blob([datos], { type: tipo })), a = h('a', { href: u, download: nombre }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
}
/* copia de rescate: solo por si se cierra la pestaña. Se ofrece, nunca se carga sola. */
const RESC_K = 'el-maullido-rescate';
function rescateGuarda() { try { localStorage.setItem(RESC_K, JSON.stringify({ f: Date.now(), t: aTexto(E) })); } catch { } }
function rescateLee() { try { const o = JSON.parse(localStorage.getItem(RESC_K)); const r = o && leeArchivo(o.t); return r && r.ok ? { f: o.f, est: r.est } : null; } catch { return null; } }
