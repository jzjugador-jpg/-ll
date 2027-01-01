/* ── CLASE 1 · SUMAR LLEVANDO ── en el pico de Buche caben diez mangos; al llenarse, sale una caja.
   Siempre igual: caja = diez (amarillo), sueltos = unos (blanco). Un error no se castiga: se ve qué pasó. */
const FONDO = { mar: ['#1CC8AE', '#17151F'], azul: ['#2F5BFF', '#fff'], lila: ['#8A4DFF', '#fff'], rosa: ['#FF6FAE', '#17151F'], verde: ['#0E9F6E', '#fff'], rojo: ['#F0452B', '#fff'], noche: ['#2C2A86', '#fff'] };
const pinta = k => { const [a, b] = FONDO[k]; APP.style.setProperty('--pc', a); APP.style.setProperty('--pf', b); $('meta[name=theme-color]').content = a; };
const ICO = { vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>', son: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.6L13 5v14l-5.4-4.5H4z" fill="currentColor"/><path class="on" d="M16 9a4.5 4.5 0 0 1 0 6M18.6 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="of" d="M16.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>', play: '<svg class="ply" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="17" fill="#17151F"/><path d="M13.5 10.5v13l11-6.5z" fill="#fff"/></svg>' };
const PARTES = 7; let E, G;                                                    // E: el escenario · G: números de esta vuelta
/* monta una pantalla de la clase: arriba la barra, y el escenario con las zonas que pida el modo */
function escena(modo, color, h) {
  quitaMano(); VUELO.replaceChildren(); pinta(color); $('#clase').dataset.m = modo; const viejo = E; E = nodo(h, 'esc ' + modo); $('#clase').insertBefore(E, $('#sub')); if (viejo) { viejo.inert = true; viejo.classList.add('sale'); mueve(viejo, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'scale(.96)' }], { duration: 220, fill: 'forwards' }).then(() => viejo.remove()); }
  mueve(E, [{ opacity: 0, transform: 'translateY(40px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1,.3,1)' }); return E;
}
const parte = n => $$('#clase .pas i').forEach((e, i) => e.className = i < n ? 'ok' : i === n ? 'aq' : '');
const mango = () => nodo(im('mango'), 'mg'), cajon = () => nodo(im('caja-d'), 'cj');

