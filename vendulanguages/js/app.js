/* ── PORTADA, REGISTRO Y RECORRIDO ── */
let VIAJE = 0;
const pantalla = (id, h) => { calla(); $$('.pant').forEach(e => e.remove()); const E = document.createElement('main'); E.className = 'pant ' + id; E.innerHTML = h; $('#app').append(E); $('#juego').hidden = id !== 'x'; return E; };
const LOGO = '<h1 class="logo"><span>Vendu</span>Languages</h1>';
/* el registro ES el pedido: esta misma pantalla vuelve en la clase 4 */
const pedidoHTML = sel => `<div class="pedido">${cuenta({ cl: 'gran', hora: '<span class="reloj">3:06</span> AM', l: [`NAME <q>${esc(S.n)}</q>`] })}<h2>What do you want?</h2><div class="ops3">${Object.entries(VAR).map(([k, v]) => `<button data-x="${k}" ${sel ? 'disabled' : ''}>${v.pide}</button>`).join('')}</div></div>`;
function inicio() {
  const E = pantalla('ini', `<div class="foto">${im('f_noche')}</div><div class="hoja">${LOGO}<p class="lema">Aprende inglés desde cero.<br>En un sitio donde lo que dices se cumple.</p><button class="gr" id="em">Empezar</button><button class="tx" id="cod">Ya tengo un código</button></div>`);
  $('#em').onclick = () => { ac(); fx('ding'); A.src = `voz/${clave('dot', 'Hello.')}.mp3`; A.volume = 0; A.play().then(() => { A.pause(); A.volume = 1; }).catch(() => { A.volume = 1; }); registro(); }; $('#cod').onclick = () => codigo(inicio);
}
function registro() {
  const E = pantalla('reg', `<form>${cuenta({ cl: 'gran', hora: '<span class="reloj">3:06</span> AM', l: ['<label for="nom">Tu nombre</label><input id="nom" maxlength="16" autocomplete="given-name" autocapitalize="words" required>'] })}<button class="gr">Seguir</button></form>`); $('#nom').focus({ preventScroll: true });
  $('form', E).onsubmit = v => { v.preventDefault(); const n = $('#nom').value.replace(/[<>{}]/g, '').trim(); if (!n) return; S.n = n; fx('sello'); pedido(); };
}
function pedido() {
  const E = pantalla('reg', pedidoHTML() + '<p class="nota cen">Toca una. La que sea.</p>'); setTimeout(() => habla('dot', 'What do you want?'), 400);
  $('.ops3', E).onclick = async v => { const b = v.target.closest('[data-x]'); if (!b || S.x) return; S.x = b.dataset.x; b.classList.add('s'); calla(); fx('sello'); guarda(); navigator.storage?.persist?.().catch(() => { }); await espera(700); $('.reloj', E).textContent = '3:07'; fx('chispa'); E.classList.add('parpadea'); await espera(1500); inicioClase(0); };
}
function portada() {
  VIAJE++; const C = CLASES(S.x, S), sig = C.find(c => !S.h.includes(c.id)), ab = c => PRUEBA || c.id === 1 || S.h.includes(c.id - 1);
  const E = pantalla('port', `<div class="foto">${im(S.h.includes(4) ? 'f_dia' : 'f_noche')}</div><div class="hoja">${LOGO}<p class="lema">${S.h.includes(4) ? 'Table 9. Caso cerrado. Son las 3:08.' : sig && sig.id > 1 ? esc(C[sig.id - 2].gancho) : 'Table 9. Una historia en cuatro partes.'}</p>
  <div class="riel">${C.map(c => `<button class="tk ${S.h.includes(c.id) ? 'h' : ''} ${sig?.id === c.id ? 'a' : ''}" data-c="${c.id}" ${ab(c) ? '' : 'disabled'}><small>No. ${c.id}</small><b>${c.tit}</b><span>${c.sub}</span>${S.h.includes(c.id) ? `<em>${ic('ok')}</em>` : ab(c) ? '' : ic('candado')}</button>`).join('')}</div>
  ${sig ? `<button class="gr" id="ir">${S.h.length ? 'Seguir la historia' : 'Entrar al diner'}</button>` : '<button class="gr" id="fin2">Ver el final otra vez</button>'}
  <section class="perd"><h2>Objetos perdidos <i>${S.o.length} de 8</i></h2><div>${Object.keys(PERDIDOS).map(k => `<button data-o="${k}" class="${S.o.includes(k) ? '' : 'falta'}" ${S.o.includes(k) ? '' : 'disabled'} aria-label="${S.o.includes(k) ? PERDIDOS[k][0] : 'Todavía no lo tienes'}">${im(k)}</button>`).join('')}</div><p class="nota" id="po">${S.o.length ? 'Toca uno para oírlo.' : 'Al terminar cada clase aparece uno. No se puede elegir.'}</p></section>
  <footer><button class="tx" id="gu">Guardar mi avance</button><button class="tx" id="cd">Usar un código</button><button class="tx" id="pr">${PRUEBA ? 'Modo prueba activado' : 'Modo prueba: abrir todo'}</button><p>Las voces están generadas por ordenador.</p></footer></div>`);
  $('.riel', E).onclick = v => { const b = v.target.closest('[data-c]'); if (b) inicioClase(b.dataset.c - 1); }; $('#ir') && ($('#ir').onclick = () => inicioClase(sig.id - 1)); $('#fin2') && ($('#fin2').onclick = () => inicioClase(3)); $('.perd > div', E).onclick = v => { const b = v.target.closest('[data-o]'); if (b) { const [t, e] = PERDIDOS[b.dataset.o]; $('#po').textContent = `${t} ${e}`; habla(b.dataset.o, t); } };
  $('#gu').onclick = () => guardarHoja(); $('#cd').onclick = () => codigo(portada); $('#pr').onclick = () => { PRUEBA = !PRUEBA; portada(); };
}
/* ── una clase ── */
async function inicioClase(i) {
  const id = ++VIAJE, c0 = CLASES(S.x, S)[i], t0 = Date.now(), d0 = S.d; ac(); $$('.pant,.raro,.recuerdo').forEach(e => e.remove()); $('#juego').hidden = false; $('#esc').dataset.k = $('#esc').dataset.f = ''; verTicket(); $('#globo').hidden = $('#hora').hidden = true; panel('');
  escenario({ f: i === 3 ? 'mesa' : 'noche' }); $('#hora').innerHTML = `<small>No. ${c0.id}</small>${c0.tit}<span>${c0.sub}</span>`; $('#hora').hidden = false; $('#avz').style.width = 0; panel(`<button class="gr" id="va">${i ? 'Seguir la historia' : 'Entrar'}</button>`, 'fino'); await clic('#va'); $('#hora').hidden = true;
  for (let k = 0; k < c0.pasos.length; k++) { if (id !== VIAJE) return; const p = CLASES(S.x, S)[i].pasos[k]; $('#avz').style.width = 100 * k / c0.pasos.length + '%'; window.PASO = [i, k]; $$('.raro').forEach(e => e.remove()); await JUEGO[p.k](p); }
  if (id !== VIAJE) return; $('#avz').style.width = '100%'; if (!S.h.includes(c0.id)) S.h.push(c0.id); guarda(); await perdido(); if (id !== VIAJE) return; resultado(i, Date.now() - t0, S.d - d0);
}
async function perdido() {
  const L = Object.keys(PERDIDOS).filter(k => !S.o.includes(k)); if (!L.length) return; const k = azar(L), [t, e] = PERDIDOS[k]; $('#globo').hidden = true; verTicket(); escenario({ f: 'puerta', q: 'box' }); panel('<p class="orden">La caja de objetos perdidos se mueve.</p><button class="gr" id="ab">Abrirla</button>'); await clic('#ab'); fx('magia'); escenario({ f: 'puerta', q: k, c: 'brillo' }); globo(t, e, k); await habla(k, t); await decir([[t, '', t]], { tx: 'Di su frase y se queda contigo' }); S.o.push(k); guarda(); fx('ding');
}
const min = ms => { const m = Math.max(1, Math.round(ms / 60000)); return m + (m === 1 ? ' minuto' : ' minutos'); };
async function resultado(i, ms, n) {
  const c = CLASES(S.x, S)[i], u = i === 3; if (u) { panel(''); await vinetas(SECRETO); }
  const E = pantalla('res', `<div class="foto">${im(u ? 'f_dia' : 'f_noche')}</div><div class="hoja">${u ? `<h2>Son las 3:08</h2><p class="lema">Abriste la historia sin entender una pregunta y la cerraste contestándola.</p><ul class="pue">${CLASES(S.x, S).map(x => `<li>${ic('ok')}${x.puede}</li>`).join('')}</ul>` : `<h2>${esc(c.gancho)}</h2><p class="pue1">${ic('ok')}${c.puede}.</p>`}<p class="nota">${min(ms)} · ${n === 1 ? '1 frase dicha' : n + ' frases dichas'} con el micrófono</p>${u ? '' : `<button class="gr" id="nx">Clase ${i + 2}: ${CLASES(S.x, S)[i + 1].tit}</button>`}<button class="${u ? 'gr' : 'tx2'}" id="gu">Guardar mi avance</button><button class="tx" id="ho">Volver a la portada</button></div>`);
  $('#nx') && ($('#nx').onclick = () => inicioClase(i + 1)); $('#gu').onclick = () => guardarHoja(); $('#ho').onclick = portada;
}
/* ── llevarse el avance sin servidor ── */
const ENLACE = /^https?:$/.test(location.protocol) && !/claude|anthropic/.test(location.hostname + (location.ancestorOrigins?.[0] || '')) && window.top === window;
function hojaModal(h) { const D = document.createElement('dialog'); D.innerHTML = h + '<button class="tx" data-z>Cerrar</button>'; document.body.append(D); D.showModal(); D.onclose = () => D.remove(); $('[data-z]', D).onclick = () => D.close(); return D; }
function guardarHoja() {
  const c = aCodigo(S), u = ENLACE ? location.href.split('#')[0] + '#avance-' + c : c, m = ENLACE ? `Mi avance en VenduLanguages: ${u}` : `Mi código de VenduLanguages: ${c}`;
  const D = hojaModal(`<h2>Guarda tu avance</h2><p>${GUARDA ? 'Ya está guardado en este dispositivo. Pero si borras los datos o cambias de teléfono, se pierde.' : 'Este navegador no deja guardar aquí, así que llévate el código.'} Envíate este ${ENLACE ? 'enlace' : 'código'} y podrás seguir donde estabas.</p><textarea readonly rows="3" aria-label="Tu código">${u}</textarea><a class="gr" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(m)}">Enviármelo por WhatsApp</a><button class="tx2" id="cp">Copiar</button><p class="nota">Lleva dentro tu nombre, tu país y las clases hechas. Nada más.</p>`);
  $('#cp', D).onclick = async () => { const t = $('textarea', D); try { await navigator.clipboard.writeText(u); } catch { t.select(); document.execCommand?.('copy'); } $('#cp', D).textContent = 'Copiado'; };
}
function codigo(vuelta) { const D = hojaModal('<h2>Pega tu código o tu enlace</h2><textarea rows="4" id="tc" aria-label="Código"></textarea><p class="oido no" aria-live="polite"></p><button class="gr" id="us">Recuperar mi avance</button>'); $('#us', D).onclick = () => { const s = deCodigo($('#tc', D).value); if (!s) { $('.oido', D).textContent = 'Ese código no está completo. Cópialo entero.'; return; } D.close(); aplica(s); }; }
function aplica(s) { if (S.n && S.h.length > s.h.length) { const D = hojaModal(`<h2>Aquí tienes más avance</h2><p>En este dispositivo hay ${S.h.length} clases hechas y el código trae ${s.h.length}.</p><button class="gr" id="m">Quedarme con el de aquí</button><button class="tx2" id="o">Usar el del código</button>`); $('#m', D).onclick = () => { D.close(); portada(); }; $('#o', D).onclick = () => { S = s; guarda(); D.close(); portada(); }; } else { S = s; guarda(); portada(); } }

$('#sal').onclick = () => { calla(); ESC?.(); $$('.raro,.recuerdo').forEach(e => e.remove()); portada(); };
$('#sal').innerHTML = ic('x'); S = carga();
addEventListener('pointerdown', () => ac(), { once: true });
const leeEnlace = () => { const m = /^#avance-(.+)$/.exec(location.hash); if (!m) return false; const s = deCodigo(m[1]); history.replaceState(null, '', location.pathname + location.search); if (s) aplica(s); return !!s; };
if (!leeEnlace()) S.n && S.x ? portada() : (S = { ...VACIO }, inicio());
addEventListener('hashchange', leeEnlace);
if (/WhatsApp|Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent)) { const a = document.createElement('p'); a.className = 'aviso'; a.textContent = 'Para hablar con el micrófono, abre esta página en Chrome o Safari (menú ⋮ o compartir).'; a.onclick = () => a.remove(); document.body.append(a); }
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => { });
