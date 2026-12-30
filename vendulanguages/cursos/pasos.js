/* Atajos para escribir las clases. Lo que significa cada paso está explicado arriba de js/escena.js */
const PASOS = (() => {
  const P = k => (...a) => [k, ...a], o = (i, t, es, x = {}) => ({ i, t, es, ...x }), n = (n, t, es, x = {}) => ({ n: String(n), t, es, ...x }), en = (id, t, es, x = {}) => ({ en: id, t, es, ...x }), fr = (t, es, x = {}) => ({ t, es, ...x });
  const L = { e: P('e'), d: P('d'), y: P('y'), pon: P('pon'), va: P('va'), sale: P('sale'), viste: P('viste'), puf: P('puf'), anima: P('anima'), cara: P('cara'), rot: P('rot'), piensa: P('piensa'), f: P('fun'), cam: P('cam'), clima: P('clima'), fx: P('fx'), ms: P('ms'), conf: P('conf'), vista: P('vista'), hora: P('hora'), liga: P('liga'), let_: P('let'), cl: P('cl'), c: P('c'), p: P('p'), t: P('t'), tea: P('tea'), gus: P('gus'), sacude: P('sacude'), patina: P('patina'), grita: P('grita'), mus: P('mus'), quie: P('quie'), vuela: P('vuela'), traga: P('traga'), cuen: P('cuen'), duele: P('duele'), hiela: P('hiela'), halla: P('halla'), tira: P('tira'), compra: P('compra'), soy: P('soy'), a: P('||'), o, n, en, fr };
  /* tú a la izquierda y alguien a la derecha */
  L.yo = L.pon('yo', 21, 45, { de: 'izq' }); L.ll = (id, x = {}) => L.pon(id, x.x || 77, x.h || 48, { de: 'der', ...x });
  /* lo que alguien pidió le llega y se lo come */
  L.come = (i, quien) => [L.traga(quien, i)];
  /* se abre la puerta en otro sitio */
  L.puerta = (f, cl = '') => [L.fx('viento'), L.f(f), L.clima(cl)];
  return L;
})();
/* El mismo curso, explicado en el otro idioma. Las frases traducidas están en cursos/<curso>/otro.js.
   Si se explica en el mismo idioma que se aprende (solo), no hay traducción: lo que significa se ve en el dibujo y en la escena */
const TRADUCE = (C, T, solo) => {
  const g = t => t && (T.g[t] || t), s = t => t && (solo ? '' : T.s[t] || t), n = t => t && (T.n?.[t] || t);
  const op = o => ({ ...o, ...(o.es !== undefined && { es: s(o.es) }), ...(o.e && { e: g(o.e) }), ...(o.n && { n: n(o.n) }), ...(o.s && { s: L(o.s) }) });
  const L = P => P && P.map(p => { const [k, a, b, c] = p; if (k === '||') return [k, ...p.slice(1).map(L)]; if (k === 'e') return [k, g(a)]; if (k === 'd') return [k, a, b, s(c)]; if (k === 'y') return [k, a, s(b)]; if (k === 'let' && a) return [k, a.map(([x, y]) => [n(x), y])];
    if (['cuen', 'duele', 'halla', 'tira', 'compra', 'soy'].includes(k)) { const i = k === 'cuen' || k === 'halla' ? 3 : 2, d = p[i + 1] || {}; return [...p.slice(0, i), p[i].map(([m, t, w, z]) => [m, t, s(w), z]), { ...d, ...(d.e && { e: g(d.e) }), ...(d.guia && { guia: g(d.guia) }) }]; } if (k === 'hiela') return [k, a, b, s(c)];
    if (k === 'vuela') return [k, a, b.map(([f, m, t, w, ...z]) => [f, n(m), t, s(w), ...z]), { ...c, ...(c?.e && { e: g(c.e) }), ...(c?.guia && { guia: g(c.guia) }) }]; if (k === 'gus' || k === 'quie') { const d = p[4] || {}; return [k, a, [b[0], s(b[1]), b[2]], [c[0], s(c[1]), c[2]], { ...d, ...(d.e && { e: g(d.e) }), ...(d.guia && { guia: g(d.guia) }) }]; } if (k === 'grita') return [k, a, s(b), c]; if (k === 'tea') return [k, a, b?.map(([i, t, w]) => [i, t, s(w)])]; if (k === 'c' || k === 'p' || k === 't') return [k, g(a), b.map(op), c && { ...c, antes: L(c.antes) }]; return p; });
  const K = c => ({ ...c, ini: L(c.ini), e: g(c.e), ...(c.s && { s: L(c.s) }), ...(c.f && { f: g(c.f) }) });
  return { ...C, solo, actos: Object.fromEntries(Object.entries(C.actos).map(([k, v]) => [k, L(v)])), tx: Object.fromEntries(Object.entries(C.tx).map(([k, v]) => [k, g(v)])), llama: L(C.llama), clases: C.clases.map(K), fin: K(C.fin) };
};
if (typeof module !== 'undefined') module.exports = PASOS;
