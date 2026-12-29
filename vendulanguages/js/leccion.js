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
const lamina = (tit, cuerpo, pieH, n = 0, de = 0) => { $('#app').classList.add('estudio'); globo(''); narra(''); verTicket(); const p = window.PARTE, P = panel(`<header class="lh"><small>${p ? _('Parte {0} de {1}', p.i, p.de) + ' · ' : ''}${tit}</small>${de ? `<span class="puntos" aria-label="${n + 1}/${de}">${Array.from({ length: de }, (_, i) => `<i class="${i < n ? 'h' : i === n ? 'a' : ''}"></i>`).join('')}</span>` : ''}</header><div class="lc">${cuerpo}</div><footer class="lp">${pieH}</footer>`, 'leccion'); /* si no cabe, una flecha avisa de que hay más abajo */
  const l = $('.lc'), mira = () => l.classList.toggle('mas', l.scrollHeight - l.clientHeight - l.scrollTop > 24); mira(); l.onscroll = mira; return P; };
const cierraHoja = () => { calla(); $('#app').classList.remove('estudio'); panel(''); };
const sonido = (t, extra = '') => `<span class="suenan"><button class="rson" data-s="${esc(t)}" aria-label="${_('Escuchar')}">${ic('son')}${extra}</button><button class="rson l" data-l="${esc(t)}" aria-label="${_('Escuchar despacio')}">${ic('lento')}<b>${_('Lento')}</b></button></span>`;
document.addEventListener('click', v => { const b = v.target.closest?.('[data-s],[data-l]'); if (!b || b.dataset.s === undefined && b.dataset.l === undefined || !b.closest('.leccion,.xmodal')) return; v.stopPropagation(); di_(b.dataset.s ?? b.dataset.l, b.dataset.l !== undefined); });
const ejemplo = ([t, es]) => `<button class="ejem" data-s="${esc(llena(t))}">${ic('son')}<span><b>${esc(llena(t))}</b>${leeH(llena(t), 'i')}<small>${esc(llena(es))}</small></span></button>`;

/* ── DÓNDE ESTOY: qué parte viene, para qué sirve en la historia y qué falta ── */
JUEGO.parte = async p => {
  window.PARTE = p; const id = VIAJE, c = CLASES(S.x, S)[window.PASO[0]], L = c.partes, i = p.i - 1; Musica.valle(1); if (i) fx('bien');
  $('#app').classList.add('estudio'); globo(''); narra(''); verTicket(); quitaPeli();
  panel(`<header class="lh"><small>${_('Clase {0}', c.id)} · ${esc(c.sub)}</small></header><div class="lc">${profe_('gg')}<h2>${i ? _('¡Parte {0} lista!', i) : _('Así va esta clase')}</h2><ol class="ruta_">${L.map((x, j) => `<li class="${j < i ? 'h' : j === i ? 'a' : ''}"><i>${j < i ? ic('ok') : j + 1}</i><span><b>${esc(x.n)}</b>${j === i ? `<small>${esc(llena(x.por))}</small>` : ''}</span></li>`).join('')}</ol></div><footer class="lp"><button class="gr" id="va">${i ? _('Seguir con la parte {0}', p.i) : _('Empezar')}</button>${i ? `<button class="tx" id="desc">${_('Descansar: seguiré justo aquí')}</button>` : ''}</footer>`, 'leccion');
  const sale = await Promise.race([clic('#va').then(() => 0), ...(i ? [clic('#desc').then(() => 1)] : [])]); Musica.valle(0); if (id !== VIAJE) await new Promise(() => { }); cierraHoja(); if (sale) { portada('ruta'); await new Promise(() => { }); }
};

