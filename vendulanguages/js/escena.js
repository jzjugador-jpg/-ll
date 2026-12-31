/* ── LA ESCENA ── aquí se representa lo que está escrito en cursos/<curso>/clases.js. Una clase es una lista de pasos, y cada paso es una lista: [qué, …].
   ['e', 'texto']                       habla tu compañero. Lo que va entre [ ] es del idioma que aprendes
   ['d', quién, 'frase', 'significa']   habla alguien de la escena          ['y', 'frase', 'significa']  hablas tú
   ['pon', id, x, alto, {q, y, en, de}] aparece algo (x, y y alto en %)     ['va', id, {x, y, h, r, o}, ms]  se mueve      ['sale', id, 'izq|der|cae|puf|sube']
   ['viste', id, q] ['puf', id, q] ['anima', id, 'h|j|s|n'] ['cara', id, 'p'] ['rot', id, 'letrero'] ['piensa', id, q]
   ['f', fondo] ['cam', x, y, z, ms] ['clima', 'nieve|calor|noche|agua|'] ['mus', ambiente] ['fx', sonido] ['ms', 400] ['conf'] ['vista', claro] ['hora', 3] ['liga', a, b] ['let', [[palabra, color]…]]
   ['c', pregunta, [opciones], {antes}] eliges un dibujo · ['p', …] eliges una frase escrita · ['t', …] tocas algo de la escena
      opción: {i: dibujo, n: letrero, en: id, t: 'lo que dices', es, ok, s: [pasos que provoca], e: 'pista si no era'}
   ['tea', nombre, [[dibujo, palabra, significado]…]] se abre el teatro: se actúa la idea y luego salen las palabras. Va siempre ANTES de la actividad que las usa    ['mic', 'frase'] tu voz, si quieres   ['||', [pasos], [pasos]] a la vez
   arrastrar, ['gus', …], ['sacude', ms], ['patina'] y ['grita', …] están en js/gestos.js · ['vuela', …], ['quie', …] y ['traga', …], en js/epico.js · ['cuen', …], ['duele', …] y ['hiela', …], en js/locura.js · ['halla', …] y ['tira', …], en js/caos.js · ['compra', …] y ['soy', …], en js/colmo.js */
