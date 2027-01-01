/* NÚCLEO: el estado, qué se mide y el archivo de avance. La verdad vive en el archivo, no en el navegador. */
const VERSION = 1, FORMATO = 'dos-gatos';
const nuevoEstado = () => ({ v: VERSION, gatos: [{ nombre: '', pelo: 'naranja', g: 'o' }, { nombre: '', pelo: 'gris', g: 'o' }], hechas: [], medias: {}, cur: null });
let E = nuevoEstado(), sinGuardar = false;
const PELOS = { naranja: ['naranja', 'orange'], gris: ['gris', 'gray'], negro: ['negro', 'black'], blanco: ['blanco', 'white'], esmoquin: ['blanco y negro', 'tuxedo'], atigrado: ['atigrado', 'tabby'], siames: ['siamés', 'siamese'], tricolor: ['tres colores', 'calico'] };
const hayGatos = () => E.gatos.every(g => g.nombre.trim());

/* {A} y {B} son los gatos; {oA}, {artB}… concuerdan con cada uno */
function nom(t) {
  const f = {};
  E.gatos.forEach((g, i) => { const L = 'AB'[i], m = g.g !== 'a'; Object.assign(f, { [L]: g.nombre || (i ? 'Gato 2' : 'Gato 1'), ['o' + L]: g.g, ['art' + L]: m ? 'el' : 'la', ['h' + L]: m ? 'he' : 'she', ['H' + L]: m ? 'He' : 'She', ['hi' + L]: m ? 'his' : 'her' }); });
  return String(t).replace(/\{(\w+)\}/g, (_, k) => f[k] ?? _);
}
/* nada de lo que llega de fuera se interpreta como código: todo entra como texto */
function h(tag, at, ...hijos) {
  const e = document.createElement(tag);
  for (const k in at || {}) { const v = at[k]; if (v == null || v === false) continue; if (k.startsWith('on')) e.addEventListener(k.slice(2), v); else if (k === 'class') e.className = v; else if (k === 'style') e.style.cssText = v; else e.setAttribute(k, v === true ? '' : v); }
  hijos.flat(9).forEach(c => c != null && c !== false && e.append(c));
  return e;
}
/* español, con su significado escondido debajo */
const tx = (par, tag = 'p', cls = '') => h(tag, { class: 't ' + cls }, h('span', { class: 'es', lang: 'es' }, nom(par[0])), par[1] ? h('span', { class: 'en', lang: 'en' }, nom(par[1])) : null);
const azar = s => { s = s * 7919 + 13; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
function baraja(l, sem) { const r = azar(sem), a = l.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
const semilla = t => [...t].reduce((s, c) => (s * 31 + c.charCodeAt(0)) % 99991, 7);

/* ---------- lo que se mide ----------
   Cada ejercicio deja una prueba con su PRIMER intento: {t, e:{estructura: valor}, p:{palabra: valor}}.
   t: rec = la reconoce · arma = la arma (los dos los corrige la web) · dice = la dice de memoria · usa = la usa contando una foto, sin palabras delante (los dos los toca el profe).
   valor: 1 a la primera · 0,5 al repetirla o con ayuda · 0 no salió. */
/* medias: clases que se dejaron sin terminar para abrir otra. Siguen contando y se retoman donde estaban. */
const clases = () => [...E.hechas, ...Object.values(E.medias || {}), ...(E.cur && !E.cur.muestra ? [E.cur] : E.cur && E.cur.antes ? [E.cur.antes] : [])];
const pruebasE = (id, t) => clases().flatMap(c => Object.values(c.ev).filter(x => x.t === t && x.e && x.e[id] != null).map(x => x.e[id]));
const pruebasP = id => clases().flatMap(c => Object.values(c.ev).filter(x => x.p && x.p[id] != null).map(x => x.p[id]));
/* manda lo último: las cuatro veces más recientes. Por eso un nivel sube y también baja. */
function nivel(l) { const u = l.slice(-4); if (!u.length) return null; const m = u.reduce((a, b) => a + b, 0) / u.length; return m >= .75 ? 2 : m >= .4 ? 1 : 0; }

/* ---------- archivo ---------- */
function suma(t) { let a = 0x811c9dc5, b = 5381; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 16777619) >>> 0; b = (Math.imul(b, 33) + c) >>> 0; } return a.toString(16).padStart(8, '0') + b.toString(16).padStart(8, '0'); }
const aTexto = est => { const d = JSON.stringify(est); return `{"formato":"${FORMATO}","version":${VERSION},"suma":"${suma(d)}",\n"datos":${d}}`; };
const gatosBien = g => Array.isArray(g) && g.length === 2 && g.every(x => x && typeof x.nombre === 'string' && x.nombre.length <= 24 && PELOS[x.pelo] && 'oa'.includes(x.g) && x.g);
const evBien = ev => ev && typeof ev === 'object' && Object.values(ev).every(x => x && ['rec', 'arma', 'dice', 'usa', 'pal'].includes(x.t) && [x.e, x.p].every(o => !o || Object.values(o).every(v => v === 0 || v === .5 || v === 1)));
function revisa(d) {
  if (!d || !gatosBien(d.gatos) || !Array.isArray(d.hechas) || !d.hechas.every(c => c && CLASES[c.n] && evBien(c.ev) && Number.isFinite(c.seg) && (!c.nota || Number.isFinite(c.nota.total)))) return false;
  if (d.medias && !Object.entries(d.medias).every(([n, c]) => c && String(c.n) === n && revisaCur(c))) return false;
  return !d.cur || revisaCur(d.cur);
}
function revisaCur(c) {
  return (!c.antes || (!c.antes.antes && revisaCur(c.antes))) && !!CLASES[c.n] && evBien(c.ev) && Number.isFinite(c.seg) && Array.isArray(c.l) && Number.isInteger(c.i) && c.i >= 0 && c.i < c.l.length && c.l.every(p => p && PANT[p.k] && !!p.s && typeof p.s === 'object' && (!PANT[p.k].dato || PANT[p.k].dato(p, CLASES[c.n])));
}
/* {ok, est} · {ok, gatos} si es del avance anterior · {ok:false, por}. Nunca toca lo que hay en pantalla. */
function leeArchivo(t) {
  let o; const mal = (es, en) => ({ ok: false, por: [es + ' No se ha cambiado nada.', en + ' Nothing was changed.'] });
  try { o = JSON.parse(t); } catch { return mal('El archivo está dañado o incompleto.', 'The file is damaged or incomplete.'); }
  const viejo = o && o.formato === 'el-maullido';
  if (!o || (o.formato !== FORMATO && !viejo)) return mal('Ese archivo no es un avance de esta web.', 'That is not a progress file from this site.');
  if (!(o.version <= VERSION)) return mal('Ese avance es de una versión más nueva de la web. Abre el enlace actualizado.', 'That file is from a newer version of the site.');
  if (suma(JSON.stringify(o.datos)) !== o.suma) return mal('El archivo está dañado: cambió después de guardarlo.', 'The file is damaged: it changed after it was saved.');
  if (viejo) { const g = o.datos && o.datos.gatos; return gatosBien(g) ? { ok: true, gatos: g.map(x => ({ nombre: x.nombre, pelo: x.pelo, g: x.g })) } : mal('A ese archivo le faltan los gatos.', 'The cats are missing in that file.'); }
  return revisa(o.datos) ? { ok: true, est: o.datos } : mal('Al archivo le falta información.', 'The file is missing information.');
}
const dos = n => String(n).padStart(2, '0');
const nombreArchivo = () => { const d = new Date(), n = E.cur ? E.cur.n : E.hechas.length ? E.hechas[E.hechas.length - 1].n : 0; return `avance-dos-gatos-${n === 'ex' ? 'examen' : CLASES[n] && CLASES[n].partes ? 'prueba-semana' + CLASES[n].sem : 'clase' + dos(n)}-${d.getFullYear()}${dos(d.getMonth() + 1)}${dos(d.getDate())}-${dos(d.getHours())}${dos(d.getMinutes())}.json`; };
let DESC; const descargas = (async () => { try { return window.claude && claude.use ? await claude.use('downloads') : null; } catch { return null; } })(); descargas.then(d => { DESC = d; });
async function guardaComo(nombre, datos) {
  if (DESC) return DESC.save({ filename: nombre, data: datos });
  if (window.claude && claude.use) { const d = await Promise.race([descargas, new Promise(r => setTimeout(r, 6000))]); if (!d) throw new Error('sin-descargas'); return d.save({ filename: nombre, data: datos }); }
  const u = URL.createObjectURL(new Blob([datos], { type: 'application/json' })), a = h('a', { href: u, download: nombre }); document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 4000);
}
/* copia de emergencia en este navegador: se ofrece, nunca se carga sola */
const COPIA = 'dos-gatos-copia';
function copiaGuarda() { try { localStorage.setItem(COPIA, JSON.stringify({ f: Date.now(), t: aTexto(E) })); } catch { } }
function copiaLee() { try { const o = JSON.parse(localStorage.getItem(COPIA)), r = o && leeArchivo(o.t); return r && r.est && (r.est.cur || r.est.hechas.length) ? { f: o.f, est: r.est } : null; } catch { return null; } }

/* ---------- voz y sonidos ---------- */
let sono = null; const suena = k => { try { if (sono) sono.pause(); sono = new Audio(`voz/${k}.mp3`); sono.play().catch(() => { }); } catch { } };
/* las frases que concuerdan tienen dos grabaciones: _o y _a */
const vozDe = v => v ? v.replace(/\{o([AB])\}/, (_, L) => E.gatos['AB'.indexOf(L)].g) : null;
let AC; function nota(l) { try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); l.forEach(([f, t, d]) => { const o = AC.createOscillator(), g = AC.createGain(), a = AC.currentTime + t; o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, a); g.gain.exponentialRampToValueAtTime(.14, a + .015); g.gain.exponentialRampToValueAtTime(.0001, a + d); o.connect(g).connect(AC.destination); o.start(a); o.stop(a + d + .02); }); } catch { } }
const ding = () => nota([[659, 0, .16], [988, .09, .3]]), clonc = () => nota([[196, 0, .16], [147, .1, .24]]);
