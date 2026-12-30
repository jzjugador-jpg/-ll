/* ── EL JUEGO ── cuatro pantallas y siempre el mismo camino: tu pasaporte (qué hablas y tu nombre) → los boletos (idioma) → los temas → la clase.
   Cada una tiene su dirección (#idiomas, #ja, #ja2), así que el botón de atrás del teléfono también sirve. */
const APP = $('#app'), CAS = $('#cas'); let CUR = null, ACTOS = {}, TX = {};
const carga = c => new Promise((r, x) => { if (window.CUR_?.[c]) return r(); const s = document.createElement('script'); s.src = `cursos/${c}/clases.js`; s.onload = r; s.onerror = x; document.head.append(s); });
const VOCES = { en: 'en-US', fr: 'fr-FR', ja: 'ja-JP', es: 'es-VE' };
/* cada curso está escrito en un idioma (PROPIO) y se traduce al del pasaporte si hace falta */
const PROPIO = c => c === 'es' ? 'en' : 'es', TRAD = {}, trae = f => new Promise((r, x) => { const s = document.createElement('script'); s.src = f; s.onload = r; s.onerror = x; document.head.append(s); });
const temasDe = c => VIAJES[c].temas.map((t, i) => PROPIO(c) === S.ui ? t : [...TEMAS_O[c][i], ...t.slice(2)]);
async function abreCurso(c) {
  await carga(c); UIA = S.ui; const otro = PROPIO(c) !== UIA; if (otro && !window.OTRO?.[c]) await trae(`cursos/${c}/otro.js`);
  CUR = otro ? TRAD[c] ||= TRADUCE(CUR_[c], OTRO[c], c === UIA) : CUR_[c]; ACTOS = CUR.actos; TX = CUR.tx; S.c = c; guarda(); idioma(); DIR = `cursos/${c}/voz/`; LENG = VOCES[c]; GUIAQ = CUR.guia; EA = act(CUR.guiaImg); $('.nar', P).replaceChildren(EA); APP.dataset.c = c; navigator.serviceWorker?.controller?.postMessage({ curso: [c, `${c}-${UIA}`] });
}
const idioma = () => { document.documentElement.lang = UIA; $('#sub').textContent = _('Subtítulos'); botonMus($('#son')); };
const dibuja = L => { const v = new Set(); JSON.stringify(L, (k, x) => { if (Array.isArray(x)) { if (x[0] === 'pon') v.add(x[4]?.q || x[1]); if (['viste', 'puf'].includes(x[0])) v.add(x[2]); if (x[0] === 'fun' || x[0] === 'f') v.add((/^[ps]_/.test(x[1]) ? '' : 'f_') + x[1]); if (x[0] === 'traga') v.add(x[2]); if (x[0] === 'vuela') { x[2].forEach(z => v.add(z[0])); v.add('moon'); v.add('f_espacio'); } if (x[0] === 'cuen') v.add(x[2]); if (x[0] === 'duele') v.add('curita'); if (x[0] === 'halla') { [...x[2], ...TRASTOS, 'f_espacio', 'moon'].forEach(z => v.add(z)); } if (x[0] === 'compra') ['inflado', 'bolsa', 'coin', 'etiqueta', 'key', ...TRASTOS].forEach(z => v.add(z)); if (x[0] === 'soy') { x[2].forEach(z => v.add(z[0])); ['planeta', 'moon', 'f_espacio'].forEach(z => v.add(z)); } if (x[0] === 'tira') { v.add(x[1]); v.add('sellote'); } if (x[0] === 'hiela') v.add('vidrio'); if (x[0] === 'quie') { v.add(x[1]); v.add(AMA[x[1]]); v.add('charola'); v.add('rosa'); } if (x[0] === 'gus') { v.add(x[1]); v.add(AMA[x[1]]); ['basura', 'window', 'ventrota', 'vidrio', 'moon', 'rosa', 'f_ocaso', 'f_espacio', 'f_playa'].forEach(z => v.add(z)); } if (x[0] === 'tea') x[2]?.forEach(w => w[0][0] !== '#' && v.add(w[0])); } return x; }); v.delete(undefined); v.delete('f_diner'); v.forEach(q => { new Image().src = `img/${q}.webp`; [...(GEST[q] || '')].slice(0, 2).forEach(g => hoja(q, g)); [...(CARAS[q] || '')].forEach(k => new Image().src = `img/${q}-${k}.webp`); }); };

