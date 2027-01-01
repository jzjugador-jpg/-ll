/* EL EXAMEN Y LAS PRUEBAS DE CADA SEMANA. Un solo intento, con reloj y sin ayudas: ni pistas, ni «¿Estás seguro?», ni volver atrás. El resultado se ve al final.
   CLASES.ex es la muestra del examen: sirve para ver el formato y no cuenta en el avance. sem: qué semana mide cada cosa.
   s: órdenes que valen; el primero es el que se enseña al corregir. */
CLASES.ex = {
  n: 'ex', partes: ['frases', 'texto', 'fotos', 'preg'], pts: { frases: 4, texto: 3, fotos: 4, preg: 6 }, t: ['Examen final', 'Final exam'], port: ['sala', 'b,50,33,46,s a,81,6,46,s', ''], obj: ['Cuentas una historia entera tú solo.', 'You tell a whole story on your own.'],
  frases: [
    { sem: 1, seg: 75, f: 'cocina', d: 'b,42,2,72,s,tiembla 🍗,78,50,28', q: ['Cómo es siempre, cómo está hoy y por qué', 'What {hB} is always like, how {hB} is today and why'],
      s: [['{B}', 'es', 'muy perezos{oB},', 'pero hoy', 'está', 'nervios{oB}', 'porque', 'tiene', 'hambre'], ['{B}', 'es', 'muy perezos{oB},', 'pero hoy', 'tiene', 'hambre', 'porque', 'está', 'nervios{oB}']], x: ['son', 'tengo'] },
    { sem: 1, seg: 75, f: 'sala', d: 'a,28,6,54,d 💤,44,54,22 b,72,4,56,h', q: ['{A} tiene mucho sueño. {B} respira hondo y abre la boca.', '{A} is very sleepy. {B} takes a deep breath and opens {hiB} mouth.'],
      s: [['{A}', 'quiere', 'dormir,', 'pero', 'no', 'puede:', '{B}', 'va a', 'cantar', 'otra vez']], x: ['va', 'puedo'] },
    { sem: 2, seg: 60, f: 'cocina', d: 'a,30,2,64,d 💤,46,56,24', q: ['La respuesta es: «Porque ahí nadie l{oA} molesta». ¿Cuál es la pregunta?', 'The answer is: “Because nobody bothers {hA} there.” What is the question?'],
      s: [['¿Por qué', '{A}', 'duerme', 'en la nevera', 'todos los días?'], ['¿Por qué', 'duerme', '{A}', 'en la nevera', 'todos los días?']], x: ['dorme', '¿Porque', 'dormo'] },
    { sem: 2, seg: 75, f: 'sala', d: 'b,38,4,60,o ⏰,14,8,28 🐟,76,40,32,flota', q: ['La mañana de {B} y el pez', 'The morning of {B} and the fish'],
      s: [['Todas las mañanas', '{B}', 'se despierta,', 'mira el pez', 'y', 'lo', 'saluda', 'con una pata']], x: ['la', 'despierta,', 'le'] },
    { sem: 3, seg: 75, f: 'cocina', d: 'a,34,4,66,o 🍗,72,6,34,r40 🍗,86,4,26,r120', q: ['Anoche, en la cocina', 'Last night, in the kitchen'],
      s: [['Anoche', '{A}', 'abrió', 'la nevera,', 'se comió', 'el pollo', 'y', 'no', 'dijo', 'nada']], x: ['abre', 'dice', 'comí'] },
    { sem: 3, seg: 75, f: 'pasillo', d: 'b,50,4,60,s,tiembla ❄️,24,50,30 ❄️,78,56,26', q: ['La vida de {B} antes de conocerte', 'The life of {B} before {hB} met you'],
      s: [['Antes', '{B}', 'vivía', 'en una caja', 'y', 'siempre', 'tenía', 'frío'], ['Antes', '{B}', 'siempre', 'tenía', 'frío', 'y', 'vivía', 'en una caja'], ['Antes', '{B}', 'tenía', 'frío', 'y', 'siempre', 'vivía', 'en una caja'], ['Antes', '{B}', 'siempre', 'vivía', 'en una caja', 'y', 'tenía', 'frío']], x: ['vive', 'tiene', 'era'] },
    { sem: 4, seg: 75, f: 'sala', d: 'b,50,33,46,d 🌧️,18,52,34 a,82,4,46,s 💥,68,20,28', q: ['Qué pasaba y qué pasó de repente', 'What was going on and what suddenly happened'],
      s: [['Llovía', 'y', 'todos', 'dormían', 'cuando', '{A}', 'rompió', 'la ventana', 'del salón']], x: ['llovió', 'rompía', 'duermen'] },
    { sem: 4, seg: 75, f: 'pasillo', d: 'a,40,4,64,n 🚪,74,4,72', q: ['{A} es famos{oA}, pero tiene un problema', '{A} is famous, but has a problem'],
      s: [['{A}', 'conoce', 'a todos los vecinos,', 'pero', 'todavía', 'no', 'sabe', 'abrir', 'la puerta'], ['{A}', 'conoce', 'a todos los vecinos,', 'pero', 'no', 'sabe', 'abrir', 'la puerta', 'todavía'], ['{A}', 'conoce', 'a todos los vecinos,', 'pero', 'no', 'sabe', 'todavía', 'abrir', 'la puerta']], x: ['sé', 'conozco', 'saber'] }
  ],
  /* un texto entero, frase a frase. La primera opción es la buena; en pantalla salen mezcladas. */
  texto: { seg: 210, t: ['La noche del ruido', 'The night of the noise'], l: [
    { sem: 3, o: ['Era domingo y llovía mucho.', 'Es domingo y llovía mucho.', 'Estaba domingo y llovía mucho.'] },
    { sem: 1, o: ['{B} estaba en el sofá y tenía sueño.', '{B} era en el sofá y tenía sueño.', '{B} estaba en el sofá y era sueño.'] },
    { sem: 4, o: ['De repente, {A} oyó un ruido en la cocina.', 'De repente, {A} oía un ruido en la cocina.', 'De repente, {A} oí un ruido en la cocina.'] },
    { sem: 2, o: ['Se levantó y fue a mirar.', 'Levantó y fue a mirar.', 'Me levantó y fue a mirar.'] },
    { sem: 2, o: ['Vio el pollo en la mesa y lo tiró al suelo.', 'Vio el pollo en la mesa y la tiró al suelo.', 'Vio el pollo en la mesa y tiró lo al suelo.'] },
    { sem: 3, o: ['{B} bajó, comió y se durmió otra vez.', '{B} bajó, comió y se dormió otra vez.', '{B} bajó, comí y se durmió otra vez.'] }] },
  fotos: { seg: 150, mira: 40, t: ['Cuenta qué pasó anoche', 'Tell what happened last night'], f: [['sala', 'b,50,33,46,d a,80,6,44,d 🌙,18,58,26', 'noche'], ['sala', 'a,36,6,62,h 🍗,74,48,36', 'noche'], ['cocina', 'a,42,4,66,o', ''], ['cocina', 'a,36,4,66,h 🍗,72,6,36 🍗,86,6,26', ''], ['sala', 'a,34,6,56,s 🏺,68,6,38,r40 💥,72,42,36', 'noche'], ['sala', 'b,50,33,46,s ❗,74,50,34', 'noche'], ['pasillo', 'a,50,22,54,s 📦,50,2,52', ''], ['sala', 'a,28,6,50,o b,70,4,56,o ☀️,50,62,30', '']] },
  preguntas: [
    { sem: 1, seg: 60, q: ['¿Cómo eres y qué haces un día normal?', 'What are you like and what do you do on a normal day?'], i: '⏰' },
    { sem: 3, seg: 60, q: ['¿Qué hiciste el fin de semana pasado?', 'What did you do last weekend?'], i: '📅' },
    { sem: 4, seg: 75, q: ['Cuando eras pequeño, ¿qué hacías siempre? ¿Y qué pasó un día?', 'When you were little, what did you always do? And what happened one day?'], i: '👶' }]
};
const XPARTES = { palabras: ['Palabras', 'Words'], frases: ['Frases', 'Sentences'], texto: ['Texto', 'Text'], fotos: ['Historia', 'Story'], preg: ['Preguntas', 'Questions'], nota: ['Nota', 'Result'] };
const esEx = n => !!CLASES[n].partes, enExamen = () => vista === 'clase' && !!E.cur && esEx(E.cur.n), enPartes = k => cl().partes.indexOf(k);
const cuantos = (c, k) => k === 'palabras' ? c.palabras.n : k === 'texto' ? c.texto.l.length : k === 'fotos' ? c.fotos.f.length : (k === 'preg' ? c.preguntas : c.frases).length, tope = (c, k) => cuantos(c, k) * c.pts[k];
function montaPrueba(n) {
  const c = CLASES[n], l = [];
  c.partes.forEach((k, x) => { l.push({ k: 'xini', x }); if (k === 'palabras') { const w = flojas(c.palabras.n, c.palabras.de), m = baraja(w, 11), c0 = chocan(m.slice(0, 4)) || chocan(m.slice(4)); if (c0) { const i = m.indexOf(c0[1]), j = (i + 4) % 8; [m[i], m[j]] = [m[j], m[i]]; } for (let i = 0; i < m.length; i += 4) l.push({ k: 'xpares', g: i / 4, ids: m.slice(i, i + 4) }); } else if (k === 'frases' || k === 'preg') (k === 'preg' ? c.preguntas : c.frases).forEach((_, y) => l.push({ k: k === 'preg' ? 'xpreg' : 'xfrase', x: y })); else l.push({ k: 'x' + k }); });
  l.push({ k: 'xnota' }); l.forEach(p => { p.s = {}; }); return { n, l, i: 0, ev: {}, seg: 0 };
}
function montaExamen() { return { ...montaPrueba('ex'), muestra: 1, antes: E.cur }; }
function abreExamen() { pregunta(['Es una muestra: no cuenta en el avance y el examen de verdad llevará otras frases. ¿Abrirla?', 'This is a sample: it doesn’t count and the real exam will have other sentences. Open it?'], ['Ver la muestra', 'See the sample'], () => { E.cur = montaExamen(); toca(); ve('clase'); }); }
function saleExamen() { E.cur = E.cur.antes || null; toca(); ve('inicio'); }