/* ── APRENDE: cada palabra, despacio: cómo suena, qué significa, un ejemplo y cuándo se usa ── */
JUEGO.aprende = async p => {
  const F = p.w.map(ficha), id = VIAJE; Musica.valle(1); let i = 0, max = 0;
  while (i < F.length) {
    const f = F[i], ult = i === F.length - 1; lamina(p.t || (F.some(x => /\s/.test(x.t)) && F.length < 5 && F.every(x => /[\s!?。]/.test(x.t)) ? _('Frases nuevas') : _('Palabras nuevas')), `<article class="voca ${f.g ? '' : 'sing'}">${f.g ? `<div class="vimg">${dibu(f)}</div>` : profe_()}<h2 class="vt">${esc(llena(f.t))}</h2>${leeH(llena(f.t))}<p class="ves">${esc(llena(f.es))}</p>${sonido(llena(f.t))}${f.n ? `<p class="vn">${esc(llena(f.n))}</p>` : ''}${f.ej ? `<small class="rot">${_('Por ejemplo')}</small>${ejemplo(f.ej)}` : ''}</article>`, `${i ? `<button class="tx2" id="atr">${_('Atrás')}</button>` : ''}<button class="gr" id="va">${ult ? _('Practicarlas') : _('Siguiente')}</button>`, i, F.length);
    conocida(f.t); if (f.id && !DOM['v:' + f.id]) aprendio('v:' + f.id); if (i >= max) { max = i; di_(llena(f.t)); }
    const d = await Promise.race([clic('#va').then(() => 1), ...(i ? [clic('#atr').then(() => -1)] : [])]); if (id !== VIAJE) await new Promise(() => { }); i += d;
  }
  /* se comprueba al momento: oír y reconocer; luego, juntar cada una con lo suyo */
  const otros = (f, k) => mezcla([...new Set(F.filter(x => x.es !== f.es).map(x => x.es))]).slice(0, k), M = mezcla(F);
  if (F.length > 1) await ejercita([...M.slice(0, Math.min(F.length, 3)).map(f => ['e', f.t, f.es, otros(f, 2), f]), ...(F.length > 3 ? [['p', M.slice(0, 5)]] : M.slice(0, 1).map(f => ['s', f, F.filter(x => x !== f)]))], _('Reconócelas'));
  Musica.valle(0); cierraHoja();
};

/* ── EXPLICA: una sola idea por pantalla, con la frase desarmada. Queda guardada en el cuaderno ── */
const cartel_ = p => `<article class="expl"><h2>${esc(p.t)}</h2><p class="ed">${esc(llena(p.d))}</p>${p.f ? `<div class="arma_">${p.f.map(([a, b, c]) => `<div class="c-${c || 'x'}"><b>${esc(llena(a))}</b>${leeH(llena(a), 'i')}<span>${esc(llena(b))}</span></div>`).join('')}</div>` : ''}${p.e ? `<small class="rot">${_('Tócalas para oírlas')}</small><div class="ejes">${p.e.map(ejemplo).join('')}</div>` : ''}${p.ojo ? `<p class="ojo"><b>${_('Ojo')}</b> ${esc(llena(p.ojo))}</p>` : ''}</article>`;
JUEGO.explica = async p => { const id = VIAJE; Musica.valle(1); if (p.v) { aprendio('x:' + p.id); (p.e || []).forEach(e => conocida(e[0])); await teatro(p); if (id !== VIAJE) await new Promise(() => { }); Musica.valle(0); return cierraHoja(); } lamina(_('Cómo funciona'), cartel_(p), `<button class="gr" id="va">${_('Entendido')}</button>`); aprendio('x:' + p.id); (p.e || []).forEach(e => conocida(e[0])); if (p.e) di_(llena(p.e[0][0])); await clic('#va'); if (id !== VIAJE) await new Promise(() => { }); Musica.valle(0); cierraHoja(); };

