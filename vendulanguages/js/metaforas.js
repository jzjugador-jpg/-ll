/* ── LAS CINCO FIGURAS: cada pieza de gramática es un objeto del diner que se toca, y dice con qué figura se explica ── */
const META = {};
let FIGA = '';
JUEGO.meta = async p => { verTicket(); narra(''); $('#globo').hidden = true; FIGA = p.fig; const U = uniDe(CLASES(S.x, S)[window.PASO?.[0] || 0].id); escenario({ f: U.base || CURSO.base, q: U.guia || CURSO.guia }); $('#app').classList.add('enmeta'); try { await META[p.m](p); } finally { $('#app').classList.remove('enmeta'); } };
const taller = (tx, h, cl, hz) => panel(`${FIGA ? `<p class="fig"><b>${FIG[FIGA][0]}</b> ${FIG[FIGA][1]}</p>` : ''}<p class="orden met">${tx}</p>${haz(hz)}<div class="taller ${cl}">${h}</div><p class="pista v" aria-live="polite">&nbsp;</p><div class="pie"></div>`, 'meta');
const pie = async (t = _('Entendido')) => { GUIA = null; pideHaz(''); $('.pie').innerHTML = `<button class="gr" id="sg">${t}</button>`; await clic('#sg'); };
const di = t => { $('.pista').textContent = t; };

/* PRENSA: I + am → I'm. El apóstrofo es la miga */
META.prensa = async p => {
  for (const it of p.items) {
    taller(it.tx, `<div class="prensa">${im(CURSO.prensa, 'ab')}${im(CURSO.prensa + '-c', 'ce')}<div class="pan"><b>${it.a}</b><b>${it.b[0] === it.miga ? `<i>${it.miga}</i>` : it.b[0]}${it.b.slice(1)}</b></div><div class="salep"><b>${it.r.replace("'", '<u>’</u>')}</b></div></div><button class="gr" id="ap">${_('Aplastar')}</button>`, 'tpre', _('Toca «Aplastar» y escucha.')); guia('prensa', () => $('#ap'));
    await clic('#ap'); const T = $('.prensa'); T.classList.add('cerrada'); fx('prensa'); T.insertAdjacentHTML('beforeend', '<em class="pum">TSSS</em>'); $('#ap').remove(); await espera(1300); $('.pum', T)?.remove(); T.classList.remove('cerrada'); T.classList.add('lista'); fx('bien'); di(it.fin); escenario({ f: CURSO.base, q: it.q }); await habla('yo', it.r); globo(''); await habla(it.q, it.t); await pie();
  }
};
/* ETIQUETA: lo que va detrás de I'm, eso eres */
META.etiqueta = async p => {
  taller(p.tx, `<div class="yoen">${im('yo')}</div><div class="gafete"><small>${CURSO.etiqueta[0]}</small><b>${CURSO.etiqueta[1]} <span>______</span> ${CURSO.etiqueta[2] || ''}</b></div><div class="elige">${p.cosas.map(c => `<button data-c="${c}">${im(CARTA[c].img || c)}<b>${CARTA[c].t}</b>${leeH(CARTA[c].t, 'i')}</button>`).join('')}</div>`, 'teti', _('Toca las tres cosas, una por una, y mira en qué te conviertes.')); guia('etiqueta', () => $('.elige button:not(.h)')); const V = new Set();
  await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-c]'); if (!b || b.disabled) return; const c = b.dataset.c; V.add(c); $$('.elige button').forEach(x => x.disabled = true); $('.gafete span').textContent = CARTA[c].t; fx('sello'); await espera(250); const Y = $('.yoen'); Y.innerHTML = im('yo_' + c); fx('magia'); if (!CALMA) Y.animate([{ transform: 'rotate(-200deg) scale(.2)' }, { transform: 'none' }], { duration: 600, easing: 'cubic-bezier(.2,1.4,.4,1)' }); di(FR.soy(c).join(' = ')); b.classList.add('h'); await habla('yo', FR.soy(c)[0]); $$('.elige button').forEach(x => x.disabled = false); if (V.size === p.cosas.length) r(); }; }); $('.yoen').innerHTML = im('yo'); fx('magia'); $('.gafete span').textContent = '______'; di(_('Sin nada detrás, vuelves a ser tú.')); await pie();
};
/* VACÍO: silla, plato y chincheta esperan su respuesta */
META.vacio = async p => {
  let n = 0; for (const [w, ok, no, resp] of p.items) {
    const [ob, t, f, hz] = VAC[w]; taller(n ? `${t} ${f[0].toUpperCase() + f.slice(1)}.` : p.tx, `<div class="vac v-${w}">${im(ob)}<div class="cae"></div><b>${t}</b></div><div class="elige">${mezcla([ok, no]).map(c => `<button data-c="${c}">${c.startsWith('p_') ? lug(c) : im(c)}</button>`).join('')}</div>`, 'tvac', hz); guia('vacio', () => $(`.elige [data-c="${ok}"]`)); await habla('yo', t);
    await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-c]'); if (!b) return; if (b.dataset.c !== ok) { fx('mal'); b.classList.add('no'); di(`${t} ${_('No encaja: {0}.', f)}`); return; } $('.elige').onclick = null; $('.cae').innerHTML = ok.startsWith('p_') ? lug(ok) : im(ok); fx('sello'); di(`${t} → ${f}.`); await espera(300); const q = GENTE[ok] ? ok : CURSO.guia; await habla(q, resp); r(); }; }); n++; await pie(n < p.items.length ? _('Otra') : undefined);
  }
};
/* LIGA: FROM te une al lugar de donde saliste */
META.hilo = async p => {
  for (const [q, sitio, t, puerta] of p.items) {
    if (q === 'yo') { taller(_('Ahora tú. ¿De dónde eres?'), `<div class="paises">${PAISES.map(([e, s]) => `<button data-p="${e}">${s}</button>`).join('')}</div>`, 'tpai', _('Toca tu país.')); await new Promise(r => { $('.paises').onclick = v => { const b = v.target.closest('[data-p]'); if (b) { S.c = b.dataset.p; guarda(); fx('sello'); r(); } }; }); }
    const L = llena(sitio); taller(p.tx, `<div class="hilo"><svg aria-hidden="true"><path/></svg><div class="lugar">${puerta ? lug(puerta) : im('pin')}<b>${esc(L[0].toUpperCase() + L.slice(1))}</b></div><b class="fr0">${CURSO.liga}</b><button class="tira" aria-label="${_('Estirar y soltar')}">${im(q)}</button></div>`, 'thil', q === 'yo' ? _('Ahora estírate tú: arrástrate lejos y suelta.') : _('Arrastra al personaje lejos y suéltalo.')); guia('hilo', () => $('.tira'));
    const H = $('.hilo'), P = $('.tira'), path = $('path', H), F = $('.fr0'); let x = 0, y = 0, d = null, hecho; const pon = () => { P.style.transform = `translate(${x}px,${y}px)`; const h = H.getBoundingClientRect(), a = $('.lugar img, .lugar .lug').getBoundingClientRect(), b = P.getBoundingClientRect(), x1 = a.left + a.width / 2 - h.left, y1 = a.top + a.height * .3 - h.top, x2 = b.left + b.width / 2 - h.left, y2 = b.top + b.height * .72 - h.top, ds = Math.hypot(x2 - x1, y2 - y1), cy = Math.max(0, 60 - ds * .15); path.setAttribute('d', `M${x1} ${y1} Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + cy} ${x2} ${y2}`); path.style.strokeWidth = Math.max(3, 11 - ds / 45); F.style.left = (x1 + x2) / 2 + 'px'; F.style.top = (y1 + y2) / 2 + cy / 2 + 'px'; }; requestAnimationFrame(pon); { const i = $('.lugar img'); if (i) i.onload = pon; } $('img', P).onload = pon;
    await new Promise(r => { hecho = r; const vuelve = async () => { if (hecho === null) return; const x0 = x, y0 = y, t0 = performance.now(); fx('liga'); hecho = null; await new Promise(z => { const f = n => { const k = Math.min(1, (n - t0) / 700), e = Math.exp(-5 * k) * Math.cos(k * 18) * (1 - k); x = x0 * e; y = y0 * e; pon(); k < 1 ? requestAnimationFrame(f) : z(); }; requestAnimationFrame(f); }); r(); };
      P.onpointerdown = v => { d = [v.clientX - x, v.clientY - y]; P.setPointerCapture(v.pointerId); }; P.onpointermove = v => { if (!d || hecho === null) return; const m = H.getBoundingClientRect(); x = Math.max(-m.width * .15, Math.min(m.width * .16, v.clientX - d[0])); y = Math.max(-60, Math.min(40, v.clientY - d[1])); pon(); }; P.onpointerup = P.onpointercancel = () => { if (!d) return; d = null; if (Math.hypot(x, y) < 14) { x = H.clientWidth * .14; y = -34; pon(); setTimeout(vuelve, 260); } else vuelve(); }; P.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { x = 60; pon(); vuelve(); } }; });
    di(q === 'yo' ? _('Vayas donde vayas, la liga sigue ahí.') : _('La liga siempre vuelve a su lugar.')); await habla(q, t); await pie();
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
  taller(p.tx, `<div class="maq"><div class="cable">${im('claw')}</div><div class="premios">${p.cosas.map(c => `<button data-c="${c}">${im(c)}</button>`).join('')}</div><button class="ranura" id="mon">${im('coin')}<b>${CURSO.garra[1]}</b></button><p class="fg">${CURSO.garra[0]} <span>___</span><u></u></p></div>`, 'tgar', _('Toca lo que quieres agarrar.')); guia('garra', () => sel ? $('#mon') : $('.premios button:not(:disabled)')); let sel = null, n = 0, moneda = false, oc = false; const G = $('.cable'), F = $('.fg span'), U = $('.fg u');
  await new Promise(r => {
    const baja = async () => { oc = true; const c = sel, b = $(`.premios [data-c="${c}"]`), M = $('.maq').getBoundingClientRect(), k = b.getBoundingClientRect(); G.style.left = k.left + k.width / 2 - M.left + 'px'; fx('garra'); await espera(600); if (!moneda) { G.classList.add('medio'); await espera(400); G.classList.remove('medio'); fx('mal'); di(_('Sin moneda, la garra no baja.')); pideHaz(_('Ahora echa la moneda: toca «{0}».', CURSO.garra[1])); await habla(CURSO.modales, FR.sinp(c)[0]); oc = false; $('#mon').classList.add('late'); return; }
      G.classList.add('baja'); await espera(500); b.classList.add('sube'); G.classList.remove('baja'); fx('magia'); await espera(500); fx('ding'); di(_('¡Agarrado!')); await habla('yo', FR.quieroP(c)[0]); b.classList.remove('sube'); b.classList.add('h'); b.disabled = true; moneda = false; U.textContent = ''; F.textContent = '___'; sel = null; oc = false; if (++n >= 2) r(); else pideHaz(_('Otra vez: toca lo que quieres y luego la moneda.')); };
    $('.premios').onclick = v => { const b = v.target.closest('[data-c]'); if (!b || oc || b.disabled) return; sel = b.dataset.c; F.textContent = CARTA[sel].t; fx('toque'); baja(); }; $('#mon').onclick = () => { if (oc) return; if (!sel) { di(_('Primero toca lo que quieres.')); return; } $('#mon').classList.remove('late'); fx('moneda'); moneda = true; U.textContent = (CURSO.coma ?? ', ') + CURSO.garra[1]; baja(); };
  }); await pie();
};
/* PORTERO: DO no significa nada, solo abre la pregunta */
META.portero = async p => {
  for (const [id, q] of p.items) {
    const c = CARTA[id] ? CARTA[id].t : id; taller(p.tx, `<div class="tim"><button id="tb" aria-label="Llamar al portero">${im('portero')}</button><p class="ft"><span></span><b>You want ${c}</b><i>.</i></p></div>`, 'ttim', 'Toca al portero para convertirla en pregunta.'); di('Así es una afirmación.'); guia('portero', () => $('#tb')); await habla('yo', `You want ${c}.`); await clic('#tb'); fx('ding'); $('.tim').classList.add('on'); $('.ft span').textContent = 'Do '; $('.ft b').textContent = `you want ${c}`; $('.ft i').textContent = '?'; di('Se paró delante: ya es una pregunta.'); await espera(400); await habla('yo', `Do you want ${c}?`); escenario({ f: 'mesa', q }); await habla(q, 'Yes, please.'); await pie(); escenario({ f: 'barra', q: 'dot' });
  }
};