const ANCHO = 28.1 / 8.05, E = $('#esc'); let CX, EA;                            // CX: la escena que se está viendo · EA: tu compañero
const MESAS = { dot: [29.1, 73, 31], walt: [52.6, 78.5, 30], gary: [67.4, 79, 31], june: [82.1, 78.5, 30] };
/* ── el sitio: un dibujo grande, una cámara y, delante, la gente ── */
const nueva = (raiz, o = {}) => ({ O: {}, cam: [50, 58, 1], ...o, raiz });
function monta() { E.innerHTML = '<div class="lado"></div><div class="cua"><div class="mun"></div><div class="cl_"></div></div><div class="fre"></div><div class="glo"></div>'; CX = nueva(E, { mun: $('.mun', E), fre: $('.fre', E), cua: $('.cua', E), glo: $('.glo', E), b: $('.que', P), pan: P, N: EA }); }
function fondo(f) {
  const ancho = f === 'diner'; CX.ancho = ancho; CX.f = f; CX.mun.innerHTML = ancho ? `${im('l_diner', 'fo')}<div class="gen"></div>${im('l_diner_f', 'fo')}` : `${im('f_' + f, 'fo').replace('f_p_', 'p_').replace('f_s_', 's_')}<div class="gen"></div>`; repinta(); E.classList.toggle('ancho', ancho);
  for (const k in CX.O) if (!CX.O[k].isConnected) delete CX.O[k]; if (!ancho) CX.cam = [50, 60, 1]; encuadra();
}
/* cuando cambia el clima, el sitio entero cambia de color */
const repinta = () => { const L = $$('.mun .fo', E); L.forEach((e, i) => tine(e).then(u => { const F = $('.lado', E); if (u && F && !i && e.isConnected) F.style.backgroundImage = E.classList.contains('ancho') ? '' : `url(${u})`; })); };
new MutationObserver(M => { if (M.some(m => (m.oldValue || '') !== (E.dataset.clima || ''))) repinta(); }).observe(E, { attributes: true, attributeFilter: ['data-clima'], attributeOldValue: true });
function encuadra(ms = 0) {
  const M = CX.mun; if (!M) return; const h = CX.cua.clientHeight, w = CX.cua.clientWidth, [cx, cy, z] = CX.cam, H = CX.ancho ? h / z : Math.max(w, h) * z, W = CX.ancho ? H * ANCHO : H, x = Math.min(0, Math.max(w - W, w / 2 - W * cx / 100)), y = Math.min(0, Math.max(h - H, h / 2 - H * cy / 100)), h0 = h * 1.4;
  M.style.height = h0 + 'px'; M.style.width = h0 * (CX.ancho ? ANCHO : 1) + 'px'; M.style.transition = CALMA || !ms ? 'none' : `transform ${ms / RAP}ms cubic-bezier(.5,0,.2,1)`; M.style.transform = `translate(${x}px,${y}px) scale(${H / h0})`; if (CX.cua.parentElement === E) { const u = $('#sue').style; u.backgroundSize = `${W}px ${H * 3.4}px`; u.backgroundPosition = `${x + CX.cua.offsetLeft - CX.cua.offsetWidth / 2 + 30}px 100%`; }
}
addEventListener('resize', () => CX?.mun && encuadra());
/* ── una cosa o una persona ── */
const DE = { izq: 'translate(-170%,0)', der: 'translate(170%,0)', cae: 'translate(0,-240%)', aba: 'translate(0,115%)', sube: 'translate(0,-260%)', puf: 'scale(0)' };
function coloca(e, o) { if (o.x !== undefined) e.style.left = o.x + '%'; if (o.y !== undefined) e.style.bottom = o.y + '%'; if (o.h !== undefined) e.style.height = o.h + '%'; if (o.r !== undefined) { e.style.rotate = o.r + 'deg'; if (Math.abs(o.r) > 80) e.style.transformOrigin = '50% 50%'; } if (o.gi) e.style.transformOrigin = '0% 50%'; if (o.o !== undefined) e.style.opacity = o.o; if (o.z !== undefined) e.style.zIndex = o.z; }
async function pon(id, x, h, o = {}) {
  CX.O[id]?.remove(); const e = act(o.q || id, 'ob ' + (o.cl || '')); e.dataset.id = id; if (o.voz) e.dataset.voz = o.voz; e._pers = !!(GEST[o.q || id] || CARAS[o.q || id]); if (o.en) { const [mx, my, mh] = MESAS[o.en]; coloca(e, { x: mx, y: 100 - my, h: mh }); $('.gen', CX.mun).append(e); } else { coloca(e, { x, y: o.y ?? (e._pers ? -2 : 8), h, r: o.r, z: o.z }); (o.mun ? $('.gen', CX.mun) : CX.fre).append(e); }
  if (!e._pers) e.classList.add('cosa'); CX.O[id] = e; [...(GEST[e.dataset.q] || '')].forEach(g => hoja(e.dataset.q, g)); if (o.rot) rotula(e, o.rot); if (o.quieto) return; const de = o.de || (e._pers ? 'aba' : 'puf'); if (de === 'cae') fx('blando'); await mueve(e, [{ transform: 'translateX(-50%) ' + DE[de] }, { transform: 'translateX(-50%)' }], { duration: 460 });
}
async function saca(id, a = 'puf') { const e = CX.O[id]; if (!e) return; delete CX.O[id]; if (e._pers) quitaG(); if (a !== 'puf') fx('viento'); await mueve(e, [{ transform: 'translateX(-50%)' }, { transform: 'translateX(-50%) ' + (a === 'cae' ? DE.aba : DE[a]) }], { duration: 420, fill: 'forwards', easing: 'ease-in' }); e.remove(); }
const rotula = (e, t) => { $('.rot', e)?.remove(); if (!t) return; const x = String(llena(t)), k = /[ぁ-ヶ一-龯]/.test(x), g = x.length > (k ? 3 : 7), z = Math.min(g ? 15 : 24, 84 / (x.length * (k ? 1 : .6))); e.insertAdjacentHTML('beforeend', `<span class="rot pu${g ? ' l' : ''}">${im('etiqueta')}<b style="font-size:${z.toFixed(1)}cqw">${esc(x)}</b></span>`); };
/* ── tu compañero habla ── */
const guiaT = t => esc(t).replace(/\[(.+?)\]/g, (m, x) => `<b>${x}</b>`);
async function guia(t, cx = CX) { if (!t) return; $('.sub_', cx.pan).innerHTML = guiaT(t); const v = VIDA; cx.N.classList.add('dice_'); await habla(GUIAQ, t, cx.N, DIR, UIA === 'en' ? 'en-US' : 'es-419'); cx.N.classList.remove('dice_'); await espera(200); if (cx.muerto) await NUNCA; await sigo(v); }
let GUIAQ = 'earl';
/* las frases, en la letra más grande con la que caben todas, también con su significado */
const cabeP = (cx, C) => { const A_ = $('#app'), v = A_.getAttribute('data-oculta'), H = cx.pan.clientHeight - 20; if (v !== null) A_.removeAttribute('data-oculta'); let z = innerWidth < 760 ? 33 : 30; do C.style.setProperty('--cz', z + 'px'); while ($('.sub_', cx.pan).offsetHeight + cx.b.offsetHeight > H && (z -= 1) > 16); if (v !== null) A_.setAttribute('data-oculta', v); };
/* ── elegir ── tarjetas, frases o cosas de la escena: siempre lo mismo por dentro */
async function pregunta(tipo, t, L, o = {}) {
  const cx = CX, ok = L.findIndex(x => x.ok), ya = new Set(); let mal = 0; if (tipo !== 't') L.forEach((x, i) => x.i && (new Image().src = `img/${x.i}.webp`));
  const A_ = $('#app'), tapa = !CUR.solo && !!(o.antes || tipo === 'p'), ayuda = `<div class="ayd">${t ? `<button class="rep" aria-label="${_('Repetir')}"><i class="cr">${im(EA.dataset.q)}</i>${ALT}${tapa ? '' : _('Repetir')}</button>` : ''}${tapa ? `<button class="trad">${_('¿Qué significa?')}</button>` : ''}</div>`;
  await guia(t, cx);
  for (;;) {
    if (tapa) A_.setAttribute('data-oculta', o.antes ? 'g' : ''); if (o.antes) await corre(o.antes); let caja, bien;
    if (tipo === 't') { L.forEach((x, i) => { const e = cx.O[x.en]; if (e && !ya.has(i)) { e.classList.add('tocable'); e._a = Array.isArray(x.a) ? x.a : x.a && cx.O[x.a]; e.toggleAttribute('data-arr', !!e._a); e.dataset.i = i; e.tabIndex = 0; e.setAttribute('role', 'button'); } }); bien = cx.O[L[ok].en]; cx.b.innerHTML = ayuda; }
    else {
      cx.b.innerHTML = ayuda + (tipo === 'c' ? `<div class="car${L.length > 3 ? ' m' : ''}">${L.map((x, i) => `<button class="ca${x.i ? '' : ' nu'}" data-i="${i}" aria-label="${esc(llena(x.n || x.t || ''))}"${ya.has(i) ? ' disabled' : ''}>${x.i ? im(x.i, /^[pf]_/.test(x.i) ? 'lu' : '') : ''}${x.n ? `<b${llena(x.n).length > (x.i ? 7 : 3) ? ' class="la"' : ''}>${esc(sig(x.n))}</b>` : ''}</button>`).join('')}</div>`
        : `<div class="coms">${L.map((x, i) => `<button class="com" data-i="${i}"${ya.has(i) ? ' disabled' : ''}>${esc(llena(x.t))}${lee(x.t)}<small>${esc(sig(x.es || ''))}</small></button>`).join('')}</div>`); caja = cx.b.lastChild; if (tipo === 'p') cabeP(cx, caja); bien = $(`[data-i="${ok}"]`, caja);
    }
    /* un globo nunca tapa lo que hay que tocar */
    if (tipo === 't') { const R = cx.glo.querySelector('.globo')?.getBoundingClientRect(); if (R && $$('.tocable', cx.raiz).some(e => { const r = e.getBoundingClientRect(); return r.left < R.right && r.right > R.left && r.top < R.bottom - 14 && r.bottom > R.top; })) quitaG(); }
    /* si tocas a tu compañero, lo repite */
    let rep = 0; const otra = async v => { if (v.target.closest('.trad')) { fx('toque'); A_.hasAttribute('data-oculta') ? A_.removeAttribute('data-oculta') : A_.setAttribute('data-oculta', o.antes ? 'g' : ''); return; } if (rep || v.target.closest('button:not(.rep)')) return; rep = 1; fx('toque'); await habla(GUIAQ, t, cx.N, DIR, UIA === 'en' ? 'en-US' : 'es-419'); for (const p of o.antes || []) if (rep && p[0] === 'd') await habla(cx.O[p[1]]?.dataset.voz || p[1], p[2], cx.O[p[1]]); rep = 0; }; if (t) cx.pan.addEventListener('click', otra);
    const zona = tipo === 't' ? cx.raiz : cx.b, sel = tipo === 't' ? '.tocable' : '.ca,.com', una = L.length === 1; const MU = v => ensena(bien, bien._a ? [bien._a] : [], v, cx.capa); if (mal > 1 || una || tipo === 't') MU(una ? Infinity : 2); else if (caja && !(cx.rep_ > 1)) { cx.rep_ = (cx.rep_ || 0) + 1; repasa($$(sel, caja).filter(e => !e.disabled), cx.capa); }
    const lento = setInterval(() => { if (!$('.ense') && !$('.lleva')) MU(2); }, (tipo === 't' ? 6000 : 14000) / RAP), b = await toca(zona, sel, bien, ya.size < L.length - 1 ? $$(sel, zona).find(e => e !== bien && !e.disabled) : null); clearInterval(lento); if (rep) { rep = 0; calla(); } cx.pan.removeEventListener('click', otra); const i = +b.dataset.i, x = L[i];
    $$('.tocable', cx.raiz).forEach(e => { e.classList.remove('tocable'); e._a = 0; e.removeAttribute('data-arr'); e.removeAttribute('role'); e.removeAttribute('tabindex'); }); limpia(cx.pan); A_.removeAttribute('data-oculta');
    if (x.t && !x.mudo) await dice('yo', x.t, x.es); quitaG(); if (x.ok) { if (!x.callado) { fx('bien'); cx.O.yo && anima(cx.O.yo, 'j'); } await corre(x.s); return; }
    mal++; ya.add(i); if (x.s) await corre(x.s); else fx('blando'); quitaG(); await guia(x.e || _('Prueba otra vez.'), cx);
  }
}
/* esperar un toque. Para las pruebas se dice cuál es el bueno (RESP) y uno malo (MAL) */
const toca = (zona, sel, bien, mal) => new Promise(r => { window.RESP = bien; window.MAL = mal; const f = v => { const b = v.target.closest?.(sel); if (!b || !zona.contains(b) || b.disabled) return; if (v.type === 'keydown' && !['Enter', ' '].includes(v.key)) return; if (v.type === 'keydown' && b.tagName === 'BUTTON') return; zona.removeEventListener('click', f); zona.removeEventListener('keydown', f); window.RESP = window.MAL = null; quita(); apaga(); fx('toque'); r(b); }; const quita = arrastra(zona, sel, (b, dx, dy) => { const a = b._a, si = b.matches('.ca,.com') ? dy < -70 : Array.isArray(a) ? (dx * a[0] + dy * a[1]) / Math.hypot(...a) > 45 : a && encima(b, a); if (!si) return false; queda(b, dx, dy); f({ target: b, type: 'suelta' }); return true; }, b => b._a || b.matches('.ca,.com')); zona.addEventListener('click', f); zona.addEventListener('keydown', f); });
const ALT = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5h3.6L13 5v14l-5.4-4.5H4z" fill="currentColor"/><path d="M16 9a4.5 4.5 0 0 1 0 6M18.6 6.5a8 8 0 0 1 0 11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
const sigue = async (cx = CX, L) => { cx.b.innerHTML = L ? FLECHA().replace('<svg', `<span>${L}</span><svg`) : FLECHA(); await toca(cx.b, '.fle', $('.fle', cx.b)); limpia(cx.pan); };
/* ── hablar ── */
async function dice(id, t, es) { const v = VIDA, cx = CX, e = cx.O[id], q = e?.dataset.voz || (id === 'yo' ? 'yo' : id); globo(cx, e, t, es); await habla(q, t, e); await espera(280); if (cx.muerto) await NUNCA; await sigo(v); }
/* lo que ve quien perdió los lentes: un borrón que podría ser cualquier cosa */
async function vista(claro) {
  const V = document.createElement('div'); V.className = 'vista_'; V.innerHTML = `${im('f_barra', 'vf fo')}<div class="v1">${im('yo')}${claro ? `<span class="rot pu">${im('etiqueta')}<b>${esc(S.n)}</b></span>` : ''}</div>${claro ? '' : `<div class="v2">${im('perchero')}</div>`}<i></i>`; CX.raiz.append(V); quitaG(); await tine($('.vf', V)); V.offsetWidth; V.classList.add('ve'); await espera(900); V.classList.add(claro ? 'cl' : 'pe'); if (claro) fx('ding'); await espera(1700); V.classList.remove('ve'); await espera(350); V.remove();
}
/* un reloj de verdad: las agujas corren hasta la hora que dijiste */
async function hora(h, ms = 1100) { let r = $('.rel', CX.fre); if (!r) { r = document.createElement('div'); r.className = 'rel'; r.innerHTML = `${im('s_reloj')}<i class="ho"></i><i class="mi"></i>`; r._h = 0; CX.fre.append(r); CX.O.reloj = r; r.dataset.id = 'reloj'; } if (h < 0) { r.remove(); delete CX.O.reloj; return; } let d = h - r._h % 12; if (d <= 0) d += 12; r._h += d; r.style.setProperty('--t', ms / RAP + 'ms'); r.offsetWidth; r.style.setProperty('--h', r._h * 30 + 'deg'); r.style.setProperty('--m', r._h * 360 + 'deg'); fx('tictac'); await espera(ms + 200); }
/* una liga elástica entre dos cosas */
function liga(a, b) { $('.liga', CX.fre)?.remove(); if (!a) return; const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS('http://www.w3.org/2000/svg', 'path'), cx = CX; s.setAttribute('class', 'liga'); s.append(p); cx.fre.prepend(s); const v = () => { const A_ = cx.O[a], B_ = cx.O[b]; if (!s.isConnected || !A_ || !B_) return s.remove(); const x = rect(A_, cx.fre), y = rect(B_, cx.fre), x1 = x.x + x.w * .5, y1 = x.y + x.h * .7, x2 = y.x + y.w * .5, y2 = y.y + y.h * .6; p.setAttribute('d', `M${x1} ${y1}Q${(x1 + x2) / 2} ${Math.max(y1, y2) + 34 - Math.min(34, Math.abs(x2 - x1) / 12)} ${x2} ${y2}`); requestAnimationFrame(v); }; v(); }
/* ── los pasos ── */
async function corre(L) { const v = VIDA, cx = CX; for (const p of L || []) { if (v !== VIDA || cx.muerto) return NUNCA; await paso(p); } if (v !== VIDA || cx.muerto) return NUNCA; }
async function paso(p) {
  const [k, a, b, c, d] = p, O = CX.O, e = O[a];
  switch (k) {
    case 'e': return guia(a);
    case 'd': await dice(a, b, c); return;
    case 'y': await dice('yo', a, b); return;
    case 'q': return quitaG();
    case 'pon': return pon(a, b, c, d);
    case 'va': if (!e) return; { const ms = c || 600; e.style.transition = CALMA ? 'none' : `left ${ms / RAP}ms cubic-bezier(.4,0,.2,1),bottom ${ms / RAP}ms cubic-bezier(.4,0,.2,1),height ${ms / RAP}ms,rotate ${ms / RAP}ms,opacity ${ms / RAP}ms`; e.offsetWidth; coloca(e, b); await espera(ms + 30); } return;
    case 'sale': return saca(a, b);
    case 'viste': return e && void viste(e, b);
    case 'puf': return e && puf(e, b);
    case 'anima': return e && void anima(e, b, c);
    case 'cara': return e && void cara(e, b);
    case 'rot': return e && void rotula(e, b);
    case 'cl': return e && void b.split(' ').forEach(x => e.classList.toggle(x, c !== 0));
    case 'piensa': fx('toque'); globo(CX, e, im(b), '', 'piensa'); return espera(1100);
    case 'f': fondo(a); return;
    case 'fun': { const n = $('.mun', E).cloneNode(true); n.style.zIndex = 1; CX.cua.append(n); fondo(a); await mueve(n, [{ opacity: 1 }, { opacity: 0 }], { duration: 420, fill: 'forwards' }); n.remove(); return; }
    case 'cam': CX.cam = [a, b, c]; encuadra(d ?? 900); return espera(CALMA ? 0 : d ?? 900);
    case 'clima': E.dataset.clima = a || ''; $('.cl_', E).innerHTML = a === 'nieve' ? Array.from({ length: 34 }, () => `<i style="left:${Math.random() * 100}%;animation-delay:-${Math.random() * 6}s;animation-duration:${3 + Math.random() * 4}s;width:${5 + Math.random() * 8}px"></i>`).join('') : ''; return;
    case 'mus': return Musica.pon(a);
    case 'fx': return fx(a);
    case 'ms': return espera(a);
    case 'conf': return confeti();
    case 'vista': return vista(a);
    case 'hora': return hora(a, b);
    case 'liga': return liga(a, b);
    case 'let': return letrero(a);
    case 'c': case 'p': case 't': return pregunta(k, a, b, c);
    case 'sigue': return sigue();
    case 'tea': return teatro(a, b);
    case 'mic': return voz(a);
    case 'gus': return gusto(a, b, c, d);
    case 'quie': return gusto(a, b, c, d, 'charola');
    case 'vuela': return vuela(a, b, c);
    case 'traga': return traga(a, b);
    case 'cuen': return cuen(a, b, c, d);
    case 'duele': return duele(a, b, c);
    case 'halla': return halla(a, b, c, d);
    case 'tira': return tira(a, b, c);
    case 'compra': return compra(a, b, c);
    case 'soy': return soy(a, b, c);
    case 'hiela': return hiela(a, b, c);
    case 'sacude': return sacude(a, b);
    case 'patina': return patina();
    case 'grita': return grita(a, b, c);
    case '||': return Promise.all(p.slice(1).map(corre));
    default: throw Error('paso desconocido: ' + k);
  }
}
/* ── EL TEATRO ── cuando algo te funcionó, se abre un telón y se actúa. Son los mismos pasos, en otro escenario */
const letrero = L => { const t = $('.let span', CX.raiz); $('.let', CX.raiz).classList.toggle('hay', !!L); if (!L) return; const G = CUR.solo ? {} : (UIA === 'en' && GLOSA_EN[S.c] || GLOSA[S.c]); t.innerHTML = '<b>' + L.map(([x, c]) => `<em class="k${c || 'a'}">${esc(llena(x))}${S.c === 'ja' && !/^[·…]$/.test(x) ? `<i class="lee">${esc(romaji(llena(x)))}</i>` : ''}${G[x] ? `<small>${esc(G[x])}</small>` : ''}</em>`).join(' ') + '</b>';
  let z = innerWidth < 760 ? 84 : 76; const tope = (S.c === 'ja' ? 140 : 122) - (innerHeight < 700 ? 22 : 0); do t.style.fontSize = z + 'px'; while ((t.scrollWidth > t.clientWidth + 1 || t.offsetHeight > tope) && (z -= 2) > 20); mueve(t, [{ transform: 'rotateX(80deg)' }, { transform: 'none' }], { duration: 300 }); };
