/* ── LOS PASOS DE UNA CLASE. Cada función es async y termina cuando el alumno termina ── */
const JUEGO = {};
const verTicket = n => { const T = $('#tic'); T.innerHTML = n ? TICKET[n]() : ''; T.hidden = !n; if (n && !CALMA) T.firstChild.animate([{ transform: 'translateY(-120%) rotate(-14deg)' }, { transform: 'rotate(-3deg)' }], { duration: 600, easing: 'cubic-bezier(.2,1.2,.4,1)' }); };
const NOMBRE = q => q === S.x ? VAR[S.x].nom : q === 'yo' ? S.n : q[0].toUpperCase() + q.slice(1);
/* LA HISTORIA CORRE SOLA, a pantalla completa, como una película. Tocar adelanta; mantener el dedo o el botón la detiene.
   Dura lo que la voz más lo que se tarda en leer al narrador. Quien pide menos movimiento avanza a mano */
let VIN = 0, AVISOS = VISTO.has('cine') ? 0 : 2;
async function vineta(b, i = 0, n = 1) {
  if ($('#juego').hidden) return;
  const [f, q, cara, t, es, x = {}] = b, v = x.voz || q, J = $('#juego'), yo = ++VIN; if (x.m) Musica.pon(x.m); J.classList.add('peli'); verTicket(x.ticket); escenario({ f, q, cara, y: x.y || [], c: x.c || '', voz: x.voz, reloj: x.reloj, video: 1 }); tramos(i, n); globo(''); narra('');
  const P = panel(`${x.fig ? `<p class="fig"><b>${FIG[x.fig][0]}</b></p>` : ''}<p class="sub">${esc(llena(x.nar || ''))}</p><button id="pau" aria-label="Detener la historia">${ic('pausa')}</button><button class="gr" id="sig" hidden>${ic('play')} Seguir</button>`, 'franja');
  if (AVISOS && !CALMA) { AVISOS--; if (!AVISOS) guia('cine', () => null); $('#esc').insertAdjacentHTML('beforeend', `<p class="chip">${ic('mano')}Corre sola. Toca para adelantar.</p>`); }
  let alto = CALMA, fin = 0, hablo = 0, t1 = performance.now(), pas = 0; const dura = 900 + (x.nar || '').length * 52 + (t ? 500 + t.length * 60 : 0) + (x.peli ? 900 : 0), para = s => { alto = s; $('#sig').hidden = !s; $('#pau').hidden = s; if (s && $('#sig')) $('#sig').focus({ preventScroll: true }); }; if (CALMA) para(true);
  const voces = (async () => { if (x.peli) await peli(x.peli); else if (x.fx) fx(x.fx); if (fin || yo !== VIN) return; globo(t, es, v); if (v && t) await habla(v, t); if (fin || yo !== VIN) return; if (!x.nar && es) { const s = $('.sub', P); if (s) { s.textContent = llena(es); s.classList.add('tr'); } } hablo = 1; })();
  await new Promise(r => {
    let ini = 0; const E = $('#esc'), va = () => { if (fin) return; fin = 1; clearInterval(I); E.onclick = E.onpointerdown = E.onpointerup = E.onpointerleave = P.onclick = null; r(); }, avanza = () => { fx('toque'); va(); };
    const I = setInterval(() => { const a = performance.now(), d = Math.min(400, a - t1) * VEL(); t1 = a; if (!P.contains($('#sig')) || $('#juego').hidden) return va(); if (alto || document.hidden || $('dialog')) return; pas += d; tramos(i, n, Math.min(hablo ? 1 : .94, pas / dura)); if (pas >= dura && hablo) va(); }, 60);
    $('#pau').onclick = w => { w.stopPropagation(); fx('toque'); para(true); }; $('#sig').onclick = w => { w.stopPropagation(); avanza(); };
    E.onpointerdown = w => { if (!w.target.closest('#globo')) ini = performance.now(); }; E.onclick = w => { if (w.target.closest('#globo')) return para(true); if (ini && performance.now() - ini > 420) { ini = 0; return para(true); } if (pas > 250) avanza(); }; P.onclick = () => { if (!alto && pas > 250) avanza(); };
  }); calla(); narra(''); $('.chip')?.remove();
}
async function vinetas(L) { const id = VIAJE; for (const [i, b] of L.entries()) { await vineta(b, i, L.length); if (id !== VIAJE) return; } $('#juego').classList.remove('peli'); quitaPeli(); verTicket(); globo(''); }
/* deja leer una línea y sigue solo; tocar la pantalla adelanta */
const respira = t => new Promise(r => { const id = VIAJE, J = $('#juego'), T = setTimeout(() => va(), 900 + String(t).length * 50), va = () => { clearTimeout(T); J.removeEventListener('click', va); if (id === VIAJE) r(); }; setTimeout(() => J.addEventListener('click', va), 200); });
JUEGO.escena = async p => { await vinetas(p.b); };
/* ANTERIORMENTE: la tele del diner resume lo que ya pasó, con las imágenes de la historia */
JUEGO.antes = async p => {
  escenario({ f: 'barra' }); globo(''); narra(''); verTicket(); const T = $('#tic'); T.hidden = false; T.innerHTML = `<div class="tele"><div class="pantalla"></div>${im('tele')}</div>`; if (!CALMA) T.firstChild.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: 'cubic-bezier(.2,1.3,.4,1)' });
  for (let i = 0; i < p.b.length; i++) { const [g, tx] = p.b[i]; fx('estatica'); $('.pantalla', T).innerHTML = im(g) + '<i></i>'; panel(`<p class="nota">Anteriormente, en Table 9</p><p class="orden">${esc(tx)}</p>`); await respira('Anteriormente ' + tx); }
  verTicket();
};