/* ── LAS DE LA SEGUNDA TANDA ── */
/* RELOJ: se gira la aguja y la frase cambia con ella */
META.reloj = async p => {
  const cara = h => `<div class="relojote"><svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="56" class="ca"/>${Array.from({ length: 12 }, (_, i) => { const a = (i + 1) * Math.PI / 6; return `<text x="${(43 * Math.sin(a)).toFixed(1)}" y="${(5 - 43 * Math.cos(a)).toFixed(1)}">${i + 1}</text>`; }).join('')}<path d="M0 6V-46" class="mi"/><g class="ho"><path d="M0 7V-28"/><circle cy="-28" r="7.5"/></g><circle r="4.5"/></svg></div><p class="ft hora_"></p>`;
  for (const [n, meta] of p.horas.entries()) {
    let h = n ? p.horas[n - 1] : 12, d = false; taller(n ? p.txs?.[n] || p.tx : p.tx, cara(h), 'trel', _('Gira la aguja roja hasta el {0}.', meta)); const R = $('.relojote'), G = $('.ho', R), F = $('.hora_'), pinta = () => { G.style.rotate = h * 30 + 'deg'; F.textContent = FR.hora(h)[0]; }; pinta(); guia('reloj', () => R);
    await new Promise(r => { const mueve = v => { const b = R.getBoundingClientRect(), a = Math.atan2(v.clientX - b.left - b.width / 2, b.top + b.height / 2 - v.clientY) * 180 / Math.PI, k = Math.round(((a + 360) % 360) / 30) || 12; if (k !== h) { h = k; fx('tic1'); pinta(); } };
      R.onpointerdown = v => { d = true; R.setPointerCapture(v.pointerId); mueve(v); }; R.onpointermove = v => d && mueve(v); R.onpointerup = R.onpointercancel = async () => { if (!d) return; d = false; di(FR.hora(h)[1]); if (h === meta) { R.onpointerdown = null; fx('ding'); G.classList.add('ok'); await habla('yo', FR.hora(h)[0]); r(); } else habla('yo', FR.hora(h)[0]); }; });
    await pie(n < p.horas.length - 1 ? _('Otra') : undefined);
  }
};
/* TELÓN: lo que va detrás de THERE'S (o HAY), aparece */
META.telon = async p => {
  taller(p.tx, `<div class="telon"><div class="tz"></div><i class="ti"></i><i class="td"></i><b>${CURSO.hay}</b></div><p class="ft">${CURSO.hay} <span>______</span></p><div class="elige">${p.cosas.map(c => `<button data-c="${c}">${im(CARTA[c].img || c)}<b>${CARTA[c].t}</b></button>`).join('')}</div>`, 'ttel', _('Toca las tres cosas y mira qué aparece detrás del telón.')); guia('telon', () => $('.elige button:not(.h)')); const V = new Set(), T = $('.telon');
  await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-c]'); if (!b || b.disabled) return; const c = b.dataset.c; $$('.elige button').forEach(x => x.disabled = true); T.classList.remove('abre'); fx('carta'); await espera(V.size ? 420 : 60); V.add(c); $('.tz').innerHTML = im(CARTA[c].img || c); $('.ttel .ft span').textContent = CARTA[c].t; T.classList.add('abre'); fx('magia'); di(FR.hay(c)[1]); b.classList.add('h'); await habla('yo', FR.hay(c)[0]); $$('.elige button').forEach(x => x.disabled = false); if (V.size === p.cosas.length) r(); }; }); await pie();
};
/* IMÁN: MY y YOUR jalan la cosa hacia su dueño */
META.iman = async p => {
  for (const [n, [c, q, L]] of p.items.entries()) {
    taller(n ? p.tx2 || p.tx : p.tx, `<div class="iman">${im('yo', 'iz')}${im(q, 'de')}<div class="co">${im(CARTA[c].img || c)}</div></div><p class="ft">${FR.dequien(L[0], c)[0]}</p><div class="elige">${L.map(k => `<button data-k="${k}" class="gran_"><b>${CARTA[k].t}</b></button>`).join('')}</div>`, 'tima', _('Toca las dos palabras y mira hacia dónde se va la cosa.')); $('.tima .ft').textContent = '…'; guia('iman', () => $('.elige button:not(.h)')); const V = new Set();
    await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-k]'); if (!b || b.disabled) return; const k = b.dataset.k; $$('.elige button').forEach(x => x.disabled = true); V.add(k); $('.co').className = 'co ' + (k === L[0] ? 'aiz' : 'ade'); fx('garra'); $('.tima .ft').textContent = FR.dequien(k, c)[0]; di(FR.dequien(k, c)[1]); b.classList.add('h'); await espera(420); fx('sello'); await habla('yo', FR.dequien(k, c)[0]); $$('.elige button').forEach(x => x.disabled = false); if (V.size === 2) r(); }; }); await pie(n < p.items.length - 1 ? _('Otra') : undefined);
  }
};
/* DENTRO, ENCIMA, DEBAJO */
META.caja = async p => {
  taller(p.tx, `<div class="encaja">${im(p.cosa, 'cc')}${im(p.mueble, 'mm')}</div><p class="ft">…</p><div class="elige">${CURSO.preps.map(k => `<button data-k="${k[0]}" class="gran_"><b>${k[1]}</b></button>`).join('')}</div>`, 'tcaj', _('Toca las tres palabras y mira dónde se pone.')); guia('caja', () => $('.elige button:not(.h)')); const V = new Set();
  await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-k]'); if (!b || b.disabled) return; const k = b.dataset.k; $$('.elige button').forEach(x => x.disabled = true); V.add(k); $('.encaja').className = 'encaja p-' + k; fx('liga'); const F = FR.donde(k, p.cosa, p.mueble); $('.tcaj .ft').textContent = F[0]; di(F[1]); b.classList.add('h'); await espera(350); await habla('yo', F[0]); $$('.elige button').forEach(x => x.disabled = false); if (V.size === 3) r(); }; }); await pie();
};
/* DOS PERCHAS: cada nombre cuelga siempre de la misma (UN o UNA) */
META.genero = async p => {
  taller(p.tx, `<div class="perchas">${(p.per || CURSO.perchas || [['un', 'UN'], ['una', 'UNA']]).map(([g, l]) => `<div data-g="${g}"><b>${l}</b>${leeH(l, 'i')}<span></span></div>`).join('')}</div><div class="cuelga"></div>`, 'tgen', p.hz || _('Toca la percha que le toca a cada cosa.')); let n = 0; guia('genero', nueva => nueva ? $(`.perchas [data-g="${(CARTA[p.cosas[n]] || p.cosas[n])?.g}"]`) : null);
  for (const c of p.cosas) {
    const C = CARTA[c] || c, pelada = C.t.replace(/^une? |^una? /, ''); $('.cuelga').innerHTML = `${im(C.img || c)}<b>${pelada}</b>${leeH(pelada, 'i')}`; if (!CALMA) $('.cuelga').animate([{ transform: 'translateY(30px)', opacity: 0 }, { transform: 'none', opacity: 1 }], 260); window.RESP = `.perchas [data-g="${C.g}"]`;
    await new Promise(r => { $('.perchas').onclick = v => { const b = v.target.closest('[data-g]'); if (!b) return; if (b.dataset.g !== C.g) { fx('mal'); if (!CALMA) b.animate([0, -7, 7, 0].map(x => ({ transform: `translateX(${x}px)` })), 240); di(C.avisa || CURSO.avisa || _('Mira cómo termina la palabra: -o suele ir con UN y -a con UNA.')); return; } $('.perchas').onclick = null; $('span', b).insertAdjacentHTML('beforeend', im(C.img || c)); $('.cuelga').innerHTML = ''; fx('sello'); const f = C.r || FR.un(c); di(f.join(' = ')); habla('yo', f[0]).then(r); }; }); n++;
  }
  window.RESP = ''; await pie();
};
/* LA CUESTA: en español, preguntar es decir lo mismo cuesta arriba */
META.subida = async p => {
  for (const [q, a, b, resp] of p.items) {
    const W = a.split(' '); taller(p.tx, `<div class="cuesta">${W.map((w, i) => `<b style="--i:${i / Math.max(1, W.length - 1)}">${w}</b>`).join(' ')}</div><button class="gr" id="cam">${p.bt || _('Subir la voz al final')}</button>`, 'tcue', p.hz || _('Toca el botón y escucha la diferencia.')); guia('subida', () => $('#cam')); await habla('yo', a + (CURSO.punto || '.'));
    await clic('#cam'); $('#cam').disabled = true; $('.cuesta').classList.add('sube'); fx('liga'); await espera(300); const B = $$('.cuesta b'), pg = (CURSO.sube || (t => `¿${t}?`))(a), Q = llena(pg).split(' '); B[0].textContent = Q[0]; B[0].style.textTransform = 'none'; Q.slice(1).forEach((w, i) => { if (B[i + 1]) B[i + 1].textContent = w; else $('.cuesta').insertAdjacentHTML('beforeend', ` <b class="nace" style="--i:1">${w}</b>`); }); di([lee_(pg), b].filter(Boolean).join(' = ')); await habla('yo', pg); await habla(q, resp); $('#cam').remove(); await pie();
  }
};
/* TATUAJE y PEGATINA: SER se queda, ESTAR se cae con el agua */
META.tatuaje = async p => {
  taller(p.tx, `<div class="piel">${im(p.q)}<div class="mar_"></div></div><p class="ft">…</p><div class="elige"><button data-k="ser" class="gran_ tat"><b>${p.ops[0]}</b><small>${_('tatuaje')}</small></button><button data-k="estar" class="gran_ peg"><b>${p.ops[1]}</b><small>${_('pegatina')}</small></button></div>`, 'ttat', _('¿Tatuaje o pegatina? Toca dónde va cada frase.')); let k0; guia('tatuaje', nueva => nueva ? $(`[data-k="${k0}"]`) : null);
  for (const [k, resto, t, es] of p.items) {
    k0 = k; window.RESP = `.elige [data-k="${k}"]`; $('.ttat .ft').textContent = '___ ' + resto; $('.pista').innerHTML = '&nbsp;'; $('.elige').style.opacity = 1;
    await new Promise(r => { $('.elige').onclick = async v => { const b = v.target.closest('[data-k]'); if (!b) return; if (b.dataset.k !== k) { fx('mal'); di(k === 'ser' ? _('Eso no se quita con agua: es parte de quién es. Tatuaje.') : _('Eso cambia: hoy sí, mañana quién sabe. Pegatina.')); return; } $('.elige').onclick = null; $('.ttat .ft').textContent = t; $('.mar_').insertAdjacentHTML('beforeend', `<i class="${k}">${t}</i>`); fx('sello'); di(es); await habla(p.q, t); r(); }; });
  }
  window.RESP = ''; $('.elige').innerHTML = `<button class="gr" id="agua">${_('Echarle agua')}</button>`; pideHaz(_('Toca el botón: a ver qué se queda.')); await clic('#agua'); $('.elige').innerHTML = ''; fx('viento'); $('.piel').classList.add('moja'); await espera(900); di(_('ESTAR se fue con el agua. SER sigue ahí.')); await pie();
};
/* FANTASMAS: en francés, muchas letras del final se ven pero no suenan. Se apaga la luz y se van volando */
META.mudas = async p => {
  for (const [i, [w, suena, son, es]] of p.items.entries()) {
    const L = [...w]; taller(i ? p.tx2 || p.tx : p.tx, `<div class="mudas">${L.map((c, k) => `<b class="${k >= suena ? 'mu' : ''}" style="--i:${k}">${c}</b>`).join('')}</div>`, 'tmud', _('Toca las letras del final que sobran.')); guia('mudas', () => $('.mudas .mu:not(.va)')); let q = L.length - suena;
    await new Promise(r => { $('.mudas').onclick = v => { const b = v.target.closest('b'); if (!b || b.classList.contains('va')) return; if (!b.classList.contains('mu')) { fx('toque'); di(_('Esa sí suena. Mira las del final.')); if (!CALMA) b.animate([0, -5, 5, 0].map(x => ({ transform: `translateX(${x}px)` })), 220); return; } b.classList.add('va'); fx('uh'); if (!--q) r(); }; });
    di(`${w} → «${son}» = ${es}`); await habla('yo', w + '.'); await pie(i < p.items.length - 1 ? _('Otra') : undefined);
  }
};
/* PIEZAS DE KANA: cada dibujito es una sílaba. Se ponen en orden y aparece la cosa */
META.kana = async p => {
  for (const [i, [w, img, es]] of p.items.entries()) {
    const K = w.match(/[^ゃゅょっ][ゃゅょ]?|っ/g), M = mezcla(K.map((k, j) => [k, j])); let n = 0;
    taller(i ? p.tx2 || p.tx : p.tx, `<div class="kana"><div class="kv">${im(img)}</div><div class="kr">${K.map(() => '<b></b>').join('')}</div><div class="kf">${M.map(([k, j]) => `<button data-j="${j}"><b>${k}</b><i>${lee_(k)}</i></button>`).join('')}</div></div>`, 'tkan', _('Forma «{0}»: toca las sílabas en orden.', lee_(w))); guia('kana', () => $(`.kf [data-j="${n}"]`)); window.RESP = '.kf [data-j="0"]';
    await new Promise(r => { $('.kf').onclick = async v => { const b = v.target.closest('[data-j]'); if (!b || b.disabled) return; const k = K[n]; if (b.querySelector('b').textContent !== k) { fx('mal'); habla('yo', b.querySelector('b').textContent); di(_('Esa suena «{0}». Busca «{1}».', b.querySelector('i').textContent, lee_(k))); return; } b.disabled = true; b.classList.add('h'); $$('.kr b')[n].textContent = k; fx('sello'); n++; window.RESP = n < K.length ? `.kf [data-j="${n}"]` : ''; if (n === K.length) r(); else habla('yo', k); }; });
    window.RESP = ''; $('.kv').classList.add('sale'); fx('magia'); di(`${w} · ${lee_(w)} = ${es}`); await habla('yo', w + '。'); await pie(i < p.items.length - 1 ? _('Otra') : undefined);
  }
};
/* EL FOCO: は ilumina de qué (o de quién) se habla. Lo demás sale al escenario después */
META.foco = async p => {
  taller(p.tx, `<div class="foco"><div class="haz_"></div>${p.items.map(([c], i) => `<button data-i="${i}">${im(CARTA[c]?.img || c)}</button>`).join('')}</div><p class="ft">___ <span class="ha">は</span> …</p>`, 'tfoc', _('Toca a cada uno para ponerle el foco.')); const V = new Set(); guia('foco', () => $('.foco button:not(.h)'));
  await new Promise(r => { let oc = false; $('.foco').onclick = async v => { const b = v.target.closest('[data-i]'); if (!b || oc) return; oc = true; const [, t, es, q] = p.items[b.dataset.i], h = $('.foco').getBoundingClientRect(), k = b.getBoundingClientRect(); $('.foco').style.setProperty('--x', k.left + k.width / 2 - h.left + 'px'); $('.foco').classList.add('on'); $$('.foco button').forEach(x => x.classList.toggle('luz', x === b)); fx('ding'); $('.tfoc .ft').innerHTML = `${esc(t).replace(' は ', ' <span class="ha">は</span> ')}${leeH(t, 'i')}`; di(es); await habla(q || 'yo', t); b.classList.add('h'); V.add(b.dataset.i); oc = false; if (V.size === p.items.length) r(); }; }); await pie();
};
