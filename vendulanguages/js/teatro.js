/* ── EL TEATRO: aquí se explica moviendo cosas, no leyendo ──
   Cada explicación del guion lleva una escena: v: {m: mecánica, c: la comparación en una línea, …}. El texto largo queda en el cuaderno.
   Reglas de la casa: 1) una sola comparación por escena, y lo que se mueve ES la comparación; 2) equivocarse hace algo gracioso y enseña;
   3) todo se puede arrastrar o tocar; 4) siempre se dice qué hay que hacer; 5) nada avanza solo.
   oral(frase, traducción, quién la dice) → lo que suena. Las voces salen de ahí (herramientas/lineas.js).
     puente    {q, r: [{w: [[trozo, color]], quita: i, cae, n, d}  o  {w, falta: i, n, d}]}          una pieza sostiene (o no) la frase
     tren      {r: [{w, s: [trozo, color], de: dónde estaba, si: {hueco: {w, d, n}}, mal}], ver, sand}   mover un vagón a su sitio
     hueco     {w, i: cuál es la respuesta, p: [trozo, color], w2, antes, preg, resp}                  sacar la respuesta y poner la pregunta
     sube      {w, w2, antes, des, resp}                                                              levantar el final de la frase
     toca      {it: [{i: dibujo o x: texto, ef, et: etiqueta, e0: etiqueta que se arranca, d, n}]}      tocar cada cosa y ver qué hace
     suelta    {o: [{i, z}] o {i}, z: [{i o t, et, d, n, x, y}], sitio}                                llevar una cosa a su sitio
     cuantos   {i, n: [cantidades], d: [frases], et}                                                  jalar la cuerda: caen más
     rueda     {a: raíz fija, r: [[pieza, dibujo, d, n]], lado}                                        girar el trozo que cambia
     prueba    {q, b: [{d, ef, n, r}]}                                                                lanzarle frases a alguien y ver qué pasa
     linterna  {it: [{i, d, n, x, y}]}  o  {pal: [[palabra, cuántas suenan, d, n]]}                     alumbrar para descubrir
     mando     {h: [{t, color, cosas: [{i, d, ve | lu | tr}]}]}                                        tus herramientas, a usarlas
     palanca   {i, a: {n, d}, b: {n, d}, ef}                                                          subir y bajar */
