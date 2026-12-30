/* ── EL JUEGO ── primero tú (tu nombre en la cartelera), luego la película de por qué estás aquí, el currículum donde marcas un idioma, el teléfono y el trabajo.
   El menú es el propio lugar: entras y alguien está en un apuro. */
const APP = $('#app'); let CUR = null, ACTOS = {}, TX = {};
const carga = c => new Promise((r, x) => { if (window.CUR_?.[c]) return r(); const s = document.createElement('script'); s.src = `cursos/${c}/clases.js`; s.onload = r; s.onerror = x; document.head.append(s); });
const LENGUAS = { en: ['Inglés', 'en-US'], fr: ['Francés', 'fr-FR'], ja: ['Japonés', 'ja-JP'], es: ['Español', 'es-VE'] };
async function abreCurso(c) { await carga(c); CUR = CUR_[c]; ACTOS = CUR.actos; TX = CUR.tx; S.c = c; if (c === 'es') S.ui = 'en'; else S.ui = 'es'; guarda(); idioma(); DIR = `cursos/${c}/voz/`; LENG = LENGUAS[c][1]; GUIAQ = CUR.guia; EA = act(CUR.guiaImg); $('.nar', P).replaceChildren(EA); if (CX) CX.N = EA; navigator.serviceWorker?.controller?.postMessage({ curso: c }); }
const idioma = () => { document.documentElement.lang = S.ui; $('#sub').textContent = _('Subtítulos'); botonMus($('#son')); $('#cas').setAttribute('aria-label', _('Volver al inicio')); };
const dibuja = L => { const v = new Set(); JSON.stringify(L, (k, x) => { if (Array.isArray(x)) { if (x[0] === 'pon') v.add(x[4]?.q || x[1]); if (['viste', 'puf'].includes(x[0])) v.add(x[2]); if (x[0] === 'fun' || x[0] === 'f') v.add((/^[ps]_/.test(x[1]) ? '' : 'f_') + x[1]); } return x; }); v.delete(undefined); v.delete('f_diner'); v.forEach(q => { new Image().src = `img/${q}.webp`; [...(GEST[q] || '')].slice(0, 2).forEach(g => hoja(q, g)); [...(CARAS[q] || '')].forEach(k => new Image().src = `img/${q}-${k}.webp`); }); };

