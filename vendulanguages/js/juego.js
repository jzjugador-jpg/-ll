/* ── EL JUEGO ── siempre el mismo camino: qué hablas y tu nombre → el inicio (una materia por pantalla) → los temas por niveles → la ficha del tema → la clase → «Listo».
   Cada pantalla tiene su dirección (#idiomas, #ja, #ja2), así que el botón de atrás del teléfono también sirve. */
const APP = $('#app'), CAS = $('#cas'); let CUR = null, ACTOS = {}, TX = {};
/* FRESCO (en index.html) trae la huella de cada curso: si el archivo cambia, cambia su dirección y nunca sale uno viejo guardado */
const fresco = f => window.FRESCO?.[f] ? `${f}?v=${FRESCO[f]}` : f;
const carga = c => new Promise((r, x) => { if (window.CUR_?.[c]) return r(); const s = document.createElement('script'); s.src = fresco(`cursos/${c}/clases.js`); s.onload = r; s.onerror = x; document.head.append(s); });
const VOCES = { en: 'en-US', fr: 'fr-FR', ja: 'ja-JP', es: 'es-VE' };
/* cada curso está escrito en un idioma (PROPIO) y se traduce al del pasaporte si hace falta */
const PROPIO = c => c === 'es' ? 'en' : 'es', TRAD = {}, trae = f => new Promise((r, x) => { const s = document.createElement('script'); s.src = fresco(f); s.onload = r; s.onerror = x; document.head.append(s); });
const temasDe = c => VIAJES[c].temas.map((t, i) => PROPIO(c) === S.ui ? t : [...TEMAS_O[c][i], ...t.slice(2)]);
/* lo que se guarda para jugar sin internet: lo común y el curso abierto */
let guardaEsto = []; const guardaYa = () => navigator.serviceWorker?.controller?.postMessage({ curso: ['nucleo', ...guardaEsto] });
async function abreCurso(c) {
  await carga(c); UIA = S.ui; const otro = PROPIO(c) !== UIA; if (otro && !window.OTRO?.[c]) await trae(`cursos/${c}/otro.js`);
  CUR = otro ? TRAD[c] ||= TRADUCE(CUR_[c], OTRO[c], c === UIA) : CUR_[c]; ACTOS = CUR.actos; TX = CUR.tx; S.c = c; guarda(); idioma(); DIR = `cursos/${c}/voz/`; LENG = VOCES[c]; GUIAQ = CUR.guia; EA = act(CUR.guiaImg); $('.nar', P).replaceChildren(EA); APP.dataset.c = c; guardaEsto = [c, `${c}-${UIA}`]; guardaYa();
}
const idioma = () => { document.documentElement.lang = UIA; $('#sub').textContent = _('Subtítulos'); botonMus($('#son')); };
const dibuja = L => { const v = new Set(); JSON.stringify(L, (k, x) => { if (Array.isArray(x)) { if (x[0] === 'pon') v.add(x[4]?.q || x[1]); if (['viste', 'puf'].includes(x[0])) v.add(x[2]); if (x[0] === 'fun' || x[0] === 'f') v.add((/^[ps]_/.test(x[1]) ? '' : 'f_') + x[1]); if (x[0] === 'traga') v.add(x[2]); if (x[0] === 'vuela') { x[2].forEach(z => v.add(z[0])); v.add('moon'); v.add('f_espacio'); } if (x[0] === 'cuen') v.add(x[2]); if (x[0] === 'duele') v.add('curita'); if (x[0] === 'halla') { [...x[2], ...TRASTOS, 'f_espacio', 'moon'].forEach(z => v.add(z)); } if (x[0] === 'compra') ['inflado', 'bolsa', 'coin', 'etiqueta', 'key', ...TRASTOS].forEach(z => v.add(z)); if (x[0] === 'soy') { x[2].forEach(z => v.add(z[0])); ['planeta', 'moon', 'f_espacio'].forEach(z => v.add(z)); } if (x[0] === 'tira') { v.add(x[1]); v.add('sellote'); } if (x[0] === 'hiela') v.add('vidrio'); if (x[0] === 'quie') { v.add(x[1]); v.add(AMA[x[1]]); v.add('charola'); v.add('rosa'); } if (x[0] === 'gus') { v.add(x[1]); v.add(AMA[x[1]]); ['basura', 'window', 'ventrota', 'vidrio', 'moon', 'rosa', 'f_ocaso', 'f_espacio', 'f_playa'].forEach(z => v.add(z)); } if (x[0] === 'tea') x[2]?.forEach(w => w[0][0] !== '#' && v.add(w[0])); } return x; }); v.delete(undefined); v.delete('f_diner'); v.forEach(q => { new Image().src = `img/${q}.webp`; [...(GEST[q] || '')].slice(0, 2).forEach(g => hoja(q, g)); [...(CARAS[q] || '')].forEach(k => new Image().src = `img/${q}-${k}.webp`); }); };