const ACTO = {}, blo = ([t, c = 'x'], ex = '', tag = 'span') => `<${tag} class="blo c-${c}" ${ex}><b>${esc(llena(t))}</b>${leeH(llena(t), 'i')}</${tag}>`;
const largo = w => w.reduce((s, x) => s + Math.max(2.4, [...llena(x[0])].reduce((a, c) => a + (/[\u3000-\u9fff]/.test(c) ? 1.85 : 1), 0)) + 2.1, 0);
const TT = () => $('#pan .tt'), vivoT = () => !!TT(), bot_ = (e, k, o) => { if (!CALMA && e) return e.animate(k, { duration: 420, easing: 'cubic-bezier(.2,1.5,.4,1)', ...o }); };
const salto = e => bot_(e, [{ transform: 'none' }, { transform: 'translateY(-26%) scale(.94,1.08)' }, { transform: 'scale(1.1,.88)' }, { transform: 'none' }], { duration: 520 });
const niega = e => bot_(e, [0, -9, 9, -6, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: 'ease-out' });
const polvo = (e, n = 9) => { const T = TT(); if (CALMA || !T || !e) return; const a = T.getBoundingClientRect(), b = e.getBoundingClientRect(); for (let i = 0; i < n; i++) { const s = document.createElement('i'); s.className = 'mota'; s.style.left = b.left + b.width / 2 - a.left + 'px'; s.style.top = b.top + b.height * .6 - a.top + 'px'; T.append(s); const g = i / n * 6.28, r = b.width * .45 + 24; s.animate([{ transform: 'translate(-50%,-50%) scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(g) * r}px,${Math.sin(g) * r * .7}px) scale(.1)`, opacity: 0 }], { duration: 560, easing: 'ease-out' }).onfinish = () => s.remove(); } };
const urlT = k => `url(${new URL(src(k), document.baseURI).href})`;
/* un decorado de verdad detrás de cada cosa que se aprende */
const decoT = () => { const U = uniDe(CLASES(S.x, S)[window.PASO?.[0] || 0].id); return urlT(fondoDe(U.base || CURSO.base)); };
function tabla(tit, cmp, cuerpo, hz, cl = '', n = 0, de = 0) {
  $('#app').classList.add('estudio'); globo(''); narra(''); verTicket(); const p = window.PARTE;
  const P = panel(`<header class="lh"><small>${p ? _('Parte {0} de {1}', p.i, p.de) + ' · ' : ''}${tit}</small>${de ? `<span class="puntos" aria-label="${n + 1}/${de}">${Array.from({ length: de }, (_, i) => `<i class="${i < n ? 'h' : i === n ? 'a' : ''}"></i>`).join('')}</span>` : ''}</header><p class="cmp">${cmp}</p><div class="tt ${cl}"><div class="ttf"></div>${cuerpo}</div><div class="dic" aria-live="polite"></div><footer class="lp">${haz(hz)}</footer>`, 'leccion teatro');
  P.style.setProperty('--tf', decoT()); dedo(); return P;
}
/* si pasan unos segundos sin tocar nada, una mano enseña el gesto: qué se agarra y adónde va */
let DEDO = 0, QT = 0; ['pointerdown', 'pointermove', 'keydown'].forEach(e => document.addEventListener(e, v => { if (e === 'pointermove' && !v.buttons) return; QT = Date.now(); $('.dedo')?.remove(); }, true));
function dedo() {
  clearInterval(DEDO); QT = Date.now(); DEDO = setInterval(() => {
    const T = TT(); if (!T) return clearInterval(DEDO); const b = window.RESP && $(RESP); if (!b || !T.contains(b) || $('.dedo') || Date.now() - QT < 2400) return;
    const a = (RESP.includes('data-g') || RESP.includes('data-z')) ? $('[data-pz],[data-o]', T) : RESP.includes('.mesa_ .blo') ? b : null, z = RESP.includes('.mesa_ .blo') ? $('.hoyo', T) : b, t = T.getBoundingClientRect(), c = e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2 - t.left, r.top + r.height * .62 - t.top]; };
    const p = c(a || b), hq = /^\.(ops_|fichas_)/.test(RESP) && $('.hoyo,.vag', T), q = a ? c(z || b) : hq ? c(hq) : /^\.(col3|ops_)|^#va/.test(RESP) ? [p[0], p[1] + 56] : b.matches('.cue button,.encia button') ? [p[0], p[1] + ($('.cue.arriba') ? 70 : -70)] : b.matches('#mas,.pal_,.gira') ? [p[0], p[1] + ($('.pal_.aba') ? -60 : 50)] : p, m = (x, k) => `translate(${x[0]}px,${x[1]}px) scale(${k})`;
    const e = document.createElement('i'); e.className = 'dedo'; e.innerHTML = ic('mano'); T.append(e); e.animate([{ transform: m(p, 1.35), opacity: 0 }, { transform: m(p, 1.2), opacity: 1, offset: .16 }, { transform: m(p, .92), opacity: 1, offset: .3 }, { transform: m(q, .92), opacity: 1, offset: .72 }, { transform: m(q, 1.2), opacity: 1, offset: .84 }, { transform: m(q, 1.3), opacity: 0 }], { duration: 2100, easing: 'ease-in-out' }).onfinish = () => { e.remove(); QT = Date.now() - 1200; };
  }, 400);
}
const hazT = t => { const f = $('#pan .lp'); if (f) f.innerHTML = t ? haz(t) : ''; };
/* lo que se acaba de decir, con lo que significa y una línea que lo remata */
async function dice(d, n, cl = '') { const D = $('#pan .dic'); if (!D) return; D.className = 'dic ' + cl; D.innerHTML = `${d ? `<button class="fr_" data-s="${esc(d.t)}" data-q="${d.q}">${ic('son')}<span><b>${esc(llena(d.t))}</b>${leeH(llena(d.t), 'i')}<small>${esc(llena(d.es))}</small></span></button>` : ''}${n ? `<p>${esc(llena(n))}</p>` : ''}`; bot_(D, [{ transform: 'translateY(12px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); if (d) { conocida(d.t); await habla(d.q, crudo(llena(d.t))); } else await espera(500); }
document.addEventListener('click', v => { const b = v.target.closest?.('.dic .fr_'); if (b) { v.stopPropagation(); habla(b.dataset.q, crudo(b.dataset.s)); } });
const pieT = async (tx, t = _('Entendido')) => { window.RESP = ''; const f = $('#pan .lp'); if (!f) return new Promise(() => { }); f.innerHTML = `${tx ? `<p class="fin_">${esc(llena(tx))}</p>` : ''}<button class="gr" id="va">${t}</button>`; bot_(f, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); await clic('#va'); calla(); };
/* ARRASTRAR O TOCAR. suelta(x, y, dx, dy) devuelve verdadero si se queda donde cayó; si no, vuelve a su sitio con un rebote */
function mano_(e, { toca, suelta, mueve, eje }) {
  let d = null, m = 0, x = 0, y = 0; e.style.touchAction = 'none'; const vuelve = () => { const t = `${x}px ${y}px`; e.style.translate = ''; bot_(e, [{ translate: t }, { translate: '0px 0px' }], { duration: 380, easing: 'cubic-bezier(.2,1.4,.4,1)' }); };
  e.onpointerdown = v => { if (e.disabled || v.button) return; d = [v.clientX, v.clientY]; m = x = y = 0; try { e.setPointerCapture(v.pointerId); } catch { } e.classList.add('lev'); };
  e.onpointermove = v => { if (!d) return; x = eje === 'y' ? 0 : v.clientX - d[0]; y = eje === 'x' ? 0 : v.clientY - d[1]; if (!m && Math.hypot(x, y) > 7) { m = 1; fx('carta'); } if (m) { if (mueve?.(v.clientX, v.clientY, x, y) !== true) e.style.translate = `${x}px ${y}px`; } };
  e.onpointerup = e.onpointercancel = v => { if (!d) return; d = null; e.classList.remove('lev'); if (m && !(suelta?.(v.clientX, v.clientY, x, y))) vuelve(); else if (m) e.style.translate = ''; };
  e.onclick = () => { if (m) { m = 0; return; } if (!e.disabled) toca?.(); };
}
/* cambiar algo de sitio y que se vea el viaje */
function viaja(L, cambia) { const a = L.map(e => e.getBoundingClientRect()); cambia(); if (CALMA) return; L.forEach((e, i) => { if (!e.isConnected) return; const b = e.getBoundingClientRect(), dx = a[i].left + a[i].width / 2 - b.left - b.width / 2, dy = a[i].top + a[i].height / 2 - b.top - b.height / 2; if (Math.hypot(dx, dy) > 1) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,1.25,.4,1)' }); }); }
const dentroDe = (x, y, e, m = 14) => { const b = e.getBoundingClientRect(); return x > b.left - m && x < b.right + m && y > b.top - m && y < b.bottom + m; };
const cuerdaT = (id, tx) => `<button class="tiro" id="${id}" aria-label="${tx}"><i></i><b>${tx}</b></button>`;
/* jalar hacia abajo una cuerda (o tocarla) */
const jala = (e, f) => mano_(e, { eje: 'y', toca: () => { bot_(e, [{ translate: '0 0' }, { translate: '0 34px' }, { translate: '0 0' }]); f(); }, mueve: (X, Y, x, y) => { e.style.translate = `0 ${Math.max(0, Math.min(70, y))}px`; return true; }, suelta: (X, Y, x, y) => { if (y > 22) f(); return false; } });
const persona = (q, cl = '') => `<div class="per ${cl}" data-q="${q}">${im(q)}${CON_B.includes(q) ? im(q + '-b', 'b') : ''}</div>`;
const cara = (e, w) => { const q = e?.dataset.q, I = $('img', e || undefined); if (I && CON_W.includes(q)) I.src = src(q + (w ? '-w' : '')); };

/* ── PUENTE ── */
ACTO.puente = async v => {
  for (const [k, r] of v.r.entries()) {
    const pon = (i, w) => blo(w, `data-i="${i}"`, 'button'), hue = r.falta;
    tabla(_('Cómo funciona'), v.c, `<div class="puen ${hue !== undefined ? 'roto' : ''}" style="--l:${largo(r.w)}">${persona(r.q || v.q, 'cam')}<i class="ori iz"></i><div class="tab">${r.w.map((w, i) => i === hue ? `<button class="blo hoyo" data-i="${i}" aria-label="${_('El hueco')}"><b>${esc(w[0])}</b></button>` : pon(i, w)).join('')}</div><i class="ori de"></i></div><div class="mesa_">${hue !== undefined ? blo(r.w[hue], 'data-s="1"', 'button').replace('data-s', 'data-pz') : ''}</div>`, hue !== undefined ? _('Pon la pieza en el hueco.') : _('Saca «{0}» del puente.', r.w[r.quita][0]), 'tpu', k, v.r.length > 1 ? v.r.length : 0);
    const P = $('.puen'), C = $('.cam'), pieza = () => $('.mesa_ .blo');
    if (hue === undefined) {
      window.RESP = `.tab [data-i="${r.quita}"]`;
      await new Promise(ok => { $$('.tab .blo').forEach(b => { const saca = () => { if (P.classList.contains('ya')) return; if (+b.dataset.i !== r.quita) { niega(b); fx('mal'); hazT(_('Esa déjala. Saca «{0}».', r.w[r.quita][0])); return; } P.classList.add('ya'); fx('quita'); viaja([b], () => { const h = document.createElement('button'); h.className = 'blo hoyo'; h.dataset.i = r.quita; h.innerHTML = `<b>${esc(r.w[r.quita][0])}</b>`; b.replaceWith(h); b.style.translate = ''; b.removeAttribute('data-i'); b.dataset.pz = 1; b.onpointerdown = b.onpointermove = b.onpointerup = b.onclick = null; $('.mesa_').append(b); }); ok(); }; mano_(b, { toca: saca, suelta: (X, Y, x, y) => { if (Math.hypot(x, y) < 34) return false; saca(); return +b.dataset.i === r.quita || !!b.dataset.pz; } }); }); });
      window.RESP = '';
      if (!r.cae) { await espera(260); P.classList.add('junta'); salto(C); fx('bien'); await dice(r.d, r.n, 'bien'); if (k < v.r.length - 1) await pieT('', _('Ahora mira la otra')); continue; }
      await espera(180); P.classList.add('roto', 'cayo'); fx('grito'); setTimeout(() => fx('retumba'), 260); cara(C, 1); await dice(null, r.n, 'mal'); await espera(500); hazT(_('Devuelve la pieza a su sitio.'));
    } else { window.RESP = ''; niega(C); if (r.n0) await dice(null, r.n0); }
    window.RESP = '.mesa_ .blo'; const H = $('.tab .hoyo');
    await new Promise(ok => { const mete = () => { const b = pieza(); if (!b) return; fx('sello'); viaja([b], () => { H.replaceWith(b); b.disabled = true; b.style.translate = ''; }); P.classList.remove('roto', 'cayo'); ok(); }; H.onclick = mete; mano_(pieza(), { toca: mete, suelta: (X, Y) => { if (!dentroDe(X, Y, H, 40)) return false; mete(); return true; } }); });
    window.RESP = ''; P.classList.add('cruza'); cara(C, 0); salto(C); polvo(C); await espera(300); fx('bien'); await dice(r.d, r.fin || '', 'bien'); if (k < v.r.length - 1) await pieT('', _('Otra'));
  }
};
/* ── TREN ── los huecos entre vagones también se tocan */
ACTO.tren = async v => {
  for (const [k, r] of v.r.entries()) {
    const n = r.w.length, sitios = Object.keys(r.si).map(Number), hechos = new Set(); let en = r.de ?? -1, oc = false;
    tabla(_('Cómo funciona'), v.c, `<div class="ver_">${v.ver ? im(v.ver.i, v.ver.ef) : v.q ? persona(v.q) : ''}${v.con ? im(v.con, 'con') : ''}</div><div class="via ${v.sand ? 'sand' : ''}" style="--l:${largo([...r.w, r.s]) + n * .8}"><div class="vag"></div></div><div class="mesa_"></div>`, r.hz || _('Lleva «{0}» a su sitio: arrástralo o toca un hueco.', r.s[0]), 'ttr', k, v.r.length > 1 ? v.r.length : 0);
    const V = $('.vag'), M = $('.mesa_'), pz = () => $('[data-pz]');
    const pinta = () => { const W = r.w.map(w => blo(w)); V.innerHTML = Array.from({ length: n + 1 }, (_, g) => `${g === en ? blo(r.s, 'data-pz="1"', 'button') : `<button class="gan" data-g="${g}" aria-label="${g + 1}"></button>`}${W[g] || ''}`).join(''); M.innerHTML = en < 0 ? blo(r.s, 'data-pz="1"', 'button') : ''; };
    const meta = () => { const f = sitios.find(s => !hechos.has(s)); window.RESP = f === undefined ? '' : `.vag [data-g="${f}"]`; };
    pinta(); if (r.antes) await dice(r.antes); meta();
    await new Promise(ok => {
      const pon = async g => {
        if (oc || g === en) return; oc = true; const antes = en, s = r.si[g]; viaja([pz(), ...$$('.vag span.blo')], () => { }); const p0 = pz().getBoundingClientRect(); en = g; pinta(); const p1 = pz().getBoundingClientRect(); bot_(pz(), [{ transform: `translate(${p0.left - p1.left}px,${p0.top - p1.top}px)` }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2,1.2,.4,1)' }); fx('sello'); arma();
        if (!s) { await espera(380); if (!vivoT()) return; fx('mal'); $('.via').classList.add('desc'); await dice(null, r.mal || _('Ahí se descarrila. Prueba en otro hueco.'), 'mal'); await espera(500); if (!vivoT()) return; $('.via').classList.remove('desc'); en = antes; pinta(); arma(); oc = false; return; }
        window.RESP = ''; hechos.add(g); await espera(330); if (!vivoT()) return; if (s.w) { V.innerHTML = s.w.map(w => blo(w)).join(''); V.parentNode.style.setProperty('--l', largo(s.w)); } $('.via').classList.add('anda'); fx('puerta'); $('.ver_').classList.add('ya'); await dice(s.d, s.n, 'bien');
        if (hechos.size === sitios.length) return ok(); hazT(_('Ahora prueba en el otro hueco.')); await espera(500); if (!vivoT()) return; $('.via').classList.remove('anda'); V.parentNode.style.setProperty('--l', largo([...r.w, r.s]) + n * .8); pinta(); arma(); oc = false; meta();
      };
      const arma = () => { $$('.gan').forEach(b => { b.onclick = () => pon(+b.dataset.g); }); mano_(pz(), { toca: () => { niega(pz()); hazT(_('Arrástralo hasta un hueco, o toca el hueco.')); }, mueve: X => { const G = $$('.gan').map(e => [e, Math.abs(e.getBoundingClientRect().left + e.offsetWidth / 2 - X)]).sort((a, b) => a[1] - b[1]); $$('.gan').forEach(e => e.classList.toggle('abre', e === G[0][0])); }, suelta: (X, Y) => { const g = $('.gan.abre'), T = $('.via').getBoundingClientRect(); $$('.gan').forEach(e => e.classList.remove('abre')); if (!g || Math.abs(Y - T.top - T.height / 2) > T.height * .9 + 30) return false; pon(+g.dataset.g); return true; } }); }; arma();
    });
    window.RESP = ''; if (k < v.r.length - 1) await pieT(r.fin, _('Sigue'));
  }
};
/* ── HUECO ── la pregunta entra donde estaba la respuesta */
ACTO.hueco = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="ver_">${persona(v.resp.q)}</div><div class="encia" style="--l:${largo(v.w)}">${v.w.map((w, i) => blo(w, `data-i="${i}"`, i === v.i ? 'button' : 'span')).join('')}</div><div class="mesa_"></div>`, _('Saca «{0}»: jálala hacia arriba.', v.w[v.i][0]), 'thu'); const R = $(`.encia [data-i="${v.i}"]`); await dice(v.antes);
  window.RESP = '.encia button'; await new Promise(ok => { const saca = () => { fx('uh'); fx('quita'); const h = document.createElement('button'); h.className = 'blo hoyo'; h.innerHTML = '<b>?</b>'; const b = R.getBoundingClientRect(); h.style.minWidth = b.width + 'px'; const c = R.cloneNode(true), t = TT().getBoundingClientRect(); c.className += ' vol'; c.style.cssText = `left:${b.left - t.left}px;top:${b.top - t.top}px;translate:none`; TT().append(c); (bot_(c, [{ transform: 'none' }, { transform: 'translateY(-150px) rotate(38deg)', opacity: 0 }], { duration: 700, easing: 'ease-out' }) || {}).onfinish = () => c.remove(); if (CALMA) c.remove(); R.replaceWith(h); ok(); }; mano_(R, { eje: 'y', toca: saca, suelta: (X, Y, x, y) => { if (y > -26) return false; saca(); return true; } }); });
  window.RESP = ''; await dice(null, v.n1 || _('Queda el hueco. Ahí mismo va la pregunta.')); $('.mesa_').innerHTML = blo(v.p, 'data-pz="1"', 'button'); bot_($('.mesa_ .blo'), [{ transform: 'scale(0)' }, { transform: 'none' }]); hazT(_('Pon «{0}» en el hueco.', v.p[0])); const H = $('.encia .hoyo');
  window.RESP = '.mesa_ .blo'; await new Promise(ok => { const b = $('.mesa_ .blo'), mete = () => { fx('sello'); viaja([b], () => { H.replaceWith(b); b.style.translate = ''; b.disabled = true; }); ok(); }; H.onclick = mete; mano_(b, { toca: mete, suelta: (X, Y) => { if (!dentroDe(X, Y, H, 40)) return false; mete(); return true; } }); });
  window.RESP = ''; hazT(''); await espera(300); if (v.w2) $('.encia').innerHTML = v.w2.map(w => blo(w)).join(''); await dice(v.preg, '', 'bien'); await espera(250); const P = $('.ver_ .per'); salto(P); fx('ding'); await dice(v.resp, v.n, 'bien');
};
/* ── LA CUESTA ── la voz se levanta con el dedo */
ACTO.sube = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="ver_">${persona(v.resp.q)}</div><div class="cue" style="--l:${largo(v.w)};--u:0">${v.w.map((w, i, L) => blo(w, `style="--i:${(i / (L.length - 1)) ** 2}"`, i === L.length - 1 ? 'button' : 'span')).join('')}<svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true"><path/></svg></div>`, _('Agarra el final de la frase y súbelo.'), 'tcu'); const C = $('.cue'); let u = 0, arriba = false;
  const pon = k => { u = Math.max(0, Math.min(1, k)); C.style.setProperty('--u', u); $('path', C).setAttribute('d', `M0 36Q62 36 100 ${36 - 34 * u}`); }; pon(0); await dice(v.antes); window.RESP = '.cue button';
  for (const [d, w, n] of [[v.des, v.w2, v.n], [v.antes, v.w, v.nb]]) {
    await new Promise(ok => { const B = $('.cue button'), va = k => { if (k !== !arriba) return pon(+arriba); arriba = k; pon(+k); fx(k ? 'magia' : 'liga'); ok(); }; let u0; mano_(B, { eje: 'y', toca: () => va(!arriba), mueve: (X, Y, x, y) => { u0 ??= u; pon((arriba ? 1 : 0) - y / 90); return true; }, suelta: () => { u0 = undefined; if (arriba ? u < .45 : u > .55) va(!arriba); else pon(+arriba); return true; } }); });
    window.RESP = ''; const B = $$('.cue .blo'); w.forEach((x, i) => { if (B[i]) $('b', B[i]).textContent = llena(x[0]); }); C.classList.toggle('arriba', arriba); await dice(d, n, arriba ? 'bien' : ''); if (arriba) { await espera(250); salto($('.ver_ .per')); await dice(v.resp, v.n); hazT(_('Ahora bájalo y escucha la diferencia.')); window.RESP = '.cue button'; }
  }
};
/* ── TOCA ── cada cosa hace lo suyo */
const EF = {
  salta: e => { fx('liga'); bot_(e, [{ transform: 'none' }, { transform: 'translate(-34%,-46%) rotate(-14deg)' }, { transform: 'translate(-10%,0) scale(1.12,.86)' }, { transform: 'translate(30%,-42%) rotate(12deg)' }, { transform: 'none' }], { duration: 1000, easing: 'ease-in-out' }); },
  quieto: e => { fx('toque'); polvo(e, 4); }, derrama: e => { e.classList.add('moja'); fx('uh'); }, unico: e => { e.classList.add('brilla'); fx('ding'); }, cuenta: e => { e.classList.add('mult'); [0, 110, 220].forEach(t => setTimeout(() => fx('carta'), t)); },
  firme: e => { niega(e); fx('golpes'); e.classList.add('fijo'); }, cae: e => { e.classList.add('cayo'); fx('quita'); setTimeout(() => fx('sello'), 340); }, despega: e => { e.classList.add('sinet'); fx('carta'); salto(e); }, senala: e => { salto(e); fx('ding'); }
};
ACTO.toca = async v => {
  tabla(_('Cómo funciona'), v.c, `${v.q ? `<div class="ver_">${persona(v.q)}</div>` : ''}<div class="toc n${v.it.length} ${v.it[0].x ? 'tex' : ''}">${v.it.map((o, i) => `<button data-i="${i}">${o.x ? blo([o.x, o.co]) : `<span class="ci">${im(o.i)}${o.ef === 'cuenta' ? im(o.i, 'k1') + im(o.i, 'k2') : ''}</span>`}<em class="${o.e0 ? 'pre' : ''}">${o.e0 || o.et || ''}</em></button>`).join('')}</div>`, v.hz || _('Tócalas una por una y mira qué hacen.'), 'tto'); const V = new Set(); let oc = false; if (v.antes) await dice(...v.antes);
  await new Promise(ok => { const sig = () => { window.RESP = V.size < v.it.length ? '.toc > button:not(.h)' : ''; }; sig(); $('.toc').onclick = async w => { const b = w.target.closest('[data-i]'); if (!b || oc) return; oc = true; window.RESP = ''; const o = v.it[b.dataset.i]; $$('.toc .brilla,.toc .trio').forEach(e => e.classList.remove('brilla', 'mult')); EF[o.ef || 'senala'](b); b.classList.add('h'); V.add(b.dataset.i); await dice(o.d, o.n, 'bien'); oc = false; if (V.size === v.it.length) ok(); else sig(); }; });
};
/* ── SUELTA ── llevar la cosa adonde va */
ACTO.suelta = async v => {
  const L = Array.isArray(v.o) ? v.o : null, zi = z => z.t ? `<b class="zt">${z.t}</b>` : !z.i ? '' : z.i.startsWith('p_') ? lug(z.i) : im(z.i);
  tabla(_('Cómo funciona'), v.c, `<div class="zonas n${v.z.length} ${v.sitio || ''}">${v.mueble ? v.mueble.map(m => im(m, 'mu m-' + m)).join('') : ''}${v.z.map((z, i) => `<button data-z="${i}" class="${v.sitio ? 'sit' : ''}" ${v.sitio ? `style="left:${z.x}%;top:${z.y}%"` : ''}>${zi(z)}<span class="cabe"></span>${z.et ? `<em>${esc(z.et)}</em>` : ''}</button>`).join('')}</div><div class="mesa_ gra"></div>`, v.hz || (L ? _('Lleva cada cosa a su sitio.') : _('Llévaselo a cada uno y mira cómo cambia la frase.')), 'tsu'); const M = $('.mesa_'), Z = $$('.zonas [data-z]'), V = new Set(); let k = 0, oc = false;
  const saca = () => { const o = L ? L[k] : v.o; M.innerHTML = `<button data-o="1">${im(o.i)}${o.tx ? `<b>${esc(o.tx)}</b>` : ''}</button>`; const b = $('button', M); bot_(b, [{ transform: 'translateY(60px) scale(.4)', opacity: 0 }, { transform: 'none', opacity: 1 }]); mano_(b, { toca: () => { niega(b); hazT(_('Arrástralo, o toca el sitio.')); }, mueve: (X, Y) => Z.forEach(z => z.classList.toggle('sobre', dentroDe(X, Y, z))) && 0, suelta: (X, Y) => { Z.forEach(z => z.classList.remove('sobre')); const z = Z.filter(z => dentroDe(X, Y, z)).sort((a, b) => dist(X, Y, a) - dist(X, Y, b))[0]; if (!z) return false; return pon(z), true; } }); };
  const dist = (X, Y, e) => { const b = e.getBoundingClientRect(); return Math.hypot(X - b.left - b.width / 2, Y - b.top - b.height / 2); }, sig = () => { window.RESP = L ? (k < L.length ? `.zonas [data-z="${L[k].z}"]` : '') : V.size < v.z.length ? '.zonas [data-z]:not(.h)' : ''; }; let ok;
  const pon = async z => {
    if (oc) return; const i = +z.dataset.z, o = L ? L[k] : v.o, zz = v.z[i], b = $('button', M); if (!b) return; if (L && o.z !== i) { niega(z); fx('mal'); b.style.translate = ''; hazT(o.mal || v.mal || _('Ahí no va. Prueba en el otro.')); return; } oc = true; window.RESP = ''; if (!L) $$('.cabe').forEach(c => { c.innerHTML = ''; });
    viaja([$('img', b)], () => { const I = $('img', b); $('.cabe', z).append(I); }); M.innerHTML = ''; fx('sello'); z.classList.add('h'); V.add(i); setTimeout(() => { salto($('img', z)); }, 260); const d = L ? o.d : zz.d; await espera(240); await dice(d, L ? o.n : zz.n, 'bien'); oc = false; k++; if (L ? k === L.length : V.size === v.z.length) return ok(); if (!L) { await espera(250); if (!vivoT()) return; $$('.cabe').forEach(c => { c.innerHTML = ''; }); } saca(); sig();
  };
  if (v.antes) await dice(...v.antes); saca(); await new Promise(r => { ok = r; Z.forEach(z => { z.onclick = () => pon(z); }); sig(); }); window.RESP = '';
};
/* ── CUÁNTOS ── cada jalón echa más */
ACTO.cuantos = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="monton"></div><strong class="cta"></strong>${cuerdaT('mas', v.bt || _('Más'))}`, _('Jala la cuerda.'), 'tcn'); const M = $('.monton');
  const echa = n => { M.innerHTML = ''; const t = Math.min(n, 46); M.className = 'monton ' + (n === 1 ? 'uno' : n < 13 ? 'poco' : 'mil'); for (let i = 0; i < t; i++) { M.insertAdjacentHTML('beforeend', im(v.i)); const e = M.lastElementChild; if (n >= 13) { e.style.left = (i * 37 % 100) - 8 + '%'; e.style.bottom = Math.floor(i / 8) * 13 - 6 + '%'; } bot_(e, [{ transform: `translateY(-${240 + i * 9}px) rotate(${i * 47 % 90 - 45}deg)` }, { transform: `rotate(${n >= 13 ? i * 53 % 60 - 30 : 0}deg)` }], { duration: 460, delay: Math.min(i * 34, 700), fill: 'both', easing: 'cubic-bezier(.3,1.25,.5,1)' }); if (i < 9) setTimeout(() => fx('carta'), 260 + i * 60); } $('.cta').textContent = n === 1000 ? '1 000' : n; bot_($('.cta'), [{ transform: 'scale(1.7)' }, { transform: 'none' }]); };
  for (const [i, n] of v.n.entries()) { window.RESP = '#mas'; await new Promise(ok => jala($('#mas'), ok)); window.RESP = ''; if (n) echa(n); else { M.innerHTML = ''; $('.cta').textContent = '0'; fx('viento'); } await dice(v.d[i][0], v.d[i][1] || '', 'bien'); if (i < v.n.length - 1) hazT(_('Otra vez: jala la cuerda.')); }
};
/* ── RUEDA ── un trozo se queda y el otro gira */
ACTO.rueda = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="ver_"><img class="gris" src="${src(v.r[0][1])}" alt=""></div><div class="rue ${v.lado || ''}">${blo([v.a, 'v'])}<button class="gira" aria-label="${_('Girar')}"><span></span></button></div>`, _('Gira la rueda con el dedo, o tócala.'), 'tru'); let i = -1, oc = false; const G = $('.gira'), V = new Set();
  await new Promise(ok => { const va = async s => { if (oc) return; oc = true; i = (i + s + v.r.length) % v.r.length; const [t, q, d, n] = v.r[i]; window.RESP = ''; fx('tic1'); setTimeout(() => fx('tic1'), 90); bot_($('span', G), [{ transform: 'none' }, { transform: `translateY(${-110 * s}%)` }], { duration: 130, easing: 'ease-in' }); await espera(120); $('span', G).innerHTML = `<b>${esc(t)}</b>${leeH(t, 'i')}`; bot_($('span', G), [{ transform: `translateY(${110 * s}%)` }, { transform: 'none' }], { duration: 260 }); $('.ver_').innerHTML = GENTE[q] || q === 'yo' ? persona(q) : im(q); salto($('.ver_ > *')); V.add(i); await dice(d, n, 'bien'); oc = false; if (V.size === v.r.length) ok(); else window.RESP = '.rue .gira'; }; mano_(G, { eje: 'y', toca: () => va(1), mueve: () => true, suelta: (X, Y, x, y) => { if (Math.abs(y) > 14) va(y < 0 ? 1 : -1); return true; } }); window.RESP = '.rue .gira'; $('span', G).innerHTML = '<b>?</b>'; });
};
/* ── PRUEBA ── se lanza la frase y la cara lo dice todo */
const REAC = {
  susto: P => { cara(P, 1); fx('grito'); bot_(P, [{ transform: 'none' }, { transform: 'translateY(-22%) scale(.9,1.14)' }, { transform: 'translateY(0) scale(1.08,.9)' }, { transform: 'none' }], { duration: 640 }); P.classList.add('ay'); }, bravo: P => { P.classList.add('rojo'); fx('mal'); niega(P); }, bien: P => { fx('bien'); salto(P); P.classList.add('cora'); },
  hielo: P => { P.classList.add('hielo'); fx('chispa'); }, nada: () => { fx('grillos'); }, rollo: P => { fx('viento'); P.insertAdjacentHTML('beforeend', `<div class="rollo">${Array(60).fill('<i></i>').join('')}</div>`); }
};
ACTO.prueba = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="ver_ gr_">${persona(v.q)}<span class="cosa_"></span></div><div class="burs">${v.b.map((b, i) => `<button data-b="${i}"><b>${esc(llena(b.d.t))}</b>${leeH(llena(b.d.t), 'i')}</button>`).join('')}</div>`, v.hz || _('Lánzale las dos frases, una por una.'), 'tpr'); const P = $('.ver_ .per'), B = $('.burs'), V = new Set(); let oc = false;
  await new Promise(ok => { const sig = () => { window.RESP = '.burs [data-b]:not(.h)'; }; sig(); $$('button', B).forEach(b => { const lanza = async () => { if (oc) return; oc = true; window.RESP = ''; const x = v.b[b.dataset.b]; P.className = 'per'; cara(P, 0); $('.rollo')?.remove(); $('.cosa_').innerHTML = ''; const a = b.getBoundingClientRect(), z = P.getBoundingClientRect(); b.classList.add('h'); b.style.translate = ''; bot_(b, [{ transform: 'none' }, { transform: `translate(${z.left + z.width / 2 - a.left - a.width / 2}px,${z.top + z.height * .4 - a.top}px) scale(.25) rotate(-20deg)`, opacity: .3 }], { duration: 380, easing: 'ease-in' }); fx('viento'); await dice(x.d); if (!vivoT()) return; const [ef, co] = (x.ef || 'bien').split(':'); REAC[ef](P); if (co) { $('.cosa_').innerHTML = im(co); bot_($('.cosa_ img'), [{ transform: 'translateY(-200px)' }, { transform: 'none' }], { duration: 520 }); } if (x.r) { await espera(200); await dice(x.r, x.n, ef === 'bien' ? 'bien' : ''); } else { const D = $('#pan .dic'); D.insertAdjacentHTML('beforeend', `<p>${esc(llena(x.n))}</p>`); D.classList.add(ef === 'bien' ? 'bien' : 'mal'); await espera(700); } V.add(b); oc = false; if (V.size === v.b.length) ok(); else { sig(); hazT(_('Ahora la otra.')); } }; mano_(b, { toca: lanza, suelta: (X, Y, x, y) => { if (y > -40) return false; lanza(); return true; } }); }); });
};
/* ── LINTERNA ── a oscuras hasta que alumbras */
ACTO.linterna = async v => {
  const luz = (T, f) => { const O = $('.osc_', T), m = w => { const b = T.getBoundingClientRect(), x = w.clientX - b.left, y = w.clientY - b.top; O.style.setProperty('--x', x + 'px'); O.style.setProperty('--y', y + 'px'); f(w.clientX, w.clientY); }; T.onpointerdown = T.onpointermove = m; };
  if (v.pal) for (const [k, [w, s, d, n]] of v.pal.entries()) {
    tabla(_('Cómo funciona'), v.c, `<div class="fan">${[...w].map((c, i) => `<button class="${i >= s ? 'mu' : ''}" data-i="${i}" ${c === ' ' ? 'disabled' : ''}>${c === ' ' ? '&nbsp;' : c}</button>`).join('')}</div><div class="osc_"></div>`, _('Pasa la luz por la palabra: las letras que no suenan salen volando.'), 'tli', k, v.pal.length > 1 ? v.pal.length : 0); window.RESP = '.fan .mu:not(.va)'; let q = w.length - s;
    await new Promise(ok => { const va = b => { if (b.classList.contains('va')) return; if (!b.classList.contains('mu')) { b.classList.add('oye'); return; } b.classList.add('va'); fx('uh'); if (!--q) { window.RESP = ''; ok(); } }; luz(TT(), (X, Y) => $$('.fan button').forEach(b => dentroDe(X, Y, b, 4) && va(b))); $('.fan').onclick = e => { const b = e.target.closest('button'); if (b) va(b); }; });
    await espera(350); TT().classList.add('claro'); await dice(d, n, 'bien'); if (k < v.pal.length - 1) await pieT('', _('Otra'));
  } else {
    tabla(_('Cómo funciona'), v.c, `<div class="esco">${v.it.map((o, i) => `<button data-i="${i}" style="left:${o.x}%;top:${o.y}%">${im(o.i)}</button>`).join('')}</div><div class="osc_"></div>`, v.hz || _('Mueve la luz con el dedo y encuentra lo que hay.'), 'tli'); const V = new Set(); let oc = false;
    await new Promise(ok => { const sig = () => { window.RESP = '.esco [data-i]:not(.h)'; }, ve = async b => { if (oc || b.classList.contains('h')) return; oc = true; window.RESP = ''; const o = v.it[b.dataset.i], t = TT().getBoundingClientRect(), r = b.getBoundingClientRect(), O = $('.osc_'); O.style.setProperty('--x', r.left + r.width / 2 - t.left + 'px'); O.style.setProperty('--y', r.top + r.height / 2 - t.top + 'px'); b.classList.add('h'); V.add(b); fx(o.no ? 'grillos' : 'ding'); salto(b); if (o.d) await dice(o.d, o.n, 'bien'); else await dice(null, o.n); oc = false; if (V.size === v.it.length) ok(); else sig(); }; sig(); luz(TT(), (X, Y) => { if (!oc) $$('.esco button').forEach(b => dentroDe(X, Y, b, -6) && ve(b)); }); $('.esco').onclick = e => { const b = e.target.closest('button'); if (b) ve(b); }; }); await espera(200); TT()?.classList.add('claro');
  }
};
/* ── MANDO ── las herramientas que ya tienes: aprietas una y eliges con qué */
ACTO.mando = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="ver_ gr_">${persona('yo')}<span class="cosa_"></span></div><div class="op3"></div><div class="mandos">${v.h.map((h, i) => `<button data-h="${i}" class="blo c-${h.co}"><b>${esc(h.t)}</b>${leeH(h.t, 'i')}</button>`).join('')}</div>`, _('Aprieta una herramienta.'), 'tma'); const V = new Set(), P = $('.ver_ .per'), O = $('.op3'); let a = -1, oc = false; const sig = () => { window.RESP = a < 0 ? '.mandos [data-h]:not(.h)' : '.op3 [data-c="0"]'; }; sig();
  await new Promise(ok => {
    $('.mandos').onclick = w => { const b = w.target.closest('[data-h]'); if (!b || oc) return; a = +b.dataset.h; fx('sello'); $$('.mandos button').forEach(e => e.classList.toggle('s', e === b)); O.innerHTML = v.h[a].cosas.map((c, i) => `<button data-c="${i}">${c.i.startsWith('p_') ? lug(c.i) : im(c.i)}</button>`).join(''); $$('button', O).forEach((e, i) => bot_(e, [{ transform: 'translateY(-160px) rotate(30deg)' }, { transform: 'none' }], { duration: 480, delay: i * 90, fill: 'backwards' })); hazT(_('Ahora toca con qué la usas.')); sig(); };
    O.onclick = async w => { const b = w.target.closest('[data-c]'); if (!b || oc) return; oc = true; window.RESP = ''; const c = v.h[a].cosas[b.dataset.c]; $('img', P).src = src('yo'); $('.cosa_').innerHTML = ''; TT().style.removeProperty('--lu'); TT().classList.remove('viajo'); fx('magia'); if (c.ve) $('img', P).src = src(c.ve); if (c.lu) { TT().style.setProperty('--lu', urlT(c.lu)); TT().classList.add('viajo'); } if (c.tr) { $('.cosa_').innerHTML = im(c.tr); bot_($('.cosa_ img'), [{ transform: 'translateY(-220px)' }, { transform: 'none' }], { duration: 520 }); } salto(P); polvo(P); V.add(a); $$('.mandos button')[a].classList.add('h'); O.innerHTML = ''; a = -1; await dice(c.d, c.n, 'bien'); oc = false; if (V.size === v.h.length) ok(); else { hazT(_('Prueba con otra herramienta.')); sig(); } };
  });
};
/* ── PALANCA ── */
ACTO.palanca = async v => {
  tabla(_('Cómo funciona'), v.c, `<div class="tram ef-${v.ef || 'piso'}"><div class="so"></div><i class="pi iz"></i><i class="pi de"></i></div><button class="pal_" aria-label="${_('Palanca')}"><i></i></button>`, _('Baja la palanca.'), 'tpa'); const T = $('.tram'), Q = $('.pal_'), llena_ = n => { $('.so').innerHTML = Array(n).fill(v.i.startsWith('p_') ? lug(v.i) : im(v.i)).join(''); $('.so').className = 'so n' + n; }; llena_(v.a.n ?? 1); window.RESP = ''; await dice(v.a.d, v.a.n_); let b = false;
  for (const [k, e] of [v.b, v.a].entries()) { window.RESP = '#pan .pal_'; await new Promise(ok => mano_(Q, { eje: 'y', toca: ok, mueve: () => true, suelta: (X, Y, x, y) => { if (Math.abs(y) > 18) ok(); return true; } })); window.RESP = ''; b = !b; Q.classList.toggle('aba', b); fx('cerradura'); if (e.n !== undefined && e.n > 0) llena_(e.n); T.classList.toggle('abre', b); if (!b) salto($('.so')); else fx(v.ef === 'tacha' ? 'sello' : 'uh'); await dice(e.d, e.n_, b ? '' : 'bien'); if (!k) hazT(_('Ahora súbela.')); }
};

/* ── la escena entera de una explicación ── */
async function teatro(p, otra) { const v = typeof p.v === 'function' ? p.v() : p.v; do { otra = 0; await ACTO[v.m](v); window.RESP = ''; const f = $('#pan .lp'); if (!f) return new Promise(() => { }); f.innerHTML = `${v.fin ? `<p class="fin_">${esc(llena(v.fin))}</p>` : ''}<button class="tx2" id="otv">${_('Repetir')}</button><button class="gr" id="va">${_('Entendido')}</button>`; bot_(f, [{ transform: 'translateY(14px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260 }); otra = await Promise.race([clic('#va').then(() => 0), clic('#otv').then(() => 1)]); calla(); } while (otra); }