/* ---------- el reloj ---------- corre con el tiempo real, se guarda con el avance y solo lo para la pausa del profe */
const mmss = ms => { const t = Math.max(0, Math.ceil(ms / 1000)); return Math.floor(t / 60) + ':' + dos(t % 60); };
const corre = p => { const P = PANT[p.k]; return !!P.tiempo && P.tiempo(p) > 0 && !E.cur.pausa; };
const relojX = p => h('div', { class: 'reloj' + (p.s.q <= 10000 ? ' poco' : ''), id: 'reloj', role: 'timer', 'aria-live': 'off' }, h('b', {}, mmss(p.s.q)), h('i', { style: `--p:${p.s.q / PANT[p.k].total(p) * 100}%` }));
const arranca = p => { if (p.s.q == null) p.s.q = PANT[p.k].total(p); };
let tic = Date.now(), nTic = 0;
setInterval(() => {
  const d = Math.min(2500, Date.now() - tic); tic = Date.now(); if (!enExamen()) return; const p = pant(); if (!corre(p)) return;
  const a = p.s.q; p.s.q = Math.max(0, a - d); if (a > 10000 && p.s.q <= 10000) nota([[523, 0, .12]]);
  if (!p.s.q) { clonc(); PANT[p.k].fuera(p); toca(); pinta(); return; }
  const r = $('#reloj'); if (r) { r.classList.toggle('poco', p.s.q <= 10000); r.firstChild.textContent = mmss(p.s.q); r.lastChild.style.setProperty('--p', p.s.q / PANT[p.k].total(p) * 100 + '%'); } if (++nTic % 20 === 0) copiaGuarda();
}, 200);

