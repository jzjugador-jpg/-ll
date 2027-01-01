/* ── MULTIPLICAR 2 · LAS TABLAS ── un cuadro que se estira con el dedo: el ancho por el alto. Con dos trucos y voltearlo, casi no queda nada que aprenderse */
const CUADRO = `<div class="cua"><div class="cel">${'<i></i>'.repeat(100)}</div><button class="esq" aria-label="Estirar"></button></div>`;
/* el cuadro: pon(a, b) lo pinta; con «libre» se estira con el dedo desde cualquier parte */
function cuadro(v, { a = 1, b = 1, cambia = () => { }, suelto = () => { }, fijoB } = {}) {
  const Q = $('.cua', E), I = $$('.cel i', Q), X = $('.esq', Q); let A = 0, B = 0, libre = 0;
  const pon = (x, y, callado) => { if (x === A && y === B) return; A = x; B = y; I.forEach((c, i) => c.classList.toggle('on', i % 10 < A && (i / 10 | 0) < B)); X.style.left = `${A * 10}%`; X.style.top = `${B * 10}%`; if (!callado) { sube((A + B) % 11); cambia(A, B); } };
  const va = (x, y) => { const r = caja_(Q), n = z => Math.max(1, Math.min(10, z)); pon(n(Math.ceil((x - r.x) / r.w * 10)), fijoB ? B : n(Math.ceil((y - r.y) / r.h * 10))); };
  tira(Q, { puede: () => libre && v === VIDA, va, fin: (toque, x, y) => { if (toque) va(x, y); suelto(A, B); } });
  X.onkeydown = w => { const d = { ArrowRight: [1, 0], ArrowLeft: [-1, 0], ArrowDown: [0, 1], ArrowUp: [0, -1] }[w.key]; if (d && libre) { w.preventDefault(); pon(Math.max(1, Math.min(10, A + d[0])), fijoB ? B : Math.max(1, Math.min(10, B + d[1]))); suelto(A, B); } };
  pon(a, b, true); return { Q, X, I, pon, ab: () => [A, B], suelta: () => { libre = 1; Q.classList.add('libre'); }, para: () => { libre = 0; Q.classList.remove('libre'); }, ruta: (x, y) => () => ({ ruta: [punto(Q, A / 10 - .04, B / 10 - .04), punto(Q, x / 10 - .05, y / 10 - .05)] }), mano: (x, y, ms) => ayuda(() => X, () => punto(Q, x / 10 - .05, y / 10 - .05), ms) };
}
async function estira(v, [a, b]) {
  lib('tab_', 'sol', OP(2, '×', 2), CUADRO); const num = (x, y) => { $('.cab', E).innerHTML = OP(x, '×', y); $('.sum', E).insertAdjacentHTML('beforeend', `<em>=</em><span class="res">${x * y}</span>`); }; num(2, 2); let fin;
  const P = new Promise(ok => fin = ok), C = cuadro(v, { a: 2, b: 2, cambia: num, suelto: (x, y) => { if (x === a && y === b) fin(); else C.mano(a, b, 5000); } }); await di('estira'); await sigo(v); di('hasta', { a, b }); C.suelta(); C.mano(a, b, 2200); window.RESP = C.ruta(a, b); await P; window.RESP = null; C.para(); quitaMano(); fx('bien'); await sigo(v); await di('anchoalto'); await sigo(v); await cuenta(a * b); await espera(500); await sigo(v);
}
/* un mismo número tiene varios cuadros */
async function busca(v, N, sol) {
  lib('tab_', 'verde', `<div class="num">${N}</div>`, CUADRO, '<div class="hechos"></div>'); const ya = []; let fin, oc = 0; const num = (x, y) => { const s = $('.num', E); s.innerHTML = `${x * y}`; s.classList.toggle('bien_', x * y === N); }; const P = new Promise(ok => fin = ok);
  const C = cuadro(v, { cambia: num, suelto: async (x, y) => { if (oc || x * y !== N || ya.some(k => k === `${x}×${y}`)) return guia_(); oc = 1; C.para(); window.RESP = null; quitaMano(); fx('bien'); const vuelta = ya.includes(`${y}×${x}`); ya.push(`${x}×${y}`); $('.hechos', E).append(nodo(`${x} × ${y}`, 'hec_')); salta($('.hechos', E).lastChild, 1.3); await di(ya.length > 2 ? 'muybien' : vuelta ? 'volteado' : 'otrodistinto'); await sigo(v); if (ya.length > 2) return fin(); oc = 0; C.suelta(); guia_(); } }), falta = () => sol.find(([x, y]) => !ya.includes(`${x}×${y}`)), guia_ = () => { const f = falta(); window.RESP = C.ruta(...f); C.mano(...f, 12000); };
  await di('tenga', { n: N }); await sigo(v); C.suelta(); guia_(); await P; await sigo(v); await di('varioscuadros'); await espera(300); await sigo(v);
}
/* truco del cinco: la mitad del diez */
async function trucoCinco(v, b) {
  lib('tab_', 'azul', OP(10, '×', b), CUADRO); let fin; const P = new Promise(ok => fin = ok), C = cuadro(v, { a: 10, b, fijoB: 1, cambia: x => { $('.cab', E).innerHTML = OP(x, '×', b); }, suelto: x => { if (x === 5) fin(); else C.mano(5, b, 4000); } }); await igual(10 * b); await di('pordiez'); await sigo(v); await cuenta(10 * b); await sigo(v); di('mitad'); C.suelta(); C.mano(5, b, 2500); window.RESP = C.ruta(5, b); await P; window.RESP = null; C.para(); quitaMano(); await sigo(v); $$('.cel i', E).forEach((c, i) => c.classList.toggle('som', i % 10 > 4 && (i / 10 | 0) < b)); di('ahoracinco'); const T = 5 * b;
  await elige(v, otros(T, T + 5, T - 5), T, async () => { await di('lamitadde', { n: 10 * b }); }, '.pie'); $('.pie', E).replaceChildren(); await igual(T, T); await espera(600); await sigo(v);
}
/* truco del nueve: el diez, menos uno de cada fila */
async function trucoNueve(v, b) {
  lib('tab_', 'rojo', OP(10, '×', b), CUADRO); let fin; const P = new Promise(ok => fin = ok), C = cuadro(v, { a: 10, b, fijoB: 1, cambia: x => { $('.cab', E).innerHTML = OP(x, '×', b); }, suelto: x => { if (x === 9) fin(); else C.mano(9, b, 4000); } }); await igual(10 * b); await di('quitale'); C.suelta(); C.mano(9, b, 2000); window.RESP = C.ruta(9, b); await P; window.RESP = null; C.para(); quitaMano(); await sigo(v); $$('.cel i', E).forEach((c, i) => c.classList.toggle('som', i % 10 === 9 && (i / 10 | 0) < b)); di('menosuna', { a: 10 * b, b }); const T = 9 * b;
  await elige(v, otros(T, 10 * b - 1, T + 2), T, async () => { await di('quitasb', { b }); }, '.pie'); $('.pie', E).replaceChildren(); await igual(T, T); await espera(600); await sigo(v);
}
/* escoges tu tabla y salen seis */
async function tuTabla(v) {
  lib('tab_ esc_', 'uva', '', `<div class="ocho">${[2, 3, 4, 5, 6, 7, 8, 9].map(n => `<button data-n="${n}">${n}</button>`).join('')}</div>`); await di('escoge'); await sigo(v); const B = $$('.ocho button', E); window.RESP = B[1]; const t = await new Promise(ok => B.forEach(b => b.onclick = async () => { B.forEach(x => x.onclick = null); window.RESP = null; quitaMano(); fx('bien'); await salta(b, 1.15); ok(+b.dataset.n); })); await sigo(v);
  const L = mezcla([2, 3, 4, 5, 6, 7, 8, 9]).slice(0, 6); lib('tab_', 'uva', OP(t, '×', L[0]), CUADRO); const C = cuadro(v, { a: t, b: 1 });
  for (const [i, b] of L.entries()) { $('.cab', E).innerHTML = OP(t, '×', b); salta($('.sum', E), 1.1); C.pon(t, b, true); C.Q.classList.add('tapado'); const T = t * b; if (!i) di('tuya'); else voz('yuli', VECES(t, b)); await elige(v, otros(T, T + t, T - t), T, async () => { C.Q.classList.remove('tapado'); if (b > 5) { $$('.cel i', E).forEach((c, k) => c.classList.toggle('som', k % 10 < t && (k / 10 | 0) >= 5 && (k / 10 | 0) < b)); await di('partelo'); await sigo(v); await cuenta(5 * t); await sigo(v); } else { for (let k = 1; k <= b; k++) { C.pon(t, k, true); await cuenta(k * t); await sigo(v); } } }, '.pie'); C.Q.classList.remove('tapado'); $$('.som', E).forEach(c => c.classList.remove('som')); await igual(T); if (i === 2 || i === 5) await di(i === 2 ? 'vasbien' : 'tuyaya'); else await espera(650); await sigo(v); }
}
/* lo que de verdad falta por aprenderse */
async function mapa(v) {
  lib('tab_ map', 'noche', '<div class="num">100</div>', CUADRO); const C = cuadro(v, { a: 10, b: 10 }), num = $('.num', E), I = C.I; C.X.remove(); I.forEach((c, i) => { c.textContent = (i % 10 + 1) * ((i / 10 | 0) + 1); }); await di('todas'); await sigo(v); let q = 100; const facil = async (ok, k) => { di(k); await espera(500); for (let i = 0; i < 100; i++) { const x = i % 10 + 1, y = (i / 10 | 0) + 1; if (!I[i].classList.contains('ya') && ok(x, y)) { I[i].classList.add('ya'); q--; num.textContent = q; if (q % 3 === 0) sube(q % 11); await espera(22); await sigo(v); } } salta(num, 1.15); await espera(900); await sigo(v); };
  await facil((x, y) => x === 1 || y === 1 || x === 10 || y === 10, 'facil1'); await facil((x, y) => x === 2 || y === 2 || x === 5 || y === 5 || x === 9 || y === 9, 'facil2'); await facil((x, y) => x > y, 'facil3'); E.classList.add('fin_'); fx('fiesta'); lluvia(); await di('solo15'); await espera(1000); await sigo(v);
}
const VECES = (a, b) => `${mayus(LETRAS(a))} por ${LETRAS(b)}.`;
clase_('tablas', {
  nombre: 'Las tablas', dib: ['mango'],
  numeros: { estira: [[4, 6], [6, 3], [3, 7]], busca: [[12, [[3, 4], [2, 6], [4, 3]]], [18, [[3, 6], [2, 9], [6, 3]]], [24, [[4, 6], [3, 8], [6, 4]]]], cinco: [6, 8, 4], nueve: [7, 6, 8] },
  frases: {
    estira: ['yuli', 'Este cuadro se estira con el dedo.'], hasta: ['yuli', 'Estíralo hasta que diga {a} por {b}.'], anchoalto: ['yuli', 'El ancho por el alto: eso te dice cuántos hay.'], tenga: ['yuli', 'Haz un cuadro que tenga {n}.'], otrodistinto: ['yuli', '¡Ese! Ahora haz otro distinto.'], volteado: ['yuli', 'Es el mismo, pero volteado. ¡Vale! Busca otro.'], muybien: ['yuli', '¡Otro más!'], varioscuadros: ['yuli', 'Un número puede tener muchos cuadros.'],
    pordiez: ['yuli', 'Por diez es fácil: le pones un cero.'], mitad: ['yuli', 'Ahora déjalo en la mitad.'], ahoracinco: ['yuli', 'El cinco es la mitad del diez. ¿Cuánto da?'], lamitadde: ['yuli', 'Busca la mitad de {n}.'], quitale: ['yuli', 'Y el nueve es diez menos uno. Quítale una fila.'], menosuna: ['yuli', '{a} menos {b}. ¿Cuánto da?'], quitasb: ['yuli', 'La fila que quitaste tenía {b}.'],
    escoge: ['yuli', 'Escoge la tabla que quieras.'], tuya: ['yuli', 'Seis preguntas. Sin apuro.'], partelo: ['yuli', 'Pártelo: primero cinco filas, y después el resto.'], vasbien: ['yuli', '¡Vas por la mitad!'], tuyaya: ['yuli', 'Esa tabla ya es tuya.'], todas: ['yuli', 'Estas son todas las tablas. Cien cuentas. ¿Muchas?'], facil1: ['yuli', 'Las del uno y las del diez ya las sabes.'], facil2: ['yuli', 'Las del dos, el cinco y el nueve tienen truco.'], facil3: ['yuli', 'Y estas son las mismas, pero volteadas.'], solo15: ['yuli', '¡Solo quedan quince!'], fin_: ['yuli', 'Con los trucos y voltear, casi no queda nada.']
  },
  usa: { hasta: [[4, 6], [6, 3], [3, 7]].map(([a, b]) => ({ a, b })), tenga: [12, 18, 24].map(n => ({ n })), lamitadde: [60, 80, 40].map(n => ({ n })), menosuna: [[70, 7], [60, 6], [80, 8]].map(([a, b]) => ({ a, b })), quitasb: [7, 6, 8].map(b => ({ b })) },
  voces: () => [2, 3, 4, 5, 6, 7, 8, 9].flatMap(a => [2, 3, 4, 5, 6, 7, 8, 9].map(b => ['yuli', VECES(a, b)])),
  partes: [v => estira(v, G.estira), v => busca(v, ...G.busca), v => trucoCinco(v, G.cinco), v => trucoNueve(v, G.nueve), v => tuTabla(v), v => mapa(v)],
  fin: { h: 'Las tablas<br>con truco', r: '<span>9 × 7</span><em>=</em><span>70 − 7</span>', g: ['pereza', 'cangreja', 'guaca'], k: 'fin_', color: 'verde' },
  profe: ['Ver la multiplicación como ancho por alto, y trucos para no memorizar todo.', 'Ya hicieron «Veces».', '¿Qué cuadros se pueden hacer con 36?']
});
