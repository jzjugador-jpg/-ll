/* ── PORTADA, REGISTRO Y RECORRIDO. Lo comparten los dos juegos: todo lo propio de cada uno está en CURSO y UNIDADES (js/historia.js) ── */
let VIAJE = 0;
const pantalla = (id, h) => { calla(); $$('.pant').forEach(e => e.remove()); const E = document.createElement('main'); E.className = 'pant ' + id; E.innerHTML = h; $('#app').append(E); $('#juego').hidden = id !== 'x'; return E; };
const LOGO = '<h1 class="logo"><span>Vendu</span>Languages</h1>', BMUS = '<button class="bmus" data-mus></button>';
const uniDe = c => UNIDADES.find(u => u.ids?.includes(c)) || UNIDADES[0], viste = u => { document.documentElement.dataset.u = u.pal; };
/* el registro ES el pedido: esta misma pantalla vuelve al final */
const pedidoHTML = sel => `<div class="pedido">${cuenta({ cl: 'gran', hora: `<span class="reloj">${CURSO.antes}</span>`, l: [`${CURSO.cuenta[3]} <q>${esc(S.n)}</q>`] })}<h2>${CURSO.pregunta}</h2><div class="ops3">${Object.entries(VAR).map(([k, v]) => `<button data-x="${k}" ${sel ? 'disabled' : ''}>${v.pide}</button>`).join('')}</div></div>`;
/* la primera pantalla es la entrada (js/entrada.js): la palabra colgada de este idioma. «arranca» es lo que pasa al entrar */
function inicio() { viste(UNIDADES[0]); calla(); $$('.pant').forEach(e => e.remove()); $('#juego').hidden = true; entrada({ solo: IDC, elige: eligeEntrada }); }
function arranca(que) { if (que === 'cod') { inicio(); return codigo(inicio); } ac(); Musica.pon('noche'); Musica.empieza(); prologo(); }
/* llegas: unas viñetas antes de que te pidan nada */
async function prologo() { const id = ++VIAJE; pantalla('x', ''); $$('.pant').forEach(e => e.remove()); abreJuego(); reparto(CURSO.primeros); for (const p of PROLOGO) { await JUEGO[p.k](p); if (id !== VIAJE) return; } ROLLO = []; registro(); }
function registro() {
  const E = pantalla('reg', `<form>${cuenta({ cl: 'gran', hora: `<span class="reloj">${CURSO.antes}</span>`, l: [`<label for="nom">${_('Tu nombre')}</label><input id="nom" maxlength="16" autocomplete="given-name" autocapitalize="words" required>`] })}<button class="gr">${_('Seguir')}</button></form>`); $('#nom').focus({ preventScroll: true });
  $('form', E).onsubmit = v => { v.preventDefault(); const n = $('#nom').value.replace(/[<>{}]/g, '').trim(); if (!n) return; S.n = n; fx('sello'); pedido(); };
}
function pedido() {
  const E = pantalla('reg', pedidoHTML() + `<p class="nota cen">${_('¿No la entiendes? Normal. Toca una, la que sea.')}</p>`); setTimeout(() => habla(CURSO.guia, CURSO.pregunta), 400);
  $('.ops3', E).onclick = async v => { const b = v.target.closest('[data-x]'); if (!b || S.x) return; S.x = b.dataset.x; b.classList.add('s'); calla(); fx('sello'); guarda(); navigator.storage?.persist?.().catch(() => { }); await espera(700); $('.reloj', E).textContent = CURSO.hora; Musica.calla(); fx('chispa'); E.classList.add('parpadea'); await espera(1500); inicioClase(0); };
}
const archivoDe = k => VARIAS.includes(k) ? k + '_' + S.x : k;
/* EL TABLERO DEL CASO: sospechosos con chinchetas. Se van tachando; la silueta del centro es el secreto */
function tablero(U, n) {
  const c = n ? CLASES(S.x, S)[U.ids[n - 1] - 1] : { fuera: [] }, fin = n >= 4, SO = U.sosp.map(([k, t, ...r]) => k === 'X' ? [S.x, VAR[S.x].nom, ...r] : [k, t, ...r]); return `<div class="corcho">${im('s_corcho')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${SO.map(([, , x, y]) => `<path class="${fin ? 'fin' : ''}" d="M${x + 13} ${y + 5}L50 ${26}"/>`).join('')}</svg>
  ${SO.map(([k, t, x, y, g]) => `<figure style="left:${x}%;top:${y}%;rotate:${g}deg" class="${c.fuera.includes(k) ? 'fuera' : ''}">${im(k)}<figcaption>${t}</figcaption></figure>`).join('')}
  <figure class="ella ${fin ? 'fin' : ''}" style="left:34%;top:23%">${im(U.centro || 'yo')}<figcaption>${fin ? esc(U.quien || S.n) : '¿?'}</figcaption></figure>${fin ? `<strong class="sello">${U.sello}</strong>` : `<p class="papelito">${U.papel(S.x)}</p>`}</div>`;
}
/* ── una clase ── */
function abreJuego() { $('#juego').hidden = false; const E = $('#esc'); E.dataset.k = E.dataset.f = E.dataset.kf = E.dataset.q = ''; verTicket(); narra(''); $('#globo').hidden = $('#hora').hidden = true; panel(''); $('#avz').style.width = 0; $('#juego').classList.remove('peli'); $('#tramos').innerHTML = ''; $$('.rotulo').forEach(e => e.remove()); quitaPeli(); }
async function inicioClase(i, desde = -1) {
  const id = ++VIAJE, c0 = CLASES(S.x, S)[i], U = uniDe(i + 1), t0 = Date.now(), d0 = S.d; ac(); ROLLO = []; TOMAS = 0; RAROS_HOY = 0; viste(U); UV = U.id; $('#app').dataset.luz = c0.luz || ''; reparto(c0.gente); precarga(c0.pelis.map(archivoDe)); $$('.pant,.raro,.recuerdo,.golpe,.confeti').forEach(e => e.remove()); abreJuego(); Musica.pon(c0.amb); Musica.empieza();
  escenario({ f: c0.f }); $('#hora').innerHTML = `<small>${_('Clase {0}', c0.id)}</small>${c0.tit}${leeH(c0.tit, 'em')}<span>${c0.sub}</span>`; $('#hora').hidden = false; if (desde < 0 && S.k?.[0] === i && S.k[1] > 0 && S.k[1] < c0.pasos.length) { panel(`<button class="gr" id="va">${_('Seguir donde iba')}</button><button class="tx" id="cero">${_('Empezar la clase de nuevo')}</button>`, 'fino'); desde = await Promise.race([clic('#va').then(() => S.k[1]), clic('#cero').then(() => 0)]); }
  else { panel(`<button class="gr" id="va">${primera(i + 1) ? _('Entrar') : _('Seguir la historia')}</button>`, 'fino'); await clic('#va'); }
  $('#hora').hidden = true;
  for (let k = Math.max(0, desde); k < c0.pasos.length; k++) { if (id !== VIAJE) return; S.k = [i, k]; guarda(); const p = CLASES(S.x, S)[i].pasos[k]; $('#avz').style.width = 100 * k / c0.pasos.length + '%'; window.PASO = [i, k]; window.PARTE = c0.pasos.slice(0, k + 1).findLast(p => p.k === 'parte'); $$('.raro').forEach(e => e.remove()); await JUEGO[p.k](p); } window.PARTE = null;
  if (id !== VIAJE) return; $('#avz').style.width = '100%'; if (!hechas(c0.id)) S.h.push(c0.id); S.k = null; guarda(); await estreno(i); if (id !== VIAJE) return; await perdido(U); if (id !== VIAJE) return; resultado(i, Date.now() - t0, S.d - d0);
}
async function perdido(U) {
  const L = Object.keys(PERDIDOS).filter(k => !S.o.includes(k)); if (!L.length) return; const k = azar(L), [t, e] = PERDIDOS[k]; $('#globo').hidden = true; verTicket(); escenario({ f: U.base || CURSO.base, q: 'box' }); narra(U.caja || CURSO.caja); panel(`<button class="gr" id="ab">${_('Abrirla')}</button>`, 'fino'); await clic('#ab'); narra(''); fx('magia'); escenario({ f: U.base || CURSO.base, q: k, c: 'brillo' }); globo(t, e, k); await habla(k, t); await decir([[t, '', t]], { tx: _('Di su frase y se queda contigo') }); S.o.push(k); guarda(); fx('ding');
}
const min = ms => { const m = Math.max(1, Math.round(ms / 60000)); return m === 1 ? _('1 minuto') : _('{0} minutos', m); };
async function resultado(i, ms, n) {
  const C = CLASES(S.x, S), c = C[i], U = uniDe(i + 1), u = U.ids.at(-1) === i + 1, k = U.ids.indexOf(i + 1) + 1, sg = UNIDADES[UNIDADES.indexOf(U) + 1], id = VIAJE, LL = montaje(), caf = sirve(); VIENE = i + 1; if (u && U.secreto) { await vinetas(U.secreto); if (id !== VIAJE) return; } if (u) UV = sg?.ids ? sg.id : U.id;
  pantalla('res', `<div class="ftab">${tablero(U, k)}</div><div class="hoja"><p class="sellos"><b>${im(COSAS[i])}${_('¡Clase {0} lista!', i + 1)}</b>${caf ? `<b>${im('coffee')}${_('¡Café de hoy servido!')}</b>` : ''}</p><p class="sm">${_('Pista {0}', k)} · ${c.pista[0]}</p><h2>${u ? esc(llena(U.final)) : esc(c.gancho)}</h2>${u ? `<p class="lema">${U.finalTx}</p><ul class="pue">${C.filter(x => U.ids.includes(x.id)).map(x => `<li>${ic('ok')}${x.puede}</li>`).join('')}</ul>` : `<p class="lema">${esc(c.pista[1])}</p><p class="pue1">${ic('ok')}${c.puede}.</p>`}<p class="nota">${min(ms)} · ${n === 1 ? _('1 frase dicha') : _('{0} frases dichas', n)}${TOMAS ? ` · ${TOMAS === 1 ? _('1 toma falsa') : _('{0} tomas falsas', TOMAS)}` : ''}</p>${u ? (sg ? parada(sg, _('Unidad {0}', sg.id)) : '') : `<button class="gr" id="nx">${_('Clase {0}', i + 2)}: ${C[i + 1].tit}</button>`}${LL.length > 1 ? `<button class="tx2" id="cz">${_('Compartir lo que ya digo')}</button>` : ''}<button class="${u ? 'gr' : 'tx2'}" id="ho">${_('Ver mi ruta')}</button><button class="tx" id="gu">${_('Guardar mi avance')}</button></div>`);
  $('#nx') && ($('#nx').onclick = () => inicioClase(i + 1)); $('#cz') && ($('#cz').onclick = () => comparte(LL, i)); $('#gu').onclick = () => guardarHoja(); $('#ho').onclick = () => portada('ruta'); if (!CALMA) $$('.corcho figure').forEach((f, k) => f.animate([{ transform: 'translateY(-60px) rotate(9deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 120 * k, fill: 'backwards', easing: 'cubic-bezier(.2,1.3,.4,1)' }));
}
/* ── llevarse el avance sin servidor ── */
const ENLACE = /^https?:$/.test(location.protocol) && !/claude|anthropic/.test(location.hostname + (location.ancestorOrigins?.[0] || '')) && window.top === window;
function hojaModal(h) { const D = document.createElement('dialog'); D.setAttribute('autofocus', ''); D.innerHTML = h + `<button class="tx" data-z>${_('Cerrar')}</button>`; document.body.append(D); D.showModal(); D.scrollTop = 0; D.onclose = () => D.remove(); $('[data-z]', D).onclick = () => D.close(); return D; }
function guardarHoja() {
  const c = aCodigo(S), u = ENLACE ? location.origin + location.pathname + '?c=' + IDC + '#avance-' + c : c, m = ENLACE ? _('Mi avance en VenduLanguages: {0}', u) : _('Mi código de VenduLanguages: {0}', c);
  const D = hojaModal(`<h2>${_('Guarda tu avance')}</h2><p>${GUARDA ? _('Ya está guardado en este dispositivo. Pero si borras los datos o cambias de teléfono, se pierde.') : _('Este navegador no deja guardar aquí, así que llévate el código.')} ${ENLACE ? _('Envíate este enlace y podrás seguir donde estabas.') : _('Envíate este código y podrás seguir donde estabas.')}</p><textarea readonly rows="3" aria-label="${_('Tu código')}">${u}</textarea><a class="gr" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(m)}">${_('Enviármelo por WhatsApp')}</a><button class="tx2" id="cp">${_('Copiar')}</button><p class="nota">${_('Lleva dentro tu nombre, tu país y las clases hechas. Nada más.')}</p>`);
  D.classList.add('colr', 'k-a'); $('#cp', D).onclick = async () => { const t = $('textarea', D); try { await navigator.clipboard.writeText(u); } catch { t.select(); document.execCommand?.('copy'); } $('#cp', D).textContent = _('Copiado'); };
}
function codigo(vuelta) { const D = hojaModal(`<h2>${_('Pega tu código o tu enlace')}</h2><textarea rows="4" id="tc" aria-label="${_('Tu código')}"></textarea><p class="oido no" aria-live="polite"></p><button class="gr" id="us">${_('Recuperar mi avance')}</button>`); D.classList.add('colr', 'k-a'); $('#us', D).onclick = () => { const s = deCodigo($('#tc', D).value); if (!s) { $('.oido', D).textContent = _('Ese código no está completo. Cópialo entero.'); return; } D.close(); aplica(s); }; }
function aplica(s) { if (S.n && S.h.length > s.h.length) { const D = hojaModal(`<h2>${_('Aquí tienes más avance')}</h2><p>${_('En este dispositivo hay {0} clases hechas y el código trae {1}.', S.h.length, s.h.length)}</p><button class="gr" id="m">${_('Quedarme con el de aquí')}</button><button class="tx2" id="o">${_('Usar el del código')}</button>`); $('#m', D).onclick = () => { D.close(); portada(); }; $('#o', D).onclick = () => { S = s; guarda(); D.close(); portada(); }; } else { S = s; guarda(); portada(); } }

$('#sal').onclick = () => { calla(); ESC?.(); $$('.raro,.recuerdo').forEach(e => e.remove()); S.x ? portada('ruta') : (VIAJE++, inicio()); };
$('#cua').onclick = () => { fx('toque'); calla(); cuaderno(); }; $('#cua').setAttribute('aria-label', _('Tu cuaderno')); $('#sal').innerHTML = ic('x'); $('#mus').innerHTML = ic('mus'); botonMus($('#mus')); S = carga();
addEventListener('pointerdown', () => { ac(); Musica.empieza(); }, { once: true });
const leeEnlace = () => { const m = /^#avance-(.+)$/.exec(location.hash); if (!m) return false; const s = deCodigo(m[1]); history.replaceState(null, '', location.pathname + location.search); if (s) aplica(s); return !!s; };
if (!leeEnlace()) S.n && S.x ? portada() : (S = { ...VACIO }, ENTRADO ? arranca(ENTRADO) : inicio());
addEventListener('hashchange', leeEnlace);
if (/WhatsApp|Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent)) { const a = document.createElement('p'); a.className = 'aviso'; a.textContent = _('Para hablar con el micrófono, abre esta página en Chrome o Safari (menú ⋮ o compartir).'); a.onclick = () => a.remove(); document.body.append(a); }