async function teatro(n, W) {
  const era = CX, v = VIDA; quitaG(); calla(); apaga(); limpia(); const T = document.createElement('section'); T.className = 'tea'; T.setAttribute('aria-label', _('Explicación'));
  T.innerHTML = `<div class="tab"><div class="let"><span></span></div><div class="fre"></div><div class="glo"></div></div><div class="cue"><div class="nar"></div><div class="lad"><p class="sub_"></p><div class="que"></div></div></div><i class="tl"></i><i class="tl d"></i><button class="salta">${_('Saltar')}</button>`; $('#app').append(T);
  const N = act(EA.dataset.q), sal = $('.salta', T); $('.nar', T).append(N); T.offsetWidth; T.classList.add('cae'); fx('viento'); await espera(850); await sigo(v);
  const cx = CX = nueva($('.tab', T), { fre: $('.fre', T), glo: $('.glo', T), b: $('.que', T), pan: $('.cue', T), N, capa: T }); T.classList.add('ab'); fx('ding'); await espera(550); await sigo(v);
  /* quien ya se lo sabe puede saltarlo */
  await Promise.race([(async () => { if (!era.voc) { era.voc = 1; await guia(TX.voc); } if (n) await corre(ACTOS[n]); if (W && !cx.muerto) await palabras(W, T); else await sigue(cx, _('Practicar')); if (cx.muerto) await NUNCA; })(), new Promise(r => { sal.onclick = () => { fx('toque'); r(); }; })]);
  await sigo(v); cx.muerto = 1; sal.remove(); calla(); apaga(); $('#app').removeAttribute('data-oculta'); window.RESP = window.MAL = null; CX = era; T.classList.remove('ab'); fx('viento'); await espera(600); T.classList.add('sube'); await espera(560); T.remove(); await sigo(v);
}
/* las palabras: cada una sale en grande con su dibujo, su voz y lo que significa, y se queda en su sitio para volver a oírla */
const cuadro = q => q[0] === '#' ? `<span class="cif">${q.slice(1)}</span>` : im(q, /^[pfs]_/.test(q) && q !== 's_reloj' ? 'lu' : '');
async function palabras(W, T) {
  const cx = CX, v = VIDA; quitaG(); limpia(cx.pan); for (const k in cx.O) delete cx.O[k]; await mueve(cx.fre, [{ opacity: 1 }, { opacity: 0 }], { duration: 260 }); cx.fre.replaceChildren(); $('.let', cx.raiz).classList.remove('hay'); T.classList.add('dic');
  const D = document.createElement('div'); D.className = 'voc n' + W.length; D.innerHTML = W.map(([q, t, es]) => `<button class="pal" disabled>${cuadro(q)}<b>${esc(llena(t))}</b>${lee(t)}<small>${esc(sig(es))}</small></button>`).join(''); cx.raiz.append(D); const B = $$('.pal', D);
  /* cada palabra en su color, como los temas, menos el que ya tiene el fondo */
  const pc = $('#app').style.getPropertyValue('--pc').trim(), Q = [['#FFCE1F', '#17151F'], COLOR[1], COLOR[5], ['#FFFFFF', '#17151F'], COLOR[4], COLOR[3], COLOR[6], COLOR[2], COLOR[0]].filter(x => x[0] !== pc);
  B.forEach((b, i) => { b.style.background = Q[i][0]; b.style.color = Q[i][1]; const t = $('b', b); let z = S.c === 'ja' ? (W.length < 4 ? 36 : 28) : W.length < 4 ? 46 : 38; do b.style.setProperty('--pz', z + 'px'); while ((b.scrollHeight > b.clientHeight + 1 || t.scrollWidth > t.clientWidth + 1) && (z -= 2) > 17); b.classList.toggle('ap', b.scrollHeight > b.clientHeight + 1); });
  await espera(CALMA ? 0 : 320);
  for (let i = 0; i < W.length; i++) { if (cx.muerto || v !== VIDA) return NUNCA; const b = B[i], r = rect(b, D), z = Math.min(1.7, D.clientWidth * .92 / r.w, D.clientHeight * .92 / r.h), de = `translate(${D.clientWidth / 2 - r.x - r.w / 2}px,${D.clientHeight / 2 - r.y - r.h / 2}px) scale(${z})`; fx('toque'); b.classList.add('ve', 'yo_'); await mueve(b, [{ transform: de + ' scale(.3)', opacity: 0 }, { transform: de, opacity: 1 }], { duration: 260, fill: 'forwards', easing: 'cubic-bezier(.2,1.5,.4,1)' }); await habla('yo', W[i][1]); await espera(420); if (cx.muerto || v !== VIDA) return NUNCA; await mueve(b, [{ transform: de }, { transform: 'none' }], { duration: 300, fill: 'forwards', easing: 'ease-in-out' }); b.classList.remove('yo_'); }
  B.forEach((b, i) => { b.disabled = false; b.onclick = () => { $$('.oye', D).forEach(x => x.classList.remove('oye')); b.classList.add('oye'); habla('yo', W[i][1]).then(() => b.classList.remove('oye')); }; });
  await sigue(cx, _('Practicar'));
}
/* ── tu voz, solo si quieres ── */
async function voz(t) {
  if (!MIC) return; await guia(TX.mic); const L = llena(t); CX.b.innerHTML = `<div class="mi_"><button class="mic" aria-label="${_('Decirlo con tu voz')}"><svg viewBox="0 0 24 24"><rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill="currentColor"/><path d="M5 11.5a7 7 0 0 0 14 0M12 18.5V22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><b>${esc(L)}</b>${lee(t)}</button>${FLECHA()}</div>`;
  const b = await toca(CX.b, 'button', $('.mic', CX.b)); if (!b.matches('.mic')) return limpia(); calla(); Musica.calla(); b.classList.add('oye'); b.disabled = true; $('.fle', CX.b).remove(); const vv = VIDA, R = await oye(); await sigo(vv); Musica.sube(); limpia();
  /* basta con que se entienda la mitad de lo que no es tu nombre */
  const q = S.c === 'ja' ? x => [...x.replace(/[^ぁ-んァ-ヶー一-龯]/g, '')] : x => x.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’`]/g, "'").match(/[a-z']+/g) || [], W = q(t.replace('{N}', '')), bien = R.some(x => { const o = q(x); return S.c === 'ja' ? /です|ます|ました|ください/.test(x) : W.filter(w => o.includes(w)).length >= W.length / 2; });
  if (bien) { confeti(); fx('bien'); await guia(TX.micSi); } else await guia(TX.micNo);
}