/* ── la cartelera: tú eres quien protagoniza ── */
async function cartelera() {
  APP.dataset.v = 'inicio'; const D = document.createElement('section'); D.className = 'ini'; const pinta = () => { idioma(); $('.pro_ span', D).textContent = _('Protagonista'); n.placeholder = _('Tu nombre'); n.setAttribute('aria-label', _('Tu nombre')); $('.gr', D).setAttribute('aria-label', _('Listo')); $$('[data-ui]', D).forEach(b => b.setAttribute('aria-pressed', b.dataset.ui === S.ui)); };
  D.innerHTML = `<div class="mar_"><h1>Vendu<br>Languages</h1><form class="pro_" autocomplete="off"><span></span><div><input id="nom" maxlength="16" autocomplete="given-name" autocapitalize="words" enterkeyhint="done"><button class="gr">${FLE}</button></div></form></div><div class="hab"><button data-ui="es" lang="es">Hablo español</button><button data-ui="en" lang="en">I speak English</button></div>`; APP.append(D); const n = $('#nom', D); n.value = S.n || viejo(); pinta();
  $$('[data-ui]', D).forEach(b => b.onclick = () => { S.ui = b.dataset.ui; fx('toque'); pinta(); }); window.RESP = $('.gr', D);
  await new Promise(r => { $('form', D).onsubmit = v => { v.preventDefault(); const t = n.value.replace(/[<>{}[\]]/g, '').trim().split(/\s+/)[0]; if (!t) { fx('blando'); mueve(n, [{ transform: 'none' }, { transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 260 }); n.focus(); return; } S.n = t[0].toUpperCase() + t.slice(1); n.blur(); r(); }; });
  window.RESP = null; S.c = ''; guarda(); scrollTo(0, 0); Musica.empieza(); fx('magia'); return D;
}
/* el nombre que ya habías puesto en la versión anterior */
const viejo = () => { for (const k of ['vendulanguages-1', 'vendulanguages-fr-1', 'vendulanguages-ja-1', 'vendulanguages-es-1']) try { const o = JSON.parse(localStorage.getItem(k)); if (o?.n && typeof o.n === 'string') return o.n.slice(0, 16); } catch { } return ''; };
/* ── la película: quién eres y por qué mentiste ── */
async function pelicula(D) {
  APP.dataset.v = 'peli'; DIR = 'voz/'; GUIAQ = 'narra'; EA = act('yo'); $('.nar', P).replaceChildren(EA); monta(); const s = document.createElement('button'); s.className = 'salta'; s.textContent = _('Saltar'); APP.append(s); let corta; const fuera = new Promise(r => { corta = r; }); s.onclick = () => { fx('toque'); corta(); };
  dibuja(PELI[S.ui]); const una = PELI[S.ui], va = (async () => { for (const p of una) { if (!s.isConnected) return; await paso(p); } })(); await espera(80); await mueve(D, [{ transform: 'none' }, { transform: 'translateY(-100%)' }], { duration: 800, easing: 'ease-in-out', fill: 'forwards' }); D.remove(); await Promise.race([va, fuera]); s.remove(); calla(); quitaG(); limpia();
}
/* ── el escritorio: la casilla que marcas es el idioma que vas a aprender ── */
async function escritorio(corto) {
  APP.dataset.v = 'cv'; if (corto) { DIR = 'voz/'; GUIAQ = 'narra'; EA = act('yo'); $('.nar', P).replaceChildren(EA); monta(); } CX.N = EA; const L = S.ui === 'en' ? ['es'] : ['en', 'fr', 'ja'], D = document.createElement('section'); D.className = 'cv';
  D.innerHTML = `<div class="mesa"></div><div class="hoj"><div class="foto">${im('yo')}</div><p class="nm">${esc(S.n)}</p><div class="fis">${L.map(c => `<button type="button" class="fi" data-c="${c}"><i></i><b>${_(LENGUAS[c][0])}</b></button>`).join('')}</div></div>`; APP.append(D); const H = $('.hoj', D); fx('viento'); await mueve(H, [{ transform: 'translateY(130%) rotate(8deg)' }, { transform: 'none' }], { duration: 520 });
  if (!corto) await guia(TXI[S.ui].cv); await guia(TXI[S.ui].cual); luz($('.fis', D), L.length === 1 ? 1 : 0); const f = await toca(D, '.fi', $(`[data-c="${window.IDIOMA || L[0]}"]`, D)), c = f.dataset.c; f.classList.add('x'); $$('.fi', D).forEach(x => x.disabled = true); fx('sello'); limpia(); await espera(650);
  const nuevo = !S.h[c]; if (nuevo) await guia(TXI[S.ui].nadie); await abreCurso(c); limpia();
  if (!nuevo) { lugar(); return cae(D); }
  /* suena el teléfono: te dieron el trabajo */
  fx('viento'); await mueve(H, [{ transform: 'none' }, { transform: 'translateX(-130%) rotate(-12deg)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' }); H.remove(); D.insertAdjacentHTML('beforeend', `<button class="tel" aria-label="${_('Contestar el teléfono')}"><i></i><i></i>${im('phone')}</button>`); const T = $('.tel', D); fx('ring'); const R = setInterval(() => fx('ring'), 2200); await espera(300); luz(T); await toca(D, '.tel', T); clearInterval(R); T.classList.add('des'); T.disabled = true; fx('blando');
  APP.classList.add('conguia'); D.insertAdjacentHTML('beforeend', `<div class="quien">${im(CUR.guiaImg)}</div>`); mueve($('.quien', D), [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 520 }); mueve(EA, [{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 480 }); await espera(420); await corre(CUR.llama); limpia(); lugar(0, D);
}
/* la mesa se cierra como un ojo y ya estás allá */
const cae = async D => { await espera(60); fx('viento'); await mueve(D, [{ clipPath: 'circle(75% at 50% 50%)' }, { clipPath: 'circle(0% at 50% 50%)' }], { duration: 700, easing: 'ease-in', fill: 'forwards' }); D.remove(); };

/* ── EL LUGAR ── es el menú: la clase que toca ya está pasando. Abajo, la gente a la que ayudaste */
async function lugar(k = S.h[S.c] || 0, D) {
  const hechas = S.h[S.c] || 0, C = CUR.clases[k] || CUR.fin, fin = !CUR.clases[k], repite = k < hechas; APP.dataset.v = 'lugar'; APP.classList.add('conguia'); calla(); quitaG(); limpia(); monta(); E.dataset.clima = ''; dibuja(C); Musica.pon(C.mus || 'noche'); window.CLASE = k;
  const base = () => { CX.b.innerHTML = `<div class="ayu">${CUR.clases.slice(0, hechas).map((c, i) => `<button data-k="${i}" aria-label="${_('Otra vez')}: ${esc(c.n)}">${im(c.cara)}<b>${esc(c.n)}</b></button>`).reverse().join('')}<button class="otro">${im('telefono')}<b>${_('Otro idioma')}</b></button></div>`; };
  const abre_ = corre(C.ini); if (D) { await espera(120); await cae(D); } await abre_; if (repite) { await guia(C.e); luz(CX.O[C.toca]); } else { if (hechas) base(); await guia(C.e); if (!fin) luz(CX.O[C.toca]); }
  const meta = CX.O[C.toca]; if (!fin) { meta.classList.add('tocable'); meta.tabIndex = 0; meta.setAttribute('role', 'button'); } window.LISTO = fin;
  const b = await toca(APP, '.tocable,.ayu button', fin ? $('.ayu button') : meta); Musica.empieza(); if (b.matches('.otro')) { APP.classList.remove('conguia'); limpia(); return escritorio(1); } if (b.dataset.k) return lugar(+b.dataset.k);
  meta.classList.remove('tocable'); meta.removeAttribute('role'); limpia(); quitaG(); APP.dataset.v = 'clase'; await corre(C.s);
  S.h[S.c] = Math.max(hechas, k + 1); guarda(); window.HECHA = k + 1; confeti(); fx('bien'); anima(EA, 'j'); await guia(C.f); if (C.mic) await voz(C.mic); await sigue(); calla(); lugar(repite ? undefined : k + 1);
}
$('#cas').onclick = () => { fx('toque'); location.reload(); };

/* ── empezar ── */
(async () => {
  idioma(); const m = /^#(en|es|fr|ja)(\d)$/.exec(location.hash); if (m && S.n) { monta(); await abreCurso(m[1]); return lugar(+m[2] - 1); }
  const q = new URLSearchParams(location.search).get('c'); if (LENGUAS[q] && S.c !== q) { history.replaceState(0, '', location.pathname); if (S.n && S.h[q] !== undefined) { monta(); await abreCurso(q); return lugar(); } S.ui = q === 'es' ? 'en' : 'es'; }         // enlace directo a un idioma: ?c=es
  if (!q && S.n && S.c && S.h[S.c] || q && q === S.c && S.n && S.h[q]) { monta(); await abreCurso(S.c); return lugar(); }
  const D = await cartelera(); await pelicula(D); await escritorio();
})();
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => { });
