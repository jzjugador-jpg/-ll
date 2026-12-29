/* ── LA GRAMÁTICA QUE UNE LAS CARTAS ── la comparten los dos juegos; las cartas y las formas de cada idioma están en su lengua.js
   Cualquier frase bien formada tiene consecuencia en la historia, aunque no sea la que se buscaba.
   FORMAS: [nombre (o función que lo decide con las cartas), patrón de tipos de carta, en qué puesto va la cosa]
   lee(cartas) → {f: forma, o: objeto, t: frase escrita}, o null si no es una frase */
function lee(ids) {
  if (!ids.length) return null;
  let r = ids.slice(), h = false; if (CARTA[r[0]].k === 'HOLA') { h = true; r.shift(); }
  if (!r.length) return { f: 'hola', o: null, t: CURSO.hola + (CURSO.punto || '.') };
  const ks = r.map(i => CARTA[i].k).join(' '), F = FORMAS.find(f => f[1].test(ks)); if (!F) return null; const f = typeof F[0] === 'function' ? F[0](r) : F[0]; if (!f) return null;
  return { f, o: F[2] !== undefined ? r[F[2]] : null, t: (h ? CURSO.hola + (CURSO.punto || '.') + ' ' : '') + ESCRIBE(r.map(i => CARTA[i].t).join(' '), PREG.includes(f)) };
}
const cumple = (r, ok) => !!r && ok.some(e => { const [f, o] = e.split(':'); return f === r.f && (!o || o === '*' || o === r.o); });
/* ¿se puede todavía resolver lo que falta con las cartas que quedan? */
function posibles(mano, tope = 5) {
  const R = [], usa = (sec, resto) => { const l = lee(sec); if (l) R.push({ ...l, sec: sec.slice() }); if (sec.length < tope) for (const i of new Set(resto)) { const q = resto.slice(); q.splice(q.indexOf(i), 1); usa([...sec, i], q); } };
  usa([], mano.filter(i => i !== 'hello')); return R;
}
function resoluble(mano, metas) {
  if (!metas.length) return true;
  return posibles(mano).some(p => { if (!cumple(p, metas[0])) return false; const q = mano.slice(); p.sec.forEach(i => q.splice(q.indexOf(i), 1)); return resoluble(q, metas.slice(1)); });
}
/* nombre de archivo de una frase grabada */
function clave(q, t) { let h = 2166136261, k = 5381; for (const c of q + '|' + t) { const n = c.codePointAt(0); h = Math.imul(h ^ n, 16777619) >>> 0; k = (Math.imul(k, 33) ^ n) >>> 0; } return h.toString(36) + k.toString(36); }
/* une la historia (qué pasa) con el guion (en qué orden se enseña). Un número en el guion es un paso de la historia; [clase, paso], de otra clase */
const montaClases = (H, G) => (x, s) => { const h = H(x, s), g = G(VAR[x], x); return h.map(c => {
  const P = g[c.id].map((p, i, L) => ({ k: 'parte', i: i + 1, de: L.length, n: p.n, por: p.por }));
  return { ...c, partes: P, pasos: g[c.id].flatMap((p, i) => [P[i], ...p.s.map((y, j) => typeof y === 'number' ? c.pasos[y] : Array.isArray(y) ? h[y[0] - 1].pasos[y[1]] : y.k === 'explica' ? { ...y, v: ESCENAS[y.t], id: [c.id, i + 1, j].join('.') } : y)]) };
}); };
/* la frase del ejercicio con su hueco lleno, escrita como se debe */
const conHueco = (t, ok) => { const r = t.replace('___', ok).replace(/¿ /g, '¿'); return CURSO.id === 'fr' ? r : r.replace(/ ([?.？。])/g, '$1'); };
/* una frase que suena dentro de una explicación: qué se dice, qué significa y quién la dice (js/teatro.js) */
const oral = (t, es, q = 'yo') => ({ t, es, q }), dichos = v => v && typeof v === 'object' ? 't' in v && 'es' in v && 'q' in v ? [v] : Object.values(v).flatMap(dichos) : [];
if (typeof module !== 'undefined') module.exports = { oral, dichos, montaClases, conHueco, lee, posibles, cumple, resoluble, clave };
