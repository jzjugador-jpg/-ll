/* ── LOS PASOS DE UNA CLASE. Cada función es async y termina cuando el alumno termina ── */
const JUEGO = {};
const verTicket = n => { const T = $('#tic'); T.innerHTML = n ? TICKET[n]() : ''; T.hidden = !n; if (n && !CALMA) T.firstChild.animate([{ transform: 'translateY(-120%) rotate(-14deg)' }, { transform: 'rotate(-3deg)' }], { duration: 600, easing: 'cubic-bezier(.2,1.2,.4,1)' }); };
const NOMBRE = q => q === S.x ? VAR[S.x].nom : q === 'yo' ? S.n : NOMB[q] || q[0].toUpperCase() + q.slice(1);
/* LA HISTORIA, a pantalla completa, como una película. Cada viñeta espera: cuando termina la voz aparece «Seguir».
   Quien la prefiera corrida lo cambia en «Mi avance» (AJ.auto): entonces dura lo que la voz más lo que se tarda en leer */
let VIN = 0, AVISOS = VISTO.has('cine2') ? 0 : 1;
async function vineta(b, i = 0, n = 1) {
  if ($('#juego').hidden) return;
  const [f, q, cara, t, es, x = {}] = b, v = x.voz || q, J = $('#juego'), yo = ++VIN; if (x.m) Musica.pon(x.m); J.classList.add('peli'); verTicket(x.ticket); escenario({ f, q, cara, y: x.y || [], c: x.c || '', voz: x.voz, reloj: x.reloj, oscuro: x.oscuro, video: 1 }); tramos(i, n); globo(''); narra('');
  const P = panel(`${x.fig ? `<p class="fig"><b>${FIG[x.fig][0]}</b></p>` : ''}<p class="sub${esViva() && x.nar ? ' yo' : ''}">${esc(llena(x.nar || ''))}</p><button id="pau" aria-label="${_('Detener la historia')}">${ic('pausa')}</button><button class="gr" id="sig" hidden>${ic('play')} ${_('Seguir')}</button>`, 'franja');
  if (AVISOS && !esViva()) { AVISOS--; guia('cine2', () => null); $('#esc').insertAdjacentHTML('beforeend', `<p class="chip">${ic('mano')}${_('Sin prisa: avanza cuando tú toques.')}</p>`); }
  const mio = CALMA || !AJ.auto, nace = performance.now(); let alto = mio, fin = 0, hablo = 0, t1 = performance.now(), pas = 0; const dura = 1200 + (x.nar || '').length * 66 + (t ? 600 + t.length * 75 : 0) + (x.peli ? 900 : 0), para = s => { alto = s; $('#sig').hidden = !s; $('#pau').hidden = s; if (s && $('#sig')) $('#sig').focus({ preventScroll: true }); }; if (mio) $('#pau').hidden = true;
  const voces = (async () => { if (x.peli) await peli(x.peli); else if (x.fx) fx(x.fx); if (fin || yo !== VIN) return; globo(t, es, v); if (v && t) await habla(v, t); if (fin || yo !== VIN) return; if (!x.nar && es) { const s = $('.sub', P); if (s) { s.textContent = llena(es); s.classList.add('tr'); } } hablo = 1; if (mio) setTimeout(() => { if (!fin && yo === VIN && P.contains($('#sig'))) para(true); }, t || x.peli ? 120 : 700); })();
  await new Promise(r => {
    /* a tu ritmo, el primer toque corta la voz y enseña «Seguir»; el segundo avanza. Así un toque de más no se salta la historia */
    const toca = () => { if (mio) { if (!$('#sig').hidden) return avanza(); if (performance.now() - nace > 350) { calla(); hablo = 1; para(true); } return; } if (!alto && pas > 250) avanza(); };
    let ini = 0; const E = $('#esc'), va = () => { if (fin) return; fin = 1; clearInterval(I); E.onclick = E.onpointerdown = E.onpointerup = E.onpointerleave = P.onclick = null; r(); }, avanza = () => { fx('toque'); va(); };
    const I = setInterval(() => { const a = performance.now(), d = Math.min(400, a - t1) * VEL(); t1 = a; if (!P.contains($('#sig')) || $('#juego').hidden) return va(); if (mio) return tramos(i, n, hablo ? 1 : .5); if (alto || document.hidden || $('dialog')) return; pas += d; tramos(i, n, Math.min(hablo ? 1 : .94, pas / dura)); if (pas >= dura && hablo) va(); }, 60);
    $('#pau').onclick = w => { w.stopPropagation(); fx('toque'); para(true); }; $('#sig').onclick = w => { w.stopPropagation(); avanza(); };
    E.onpointerdown = w => { if (!w.target.closest('#globo')) ini = performance.now(); }; E.onclick = w => { if (w.target.closest('#globo')) return para(true); if (ini && performance.now() - ini > 420) { ini = 0; return para(true); } toca(); }; P.onclick = () => toca();
  }); calla(); narra(''); $('.chip')?.remove();
}
async function vinetas(L) { const id = VIAJE; for (const [i, b] of L.entries()) { await vineta(b, i, L.length); if (id !== VIAJE) return; } $('#juego').classList.remove('peli'); quitaPeli(); verTicket(); globo(''); }
/* deja leer una línea y sigue solo; tocar la pantalla adelanta */
const respira = t => new Promise(r => { const id = VIAJE, J = $('#juego'), T = setTimeout(() => va(), 1300 + String(t).length * 72), va = () => { clearTimeout(T); J.removeEventListener('click', va); if (id === VIAJE) r(); }; setTimeout(() => J.addEventListener('click', va), 200); });
JUEGO.escena = async p => { await vinetas(p.b); };
/* ANTERIORMENTE: la tele del diner resume lo que ya pasó, con las imágenes de la historia */
JUEGO.antes = async p => {
  escenario({ f: p.f || CURSO.base }); globo(''); narra(''); verTicket(); const T = $('#tic'); T.hidden = false; T.innerHTML = `<div class="tele"><div class="pantalla"></div>${im('tele')}</div>`; if (!CALMA) T.firstChild.animate([{ transform: 'translateY(40%)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 500, easing: 'cubic-bezier(.2,1.3,.4,1)' });
  for (let i = 0; i < p.b.length; i++) { const [g, tx] = p.b[i]; fx('estatica'); $('.pantalla', T).innerHTML = im(g) + '<i></i>'; await sigue(`<p class="nota">${_('Anteriormente, en {0}', uniDe(window.PASO[0] + 1).n)}</p><p class="orden">${esc(tx)}</p>`); }
  verTicket();
};

/* ── decir en voz alta. Aquí NO se califica: son principiantes. Se escucha el modelo, se repite y se sigue.
   El micrófono es opcional y solo da ánimo. ops: [[texto, —, texto para la voz, valor]]. Devuelve cuál dijo ── */
async function decir(ops, { tx = _('Escucha y repite'), q = 'yo', elige = false, boton = _('Ya lo dije'), grande } = {}) {
  let sel = ops.length > 1 && elige ? -1 : 0;
  const P = panel(`<p class="orden">${tx}</p>${haz(sel < 0 ? _('Toca una respuesta para oírla.') : _('Dilo en voz alta, sin pena. No se califica.'))}<div class="dices">${ops.map((o, i) => `<button class="dice" data-i="${i}"><span>${palabras(llena(o[0])).replace(/<(\/?)button/g, '<$1i').replace(/style="[^"]*"/g, '')}${leeH(llena(o[0]), 'em')}${AJ.trad && (o[1] || DICE[o[0]]) ? `<small>${esc(llena(o[1] || DICE[o[0]]))}</small>` : ''}</span>${ic('son')}</button>`).join('')}</div><p class="oido" aria-live="polite"></p><div class="fila hablar"><button class="gr" id="ya" disabled>${boton}</button>${MODO === 'nada' ? '' : `<button class="mic" id="mic" aria-label="${_('Decirlo al micrófono')}">${ic('mic')}</button>`}</div>`, 'decir');
  const O = $('.oido', P), M = $('#mic'), Y = $('#ya');
  /* karaoke: las palabras se encienden al ritmo de la voz */
  const suena = async i => { sel = i; $$('.dice', P).forEach((d, j) => d.classList.toggle('s', j === i)); Y.disabled = false; pideHaz(ops.length > 1 ? _('Dila en voz alta. Si prefieres la otra, tócala.') : _('Dilo en voz alta, sin pena. No se califica.')); const W = $$('.dice', P)[i].querySelectorAll('.pal'); W.forEach(w => w.classList.remove('on')); const sigue = () => { if (sel !== i || !P.contains(Y)) return; const k = A.duration ? A.currentTime / A.duration : 0; W.forEach((w, j) => w.classList.toggle('on', j <= k * W.length)); if (!A.paused && !A.ended) requestAnimationFrame(sigue); else W.forEach(w => w.classList.add('on')); }; const h = habla(q, ops[i][2] || ops[i][0]); setTimeout(() => requestAnimationFrame(sigue), 60); return h; };
  if (sel === 0) suena(0);
  guia('decir', () => sel < 0 ? $('.dice', P) : Y);
  return new Promise(r => {
    const fin = () => { ESC?.(); ESC = null; S.d++; $$('button', P).forEach(b => b.disabled = true); calla(); apunta({ t: ops[sel][0], v: ops[sel][2] }); if (grande) return r(sel); fx('sello'); golpe(ops[sel][0], { suave: 1 }).then(() => { actua('j'); r(sel); }); };
    $$('.dice', P).forEach(d => d.onclick = () => { if (!ESC) suena(+d.dataset.i); }); Y.onclick = fin;
    M && (M.onclick = async () => {
      if (ESC) return ESC(); if (sel < 0) { O.textContent = _('Primero toca una respuesta.'); return; } calla(); Musica.calla(); M.classList.add('on'); O.textContent = _('Dilo cuando quieras…');
      let oido = '', url = ''; try { if (MODO === 'graba') url = await graba(4000); else { const o = await escucha(t => { O.textContent = '«' + t + '»'; }); if (o.e && o.e !== 'silencio') throw 0; oido = o.t?.[0] || ''; } } catch { MODO = 'nada'; Musica.sube(); if (M.isConnected) { M.remove(); O.textContent = _('Sin micrófono también sirve: dilo en voz alta.'); } return; }
      Musica.sube(); if (!M.isConnected || !P.contains(M)) return; M.classList.remove('on');
      if (url) { O.textContent = _('Así suenas tú.'); const a = new Audio(url); a.play().catch(() => { }); return; }
      if (!oido) { O.textContent = _('No te oí, pero cuenta igual.'); return; }
      const m = parecido(oido, llena(ops[sel][0])) >= .6 || /\{[NC]\}/.test(ops[sel][0]); fx('bien'); O.className = 'oido ok'; O.textContent = m ? _('¡Se entendió clarito!') : _('¡Eso! Ya estás hablando.');
    });
  });
}

/* ── LAS CARTAS ── */
const carta = (id, i, us) => { const c = CARTA[id]; return `<button class="carta c-${c.c} ${us ? 'us' : ''}" data-i="${i}" style="--r:${((i * 37) % 7 - 3) * .7}deg">${c.img ? c.k === 'P' ? lug(c.img) : im(c.img) : ''}<b${llena(c.t).split(' ').some(w => w.length > (CURSO.id === 'ja' && /[ぁ-ヿ]/.test(w) ? 4 : 7)) ? ' class="lar"' : ''}>${esc(llena(c.t))}</b>${leeH(llena(c.t), 'i')}${AJ.trad && id !== 'name' && verde('c:' + id, 3) ? `<small>${esc(c.es.replace(/ [(\/].*/, '').replace(/^el portero.*/, _('abre la pregunta')))}</small>` : ''}</button>`; };
async function mesa(p, { mano, gastadas = [], cab = '' }) {
  /* p: {f,q,cara,di,meta,ok,pista}. Devuelve {f,o,t,ids} */
  escenario({ f: p.f, q: p.q, cara: p.cara, oscuro: p.oscuro, calor: p.calor }); narra(''); globo(p.di[0], p.di[1], p.q); if (p.oscuro) fx('chispa');
  const P = panel(`${cab}<p class="orden">${esc(p.meta)}</p><div class="linea" aria-label="${_('Tu frase')}"></div><p class="pista" aria-live="polite"></p><div class="mano"></div><div class="fila"><button class="tx" id="ay">${_('Pista')}</button><button class="gr" id="sirve" disabled>${_('Decirla')}</button></div>`, 'cartas'); let sec = [], fallos = 0, pistas = 0;
  const L = $('.linea', P), H = $('.mano', P), PI = $('.pista', P); if (p.di[0] !== '…') habla(p.q, p.di[0]);
  const sol = posibles(mano.filter((_, i) => !gastadas.includes(i))).filter(l => cumple(l, p.ok)).sort((a, b) => a.sec.length - b.sec.length)[0]; let molde = sol && verde('f:' + sol.f, 2);
  /* el molde: cuántas cartas son y de qué color. Con la pista, además, qué significa cada una */
  const huecos = () => molde && sol ? sol.sec.slice(sec.length).map(i => `<i class="hue c-${CARTA[i].c}">${pistas ? esc(CARTA[i].es.replace(/ \(.*/, '').replace(/^el portero.*/, _('abre la pregunta'))) : ''}</i>`).join('') : '';
  const pinta = () => { L.innerHTML = (sec.length ? sec.map(i => { const c = CARTA[mano[i]]; return `<button class="ficha c-${c.c}" data-i="${i}">${esc(llena(c.t))}${leeH(llena(c.t), 'i')}</button>`; }).join('') + huecos() : `<span class="arma">${ic('mano')}${_('Toca las cartas en orden y arma la frase')}</span>` + huecos()); H.innerHTML = mano.map((id, i) => gastadas.includes(i) ? '' : carta(id, i, sec.includes(i))).join(''); $('#sirve').disabled = !sec.length; };
  pinta(); if (!CALMA) $$('.carta', H).forEach((c, i) => c.animate([{ transform: 'translateY(140%) rotate(20deg)' }, { transform: `rotate(var(--r))` }], { duration: 380, delay: i * 55, fill: 'backwards', easing: 'cubic-bezier(.2,1.2,.4,1)' }));
  guia('cartas', nueva => { if (!nueva) return sec.length && lee(sec.map(i => mano[i])) ? null : $('#ay'); const s = sol?.sec || [], h = sec.map(i => mano[i]); if (h.some((x, i) => x !== s[i])) return L.querySelector('.ficha:last-child'); if (h.length === s.length) return $('#sirve'); const u = mano.findIndex((x, i) => x === s[h.length] && !sec.includes(i) && !gastadas.includes(i)); return $(`.carta[data-i="${u}"]`, H); });
  /* primera pista: la idea y el molde. Segunda: el dedo te lleva de la mano */
  $('#ay').onclick = () => { pistas++; molde = true; PI.textContent = p.pista; PI.className = 'pista v'; pinta(); if (pistas > 1) { NUEVA = true; QUIETO = 0; } else $('#ay').textContent = _('Muéstrame'); };
  return new Promise(r => {
    H.onclick = v => { const c = v.target.closest('.carta'); if (!c || c.classList.contains('us')) return; fx('carta'); sec.push(+c.dataset.i); pinta(); }; L.onclick = v => { const c = v.target.closest('.ficha'); if (!c) return; fx('quita'); sec = sec.filter(i => i !== +c.dataset.i); pinta(); };
    $('#sirve').onclick = async () => {
      const l = lee(sec.map(i => mano[i])); if (l && cumple(l, p.ok)) { calla(); aprendio('f:' + l.f); sec.forEach(i => aprendio('c:' + mano[i])); return r({ ...l, ids: sec.slice(), fallos }); }
      fallos++; $('#sirve').disabled = true; if (!l) { fx('mal'); if (!CALMA) L.animate([0, -8, 8, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320 }); PI.className = 'pista v'; PI.textContent = fallos > 1 ? p.pista : AVISO(sec.map(i => mano[i])) || _('Así no es una frase. Toca una carta de arriba para quitarla.'); $('#sirve').disabled = false; return; }
      H.style.pointerEvents = L.style.pointerEvents = 'none'; await consecuencia(l, p); if (!H.isConnected) return; H.style.pointerEvents = L.style.pointerEvents = ''; escenario({ f: p.f, q: p.q, cara: p.cara, oscuro: p.oscuro, calor: p.calor }); globo(p.di[0], p.di[1], p.q); sec = []; pinta(); PI.className = 'pista v'; const es = TRAD(l); PI.textContent = (es ? _('Dijiste: «{0}» Se cumplió, pero no es lo que hace falta.', es) : _('Se cumplió, pero no arregla el problema. Prueba con otra frase.')) + ' ' + p.pista; molde = true; pinta();
    };
  });
}
/* toda frase correcta se cumple, aunque no sirva: ahí está la gracia. Qué pasa con cada una lo decide responde(), en js/lengua.js */
async function consecuencia(l, p) {
  escenario({ f: p.f, q: p.q, cara: 'w', oscuro: p.oscuro }); globo(''); await golpe(l.t, { falsa: ++TOMAS });
  const [k, t, es, o = {}] = responde(l, p); if (o.fx) fx(o.fx); escenario({ f: o.f || p.f, q: o.como || k, y: o.y || [], cara: o.cara, c: o.como ? 'tiembla' : o.c, oscuro: p.oscuro && !o.luz }); globo(t, es, k); await habla(k, t); await respira(es || t);
}
async function dicho(l) { globo(''); await decir([[l.t, '', l.t]], { tx: _('Esta es tu frase'), boton: _('Que se cumpla'), grande: 1 }); await golpe(l.t); }
const bien = (p, l) => vinetas(typeof p.bien === 'function' ? p.bien(l) : p.bien || []);
JUEGO.cartas = async p => { await piezas(nuevasDe(p.mano, p.ok)); const l = await mesa(p, { mano: mezcla(p.mano) }); fx('sello'); if (l.o === 'name') l.t = l.t.replace(S.n, '{N}'); await dicho(l); const v = (typeof p.bien === 'function' ? p.bien(l) : p.bien)?.[0], o = ROLLO.at(-1); if (v && o) Object.assign(o, { f: v[0], q: v[1], y: v[5]?.y, peli: v[5]?.peli }); await bien(p, l); };
/* una sola mano para varios retos: lo que gastas no vuelve */
JUEGO.mano = async p => {
  await piezas(p.mano);
  for (;;) {
    const mano = mezcla(p.mano); let g = [], roto = false;
    for (let i = 0; i < p.retos.length; i++) {
      const R = p.retos[i], cab = `<div class="cuentas">${p.retos.map((_, j) => `<i class="${j < i ? 'h' : j === i ? 'a' : ''}">${j + 1}</i>`).join('')}<span>${_('Problema {0} de 3. Las cartas usadas no vuelven', i + 1)}</span></div>`;
      if (!resoluble(mano.filter((_, j) => !g.includes(j)), p.retos.slice(i).map(r => r.ok))) { roto = true; fx('mal'); escenario({ f: R.f, q: R.q, cara: 'w', oscuro: R.oscuro }); globo(R.di[0], R.di[1], R.q); panel(`<p class="orden">${_('Te quedaste sin las cartas que hacían falta.')}</p><p class="nota">${_('Funcionó, pero gastaste de más antes. ¿Había otra forma de resolver los primeros problemas?')}</p><button class="gr" id="ot">${_('Repartir otra vez')}</button>`); await clic('#ot'); break; }
      if (i === 0 && !g.length) { panel(`<p class="orden">${p.tx}</p><button class="gr" id="va">${_('Repartir')}</button>`); escenario({ f: R.f, q: R.q, cara: 'w' }); globo('', ''); await clic('#va'); }
      const l = await mesa(R, { mano, gastadas: g, cab }); g = [...g, ...l.ids]; fx('sello'); await dicho(l); fx('magia'); const oo = ROLLO.at(-1), v = R.ve ? { ...R.ve, y: R.ve.y || [] } : CARTA[l.o].k === 'P' ? { f: 'p_' + l.o, y: [] } : { f: R.f, y: [l.f === 'soy' ? 'yo_' + l.o : CARTA[l.o].img || l.o] }; Object.assign(oo, v); if (v.peli) { escenario({ f: v.f || R.f, q: '' }); globo(''); await peli(v.peli); await espera(250); } escenario({ f: v.f || R.f, q: R.q, y: v.y }); globo(FR.gracias[0], FR.gracias[1], R.q); await habla(R.q, FR.gracias[0]); await espera(300);
    }
    if (!roto) return;
  }
};

/* ── LOS COLADOS: averiguar de dónde es cada uno y mandarlo a su puerta. Una sola pregunta por pantalla ── */
const lugE = l => CARTA[l].es.replace(/ \(.*/, ''), nomL = l => CARTA[l].t, puertaDe = (l, cl, tx, dis) => `<button class="pta ${cl}" data-l="${l}" ${dis ? 'disabled' : ''}>${lug('p_' + l)}<b>${nomL(l)}</b><span>${tx}</span></button>`;
const despide = async (q, l, frase) => { fx('puerta'); escenario({ f: 'p_' + l, q, y: ['suitcase'], c: CARTA[l].frio ? 'nieve' : '' }); globo(frase, FR.soyde(l)[1], q); panel('', 'fino'); await habla(q, frase); globo(...FR.adios, q); await habla(q, FR.adios[0]); await espera(400); };
JUEGO.maletas = async p => {
  /* 1) preguntando */
  const casa = Object.fromEntries(mezcla(MAL.l).map((l, i) => [MAL.q[i], l])), se = {}, cola = mezcla(MAL.q); globo(''); verTicket(); escenario({ f: MAL.f, q: cola[0] });
  panel(`<p class="orden">${p.tx}</p><div class="trio">${cola.map(q => im(q)).join('')}</div><button class="gr" id="va">${_('Empezar')}</button>`); await clic('#va');
  for (const [i, q] of cola.entries()) {
    escenario({ f: MAL.f, q, y: ['suitcase'] }); globo(''); const quien = Object.fromEntries(Object.entries(se).map(([a, l]) => [l, a])), no = new Set();
    panel(`<p class="orden">${_('{0} de 3. ¿De dónde es {1}?', i + 1, MAL.n[q])}</p>${haz(i < 2 ? _('Toca un lugar para preguntárselo.') : _('Solo queda un lugar. Tócalo y dile adiós.'))}<div class="ptas"></div>`, 'maletas');
    const pinta = () => { $('.ptas').innerHTML = MAL.l.map(l => quien[l] ? puertaDe(l, 'ida', _('Ya se fue {0}', MAL.n[quien[l]]), 1) : no.has(l) ? puertaDe(l, 'no', _('No es de aquí'), 1) : puertaDe(l, '', (i < 2 ? FR.eresdeq(l) : FR.eresde(l))[0])).join(''); }; pinta(); guia('puertas', () => $('.pta:not(:disabled)'));
    for (;;) {
      const l = await new Promise(r => { $('.ptas').onclick = v => { const b = v.target.closest('[data-l]'); if (b && !b.disabled) r(b.dataset.l); }; }); $('.ptas').onclick = null; $$('.pta').forEach(b => { b.disabled = true; }); fx('toque'); const t = (i < 2 ? FR.eresdeq(l) : FR.eresde(l))[0]; globo(t, '', 'yo'); await habla('yo', t);
      if (casa[q] === l) { se[q] = l; await despide(q, l, i < 2 ? COMUN.si : FR.soyde(l)[0]); break; }
      globo(COMUN.no, FR.no[1], q); await habla(q, COMUN.no); no.add(l); pinta(); pideHaz(_('No es de {0}. Pregúntale por otro lugar.', lugE(l)));
    }
  }
  /* 2) deduciendo: cada uno da un dato y hay que decidir quién cruza cada puerta */
  const [A, B, C] = mezcla(MAL.q), [a, b, c] = mezcla(MAL.l), vive = { [A]: a, [B]: b, [C]: c }, dato = { [A]: FR.soyde(a), [B]: FR.nosoyde(c), [C]: FR.nosoyde(b) }, orden = mezcla(MAL.q), fuera = new Set();
  fx('puerta'); escenario({ f: MAL.f, q: orden[0], y: ['suitcase'] }); globo(''); panel(`<p class="orden">${_('Volvieron a entrar. Les gustó.')}</p><p class="nota">${_('Reto extra, para pensar: ahora no puedes preguntar. Cada uno te da un solo dato y tú decides quién vive dónde.')}</p><button class="gr" id="va">${_('Acepto el reto')}</button><button class="tx" id="no">${_('Seguir con la historia')}</button>`); if (await Promise.race([clic('#va').then(() => 0), clic('#no').then(() => 1)])) return;
  for (const [i, l] of mezcla(MAL.l).entries()) {
    const quedan = orden.filter(q => !fuera.has(q)); if (i) { fx('puerta'); }
    escenario({ f: i ? 'p_' + l : MAL.f, q: '' }); globo(''); panel(`<p class="orden">${_('La puerta se abre a <b>{0}</b>. ¿Quién vive ahí?', lee_(nomL(l)) ? `${lee_(nomL(l)).replace(/^./, x => x.toUpperCase())} · ${nomL(l)}` : nomL(l))}</p>${haz(i ? _('Toca a quien vive ahí.') : _('Escucha los tres datos.'))}<div class="quienes">${orden.map(q => `<button data-q="${q}" ${fuera.has(q) ? 'disabled class="ida"' : i ? '' : 'disabled'}>${im(q)}<q>${dato[q][0]}</q>${leeH(dato[q][0], 'i')}<small hidden>${dato[q][1]}</small></button>`).join('')}</div><button class="tx" id="otra">${_('Oír los datos otra vez')}</button>`, 'maletas');
    const oye = async () => { for (const q of quedan) { if (!$('.quienes')) return; const e = $(`.quienes [data-q="${q}"]`); e.classList.add('s'); await habla(q, dato[q][0]); e?.classList.remove('s'); } };
    if (!i) { await oye(); fx('puerta'); escenario({ f: 'p_' + l, q: '' }); $$('.quienes button').forEach(e => { e.disabled = false; }); pideHaz(_('Toca a quien vive ahí.')); } $('#otra').onclick = oye; guia('quienes', nueva => nueva ? null : $('#otra'));
    for (;;) {
      const q = await new Promise(r => { $('.quienes').onclick = v => { const e = v.target.closest('[data-q]'); if (e && !e.disabled) r(e.dataset.q); }; }); calla(); if (vive[q] === l) { fuera.add(q); fx('bien'); await despide(q, l, COMUN.si); break; }
      fx('mal'); const e = $(`.quienes [data-q="${q}"]`); $('small', e).hidden = false; e.classList.add('mal'); setTimeout(() => e.classList.remove('mal'), 500);
      pideHaz(q === A ? _('Dijo que es de {0}. Aquí vive otro.', lugE(a)) : _('En {0} vive {1}, y {2} dijo que no es de {3}. ¿Qué lugar le queda?', lugE(a), MAL.n[A], MAL.n[q], lugE(q === B ? c : b))); habla(q, dato[q][0]);
    }
  }
};
/* ── LA BANDEJA: cuatro cosas y tres clientes. Se atiende uno a la vez y la línea de la mano dice a quién.
   REP[p.de || 1]: {q, n, es: nombres, f, pide(cosas) → {quién: [frase, traducción, [cosas que acepta]]}} ── */
JUEGO.reparto = async p => {
  const R = REP[p.de || 1], X = R.pide(mezcla(R.n)), pide = q => X[q][2], frase = q => X[q][0], orden = mezcla(R.q), oido = new Set(), NN = q => NOMB[q] || R.es[q]; let da = {}, sel = orden[0];
  verTicket(); escenario({ f: R.f, q: orden[0] }); globo(''); panel(`<p class="orden">${p.tx}</p><div class="trio">${orden.map(q => im(q)).join('')}</div><button class="gr" id="va">${_('Atender al primero')}</button>`); await clic('#va');
  panel(`<p class="orden">${p.meta || _('Dale a cada uno algo que haya pedido.')}</p>${haz('')}<div class="tres">${orden.map(q => `<button class="cli" data-q="${q}">${im(q)}<span class="hueco"></span><q></q></button>`).join('')}</div><div class="bandeja">${mezcla(R.n).map(n => `<button data-n="${n}">${im(n)}<b>${CARTA[n].t}</b></button>`).join('')}</div><button class="gr" id="ofr" disabled>${_('Servir')}</button>`, 'reparto');
  const pinta = () => { $$('.cli').forEach(e => { const q = e.dataset.q; e.classList.toggle('s', q === sel); $('.hueco', e).innerHTML = da[q] ? im(da[q]) : ''; $('q', e).textContent = oido.has(q) ? frase(q) : '?'; }); $$('.bandeja button').forEach(e => e.classList.toggle('us', Object.values(da).includes(e.dataset.n))); $('#ofr').disabled = Object.keys(da).length < 3; };
  const NM = q => R.es[q][0].toUpperCase() + R.es[q].slice(1), toca = q => _('{0} dice: <b>{1}</b> Toca en la bandeja lo que le das.', NM(q), frase(q));
  const oye = q => { sel = q; oido.add(q); pinta(); pideHaz(toca(q)); escenario({ f: R.f, q }); globo(frase(q), X[q][1], q); return habla(q, frase(q)); };
  $('.tres').onclick = v => { const e = v.target.closest('.cli'); if (e) { fx('toque'); oye(e.dataset.q); } };
  $('.bandeja').onclick = v => { const e = v.target.closest('[data-n]'); if (!e || !sel) return; fx('carta'); const n = e.dataset.n; for (const k in da) if (da[k] === n) delete da[k]; da[sel] = n; const f = orden.find(q => !da[q]); if (f) oye(f); else { sel = null; pinta(); pideHaz(_('Ya tienen todos. Toca «Servir». Para cambiar algo, toca a un cliente.')); } };
  guia('bandeja', nueva => !sel ? $('#ofr') : nueva ? $(`.bandeja [data-n="${pide(sel).find(n => !Object.values(da).includes(n)) || pide(sel)[0]}"]`) : null); oye(orden[0]);
  for (;;) {
    await clic('#ofr'); const mal = orden.find(q => !pide(q).includes(da[q])); if (!mal) break; const t = FR.quieresq(da[mal])[0]; escenario({ f: R.f, q: mal, y: [da[mal]] }); globo(t, '', 'yo'); await habla('yo', t); globo(COMUN.gracias, FR.nog[1], mal); fx('mal'); await habla(mal, COMUN.gracias);
    delete da[mal]; sel = mal; pinta(); const otro = orden.find(q => q !== mal && pide(mal).includes(da[q])); pideHaz(_('{0} no pidió eso. Dice: <b>{1}</b>', NM(mal), frase(mal)) + (otro ? ' ' + _('Lo tiene {0}: ¿puede tomar otra cosa?', R.es[otro]) : ' ' + _('Toca otro plato.')));
  }
  fx('bien'); for (const q of orden) { const t = FR.quieresq(da[q])[0]; escenario({ f: R.f, q, y: [da[q]] }); globo(''); await decir([[t, '', t]], { tx: _('Ofréceselo a {0}', R.es[q]) }); globo(...FR.sip, q); await habla(q, FR.sip[0]); await espera(250); }
};

/* ── LO INESPERADO ── */
let ULT = [], RAROS_HOY = 0;
const combo = o => `<span class="combo ${o[2] || ''}">${im(o[0])}${o[1] ? im(o[1], 'p') : ''}${o[3] ? `<b>${o[3]}</b>` : ''}</span>`;
/* una por clase, nunca a la fuerza: se puede dejar para después */
JUEGO.random = async p => {
  if (window.PASO && RAROS_HOY >= 1 && !$('.pant')) return; RAROS_HOY++;
  const L = RAROS[p.de].map((r, i) => [r, p.de + '-' + i]).filter(x => !ULT.includes(x[1])), [r, id] = azar(L.length ? L : RAROS[p.de].map(r => [r, ''])); ULT = [...ULT, id].slice(-12); const [q, t, es, ops] = r, k = azar(['suena', 'cruza', 'alreves', 'rueda']);
  verTicket(); narra(''); $('#globo').hidden = true; const E = document.createElement('div'); E.className = 'raro ' + k; E.innerHTML = `<div class="ry"></div><div class="rq">${k === 'cruza' || k === 'rueda' ? im(k === 'rueda' ? CURSO.rueda : 'pigeon', 'pasa') : ''}<div class="quien">${im(q === 'phone' ? 'phone' : q)}</div><p class="rt">${q === 'phone' ? _('Suena el teléfono') : azar([_('Interrupción'), _('Nadie esperaba esto'), _('Perdón, ¿qué?')])}</p><button class="gr" id="at">${q === 'phone' ? _('Contestar') : _('¿Qué dice?')}</button><button class="tx osc" id="paso">${_('Ahora no')}</button></div>`; $('#app').append(E);
  fx(q === 'phone' ? 'timbre' : k === 'rueda' ? 'retumba' : 'grito'); if (await new Promise(z => { $('#at', E).onclick = () => { fx('toque'); z(0); }; $('#paso', E).onclick = () => { fx('toque'); z(1); }; })) { E.remove(); return; }
  const mz = mezcla(ops.map((o, i) => [o, i])); $('.rq', E).innerHTML = `<p class="rt">${_('¿Cuál de los tres oíste?')}</p><p class="haz">${ic('mano')}<span>${_('Lee, escucha y toca su dibujo. Si no conoces una palabra, tócala.')}</span></p><div class="fila"><button class="tx2" id="ro">${ic('son')} ${_('Otra vez')}</button><button class="tx2" id="rl">${ic('lento')} ${_('Lento')}</button></div><p class="fr">${palabras(t)}</p>${(g => g.length ? `<p class="glo">${g.map(([w, e]) => `<span><b>${esc(w)}</b> = ${esc(e)}</span>`).join('')}</p>` : '')(porPalabra(t).filter(([w]) => !conoce(w)))}<div class="tresop">${mz.map(([o, i]) => `<button data-i="${i}">${combo(o)}</button>`).join('')}</div><p class="oido" aria-live="polite"></p>`;
  habla(q, t); $('#ro', E).onclick = () => habla(q, t); $('#rl', E).onclick = () => habla(q, t, true); $('.fr', E).onclick = v => { const w = v.target.closest('.pal'); if (w) traduce(w); };
  await new Promise(z => { $$('.tresop button', E).forEach(b => b.onclick = async () => { if (b.dataset.i !== '0') { fx('mal'); b.classList.add('no'); b.disabled = true; habla(q, t, true); return; } $$('.tresop button', E).forEach(x => x.disabled = true); b.classList.add('si'); calla(); fx('bien'); $('.oido', E).textContent = es; const s = document.createElement('button'); s.className = 'gr'; s.textContent = _('Volver a la historia'); s.onclick = () => { fx('toque'); z(); }; $('.rq', E).append(s); s.focus({ preventScroll: true }); }); }); calla(); E.remove();
};

/* ── CHARLA: hablar de verdad ── */
JUEGO.charla = async p => {
  escenario({ f: p.f, q: p.q }); globo(''); narra(''); verTicket(); actua('j'); await sigue(`<p class="orden">${p.tx}</p>`, _('Empezar'));
  for (let i = 0; i < p.turnos.length; i++) {
    const t = p.turnos[i], q = t.q || p.q; escenario({ f: t.f || (q === 'earl' ? 'barra' : p.f), q }); globo(t.t, t.es, q); panel(`<p class="orden suave">${t.oye ? _('{0} habla con {1}…', NOMBRE(q), NOMBRE(t.oye[0])) : _('{0} te habla…', NOMBRE(q))}</p>`, 'fino'); await habla(q, t.t);
    if (t.oye) { const [k, a, b] = t.oye; await espera(300); escenario({ f: p.f, q: k, cara: 'w' }); globo(a, b, k); await habla(k, a); await sigue(`<p class="orden suave">${esc(b)}</p>`); continue; }
    const j = await decir(t.r, { tx: t.tuyo || (t.r.length > 1 ? _('Elige tu respuesta y dila') : _('Contesta')), elige: 1 }); if (t.guarda) { S[t.guarda] = t.r[j][3]; guarda(); }
    if (t.ve) { escenario({ f: t.ve, q }); fx('puerta'); }
    if (t.luego) { globo(t.luego[0], t.luego[1], q); panel('', 'fino'); await habla(q, t.luego[0]); if (t.nar) { panel(`<p class="sub">${esc(t.nar)}</p>`, 'franja'); await respira(t.nar); } else await respira(t.luego[1] || t.luego[0]); }
  }
};