/* ---------- corregir ---------- */
const piezas = x => baraja([...x.s[0], ...x.x], semilla(x.s[0].join(''))), armada = (p, x) => (p.s.l || []).map(i => piezas(x)[i]);
const okFrase = p => { const f = cl().frases[p.x], l = armada(p, f).join('|'); return f.s.some(o => o.join('|') === l); };
const lineaSi = l => l.map(nom).join(' ');
/* todo lo que se responde, con su grupo (semana en el examen, día en la prueba), los puntos y lo que pasa al avance */
function corrige(c) {
  const C = CLASES[c.n], de = k => c.l.filter(p => p.k === k), ev = {}, por = {}, gr = x => x.sem ? [x.sem] : [...new Set((x.ve ? Object.keys(x.ve) : x.e ? [x.e] : []).map(k => ESTR[k].g))], items = [], pals = [];
  const pon = (g, v) => g.forEach(k => { (por[k] = por[k] || []).push(v); }), pts = Object.fromEntries(C.partes.map(k => [k, 0]));
  de('xpares').forEach((p, i) => { const m = p.s.m || {}, r = Object.fromEntries(p.ids.map(w => [w, m[w] === w ? 1 : 0])); ev['x_pal' + i] = { t: 'pal', p: r }; Object.entries(r).forEach(([w, v]) => { pts.palabras += v * C.pts.palabras; if (!v) pals.push(w); }); });
  de('xfrase').forEach(p => { const f = C.frases[p.x], l = armada(p, f), ok = okFrase(p); items.push({ ok, suya: lineaSi(l), buena: lineaSi(f.s[0]) }); if (ok) pts.frases += C.pts.frases; pon(gr(f), ok ? 1 : 0); if (f.ve) ev['x_f' + p.x] = { t: 'arma', e: ok ? Object.fromEntries(Object.keys(f.ve).map(k => [k, 1])) : juzga(f, l).e }; });
  const v = (de('xtexto')[0] || { s: {} }).s.v || []; C.texto.l.forEach((x, i) => { const ok = v[i] === 0; items.push({ ok, suya: v[i] == null ? '' : nom(x.o[v[i]]), buena: nom(x.o[0]) }); if (ok) pts.texto += C.pts.texto; pon(gr(x), ok ? 1 : 0); if (x.e) ev['x_t' + i] = { t: 'rec', e: { [x.e]: ok ? 1 : 0 } }; });
  const m = (de('xfotos')[0] || { s: {} }).s.m || {}; C.fotos.f.forEach((f, i) => { const z = m[i] ? 1 : 0; pts.fotos += z * C.pts.fotos; if (f[3]) { pon(gr({ e: f[3] }), z); ev['x_h' + i] = { t: 'usa', e: { [f[3]]: z } }; } });
  de('xpreg').forEach(p => { const q = C.preguntas[p.x], z = p.s.v || 0; pts.preg += z * C.pts.preg; if (q.e) { pon(gr(q), z); ev['x_p' + p.x] = { t: 'usa', e: { [q.e]: z } }; } });
  return { items, pals, por, pts, ev, total: Object.values(pts).reduce((a, b) => a + b, 0) };
}

