/* ── SUMAR 2 · RESTAR ABRIENDO UNA CAJA ── cuando los sueltos no alcanzan, se abre una caja y salen diez */
const CLIENTE = (q, n) => `<div class="cli" data-q="${q}">${im(q, 'k')}${im(q + '-b', 'b')}</div><div class="glo">${n}</div>`;
/* abre una caja del tablero: desaparece y salen diez sueltos */
async function abreCaja(x, r, v) {
  x.remove(); const t = lado('s'), d = nodo(im('caja-d'), 'vu'); d.style.cssText = `left:${r.x}px;top:${r.y}px;width:${r.w}px;height:${r.h}px`; VUELO.append(d); const z = caja_(t), a = { x: z.x + z.w / 2 - r.w / 2, y: z.y + z.h / 2 - r.h / 2, w: r.w, h: r.h };
  await mueve(d, [{ transform: 'none' }, { transform: `translate(${a.x - r.x}px,${a.y - r.y}px) scale(1.25)` }], { duration: 320, easing: 'ease-out' }); await sigo(v); d.remove(); fx('caja'); const M = Array.from({ length: 10 }, mango); t.append(...M); await Promise.all(M.map((m, i) => espera(i * 22).then(() => vuela(m, { ...a, x: a.x + a.w * .3, w: a.w * .35 }, 340, 50)))); await sigo(v);
}
/* alguien pide unos mangos: se los das y se ve cuántos quedan */
async function quitar(v, q, [a, b], color, apuesta) {
  escena('pide', color, CLIENTE(q, b) + TABLA(a / 10 | 0, a % 10) + `<div class="op">${OP(a, '−', b)}</div>`); const C = $('.cli', E), T = a - b; let c = a / 10 | 0, s = a % 10, d = 0, dijo = 0; lado('c').append(...Array.from({ length: c }, cajon)); lado('s').append(...Array.from({ length: s }, mango));
  await espera(300); await voz(q, PIDE(b)); await sigo(v);
  if (apuesta) { await di('apuesta'); await sigo(v); dijo = await new Promise(ok => { const Z = $('.op', E), L = otros(T, T + 2, T - 1), O = nodo(L.map(n => `<button>${n}</button>`).join(''), 'opc'); O.style.setProperty('--k', 3); Z.replaceChildren(O); window.RESP = $$('button', O)[L.indexOf(window.FALLA ? L.find(n => n !== T) : T)]; ayuda(() => O, null, 12000); $$('button', O).forEach((x, i) => x.onclick = async () => { window.RESP = null; quitaMano(); fx('toque'); $$('button', O).forEach(y => { y.onclick = null; y.classList.toggle('si', y === x); y.classList.toggle('no', y !== x); }); await salta(x, 1.1); ok(L[i]); }); }); await sigo(v); await di('probemos'); await sigo(v); }
  await new Promise(ok => {
    let oc = 0; const meta = () => $('.lad.s', E);
    const mira = () => { window.RESP = () => s ? [$('.lad.s .mg', E), C] : [$('.lad.c .cj', E), meta()]; ayuda(() => s ? $('.lad.s .mg', E) : $('.lad.c .cj', E), () => s ? C : meta()); };
    const arma = () => {
      $$('.lad.s .mg', E).forEach(m => arrastra(m, { metas: () => [C], puede: () => !oc && d < b, suelta: async (_m, r) => { m.remove(); d++; s--; cifra('s', s); sube(d); come(C, r); const h = cuenta(d); if (d === b) { oc = 1; quitaMano(); window.RESP = null; await h; return ok(); } if (s) return mira(); oc = 1; window.RESP = null; quitaMano(); await h; await sigo(v); if (!apuesta) await di('nohay'); await sigo(v); oc = 0; mira(); } }));
      $$('.lad.c .cj', E).forEach(x => arrastra(x, { metas: () => [meta()], puede: () => !oc && s < 10, suelta: async (_m, r) => { oc = 1; window.RESP = null; quitaMano(); c--; cifra('c', c); await abreCaja(x, r, v); s += 10; cifra('s', s); if (!E.dataset.ya && !apuesta) { E.dataset.ya = 1; await di('abierta'); await sigo(v); } arma(); oc = 0; mira(); } }));
    }; arma(); mira();
  }); await sigo(v); brinca(C);
  if (apuesta) { $('.op', E).innerHTML = OP(a, '−', b); } await igual(T, T); await sigo(v); if (apuesta) await di(dijo === T ? 'sabias' : 'ahorasabes'); else if (q === 'iguana') await di('quedan_'); await espera(500); await sigo(v);
}
/* la resta escrita. Buche se come los que se quitan */
const PIZ = (a, b, s) => { const f = (c, x, y) => `<div class="fl ${c}"><div class="ce c">${x}</div><div class="ce s">${y}</div></div>`, ce = (k, n) => `<b>${n}</b>${grupo(k, n)}`; return `<div class="piz">${f('ll_', '', '')}${f('', ce('c', a / 10 | 0), ce('s', a % 10))}${f(s === '−' ? 'mas_ men_' : 'mas_', ce('c', b / 10 | 0), ce('s', b % 10))}${f('re', '<b></b>', '<b></b>')}</div>`; };
async function restaEscrita(v, [a, b], solo) {
  const A1 = a / 10 | 0, A0 = a % 10, B1 = b / 10 | 0, B0 = b % 10, r0 = A0 + 10 - B0, r1 = A1 - 1 - B1; escena('cuenta', solo ? 'rojo' : 'uva', PIZ(a, b, '−') + BUCHE() + '<div class="mesa"></div>'); const P = $('.piz', E), fila = i => $$('.fl', P)[i], ce = (i, k) => $(`.ce.${k}`, fila(i)), marca = k => P.dataset.col = k || ''; pone('n');
  $$('.gr_', fila(2)).forEach(g => g.remove()); await espera(300); await di(solo ? 'solo_' : 'grande_'); await sigo(v); marca('s');
  if (solo) { di('alcanzan'); await elige(v, [['no', 'No alcanzan'], ['si', 'Sí alcanzan']], 'no', async () => { salta($('b', ce(1, 's')), 1.4); salta($('b', ce(2, 's')), 1.4); await di('mirasueltos'); }, '.mesa', 'txt'); $('.mesa', E).replaceChildren(); } else { await di('noalcanza'); await sigo(v); }
  /* pedir la caja */
  marca(''); di('pidela'); const x = $('.gr_.c img:last-child', fila(1)), meta = ce(1, 's'); P.classList.add('toca');
  await new Promise(ok => { window.RESP = () => [x, meta]; ayuda(() => x, () => meta, 2500); arrastra(x, { metas: () => [meta, ce(0, 's')], suelta: async (_m, d) => { x.onpointerdown = null; window.RESP = null; quitaMano(); P.classList.remove('toca'); x.classList.add('ida'); const V = nodo(im('caja-d'), 'vu'), z = caja_(meta); V.style.cssText = `left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px`; VUELO.append(V); await mueve(V, [{ transform: 'none' }, { transform: `translate(${z.x + z.w / 2 - d.x - d.w / 2}px,${z.y + z.h / 2 - d.y - d.h / 2}px) scale(1.8)` }], { duration: 300 }); V.remove(); fx('caja'); ok(); } }); }); await sigo(v);
  const nueva = (k, n) => { $('b', ce(1, k)).classList.add('tacha'); ce(0, k).replaceChildren(nodo(String(n), 'uno')); salta($('.uno', ce(0, k)), 1.5); }; nueva('c', A1 - 1); nueva('s', A0 + 10); const g = $('.gr_.s', fila(1)); g.classList.add('mu'); g.insertAdjacentHTML('beforeend', im('mango').repeat(10)); await di(solo ? 'ahorahay' : 'cambio', { n: A0 + 10 }); await sigo(v);
  /* quitar los sueltos */
  marca('s'); pone('a'); const M = $('.mesa', E); M.classList.toggle('mu', A0 + 10 > 10); await Promise.all($$('img', g).map((i, j) => { const m = mango(), r = caja_(i); M.append(m); return espera(j * 40).then(() => vuela(m, r, 380, 20)); })); g.classList.add('gris'); await sigo(v); di('quita', { n: B0 }); await alPico(v, { hasta: B0 });
  const H = $$('.hue>i>*', E); H.forEach(m => mueve(m, [{ transform: 'none' }, { transform: 'scale(.4)', opacity: 0 }], { duration: 200, fill: 'forwards' })); await espera(220); H.forEach(m => m.remove()); pone('ll'); fx('traga'); await salta(bu(), 1.06); pone('n'); await sigo(v);
  const R = $('.re', P), pon = (k, n) => { const e = $(`.ce.${k} b`, R); e.textContent = n; salta(e, 1.4); }, resto = $$('.mg', M); resto.forEach(m => { m.onpointerdown = null; m.classList.remove('asa'); });
  const baja = async () => { const Q = resto.map(caja_), n = nodo(grupo('s', r0)).firstChild; $('.ce.s', R).append(n); resto.forEach(m => { m.style.visibility = 'hidden'; }); await Promise.all($$('img', n).map((y, i) => Q[i] && vuela(y, Q[i], 440, 20))); };
  if (!solo) { pon('s', r0); baja(); await di('quedan'); await sigo(v); }
  else { const ve = nodo('', 'ven'); ve.append(...resto); E.append(ve); di('cuantos'); await elige(v, otros(r0, B0 - A0, r0 + 1), r0, async () => { let n = 0; for (const m of resto) { salta(m, 1.35); await cuenta(++n); await sigo(v); } }); pon('s', r0); await baja(); ve.remove(); }
  /* y las cajas */
  await sigo(v); marca('c'); M.replaceChildren(); M.classList.remove('mu'); di('cajasquedan'); await elige(v, otros(r1, r1 + 1, r1 - 1), r1, async () => { salta($('.uno', ce(0, 'c')), 1.4); await di('abrimosuna'); }); pon('c', r1); if (r1) $('.ce.c', R).insertAdjacentHTML('beforeend', grupo('c', r1)); marca(''); M.replaceChildren(); P.classList.add('fin'); salta(P, 1.04); mueve(bu(), [{ transform: 'none' }, { transform: 'translateY(-8%)' }, { transform: 'none' }], { duration: 460 }); await cuenta(a - b); if (solo) await di('bien_'); await espera(600); await sigo(v);
}
/* cien mangos y la tortuga quiere uno solo */
async function unoSolo(v) {
  escena('pide', 'noche', CLIENTE('tortuga', 1) + TABLA(10, 0) + `<div class="op">${OP(100, '−', 1)}</div>`); const C = $('.cli', E); lado('c').append(...Array.from({ length: 10 }, cajon)); await espera(300); await di('uno1'); await sigo(v); let abierta = 0, n = 0, oc = 0;
  await new Promise(ok => {
    const mira = () => { window.RESP = () => abierta ? [$('.lad.s .mg:not(.visto)', E), C] : [$('.lad.c .cj', E), $('.lad.s', E)]; ayuda(() => abierta ? $('.lad.s .mg:not(.visto)', E) : $('.lad.c .cj', E), () => abierta ? C : $('.lad.s', E), 2500); };
    $$('.lad.c .cj', E).forEach(x => arrastra(x, { metas: () => [$('.lad.s', E)], puede: () => !oc && !abierta, suelta: async (_m, r) => { oc = 1; window.RESP = null; quitaMano(); cifra('c', 9); await abreCaja(x, r, v); cifra('s', 10); abierta = 1; oc = 0; mira(); $$('.lad.s .mg', E).forEach(m => arrastra(m, { metas: () => [C], puede: () => !oc && !m.classList.contains('visto'), suelta: async (_x, d) => { oc = 1; window.RESP = null; quitaMano(); n++; if (n < 3) { m.classList.add('visto'); m.style.visibility = 'hidden'; await come(C, d); await di(n === 1 ? 'uno2' : 'uno3'); await sigo(v); const r1 = caja_(C); m.style.visibility = ''; fx('suelta'); await vuela(m, { x: r1.x + r1.w * .4, y: r1.y + r1.h * .5, w: d.w * .5, h: d.h * .5 }, 420, 40); oc = 0; return mira(); } m.remove(); cifra('s', 9); await come(C, d); ok(); } })); } })); mira();
  }); await sigo(v); brinca(C); await di('uno4'); await sigo(v); fx('fiesta'); lluvia(); await igual(99, 99); await espera(900); await sigo(v);
}
clase_('resta', {
  nombre: 'Restar abriendo una caja', dib: ['caja-d', 'iguana', 'cangreja', 'tortuga', 'buche-n'],
  numeros: { facil: [[15, 4], [16, 3], [17, 5]], abre: [[13, 5], [14, 6], [12, 4]], apuesta: [[12, 7], [15, 8], [14, 9]], guia: [[32, 15], [41, 16], [33, 17]], solo: [[41, 17], [52, 26], [34, 18], [43, 25]] },
  frases: {
    quedan_: ['yuli', 'Esos son los que quedan.'], nohay: ['yuli', 'Ya no hay sueltos. Abre una caja.'], abierta: ['yuli', 'Una caja abierta son diez sueltos.'], apuesta: ['yuli', '¿Cuántos van a quedar? Di tú primero.'], probemos: ['yuli', 'Vamos a verlo.'], sabias: ['yuli', '¡Lo sabías!'], ahorasabes: ['yuli', 'Mira cuántos quedaron. Ahora lo sabes.'],
    grande_: ['buche', 'Me voy a comer unos cuantos. Saca la cuenta.'], solo_: ['yuli', 'Ahora tú. Empieza por los sueltos.'], noalcanza: ['yuli', 'Hay que quitar más sueltos de los que hay. No alcanzan.'], alcanzan: ['yuli', '¿Alcanzan los sueltos para quitar?'], mirasueltos: ['yuli', 'Mira: arriba hay menos que abajo.'], pidela: ['yuli', 'Pídele una caja a las cajas. Arrástrala.'],
    cambio: ['yuli', 'Hay una caja menos, y ahora {n} sueltos.'], ahorahay: ['yuli', 'Ahora hay {n} sueltos.'], quita: ['buche', 'Dame {n}. Yo me los como.'], cajasquedan: ['yuli', '¿Cuántas cajas quedan?'], abrimosuna: ['yuli', 'Acuérdate: una caja ya la abrimos.'], bien_: ['yuli', '¡Mira, la hiciste tú!'],
    uno1: ['tortuga', 'Quiero uno solo. El más bonito.'], uno2: ['tortuga', 'Ese no.'], uno3: ['tortuga', 'Ese tampoco.'], uno4: ['tortuga', '¡Ese mango sí! Qué bello.'], fin_: ['yuli', 'Si no alcanzan, abres una caja. Ya sabes restar así.']
  },
  usa: { cambio: [12, 11, 13].map(n => ({ n })), ahorahay: [11, 12, 14, 13].map(n => ({ n })), quita: [5, 6, 7, 8].map(n => ({ n })) },
  voces: N => [['iguana', PIDE(4)], ['iguana', PIDE(3)], ['iguana', PIDE(5)], ...N.abre.map(x => ['cangreja', PIDE(x[1])]), ...N.apuesta.map(x => ['guaca', PIDE(x[1])])],
  partes: [v => quitar(v, 'iguana', G.facil, 'verde'), v => quitar(v, 'cangreja', G.abre, 'azul'), v => quitar(v, 'guaca', G.apuesta, 'rosa', true), v => restaEscrita(v, G.guia), v => restaEscrita(v, G.solo, true), v => unoSolo(v)],
  fin: { h: 'Ya sabes<br>restar', r: `<span>1</span>${im('caja-d')}<em>=</em><span>10</span>${im('mango')}`, g: ['guaca', 'tortuga', 'cangreja'], k: 'fin_', color: 'verde' },
  profe: ['Por qué se «pide prestado»: una caja abierta son diez sueltos.', 'Ya hicieron «Sumar llevando» o saben sumar hasta veinte.', 'Si hay 2 cajas y 3 sueltos, ¿cómo le doy 5 a alguien?']
});
