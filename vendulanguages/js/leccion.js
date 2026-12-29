/* ── LA LECCIÓN: enseñar antes de pedir ──
   Cada clase va en partes cortas (cursos/xx/guion.js) y cada parte sigue el mismo orden, para que nadie se pierda:
     parte → aprende (palabras y frases, una por una) → explica (cómo se arma) → practica (sin prisa y diciendo el porqué) → la historia, donde se usa.
   Al final de la clase, repaso; al empezar la siguiente, un calentamiento con lo de la anterior. Lo que se falla vuelve a salir.
   Código de color: papel claro = se aprende; pantalla oscura = pasa la historia.
     aprende   {w: [[carta o texto, significado, nota, [ejemplo, traducción], dibujo o «#7»]]}   (si es una carta, 0 usa lo que ya dice la carta)
     explica   {t: título, d: explicación, f: [[trozo, qué es, color]], e: [[ejemplo, traducción]], ojo}
     practica  {r: [['h', 'frase con ___', traducción, la buena, [malas], por qué] · ['o', frase, traducción, por qué] · ['q', pregunta, la buena, [malas], por qué] · ['e', frase, traducción, [otras traducciones]]]} */
const pel = t => String(t).toLowerCase().replace(/[’`]/g, "'").replace(/[^\p{L}\p{M}ー' -]/gu, '').trim();
const trozos = t => llena(t).replace(/\u00a0/g, ' ').split(/\s+/).map(w => [w, pel(w)]).filter(x => x[1]);
const conoce = w => !!DOM['t:' + pel(w)] || pel(w) === pel(S.n) || pel(w) === pel(S.c), conocida = t => trozos(t).forEach(([, k]) => { if (!DOM['t:' + k]) aprendio('t:' + k); });
/* [lo que se dice, lo que significa, nota, ejemplo, dibujo, id de carta] */
const ficha = w => { const [a, es, n, ej, g] = w, c = CARTA[a]; return { t: c ? c.t : a, es: es || c?.es || '', n: n || '', ej, g: g || c?.img || '', lug: c?.k === 'P' && !g, id: c ? a : '' }; };
const dibu = f => f.g ? f.g[0] === '#' ? `<strong class="cifra">${f.g.slice(1)}</strong>` : f.lug || f.g.startsWith('p_') ? lug(f.g) : im(f.g) : '';
/* quien te enseña en cada curso: sale junto a lo que no se puede dibujar */
const profe_ = (cl = '') => `<span class="guia ${cl}">${im(CURSO.profes[+(window.PASO?.[0] > 3)])}</span>`;
/* las voces están grabadas sin tu nombre y con espacios normales */
const crudo = t => String(t).replaceAll('\u00a0', ' ').replace(new RegExp(`(?<!\\p{L})${String(S.n || '').replace(/[^\p{L}\p{N} ]/gu, '.') || '\\{N\\}'}(?!\\p{L})`, 'gu'), '{N}');
const di_ = (t, lento) => habla('yo', crudo(t), lento);
let RAYA = 0;
const lamina = (tit, cuerpo, pieH, n = 0, de = 0) => { $('#app').classList.add('estudio'); globo(''); narra(''); verTicket(); const p = window.PARTE, P = panel(`<header class="lh"><small>${tit}${p ? ' · ' + esc(p.n) : ''}</small>${de ? `<span class="puntos" aria-label="${n + 1}/${de}">${Array.from({ length: de }, (_, i) => `<i class="${i < n ? 'h' : i === n ? 'a' : ''}"></i>`).join('')}</span>` : ''}</header><div class="lc">${cuerpo}</div><footer class="lp">${pieH}</footer>`, 'leccion'); /* si no cabe, una flecha avisa de que hay más abajo */
  const l = $('.lc'), mira = () => l.classList.toggle('mas', l.scrollHeight - l.clientHeight - l.scrollTop > 24); mira(); l.onscroll = mira; return P; };
const cierraHoja = () => { calla(); $('#app').classList.remove('estudio'); panel(''); };
const sonido = (t, extra = '') => `<span class="suenan"><button class="rson" data-s="${esc(t)}" aria-label="${_('Escuchar')}">${ic('son')}${extra}</button><button class="rson l" data-l="${esc(t)}" aria-label="${_('Escuchar despacio')}">${ic('lento')}<b>${_('Lento')}</b></button></span>`;
document.addEventListener('click', v => { const b = v.target.closest?.('[data-s],[data-l]'); if (!b || b.dataset.s === undefined && b.dataset.l === undefined || !b.closest('.leccion,.xmodal')) return; v.stopPropagation(); di_(b.dataset.s ?? b.dataset.l, b.dataset.l !== undefined); });
const ejemplo = ([t, es]) => `<button class="ejem" data-s="${esc(llena(t))}">${ic('son')}<span><b>${esc(llena(t))}</b>${leeH(llena(t), 'i')}<small>${esc(llena(es))}</small></span></button>`;

/* ── EL TELÓN: entre parte y parte. Nada de listas: una frase, los banderines de lo que llevas y un cordón que abre el telón ── */
JUEGO.parte = async p => {
  window.PARTE = p; const id = VIAJE, c = CLASES(S.x, S)[window.PASO[0]], L = c.partes, i = p.i - 1, x = L[i]; Musica.valle(1); if (i) fx('bien'); quitaPeli(); const tx = i ? _('Abrir la parte {0}', p.i) : _('Abrir el telón'); reparto([prof_()]);
  tabla(`${_('Clase {0}', c.id)} · ${esc(c.sub)}`, i ? `<em>${_('¡Parte {0} lista!', i)}</em>` : '', `<div class="telo3"><i></i><i></i></div><div class="bande" aria-label="${p.i}/${p.de}">${L.map((y, j) => `<i class="${j < i ? 'h' : j === i ? 'a' : ''}">${j < i ? ic('ok') : j + 1}</i>`).join('')}</div><div class="anun"><small>${_('Vas a practicar')}</small><b>${esc(x.n)}</b><span>${esc(llena(x.por))}</span></div><button class="cord" id="va" aria-label="${tx}"><i></i></button>`, _('Jala el cordón: se abre el telón.'), 'tel');
  $('#pan .lh small').textContent = `${_('Clase {0}', c.id)} · ${c.sub}`; if (i) $('#pan .lp').insertAdjacentHTML('beforeend', `<button class="tx" id="desc">${_('Descansar: seguiré justo aquí')}</button>`); window.RESP = '#va'; if (!i) bot_($('.anun'), [{ transform: 'translateY(-160%)' }, { transform: 'none' }], { duration: 700 });
  const sale = await Promise.race([new Promise(r => jala($('#va'), () => r(0))), ...(i ? [clic('#desc').then(() => 1)] : [])]); window.RESP = ''; Musica.valle(0); if (id !== VIAJE) await new Promise(() => { });
  if (sale) { cierraHoja(); portada('ruta'); await new Promise(() => { }); } $('.tt').classList.add('abre_'); fx('viento'); fx('magia'); await espera(CALMA ? 100 : 1050); if (id !== VIAJE) await new Promise(() => { }); cierraHoja();
};

/* ── APRENDE: la palabra cuelga; la jalas, cae y se cumple: aparece la cosa o la actúan. Primero se ve, después se lee ── */
JUEGO.aprende = async p => {
  const F = p.w.map(ficha), id = VIAJE; Musica.valle(1); reparto([prof_(), 'yo']); let i = 0;
  while (i < F.length) {
    const f = F[i], ult = i === F.length - 1, t = llena(f.t); tabla(p.t || (F.some(x => /\s/.test(x.t)) && F.length < 5 && F.every(x => /[\s!?。]/.test(x.t)) ? _('Frases nuevas') : _('Palabras nuevas')), '', `<div class="mes_">${persona(prof_())}</div><button class="col3" style="--l:${largo([[f.t]]).toFixed(1)}"><i></i>${blo([f.t, 'pvqnx'[i % 5]])}</button>`, i ? _('Jala la siguiente.') : _('Jala la palabra y mira qué pasa.'), 'apr', i, F.length);
    const C = $('.col3'), M = $('.mes_'); bot_(C, [{ transform: 'translateY(-110%)' }, { transform: 'none' }], { duration: 560 }); window.RESP = '.col3'; await new Promise(r => jala(C, r)); if (id !== VIAJE) await new Promise(() => { });
    window.RESP = ''; hazT(''); fx('garra'); C.disabled = true; C.classList.add('cor'); const P = $('.per', M); cara(P, 1);
    /* cae de verdad: hasta el suelo, se aplasta, y la palabra vuelve arriba mientras abajo se cumple */
    if (!CALMA) { const y = M.getBoundingClientRect().bottom - C.getBoundingClientRect().bottom; bot_(P, [{ transform: 'none' }, { transform: 'translateX(-34%) rotate(-7deg)' }, { transform: 'translateX(-34%)' }], { duration: 340, fill: 'forwards' }); await C.animate([{ translate: '0 0' }, { translate: `0 ${y}px` }], { duration: 330, easing: 'cubic-bezier(.5,0,1,.7)', fill: 'forwards' }).finished.catch(() => { }); fx('sello'); zumba(25); polvo($('.blo', C), 14); await C.animate([{ translate: `0 ${y}px`, scale: '1 1' }, { translate: `0 ${y + 12}px`, scale: '1.25 .55' }, { translate: `0 ${y}px`, scale: '1 1' }], { duration: 210 }).finished.catch(() => { }); if (id !== VIAJE || !C.isConnected) await new Promise(() => { }); } else fx('sello');
    C.getAnimations().forEach(a => a.cancel()); viaja([C], () => C.classList.add('cay')); const otra = mimica(M, f); conocida(f.t); if (f.id && !DOM['v:' + f.id]) aprendio('v:' + f.id); await Promise.race([di_(t), espera(2600)]); if (id !== VIAJE) await new Promise(() => { }); if (!C.isConnected) return;
    const D = $('#pan .dic'); D.innerHTML = `<p class="sig_">${esc(llena(f.es))}</p>${f.n ? `<p class="nt_">${esc(llena(f.n))}</p>` : ''}${f.ej ? ejemplo(f.ej) : ''}`; bot_(D, [{ transform: 'scale(.7)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300 }); fx('ding');
    M.insertAdjacentHTML('afterend', `<div class="son3">${sonido(t)}</div>`); M.onclick = () => { otra(); di_(t); };
    $('#pan .lp').innerHTML = `${i ? `<button class="tx2" id="atr">${_('Atrás')}</button>` : ''}<button class="gr" id="va">${ult ? _('Practicarlas') : _('Siguiente')}</button>`; if (f.ej) conocida(f.ej[0]);
    const d = await Promise.race([clic('#va').then(() => 1), ...(i ? [clic('#atr').then(() => -1)] : [])]); if (id !== VIAJE) await new Promise(() => { }); i += d;
  }
  /* se comprueba al momento: oír y reconocer; luego, juntar cada una con lo suyo */
  const otros = (f, k) => mezcla([...new Set(F.filter(x => x.es !== f.es).map(x => x.es))]).slice(0, k), M = mezcla(F);
  if (F.length > 1) await ejercita([...M.slice(0, Math.min(F.length, 3)).map((f, i) => i % 2 && F.length > 2 ? ['s', f, F.filter(x => x !== f && x.es !== f.es)] : ['e', f.t, f.es, otros(f, 2), f]), ...(F.length > 3 ? [['p', M.slice(0, 5)]] : M.slice(0, 1).map(f => ['s', f, F.filter(x => x !== f)]))], _('Reconócelas'));
  Musica.valle(0); cierraHoja();
};

/* ── EXPLICA: una sola idea por pantalla, con la frase desarmada. Queda guardada en el cuaderno ── */
const cartel_ = p => `<article class="expl"><h2>${esc(p.t)}</h2><p class="ed">${esc(llena(p.d))}</p>${p.f ? `<div class="arma_">${p.f.map(([a, b, c]) => `<div class="c-${c || 'x'}"><b>${esc(llena(a))}</b>${leeH(llena(a), 'i')}<span>${esc(llena(b))}</span></div>`).join('')}</div>` : ''}${p.e ? `<small class="rot">${_('Tócalas para oírlas')}</small><div class="ejes">${p.e.map(ejemplo).join('')}</div>` : ''}${p.ojo ? `<p class="ojo"><b>${_('Ojo')}</b> ${esc(llena(p.ojo))}</p>` : ''}</article>`;
JUEGO.explica = async p => { const id = VIAJE; Musica.valle(1); if (p.v) { aprendio('x:' + p.id); (p.e || []).forEach(e => conocida(e[0])); await teatro(p); if (id !== VIAJE) await new Promise(() => { }); Musica.valle(0); return cierraHoja(); } lamina(_('Cómo funciona'), cartel_(p), `<button class="gr" id="va">${_('Entendido')}</button>`); aprendio('x:' + p.id); (p.e || []).forEach(e => conocida(e[0])); if (p.e) di_(llena(p.e[0][0])); await clic('#va'); if (id !== VIAJE) await new Promise(() => { }); Musica.valle(0); cierraHoja(); };

/* ── PRACTICA: siempre dice por qué. Lo que se falla vuelve a salir al final. Todo cuelga, se arrastra o se engancha; lo que está mal se cae solo ── */
const opcion = (t, i, f) => `<button data-i="${i}" class="op_ ${f ? 'cong' : ''}">${f ? `<span class="omi">${im(f)}</span>` : ''}<span><b>${esc(llena(t))}</b>${leeH(llena(t), 'i')}</span></button>`;
/* el dibujo de un significado, si lo tiene: así las opciones son cosas y no renglones */
const cosaDe = (c, es) => { for (const x of CLASES(S.x, S).slice(0, c)) for (const p of x.pasos) if (p.k === 'aprende') for (const w of p.w) { const f = ficha(w); if (f.es === es && f.g && f.g[0] !== '#' && !f.lug && !f.g.startsWith('p_')) return f.g; } return ''; };
const letreros = (O, f = [], cl = '') => `<div class="ops_ ${cl} ${f.length && f.every(Boolean) ? 'fotos' : ''}">${O.map((o, i) => opcion(o, i, f.every(Boolean) && f[i])).join('')}</div>`, testigo = () => `<div class="tes">${persona(prof_())}</div>`;
/* lo que hay que decir, con la orden delante: sin ella solo se veía una frase suelta y no se entendía qué hacer */
const dilo_ = es => `<small class="dilo">${_('Dilo en inglés')}</small>${esc(llena(es))}`;
const EJ = {
  /* oír y reconocer el significado */
  e([, t, es, no]) { const O = mezcla([es, ...no]), G = O.map(o => cosaDe(window.PASO[0] + 1, o)); di_(llena(t)); return { q: _('¿Qué significa?'), h: `<div class="oye_">${sonido(llena(t))}<b class="tapada">${esc(llena(t))}</b>${leeH(llena(t))}</div>${letreros(O, G)}${G.every(Boolean) ? '' : testigo()}`, ok: O.indexOf(es), fin: [t, es], n: O.length }; },
  /* del significado a la palabra: se actúa otra vez y hay que nombrarlo */
  s([, f, otros]) { const O = mezcla([f, ...mezcla(otros).slice(0, 2)]); return { q: _('¿Cómo se dice «{0}»?', f.es), h: `<div class="mes_"></div>${letreros(O.map(o => o.t))}`, ok: O.indexOf(f), fin: [f.t, f.es], mim: f }; },
  /* el hueco: la pieza se arrastra a su sitio */
  h([, t, es, ok, no, por]) { const O = mezcla([ok, ...no]), P = llena(t).split('___'); return { q: dilo_(es), h: `${testigo()}<p class="hue_"><span>${esc(P[0])}</span><i id="hu" class="hoyo">&nbsp;</i><span>${esc(P[1] || '')}</span></p><div class="ops_ piez" style="--l:${largo(O.map(o => [o])).toFixed(1)}">${O.map((o, i) => blo([o, 'pvqnx'[i % 5]], `data-i="${i}"`, 'button')).join('')}</div>`, ok: O.indexOf(ok), fin: [conHueco(t, ok), es], por, pon: ok, hz: _('Arrastra al hueco la que falta.') }; },
  /* una pregunta sobre lo que se acaba de explicar */
  q([, q, ok, no, por]) { const O = mezcla([ok, ...no]); return { q: esc(llena(q)), h: `${testigo()}${letreros(O)}`, ok: O.indexOf(ok), por }; }
};
const bien_ = e => { fx('bien'); if (e) { polvo(e, 12); salto(e); } const P = $('.tes .per'); if (P) anima(P, 'j') || salto(P); }, mal_ = () => { fx('mal'); const P = $('.tes .per'); if (P) anima(P, 'n') || niega(P); };
async function ejercita(L, tit, salta) {
  const cola = L.map(e => [e, 0]), de = L.length; let n = 0; const id = VIAJE; let fallas = 0; reparto([prof_()]);
  while (cola.length) {
    const [e, vez] = cola.shift(); let mal = 0; const cab = vez ? _('Una vez más') : tit, sal = salta && !n ? `<button class="tx" id="sal_">${_('Saltar el calentamiento')}</button>` : '';
    if (e[0] === 'o' || e[0] === 'p') mal = await (e[0] === 'o' ? ordena : pares)(e, cab, Math.min(n, de - 1), de);
    else {
      const x = EJ[e[0]](e); tabla(cab, x.q, x.h, x.hz || (e[0] === 'e' ? _('Escucha y jala la que es.') : _('Jala la que es.')), 'prax k-' + e[0], Math.min(n, de - 1), de); if (sal) $('#pan .lp').insertAdjacentHTML('beforeend', sal); window.RESP = `.ops_ [data-i="${x.ok}"]`; let fuera = 0; if (x.mim) mimica($('.mes_'), x.mim);
      const S_ = $('#sal_'), espS = S_ ? new Promise(r => { S_.onclick = () => { fuera = 1; r(); }; }) : new Promise(() => { }); let B = null;
      await Promise.race([espS, new Promise(r => { $$('.ops_ [data-i]').forEach(b => { const elige = () => {
        if (b.disabled || B) return; if (+b.dataset.i !== x.ok) { mal++; mal_(); b.disabled = true; b.classList.add('no'); $('.lp').innerHTML = `<p class="fb no" aria-live="polite">${x.por ? esc(llena(x.por)) : e[0] === 'e' ? _('Esa no. Escúchala otra vez.') : _('Esa no. Prueba con otra.')}</p>`; if (e[0] === 'e') di_(llena(e[1])); return; } B = b; r(); };
        mano_(b, e[0] === 'h' ? { toca: elige, suelta: (X, Y, dx, dy) => { if (dentroDe(X, Y, $('.hue_'), 26) || dy < -70) elige(); return false; } } : { eje: 'y', toca: elige, mueve: (X, Y, dx, dy) => { b.style.translate = `0 ${Math.max(0, Math.min(46, dy))}px`; return true; }, suelta: (X, Y, dx, dy) => { if (dy > 16) elige(); return false; } }); }); })]); window.RESP = ''; if (id !== VIAJE) await new Promise(() => { }); if (fuera) return;
      if (x.pon) { const H = $('#hu'), a = B.getBoundingClientRect(), z = H.getBoundingClientRect(); fx('carta'); if (!CALMA) await B.animate([{ transform: 'none' }, { transform: `translate(${z.left + z.width / 2 - a.left - a.width / 2}px,${z.top + z.height / 2 - a.top - a.height / 2}px) scale(.9)` }], { duration: 240, easing: 'ease-in' }).finished.catch(() => { }); B.classList.add('fue'); H.textContent = llena(x.pon); H.className = 'ya'; bien_($('.hue_')); } else { B.classList.add('si'); bien_(B); } $('.ops_').classList.add('listo'); $('.oye_')?.classList.add('ve'); $$('.ops_ [data-i]').forEach(b => { b.disabled = true; }); await dale(x.fin, x.por);
    }
    if (id !== VIAJE) await new Promise(() => { }); const cl = e[0] === 'e' ? e[1] : e[0] === 's' ? e[1].t : ''; if (cl) { if (mal) DOM['w:' + cl] = 3; else if (DOM['w:' + cl]) DOM['w:' + cl]--; aprendio('hechos'); }
    if (mal) fallas++; if (mal && vez < 1) cola.push([e, vez + 1]); n++;
  }
  return fallas;
}
/* la respuesta buena, dicha y explicada: abajo, siempre en el mismo sitio */
async function dale(fin, por) { $('.lp').innerHTML = `<div class="fb si"><b>${ic('ok')}${azar([_('¡Eso es!'), _('¡Bien!'), _('Correcto.')])}</b>${fin ? `<p><q>${esc(llena(fin[0]))}</q> ${lee_(llena(fin[0])) ? `<i>${esc(lee_(llena(fin[0])))}</i> ` : ''}= ${esc(llena(fin[1]))}</p>` : ''}${por ? `<p>${esc(llena(por))}</p>` : ''}</div><button class="gr" id="va">${_('Seguir')}</button>`; if (fin) di_(llena(fin[0])); await clic('#va'); calla(); }
/* poner las palabras en orden: son vagones, y con el último el tren se va */
async function ordena([, t, es, por], cab, n, de) {
  const W = llena(t).replace(/\u00a0/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)), pon = w => w.replace(/[.!?。？！、,;:¿¡«»]+/gu, ''), T = W.map(pon), M = mezcla(T.map((w, i) => i)); let k = 0, mal = 0;
  tabla(cab, dilo_(es), `<div class="raya_ via" style="--l:${(largo(T.map(w => [w])) - T.length * .8 + 4.2).toFixed(1)}"><div class="vag"><span class="loco"><i></i></span></div></div><div class="fichas_" style="--l:${Math.max(12, Math.max(...T.map(w => largo([[w]]))) * 2).toFixed(1)}">${M.map(i => blo([T[i], 'pvqnx'[i % 5]], `data-i="${i}"`, 'button')).join('')}</div>`, _('Engancha los vagones en orden.'), 'prax k-o', n, de);
  const sig = () => { window.RESP = `.fichas_ [data-i="${M.find(i => T[i] === T[k] && !$(`.fichas_ [data-i="${i}"]`).disabled)}"]`; }; sig();
  await new Promise(r => { $$('.fichas_ [data-i]').forEach(b => { const va = () => {
    if (b.disabled || k >= T.length) return; const w = T[b.dataset.i]; if (w !== T[k]) { mal++; mal_(); niega(b); $('#pan .lp').innerHTML = '<p class="fb no" aria-live="polite"></p>'; const f = $('.lp .fb'); f.textContent = k ? _('Después de «{0}» no va «{1}».', T[k - 1], w) : _('No empieza por «{0}».', w); if (mal > 1) f.textContent += ' ' + _('Va «{0}».', T[k]); return; }
    b.disabled = true; const a = b.getBoundingClientRect(); $('.vag').insertAdjacentHTML('beforeend', blo([w, 'pvqnx'[b.dataset.i % 5]])); const v = $('.vag').lastElementChild, z = v.getBoundingClientRect(); fx('sello'); bot_(v, [{ transform: `translate(${a.left - z.left}px,${a.top - z.top}px)` }, { transform: 'none' }], { duration: 330 }); if (++k === T.length) { window.RESP = ''; r(); } else sig(); };
    mano_(b, { toca: va, suelta: (X, Y, dx, dy) => { if (dentroDe(X, Y, $('.raya_'), 30) || dy < -60) va(); return false; } }); }); });
  await espera(CALMA ? 0 : 380); fx('bien'); fx('viento'); $('.raya_')?.classList.add('anda'); $('.fichas_')?.classList.add('listo'); await dale([t, es], por); return mal > 1;
}
/* juntar cada palabra con lo suyo: se lleva hasta allí o se toca una y luego la otra */
async function pares([, F], cab, n, de) {
  const A = mezcla(F.map((_, i) => i)), B = mezcla(F.map((_, i) => i)), G = f => f.g && f.g[0] !== '#' && !f.lug ? im(f.g) : f.g?.[0] === '#' ? `<strong class="cif">${f.g.slice(1)}</strong>` : ''; let a = null, h = 0, mal = 0;
  tabla(cab, _('Lleva cada palabra a su pareja'), `<div class="pares_ n${F.length}" style="--l:${Math.max(...F.map(f => largo([[f.t]]))).toFixed(1)}"><div>${A.map(i => blo([F[i].t, 'pvqnx'[i % 5]], `data-a="${i}"`, 'button')).join('')}</div><div>${B.map(i => `<button data-b="${i}">${G(F[i])}<span>${esc(llena(F[i].es))}</span></button>`).join('')}</div></div>`, _('Arrástrala, o toca una y luego la otra.'), 'prax k-p', n, de);
  const sig = () => { const i = a ?? A.find(i => !$(`[data-a="${i}"]`).disabled); window.RESP = a === null ? `.pares_ [data-a="${i}"]` : `.pares_ [data-b="${i}"]`; }, avisa = t => { $('#pan .lp').innerHTML = `<p class="fb no" aria-live="polite">${esc(t)}</p>`; }; sig();
  await new Promise(r => {
    const coge = i => { a = i; $$('.pares_ .s').forEach(e => e.classList.remove('s')); $(`[data-a="${i}"]`).classList.add('s'); di_(llena(F[i].t)); sig(); };
    const junta = b => { const x = $(`[data-b="${b}"]`); if (x.disabled) return; if (a === null) return avisa(_('Primero toca una de la izquierda.')); if (b !== a && F[a].es !== F[b].es) { mal++; mal_(); niega(x); return avisa(_('«{0}» no es «{1}».', llena(F[a].t), llena(F[b].es))); } fx('sello'); hazT(''); [$(`[data-a="${a}"]`), x].forEach(e => { e.disabled = true; e.classList.remove('s'); e.classList.add('ya'); }); polvo(x, 9); salto(x); a = null; if (++h === F.length) { window.RESP = ''; r(); } else sig(); };
    $$('.pares_ [data-a]').forEach(e => mano_(e, { toca: () => coge(+e.dataset.a), suelta: (X, Y) => { const z = $$('.pares_ [data-b]').find(q => dentroDe(X, Y, q, 4)); if (z) { a = +e.dataset.a; junta(+z.dataset.b); } return false; } })); $$('.pares_ [data-b]').forEach(e => { e.onclick = () => junta(+e.dataset.b); });
  });
  fx('bien'); await dale(); return mal > 1;
}
/* antes de practicar se dice qué: el objetivo de la parte y las palabras que van a salir. Un toque y empieza */
async function anuncia(p) {
  const id = VIAJE, q = window.PARTE, F = [...new Map(p.r.flatMap(e => e[0] === 'p' ? e[1] : e[0] === 's' ? [e[1]] : e[0] === 'e' ? [{ t: e[1], es: e[2] }] : []).map(f => [f.t, f])).values()].slice(0, 4), D_ = p.r.filter(e => e[0] === 'h' || e[0] === 'o').map(e => e[2]).slice(0, 3);
  tabla(_('Práctica'), '', `<div class="ahora"><small>${_('Ahora vas a practicar')}</small><b>${esc(q ? q.n : _('Práctica'))}</b>${F.length ? `<div class="conest" style="--l:${Math.max(...F.map(f => largo([[f.t]]))).toFixed(1)}">${F.map((f, i) => `<span>${blo([f.t, 'pvqnx'[i % 5]])}<em>${esc(llena(f.es))}</em></span>`).join('')}</div>` : D_.length ? `<div class="conest dec_"><small>${_('Vas a poder decir:')}</small>${D_.map(t => `<span>${esc(llena(t))}</span>`).join('')}</div>` : ''}</div>`, _('Son {0}, sin prisa. La que falles vuelve a salir.', p.r.length), 'tel aho'); reparto([prof_()]);
  $('#pan .lp').insertAdjacentHTML('beforeend', `<button class="gr" id="va">${_('¡A practicar!')}</button>`); bot_($('.ahora'), [{ transform: 'translateY(-120%) rotate(-5deg)' }, { transform: 'none' }], { duration: 600 }); await clic('#va'); if (id !== VIAJE) await new Promise(() => { });
}
JUEGO.practica = async p => { Musica.valle(1); await anuncia(p); await ejercita(p.r, _('Práctica')); Musica.valle(0); cierraHoja(); };

/* ── REPASO: palabras y frases de la clase, primero lo que más ha costado ── */
const deClase = c => { const P = CLASES(S.x, S)[c - 1]?.pasos || []; return { w: P.filter(p => p.k === 'aprende').flatMap(p => p.w).map(ficha), r: P.filter(p => p.k === 'practica').flatMap(p => p.r), x: P.filter(p => p.k === 'explica') }; };
const tanda = (c, n, m) => { const { w, r } = deClase(c), W = mezcla(w).sort((a, b) => (DOM['w:' + b.t] || 0) - (DOM['w:' + a.t] || 0)).slice(0, n); return [...W.map((f, i) => i % 2 ? ['s', f, w.filter(x => x.t !== f.t && x.es !== f.es)] : ['e', f.t, f.es, mezcla([...new Set(w.filter(x => x.es !== f.es).map(x => x.es))]).slice(0, 2), f]), ...mezcla(r.filter(e => e[0] !== 'q')).slice(0, m)]; };
JUEGO.repaso = async p => { const c = window.PASO[0] + 1; Musica.valle(1); await ejercita(tanda(c, 4, 3), _('Repaso de la clase')); Musica.valle(0); cierraHoja(); };
JUEGO.calienta = async p => { const c = window.PASO[0]; if (c < 1 || !deClase(c).w.length) return; Musica.valle(1); await ejercita(tanda(c, 3, 1), _('Calentamiento: la clase anterior'), 1); Musica.valle(0); cierraHoja(); };

/* ── EL CUADERNO: lo explicado, siempre a un toque. En la clase (botón «?») y en Repaso ── */
const explicadas = c => deClase(c).x.filter(p => PRUEBA || DOM['x:' + p.id]);
const xmodal = h => { const D = hojaModal(h); D.classList.add('xmodal'); return D; };
const verExpl = p => xmodal(cartel_(p));
function cuaderno() {
  const c = window.PASO ? window.PASO[0] + 1 : 1, X = explicadas(c), k = window.PASO?.[1] || 0, W = CLASES(S.x, S)[c - 1].pasos.slice(0, k + 1).filter(p => p.k === 'aprende').flatMap(p => p.w).map(ficha);
  const D = xmodal(`<h2>${_('Tu cuaderno')}</h2>${X.length ? `<small class="rot">${_('Cómo funciona')}</small><div class="xl">${X.map((p, i) => `<button data-x="${i}">${esc(p.t)}</button>`).join('')}</div>` : ''}${W.length ? `<small class="rot">${_('Palabras de esta clase')}</small><div class="wl">${W.map(f => `<button data-s="${esc(llena(f.t))}">${ic('son')}<span><b>${esc(llena(f.t))}</b>${leeH(llena(f.t), 'i')}</span><em>${esc(llena(f.es))}</em></button>`).join('')}</div>` : `<p>${_('Aquí se guardan las palabras y las explicaciones según van saliendo.')}</p>`}`);
  $('.xl', D) && ($('.xl', D).onclick = v => { const b = v.target.closest('[data-x]'); if (b) { D.close(); verExpl(X[b.dataset.x]); } });
}
/* ── PALABRA POR PALABRA: cualquier frase de la historia se puede desarmar ── */
const porPalabra = t => trozos(t).map(([w, k]) => [w.replace(/[.!?。？！、,;:¿¡«»「」…]+/gu, ''), DIC[k] || (/^[\p{Lu}ァ-ヶ]/u.test(w) ? _('un nombre') : '')]).filter(x => x[1]);
function desarma(t, es) { const L = porPalabra(t); xmodal(`<h2>${_('Palabra por palabra')}</h2><p class="frase_"><button class="ejem" data-s="${esc(llena(t))}">${ic('son')}<span><b>${esc(llena(t))}</b>${leeH(llena(t), 'i')}<small>${esc(llena(es || ''))}</small></span></button></p><dl class="pxp">${L.map(([w, e]) => `<div class="${conoce(w) ? 'sabe' : ''}"><dt>${esc(w)}${leeH(w, 'i')}</dt><dd>${esc(e)}</dd></div>`).join('')}</dl><p class="nota">${_('En verde, las que ya aprendiste. Las demás son de la historia: con entender la frase basta.')}</p>`); }
