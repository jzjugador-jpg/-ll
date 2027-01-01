/* ── SUMAR 1 · SUMAR LLEVANDO ── en el pico de Buche caben diez; al llenarse sale una caja */
/* ── 1 · llenar el pico ── */
async function llenar(v) {
  escena('pico', 'mar', `<div class="num">0</div>${BUCHE()}<div class="mesa"></div>`); $('.mesa', E).append(...Array.from({ length: 10 }, mango)); await di('hambre'); await sigo(v); di('dale'); await alPico(v, { num: $('.num', E) });
  await di('lleno'); await sigo(v); const c = await cierra(v, 'caja'); $('.mesa', E).classList.add('fue'); E.classList.replace('pico', 'mide'); $('.mesa', E).outerHTML = TABLA(); await sigo(v); c.classList.remove('nace'); await lleva(c, lado('c'), 620, 50); await sigo(v); cifra('c', 1); await espera(300); await sigo(v); cifra('s', 0); await di('diez'); await espera(500); await sigo(v);
}
/* ── 2 · ocho más cinco ── */
async function juntar(v, [a, b], adivina) {
  escena('pico', adivina ? 'rosa' : 'azul', `<div class="sum"><span>${a}</span><em>+</em><span>${b}</span></div>${BUCHE()}<div class="mesa"></div>`); huecos().slice(0, a).forEach(h => h.append(mango())); const MS = Array.from({ length: b }, mango), falta = 10 - a;
  if (!adivina) { $('.mesa', E).append(...MS); di('junta', { a: LETRAS(a), b: LETRAS(b) }); await alPico(v); }
  else {
    $('.mesa', E).append(...MS); await espera(500); await di('falta', { a: LETRAS(a) }); await sigo(v); const guarda_ = nodo('', 'apa'); guarda_.append(...MS); E.append(guarda_);
    await elige(v, falta > 1 ? [falta - 1, falta, falta + 1] : [1, 2, 3], falta, async n => {
      const K = Array.from({ length: n }, mango); let i = 0; for (const m of K) { const h = libre(); if (h) { h.append(m); m.dataset.x = 1; vuela(m, caja_($('.opc .no', E)), 360, 30); sube(a + ++i); } else { bu().append(m); m.classList.add('sobra'); m.dataset.x = 1; await vuela(m, caja_($('.opc .no', E)), 420, 40); } await espera(170); await sigo(v); }
      if (n < falta) { huecos().filter(h => !h.firstChild).forEach(h => h.classList.add('ojo')); await di('hueco'); } else { await di('nocabe'); } await espera(500); await sigo(v); $$('.ojo', E).forEach(h => h.classList.remove('ojo')); $$('[data-x]', E).forEach(m => m.remove());
    });
    const Z = $('.mesa', E); Z.replaceChildren(...MS); guarda_.remove(); await espera(250); await sigo(v); for (const m of MS.slice(0, falta)) { const h = libre(), r = caja_(m); h.append(m); sube(dentro()); await vuela(m, r, 260, 30); await sigo(v); }
  }
  const c = await cierra(v), t = a + b - 10, R = $$('.mesa .mg', E).map(m => [m, caja_(m)]); E.classList.replace('pico', 'mide'); $('.mesa', E).outerHTML = TABLA(); c.classList.remove('nace'); R.forEach(([m]) => { m.onpointerdown = null; m.classList.remove('asa'); lado('s').append(m); });
  await Promise.all([lleva(c, lado('c'), 600, 50), ...R.map(([m, r]) => vuela(m, r, 460, 30))]); await sigo(v); if (!adivina) { cifra('c', 1); cifra('s', t); await di('sobran', { n: LETRAS(t) }); }
  else { const X = nodo('', 'mesa baja'); E.append(X); E.classList.add('pre'); await di('total'); await sigo(v); await elige(v, mezcla([a + b, a + b - 1 > 10 ? a + b - 1 : a + b + 2, a + b + 1]), a + b, () => recuenta(v), '.baja'); cifra('c', 1); cifra('s', t); }
  await sigo(v); const s = $('.sum', E); s.insertAdjacentHTML('beforeend', `<em>=</em><span class="res">${a + b}</span>`); salta($('.res', s), 1.3); fx('bien'); await cuenta(a + b); await espera(700); await sigo(v);
}
/* ── 3 · los pedidos: armar un número con cajas y sueltos ── */
async function pedido(v, [q, N], primero) {
  const n = N[0]; escena('pide', { iguana: 'verde', tortuga: 'mar', cangreja: 'azul' }[q], `<div class="cli" data-q="${q}">${im(q, 'k')}${im(q + '-b', 'b')}</div><div class="glo">${n}</div>${TABLA(0, 0)}<div class="toma"><button class="mas c" aria-label="Poner una caja">${im('caja-d')}</button><button class="dar"><span>Dar</span>${ICO.play}</button><button class="mas s" aria-label="Poner un mango">${im('mango')}</button></div>`);
  let c = 0, s = 0, oc = 1; const ve = k => cifra(k, k === 'c' ? c : s), dar = $('.dar', E); dar.disabled = true; if (primero) { await di('vende'); await sigo(v); } await voz(q, PIDE(n)); await sigo(v); oc = 0; if (primero) di('toma');
  const falta = () => c < (n / 10 | 0) ? 'c' : s < n % 10 ? 's' : '', pista = () => ayuda(() => falta() ? $(`.mas.${falta()}`, E) : c * 10 + s === n ? dar : null, null, 8000); pista(); const resp = () => window.RESP = window.FALLA && !E.dataset.mal && (c || s) ? dar : falta() ? $(`.mas.${falta()}`, E) : c * 10 + s === n ? dar : $(c > (n / 10 | 0) ? '.lad.c .cj' : '.lad.s .mg', E); resp();
  const quita = (k, e) => { if (oc) return; e.remove(); k === 'c' ? c-- : s--; fx('suelta'); ve(k); dar.disabled = !(c + s); resp(); };
  const mete = async (k, d) => {
    if (oc || k === 'c' && c >= 9) return; quitaMano(); const e = k === 'c' ? cajon() : mango(); e.onclick = () => quita(k, e); lado(k).append(e); k === 'c' ? c++ : s++; sube(k === 'c' ? c : s); ve(k); dar.disabled = false; vuela(e, d, 300, 30); resp(); pista();
    if (s === 10) { oc = 1; await di('hizocaja'); await sigo(v); const L = $$('.lad.s .mg', E), r = caja_(lado('s')); L.forEach(x => x.remove()); s = 0; ve('s'); const x = cajon(); x.onclick = () => quita('c', x); lado('c').append(x); c++; ve('c'); fx('caja'); await vuela(x, { x: r.x, y: r.y, w: r.w * .7, h: r.h * .5 }, 600, 40); oc = 0; resp(); }
  };
  $$('.mas', E).forEach(b => { const k = b.classList.contains('c') ? 'c' : 's'; arrastra(b, { metas: () => [$(`.lad.${k}`, E)], puede: () => !oc, suelta: (_m, d) => mete(k, d) }); b.onkeydown = w => { if (w.key === 'Enter' || w.key === ' ') { w.preventDefault(); mete(k, caja_(b)); } }; });
  await new Promise(ok => dar.onclick = async () => {
    if (oc || !(c + s)) return; oc = 1; quitaMano(); window.RESP = null; const t = c * 10 + s; if (t === n) { fx('bien'); ok(); return; }
    E.dataset.mal = 1; fx('casi'); const g = $('.glo', E); salta($('.lad.c b', E), 1.2); salta($('.lad.s b', E), 1.2); await cuenta(t); await sigo(v); salta(g, 1.2); await voz(q, PEDI(n)); await sigo(v); oc = 0; resp(); pista();
  }); await sigo(v);
  const C = $('.cli', E); mueve(C, [{ transform: 'none' }, { transform: 'translateY(-7%)' }, { transform: 'none' }], { duration: 420 }); $$('.obs>*', E).forEach((e, i) => { const r = caja_(C), m = caja_(e); mueve(e, [{ transform: 'none', opacity: 1 }, { transform: `translate(${r.x + r.w / 2 - m.x - m.w / 2}px,${r.y + r.h * .6 - m.y}px) scale(.3)`, opacity: 0 }], { duration: 480, delay: i * 30, easing: 'ease-in', fill: 'forwards' }); }); await cuenta(n); await sigo(v); await voz(...FRASES['gracias_' + q]); await espera(250); await sigo(v);
}
/* ── 4 y 5 · la suma escrita, con las cosas al lado de cada cifra ── */
const grupo = (k, n) => `<div class="gr_ ${k}">${Array.from({ length: n }, () => k === 'c' ? im('caja-d') : im('mango')).join('')}</div>`;
async function escrita(v, [a, b], solo) {
  const [A1, A0, B1, B0] = [a / 10 | 0, a % 10, b / 10 | 0, b % 10], T = a + b, t0 = T % 10, t1 = T / 10 | 0, fl = (c, x, y) => `<div class="fl ${c}"><div class="ce c">${x}</div><div class="ce s">${y}</div></div>`, ce = (k, n) => `<b>${n}</b>${grupo(k, n)}`;
  escena('cuenta', solo ? 'rojo' : 'lila', `<div class="piz">${fl('ll_', '', '')}${fl('', ce('c', A1), ce('s', A0))}${fl('mas_', ce('c', B1), ce('s', B0))}${fl('re', '<b></b>', '<b></b>')}</div>${BUCHE()}<div class="mesa"></div>`);
  const P = $('.piz', E), col = k => $$(`.ce.${k}`, P), marca = k => P.dataset.col = k || ''; pone('n'); await espera(300); await di(solo ? 'solo' : 'grande', { a: LETRAS(a), b: LETRAS(b) }); await sigo(v);
  /* elegir por dónde se empieza */
  if (solo) await new Promise(ok => { let oc = 0; P.classList.add('toca'); window.RESP = window.FALLA ? col('c')[1] : col('s')[1]; ayuda(() => col('s')[1], null, 9000); ['c', 's'].forEach(k => col(k).forEach(e => e.onclick = async () => { if (oc) return; oc = 1; quitaMano(); marca(k); if (k === 's') { fx('bien'); window.RESP = null; return ok(); } fx('casi'); window.RESP = null; await di('primero'); await sigo(v); marca(''); oc = 0; window.RESP = col('s')[1]; ayuda(() => col('s')[1], null, 3000); })); }).then(() => { P.classList.remove('toca'); ['c', 's'].forEach(k => col(k).forEach(e => e.onclick = null)); }); await sigo(v);
  marca('s'); pone('a'); const de = i => $$('.gr_.s', P)[i], saca = async (g, pon) => { const L = $$('img', g); g.classList.add('gris'); await Promise.all(L.map((x, i) => { const m = mango(), r = caja_(x); pon().append(m); return espera(i * 60).then(() => vuela(m, r, 420, 20)); })); };
  await saca(de(0), libre); await sigo(v); await saca(de(1), () => $('.mesa', E)); await sigo(v); await alPico(v); const c = await cierra(v); c.classList.remove('nace'); const CL = $('.ll_ .ce.c', P);
  const guardaCaja = async d => { marca(''); const r = d || caja_(c); CL.append(nodo('1', 'uno')); CL.append(c); salta($('.uno', CL), 1.5); await vuela(c, r, 620, 50); fx('caja'); };
  if (!solo) { await guardaCaja(); await sigo(v); await di('llevo'); await sigo(v); marca('s'); }
  else { const r0 = caja_(c), M = $('.mesa', E), rest = $$('.mg', M), ap = nodo('', 'apa'); ap.append(...rest); E.append(ap); M.append(c); c.classList.add('gran'); await vuela(c, r0, 400, 20); await sigo(v); P.classList.add('toca'); marca(''); di('donde'); ayuda(() => c, () => CL, 6000); await new Promise(ok => { let oc = 0; window.RESP = () => [c, window.FALLA && !E.dataset.mal ? $('.ll_ .ce.s', P) : CL]; arrastra(c, { metas: () => [CL, ...col('c').slice(1), ...col('s')], puede: () => !oc, suelta: async (m, d, toque) => { if (m.classList.contains('c')) { oc = 1; c.onpointerdown = null; c.classList.remove('asa', 'gran'); window.RESP = null; await guardaCaja(d); return ok(); } E.dataset.mal = 1; fx('casi'); marca('s'); vuela(c, d, 420, 20); await di('aquino'); marca(''); } }); }); await sigo(v); P.classList.remove('toca'); quitaMano(); fx('bien'); M.replaceChildren(...rest); ap.remove(); marca('s'); }
  /* las cifras del resultado */
  const R = $('.re', P), anota = L => { const Q = L.map(caja_), g = nodo(grupo('s', t0)).firstChild; $('.ce.s', R).append(g); L.forEach(m => { m.style.visibility = 'hidden'; }); return Promise.all($$('img', g).map((x, i) => Q[i] && vuela(x, Q[i], 480, 20))); }, pon = (k, n) => { const e = $(`.ce.${k} b`, R); e.textContent = n; salta(e, 1.4); };
  if (!solo) { pon('s', t0); anota($$('.mesa .mg', E)); await di('quedan'); await sigo(v); } else { di('cuantos'); const M = $('.mesa', E), ms = $$('.mg', M), ve = nodo('', 'ven'); ve.append(...ms); E.append(ve); await elige(v, mezcla([t0, t0 + 1, t0 > 1 ? t0 - 1 : t0 + 2]), t0, async () => { let n = 0; for (const m of ms) { salta(m, 1.35); await cuenta(++n); await sigo(v); } }); pon('s', t0); await anota(ms); await sigo(v); ve.remove(); }
  $('.mesa', E).replaceChildren(); marca('c'); di('cajas'); await elige(v, mezcla([t1, t1 - 1, t1 + 1]), t1, async () => { await di('cuentacajas'); await sigo(v); let n = 0; for (const x of $$('.ll_ .cj,.gr_.c img', P)) { salta(x, 1.3); await (++n === 1 ? voz('yuli', 'Y una.') : cuenta(n)); await sigo(v); } });
  pon('c', t1); $('.ce.c', R).insertAdjacentHTML('beforeend', grupo('c', t1)); marca(''); $('.mesa', E).replaceChildren(); P.classList.add('fin'); salta(P, 1.04); mueve(bu(), [{ transform: 'none' }, { transform: 'translateY(-8%)' }, { transform: 'none' }], { duration: 460 }); solo ? await di('misma', { n: mayus(LETRAS(T)) }) : await cuenta(T); await espera(700); await sigo(v);
}
/* ── 6 · diez cajas: el final exagerado ── */
async function cien(v) {
  escena('pico', 'noche', `<div class="num">0</div>${BUCHE()}<div class="mesa cs"></div>`); $('.mesa', E).append(...Array.from({ length: 10 }, cajon)); const num = $('.num', E); await di('ycajas'); await sigo(v); di('cadauna');
  await new Promise(ok => { let n = 0; window.RESP = () => $('.mesa .cj.asa', E); $$('.mesa .cj', E).forEach(c => arrastra(c, { metas: () => [bu()], puede: () => n < 10, suelta: async (_m, d) => { const h = libre(); if (!h) return; n++; const yo = n; c.onpointerdown = null; c.classList.remove('asa'); h.append(c); num.textContent = n * 10; salta(num, 1.08); sube(n); bu().style.setProperty('--g', 1 + n * .012); const w = cuenta(n * 10); await Promise.all([vuela(c, d, 260, 20), yo === 10 ? w : 0]); if (yo === 10) ok(); else ayuda(() => $('.mesa .cj', E), bu); } })); ayuda(() => $('.mesa .cj', E), bu, 1500); }); window.RESP = null; quitaMano(); await sigo(v);
  const B = bu(); $$('.hue>i>*', B).forEach(m => mueve(m, [{ opacity: 1 }, { opacity: 0, transform: 'scale(.4)' }], { duration: 240, fill: 'forwards' })); await espera(250); await sigo(v); pone('ll'); $('.hue', B).replaceChildren(); fx('infla'); E.classList.add('globo'); num.textContent = 100; const K = innerWidth > innerHeight ? 'translateY(13%) scale(1.22)' : 'scale(1.3)';
  await mueve(B, [{ transform: 'none' }, { transform: K }], { duration: 1600, easing: 'cubic-bezier(.3,0,.2,1)', fill: 'forwards' }); await sigo(v); fx('fiesta'); lluvia(); mueve(B, [{ transform: `${K} rotate(-3deg)` }, { transform: `${K} translateY(-5%) rotate(3deg)` }, { transform: `${K} rotate(-3deg)` }], { duration: 2600, iterations: Infinity, easing: 'ease-in-out' }); await di('cien'); await espera(1100); await sigo(v);
}
clase_('sumar', {
  nombre: 'Sumar llevando', dib: ['buche-ll', 'buche-n', 'caja-d', 'iguana', 'tortuga', 'cangreja'], numeros: NUMEROS,
  sortea: (u, N) => ({ junta: u(N.junta), falta: u(N.falta), lleva: u(N.lleva), solo: u(N.solo), pide: N.pide.map(([q, L]) => [q, [u(L)]]) }),
  partes: [v => llenar(v), v => juntar(v, G.junta), v => juntar(v, G.falta, true), async v => { for (const [i, p] of G.pide.entries()) await pedido(v, p, !i); }, v => escrita(v, G.lleva), v => escrita(v, G.solo, true), v => cien(v)],
  fin: { h: 'Ya sabes<br>llevar', r: `<span>10</span>${im('mango')}<em>=</em><span>1</span>${im('caja-d')}`, g: ['tortuga', 'buche-n', 'iguana'], k: 'fin' },
  profe: ['Por qué se «lleva una»: diez sueltos se vuelven una caja.', 'Ya cuentan hasta veinte.', '¿Qué pasa si hay 9 sueltos y llega uno más?']
});