/* ── ir de una pantalla a otra ── */
let ATRAS = null; CAS.onclick = () => { fx('toque'); ATRAS && ir(ATRAS); };
const ir = d => { if (location.hash !== d) history.pushState(0, '', location.pathname + d); return ruta(); };
/* deja la mesa limpia: calla las voces y suelta lo que estuviera a medias */
function pantalla(v, atras, t) { VIDA++; calla(); quitaG(); apaga(); limpia(); window.RESP = window.MAL = null; $$('.tea,.confeti,.salta,.scr,.nov', APP).forEach(e => e.remove()); APP.classList.remove('conguia'); APP.removeAttribute('data-oculta'); monta(); E.dataset.clima = ''; APP.dataset.v = v; ATRAS = atras; if (t) { $('span', CAS).textContent = _(t); CAS.setAttribute('aria-label', _(t)); } scrollTo(0, 0); }
async function ruta() {
  if (/^#broma/.test(location.hash)) return broma(location.hash === '#broma-es' ? 'es' : 'en');
  const m = /^#(en|es|fr|ja)(\d+)?$/.exec(location.hash); if (!S.n) return cartelera(); if (m) { await abreCurso(m[1]); return m[2] && CUR.clases[m[2] - 1] ? ficha(+m[2] - 1) : temas(); }
  if (location.hash === '#idiomas') return boletos(); if (location.hash === '#nombre' || !S.c) return S.c || location.hash === '#nombre' ? cartelera() : boletos(); history.replaceState(0, '', location.pathname + '#' + S.c); await abreCurso(S.c); return temas();
}
addEventListener('popstate', () => ruta());
const seccion = (cl, h) => { const D = document.createElement('section'); D.className = 'scr ' + cl; D.innerHTML = h; APP.append(D); return D; };
/* piezas de las pantallas: en qué nivel cae un tema, cuál te toca y la fila de números */
const MARCA = 'VenduLanguages', dl = (es, en) => UIA === 'en' ? en : es, pinta = ([a, b, n]) => `--pc:${a};--pf:${b};--pn:${n || a}`, techo = ([a, b]) => { $('meta[name=theme-color]').content = a; document.documentElement.style.setProperty('--tf', b); };
const nivel = (c, k) => NIVELES[c].findIndex(n => k < n[0]), rango = (c, n) => [n ? NIVELES[c][n - 1][0] : 0, NIVELES[c][n][0]], toca_ = c => VIAJES[c].temas.findIndex((t, i) => !S.h[c]?.includes(i));
const VISTO = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l5 5 9.5-11" fill="none" stroke="currentColor" stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"/></svg>', PLAY = '<svg class="ply" viewBox="0 0 34 34" aria-hidden="true"><circle cx="17" cy="17" r="17" fill="#17151F"/><path d="M13.5 10.5v13l11-6.5z" fill="#fff"/></svg>', VOLVER = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5.5L8 12l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const fila = (c, n, nuevo) => { const [a, b] = rango(c, n), t = toca_(c), H = S.h[c] || [], h = H.filter(k => k >= a && k < b).length; return `<p class="fila" role="img" aria-label="${h} ${dl('de', 'of')} ${b - a}">${Array.from({ length: b - a }, (_x, i) => { const k = a + i, ok = H.includes(k); return `<i class="${ok ? 'ok' : k === t ? 'aq' : ''}${k === nuevo ? ' nue' : ''}">${ok ? VISTO : k + 1}</i>`; }).join('')}</p>`; };
const colorea = ([a, b]) => { APP.style.cssText = `--pc:${a};--pf:${b}`; APP.toggleAttribute('data-claro', b === '#17151F'); techo([a, b]); }, pintaClase = k => colorea(COLOR[k % 7]);
/* una pantalla crece desde lo que tocaste, y la que se va se despide encima de la nueva */
const marco = b => { const r = b.getBoundingClientRect(), o = APP.getBoundingClientRect(); return `inset(${r.top - o.top}px ${o.right - r.right}px ${o.bottom - r.bottom}px ${r.left - o.left}px round 28px)`; };
const crece = (D, r) => D ? mueve(D, [{ clipPath: r }, { clipPath: 'inset(0px 0px 0px 0px round 0px)' }], { duration: 380, easing: 'cubic-bezier(.3,0,.1,1)' }) : Promise.resolve();
const despide = D => { D.classList.replace('scr', 'vase'); D.inert = true; return async K => { if (K) await mueve(D, K, { duration: 420, easing: 'cubic-bezier(.5,0,.2,1)', fill: 'forwards' }); D.remove(); }; };

/* ── 1 · la entrada: qué idioma hablas y cómo te llamas ── */
const ENT = { es: ['mango', '#EB3A1B', '#FFF4EC', 'Hablo español'], en: ['earls', '#2F5BFF', '#FFFFFF', 'I speak English'] };
function cartelera() {
  UIA = S.ui; idioma(); delete APP.dataset.c; pantalla('inicio'); techo(ENT.es.slice(1)); const D = seccion('ent', `<p class="mar">${MARCA}</p>${Object.entries(ENT).map(([u, [q, a, b, t]]) => `<button class="pa" data-ui="${u}" lang="${u}" style="--pc:${a};--pf:${b}"><b>${t.replace(' ', '<br>').replace('I<br>speak ', 'I speak<br>')}</b>${im(q)}</button>`).join('')}`); window.RESP = $(`.pa[data-ui="${window.IDIOMA_UI || S.ui}"]`, D);
  $$('.pa', D).forEach(b => b.onclick = () => tuNombre(D, b));
}
async function tuNombre(D, b) {
  if (D.dataset.ya) return; D.dataset.ya = 1; window.RESP = null; const v = VIDA, r = marco(b); S.ui = UIA = b.dataset.ui; idioma(); fx('toque'); techo(ENT[S.ui].slice(1));
  const L = document.createElement('form'); L.className = 'nomb'; L.autocomplete = 'off'; L.style.cssText = `--pc:${ENT[S.ui][1]};--pf:${ENT[S.ui][2]}`;
  L.innerHTML = `<button type="button" class="vol" aria-label="${_('Otro idioma')}">${VOLVER}</button><label for="nom">${dl('¿Cómo te llamas?', 'What’s your name?')}</label><input id="nom" maxlength="16" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" placeholder="${_('Tu nombre')}"><button class="gr"><span>${_('Listo')}</span>${PLAY}</button>${im('yo')}`;
  D.append(L); const n = $('#nom', L); n.value = S.n || viejo(); $('.vol', L).onclick = () => { fx('toque'); cartelera(); }; await crece(L, r); await sigo(v); window.RESP = $('.gr', L); if (matchMedia('(hover:hover)').matches) n.focus();
  L.onsubmit = async w => { w.preventDefault(); const t = n.value.replace(/[<>{}[\]]/g, '').trim().split(/\s+/)[0]; if (!t) { fx('blando'); mueve(n, [{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 260 }); n.focus(); return; } if (L.dataset.ya) return; L.dataset.ya = 1; window.RESP = null; S.n = t[0].toUpperCase() + t.slice(1); n.blur(); guarda(); Musica.empieza(); fx('magia'); const s = despide(D); ir('#idiomas'); s([{ transform: 'none' }, { transform: 'translateY(-100%)' }]); };
}
/* el nombre que ya habías puesto en la versión anterior */
const viejo = () => { for (const k of ['vendulanguages-1', 'vendulanguages-fr-1', 'vendulanguages-ja-1', 'vendulanguages-es-1']) try { const o = JSON.parse(localStorage.getItem(k)); if (o?.n && typeof o.n === 'string') return o.n.slice(0, 16); } catch { } return ''; };

/* ── 2 · el inicio: una materia por pantalla. Se pasa con el dedo y cada una dice en qué nivel y en qué número vas ── */
function boletos() {
  UIA = S.ui; idioma(); delete APP.dataset.c; pantalla('boletos', '#nombre'); Musica.pon('dia'); const mio = c => c === S.ui, L = Object.keys(VIAJES).sort((a, b) => mio(a) - mio(b) || (S.ui === 'en') * ((b === 'es') - (a === 'es')));
  const D = seccion('mats', `<header><p class="mar">${MARCA}</p><button class="yo_" aria-label="${_('Cambiar tu nombre')}: ${esc(S.n)}">${im('yo')}</button></header><div class="tira">${L.map(c => { const V = VIAJES[c], H = S.h[c], k = toca_(c), n = k < 0 ? NIVELES[c].length - 1 : nivel(c, k), T = temasDe(c), nom = _(V.len); return `<section class="mat" data-c="${c}" style="${pinta(PINTA[c])};--l:${Math.max(5, nom.length)}"><h2>${nom}</h2><p class="niv"><b>${k < 0 ? dl('Completo', 'Complete') : `${dl('Nivel', 'Level')} ${n + 1}`}</b> ${k < 0 ? '' : `${dl('de', 'of')} ${NIVELES[c].length}`}${mio(c) ? `<i>${_('Sin traducción')}</i>` : ''}</p>${fila(c, n)}<div class="pj">${im(H?.length && k >= 0 ? T[k][2] : V.cara)}</div><button class="sig"><span>${k < 0 ? dl('Ya los hiciste todos', 'You did them all') : H?.length ? `${dl('Vas por el', 'You’re on')} ${k + 1}` : `${dl('Empieza por el', 'Start with')} 1`}<b>${esc(k < 0 ? dl('Repasar', 'Review') : T[k][0])}</b></span>${PLAY}</button><button class="tod">${dl(`Ver los ${T.length} temas`, `See all ${T.length} topics`)}</button></section>`; }).join('')}</div>`);
  const M = $$('.mat', D), Z = $('.tira', D), elige = window.IDIOMA || S.c, cual = M.find(m => m.dataset.c === elige) || M[0]; if (S.h[elige]) Z.scrollLeft = cual.offsetLeft; $('.yo_', D).onclick = () => { fx('toque'); ir('#nombre'); };
  const mira = () => { const m = M.reduce((a, b) => Math.abs(b.offsetLeft - Z.scrollLeft) < Math.abs(a.offsetLeft - Z.scrollLeft) ? b : a), P_ = PINTA[(Z.scrollLeft && Z.scrollLeft + Z.clientWidth > Z.scrollWidth - 4 ? M[M.length - 1] : m).dataset.c]; D.style.cssText = pinta(P_); techo(P_); }; Z.onscroll = mira; mira(); if (window.IDIOMA) cual.scrollIntoView({ inline: 'start' }); window.RESP = $(window.IDIOMA && !S.h[elige] ? '.sig' : '.tod', cual);
  M.forEach(m => m.onclick = async w => {
    const r = m.getBoundingClientRect(), z = Z.getBoundingClientRect(); if (!w.target.closest('button') && (r.left > z.left + 40 || r.right < z.right - 40 && Z.scrollWidth > Z.clientWidth + 4)) return m.scrollIntoView({ behavior: 'smooth', inline: 'start' });
    if (D.dataset.ya) return; D.dataset.ya = 1; window.RESP = null; const c = m.dataset.c, v = VIDA, nuevo = !S.h[c], k = toca_(c); Musica.empieza(); fx('toque'); mueve($('.pj', m), [{ transform: 'none' }, { transform: 'translateY(-9%) scale(1.05)' }, { transform: 'none' }], { duration: 320 }); await Promise.all([abreCurso(c), espera(220)]); await sigo(v); if (nuevo) return viaje(c);
    const s = despide(D); fx('viento'); ir('#' + c + (w.target.closest('.tod') || k < 0 ? '' : k + 1)); s([{ transform: 'none' }, { transform: 'translateX(-100%)' }]);
  });
}
/* la primera vez en cada lugar: una película corta, el currículum y la llamada de quien te va a enseñar */
async function viaje(c) {
  history.pushState(0, '', location.pathname + '#' + c); pantalla('peli'); colorea(PINTA[c]); const v = VIDA, s = document.createElement('button'), T = PELI[UIA][c], quien = GUIAQ; s.className = 'salta'; s.textContent = _('Saltar'); APP.append(s); GUIAQ = 'narra'; dibuja(T.pasos); const YO = act('yo'); CX.N = YO;
  const fin = () => { S.h[c] ||= []; guarda(); GUIAQ = quien; }, va = (async () => {
    await corre(T.pasos); limpia(); const D = seccion('cv', `<div class="mesa"></div><div class="hoj"><div class="foto">${im('yo')}</div><p class="nm">${esc(S.n)}</p><div class="fis"><p class="fi"><i></i><b>${UIA === 'en' ? 'I speak ' + _(VIAJES[c].len) : 'Hablo ' + VIAJES[c].len.toLowerCase()}</b></p></div></div>`), H = $('.hoj', D); fx('viento'); mueve(H, [{ transform: 'translateY(130%) rotate(8deg)' }, { transform: 'none' }], { duration: 520 }); setTimeout(() => { $('.fi', D).classList.add('x'); fx('sello'); }, 1300 / RAP); await guia(T.fin[0]); await guia(T.fin[1]); limpia();
    mueve(H, [{ transform: 'none' }, { transform: 'translateX(-130%) rotate(-12deg)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' }); D.insertAdjacentHTML('beforeend', `<button class="tel" aria-label="${_('Contestar el teléfono')}"><i></i><i></i>${im('phone')}</button>`); const Te = $('.tel', D); fx('ring'); const R = setInterval(() => Te.isConnected ? fx('ring') : clearInterval(R), 2200); await espera(500); await sigo(v); luz(Te); await toca(D, '.tel', Te); clearInterval(R); await sigo(v); Te.remove(); fx('blando');
    GUIAQ = quien; const Q = document.createElement('div'); Q.className = 'quien'; const N = act(CUR.guiaImg); Q.append(N); D.append(Q); CX.N = N; mueve(Q, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 520 }); await espera(420); await corre(CUR.llama);
  })();
  await Promise.race([va, new Promise(r => { s.onclick = () => { fx('toque'); r(); }; })]); await sigo(v); fin(); temas();
}

/* ── 3 · los temas: todos a la vista, con su número y por niveles. Los terminados quedan pintados, el tuyo es el grande y los demás esperan en blanco; todos se abren ── */
async function temas() {
  const c = S.c, V = VIAJES[c], H = S.h[c] || [], nueva_ = !H.length && !localStorage[CURSO.llave + '-visto-' + c]; pantalla('temas', '#idiomas', 'Idiomas'); techo(['#F1EFF6', '#17151F']); Musica.pon('dia'); const v = VIDA, TT = temasDe(c), aq = toca_(c); window.LISTO = H.length === V.temas.length;
  const D = seccion('tem', `<header><h1>${_(V.len)}</h1><div class="gui"></div><nav>${NIVELES[c].map((n, i) => `<button data-n="${i}">${dl('Nivel', 'Level')} ${i + 1}</button>`).join('')}</nav></header>${NIVELES[c].map((n, i) => { const [a, b] = rango(c, i), h = H.filter(k => k >= a && k < b).length; return `<section class="nv" data-n="${i}"><h2>${dl(n[1], n[2])}<span>${h === b - a ? dl('Completo', 'Complete') : `${h} ${dl('de', 'of')} ${b - a}`}</span></h2><div class="mos">${TT.slice(a, b).map(([q, , ca], j) => { const k = a + j, ok = H.includes(k); return `<button class="tm${ok ? ' ok' : k === aq ? ' aq' : ''}" data-k="${k}" style="${pinta(COLOR[k % 7])};--i:${k % 7}"><i>${k + 1}</i>${im(ca)}<b>${esc(q)}</b>${ok ? `<span class="hec" role="img" aria-label="${_('Hecho')}">${VISTO}</span>` : k === aq ? `<span class="aqui">${H.length ? dl('Vas por aquí', 'You’re here') : dl('Empieza aquí', 'Start here')}</span>` : ''}</button>`; }).join('')}</div></section>`; }).join('')}`);
  const G = act(CUR.guiaImg), B = $$('.tm', D), N = $$('nav button', D), Z = $$('.nv', D), cab = $('header', D); $('.gui', D).append(G); window.RESP = B[Math.max(0, aq)];
  let fijo = Math.max(0, nivel(c, Math.max(0, aq))); ['wheel', 'touchmove', 'keydown'].forEach(e => D.addEventListener(e, () => fijo = -1, { passive: true })); const mira = () => { let n = 0; Z.forEach((z, i) => { if (z.offsetTop - D.scrollTop < cab.offsetHeight + D.clientHeight * .3) n = i; }); if (D.scrollTop + D.clientHeight > D.scrollHeight - 4 && D.scrollTop > 0) n = Z.length - 1; if (fijo >= 0) n = fijo; N.forEach((b, i) => b.setAttribute('aria-current', i === n)); }; D.onscroll = mira; N.forEach(b => b.onclick = () => { fx('toque'); fijo = +b.dataset.n; mira(); D.scrollTo({ top: Z[b.dataset.n].offsetTop - cab.offsetHeight - 6, behavior: CALMA ? 'auto' : 'smooth' }); });
  if (aq > 0) { const z = Z[nivel(c, aq)], b = B[aq], t0 = D.getBoundingClientRect().top + cab.offsetHeight, y = e => e.getBoundingClientRect().top - t0, alto = D.clientHeight - cab.offsetHeight; D.scrollTop = nivel(c, aq) || y(b) + b.offsetHeight > alto ? Math.max(y(z) + 4, y(b) + b.offsetHeight - alto + 24) : 0; } mira();
  B.forEach(b => b.onclick = () => { if (D.dataset.ya) return; D.dataset.ya = 1; window.RESP = null; Musica.empieza(); fx('toque'); calla(); const r = marco(b), s = despide(D); ir('#' + c + (+b.dataset.k + 1)); crece($('.fic', APP), r).then(() => s()); });
  if (nueva_) { try { localStorage[CURSO.llave + '-visto-' + c] = 1; } catch { } await espera(700); if (v === VIDA && !D.dataset.ya) { G.classList.add('dice_'); await habla(GUIAQ, TX.temas, G, DIR, UIA === 'en' ? 'en-US' : 'es-419'); G.classList.remove('dice_'); } }
}
/* antes de empezar: qué número es, qué vas a practicar y qué va a pasar */
function ficha(k) {
  const c = S.c, [q, ab, ca, , le] = temasDe(c)[k], P_ = COLOR[k % 7], mu = c === S.ui ? '' : MUESTRA[c][S.ui][k]; pantalla('ficha', '#' + c, `${_(VIAJES[c].len)}, ${dl('nivel', 'level')} ${nivel(c, k) + 1}`); techo(P_); Musica.pon('dia'); dibuja([CUR.clases[k].ini, CUR.clases[k].s]);
  const D = seccion('fic', `<div class="cab${k > 8 ? ' dos' : ''}"><i>${k + 1}</i>${im(ca)}</div><div class="cue_"><h1>${esc(q)}</h1><p class="gan">${esc(ab)}</p><div class="pra"><span>${dl('Vas a practicar', 'You’ll practise')}</span><b lang="${c}">${esc(le)}</b>${lee(le)}${mu ? `<em>${esc(mu)}</em>` : ''}</div><ol class="pas3">${[[dl('Primero', 'First'), dl('Miras', 'Watch')], [dl('Después', 'Then'), dl('Juegas', 'Play')], [dl('Al final', 'Finally'), dl('Lo usas', 'Use it')]].map(([a, b]) => `<li>${a}<b>${b}</b></li>`).join('')}</ol><button class="sig"><span><b>${S.h[c]?.includes(k) ? dl('Hacerlo otra vez', 'Do it again') : dl('Empezar', 'Start')}</b></span>${PLAY}</button></div>`); D.style.cssText = pinta(P_);
  window.RESP = $('.sig', D); $('.sig', D).onclick = () => { if (D.dataset.ya) return; D.dataset.ya = 1; Musica.empieza(); fx('viento'); const s = despide(D); clase(k); s([{ transform: 'none' }, { transform: 'translateY(-100%)' }]); };
}
/* al terminar: el número se marca y se ve cuánto falta. Si con ese se completa el nivel, sale todo lo que ya sabes */
function listo(k, lleno) {
  const c = S.c, T = temasDe(c), n = nivel(c, k), [a, b] = rango(c, n), s = toca_(c), fin = s < 0, P_ = lleno ? COLOR[(n * 2 + 6) % 7] : COLOR[k % 7], fa = T.slice(a, b).filter((x, i) => !S.h[c].includes(a + i)).length, N = NIVELES[c], cu = _(VIAJES[c].len); pantalla('listo', '#' + c, `${cu}, ${dl('nivel', 'level')} ${n + 1}`); techo(P_); Musica.pon('dia'); confeti(); fx('bien');
  const falta = fa ? n + 1 < N.length ? dl(`Te falta${fa > 1 ? 'n' : ''} ${fa === 1 ? 'uno' : fa} para el nivel ${n + 2}`, `${fa} to go for level ${n + 2}`) : dl(`Te falta${fa > 1 ? 'n' : ''} ${fa === 1 ? 'uno' : fa} para completarlo`, `${fa} to go to complete it`) : dl(`Nivel ${n + 1} completo`, `Level ${n + 1} complete`), sal = fin ? k : s;
  const D = seccion('lis' + (lleno ? ' lle' : ''), `<div class="cue_"><h1>${lleno ? fin ? dl(`${cu}<br>completo`, `${cu}<br>complete`) : dl(`Nivel ${n + 1}<br>completo`, `Level ${n + 1}<br>complete`) : dl(`Listo<br>el ${k + 1}`, `Number ${k + 1}<br>done`)}</h1>${lleno ? `<p class="fal">${dl('Ya sabes', 'You can now')}</p><ul>${T.slice(a, b).map(t => `<li>${VISTO}${esc(t[0])}</li>`).join('')}</ul>` : fila(c, n, k) + `<p class="fal">${falta}</p>`}</div><div class="gen_">${(lleno ? [...new Set(T.slice(a, b).map(t => t[2]))].slice(-3) : [T[sal][2]]).map(q => im(q)).join('')}</div><div class="bts"><button class="sig"><span>${fin ? '' : lleno && nivel(c, s) !== n ? `${dl('Empieza el nivel', 'Start level')} ${nivel(c, s) + 1}` : `${dl('Sigue el', 'Next is')} ${s + 1}`}<b>${esc(fin ? dl('Aprender otra cosa', 'Learn something else') : T[s][0])}</b></span>${PLAY}</button><button class="tod">${dl(`Ver los ${T.length} temas`, `See all ${T.length} topics`)}</button></div>`); D.style.cssText = pinta(P_);
  window.RESP = $('.sig', D); $('.sig', D).onclick = () => { fx('toque'); const z = despide(D); ir(fin ? '#idiomas' : '#' + c + (s + 1)); z([{ transform: 'none' }, { transform: 'translateX(-100%)' }]); }; $('.tod', D).onclick = () => { fx('toque'); ir('#' + c); };
}

/* ── 4 · la clase ── alguien está en un apuro: lo tocas, te enseñan las palabras y con ellas lo ayudas */
async function clase(k) {
  const c = S.c, C = CUR.clases[k], H = S.h[c] ||= []; pantalla('clase', '#' + c, 'Temas'); pintaClase(k); const v = VIDA; APP.classList.add('conguia'); mueve(EA, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 480 }); dibuja([C.ini, C.s]); Musica.pon(C.mus || 'noche'); window.CLASE = k;
  await corre(C.ini); await guia(C.e); const meta = CX.O[C.toca]; meta.classList.add('tocable'); meta.tabIndex = 0; meta.setAttribute('role', 'button'); ensena(meta); await toca(E, '.tocable', meta); Musica.empieza(); meta.classList.remove('tocable'); meta.removeAttribute('role'); limpia(); quitaG(); await corre(C.s); await sigo(v);
  const antes = H.length; if (!H.includes(k)) H.push(k); const nuevo = H.length > antes, [n0, n1] = rango(c, nivel(c, k)), lleno = nuevo && Array.from({ length: n1 - n0 }, (_x, i) => n0 + i).every(i => H.includes(i)); guarda(); window.HECHA = k + 1; confeti(); fx('bien'); anima(EA, 'j'); await guia(C.f); if (C.mic) await voz(C.mic); await sigue(CX, _('Seguir')); await sigo(v);
  if (H.length === CUR.clases.length && nuevo) { pantalla('clase', '#' + c, 'Temas'); APP.classList.add('conguia'); const f = CUR.fin, z = VIDA; Musica.pon(f.mus); await corre(f.ini); await guia(f.e); await sigue(CX, _('Seguir')); await sigo(z); }
  history.replaceState(0, '', location.pathname + '#' + c); listo(k, lleno);
}

/* ── empezar ── ?c=es: enlace directo a un idioma */
(() => { const q = new URLSearchParams(location.search).get('c'); if (VIAJES[q]) { if (!S.n) S.ui = PROPIO(q); history.replaceState(0, '', location.pathname + (S.n ? S.h[q] ? '#' + q : '#idiomas' : '')); } ruta(); })();
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const SW = navigator.serviceWorker; SW.register('sw.js', { updateViaCache: 'none' }).then(r => document.addEventListener('visibilitychange', () => document.hidden || r.update().catch(() => { }))).catch(() => { });
  SW.addEventListener('controllerchange', guardaYa); addEventListener('load', guardaYa);
  /* salió una versión nueva con la página abierta: se cambia sola, menos en mitad de una clase */
  SW.addEventListener('message', e => { if (e.data?.ver && e.data.ver !== window.VERSION && !/\d$/.test(location.hash)) location.reload(); });
}
