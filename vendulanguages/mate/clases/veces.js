/* ── MULTIPLICAR 1 · VECES ── la cangreja camina de lado y en cada paso deja lo mismo. «Tres veces cuatro» son tres pasos de cuatro */
const COLU = (n, q = 'mango') => `<div class="co_">${`<i>${im(q)}</i>`.repeat(n)}</div>`, TABLERO = (a, b) => `<div class="reja" style="--a:${a};--b:${b}">${COLU(b).repeat(a)}</div>`;
const PLAYA = (b, max, q = 'mango') => `<div class="cam" style="--a:${max};--b:${b}" data-cosa="${q}"><div class="via"><button class="cam_ gte" data-q="cangreja" aria-label="Dar un paso">${im('cangreja', 'k')}${im('cangreja-b', 'b')}</button></div><div class="are"></div></div>`;
/* la cangreja anda con el dedo. «meta» la para sola; sin meta, se camina libre hasta «max». atras: empieza al final y recoge */
function camina(v, { b, max, meta, atras, alPaso }) {
  const Z = $('.cam', E), K = $('.cam_', Z), A = $('.are', Z), q = Z.dataset.cosa; let n = atras ? max : 0, fin = 0;
  const lleva_ = () => { K.style.setProperty('--p', n / max); }, pon = async m => {
    if (fin || m === n) return; const d = m > n ? 1 : -1; while (n !== m) { n += d; if (d > 0) { const c = nodo(`<i>${im(q)}</i>`.repeat(b), 'co_'); A.append(c); $$('i', c).forEach((x, i) => mueve(x, [{ scale: 0 }, { scale: 1.15 }, { scale: 1 }], { duration: 240, delay: i * 25, fill: 'backwards' })); } else { const c = A.lastElementChild; c?.remove(); } sube(atras ? max - n : n); alPaso?.(atras ? max - n : n); if (meta !== undefined && n === meta) { fin = 1; break; } } lleva_(); mueve($('.k', K), [{ rotate: '0deg' }, { rotate: d > 0 ? '5deg' : '-5deg' }, { rotate: '0deg' }], { duration: 220 });
  }; lleva_();
  const P = new Promise(ok => {
    tira(K, { puede: () => !fin && v === VIDA, va: x => { const r = caja_(A); pon(Math.max(0, Math.min(max, Math.round((x - r.x) / r.w * max)))); if (fin) ok(n); }, fin: toque => { if (toque) pon(Math.max(0, Math.min(max, n + (atras ? -1 : 1)))); if (fin) ok(n); else aviso(); } });
    K.onkeydown = w => { const d = { ArrowRight: 1, ArrowLeft: -1, Enter: atras ? -1 : 1, ' ': atras ? -1 : 1 }[w.key]; if (d) { w.preventDefault(); pon(Math.max(0, Math.min(max, n + d))); if (fin) ok(n); } };
  }); const aviso = () => { if (meta !== undefined) ayuda(() => K, () => punto(A, meta / max, -.15), 2200); }; aviso(); return { P, K, A, n: () => n };
}
const ruta = (K, A, x) => () => { const r = caja_(K); return { ruta: [{ px: r.x + r.w / 2, py: r.y + r.h / 2 }, punto(A, x, -.1)] }; };
async function pasos(v, [a, b]) {
  lib('pla', 'mar', '<div class="num">0</div>', PLAYA(b, a)); await espera(300); await di('camino'); await sigo(v); di('pasito'); const num = $('.num', E); let c = Promise.resolve(); const W = camina(v, { b, max: a, meta: a, alPaso: n => { num.textContent = n * b; salta(num, 1.1); c = cuenta(n * b); } }); window.RESP = ruta(W.K, W.A, 1); await W.P; window.RESP = null; quitaMano(); await c; await sigo(v);
  await di('veces', { a, b }); await sigo(v); $('.cab', E).innerHTML = OP(a, '×', b); salta($('.sum', E), 1.2); await di('porescrito'); await sigo(v); await igual(a * b, a * b); await espera(600); await sigo(v);
}
/* te dan la cuenta y tú caminas lo que toca */
async function tantos(v, [a, b]) {
  const max = 6; lib('pla', 'rosa', OP(a, '×', b), PLAYA(b, max), BOTON('Listo')); const d = $('.dar', E); d.disabled = true; await di('haz', { a, b }); await sigo(v); const W = camina(v, { b, max, alPaso: n => { d.disabled = !n; } }); ayuda(() => W.K, () => punto(W.A, a / max, -.15), 9000);
  window.RESP = () => { const m = window.FALLA && !E.dataset.mal ? a - 1 : a; return W.n() === m ? d : ruta(W.K, W.A, m / max)(); };
  await pulsa(v, d, async () => { if (W.n() === a) { fx('bien'); return true; } E.dataset.mal = 1; fx('casi'); const C = $$('.co_', W.A); for (let i = 0; i < C.length; i++) { salta(C[i], 1.1); await cuenta(i + 1); await sigo(v); } await di(W.n() < a ? 'faltapaso' : 'sobrapaso'); return false; });
  window.RESP = null; W.K.onpointerdown = null; $('.pie', E).replaceChildren(); let t = 0; for (const c of $$('.co_', W.A)) { t += b; salta(c, 1.12); await cuenta(t); await sigo(v); } await igual(a * b); await espera(700); await sigo(v);
}
/* la reja se voltea y sigue habiendo lo mismo */
async function voltea(v, [a, b]) {
  lib('gir', 'azul', OP(a, '×', b), `<button class="giro" aria-label="Voltear">${TABLERO(a, b)}</button>`); await igual(a * b); await di('voltea'); await sigo(v); const B = $('.giro', E), R = () => $('.reja', E); window.RESP = B; ayuda(() => B, null, 2500); await pulsa(v, B); window.RESP = null; fx('infla'); await mueve(R(), [{ transform: 'none' }, { transform: 'scale(.8) rotate(45deg)' }, { transform: 'rotate(90deg)' }], { duration: 900, easing: 'ease-in-out' }); await sigo(v); R().outerHTML = TABLERO(b, a); $('.cab', E).innerHTML = OP(b, '×', a); await igual(a * b); await di('lomismo'); await espera(700); await sigo(v);
}
/* ¿cuál son grupos iguales? */
async function cual(v, [a, b]) {
  const X = L => `<div class="reja" style="--a:${L.length};--b:${b + 1}">${L.map(n => COLU(n)).join('')}</div>`, mal1 = Array(a).fill(b); mal1[a - 1] = b - 1; mal1[0] = b + 1; lib('ele', 'sol', OP(a, '×', b), ''); di('cual', { a, b });
  await elige(v, mezcla([['si', X(Array(a).fill(b))], ['dis', X(mal1)], ['mas', X(Array(a + 1).fill(b))]]), 'si', async (x, e) => { const C = $$('.co_', e); if (x === 'dis') { C.forEach((c, i) => i && i < a - 1 || salta(c, 1.25)); await di('desparejo'); } else { for (let i = 0; i < C.length; i++) { salta(C[i], 1.2); await cuenta(i + 1); await sigo(v); } await di('sobrapaso'); } }, '.cen', 'dib'); await di('esa'); await espera(400); await sigo(v);
}
/* dices cuánto da y la cangreja lo comprueba */
async function dimelo(v, [a, b]) {
  lib('pla', 'lila', OP(a, '×', b), PLAYA(b, a)); await di('dime'); await sigo(v); const T = a * b; await elige(v, otros(T, T - b, T + b), T, async () => { const A = $('.are', E); A.replaceChildren(); let t = 0; for (let i = 0; i < a; i++) { t += b; A.append(nodo(`<i>${im('mango')}</i>`.repeat(b), 'co_')); $('.cam_', E).style.setProperty('--p', (i + 1) / a); await cuenta(t); await sigo(v); } }, '.pie');
  const A = $('.are', E); if (!A.children.length) for (let i = 0; i < a; i++) { A.append(nodo(`<i>${im('mango')}</i>`.repeat(b), 'co_')); $('.cam_', E).style.setProperty('--p', (i + 1) / a); sube(i); await espera(130); await sigo(v); } $('.pie', E).replaceChildren(); await igual(T, T); await espera(600); await sigo(v);
}
async function diezdiez(v) {
  lib('pla gra', 'noche', '<div class="num">0</div>', PLAYA(10, 10)); await di('ahoracorro'); await sigo(v); const num = $('.num', E); let c = Promise.resolve(); const W = camina(v, { b: 10, max: 10, meta: 10, alPaso: n => { num.textContent = n * 10; salta(num, 1.06); c = cuenta(n * 10); } }); window.RESP = ruta(W.K, W.A, 1); await W.P; window.RESP = null; quitaMano(); await c; await sigo(v); fx('fiesta'); lluvia(); $$('.co_', W.A).forEach((x, i) => mueve(x, [{ transform: 'none' }, { transform: 'translateY(-4%)' }, { transform: 'none' }], { duration: 500, delay: i * 70, iterations: 3 })); await di('cien_'); await espera(900); await sigo(v);
}
clase_('veces', {
  nombre: 'Veces', dib: ['cangreja', 'mango'],
  numeros: { uno: [[3, 4], [4, 3], [3, 5]], tantos: [[5, 2], [4, 4], [5, 3]], voltea: [[5, 3], [6, 2], [6, 4]], cual: [[4, 3], [3, 3], [4, 2]], dime: [[6, 3], [5, 4], [6, 4]] },
  frases: {
    camino: ['cangreja', 'Yo camino de ladito, y en cada paso dejo lo mismo.'], pasito: ['yuli', 'Llévala con el dedo hasta el otro lado.'], veces: ['yuli', '{a} pasos de {b}. Se dice: {a} veces {b}.'], porescrito: ['yuli', 'Y se escribe con esta equis.'], haz: ['yuli', 'Ahora hazme {a} veces {b}.'], faltapaso: ['yuli', 'Le faltan pasos.'], sobrapaso: ['yuli', 'Dio pasos de más.'], voltea: ['yuli', 'Tócala para voltearla. ¿Cambia cuántos hay?'], lomismo: ['yuli', 'Se ve distinta, pero son los mismos.'],
    cual: ['yuli', '¿Cuál es {a} veces {b}?'], desparejo: ['cangreja', 'Yo nunca dejo unos más y otros menos.'], esa: ['cangreja', '¡Esa es mía! Todos los pasos iguales.'], dime: ['yuli', '¿Cuánto da? Después ella lo camina.'], ahoracorro: ['cangreja', 'Ahora en grande: diez veces diez.'], cien_: ['cangreja', '¡Cien! Y no me cansé.'], fin_: ['yuli', 'Veces es repetir lo mismo. Ya multiplicas.']
  },
  usa: (() => { const f = L => L.map(([a, b]) => ({ a, b })); return { veces: f([[3, 4], [4, 3], [3, 5]]), haz: f([[5, 2], [4, 4], [5, 3]]), cual: f([[4, 3], [3, 3], [4, 2]]) }; })(),
  partes: [v => pasos(v, G.uno), v => tantos(v, G.tantos), v => voltea(v, G.voltea), v => cual(v, G.cual), v => dimelo(v, G.dime), v => diezdiez(v)],
  fin: { h: 'Ya sabes<br>de veces', r: '<span>4 + 4 + 4</span><em>=</em><span>3 × 4</span>', g: ['iguana', 'cangreja', 'tortuga'], k: 'fin_', color: 'rosa' },
  profe: ['Qué quiere decir multiplicar: repetir el mismo grupo varias veces.', 'Ya suman números pequeños.', '¿En qué se parecen 3 veces 5 y 5 veces 3?']
});