/* ── ir de una pantalla a otra ── */
let ATRAS = null; CAS.onclick = () => { fx('toque'); ATRAS && ir(ATRAS); };
const ir = d => { if (location.hash !== d) history.pushState(0, '', location.pathname + d); return ruta(); };
/* deja la mesa limpia: calla las voces y suelta lo que estuviera a medias */
function pantalla(v, atras, t) { VIDA++; calla(); quitaG(); apaga(); limpia(); window.RESP = window.MAL = null; $$('.tea,.confeti,.salta,.scr,.nov', APP).forEach(e => e.remove()); APP.classList.remove('conguia'); APP.removeAttribute('data-oculta'); monta(); E.dataset.clima = ''; APP.dataset.v = v; ATRAS = atras; if (t) { $('span', CAS).textContent = _(t); CAS.setAttribute('aria-label', _(t)); } scrollTo(0, 0); }
async function ruta(extra) {
  if (/^#broma/.test(location.hash)) return broma(location.hash === '#broma-es' ? 'es' : 'en');
  const m = /^#(en|es|fr|ja)(\d+)?$/.exec(location.hash); if (!S.n) return cartelera(); if (m) { await abreCurso(m[1]); return m[2] && CUR.clases[m[2] - 1] ? clase(+m[2] - 1) : temas(extra); }
  if (location.hash === '#idiomas') return boletos(); if (location.hash === '#nombre' || !S.c) return S.c || location.hash === '#nombre' ? cartelera() : boletos(); history.replaceState(0, '', location.pathname + '#' + S.c); await abreCurso(S.c); return temas(extra);
}
addEventListener('popstate', () => ruta());
const seccion = (cl, h) => { const D = document.createElement('section'); D.className = 'scr ' + cl; D.innerHTML = h; APP.append(D); return D; };

/* ── 1 · tu pasaporte: qué idioma hablas y cómo te llamas ── */
const PAS = { es: 'pas_es', en: 'pas_en' };
async function cartelera() {
  UIA = S.ui; idioma(); delete APP.dataset.c; pantalla('inicio'); const D = seccion('ini', `<h1>Vendu<br>Languages</h1><div class="pas">${[['es', 'Hablo español'], ['en', 'I speak English']].map(([u, t], i) => `<button class="pa" data-ui="${u}" lang="${u}" style="--i:${i};--g:${[-5, 4][i]}deg">${im(PAS[u])}<b>${t}</b></button>`).join('')}</div>`); window.RESP = $(`.pa[data-ui="${window.IDIOMA_UI || S.ui}"]`, D);
  $$('.pa', D).forEach(b => b.onclick = () => abrePas(D, b));
}
async function abrePas(D, b) {
  if (D.dataset.ya) return; D.dataset.ya = 1; window.RESP = null; const v = VIDA; S.ui = UIA = b.dataset.ui; idioma(); fx('toque'); $('.pa:not([data-ui=' + S.ui + '])', D).classList.add('fuera');
  const L = document.createElement('form'), r = b.getBoundingClientRect(); L.className = 'lib_'; L.autocomplete = 'off'; L.dataset.ui = S.ui;
  L.innerHTML = `<div class="hoja_"><p class="enc">${_('Pasaporte')}<i>VENDULANGUAGES</i></p><div class="ide"><div class="foto">${im('yo')}</div><div class="cam_"><label for="nom">${_('Nombre')}</label><input id="nom" maxlength="16" autocomplete="given-name" autocapitalize="words" enterkeyhint="done" placeholder="${_('Tu nombre')}"><span>${_('Habla')}</span><b>${S.ui === 'es' ? 'Español' : 'English'}</b></div></div><button class="gr" aria-label="${_('Listo')}">${FLE}</button><p class="mrz" aria-hidden="true"></p></div><div class="tapa_">${im(PAS[S.ui])}</div>`;
  D.append(L); const q = L.getBoundingClientRect(), n = $('#nom', L), z = $('.mrz', L), pinta = () => { const t = norma(n.value).toUpperCase(); z.textContent = `P<VENDU${t}`.padEnd(28, '<') + '\n' + `${S.ui.toUpperCase()}<<${t.length}0${t.length * 7}`.padEnd(28, '<'); }; n.value = S.n || viejo(); n.oninput = pinta; pinta(); b.style.visibility = 'hidden';
  await mueve(L, [{ transform: `translate(${r.x + r.width / 2 - q.x - q.width / 2}px,${r.y + r.height / 2 - q.y - q.height / 2}px) scale(${r.width / q.width}) rotate(${b.dataset.ui === 'es' ? -5 : 4}deg)` }, { transform: 'none' }], { duration: 480 }); await sigo(v); fx('viento'); L.classList.add('abre_'); D.classList.add('lista'); await espera(CALMA ? 0 : 620); await sigo(v);
  D.insertAdjacentHTML('beforeend', `<button class="otro_">${_('Otro pasaporte')}</button>`); $('.otro_', D).onclick = () => { fx('toque'); cartelera(); }; window.RESP = $('.gr', L); if (matchMedia('(hover:hover)').matches) n.focus();
  L.onsubmit = async w => { w.preventDefault(); const t = n.value.replace(/[<>{}[\]]/g, '').trim().split(/\s+/)[0]; if (!t) { fx('blando'); mueve(n, [{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 260 }); n.focus(); return; } if (L.dataset.ya) return; L.dataset.ya = 1; window.RESP = null; S.n = t[0].toUpperCase() + t.slice(1); n.blur(); guarda(); Musica.empieza();
    $('.hoja_', L).insertAdjacentHTML('beforeend', `<span class="cuno">VENDU<br>OK</span>`); fx('sello'); await espera(750); await sigo(v); fx('magia'); D.classList.remove('scr'); ir('#idiomas'); await mueve(D, [{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 600, easing: 'ease-in-out', fill: 'forwards' }); D.remove(); };
}
/* el nombre que ya habías puesto en la versión anterior */
const viejo = () => { for (const k of ['vendulanguages-1', 'vendulanguages-fr-1', 'vendulanguages-ja-1', 'vendulanguages-es-1']) try { const o = JSON.parse(localStorage.getItem(k)); if (o?.n && typeof o.n === 'string') return o.n.slice(0, 16); } catch { } return ''; };

/* ── 2 · los boletos: cada idioma es un viaje ── */
function boletos() {
  UIA = S.ui; idioma(); delete APP.dataset.c; pantalla('boletos', '#nombre', S.n); CAS.setAttribute('aria-label', _('Cambiar tu nombre')); Musica.pon('dia'); const mio = c => c === S.ui, L = Object.keys(VIAJES).sort((a, b) => mio(a) - mio(b) || (S.ui === 'en') * ((b === 'es') - (a === 'es')));
  const D = seccion('bol', `<h1>${_('¿Qué idioma quieres aprender?')}</h1><div class="bos">${L.map((c, i) => { const v = VIAJES[c], h = (S.h[c] || []).length, n = v.temas.length; return `<button class="bo" data-c="${c}" style="--i:${i};--g:${[-1.2, .9, -.6, 1.3][i]}deg"><span class="fo_">${im(v.fo, 'lu')}${im(v.cara, 'ca_')}</span><span class="dat"><b>${_(v.len)}</b><i>${_(v.lu)}<br>${_('con')} ${v.con}</i>${mio(c) ? `<em>${_('Sin traducción')}</em>` : ''}</span><span class="tal"><b>${h ? `${h}/${n}` : n}</b><i>${_(h ? 'hechos' : 'temas')}</i></span></button>`; }).join('')}</div>`);
  window.RESP = $(`[data-c="${window.IDIOMA || L[0]}"]`, D);
  $$('.bo', D).forEach(b => b.onclick = async () => { if (D.dataset.ya) return; D.dataset.ya = 1; window.RESP = null; const c = b.dataset.c, v = VIDA; Musica.empieza(); fx('sello'); b.classList.add('va'); const nuevo = !S.h[c]; await Promise.all([abreCurso(c), mueve($('.tal', b), [{ transform: 'none' }, { transform: 'translate(70px,40px) rotate(38deg)', opacity: 0 }], { duration: 520, fill: 'forwards', easing: 'ease-in' })]); await sigo(v); fx('viento'); await mueve(b, [{ transform: `rotate(var(--g))` }, { transform: 'translateY(-60vh) rotate(-14deg) scale(.7)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' }); await sigo(v); if (nuevo) return viaje(c); ir('#' + c); });
}
/* la primera vez en cada lugar: una película corta, el currículum y la llamada de quien te va a enseñar */
async function viaje(c) {
  history.pushState(0, '', location.pathname + '#' + c); pantalla('peli'); const v = VIDA, s = document.createElement('button'), T = PELI[UIA][c], quien = GUIAQ; s.className = 'salta'; s.textContent = _('Saltar'); APP.append(s); GUIAQ = 'narra'; dibuja(T.pasos); const YO = act('yo'); CX.N = YO;
  const fin = () => { S.h[c] ||= []; guarda(); GUIAQ = quien; }, va = (async () => {
    await corre(T.pasos); limpia(); const D = seccion('cv', `<div class="mesa"></div><div class="hoj"><div class="foto">${im('yo')}</div><p class="nm">${esc(S.n)}</p><div class="fis"><p class="fi"><i></i><b>${UIA === 'en' ? 'I speak ' + _(VIAJES[c].len) : 'Hablo ' + VIAJES[c].len.toLowerCase()}</b></p></div></div>`), H = $('.hoj', D); fx('viento'); mueve(H, [{ transform: 'translateY(130%) rotate(8deg)' }, { transform: 'none' }], { duration: 520 }); setTimeout(() => { $('.fi', D).classList.add('x'); fx('sello'); }, 1300 / RAP); await guia(T.fin[0]); await guia(T.fin[1]); limpia();
    mueve(H, [{ transform: 'none' }, { transform: 'translateX(-130%) rotate(-12deg)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' }); D.insertAdjacentHTML('beforeend', `<button class="tel" aria-label="${_('Contestar el teléfono')}"><i></i><i></i>${im('phone')}</button>`); const Te = $('.tel', D); fx('ring'); const R = setInterval(() => Te.isConnected ? fx('ring') : clearInterval(R), 2200); await espera(500); await sigo(v); luz(Te); await toca(D, '.tel', Te); clearInterval(R); await sigo(v); Te.remove(); fx('blando');
    GUIAQ = quien; const Q = document.createElement('div'); Q.className = 'quien'; const N = act(CUR.guiaImg); Q.append(N); D.append(Q); CX.N = N; mueve(Q, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 520 }); await espera(420); await corre(CUR.llama);
  })();
  await Promise.race([va, new Promise(r => { s.onclick = () => { fx('toque'); r(); }; })]); await sigo(v); fin(); temas();
}

/* ── 3 · los temas: todos a la vista, y todos abiertos ── */
async function temas(rec) {
  const c = S.c, V = VIAJES[c], H = S.h[c] || [], nueva_ = !H.length && !localStorage[CURSO.llave + '-visto-' + c]; pantalla('temas', '#idiomas', 'Idiomas'); Musica.pon('dia'); const v = VIDA; window.LISTO = H.length === V.temas.length; const TT = temasDe(c);
  const D = seccion('tem', `<header><div><h1>${_(V.len)}</h1><p>${_('Elige un tema')}</p></div><div class="gui"></div></header><div class="lis">${TT.map(([q, ab, ca, fo, le], i) => `<button class="tm${i % 2 ? ' d' : ''}${H.includes(i) ? ' ok' : ''}${rec === i ? ' rec' : ''}" data-k="${i}" style="--i:${rec >= 0 ? 0 : Math.min(i, 7)}"><span class="ven">${im(fo, 'lu')}</span><span class="qui">${im(ca)}</span><span class="tx"><b>${esc(q)}</b><i>${esc(le)}</i><small>${esc(ab)}</small></span>${H.includes(i) ? `<span class="sel" aria-label="${_('Hecho')}"><svg viewBox="0 0 24 24"><path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></svg></span>` : ''}</button>`).join('')}</div>`);
  const G = act(CUR.guiaImg); $('.gui', D).append(G); const B = $$('.tm', D); window.RESP = B.find(b => !H.includes(+b.dataset.k)) || B[0]; if (rec >= 0) { B[rec].scrollIntoView({ block: 'center' }); setTimeout(() => VIDA === v && fx('sello'), 500 / RAP); }
  B.forEach(b => b.onclick = async () => { if (D.dataset.ya) return; D.dataset.ya = 1; window.RESP = null; Musica.empieza(); fx('toque'); calla(); b.classList.add('va'); fx('viento'); const r = b.getBoundingClientRect(), o = APP.getBoundingClientRect(), k = +b.dataset.k; dibuja(CUR.clases[k]); await espera(260); if (v !== VIDA) return; D.classList.remove('scr'); ir('#' + c + (k + 1)); await mueve(D, [{ clipPath: 'inset(0)', opacity: 1 }, { clipPath: `inset(${r.top - o.top}px 0 ${o.bottom - r.bottom}px)`, opacity: 1, offset: .6 }, { clipPath: `inset(${r.top - o.top + r.height / 2}px 0 ${o.bottom - r.bottom + r.height / 2}px)`, opacity: 1 }], { duration: 520, easing: 'ease-in-out', fill: 'forwards' }); D.remove(); });
  if (nueva_) { try { localStorage[CURSO.llave + '-visto-' + c] = 1; } catch { } await espera(700); if (v === VIDA && !D.dataset.ya) { G.classList.add('dice_'); await habla(GUIAQ, TX.temas, G, DIR, UIA === 'en' ? 'en-US' : 'es-419'); G.classList.remove('dice_'); } }
}

/* ── 4 · la clase ── alguien está en un apuro: lo tocas, te enseñan las palabras y con ellas lo ayudas */
async function clase(k) {
  const c = S.c, C = CUR.clases[k], H = S.h[c] ||= []; pantalla('clase', '#' + c, 'Temas'); const v = VIDA; APP.classList.add('conguia'); mueve(EA, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 480 }); dibuja([C.ini, C.s]); Musica.pon(C.mus || 'noche'); window.CLASE = k;
  await corre(C.ini); await guia(C.e); const meta = CX.O[C.toca]; meta.classList.add('tocable'); meta.tabIndex = 0; meta.setAttribute('role', 'button'); ensena(meta); await toca(E, '.tocable', meta); Musica.empieza(); meta.classList.remove('tocable'); meta.removeAttribute('role'); limpia(); quitaG(); await corre(C.s); await sigo(v);
  const antes = H.length; if (!H.includes(k)) H.push(k); guarda(); window.HECHA = k + 1; confeti(); fx('bien'); anima(EA, 'j'); await guia(C.f); if (C.mic) await voz(C.mic); await sigue(CX, _('Temas')); await sigo(v);
  if (H.length === CUR.clases.length && antes < H.length) { pantalla('clase', '#' + c, 'Temas'); APP.classList.add('conguia'); const f = CUR.fin, z = VIDA; Musica.pon(f.mus); await corre(f.ini); await guia(f.e); await sigue(CX, _('Temas')); await sigo(z); }
  history.replaceState(0, '', location.pathname + '#' + c); temas(k);
}

/* ── empezar ── ?c=es: enlace directo a un idioma */
(() => { const q = new URLSearchParams(location.search).get('c'); if (VIAJES[q]) { if (!S.n) S.ui = PROPIO(q); history.replaceState(0, '', location.pathname + (S.n ? S.h[q] ? '#' + q : '#idiomas' : '')); } ruta(); })();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