/* ── decir en voz alta. Aquí NO se califica: son principiantes. Se escucha el modelo, se repite y se sigue.
   El micrófono es opcional y solo da ánimo. ops: [[texto, —, texto para la voz, valor]]. Devuelve cuál dijo ── */
async function decir(ops, { tx = 'Escucha y repite', q = 'yo', elige = false, boton = 'Ya lo dije', grande } = {}) {
  let sel = ops.length > 1 && elige ? -1 : 0;
  const P = panel(`<p class="orden">${tx}</p>${haz(sel < 0 ? 'Toca una respuesta para oírla.' : 'Dilo en voz alta, sin pena. No se califica.')}<div class="dices">${ops.map((o, i) => `<button class="dice" data-i="${i}"><span>${palabras(llena(o[0])).replace(/<(\/?)button/g, '<$1i').replace(/style="[^"]*"/g, '')}</span>${ic('son')}</button>`).join('')}</div><p class="oido" aria-live="polite"></p><div class="fila hablar"><button class="gr" id="ya" disabled>${boton}</button>${MODO === 'nada' ? '' : `<button class="mic" id="mic" aria-label="Decirlo al micrófono">${ic('mic')}</button>`}</div>`, 'decir');
  const O = $('.oido', P), M = $('#mic'), Y = $('#ya');
  /* karaoke: las palabras se encienden al ritmo de la voz */
  const suena = async i => { sel = i; $$('.dice', P).forEach((d, j) => d.classList.toggle('s', j === i)); Y.disabled = false; pideHaz(ops.length > 1 ? 'Dila en voz alta. Si prefieres la otra, tócala.' : 'Dilo en voz alta, sin pena. No se califica.'); const W = $$('.dice', P)[i].querySelectorAll('.pal'); W.forEach(w => w.classList.remove('on')); const sigue = () => { if (sel !== i || !P.contains(Y)) return; const k = A.duration ? A.currentTime / A.duration : 0; W.forEach((w, j) => w.classList.toggle('on', j <= k * W.length)); if (!A.paused && !A.ended) requestAnimationFrame(sigue); else W.forEach(w => w.classList.add('on')); }; const h = habla(q, ops[i][2] || ops[i][0]); setTimeout(() => requestAnimationFrame(sigue), 60); return h; };
  if (sel === 0) suena(0);
  guia('decir', () => sel < 0 ? $('.dice', P) : Y);
  return new Promise(r => {
    const fin = () => { ESC?.(); ESC = null; S.d++; $$('button', P).forEach(b => b.disabled = true); calla(); apunta({ t: ops[sel][0], v: ops[sel][2] }); if (grande) return r(sel); fx('sello'); golpe(ops[sel][0], { suave: 1 }).then(() => { actua('j'); r(sel); }); };
    $$('.dice', P).forEach(d => d.onclick = () => { if (!ESC) suena(+d.dataset.i); }); Y.onclick = fin;
    M && (M.onclick = async () => {
      if (ESC) return ESC(); if (sel < 0) { O.textContent = 'Primero toca una respuesta.'; return; } calla(); Musica.calla(); M.classList.add('on'); O.textContent = 'Dilo cuando quieras…';
      let oido = '', url = ''; try { if (MODO === 'graba') url = await graba(4000); else { const o = await escucha(t => { O.textContent = '«' + t + '»'; }); if (o.e && o.e !== 'silencio') throw 0; oido = o.t?.[0] || ''; } } catch { MODO = 'nada'; Musica.sube(); if (M.isConnected) { M.remove(); O.textContent = 'Sin micrófono también sirve: dilo en voz alta.'; } return; }
      Musica.sube(); if (!M.isConnected || !P.contains(M)) return; M.classList.remove('on');
      if (url) { O.textContent = 'Así suenas tú.'; const a = new Audio(url); a.play().catch(() => { }); return; }
      if (!oido) { O.textContent = 'No te oí, pero cuenta igual.'; return; }
      const m = parecido(oido, llena(ops[sel][0])) >= .6 || /\{[NC]\}/.test(ops[sel][0]); fx('bien'); O.className = 'oido ok'; O.textContent = m ? '¡Se entendió clarito!' : '¡Eso! Ya estás hablando.';
    });
  });
}

/* ── LAS CARTAS ── */
const carta = (id, i, us) => { const c = CARTA[id]; return `<button class="carta c-${c.c} ${us ? 'us' : ''}" data-i="${i}" style="--r:${((i * 37) % 7 - 3) * .7}deg">${c.img ? c.k === 'P' ? lug(c.img) : im(c.img) : ''}<b>${esc(llena(c.t))}</b></button>`; };
async function mesa(p, { mano, gastadas = [], cab = '' }) {
  /* p: {f,q,cara,di,meta,ok,pista}. Devuelve {f,o,t,ids} */
  escenario({ f: p.f, q: p.q, cara: p.cara, oscuro: p.oscuro, calor: p.calor }); narra(''); globo(p.di[0], p.di[1], p.q); if (p.oscuro) fx('chispa');
  const P = panel(`${cab}<p class="orden">${esc(p.meta)}</p><div class="linea" aria-label="Tu frase"></div><p class="pista" aria-live="polite"></p><div class="mano"></div><div class="fila"><button class="tx" id="ay">Pista</button><button class="gr" id="sirve" disabled>Decirla</button></div>`, 'cartas'); let sec = [], fallos = 0;
  const L = $('.linea', P), H = $('.mano', P), PI = $('.pista', P); if (p.di[0] !== '…') habla(p.q, p.di[0]);
  const pinta = () => { L.innerHTML = sec.length ? sec.map(i => { const c = CARTA[mano[i]]; return `<button class="ficha c-${c.c}" data-i="${i}">${esc(llena(c.t))}</button>`; }).join('') : `<span class="arma">${ic('mano')}Toca las cartas en orden y arma la frase</span>`; H.innerHTML = mano.map((id, i) => gastadas.includes(i) ? '' : carta(id, i, sec.includes(i))).join(''); $('#sirve').disabled = !sec.length; };
  pinta(); if (!CALMA) $$('.carta', H).forEach((c, i) => c.animate([{ transform: 'translateY(140%) rotate(20deg)' }, { transform: `rotate(var(--r))` }], { duration: 380, delay: i * 55, fill: 'backwards', easing: 'cubic-bezier(.2,1.2,.4,1)' }));
  const sol = posibles(mano.filter((_, i) => !gastadas.includes(i))).find(l => cumple(l, p.ok));
  guia('cartas', nueva => { if (!nueva) return sec.length && lee(sec.map(i => mano[i])) ? null : $('#ay'); const s = sol?.sec || [], h = sec.map(i => mano[i]); if (h.some((x, i) => x !== s[i])) return L.querySelector('.ficha:last-child'); if (h.length === s.length) return $('#sirve'); const u = mano.findIndex((x, i) => x === s[h.length] && !sec.includes(i) && !gastadas.includes(i)); return $(`.carta[data-i="${u}"]`, H); });
  $('#ay').onclick = () => { PI.textContent = p.pista; PI.className = 'pista v'; };
  return new Promise(r => {
    H.onclick = v => { const c = v.target.closest('.carta'); if (!c || c.classList.contains('us')) return; fx('carta'); sec.push(+c.dataset.i); pinta(); }; L.onclick = v => { const c = v.target.closest('.ficha'); if (!c) return; fx('quita'); sec = sec.filter(i => i !== +c.dataset.i); pinta(); };
    $('#sirve').onclick = async () => {
      const l = lee(sec.map(i => mano[i])); if (l && cumple(l, p.ok)) { calla(); return r({ ...l, ids: sec.slice(), fallos }); }
      fallos++; $('#sirve').disabled = true; if (!l) { fx('mal'); if (!CALMA) L.animate([0, -8, 8, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320 }); PI.className = 'pista v'; PI.textContent = fallos > 1 ? p.pista : 'Así no es una frase. Toca una carta de arriba para quitarla.'; $('#sirve').disabled = false; return; }
      H.style.pointerEvents = L.style.pointerEvents = 'none'; await consecuencia(l, p); if (!H.isConnected) return; H.style.pointerEvents = L.style.pointerEvents = ''; escenario({ f: p.f, q: p.q, cara: p.cara, oscuro: p.oscuro, calor: p.calor }); globo(p.di[0], p.di[1], p.q); sec = []; pinta(); PI.className = 'pista v'; PI.textContent = fallos > 1 ? p.pista : 'Se cumplió, pero no arregla el problema. Prueba con otra frase.';
    };
  });
}
/* toda frase correcta se cumple, aunque no sirva: ahí está la gracia */
async function consecuencia(l, p) {
  const q = p.q, di = async (k, t, es, o = {}) => { escenario({ f: o.f || p.f, q: k, y: o.y || [], cara: o.cara, c: o.c, oscuro: p.oscuro && l.o !== 'sun' }); globo(t, es, k); await habla(k, t); await espera(500); };
  const g = GENTE[q] || { quien: `I'm ${VAR[S.x].nom}.`, donde: `I'm from ${VAR[S.x].de}.`, quequieres: COMUN.gracias }, c = l.o && CARTA[l.o];
  escenario({ f: p.f, q, cara: 'w', oscuro: p.oscuro }); globo(''); await golpe(l.t, { falsa: ++TOMAS });
  if (l.f === 'hola') return di(q, COMUN.hola, 'Hola.');
  if (l.f === 'soy') { if (l.o === 'name') return di(q, COMUN.que, '¿Qué?'); fx('magia'); return di(q, `Hello, ${c.t}.`, `Hola, ${c.es}.`, { y: ['yo_' + l.o] }); }
  if (l.f === 'eres') { fx('magia'); escenario({ f: p.f, q: l.o === 'name' ? q : l.o, c: 'tiembla' }); globo(COMUN.que, '¿Qué?', q); await habla(q, COMUN.que); return espera(700); }
  if (l.f === 'soyde' || l.f === 'eresde') { fx('puerta'); return di(q, l.f === 'soyde' ? COMUN.que : `I'm from ${c.t}?`, l.f === 'soyde' ? '¿Qué?' : `¿Soy de ${c.es}?`, { f: 'p_' + l.o, c: l.o === 'alaska' ? 'nieve' : 'calor' }); }
  if (l.f === 'quiero') return di('earl', `No please, no ${c.t.replace(/^(an?|the) /, '')}!`, 'Sin «por favor» no hay nada.'); if (l.f === 'quieroP') { fx('ding'); return di(q, COMUN.que, '¿Qué?', { y: [l.o] }); }
  if (l.f === 'quieresq') return di(q, COMUN.gracias, 'No, gracias.', { y: [l.o] }); if (l.f === 'tuquieres') return di(q, COMUN.que, '¿Qué?', { y: [l.o] });
  if (l.f === 'eresq' || l.f === 'eresdeq') { const si = q === 'walt' && l.o === 'texas'; return di(q, si ? COMUN.si : COMUN.no, si ? 'Sí.' : 'No.'); }
  const k = l.f === 'nombre' ? 'quien' : l.f; return di(q, g[k] || COMUN.que, '');
}
async function dicho(l) { globo(''); await decir([[l.t, '', l.t]], { tx: 'Esta es tu frase', boton: 'Que se cumpla', grande: 1 }); await golpe(l.t); }
const bien = (p, l) => vinetas(typeof p.bien === 'function' ? p.bien(l) : p.bien || []);
JUEGO.cartas = async p => { const l = await mesa(p, { mano: mezcla(p.mano) }); fx('sello'); if (l.o === 'name') l.t = l.t.replace(S.n, '{N}'); await dicho(l); const v = (typeof p.bien === 'function' ? p.bien(l) : p.bien)?.[0], o = ROLLO.at(-1); if (v && o) Object.assign(o, { f: v[0], q: v[1], y: v[5]?.y, peli: v[5]?.peli }); await bien(p, l); };
/* una sola mano para varios retos: lo que gastas no vuelve */
JUEGO.mano = async p => {
  for (;;) {
    const mano = mezcla(p.mano); let g = [], roto = false;
    for (let i = 0; i < p.retos.length; i++) {
      const R = p.retos[i], cab = `<div class="cuentas">${p.retos.map((_, j) => `<i class="${j < i ? 'h' : j === i ? 'a' : ''}">${j + 1}</i>`).join('')}<span>Problema ${i + 1} de 3. Las cartas usadas no vuelven</span></div>`;
      if (!resoluble(mano.filter((_, j) => !g.includes(j)), p.retos.slice(i).map(r => r.ok))) { roto = true; fx('mal'); escenario({ f: R.f, q: R.q, cara: 'w', oscuro: R.oscuro }); globo(R.di[0], R.di[1], R.q); panel(`<p class="orden">Te quedaste sin las cartas que hacían falta.</p><p class="nota">Funcionó, pero gastaste de más antes. ¿Había otra forma de resolver los primeros problemas?</p><button class="gr" id="ot">Repartir otra vez</button>`); await clic('#ot'); break; }
      if (i === 0 && !g.length) { panel(`<p class="orden">${p.tx}</p><button class="gr" id="va">Repartir</button>`); escenario({ f: R.f, q: R.q, cara: 'w' }); globo('', ''); await clic('#va'); }
      const l = await mesa(R, { mano, gastadas: g, cab }); g = [...g, ...l.ids]; fx('sello'); await dicho(l); fx('magia'); const oo = ROLLO.at(-1); if (CARTA[l.o].k === 'P') oo.f = 'p_' + l.o; else oo.y = [l.f === 'soy' ? 'yo_' + l.o : l.o]; escenario(CARTA[l.o].k === 'P' ? { f: 'p_' + l.o, q: R.q } : { f: R.f, q: R.q, y: [l.f === 'soy' ? 'yo_' + l.o : l.o] }); globo('Thank you!', '¡Gracias!', R.q); await habla(R.q, 'Thank you!'); await espera(300);
    }
    if (!roto) return;
  }
};

/* ── LOS COLADOS: averiguar de dónde es cada uno y mandarlo a su puerta. Una sola pregunta por pantalla ── */
const MAL = { q: ['cactus', 'pigeon', 'breakfast'], l: ['texas', 'alaska', 'newyork'], n: { cactus: 'el cactus', pigeon: 'la paloma', breakfast: 'el desayuno' } };
const nomL = l => CARTA[l].t, puertaDe = (l, cl, tx, dis) => `<button class="pta ${cl}" data-l="${l}" ${dis ? 'disabled' : ''}>${lug('p_' + l)}<b>${nomL(l)}</b><span>${tx}</span></button>`;
const despide = async (q, l, frase) => { fx('puerta'); escenario({ f: 'p_' + l, q, y: ['suitcase'], c: l === 'alaska' ? 'nieve' : '' }); globo(frase, `Soy de ${CARTA[l].es}.`, q); panel('', 'fino'); await habla(q, frase); globo('Goodbye!', '¡Adiós!', q); await habla(q, 'Goodbye!'); await espera(400); };
JUEGO.maletas = async p => {
  /* 1) preguntando */
  const casa = Object.fromEntries(mezcla(MAL.l).map((l, i) => [MAL.q[i], l])), se = {}, cola = mezcla(MAL.q); globo(''); verTicket(); escenario({ f: 'puerta', q: cola[0] });
  panel(`<p class="orden">${p.tx}</p><div class="trio">${cola.map(q => im(q)).join('')}</div><button class="gr" id="va">Empezar</button>`); await clic('#va');
  for (const [i, q] of cola.entries()) {
    escenario({ f: 'puerta', q, y: ['suitcase'] }); globo(''); const quien = Object.fromEntries(Object.entries(se).map(([a, l]) => [l, a])), no = new Set();
    panel(`<p class="orden">${i + 1} de 3. ¿De dónde es ${MAL.n[q]}?</p>${haz(i < 2 ? 'Toca un lugar para preguntárselo.' : 'Solo queda un lugar. Tócalo y dile adiós.')}<div class="ptas"></div>`, 'maletas');
    const pinta = () => { $('.ptas').innerHTML = MAL.l.map(l => quien[l] ? puertaDe(l, 'ida', `Ya se fue ${MAL.n[quien[l]]}`, 1) : no.has(l) ? puertaDe(l, 'no', 'No es de aquí', 1) : puertaDe(l, '', i < 2 ? `Are you from ${nomL(l)}?` : `You're from ${nomL(l)}.`)).join(''); }; pinta(); guia('puertas', () => $('.pta:not(:disabled)'));
    for (;;) {
      const l = await new Promise(r => { $('.ptas').onclick = v => { const b = v.target.closest('[data-l]'); if (b && !b.disabled) r(b.dataset.l); }; }); $('.ptas').onclick = null; $$('.pta').forEach(b => { b.disabled = true; }); fx('toque'); const t = i < 2 ? `Are you from ${nomL(l)}?` : `You're from ${nomL(l)}.`; globo(t, '', 'yo'); await habla('yo', t);
      if (casa[q] === l) { se[q] = l; await despide(q, l, i < 2 ? COMUN.si : `I'm from ${nomL(l)}.`); break; }
      globo(COMUN.no, 'No.', q); await habla(q, COMUN.no); no.add(l); pinta(); pideHaz(`No es de ${CARTA[l].es}. Pregúntale por otro lugar.`);
    }
  }
  /* 2) deduciendo: cada uno da un dato y hay que decidir quién cruza cada puerta */
  const [A, B, C] = mezcla(MAL.q), [a, b, c] = mezcla(MAL.l), vive = { [A]: a, [B]: b, [C]: c }, dato = { [A]: [`I'm from ${nomL(a)}.`, `Soy de ${CARTA[a].es}.`], [B]: [`I'm not from ${nomL(c)}.`, `No soy de ${CARTA[c].es}.`], [C]: [`I'm not from ${nomL(b)}.`, `No soy de ${CARTA[b].es}.`] }, orden = mezcla(MAL.q), fuera = new Set();
  fx('puerta'); escenario({ f: 'puerta', q: orden[0], y: ['suitcase'] }); globo(''); panel(`<p class="orden">Volvieron a entrar. Les gustó.</p><p class="nota">Ahora no puedes preguntar: cada uno te da un solo dato. Cada quien vive en un lugar distinto.</p><button class="gr" id="va">Oír los datos</button>`); await clic('#va');
  for (const [i, l] of mezcla(MAL.l).entries()) {
    const quedan = orden.filter(q => !fuera.has(q)); if (i) { fx('puerta'); }
    escenario({ f: i ? 'p_' + l : 'puerta', q: '' }); globo(''); panel(`<p class="orden">La puerta se abre a <b>${nomL(l)}</b>. ¿Quién vive ahí?</p>${haz(i ? 'Toca a quien vive ahí.' : 'Escucha los tres datos.')}<div class="quienes">${orden.map(q => `<button data-q="${q}" ${fuera.has(q) ? 'disabled class="ida"' : i ? '' : 'disabled'}>${im(q)}<q>${dato[q][0]}</q><small hidden>${dato[q][1]}</small></button>`).join('')}</div><button class="tx" id="otra">Oír los datos otra vez</button>`, 'maletas');
    const oye = async () => { for (const q of quedan) { if (!$('.quienes')) return; const e = $(`.quienes [data-q="${q}"]`); e.classList.add('s'); await habla(q, dato[q][0]); e?.classList.remove('s'); } };
    if (!i) { await oye(); fx('puerta'); escenario({ f: 'p_' + l, q: '' }); $$('.quienes button').forEach(e => { e.disabled = false; }); pideHaz('Toca a quien vive ahí.'); } $('#otra').onclick = oye; guia('quienes', nueva => nueva ? null : $('#otra'));
    for (;;) {
      const q = await new Promise(r => { $('.quienes').onclick = v => { const e = v.target.closest('[data-q]'); if (e && !e.disabled) r(e.dataset.q); }; }); calla(); if (vive[q] === l) { fuera.add(q); fx('bien'); await despide(q, l, COMUN.si); break; }
      fx('mal'); const e = $(`.quienes [data-q="${q}"]`); $('small', e).hidden = false; e.classList.add('mal'); setTimeout(() => e.classList.remove('mal'), 500);
      pideHaz(q === A ? `Dijo que es de ${CARTA[a].es}. Aquí vive otro.` : `En ${CARTA[a].es} vive ${MAL.n[A]}, y ${MAL.n[q]} dijo que no es de ${CARTA[q === B ? c : b].es}. ¿Qué lugar le queda?`); habla(q, dato[q][0]);
    }
  }
};
/* ── LA BANDEJA: cuatro platos y tres clientes. Se atiende uno a la vez y la línea de la mano dice a quién ── */
const REP = { q: ['june', 'walt', 'cactus'], n: ['coffee', 'pancakes', 'water', 'icecream'], es: { june: 'June', walt: 'Walt', cactus: 'el cactus' } };
const dosDe = (a, b) => [a, b].sort((x, y) => REP.n.indexOf(x) - REP.n.indexOf(y));
JUEGO.reparto = async p => {
  const [a, b, c] = mezcla(REP.n), M = n => CARTA[n].t[0].toUpperCase() + CARTA[n].t.slice(1), pide = { june: [a], walt: dosDe(a, b), cactus: dosDe(b, c) }, frase = q => pide[q].length < 2 ? `I want ${CARTA[pide[q][0]].t}.` : `${M(pide[q][0])} or ${CARTA[pide[q][1]].t}.`, frEs = q => pide[q].length < 2 ? `Quiero ${CARTA[pide[q][0]].es}.` : `${CARTA[pide[q][0]].es} o ${CARTA[pide[q][1]].es}.`, orden = mezcla(REP.q), oido = new Set(); let da = {}, sel = orden[0];
  verTicket(); escenario({ f: 'mesa', q: orden[0] }); globo(''); panel(`<p class="orden">${p.tx}</p><div class="trio">${orden.map(q => im(q)).join('')}</div><button class="gr" id="va">Atender al primero</button>`); await clic('#va');
  panel(`<p class="orden">Dale a cada uno algo que haya pedido.</p>${haz('')}<div class="tres">${orden.map(q => `<button class="cli" data-q="${q}">${im(q)}<span class="hueco"></span><q></q></button>`).join('')}</div><div class="bandeja">${mezcla(REP.n).map(n => `<button data-n="${n}">${im(n)}<b>${CARTA[n].t}</b></button>`).join('')}</div><button class="gr" id="ofr" disabled>Servir</button>`, 'reparto');
  const pinta = () => { $$('.cli').forEach(e => { const q = e.dataset.q; e.classList.toggle('s', q === sel); $('.hueco', e).innerHTML = da[q] ? im(da[q]) : ''; $('q', e).textContent = oido.has(q) ? frase(q) : '?'; }); $$('.bandeja button').forEach(e => e.classList.toggle('us', Object.values(da).includes(e.dataset.n))); $('#ofr').disabled = Object.keys(da).length < 3; };
  const NM = q => REP.es[q][0].toUpperCase() + REP.es[q].slice(1), toca = q => `${NM(q)} dice: <b>${frase(q)}</b> Toca en la bandeja lo que le das.`;
  const oye = q => { sel = q; oido.add(q); pinta(); pideHaz(toca(q)); escenario({ f: 'mesa', q }); globo(frase(q), frEs(q), q); return habla(q, frase(q)); };
  $('.tres').onclick = v => { const e = v.target.closest('.cli'); if (e) { fx('toque'); oye(e.dataset.q); } };
  $('.bandeja').onclick = v => { const e = v.target.closest('[data-n]'); if (!e || !sel) return; fx('carta'); const n = e.dataset.n; for (const k in da) if (da[k] === n) delete da[k]; da[sel] = n; const f = orden.find(q => !da[q]); if (f) oye(f); else { sel = null; pinta(); pideHaz('Ya tienen todos. Toca «Servir». Para cambiar algo, toca a un cliente.'); } };
  guia('bandeja', nueva => !sel ? $('#ofr') : nueva ? $(`.bandeja [data-n="${pide[sel].find(n => !Object.values(da).includes(n)) || pide[sel][0]}"]`) : null); oye(orden[0]);
  for (;;) {
    await clic('#ofr'); const mal = orden.find(q => !pide[q].includes(da[q])); if (!mal) break; const t = `Do you want ${CARTA[da[mal]].t}?`; escenario({ f: 'mesa', q: mal, y: [da[mal]] }); globo(t, '', 'yo'); await habla('yo', t); globo(COMUN.gracias, 'No, gracias.', mal); fx('mal'); await habla(mal, COMUN.gracias);
    delete da[mal]; sel = mal; pinta(); const otro = orden.find(q => q !== mal && pide[mal].includes(da[q])); pideHaz(`${NM(mal)} no pidió eso. Dice: <b>${frase(mal)}</b>${otro ? ` Lo tiene ${REP.es[otro]}: ¿puede tomar otra cosa?` : ' Toca otro plato.'}`);
  }
  fx('bien'); for (const q of orden) { const t = `Do you want ${CARTA[da[q]].t}?`; escenario({ f: 'mesa', q, y: [da[q]] }); globo(''); await decir([[t, '', t]], { tx: `Ofréceselo a ${REP.es[q]}` }); globo('Yes, please.', 'Sí, por favor.', q); await habla(q, 'Yes, please.'); await espera(250); }
};

/* ── LO INESPERADO ── */
let ULT = [];
const combo = o => `<span class="combo ${o[2] || ''}">${im(o[0])}${o[1] ? im(o[1], 'p') : ''}</span>`;
JUEGO.random = async p => {
  const L = RAROS[p.de].map((r, i) => [r, p.de + '-' + i]).filter(x => !ULT.includes(x[1])), [r, id] = azar(L.length ? L : RAROS[p.de].map(r => [r, ''])); ULT = [...ULT, id].slice(-12); const [q, t, es, ops] = r, k = azar(['suena', 'cruza', 'alreves', 'rueda']);
  verTicket(); narra(''); $('#globo').hidden = true; const E = document.createElement('div'); E.className = 'raro ' + k; E.innerHTML = `<div class="ry"></div><div class="rq">${k === 'cruza' || k === 'rueda' ? im(k === 'rueda' ? 'pancakes' : 'pigeon', 'pasa') : ''}<div class="quien">${im(q === 'phone' ? 'phone' : q)}</div><p class="rt">${q === 'phone' ? 'Suena el teléfono' : azar(['Interrupción', 'Nadie esperaba esto', 'Son las 3:07 y pasan cosas', 'Perdón, ¿qué?'])}</p><button class="gr" id="at">${q === 'phone' ? 'Contestar' : '¿Qué dice?'}</button></div>`; $('#app').append(E);
  fx(q === 'phone' ? 'timbre' : k === 'rueda' ? 'retumba' : 'grito'); await new Promise(z => { $('#at', E).onclick = () => { fx('toque'); z(); }; });
  const mz = mezcla(ops.map((o, i) => [o, i])); $('.rq', E).innerHTML = `<p class="rt">¿Cuál de los tres oíste?</p><p class="haz">${ic('mano')}<span>Escucha la frase y toca su dibujo.</span></p><div class="fila"><button class="tx2" id="ro">${ic('son')} Otra vez</button><button class="tx2" id="rl">${ic('lento')} Lento</button><button class="tx2" id="rv">Ver la frase</button></div><p class="fr" hidden>${esc(t)}</p><div class="tresop">${mz.map(([o, i]) => `<button data-i="${i}">${combo(o)}</button>`).join('')}</div><p class="oido" aria-live="polite"></p>`;
  habla(q, t); $('#ro', E).onclick = () => habla(q, t); $('#rl', E).onclick = () => habla(q, t, true); $('#rv', E).onclick = () => { $('.fr', E).hidden = false; };
  await new Promise(z => { $$('.tresop button', E).forEach(b => b.onclick = async () => { if (b.dataset.i !== '0') { fx('mal'); b.classList.add('no'); b.disabled = true; $('.fr', E).hidden = false; habla(q, t, true); return; } $$('.tresop button', E).forEach(x => x.disabled = true); b.classList.add('si'); calla(); fx('bien'); $('.fr', E).hidden = false; $('.oido', E).textContent = es; const s = document.createElement('button'); s.className = 'gr'; s.textContent = 'Volver a la historia'; s.onclick = () => { fx('toque'); z(); }; $('.rq', E).append(s); s.focus({ preventScroll: true }); }); }); calla(); E.remove();
};

/* ── CHARLA: hablar de verdad ── */
JUEGO.charla = async p => {
  escenario({ f: p.f, q: p.q }); globo(''); narra(''); verTicket(); panel(`<p class="orden">${p.tx}</p>`, 'fino'); actua('j'); await respira(p.tx);
  for (let i = 0; i < p.turnos.length; i++) {
    const t = p.turnos[i], q = t.q || p.q; escenario({ f: q === 'earl' ? 'barra' : p.f, q }); globo(t.t, t.es, q); panel(`<p class="orden suave">${NOMBRE(q)} ${t.oye ? 'escucha a Dot' : 'te habla'}…</p>`, 'fino'); await habla(q, t.t);
    if (t.oye) { const [k, a, b] = t.oye; await espera(300); escenario({ f: p.f, q: k, cara: 'w' }); globo(a, b, k); await habla(k, a); await espera(900); continue; }
    const j = await decir(t.r, { tx: t.tuyo || (t.r.length > 1 ? 'Elige tu respuesta y dila' : 'Contesta'), elige: 1 }); if (t.guarda) { S[t.guarda] = t.r[j][3]; guarda(); }
    if (t.ve) { escenario({ f: t.ve, q }); fx('puerta'); }
    if (t.luego) { globo(t.luego[0], t.luego[1], q); panel('', 'fino'); await habla(q, t.luego[0]); if (t.nar) { panel(`<p class="sub">${esc(t.nar)}</p>`, 'franja'); await respira(t.nar); } else await espera(500); }
  }
};

/* ── KÉTCHUP ── */
JUEGO.rasca = async p => {
  $('#globo').hidden = true; escenario({ f: 'mesa' }); narra(''); panel(`<p class="orden">${p.tx}</p><button class="tx" id="todo">Limpiar todo de una vez</button>`); const T = $('#tic'); T.hidden = false; T.innerHTML = `<div class="rasca">${cuenta({ hora: '3:06 AM', l: [`NAME <q class="gq">${esc(S.n)}</q>`, `<q>${VAR[S.x].pide}</q>`, '&nbsp;'], sello: 'OPEN' })}<canvas aria-label="Mancha de kétchup"></canvas></div>`;
  const c = $('canvas', T), w = c.width = c.offsetWidth, h = c.height = c.offsetHeight, g = c.getContext('2d', { willReadFrequently: true }); g.fillStyle = '#B5281C'; for (let i = 0; i < 42; i++) { g.beginPath(); g.ellipse(w * (.08 + ((i * 37) % 84) / 100), h * (.34 + ((i * 53) % 20) / 100), 22 + (i * 7) % 16, 14 + (i * 5) % 10, i, 0, 7); g.fill(); } g.fillStyle = 'rgba(255,255,255,.28)'; for (let i = 0; i < 9; i++) { g.beginPath(); g.ellipse(w * (.12 + i * .095), h * (.38 + (i % 3) * .06), 9, 3, -.4, 0, 7); g.fill(); }
  const cuentaR = () => { const d = g.getImageData(0, 0, w, h).data; let n = 0; for (let i = 3; i < d.length; i += 40) if (d[i] > 60) n++; return n; }, N0 = cuentaR(); g.globalCompositeOperation = 'destination-out'; g.lineWidth = 40; g.lineCap = 'round'; let ant = null, tk = 0;
  await new Promise(r => { const fin = () => { c.style.transition = 'opacity .5s'; c.style.opacity = 0; c.onpointermove = null; fx('uh'); setTimeout(r, 700); }; $('#todo').onclick = fin; c.onpointerdown = v => { ant = null; c.setPointerCapture(v.pointerId); }; c.onpointermove = v => { if (!v.buttons && v.pointerType === 'mouse') return; const b = c.getBoundingClientRect(), x = (v.clientX - b.left) * w / b.width, y = (v.clientY - b.top) * h / b.height; g.beginPath(); g.moveTo(...(ant || [x, y])); g.lineTo(x + .1, y); g.stroke(); ant = [x, y]; if (++tk % 8 === 0) { ruido(.05, 1800, 0, .08); if (cuentaR() < N0 * .3) fin(); } }; });
  panel(`<p class="orden">${esc(S.n)}.</p><p class="nota">Una persona nueva. Que no sabía inglés. Que no dijo «please».<br>Eres tú. Siempre fuiste tú.</p><button class="gr" id="sg">Pero ¿cuándo pedí ${VAR[S.x].es}?</button>`); await clic('#sg'); verTicket();
};
/* ── LA REVELACIÓN: la pantalla de registro era el pedido ── */
const FORMULA = [['What', 'plate', 'Un plato vacío: falta una cosa.'], ['do', 'portero', 'El portero: abre la pregunta.'], ['you', 'yo', 'Tú.'], ['want?', 'claw', 'La garra: agarrar lo que quieres.']];
JUEGO.revela = async () => {
  const E = document.createElement('div'); E.className = 'recuerdo'; E.innerHTML = pedidoHTML(S.x); $('#app').append(E); $('.reloj', E).textContent = '3:06'; await espera(900); habla('dot', 'What do you want?'); await espera(1300); $(`[data-x="${S.x}"]`, E).classList.add('s'); fx('sello'); await espera(600); $('.reloj', E).textContent = '3:07'; fx('chispa'); await espera(500);
  const D = document.createElement('div'); D.className = 'dev'; D.innerHTML = '<p>No te estabas registrando en una aplicación.<br><b>Estabas pidiendo.</b></p><p class="nota">Dot te preguntó qué querías. No la entendiste y tocaste cualquier cosa. Y aquí, lo que dices se cumple.</p><button class="gr" id="en">Ahora sí la entiendo</button>'; E.append(D); await clic('#en', E); E.remove();
  escenario({ f: 'mesa', q: 'dot' }); globo('What do you want?', '', 'dot'); await formula();
};
async function formula() {
  const P = panel(`<p class="orden">La misma pregunta, pieza por pieza.</p>${haz('Toca las cuatro para recordar qué hace cada una.')}<div class="formula">${FORMULA.map((f, i) => `<button data-i="${i}">${im(f[1])}<b>${f[0]}</b></button>`).join('')}</div><p class="pista v" aria-live="polite">&nbsp;</p><button class="gr" id="sg" disabled>Ya puedo contestar</button>`), V = new Set();
  guia('formula', () => $('.formula button:not(.s)') || $('#sg')); $('.formula').onclick = v => { const b = v.target.closest('[data-i]'); if (!b) return; const i = +b.dataset.i; fx(['toque', 'ding', 'magia', 'garra'][i]); b.classList.add('s'); $('.pista', P).textContent = FORMULA[i][2]; V.add(i); if (V.size === 4) { $('#sg').disabled = false; habla('dot', 'What do you want?'); } }; await clic('#sg');
}
