/* ── DIVIDIR 1 · REPARTIR ── a todos les toca igual: uno para ti, uno para ti… */
const MESERO = L => `<div class="gts" style="--n:${L.length}">${L.map((q, i) => `<div class="gte com" data-q="${q}" data-i="${i}">${im(q, 'k')}${im(q + '-b', 'b')}<div class="pla_">${im('plato')}<div class="obs"></div></div><b class="tag">0</b></div>`).join('')}</div>`;
const COMEN = () => $$('.com', E), cuantos_ = g => $$('.obs>*', g).length, tag = g => { const t = $('.tag', g); t.textContent = cuantos_(g); salta(t, 1.25); };
const alPlato = (g, m, d) => { $('.obs', g).append(m); m.onpointerdown = null; m.classList.remove('asa'); tag(g); return d ? vuela(m, d, 280, 30) : 0; };
/* repartir uno por uno; los platos también se pueden corregir */
function reparteUno(v) {
  return new Promise(ok => {
    const n = COMEN().length, T = $$('.mesa .mg', E).length, menos = () => COMEN().reduce((a, b) => cuantos_(b) < cuantos_(a) ? b : a), mas = () => COMEN().reduce((a, b) => cuantos_(b) > cuantos_(a) ? b : a); let oc = 0;
    const metas = () => [menos(), ...COMEN().filter(g => g !== menos())], mira = () => { window.RESP = () => $('.mesa .mg', E) ? [$('.mesa .mg', E), menos()] : [$('.obs .mg', mas()), menos()]; ayuda(() => $('.mesa .mg', E) || $('.obs .mg', mas()), menos, 3500); };
    const pon = async (m, g, d) => { quitaMano(); await Promise.all([alPlato(g, m, d)]); COMEN().forEach(tag); sube(cuantos_(g)); arma(m); if (oc || $('.mesa .mg', E)) return mira(); if (COMEN().every(x => cuantos_(x) === T / n)) { oc = 1; window.RESP = null; $$('.asa', E).forEach(x => { x.onpointerdown = null; x.classList.remove('asa'); }); return ok(); } oc = 1; window.RESP = null; fx('casi'); COMEN().filter(x => cuantos_(x) < T / n).forEach(x => x.classList.add('ojo_')); await di('desigual'); await sigo(v); oc = 0; $$('.ojo_', E).forEach(x => x.classList.remove('ojo_')); mira(); };
    const arma = m => arrastra(m, { metas, puede: () => !oc, suelta: (g, d) => pon(m, g, d) }); $$('.mesa .mg', E).forEach(arma); mira();
  }).then(async () => { quitaMano(); await sigo(v); });
}
async function uno1(v, [a, n], G_, k) {
  lib('rep', { dos: 'verde', tres: 'azul' }[k], OP(a, '÷', n), MESERO(G_), '<div class="mesa"></div>'); $('.mesa', E).classList.toggle('mu', a > 10); $('.mesa', E).append(...Array.from({ length: a }, mango)); await di(k); await sigo(v); di('unoauno'); await reparteUno(v); fx('bien'); COMEN().forEach(brinca); await di('entre', { a, n }); await sigo(v); await igual(a / n, a / n); await espera(500); await sigo(v);
}
/* por rondas: de una vez, uno para cada uno */
async function rondas(v, n, a, alFinal) {
  const Z = $('.mesa', E), g = a / n | 0, s = a % n; Z.className = 'mesa ron'; Z.append(...Array.from({ length: g }, () => nodo(im('mango').repeat(n), 'tray')), ...(s ? [nodo(im('mango').repeat(s), 'tray poca')] : [])); let k = 0;
  await new Promise(ok => { const mira = () => { window.RESP = () => [$('.tray.asa', E), $('.gts', E)]; ayuda(() => $('.tray.asa', E), () => $('.gts', E), 3000); }; if (!g) return ok(); $$('.tray:not(.poca)', Z).forEach(t => arrastra(t, { metas: () => [$('.gts', E)], suelta: async (_m, d) => { quitaMano(); k++; const yo = k; t.onpointerdown = null; t.classList.remove('asa'); t.remove(); fx('traga'); await Promise.all(COMEN().map((c, i) => { const m = mango(); return alPlato(c, m, { x: d.x + d.w / n * i, y: d.y, w: d.w / n, h: d.h }); })); const c = cuenta(yo); if (yo === g) { window.RESP = null; await c; ok(); } else mira(); } })); mira(); }); quitaMano(); await sigo(v);
}
async function porRondas(v, [a, n], G_) { lib('rep', 'rosa', OP(a, '÷', n), MESERO(G_), '<div class="mesa"></div>'); await di('masrapido'); await sigo(v); di('ronda'); await rondas(v, n, a); await di('rondasson', { n: a / n }); await sigo(v); await igual(a / n); await espera(600); await sigo(v); }
/* la cangreja camina para atrás: ¿cuántos pasos da hasta que no queda nada? */
async function alReves(v, [a, b]) {
  const T = a * b; lib('pla', 'sol', OP(T, '÷', b), PLAYA(b, a)); const A = $('.are', E); A.innerHTML = COLU(b).repeat(a); $('.cam_', E).style.setProperty('--p', 1); await di('recojo', { b }); await sigo(v); di('cuentapasos'); let c = Promise.resolve(); const W = camina(v, { b, max: a, meta: 0, atras: true, alPaso: n => { c = cuenta(n); } }); window.RESP = ruta(W.K, W.A, 0); await W.P; window.RESP = null; quitaMano(); await c; await sigo(v); await di('cabe', { t: T, b, a }); await sigo(v); await igual(a); await di('esalreves'); await espera(500); await sigo(v);
}
/* dices cuánto le toca a cada quien */
async function dimeTu(v, [a, n], G_) {
  lib('rep', 'lila', OP(a, '÷', n), MESERO(G_), '<div class="mesa"></div>'); await di('letoca', { n: a }); await sigo(v); const T = a / n; await elige(v, otros(T, T + 1, T - 1), T, async x => { await di('veces_', { a: n, b: x }); await sigo(v); await cuenta(n * x); await sigo(v); await di(n * x > a ? 'nohaytantos' : 'quedarian'); }); $('.mesa', E).replaceChildren(); for (let i = 0; i < T; i++) { COMEN().forEach(c => { const m = mango(); alPlato(c, m, null); mueve(m, [{ scale: 0 }, { scale: 1 }], { duration: 200 }); }); sube(i); await espera(190); await sigo(v); } await igual(T, T); await espera(600); await sigo(v);
}
async function cienEntreDiez(v) {
  const Q = ['iguana', 'tortuga', 'cangreja', 'guaca', 'pereza']; lib('rep muchos', 'noche', OP(100, '÷', 10), MESERO([...Q, ...Q]), '<div class="mesa cs"></div>'); $('.mesa', E).append(...Array.from({ length: 10 }, cajon)); await di('llegaron'); await sigo(v); di('cajacada'); let k = 0;
  await new Promise(ok => { const libre_ = () => COMEN().filter(c => !cuantos_(c)), mira = () => { window.RESP = () => [$('.mesa .cj', E), libre_()[0]]; ayuda(() => $('.mesa .cj', E), () => libre_()[0], 2500); }; $$('.mesa .cj', E).forEach(c => arrastra(c, { metas: libre_, suelta: async (g, d) => { quitaMano(); k++; const yo = k; c.onpointerdown = null; c.classList.remove('asa'); $('.obs', g).append(c); $('.tag', g).textContent = 10; salta(g, 1.08); sube(yo); await vuela(c, d, 260, 30); if (yo === 10) ok(); else mira(); } })); mira(); }); window.RESP = null; quitaMano(); await sigo(v); fx('fiesta'); lluvia(); COMEN().forEach((g, i) => mueve(g, [{ transform: 'none' }, { transform: 'translateY(-10%)' }, { transform: 'none' }], { duration: 420, delay: i * 60, iterations: 3 })); await igual(10, 10); await di('nadiepeleo'); await espera(800); await sigo(v);
}
clase_('repartir', {
  nombre: 'Repartir', dib: ['plato', 'iguana', 'tortuga', 'cangreja', 'guaca', 'pereza', 'caja-d'],
  numeros: { dos: [[6, 2], [8, 2], [10, 2]], tres: [[12, 3], [9, 3], [15, 3]], ronda: [[20, 4], [16, 4], [12, 4]], reves: [[5, 4], [6, 3], [4, 5]], dime: [[18, 3], [15, 3], [21, 3]] },
  frases: {
    dos: ['yuli', 'Hay que repartir, y que a los dos les toque igual.'], tres: ['yuli', 'Ahora son tres. Que a todos les toque igual.'], unoauno: ['yuli', 'Uno para ti, uno para ti… Arrástralos.'], desigual: ['yuli', 'A alguien le tocó menos. Pásale de otro plato.'], entre: ['yuli', '{a} entre {n}. A cada uno le tocan:'], masrapido: ['pereza', 'Uno por uno… me duermo.'], ronda: ['yuli', 'Hazlo por rondas: de una vez, uno para cada uno.'], rondasson: ['yuli', '{n} rondas: a cada uno le tocan {n}.'],
    recojo: ['cangreja', 'Ahora voy para atrás, y en cada paso recojo {b}.'], cuentapasos: ['yuli', 'Llévala hasta que no quede nada.'], cabe: ['yuli', 'En {t} caben {a} pasos de {b}.'], esalreves: ['yuli', 'Dividir es multiplicar para atrás.'], letoca: ['yuli', 'Hay {n} mangos para los tres. ¿Cuántos le tocan a cada uno?'], veces_: ['yuli', 'Prueba: {a} veces {b}.'], nohaytantos: ['yuli', 'No hay tantos.'], quedarian: ['yuli', 'Quedarían mangos sin repartir.'],
    llegaron: ['yuli', 'Hoy llegaron todos, y trajeron a sus primos.'], cajacada: ['yuli', 'Diez cajas y diez amigos. Reparte.'], nadiepeleo: ['buche', '¡Y nadie peleó! Ni yo.'], fin_: ['yuli', 'Repartir es que a todos les toque igual.']
  },
  usa: (() => { const s = L => [...new Set(L)].map(n => ({ n })); return { entre: [[6, 2], [8, 2], [10, 2], [12, 3], [9, 3], [15, 3]].map(([a, n]) => ({ a, n })), rondasson: s([5, 4, 3]), recojo: [4, 3, 5].map(b => ({ b })), cabe: [[5, 4], [6, 3], [4, 5]].map(([a, b]) => ({ t: a * b, a, b })), letoca: s([18, 15, 21]), veces_: [4, 5, 6, 7, 8].map(b => ({ a: 3, b })) }; })(),
  partes: [v => uno1(v, G.dos, ['iguana', 'tortuga'], 'dos'), v => uno1(v, G.tres, ['guaca', 'cangreja', 'pereza'], 'tres'), v => porRondas(v, G.ronda, ['iguana', 'tortuga', 'pereza', 'guaca']), v => alReves(v, G.reves), v => dimeTu(v, G.dime, ['tortuga', 'guaca', 'iguana']), v => cienEntreDiez(v)],
  fin: { h: 'Ya sabes<br>repartir', r: '<span>5 × 4</span><em>⇄</em><span>20 ÷ 4</span>', g: ['iguana', 'pereza', 'tortuga'], k: 'fin_', color: 'azul' },
  profe: ['Qué quiere decir dividir: repartir en partes iguales, y que es multiplicar para atrás.', 'Ya saben qué son las «veces».', 'Si somos 4 y hay 24 mangos, ¿cuántos nos tocan?']
});