/* ── PRACTICA: siempre dice por qué. Lo que se falla vuelve a salir al final ── */
const opcion = (t, i, f) => `<button data-i="${i}" class="op_">${f?.g ? `<span class="omi">${dibu(f)}</span>` : ''}<span><b>${esc(llena(t))}</b>${leeH(llena(t), 'i')}</span></button>`;
const EJ = {
  /* oír y reconocer el significado */
  e([, t, es, no]) { const O = mezcla([es, ...no]); di_(llena(t)); return { q: _('¿Qué significa?'), h: `<div class="oye_">${sonido(llena(t))}<b class="tapada">${esc(llena(t))}</b>${leeH(llena(t))}</div><div class="ops_">${O.map((o, i) => opcion(o, i)).join('')}</div>`, ok: O.indexOf(es), fin: [t, es], n: O.length }; },
  /* del significado a la palabra */
  s([, f, otros]) { const O = mezcla([f, ...mezcla(otros).slice(0, 2)]); return { q: _('¿Cómo se dice «{0}»?', f.es), h: `${f.g ? `<div class="vimg chi">${dibu(f)}</div>` : ''}<div class="ops_">${O.map((o, i) => opcion(o.t, i)).join('')}</div>`, ok: O.indexOf(f), fin: [f.t, f.es] }; },
  /* el hueco */
  h([, t, es, ok, no, por]) { const O = mezcla([ok, ...no]), P = llena(t).split('___'); return { q: _('Completa la frase'), h: `<p class="hue_"><span>${esc(P[0])}</span><i id="hu">&nbsp;</i><span>${esc(P[1] || '')}</span></p><p class="hes">${esc(llena(es))}</p><div class="ops_ ${O.every(o => o.length < 10) ? 'cor' : ''}">${O.map((o, i) => opcion(o, i)).join('')}</div>`, ok: O.indexOf(ok), fin: [conHueco(t, ok), es], por, pon: ok }; },
  /* una pregunta sobre lo que se acaba de explicar */
  q([, q, ok, no, por]) { const O = mezcla([ok, ...no]); return { q, h: `<div class="ops_">${O.map((o, i) => opcion(o, i)).join('')}</div>`, ok: O.indexOf(ok), por }; }
};
async function ejercita(L, tit, salta) {
  const cola = L.map(e => [e, 0]), de = L.length; let n = 0; const id = VIAJE; let fallas = 0;
  while (cola.length) {
    const [e, vez] = cola.shift(); let mal = 0; const cab = vez ? _('Una vez más') : tit, sal = salta && !n ? `<button class="tx" id="sal_">${_('Saltar el calentamiento')}</button>` : '';
    if (e[0] === 'o' || e[0] === 'p') mal = await (e[0] === 'o' ? ordena : pares)(e, cab, Math.min(n, de - 1), de);
    else {
      const x = EJ[e[0]](e); lamina(cab, `<p class="preg_">${esc(x.q)}</p>${x.h}`, sal || `<p class="fb" aria-live="polite">&nbsp;</p>`, Math.min(n, de - 1), de); window.RESP = `.ops_ [data-i="${x.ok}"]`; let fuera = 0;
      const S_ = $('#sal_'), espS = S_ ? new Promise(r => { S_.onclick = () => { fuera = 1; r(); }; }) : new Promise(() => { });
      await Promise.race([espS, new Promise(r => { $('.ops_').onclick = v => { const b = v.target.closest('[data-i]'); if (!b || b.disabled) return; if (+b.dataset.i !== x.ok) { mal++; fx('mal'); b.disabled = true; b.classList.add('no'); $('.lp').innerHTML = `<p class="fb no" aria-live="polite">${x.por ? esc(llena(x.por)) : e[0] === 'e' ? _('Esa no. Escúchala otra vez.') : _('Esa no. Prueba con otra.')}</p>`; if (e[0] === 'e') di_(llena(e[1])); return; } $('.ops_').onclick = null; b.classList.add('si'); r(); }; })]); window.RESP = ''; if (id !== VIAJE) await new Promise(() => { }); if (fuera) return;
      fx('bien'); if (x.pon) { $('#hu').textContent = x.pon; $('#hu').classList.add('ya'); } $('.oye_')?.classList.add('ve'); $$('.op_').forEach(b => { b.disabled = true; }); await dale(x.fin, x.por);
    }
    if (id !== VIAJE) await new Promise(() => { }); const cl = e[0] === 'e' ? e[1] : e[0] === 's' ? e[1].t : ''; if (cl) { if (mal) DOM['w:' + cl] = 3; else if (DOM['w:' + cl]) DOM['w:' + cl]--; aprendio('hechos'); }
    if (mal) fallas++; if (mal && vez < 1) cola.push([e, vez + 1]); n++;
  }
  return fallas;
}
/* la respuesta buena, dicha y explicada: abajo, siempre en el mismo sitio */
async function dale(fin, por) { $('.lp').innerHTML = `<div class="fb si"><b>${ic('ok')}${azar([_('¡Eso es!'), _('¡Bien!'), _('Correcto.')])}</b>${fin ? `<p><q>${esc(llena(fin[0]))}</q> ${lee_(llena(fin[0])) ? `<i>${esc(lee_(llena(fin[0])))}</i> ` : ''}= ${esc(llena(fin[1]))}</p>` : ''}${por ? `<p>${esc(llena(por))}</p>` : ''}</div><button class="gr" id="va">${_('Seguir')}</button>`; $('.lc .si')?.scrollIntoView({ block: 'nearest' }); if (fin) di_(llena(fin[0])); await clic('#va'); calla(); }
/* poner las palabras en orden */
async function ordena([, t, es, por], cab, n, de) {
  const W = llena(t).replace(/\u00a0/g, ' ').split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)), pon = w => w.replace(/[.!?。？！、,;:¿¡«»]+/gu, ''), T = W.map(pon), M = mezcla(T.map((w, i) => i)); let k = 0, mal = 0;
  lamina(cab, `<p class="preg_">${_('Arma la frase')}</p><p class="hes g">${esc(llena(es))}</p><div class="raya_"></div><div class="fichas_">${M.map(i => `<button data-i="${i}"><b>${esc(T[i])}</b>${leeH(T[i], 'i')}</button>`).join('')}</div>`, `<p class="fb">${_('Toca las palabras en orden.')}</p>`, n, de);
  const sig = () => { window.RESP = `.fichas_ [data-i="${M.find(i => T[i] === T[k] && !$(`.fichas_ [data-i="${i}"]`).disabled)}"]`; }; sig();
  await new Promise(r => { $('.fichas_').onclick = v => { const b = v.target.closest('[data-i]'); if (!b || b.disabled) return; const w = T[b.dataset.i]; if (w !== T[k]) { mal++; fx('mal'); if (!CALMA) b.animate([0, -6, 6, 0].map(x => ({ transform: `translateX(${x}px)` })), 220); const f = $('.lp .fb'); f.className = 'fb no'; f.textContent = k ? _('Después de «{0}» no va «{1}».', T[k - 1], w) : _('No empieza por «{0}».', w); if (mal > 1) f.textContent += ' ' + _('Va «{0}».', T[k]); return; } fx('carta'); b.disabled = true; $('.raya_').insertAdjacentHTML('beforeend', `<span>${esc(w)}</span>`); if (++k === T.length) { window.RESP = ''; $('.fichas_').onclick = null; r(); } else sig(); }; });
  fx('bien'); await dale([t, es], por); return mal > 1;
}
/* juntar cada palabra con lo que significa */
async function pares([, F], cab, n, de) {
  const A = mezcla(F.map((_, i) => i)), B = mezcla(F.map((_, i) => i)); let a = null, h = 0, mal = 0;
  lamina(cab, `<p class="preg_">${_('Junta cada una con su significado')}</p><div class="pares_"><div>${A.map(i => `<button data-a="${i}"><b>${esc(llena(F[i].t))}</b>${leeH(llena(F[i].t), 'i')}</button>`).join('')}</div><div>${B.map(i => `<button data-b="${i}">${esc(llena(F[i].es))}</button>`).join('')}</div></div>`, `<p class="fb">${_('Toca una de la izquierda y luego su pareja.')}</p>`, n, de);
  const sig = () => { const i = a ?? A.find(i => !$(`[data-a="${i}"]`).disabled); window.RESP = a === null ? `.pares_ [data-a="${i}"]` : `.pares_ [data-b="${i}"]`; }; sig();
  await new Promise(r => { $('.pares_').onclick = v => { const x = v.target.closest('button'); if (!x || x.disabled) return; if (x.dataset.a) { a = +x.dataset.a; $$('.pares_ .s').forEach(e => e.classList.remove('s')); x.classList.add('s'); di_(llena(F[a].t)); return sig(); } const f = $('.lp .fb'); if (a === null) { f.textContent = _('Primero toca una de la izquierda.'); return; } const b = +x.dataset.b; if (b !== a && F[a].es !== F[b].es) { mal++; fx('mal'); f.className = 'fb no'; f.textContent = _('«{0}» no es «{1}».', llena(F[a].t), llena(F[b].es)); return; } fx('sello'); f.innerHTML = '&nbsp;'; f.className = 'fb'; [$(`[data-a="${a}"]`), x].forEach(e => { e.disabled = true; e.classList.remove('s'); e.classList.add('ya'); }); a = null; if (++h === F.length) { window.RESP = ''; $('.pares_').onclick = null; r(); } else sig(); }; });
  fx('bien'); await dale(); return mal > 1;
}
JUEGO.practica = async p => { Musica.valle(1); await ejercita(p.r, _('Práctica')); Musica.valle(0); cierraHoja(); };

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