/* ── Buche ── diez huecos, cinco arriba y cinco abajo */
const HUECO = Array.from({ length: 10 }, (_x, i) => [26.4 + (i % 5) * 11.8, i < 5 ? 52.5 : 64]), BUCHE = (cl = '') => `<div class="bz ${cl}"><div class="bu" data-q="buche" data-e="a">${im('buche', 'a')}${im('buche-ll', 'll')}${im('buche-n', 'n')}<div class="hue">${HUECO.map(([x, y]) => `<i style="left:${x}%;top:${y}%"></i>`).join('')}</div></div></div>`;
const bu = () => $('.bu', E), huecos = () => $$('.hue i', E), libre = () => huecos().find(h => !h.firstChild), dentro = () => $$('.hue .mg,.hue .cj', E).length, pone = k => { bu().dataset.e = k; };
/* se llena: cierra el pico, traga y sale la caja. Devuelve la caja, todavía sin colocar */
async function cierra(v, frase_ = 'otra') {
  const B = bu(); await espera(260); await sigo(v); $$('.hue>i>*', B).forEach((m, i) => mueve(m, [{ transform: 'none' }, { transform: 'scale(.4)', opacity: 0 }], { duration: 200, delay: i * 12, fill: 'forwards' })); await espera(230); await sigo(v); pone('ll'); fx('traga');
  await mueve(B, [{ scale: '1 1' }, { scale: '1.1 .94' }, { scale: '.97 1.04' }, { scale: '1 1' }], { duration: 620, easing: 'ease-in-out' }); await sigo(v); $$('.hue>i>*', B).forEach(m => m.remove()); const c = cajon(); c.classList.add('nace'); B.append(c); pone('n'); fx('caja'); await mueve(c, [{ transform: 'translateX(-50%) scale(.2)', opacity: 0 }, { transform: 'translateX(-50%) scale(1.12)', opacity: 1 }, { transform: 'translateX(-50%)' }], { duration: 480, easing: 'cubic-bezier(.3,1.2,.4,1)' }); if (frase_) await di(frase_); await sigo(v); return c;
}
/* los mangos de la mesa van al pico, uno a uno, contados en voz alta. Acaba al llenarse o al no quedar ninguno */
function alPico(v, { base = 0, num } = {}) {
  return new Promise(ok => {
    const M = $$('.mesa .mg', E); let n = dentro(), fin = 0;
    M.forEach(m => arrastra(m, { metas: () => [$('.bu', E)], puede: () => !fin && n < 10 && v === VIDA, suelta: async (_m, d) => {
      const h = libre(); if (!h) return; n++; const yo = n; m.onpointerdown = null; m.classList.remove('asa'); h.append(m); if (num) { num.textContent = base + n; salta(num, 1.08); } sube(n); const c = cuenta(base + n); salta(bu(), 1.03);
      await Promise.all([vuela(m, d, 260, 20), yo === 10 || !$('.mesa .mg', E) ? c : 0]); if (fin || v !== VIDA) return; if (yo === 10 || !$('.mesa .mg', E)) { fin = 1; quitaMano(); ok(n); } else ayuda(() => $('.mesa .mg', E), bu);
    } })); ayuda(() => $('.mesa .mg', E), bu, 1500); window.RESP = () => $('.mesa .mg.asa', E);
  }).then(async x => { window.RESP = null; await sigo(v); return x; });
}
/* ── el tablero ── a la izquierda las cajas, a la derecha los sueltos; cada lado con su cifra */
const TABLA = (c = '', s = '') => `<div class="tabla"><div class="lad c"><b>${c}</b><div class="obs"></div></div><div class="lad s"><b>${s}</b><div class="obs"></div></div></div>`;
const lado = k => $(`.lad.${k} .obs`, E), cifra = (k, n) => { const b = $(`.lad.${k} b`, E); b.textContent = n; salta(b, 1.25); };
/* elegir un número entre tres */
function elige(v, L, bien, mal, zona = '.mesa') {
  return new Promise(ok => {
    const Z = $(zona, E), O = nodo(L.map(n => `<button data-n="${n}">${n}</button>`).join(''), 'opc'); Z.replaceChildren(O); let oc = 0; mueve(O, [{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,1.2,.4,1)' });
    const pista = () => ayuda(() => $(`[data-n="${bien}"]`, O), null, 12000); pista(); window.RESP = window.FALLA && mal ? $(`[data-n="${L.find(n => n !== bien)}"]`, O) : $(`[data-n="${bien}"]`, O);
    $$('button', O).forEach(b => b.onclick = async () => { if (oc || v !== VIDA) return; oc = 1; quitaMano(); const n = +b.dataset.n; if (n === bien) { b.classList.add('si'); fx('bien'); await salta(b, 1.1); window.RESP = null; return ok(n); } fx('casi'); b.classList.add('no'); window.RESP = null; await mal?.(n); await sigo(v); b.disabled = true; oc = 0; pista(); window.RESP = $(`[data-n="${bien}"]`, O); });
  }).then(async x => { await sigo(v); return x; });
}
const mezcla = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
/* contar otra vez, señalando: la caja vale diez y los sueltos siguen */
async function recuenta(v) { await di('cuenta'); await sigo(v); let n = 0; for (const c of $$('.lad.c .cj', E)) { n += 10; salta(c, 1.2); await cuenta(n); await sigo(v); } for (const m of $$('.lad.s .mg', E)) { n++; salta(m, 1.35); await cuenta(n); await sigo(v); } }
const reparte = (de, a, v) => Promise.all($$(de, E).map((m, i) => espera(i * 90).then(() => v === VIDA && lleva(m, a, 380, 40))));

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
/* papelitos que suben (nada que caiga) */
const lluvia = () => { const C = nodo('', 'conf'); APP.append(C); for (let i = 0; i < 46; i++) { const p = document.createElement('i'); p.style.cssText = `left:${Math.random() * 100}%;background:${azar(['#FFCE1F', '#fff', '#FF6FAE', '#1CC8AE', '#F0452B'])};width:${10 + Math.random() * 14}px`; C.append(p); mueve(p, [{ transform: 'translateY(0) rotate(0)', opacity: 1 }, { transform: `translateY(-${70 + Math.random() * 50}vh) rotate(${Math.random() * 500 - 250}deg)`, opacity: 0 }], { duration: 2200 + Math.random() * 1600, delay: Math.random() * 500, easing: 'ease-out', fill: 'both' }); } setTimeout(() => C.remove(), 4800 / RAP); };

/* ── la clase entera ── */
async function clase(otra) {
  const v = ++VIDA; calla(); quitaMano(); VUELO.replaceChildren(); window.RESP = null; E = null; ULT = null; const u = L => otra ? azar(L) : L[0]; G = { junta: u(NUMEROS.junta), falta: u(NUMEROS.falta), lleva: u(NUMEROS.lleva), solo: u(NUMEROS.solo), pide: NUMEROS.pide.map(([q, N]) => [q, [u(N)]]) };
  APP.replaceChildren(nodo(`<header class="bar"><button class="ic" id="vol" aria-label="Salir">${ICO.vol}</button><div class="pas" aria-hidden="true">${'<i></i>'.repeat(PARTES)}</div><button class="ic" id="bsub" aria-pressed="${!!S.sub}" aria-label="Subtítulos">Aa</button><button class="ic" data-mus>${ICO.son}</button></header><p id="sub" aria-live="polite"></p><button id="rep" data-q="yuli" aria-label="Repetir">${im('yuli', 'k')}${im('yuli-b', 'b')}<span>Repetir</span></button>`, 'cla')); APP.firstChild.id = 'clase'; const C = $('#clase'); C.classList.toggle('subt', !!S.sub); botonMus($('[data-mus]', C));
  $('#vol').onclick = () => sal(); $('#bsub').onclick = () => { S.sub = +!S.sub; guarda(); C.classList.toggle('subt', !!S.sub); $('#bsub').setAttribute('aria-pressed', !!S.sub); }; $('#rep').onclick = () => ULT && voz(...ULT); Musica.pon('playa'); Musica.empieza();
  const P = [llenar, w => juntar(w, G.junta), w => juntar(w, G.falta, true), async w => { for (const [i, p] of G.pide.entries()) await pedido(w, p, !i); }, w => escrita(w, G.lleva), w => escrita(w, G.solo, true), cien];
  for (let i = window.DESDE || 0; i < P.length; i++) { parte(i); window.PARTE = i; await P[i](v); await sigo(v); } parte(PARTES); S.h = [...new Set([...S.h, 1])]; guarda(); listo(v);
}
async function listo(v) {
  quitaMano(); VUELO.replaceChildren(); pinta('mar'); const D = nodo(`<h1>Ya sabes<br>llevar</h1><div class="reg"><p><span>10</span>${im('mango')}<em>=</em><span class="c">1</span>${im('caja-d')}</p></div><div class="gen">${im('tortuga')}${im('buche-n')}${im('iguana')}</div><div class="bts"><button class="sig" id="otra"><span>Otra vez<b>Con otros números</b></span>${ICO.play}</button><button class="tod" id="sal">Volver a los temas</button></div>`, 'listo'); APP.replaceChildren(D); window.FIN = 1; fx('fiesta'); lluvia();
  $('#otra').onclick = () => { fx('toque'); window.FIN = 0; clase(true); }; $('#sal').onclick = () => sal(); await di('fin');
}
