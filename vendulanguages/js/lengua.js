/* ── EL IDIOMA: las cartas y la gramática que las une ──
   Cualquier frase bien formada tiene consecuencia en la historia, aunque no sea la que se buscaba.
   Este archivo lo usa también herramientas/lineas.js para saber qué voces hay que grabar. */
const VAR = {
  horse:    { t: 'a horse', es: 'un caballo', nom: 'Gary', de: 'Kentucky', pide: 'I want a horse.', pideEs: 'Quiero un caballo.', come: 'apple', lio: 'Alguien pidió un caballo. Y el caballo vino.' },
  moon:     { t: 'the moon', es: 'la luna', nom: 'Bob', de: 'the sky', deEs: 'el cielo', pide: 'I want the moon.', pideEs: 'Quiero la luna.', come: 'icecream', lio: 'Alguien pidió la luna. Y la luna bajó.' },
  sandwich: { t: 'a sandwich', es: 'un sándwich', nom: 'Steve', de: 'the kitchen', deEs: 'la cocina', pide: 'I want a sandwich.', pideEs: 'Quiero un sándwich.', come: 'hat', lio: 'Alguien pidió un sándwich. No dijo de qué tamaño, ni que no estuviera vivo.' }
};
/* tipo: p = persona (mostaza) · v = verbo (rojo) · q = pregunta (azul) · n = cosa o lugar (verde) · x = cortesía */
const CARTA = {
  hello: { t: 'Hello', k: 'HOLA', c: 'x', es: 'hola' }, please: { t: 'please', k: 'PLEASE', c: 'x', es: 'por favor', img: 'coin' },
  im: { t: "I'm", k: 'IM', c: 'p', es: 'yo soy / estoy' }, youre: { t: "You're", k: 'YOURE', c: 'p', es: 'tú eres / estás' }, areyou: { t: 'are you', k: 'AREYOU', c: 'p', es: '¿eres…?' },
  iwant: { t: 'I want', k: 'IWANT', c: 'v', es: 'yo quiero', img: 'claw' }, youwant: { t: 'you want', k: 'YOUWANT', c: 'v', es: 'tú quieres', img: 'claw' }, do: { t: 'do', k: 'DO', c: 'q', es: 'el portero: abre la pregunta', img: 'portero' },
  who: { t: 'Who', k: 'WHO', c: 'q', es: '¿quién?', img: 'stool' }, what: { t: 'What', k: 'WHAT', c: 'q', es: '¿qué?', img: 'plate' }, whats: { t: "What's", k: 'WHATS', c: 'q', es: '¿cuál es?', img: 'plate' }, where: { t: 'Where', k: 'WHERE', c: 'q', es: '¿dónde?', img: 'pin' },
  yname: { t: 'your name', k: 'YNAME', c: 'n', es: 'tu nombre' }, from: { t: 'from', k: 'FROM', c: 'v', es: 'de (origen)' }, name: { t: '{N}', k: 'NAME', c: 'n', es: 'tu nombre de verdad' },
  coffee: { t: 'coffee', k: 'N', c: 'n', es: 'café', img: 'coffee' }, key: { t: 'a key', k: 'N', c: 'n', es: 'una llave', img: 'key' }, sun: { t: 'the sun', k: 'N', c: 'n', es: 'el sol', img: 'sun' }, hat: { t: 'a hat', k: 'N', c: 'n', es: 'un sombrero', img: 'hat' },
  pancakes: { t: 'pancakes', k: 'N', c: 'n', es: 'panquecas', img: 'pancakes' }, water: { t: 'water', k: 'N', c: 'n', es: 'agua', img: 'water' }, icecream: { t: 'ice cream', k: 'N', c: 'n', es: 'helado', img: 'icecream' }, apple: { t: 'an apple', k: 'N', c: 'n', es: 'una manzana', img: 'apple' },
  texas: { t: 'Texas', k: 'P', c: 'n', es: 'Texas', img: 'p_texas' }, alaska: { t: 'Alaska', k: 'P', c: 'n', es: 'Alaska', img: 'p_alaska' }, florida: { t: 'Florida', k: 'P', c: 'n', es: 'Florida', img: 'p_florida' }, newyork: { t: 'New York', k: 'P', c: 'n', es: 'Nueva York', img: 'p_newyork' }
};
const FORMAS = [
  ['soy', /^IM (N|NAME)$/, 1], ['soyde', /^IM FROM P$/, 2], ['eres', /^YOURE (N|NAME)$/, 1], ['eresde', /^YOURE FROM P$/, 2],
  ['quien', /^WHO AREYOU$/], ['nombre', /^WHATS YNAME$/], ['donde', /^WHERE AREYOU FROM$/], ['eresq', /^AREYOU (N|NAME)$/, 1], ['eresdeq', /^AREYOU FROM P$/, 2],
  ['quequieres', /^WHAT DO YOUWANT$/], ['quieresq', /^DO YOUWANT N$/, 2], ['quiero', /^IWANT N$/, 1], ['quieroP', /^IWANT N PLEASE$/, 1], ['tuquieres', /^YOUWANT N$/, 1]
];
const PREG = ['quien', 'nombre', 'donde', 'eresq', 'eresdeq', 'quequieres', 'quieresq'];
/* cartas → {f: forma, o: objeto, t: frase escrita} o null si no es inglés */
function lee(ids) {
  if (!ids.length) return null;
  let r = ids.slice(), h = false; if (CARTA[r[0]].k === 'HOLA') { h = true; r.shift(); }
  if (!r.length) return { f: 'hola', o: null, t: 'Hello.' };
  const ks = r.map(i => CARTA[i].k).join(' '), F = FORMAS.find(f => f[1].test(ks)); if (!F) return null;
  let t = r.map(i => CARTA[i].t).join(' ').replace(' please', ', please'); t = t[0].toUpperCase() + t.slice(1) + (PREG.includes(F[0]) ? '?' : '.');
  return { f: F[0], o: F[2] ? r[F[2]] : null, t: (h ? 'Hello. ' : '') + t };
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
const PAISES = [['Venezuela', 'Venezuela'], ['Colombia', 'Colombia'], ['Mexico', 'México'], ['Peru', 'Perú'], ['Ecuador', 'Ecuador'], ['Chile', 'Chile'], ['Argentina', 'Argentina'], ['Bolivia', 'Bolivia'], ['Panama', 'Panamá'], ['Costa Rica', 'Costa Rica'], ['Cuba', 'Cuba'], ['the Dominican Republic', 'Rep. Dominicana'], ['Guatemala', 'Guatemala'], ['Honduras', 'Honduras'], ['El Salvador', 'El Salvador'], ['Nicaragua', 'Nicaragua'], ['Paraguay', 'Paraguay'], ['Uruguay', 'Uruguay'], ['Puerto Rico', 'Puerto Rico'], ['Spain', 'España']];
/* nombre de archivo de una frase grabada */
function clave(q, t) { let h = 2166136261, k = 5381; for (const c of q + '|' + t) { const n = c.codePointAt(0); h = Math.imul(h ^ n, 16777619) >>> 0; k = (Math.imul(k, 33) ^ n) >>> 0; } return h.toString(36) + k.toString(36); }
/* cada personaje contesta con lo suyo a cualquier pregunta que se pueda formar */
const GENTE = {
  dot: { quien: "I'm Dot.", donde: "I'm from New Jersey.", quequieres: 'I want quiet, please.' }, walt: { quien: "I'm Walt.", donde: "I'm from Texas.", quequieres: 'I want pancakes, please.' }, june: { quien: "I'm June.", donde: "I'm from Ohio.", quequieres: 'I want coffee.' }, earl: { quien: "I'm Earl.", donde: "I'm from the kitchen.", quequieres: 'I want quiet!' }
};
const COMUN = { hola: 'Hello.', no: "No, I'm not.", si: 'Yes, I am.', gracias: 'No, thank you.', que: 'What?', eh: 'Huh?' };
if (typeof module !== 'undefined') module.exports = { VAR, CARTA, lee, posibles, clave, PAISES, GENTE, COMUN, cumple, resoluble };
