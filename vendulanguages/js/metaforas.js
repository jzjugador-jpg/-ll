/* ── LAS CINCO FIGURAS: cada pieza de gramática es un objeto del diner que se toca, y dice con qué figura se explica ── */
const META = {};
let FIGA = '';
JUEGO.meta = async p => { verTicket(); narra(''); $('#globo').hidden = true; FIGA = p.fig; escenario({ f: 'barra', q: 'dot' }); $('#app').classList.add('enmeta'); try { await META[p.m](p); } finally { $('#app').classList.remove('enmeta'); } };
const taller = (tx, h, cl, hz) => panel(`${FIGA ? `<p class="fig"><b>${FIG[FIGA][0]}</b> ${FIG[FIGA][1]}</p>` : ''}<p class="orden met">${tx}</p>${haz(hz)}<div class="taller ${cl}">${h}</div><p class="pista v" aria-live="polite">&nbsp;</p><div class="pie"></div>`, 'meta');
const pie = async (t = 'Entendido') => { GUIA = null; pideHaz(''); $('.pie').innerHTML = `<button class="gr" id="sg">${t}</button>`; await clic('#sg'); };
const di = t => { $('.pista').textContent = t; };

/* PRENSA: I + am → I'm. El apóstrofo es la miga */
META.prensa = async p => {
  for (const it of p.items) {
    taller(it.tx, `<div class="prensa">${im('press', 'ab')}${im('press-c', 'ce')}<div class="pan"><b>${it.a}</b><b>${it.b[0] === it.miga ? `<i>${it.miga}</i>` : it.b[0]}${it.b.slice(1)}</b></div><div class="salep"><b>${it.r.replace("'", '<u>’</u>')}</b></div></div><button class="gr" id="ap">Aplastar</button>`, 'tpre', 'Toca «Aplastar» y escucha.'); guia('prensa', () => $('#ap'));
    await clic('#ap'); const T = $('.prensa'); T.classList.add('cerrada'); fx('prensa'); T.insertAdjacentHTML('beforeend', '<em class="pum">TSSS</em>'); $('#ap').remove(); await espera(1300); $('.pum', T)?.remove(); T.classList.remove('cerrada'); T.classList.add('lista'); fx('bien'); di(it.fin); escenario({ f: 'barra', q: it.q }); await habla('yo', it.r); await habla(it.q, it.t); await pie();
  }
};
/* ETIQUETA: lo que va detrás de I'm, eso eres */
META.etiqueta = async p => {
  taller(p.tx, `<div class="yoen">${im('yo')}</div><div class="gafete"><small>HELLO</small><b>I'm <span>______</span></b></div><div class="elige">${p.cosas.map(c => `<button data-c="${c}">${im(c)}<b>${CARTA[c].t}</b></button>`).join('')}</div>`, 'teti', 'Toca las tres cosas, una por una, y mira en qué te conviertes.'); guia('etiqueta', () => $('.elige button:not(.h)')); const V = new Set();
  await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-c]'); if (!b || b.disabled) return; const c = b.dataset.c; V.add(c); $$('.elige button').forEach(x => x.disabled = true); $('.gafete span').textContent = CARTA[c].t; fx('sello'); await espera(250); const Y = $('.yoen'); Y.innerHTML = im('yo_' + c); fx('magia'); if (!CALMA) Y.animate([{ transform: 'rotate(-200deg) scale(.2)' }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,1.4,.4,1)' }); di(`I'm ${CARTA[c].t}. = Soy ${CARTA[c].es}.`); b.classList.add('h'); await habla('yo', `I'm ${CARTA[c].t}.`); $$('.elige button').forEach(x => x.disabled = false); if (V.size === p.cosas.length) r(); }; }); $('.yoen').innerHTML = im('yo'); fx('magia'); $('.gafete span').textContent = '______'; di('Sin nada detrás, vuelves a ser tú.'); await pie();
};
/* VACÍO: silla, plato y chincheta esperan su respuesta */
const VAC = { who: ['stool', 'Who?', 'falta una persona', 'Toca a quien puede sentarse ahí.'], what: ['plate', 'What?', 'falta una cosa', 'Toca lo que puede ir en el plato.'], where: ['pin', 'Where?', 'falta un lugar', 'Toca el lugar.'] };
META.vacio = async p => {
  let n = 0; for (const [w, ok, no, resp] of p.items) {
    const [ob, t, f, hz] = VAC[w]; taller(n ? `${t} ${f[0].toUpperCase() + f.slice(1)}.` : p.tx, `<div class="vac v-${w}">${im(ob)}<div class="cae"></div><b>${t}</b></div><div class="elige">${mezcla([ok, no]).map(c => `<button data-c="${c}">${c.startsWith('p_') ? lug(c) : im(c)}</button>`).join('')}</div>`, 'tvac', hz); guia('vacio', () => $(`.elige [data-c="${ok}"]`)); await habla('yo', t);
    await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-c]'); if (!b) return; if (b.dataset.c !== ok) { fx('mal'); b.classList.add('no'); di(`${t} No encaja: ${f}.`); return; } $('.elige').onclick = null; $('.cae').innerHTML = ok.startsWith('p_') ? lug(ok) : im(ok); fx('sello'); di(`${t} → ${f}.`); await espera(300); const q = GENTE[ok] ? ok : 'dot'; await habla(q, resp); r(); }; }); n++; await pie(n < p.items.length ? 'Otra' : 'Entendido');
  }
};
/* LIGA: FROM te une al lugar de donde saliste */
META.hilo = async p => {
  for (const [q, sitio, t, puerta] of p.items) {
    if (q === 'yo') { taller('Ahora tú. ¿De dónde eres?', `<div class="paises">${PAISES.map(([e, s]) => `<button data-p="${e}">${s}</button>`).join('')}</div>`, 'tpai', 'Toca tu país.'); await new Promise(r => { $('.paises').onclick = v => { const b = v.target.closest('[data-p]'); if (b) { S.c = b.dataset.p; guarda(); fx('sello'); r(); } }; }); }
    const L = llena(sitio); taller(p.tx, `<div class="hilo"><svg aria-hidden="true"><path/></svg><div class="lugar">${puerta ? lug(puerta) : im('pin')}<b>${esc(L[0].toUpperCase() + L.slice(1))}</b></div><b class="fr0">from</b><button class="tira" aria-label="Estirar y soltar">${im(q)}</button></div>`, 'thil', q === 'yo' ? 'Ahora estírate tú: arrástrate lejos y suelta.' : 'Arrastra al personaje lejos y suéltalo.'); guia('hilo', () => $('.tira'));
    const H = $('.hilo'), P = $('.tira'), path = $('path', H), F = $('.fr0'); let x = 0, y = 0, d = null, hecho; const pon = () => { P.style.transform = `translate(${x}px,${y}px)`; const h = H.getBoundingClientRect(), a = $('.lugar img, .lugar .lug').getBoundingClientRect(), b = P.getBoundingClientRect(), x1 = a.left + a.width / 2 - h.left, y1 = a.top + a.height * .3 - h.top, x2 = b.left + b.width / 2 - h.left, y2 = b.top + b.height * .72 - h.top, ds = Math.hypot(x2 - x1, y2 - y1), cy = Math.max(0, 60 - ds * .15); path.setAttribute('d', `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + cy} ${x2} ${y2}`); path.style.strokeWidth = Math.max(3, 11 - ds / 45); F.style.left = (x1 + x2) / 2 + 'px'; F.style.top = (y1 + y2) / 2 + cy / 2 + 'px'; }; requestAnimationFrame(pon); { const i = $('.lugar img'); if (i) i.onload = pon; } $('img', P).onload = pon;
    await new Promise(r => { hecho = r; const vuelve = async () => { if (hecho === null) return; const x0 = x, y0 = y, t0 = performance.now(); fx('liga'); hecho = null; await new Promise(z => { const f = n => { const k = Math.min(1, (n - t0) / 700), e = Math.exp(-5 * k) * Math.cos(k * 18) * (1 - k); x = x0 * e; y = y0 * e; pon(); k < 1 ? requestAnimationFrame(f) : z(); }; requestAnimationFrame(f); }); r(); };
      P.onpointerdown = v => { d = [v.clientX - x, v.clientY - y]; P.setPointerCapture(v.pointerId); }; P.onpointermove = v => { if (!d || hecho === null) return; const m = H.getBoundingClientRect(); x = Math.max(-m.width * .15, Math.min(m.width * .16, v.clientX - d[0])); y = Math.max(-60, Math.min(40, v.clientY - d[1])); pon(); }; P.onpointerup = P.onpointercancel = () => { if (!d) return; d = null; if (Math.hypot(x, y) < 14) { x = H.clientWidth * .14; y = -34; pon(); setTimeout(vuelve, 260); } else vuelve(); }; P.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { x = 60; pon(); vuelve(); } }; });
    di(q === 'yo' ? 'Vayas donde vayas, la liga sigue ahí.' : 'La liga siempre vuelve a su lugar.'); await habla(q, t); await pie();
  }
};
/* SILLAS: afirmar o preguntar es cambiar de asiento */
META.sillas = async p => {
  for (const [a, b, r, q] of p.items) {
    taller(p.tx, `<div class="sillas"><div class="as" data-w="you">${im('stool')}<b>You</b></div><div class="as" data-w="are">${im('stool')}<b>are</b></div><em>${r}<i>.</i></em></div><button class="gr" id="cam">Cambiar de silla</button>`, 'tsil', 'Toca el botón y fíjate en quién queda de primero.'); guia('sillas', () => $('#cam')); let preg = false, n = 0; const L = $('.sillas'), dice = () => preg ? `Are you ${r}?` : `You're ${r}.`; await habla('yo', dice());
    await new Promise(z => { $('#cam').onclick = async () => { $('#cam').disabled = true; preg = !preg; L.classList.toggle('preg', preg); fx('carta'); await espera(420); const [y, e] = $$('.as b'); y.textContent = preg ? 'you' : 'You'; e.textContent = preg ? 'Are' : 'are'; $('em i').textContent = preg ? '?' : '.'; di(preg ? 'ARE primero → pregunta' : 'YOU primero → afirmación'); await habla('yo', dice()); if (preg) await habla(q, COMUN.si); $('#cam').disabled = false; if (++n >= 2) z(); }; }); $('#cam').remove(); await pie();
  }
};
/* GARRA y MONEDA: I want … please */
META.garra = async p => {
  taller(p.tx, `<div class="maq"><div class="cable">${im('claw')}</div><div class="premios">${p.cosas.map(c => `<button data-c="${c}">${im(c)}</button>`).join('')}</div><button class="ranura" id="mon">${im('coin')}<b>please</b></button><p class="fg">I want <span>___</span><u></u></p></div>`, 'tgar', 'Toca lo que quieres agarrar.'); guia('garra', () => sel ? $('#mon') : $('.premios button:not(:disabled)')); let sel = null, n = 0, moneda = false, oc = false; const G = $('.cable'), F = $('.fg span'), U = $('.fg u');
  await new Promise(r => {
    const baja = async () => { oc = true; const c = sel, b = $(`.premios [data-c="${c}"]`), M = $('.maq').getBoundingClientRect(), k = b.getBoundingClientRect(); G.style.left = k.left + k.width / 2 - M.left + 'px'; fx('garra'); await espera(600); if (!moneda) { G.classList.add('medio'); await espera(400); G.classList.remove('medio'); fx('mal'); di('Sin moneda, la garra no baja.'); pideHaz('Ahora echa la moneda: toca «please».'); await habla('earl', `No please, no ${CARTA[c].t.replace(/^(an?|the) /, '')}!`); oc = false; $('#mon').classList.add('late'); return; }
      G.classList.add('baja'); await espera(500); b.classList.add('sube'); G.classList.remove('baja'); fx('magia'); await espera(500); fx('ding'); di('¡Agarrado!'); await habla('yo', `I want ${CARTA[c].t}, please.`); b.classList.remove('sube'); b.classList.add('h'); b.disabled = true; moneda = false; U.textContent = ''; F.textContent = '___'; sel = null; oc = false; if (++n >= 2) r(); else pideHaz('Otra vez: toca lo que quieres y luego la moneda.'); };
    $('.premios').onclick = v => { const b = v.target.closest('[data-c]'); if (!b || oc || b.disabled) return; sel = b.dataset.c; F.textContent = CARTA[sel].t; fx('toque'); baja(); }; $('#mon').onclick = () => { if (oc) return; if (!sel) { di('Primero toca lo que quieres.'); return; } $('#mon').classList.remove('late'); fx('moneda'); moneda = true; U.textContent = ', please'; baja(); };
  }); await pie();
};
/* PORTERO: DO no significa nada, solo abre la pregunta */
META.portero = async p => {
  for (const [id, q] of p.items) {
    const c = CARTA[id] ? CARTA[id].t : id; taller(p.tx, `<div class="tim"><button id="tb" aria-label="Llamar al portero">${im('portero')}</button><p class="ft"><span></span><b>You want ${c}</b><i>.</i></p></div>`, 'ttim', 'Toca al portero para convertirla en pregunta.'); di('Así es una afirmación.'); guia('portero', () => $('#tb')); await habla('yo', `You want ${c}.`); await clic('#tb'); fx('ding'); $('.tim').classList.add('on'); $('.ft span').textContent = 'Do '; $('.ft b').textContent = `you want ${c}`; $('.ft i').textContent = '?'; di('Se paró delante: ya es una pregunta.'); await espera(400); await habla('yo', `Do you want ${c}?`); escenario({ f: 'mesa', q }); await habla(q, 'Yes, please.'); await pie(); escenario({ f: 'barra', q: 'dot' });
  }
};