/* ---------- pantallas ---------- */
const XINI = {
  palabras: { i: '👀', t: ['Palabras', 'Words'], s: c => [`Ocho palabras con su foto, de cuatro en cuatro. ${c.palabras.seg} segundos cada vez.`, `Eight words and their pictures, four at a time. ${c.palabras.seg} seconds each.`] },
  frases: { i: '✏️', t: ['Frases largas', 'Long sentences'], s: c => [`${c.frases.length} frases. Más o menos un minuto para cada una.`, `${c.frases.length} sentences. About a minute for each one.`] },
  texto: { i: '🏠', t: ['Un texto entero', 'A whole text'], s: c => [`${c.texto.l.length} frases seguidas que forman una historia. Tienes ${mmss(c.texto.seg * 1000)}.`, `${c.texto.l.length} sentences in a row that make a story. You have ${mmss(c.texto.seg * 1000)}.`] },
  fotos: { i: '🌙', t: ['Cuenta la historia', 'Tell the story'], s: c => c.n === 'ex' ? [`Ocho fotos de anoche. Las miras ${c.fotos.mira} segundos y después hablas hasta ${mmss(c.fotos.seg * 1000)}.`, `Eight pictures from last night. You look for ${c.fotos.mira} seconds, then you talk for up to ${mmss(c.fotos.seg * 1000)}.`] : [`Seis fotos, cada una con su dibujo. Las miras ${c.fotos.mira} segundos y después hablas hasta ${mmss(c.fotos.seg * 1000)}.`, `Six pictures, each with its symbol. You look for ${c.fotos.mira} seconds, then you talk for up to ${mmss(c.fotos.seg * 1000)}.`] },
  preg: { i: '🗣️', t: ['Ahora sobre ti', 'Now about you'], t2: ['Ahora preguntas tú', 'Now you ask'], s: c => c.n === 'ex' ? [`${c.preguntas.length} preguntas. Contesta largo: más de una frase.`, `${c.preguntas.length} questions. Give long answers: more than one sentence.`] : [`Tres fotos y tres preguntas tuyas. ${c.preguntas[0].seg} segundos cada una.`, `Three pictures, three questions from you. ${c.preguntas[0].seg} seconds each.`] }
};
const entregada = p => ({ dice: [h('strong', {}, tx(p.s.tarde ? ['Se acabó el tiempo.', 'Time is up.'] : ['Entregada.', 'Handed in.'], 'span'))], bot: [B(['Siguiente', 'Next'], sigue, 'pri gr')] });
const entrega = (p, tarde) => { p.s.fin = 1; if (tarde) p.s.tarde = 1; };
const boton = (p, listo, par = ['Entregar', 'Hand in']) => ({ reloj: 1, dice: [relojX(p)], bot: [B(par, () => { entrega(p); toca(); pinta(); }, 'pri gr', { disabled: !listo })] });
Object.assign(PANT, {
  xini: { x: 1, libre: 1, pa: p => p.x, dato: (p, c) => !!c.partes[p.x], ver(p) { const c = cl(), x = XINI[c.partes[p.x]]; return h('div', { class: 'idea' }, dib(x.i + ',50,6,86'), h('div', {}, tx(c.n !== 'ex' && x.t2 || x.t, 'h2'), tx(x.s(c), 'p', 'x'), tx(['Un solo intento. Cuando toques «Empezar», corre el reloj.', 'One try only. The clock starts when you tap “Empezar”.'], 'p', 'x'))); }, pie: () => ({ dice: [], bot: [B(['Empezar', 'Start'], sigue, 'pri gr')] }) },
  /* como el repaso, pero sin corregir nada: toca una palabra y luego su foto */
  xpares: {
    x: 1, pa: () => enPartes('palabras'), dato: p => Array.isArray(p.ids) && p.ids.length === 4 && p.ids.every(w => PAL[w]), total: () => cl().palabras.seg * 1000, tiempo: p => p.s.fin ? 0 : p.s.q, fuera: p => entrega(p, 1),
    ver(p) {
      arranca(p); const s = p.s, m = s.m || (s.m = {}), fo = baraja(p.ids, p.g + 21), pa = baraja(p.ids, p.g + 34), cual = f => Object.keys(m).find(w => m[w] === f);
      const pon = f => { const w0 = cual(f); if (s.sel) { if (w0) delete m[w0]; m[s.sel] = f; s.sel = null; } else if (w0) { delete m[w0]; s.sel = w0; } else return aviso(['Primero toca una palabra.', 'Tap a word first.']); pinta(); };
      return h('div', { class: 'solo' }, h('div', {}, h('p', { class: 'orden' }, `Palabras ${p.g + 1} de ${cl().palabras.n / 4}`), h('p', { class: 'preg' }, 'Toca una palabra y luego su foto')),
        h('div', { class: 'fotos pares' }, fo.map((f, k) => { const w = cual(f); return h('button', { type: 'button', class: 'foto', disabled: !!s.fin, 'aria-label': `Foto ${k + 1}${w ? ': ' + nom(PAL[w].es) : ''}`, onclick: () => pon(f) }, dib(PAL[f].d), h('span', { class: 'pal' + (w ? '' : ' nada') }, w ? nom(PAL[w].es) : '¿…?')); })),
        s.fin ? null : h('div', { class: 'fichas centro', lang: 'es' }, pa.map(w => h('button', { type: 'button', class: 'ficha' + (m[w] ? ' usada' : s.sel === w ? ' sel' : ''), disabled: !!m[w], 'aria-pressed': String(s.sel === w), onclick: () => { s.sel = s.sel === w ? null : w; pinta(); } }, nom(PAL[w].es)))));
    },
    pie: p => p.s.fin ? entregada(p) : boton(p, Object.keys(p.s.m || {}).length === 4)
  },
  xfrase: {
    x: 1, pa: () => enPartes('frases'), dato: (p, c) => !!c.frases[p.x], total: p => cl().frases[p.x].seg * 1000, tiempo: p => p.s.fin ? 0 : p.s.q, fuera: p => entrega(p, 1),
    ver(p) {
      arranca(p); const s = p.s, x = cl().frases[p.x], b = piezas(x), l = s.l || (s.l = []);
      return h('div', { class: 'dos ancha' }, escena(x.f, x.d), h('div', { class: 'tarea' }, h('p', { class: 'orden' }, `Frase ${p.x + 1} de ${cl().frases.length}`), tx(x.q, 'p', 'preg'),
        h('div', { class: 'fichas linea' + (l.length ? '' : ' vacia'), lang: 'es' }, l.map((i, k) => h('button', { type: 'button', class: 'ficha', disabled: !!s.fin, 'aria-label': 'Quitar ' + nom(b[i]), onclick: () => { l.splice(k, 1); pinta(); } }, nom(b[i])))),
        s.fin ? null : h('div', { class: 'fichas', lang: 'es' }, b.map((t, i) => h('button', { type: 'button', class: 'ficha' + (l.includes(i) ? ' usada' : ''), disabled: l.includes(i), onclick: () => { l.push(i); pinta(); } }, nom(t))))));
    },
    pie: p => p.s.fin ? entregada(p) : boton(p, (p.s.l || []).length > 0)
  },
  xtexto: {
    x: 1, pa: () => enPartes('texto'), total: () => cl().texto.seg * 1000, tiempo: p => p.s.fin ? 0 : p.s.q, fuera: p => entrega(p, 1),
    ver(p) {
      arranca(p); const s = p.s, L = cl().texto.l, v = s.v || (s.v = L.map(() => null)), k = s.en ?? 0;
      return h('div', { class: 'dos ancha texto' }, h('div', { class: 'hoja' }, h('h2', {}, cl().texto.t[0]), L.map((x, i) => h('button', { type: 'button', class: 'ren' + (i === k && !s.fin ? ' ahora' : '') + (v[i] == null ? ' nada' : ''), disabled: !!s.fin, 'aria-label': `Frase ${i + 1}${v[i] == null ? ', vacía' : ': ' + nom(x.o[v[i]])}`, onclick: () => { s.en = i; pinta(); } }, v[i] == null ? String(i + 1) : nom(x.o[v[i]])))),
        s.fin ? h('div', { class: 'tarea' }, h('p', { class: 'preg' }, 'Texto entregado.')) : h('div', { class: 'tarea' }, h('p', { class: 'orden' }, `Frase ${k + 1} de ${L.length}`), h('p', { class: 'preg' }, '¿Cuál sigue?'), baraja([0, 1, 2], k * 5 + 4).map(o => h('button', { type: 'button', class: 'ficha larga' + (v[k] === o ? ' sel' : ''), 'aria-pressed': String(v[k] === o), onclick: () => { v[k] = o; const f = v.findIndex((z, j) => z == null && j > k), g = v.findIndex(z => z == null); s.en = f >= 0 ? f : g >= 0 ? g : k; pinta(); } }, nom(L[k].o[o]))), h('p', { class: 'nota' }, 'Toca una frase de la hoja para cambiarla.')));
    },
    pie: p => p.s.fin ? entregada(p) : boton(p, (p.s.v || []).every(z => z != null), ['Entregar el texto', 'Hand in the text'])
  },
  /* f: mira → cuenta → marca. El profe toca cada foto que contó bien, mientras habla o al acabar. */
  xfotos: {
    x: 1, pa: () => enPartes('fotos'), total: p => (p.s.f ? cl().fotos.seg : cl().fotos.mira) * 1000, tiempo: p => p.s.f === 'marca' || p.s.fin ? 0 : p.s.q, fuera(p) { const s = p.s; if (s.f) { s.f = 'marca'; s.tarde = 1; } },
    ver(p) {
      arranca(p); const s = p.s, m = s.m || (s.m = {}), f = s.f, toc = f && !s.fin;
      return h('div', { class: 'solo tira' }, tx(!f ? ['Mira las fotos y piensa', 'Look at the pictures and think'] : f === 'cuenta' ? cl().fotos.t : ['¿Qué fotos contó?', 'Which pictures did he tell?'], 'h2', 'preg'),
        h('div', { class: 'fotos ocho' + (cl().fotos.f.length === 6 ? ' seis' : '') }, cl().fotos.f.map((x, i) => h('button', { type: 'button', class: 'vin' + (m[i] ? ' si' : ''), disabled: !toc, 'aria-pressed': String(!!m[i]), 'aria-label': `Foto ${i + 1}`, onclick: () => { m[i] = m[i] ? 0 : 1; pinta(); } }, escena(...x.slice(0, 3)), x[3] ? h('img', { class: 'sello', src: urlEmoji(ESTR[x[3]].i), alt: ESTR[x[3]].con[0] }) : null, h('b', {}, m[i] ? '✓' : String(i + 1))))));
    },
    pie(p) {
      const s = p.s, n = Object.values(s.m || {}).filter(Boolean).length;
      if (!s.f) return { reloj: 1, dice: [relojX(p)], bot: [B(['Empezar a contar', 'Start telling'], () => { s.f = 'cuenta'; s.q = cl().fotos.seg * 1000; toca(); pinta(); }, 'pri gr')] };
      if (s.f === 'cuenta') return { reloj: 1, dice: [relojX(p)], bot: [B(['Ya terminé', 'I’m done'], () => { s.f = 'marca'; toca(); pinta(); }, 'pri gr')] };
      return { cl: 'profe', dice: [h('p', {}, `Profe: toca las fotos que contó con una frase entera${cl().fotos.f[0][3] ? ' y con su dibujo' : ''}. Van ${n} de ${cl().fotos.f.length}.`)], bot: [B(['Siguiente', 'Next'], sigue, 'gr')] };
    }
  },
  xpreg: {
    x: 1, pa: () => enPartes('preg'), dato: (p, c) => !!c.preguntas[p.x], total: p => cl().preguntas[p.x].seg * 1000, tiempo: p => p.s.fin ? 0 : p.s.q, fuera: p => entrega(p, 1),
    ver(p) { arranca(p); const x = cl().preguntas[p.x]; if (x.e) return h('div', { class: 'lleno' }, escena(x.f, x.d), h('div', { class: 'cartel' }, tx(x.x, 'p', 'cuando'), h('div', { class: 'con' }, h('img', { src: urlEmoji(ESTR[x.e].i), alt: '' }), tx(manda(x.e), 'h1')))); return h('div', { class: 'idea' }, dib(x.i + ',50,8,82'), h('div', {}, h('p', { class: 'orden' }, `Pregunta ${p.x + 1} de ${cl().preguntas.length}`), h('h2', { lang: 'es' }, x.q[0]))); },
    pie(p) {
      const s = p.s, m = v => () => { s.v = v; toca(); pinta(); };
      if (!s.fin) return boton(p, true, ['Ya terminé', 'I’m done']);
      if (s.v == null) return { cl: 'profe', dice: [h('p', {}, (s.tarde ? 'Se acabó el tiempo. ' : '') + (cl().preguntas[p.x].e ? 'Profe: ¿hizo la pregunta?' : 'Profe: ¿cómo contestó?'))], bot: [B(['No salió', 'Not yet'], m(0), 'lig'), B(['A medias', 'Partly'], m(.5), 'lig'), B(['Completa', 'Full answer'], m(1), 'gr')] };
      return { dice: [h('strong', {}, 'Marcada: ' + (s.v === 1 ? 'completa' : s.v ? 'a medias' : 'no salió'))], bot: [B(['Corregir la marca', 'Fix the mark'], m(null), 'lig'), B(['Siguiente', 'Next'], sigue, 'pri gr')] };
    }
  },
  xnota: {
    x: 1, libre: 1, pa: () => cl().partes.length,
    ver() {
      const r = corrige(E.cur), C = cl(), ex = C.n === 'ex', N = { palabras: ['Palabras', 'Words'], frases: ['Frases largas', 'Long sentences'], texto: ['Texto entero', 'Whole text'], fotos: ['Historia contada', 'Story told out loud'], preg: ex ? ['Preguntas sobre él', 'Questions about him'] : ['Preguntas que hizo', 'Questions he asked'] };
      const barra = k => { const v = r.pts[k], t = tope(C, k); return h('div', { class: 'bar' }, h('span', { class: 'bn' }, tx(N[k], 'span'), h('small', {}, k === 'fotos' || k === 'preg' ? 'marca el profe' : 'corrige la web')), h('i', { style: `--p:${v / t * 100}%` }), h('b', {}, `${v} de ${t}`)); }, malas = r.items.filter(x => !x.ok);
      const grupos = ex ? CAMINO.map((c, i) => [i + 1, 'Semana ' + (i + 1), c.t]) : [1, 2, 3].map(g => [g, 'Día ' + g, CAMINO[C.sem - 1].d[g - 1]]);
      return h('div', { class: 'ancho cierre' }, h('div', { class: 'gran' }, h('strong', {}, String(r.total)), h('span', {}, tx(['puntos de 100', 'points out of 100'], 'span'))),
        h('div', { class: 'bars' }, C.partes.map(barra)),
        tx(ex ? ['¿Qué recuerda de cada semana?', 'What does he remember from each week?'] : ['¿Qué recuerda de esta semana?', 'What does he remember from this week?'], 'h2'), h('div', { class: 'sems' + (ex ? '' : ' tres') }, grupos.map(([g, s, t]) => { const l = r.por[g] || [], b = l.filter(z => z === 1).length, si = l.reduce((a, z) => a + z, 0) / l.length >= .75; return h('div', { class: 'semx' + (si ? ' si' : '') }, h('small', {}, s), tx(t, 'b'), h('span', {}, `${b} de ${l.length} bien`), h('em', {}, tx(si ? ['Lo recuerda', 'He remembers it'] : ['Hay que repasarlo', 'Needs review'], 'span'))); })),
        malas.length || r.pals.length ? [tx(['Lo que falló', 'What went wrong'], 'h2'), r.pals.length ? h('p', {}, 'Palabras que se le escaparon: ' + r.pals.map(w => nom(PAL[w].es)).join(', ') + '.') : null, malas.length ? h('ul', { class: 'fallos' }, malas.map(x => h('li', { lang: 'es' }, h('span', { class: 'suya' }, x.suya || 'Sin contestar'), h('span', { class: 'buena' }, x.buena)))) : null] : tx(['No falló nada de lo que corrige la web.', 'Nothing the site checks went wrong.'], 'p', 'nota'));
    },
    pie: () => E.cur.muestra ? { dice: [tx(['Es una muestra: esta nota no se guarda en su avance.', 'This is a sample: this result is not saved in his progress.'], 'p')], bot: [B(['Salir de la muestra', 'Leave the sample'], saleExamen, 'pri gr')] } : { dice: [tx(['Guarda el archivo: ahí queda la nota.', 'Save the file: the result is in it.'], 'p')], bot: [B(['Guardar y terminar', 'Save and finish'], termina, 'pri gr')] }
  }
});
