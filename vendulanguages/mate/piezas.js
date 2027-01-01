/* ── LAS PIEZAS ── lo que usan todas las clases: la pantalla, Buche, el tablero, quien compra, elegir, repartir y el orden de la clase.
   Siempre igual: caja = diez (amarillo), suelto = uno (blanco), lancha = cien (celeste). Un error no se castiga: se ve qué pasó. */
const FONDO = { mar: ['#1CC8AE', '#17151F'], azul: ['#2F5BFF', '#fff'], lila: ['#8A4DFF', '#fff'], rosa: ['#FF6FAE', '#17151F'], verde: ['#0E9F6E', '#fff'], rojo: ['#F0452B', '#fff'], noche: ['#2C2A86', '#fff'], uva: ['#5B1E8C', '#fff'], sol: ['#FF8A1F', '#17151F'], cielo: ['#8FD8FF', '#17151F'] };
const pinta = k => { const [a, b] = FONDO[k]; APP.style.setProperty('--pc', a); APP.style.setProperty('--pf', b); $('meta[name=theme-color]').content = a; };
const ICO = { vol: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>', son: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.6L13 5v14l-5.4-4.5H4z" fill="currentColor"/><path class="on" d="M16 9a4.5 4.5 0 0 1 0 6M18.6 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path class="of" d="M16.5 9.5l5 5m0-5l-5 5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>', play: '<svg class="ply" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="17" fill="#17151F"/><path d="M13.5 10.5v13l11-6.5z" fill="#fff"/></svg>' };
let E, G, CL = null;                                                           // E: el escenario · G: números de esta vuelta · CL: la clase abierta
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
function alPico(v, { base = 0, num, hasta = 10 } = {}) {
  return new Promise(ok => {
    const M = $$('.mesa .mg', E); let n = dentro(), fin = 0;
    M.forEach(m => arrastra(m, { metas: () => [$('.bu', E)], puede: () => !fin && n < hasta && v === VIDA, suelta: async (_m, d) => {
      const h = libre(); if (!h) return; n++; const yo = n; m.onpointerdown = null; m.classList.remove('asa'); h.append(m); if (num) { num.textContent = base + n; salta(num, 1.08); } sube(n); const c = cuenta(base + n); salta(bu(), 1.03);
      await Promise.all([vuela(m, d, 260, 20), yo === hasta || !$('.mesa .mg', E) ? c : 0]); if (fin || v !== VIDA) return; if (yo === hasta || !$('.mesa .mg', E)) { fin = 1; quitaMano(); ok(n); } else ayuda(() => $('.mesa .mg', E), bu);
    } })); ayuda(() => $('.mesa .mg', E), bu, 1500); window.RESP = () => $('.mesa .mg.asa', E);
  }).then(async x => { window.RESP = null; await sigo(v); return x; });
}
/* ── el tablero ── a la izquierda las cajas, a la derecha los sueltos; cada lado con su cifra */
const TABLA = (c = '', s = '') => `<div class="tabla"><div class="lad c"><b>${c}</b><div class="obs"></div></div><div class="lad s"><b>${s}</b><div class="obs"></div></div></div>`;
const lado = k => $(`.lad.${k} .obs`, E), cifra = (k, n) => { const b = $(`.lad.${k} b`, E); b.textContent = n; salta(b, 1.25); };
/* elegir entre tres: números, o dibujos escritos como [valor, html] */
function elige(v, L, bien, mal, zona = '.mesa', cl = '') {
  return new Promise(ok => {
    const V = L.map(x => Array.isArray(x) ? x : [x, x]), Z = $(zona, E), O = nodo(V.map(([, h], i) => `<button data-i="${i}">${h}</button>`).join(''), 'opc ' + cl); O.style.setProperty('--k', V.length); Z.replaceChildren(O);
    const B = $$('button', O), si = B[V.findIndex(([x]) => x === bien)], no = B[V.findIndex(([x]) => x !== bien)]; let oc = 0;
    mueve(O, [{ transform: 'translateY(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,1.2,.4,1)' });
    const pista = () => ayuda(() => si, null, 12000); pista(); window.RESP = window.FALLA && mal ? no : si;
    B.forEach((b, i) => b.onclick = async () => {
      if (oc || v !== VIDA) return; oc = 1; quitaMano(); window.RESP = null;
      if (b === si) { b.classList.add('si'); fx('bien'); await salta(b, 1.1); return ok(V[i][0]); }
      fx('casi'); b.classList.add('no'); await mal?.(V[i][0], b); await sigo(v); b.disabled = true; oc = 0; pista(); window.RESP = si;
    });
  }).then(async x => { await sigo(v); return x; });
}
const mezcla = L => L.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
/* contar otra vez, señalando: la caja vale diez y los sueltos siguen */
async function recuenta(v) { await di('cuenta'); await sigo(v); let n = 0; for (const c of $$('.lad.c .cj', E)) { n += 10; salta(c, 1.2); await cuenta(n); await sigo(v); } for (const m of $$('.lad.s .mg', E)) { n++; salta(m, 1.35); await cuenta(n); await sigo(v); } }
const reparte = (de, a, v) => Promise.all($$(de, E).map((m, i) => espera(i * 90).then(() => v === VIDA && lleva(m, a, 380, 40))));

/* papelitos que suben (nada que caiga) */
const lluvia = () => { const C = nodo('', 'conf'); APP.append(C); for (let i = 0; i < 46; i++) { const p = document.createElement('i'); p.style.cssText = `left:${Math.random() * 100}%;background:${azar(['#FFCE1F', '#fff', '#FF6FAE', '#1CC8AE', '#F0452B'])};width:${10 + Math.random() * 14}px`; C.append(p); mueve(p, [{ transform: 'translateY(0) rotate(0)', opacity: 1 }, { transform: `translateY(-${70 + Math.random() * 50}vh) rotate(${Math.random() * 500 - 250}deg)`, opacity: 0 }], { duration: 2200 + Math.random() * 1600, delay: Math.random() * 500, easing: 'ease-out', fill: 'both' }); } setTimeout(() => C.remove(), 4800 / RAP); };

/* ── piezas para las otras clases ── */
const OP = (a, s, b) => `<div class="sum"><span>${a}</span><em>${s}</em><span>${b}</span></div>`, FR = (a, b) => `<span class="fr"><b>${a}</b><i></i><b>${b}</b></span>`;
const igual = async (h, n = null) => { const s = $('.sum', E); $('.res', s)?.previousElementSibling.remove(); $('.res', s)?.remove(); s.insertAdjacentHTML('beforeend', `<em>=</em><span class="res">${h}</span>`); fx('bien'); salta($('.res', s), 1.3); if (n !== null) await cuenta(n); };
/* pantalla de tres franjas: la cuenta arriba, lo que pasa en medio y lo que se toca abajo */
const lib = (modo, color, cab, cen, pie = '') => { escena('lib ' + modo, color, `<div class="cab">${cab}</div><div class="cen">${cen}</div><div class="pie">${pie}</div>`); $('#clase').dataset.m = 'lib'; return E; };
const GENTE = (q, mas = '') => `<div class="gte" data-q="${q}">${q === 'buche' ? im('buche-n', 'k') + im('buche', 'b') : im(q, 'k') + im(q + '-b', 'b')}${mas}</div>`, brinca = e => mueve(e, [{ transform: 'none' }, { transform: 'translateY(-9%)' }, { transform: 'none' }], { duration: 420 });
/* tres opciones distintas, con la buena dentro */
const otros = (n, ...L) => mezcla([...new Set([n, ...L.filter(x => x !== n && x >= 0), n + 1, n + 2])].slice(0, 3));
/* arrastrar sin cosa: avisa por dónde va el dedo */
function tira(e, { va, fin = () => { }, puede = () => true }) {
  e.classList.add('asa'); e.onpointerdown = w => {
    if (!puede()) return; w.preventDefault(); quitaMano(); ac(); fx('agarra'); let m = 0;
    const a = q => { if (q.pointerId !== w.pointerId) return; m = Math.max(m, Math.hypot(q.clientX - w.clientX, q.clientY - w.clientY)); if (m > 8) va(q.clientX, q.clientY); };
    const z = q => { if (q.pointerId !== w.pointerId) return; removeEventListener('pointermove', a); removeEventListener('pointerup', z); removeEventListener('pointercancel', z); fin(m < 9, q.clientX, q.clientY); };
    addEventListener('pointermove', a); addEventListener('pointerup', z); addEventListener('pointercancel', z);
  };
}
/* un punto dentro de una cosa (0 a 1), para la mano y para las pruebas */
const punto = (e, x, y) => { const r = caja_(e); return { px: r.x + r.w * x, py: r.y + r.h * y }; };
/* algo vuela hasta alguien y desaparece en su boca */
async function come(g, d, cosa = 'mango') {
  const c = nodo(im(cosa), 'vu'), r = caja_(g); c.style.cssText = `left:${d.x}px;top:${d.y}px;width:${d.w}px;height:${d.h}px`; VUELO.append(c);
  await mueve(c, [{ transform: 'none' }, { transform: `translate(${r.x + r.w / 2 - d.x - d.w / 2}px,${r.y + r.h * .5 - d.y - d.h / 2}px) scale(.45)`, opacity: .9 }], { duration: 300, easing: 'ease-in' }); c.remove(); mueve(g, [{ scale: 1 }, { scale: 1.05 }, { scale: 1 }], { duration: 240 });
}
const BOTON = (t, c = '') => `<button class="dar ${c}"><span>${t}</span>${ICO.play}</button>`;
/* espera a un botón. «vale» dice si se puede seguir; si no, se ve qué pasó y se sigue intentando */
const pulsa = (v, b, vale) => new Promise(ok => { let oc = 0; b.onclick = async () => { if (oc || b.disabled || v !== VIDA) return; oc = 1; quitaMano(); fx('toque'); const s = vale ? await vale() : true; await sigo(v); oc = 0; if (s) { b.onclick = null; ok(); } }; }).then(() => sigo(v));

/* ── el orden de una clase ── cada archivo de clases/ se apunta con clase_('id', {…}) */
const CLASES = {}, clase_ = (id, c) => { CLASES[id] = { id, ...c }; };
async function clase(id, otra) {
  const v = ++VIDA, C = CL = CLASES[id]; calla(); quitaMano(); VUELO.replaceChildren(); window.RESP = null; window.FIN = 0; E = null; ULT = null; const u = L => otra ? azar(L) : L[0]; G = C.sortea ? C.sortea(u, C.numeros) : Object.fromEntries(Object.entries(C.numeros || {}).map(([k, L]) => [k, u(L)])); const N = C.partes.length;
  APP.replaceChildren(nodo(`<header class="bar"><button class="ic" id="vol" aria-label="Salir">${ICO.vol}</button><div class="pas" aria-hidden="true">${'<i></i>'.repeat(N)}</div><button class="ic" id="bsub" aria-pressed="${!!S.sub}" aria-label="Subtítulos">Aa</button><button class="ic" data-mus>${ICO.son}</button></header><p id="sub" aria-live="polite"></p><button id="rep" data-q="yuli" aria-label="Repetir">${im('yuli', 'k')}${im('yuli-b', 'b')}<span>Repetir</span></button>`, 'cla')); APP.firstChild.id = 'clase'; const D = $('#clase'); D.classList.toggle('subt', !!S.sub); botonMus($('[data-mus]', D));
  $('#vol').onclick = () => sal(); $('#bsub').onclick = () => { S.sub = +!S.sub; guarda(); D.classList.toggle('subt', !!S.sub); $('#bsub').setAttribute('aria-pressed', !!S.sub); }; $('#rep').onclick = () => ULT && voz(...ULT); Musica.pon(C.musica || 'playa'); Musica.empieza(); (C.dib || []).forEach(n => { new Image().src = ruta_(n); });
  for (let i = window.DESDE || 0; i < N; i++) { parte(i); window.PARTE = i; await C.partes[i](v); await sigo(v); }
  parte(N); S.h = [...new Set([...S.h, id])]; guarda(); listo(v, C);
}
function listo(v, C) {
  quitaMano(); VUELO.replaceChildren(); pinta(C.fin.color || 'mar'); const i = ORDEN.indexOf(C.id), s = [...ORDEN.slice(i + 1), ...ORDEN].find(x => !S.h.includes(x)), D = nodo(`<h1>${C.fin.h}</h1><div class="reg"><div>${C.fin.r}</div></div><div class="gen">${C.fin.g.map(q => im(q)).join('')}</div><div class="bts">${s ? `<button class="sig" id="sigue"><span>Sigue<b>${CLASES[s].nombre}</b></span>${ICO.play}</button>` : ''}<div class="dos_"><button class="tod" id="otra">${C.fin.otra || 'Otra vez, con otros números'}</button><button class="tod" id="sal">Ver todas</button></div></div>`, 'listo'); APP.replaceChildren(D); window.FIN = 1; fx('fiesta'); lluvia();
  $('#otra').onclick = () => { fx('toque'); clase(C.id, true); }; $('#sal').onclick = () => sal(); if (s) $('#sigue').onclick = () => { fx('toque'); clase(s); }; di(C.fin.k);
}
