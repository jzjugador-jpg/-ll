/* Atajos para escribir las clases. Lo que significa cada paso está explicado arriba de js/escena.js */
const PASOS = (() => {
  const P = k => (...a) => [k, ...a], o = (i, t, es, x = {}) => ({ i, t, es, ...x }), n = (n, t, es, x = {}) => ({ n: String(n), t, es, ...x }), en = (id, t, es, x = {}) => ({ en: id, t, es, ...x }), fr = (t, es, x = {}) => ({ t, es, ...x });
  const L = { e: P('e'), d: P('d'), y: P('y'), pon: P('pon'), va: P('va'), sale: P('sale'), viste: P('viste'), puf: P('puf'), anima: P('anima'), cara: P('cara'), rot: P('rot'), piensa: P('piensa'), f: P('fun'), cam: P('cam'), clima: P('clima'), fx: P('fx'), ms: P('ms'), conf: P('conf'), vista: P('vista'), hora: P('hora'), liga: P('liga'), let_: P('let'), cl: P('cl'), c: P('c'), p: P('p'), t: P('t'), tea: P('tea'), a: P('||'), o, n, en, fr };
  /* tú a la izquierda y alguien a la derecha */
  L.yo = L.pon('yo', 21, 45, { de: 'izq' }); L.ll = (id, x = {}) => L.pon(id, x.x || 77, x.h || 48, { de: 'der', ...x });
  /* lo que alguien pidió le llega y se lo come */
  L.come = (i, quien) => [L.pon('com', 50, 20, { q: i, y: 40, de: 'cae' }), L.va('com', { x: 72, y: 12, h: 13 }, 500), L.fx('mastica'), L.anima(quien, 'j'), L.va('com', { h: 0 }, 700), L.sale('com')];
  /* se abre la puerta en otro sitio */
  L.puerta = (f, cl = '') => [L.fx('viento'), L.f(f), L.clima(cl)];
  return L;
})();
if (typeof module !== 'undefined') module.exports = PASOS;
