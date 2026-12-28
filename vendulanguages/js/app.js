/* ── PORTADA, REGISTRO Y RECORRIDO ── */
let VIAJE = 0;
const pantalla = (id, h) => { calla(); $$('.pant').forEach(e => e.remove()); const E = document.createElement('main'); E.className = 'pant ' + id; E.innerHTML = h; $('#app').append(E); $('#juego').hidden = id !== 'x'; return E; };
const LOGO = '<h1 class="logo"><span>Vendu</span>Languages</h1>', BMUS = '<button class="bmus" data-mus></button>';
/* el registro ES el pedido: esta misma pantalla vuelve en la clase 4 */
const pedidoHTML = sel => `<div class="pedido">${cuenta({ cl: 'gran', hora: '<span class="reloj">3:06</span> AM', l: [`NAME <q>${esc(S.n)}</q>`] })}<h2>What do you want?</h2><div class="ops3">${Object.entries(VAR).map(([k, v]) => `<button data-x="${k}" ${sel ? 'disabled' : ''}>${v.pide}</button>`).join('')}</div></div>`;
function inicio() {
  pantalla('ini', `<div class="foto">${im('poster')}${LOGO}</div><div class="hoja"><p class="lema">Inglés desde cero, dentro de un misterio absurdo.</p><button class="gr" id="em">Empezar</button><button class="tx" id="cod">Ya tengo un código</button></div>`);
  $('#em').onclick = () => { ac(); Musica.pon('noche'); Musica.empieza(); fx('ding'); A.src = `voz/${clave('dot', 'Hello!')}.mp3`; A.volume = 0; A.play().then(() => { A.pause(); A.volume = 1; }).catch(() => { A.volume = 1; }); prologo(); }; $('#cod').onclick = () => codigo(inicio);
}
/* llegas al diner: tres viñetas antes de que te pidan nada */
async function prologo() { const id = ++VIAJE; pantalla('x', ''); $$('.pant').forEach(e => e.remove()); abreJuego(); reparto(['dot', 'walt']); await vinetas(PROLOGO); if (id === VIAJE) registro(); }
function registro() {
  const E = pantalla('reg', `<form>${cuenta({ cl: 'gran', hora: '<span class="reloj">3:06</span> AM', l: ['<label for="nom">Tu nombre</label><input id="nom" maxlength="16" autocomplete="given-name" autocapitalize="words" required>'] })}<button class="gr">Seguir</button></form>`); $('#nom').focus({ preventScroll: true });
  $('form', E).onsubmit = v => { v.preventDefault(); const n = $('#nom').value.replace(/[<>{}]/g, '').trim(); if (!n) return; S.n = n; fx('sello'); pedido(); };
}
function pedido() {
  const E = pantalla('reg', pedidoHTML() + '<p class="nota cen">¿No la entiendes? Normal. Toca una, la que sea.</p>'); setTimeout(() => habla('dot', 'What do you want?'), 400);
  $('.ops3', E).onclick = async v => { const b = v.target.closest('[data-x]'); if (!b || S.x) return; S.x = b.dataset.x; b.classList.add('s'); calla(); fx('sello'); guarda(); navigator.storage?.persist?.().catch(() => { }); await espera(700); $('.reloj', E).textContent = '3:07'; Musica.calla(); fx('chispa'); E.classList.add('parpadea'); await espera(1500); inicioClase(0); };
}
const archivoDe = k => k === 'cae' ? 'cae_' + S.x : k;
/* ── EL MENÚ: cuatro pestañas ── */
let TAB = 'ruta'; const PEST = { ruta: ['Ruta', 'ruta'], caso: ['El caso', 'caso'], repaso: ['Repaso', 'cartas'], yo: ['Mi avance', 'yo'] };
const PROX = '<em class="prox">Próximamente</em>', hechas = c => S.h.includes(c), libre = c => PRUEBA || c === 1 || hechas(c - 1), claseSig = () => CLASES(S.x, S).find(c => !hechas(c.id));
function portada(tab) {
  VIAJE++; delete $('#app').dataset.c; $$('.golpe,.confeti').forEach(e => e.remove()); if (PEST[tab]) TAB = tab; Musica.pon(hechas(4) ? 'dia' : 'noche'); if (AC) Musica.empieza();
  const E = pantalla('port t-' + TAB, `<header class="cab">${LOGO}${BMUS}</header><div class="cont">${VISTA[TAB]()}</div><nav class="nav">${Object.entries(PEST).map(([k, [n, i]]) => `<button data-t="${k}" ${k === TAB ? 'aria-current="page"' : ''}>${ic(i)}<span>${n}</span></button>`).join('')}</nav>`);
  $$('[data-mus]', E).forEach(b => { b.innerHTML = ic('mus'); botonMus(b); });
  $('.nav', E).onclick = v => { const b = v.target.closest('[data-t]'); if (b && b.dataset.t !== TAB) { fx('carta'); portada(b.dataset.t); } }; ARMA[TAB]?.(E);
}
const VISTA = {
  ruta() {
    const C = CLASES(S.x, S), sig = claseSig(), n = S.h.length;
    return `<section class="uni"><div class="uimg">${im('u1')}</div><div class="utx"><small>Unidad 1</small><h2>Table 9</h2><p>${n === 4 ? 'Caso cerrado. Son las 3:08.' : sig.id > 1 ? esc(C[sig.id - 2].gancho) : 'Un diner de carretera. Un pedido imposible. Un reloj que no pasa de las 3:07.'}</p><div class="pasos4" aria-label="${n} de 4 clases hechas">${C.map(c => `<i class="${hechas(c.id) ? 'h' : ''}"></i>`).join('')}</div></div></section>
    ${sig ? `<button class="gr" id="ir">${n ? `Seguir: clase ${sig.id}` : 'Entrar al diner'}</button>` : '<button class="gr" id="fin2">Ver el final otra vez</button>'}
    <div class="riel">${C.map(c => `<button class="tk ${hechas(c.id) ? 'h' : ''} ${sig?.id === c.id ? 'a' : ''}" data-c="${c.id}" ${libre(c.id) ? '' : 'disabled'}><small>No. ${c.id}</small><b>${c.tit}</b><span>${c.sub}</span>${hechas(c.id) ? `<em>${ic('ok')}</em>` : libre(c.id) ? '' : ic('candado')}</button>`).join('')}</div>
    <div class="camino"><h2>La carretera sigue</h2>${RUTA.slice(1).map(u => `<button class="parada" data-u="${u.id}">${im(u.img)}<span><small>Unidad ${u.id}</small><b>${u.n}</b><i>${u.lugar}</i>${PROX}</span></button>`).join('')}</div>`;
  },
  caso() { const n = Math.max(0, ...S.h), p = CLASES(S.x, S).filter(c => hechas(c.id)); return `<h2 class="th">${n === 4 ? 'Caso cerrado' : `¿Quién pidió ${VAR[S.x].es}?`}</h2>${tablero(n)}${p.length ? `<ol class="pistas">${p.map(c => `<li><b>${c.pista[0]}</b> ${esc(llena(c.pista[1]))}</li>`).join('')}</ol>` : '<p class="nota izq">Todavía no hay pistas. Cada clase trae una.</p>'}
    <h2 class="th">Las reglas de este sitio</h2><ol class="pistas reglas"><li><b>Lo que dices en inglés se cumple.</b> Al pie de la letra.</li><li><b>Decir tu nombre</b> te devuelve a ser tú.</li><li><b>Con una cuenta abierta,</b> el reloj no avanza y nadie sale.</li></ol><button class="parada sola" disabled>${im('u2')}<span><small>Caso 2</small><b>Room 12</b><i>${RUTA[1].caso}</i>${PROX}</span></button>`; },
  repaso() {
    const ab = c => PRUEBA || hechas(c), W = [1, 2, 3].filter(ab).flatMap(c => VOCAB[c]), F = [...new Set(CLASES(S.x, S).filter(c => ab(c.id)).flatMap(c => c.figs))], T = Object.keys(FIG);
    return `<h2 class="th">Tus palabras <i>${W.length} de ${Object.values(VOCAB).flat().length}</i></h2>${W.length ? `<div class="pals">${W.map(k => { const c = CARTA[k]; return `<button data-p="${k}" class="c-${c.c}">${c.img ? c.k === 'P' ? lug(c.img) : im(c.img) : ''}<b>${esc(c.t)}</b><span hidden>${esc(c.es)}</span></button>`; }).join('')}</div>` : '<p class="nota izq">Aquí aparecen las palabras de cada clase que termines. Tócalas para oírlas y ver qué significan.</p>'}
    <h2 class="th">Las cinco figuras <i>${F.length} de 5</i></h2><p class="nota izq">Los trucos con los que este sitio explica el inglés.</p><div class="figs">${T.map(k => F.includes(k) ? `<div><b>${FIG[k][0]}</b><p>${FIG[k][1]}</p><q>${FIG[k][2]}</q></div>` : `<div class="falta"><b>${FIG[k][0]}</b><p>Todavía no te ha salido.</p></div>`).join('')}</div>
    <h2 class="th">Practicar</h2><div class="prac"><button id="inter" ${ab(1) ? '' : 'disabled'}>${im('phone')}<b>Interrupción</b><span>${ab(1) ? 'Alguien dice algo raro. Entiéndelo.' : 'Se abre al terminar la clase 1.'}</span></button><button disabled>${im('claw')}<b>Mano rápida</b>${PROX}</button><button disabled>${im('tele')}<b>Escuchar la tele</b>${PROX}</button></div>`;
  },
  yo() {
    const W = [1, 2, 3].filter(hechas).flatMap(c => VOCAB[c]).length;
    return `<section class="ficha-yo">${im('yo')}<div><small>${S.c ? 'De ' + (PAISES.find(p => p[0] === S.c) || ['', ''])[1] : 'Mesa 9'}</small><h2>${esc(S.n)}</h2><p>${S.h.length} de 4 clases · ${S.d} ${S.d === 1 ? 'frase dicha' : 'frases dichas'} · ${W} palabras</p></div></section>
    <ul class="pue">${CLASES(S.x, S).map(c => `<li class="${hechas(c.id) ? '' : 'falta'}">${ic(hechas(c.id) ? 'ok' : 'candado')}${c.puede}</li>`).join('')}</ul>
    <section class="perd esce"><h2 class="th">Escenas que provocaste <i>${S.p.length} de 8</i></h2><div>${Object.keys(PELIS).map(k => `<button data-e="${k}" class="${S.p.includes(k) ? '' : 'falta'}" ${S.p.includes(k) ? '' : 'disabled'} aria-label="${S.p.includes(k) ? PELIS[k][0] : 'Todavía no la has provocado'}">${S.p.includes(k) ? im('c_' + archivoDe(k)) : ic('candado')}</button>`).join('')}</div><p class="nota izq">${S.p.length ? 'Toca una para volver a verla.' : 'Cada vez que una frase tuya se cumple, la escena se guarda aquí.'}</p></section>
    <section class="perd obj"><h2 class="th">Objetos perdidos <i>${S.o.length} de 8</i></h2><div>${Object.keys(PERDIDOS).map(k => `<button data-o="${k}" class="${S.o.includes(k) ? '' : 'falta'}" ${S.o.includes(k) ? '' : 'disabled'} aria-label="${S.o.includes(k) ? PERDIDOS[k][0] : 'Todavía no lo tienes'}">${im(k)}</button>`).join('')}</div><p class="nota izq" id="po">${S.o.length ? 'Toca uno para oírlo.' : 'Al terminar cada clase aparece uno. No se puede elegir.'}</p></section>
    <div class="llevar"><h2 class="th">No lo pierdas</h2><p class="nota izq">${GUARDA ? 'Tu avance está guardado en este dispositivo. Llévate una copia por si lo cambias.' : 'Este navegador no deja guardar. Llévate tu código.'}</p><button class="gr" id="gu">Guardar mi avance</button><button class="tx2" id="cd">Usar un código</button></div>
    <footer><button class="tx" id="pr">${PRUEBA ? 'Modo prueba activado' : 'Modo prueba: abrir todo'}</button><p>Las voces están generadas por ordenador. La música se inventa sola mientras juegas.</p></footer>`;
  }
};
const ARMA = {
  ruta(E) {
    const sig = claseSig(); $('.riel', E).onclick = v => { const b = v.target.closest('[data-c]'); if (b) inicioClase(b.dataset.c - 1); }; $('#ir') && ($('#ir').onclick = () => inicioClase(sig.id - 1)); $('#fin2') && ($('#fin2').onclick = () => inicioClase(3));
    $('.camino', E).onclick = v => { const b = v.target.closest('[data-u]'); if (!b) return; fx('toque'); const u = RUTA[b.dataset.u - 1]; hojaModal(`<div class="hu">${im(u.img)}</div><small class="sm">Unidad ${u.id} · ${u.lugar}</small><h2>${u.n}</h2><p><b>${u.caso}</b></p><p class="nota">Aprenderás: ${u.d[0].toLowerCase() + u.d.slice(1)}.</p><ol class="hc">${u.clases.map((c, i) => `<li><span>No. ${i + 1}</span><b>${esc(c)}</b>${ic('candado')}</li>`).join('')}</ol>${PROX}`); };
  },
  repaso(E) {
    const P = $('.pals', E); if (P) P.onclick = v => { const b = v.target.closest('[data-p]'); if (!b) return; const s = $('span', b); s.hidden = !s.hidden; b.classList.toggle('v', !s.hidden); if (!s.hidden) habla('yo', CARTA[b.dataset.p].t); };
    $('#inter').onclick = async () => { const id = ++VIAJE; await JUEGO.random({ de: azar([1, 2, 3].filter(c => PRUEBA || hechas(c))) }); if (id === VIAJE) portada('repaso'); };
  },
  yo(E) { $('.esce > div', E).onclick = v => { const b = v.target.closest('[data-e]'); if (!b) return; const n = archivoDe(b.dataset.e); hojaModal(`<h2>${PELIS[b.dataset.e][0]}</h2><video class="car" src="img/c_${n}.mp4" poster="${src('c_' + n)}" autoplay muted playsinline loop></video>`); PELIS[b.dataset.e][1].forEach(([t, s]) => setTimeout(() => fx(s), t * 1000)); }; $('.obj > div', E).onclick = v => { const b = v.target.closest('[data-o]'); if (b) { const [t, e] = PERDIDOS[b.dataset.o]; $('#po').textContent = `${t} ${e}`; habla(b.dataset.o, t); } }; $('#gu').onclick = () => guardarHoja(); $('#cd').onclick = () => codigo(portada); $('#pr').onclick = () => { PRUEBA = !PRUEBA; portada(PRUEBA ? 'ruta' : 'yo'); }; }
};
/* EL TABLERO DEL CASO: sospechosos con chinchetas. Se van tachando; la silueta del centro es el alumno */
const SOSP = [['walt', 'Walt', 6, 5, -4], ['june', 'June', 68, 4, 3], ['earl', 'Earl', 5, 58, 3], ['dot', 'Dot', 69, 58, -3]];
function tablero(n) {
  const c = n ? CLASES(S.x, S)[n - 1] : { fuera: [] }, fin = n >= 4; return `<div class="corcho">${im('s_corcho')}<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${SOSP.map(([, , x, y]) => `<path class="${fin ? 'fin' : ''}" d="M${x + 13} ${y + 5}L50 ${26}"/>`).join('')}</svg>
  ${SOSP.map(([k, t, x, y, g]) => `<figure style="left:${x}%;top:${y}%;rotate:${g}deg" class="${c.fuera.includes(k) ? 'fuera' : ''}">${im(k)}<figcaption>${t}</figcaption></figure>`).join('')}
  <figure class="ella ${fin ? 'fin' : ''}" style="left:34%;top:23%">${im('yo')}<figcaption>${fin ? esc(S.n) : '¿?'}</figcaption></figure>${fin ? '<strong class="sello">PAID</strong>' : `<p class="papelito">No. 9 · 3:06 AM<br>«${VAR[S.x].pide}»</p>`}</div>`;
}
/* ── una clase ── */
const AMBC = ['noche', 'calor', 'cocina', 'misterio'];
function abreJuego() { $('#juego').hidden = false; const E = $('#esc'); E.dataset.k = E.dataset.f = E.dataset.kf = E.dataset.q = ''; verTicket(); narra(''); $('#globo').hidden = $('#hora').hidden = true; panel(''); $('#avz').style.width = 0; $('#juego').classList.remove('peli'); $('#tramos').innerHTML = ''; $$('.rotulo').forEach(e => e.remove()); quitaPeli(); }
async function inicioClase(i) {
  const id = ++VIAJE, c0 = CLASES(S.x, S)[i], t0 = Date.now(), d0 = S.d; ac(); ROLLO = []; TOMAS = 0; $('#app').dataset.c = i + 1; reparto(['dot', 'walt', 'june', 'yo', S.x, i > 1 && 'earl', i === 1 && 'cactus', i === 1 && 'pigeon', i === 1 && 'breakfast'].filter(Boolean)); precarga([['gallina', 'llave', 'sol', 'cae_' + S.x], ['alaska'], ['panquecas'], ['ohio', 'despierta']][i]); $$('.pant,.raro,.recuerdo,.golpe,.confeti').forEach(e => e.remove()); abreJuego(); Musica.pon(AMBC[i]); Musica.empieza();
  escenario({ f: ['noche', 'puerta', 'barra', 'mesa'][i] }); $('#hora').innerHTML = `<small>Clase ${c0.id}</small>${c0.tit}<span>${c0.sub}</span>`; $('#hora').hidden = false; panel(`<button class="gr" id="va">${i ? 'Seguir la historia' : 'Entrar'}</button>`, 'fino'); await clic('#va'); $('#hora').hidden = true;
  for (let k = 0; k < c0.pasos.length; k++) { if (id !== VIAJE) return; const p = CLASES(S.x, S)[i].pasos[k]; $('#avz').style.width = 100 * k / c0.pasos.length + '%'; window.PASO = [i, k]; $$('.raro').forEach(e => e.remove()); await JUEGO[p.k](p); }
  if (id !== VIAJE) return; $('#avz').style.width = '100%'; if (!hechas(c0.id)) S.h.push(c0.id); guarda(); await estreno(i); if (id !== VIAJE) return; await perdido(); if (id !== VIAJE) return; resultado(i, Date.now() - t0, S.d - d0);
}
async function perdido() {
  const L = Object.keys(PERDIDOS).filter(k => !S.o.includes(k)); if (!L.length) return; const k = azar(L), [t, e] = PERDIDOS[k]; $('#globo').hidden = true; verTicket(); escenario({ f: 'barra', q: 'box' }); narra('Dot saca la caja de objetos perdidos. Algo se mueve dentro.'); panel('<button class="gr" id="ab">Abrirla</button>', 'fino'); await clic('#ab'); narra(''); fx('magia'); escenario({ f: 'barra', q: k, c: 'brillo' }); globo(t, e, k); await habla(k, t); await decir([[t, '', t]], { tx: 'Di su frase y se queda contigo' }); S.o.push(k); guarda(); fx('ding');
}
const min = ms => { const m = Math.max(1, Math.round(ms / 60000)); return m + (m === 1 ? ' minuto' : ' minutos'); };
async function resultado(i, ms, n) {
  const c = CLASES(S.x, S)[i], u = i === 3, id = VIAJE, LL = montaje(); if (u) { await vinetas(SECRETO); if (id !== VIAJE) return; }
  pantalla('res', `<div class="ftab">${tablero(i + 1)}</div><div class="hoja"><p class="sm">Pista ${i + 1} · ${c.pista[0]}</p><h2>${u ? `Fuiste tú, ${esc(S.n)}` : esc(c.gancho)}</h2>${u ? `<p class="lema">Empezaste sin entender una pregunta y terminaste contestándola. Son las 3:08.</p><ul class="pue">${CLASES(S.x, S).map(x => `<li>${ic('ok')}${x.puede}</li>`).join('')}</ul>` : `<p class="lema">${esc(c.pista[1])}</p><p class="pue1">${ic('ok')}${c.puede}.</p>`}<p class="nota">${min(ms)} · ${n === 1 ? '1 frase dicha' : n + ' frases dichas'}${TOMAS ? ` · ${TOMAS} ${TOMAS === 1 ? 'toma falsa' : 'tomas falsas'}` : ''}</p>${u ? `<button class="parada sola" disabled>${im('u2')}<span><small>Unidad 2</small><b>Room 12</b><i>${RUTA[1].caso}</i>${PROX}</span></button>` : `<button class="gr" id="nx">Clase ${i + 2}: ${CLASES(S.x, S)[i + 1].tit}</button>`}${LL.length > 1 ? '<button class="tx2" id="cz">Compartir lo que ya digo</button>' : ''}<button class="${u ? 'gr' : 'tx2'}" id="gu">Guardar mi avance</button><button class="tx" id="ho">Volver al menú</button></div>`);
  $('#nx') && ($('#nx').onclick = () => inicioClase(i + 1)); $('#cz') && ($('#cz').onclick = () => comparte(LL, i)); $('#gu').onclick = () => guardarHoja(); $('#ho').onclick = () => portada('ruta'); if (!CALMA) $$('.corcho figure').forEach((f, k) => f.animate([{ transform: 'translateY(-60px) rotate(9deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 120 * k, fill: 'backwards', easing: 'cubic-bezier(.2,1.3,.4,1)' }));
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

$('#sal').onclick = () => { calla(); ESC?.(); $$('.raro,.recuerdo').forEach(e => e.remove()); S.x ? portada('ruta') : (VIAJE++, inicio()); };
$('#sal').innerHTML = ic('x'); $('#mus').innerHTML = ic('mus'); botonMus($('#mus')); S = carga();
addEventListener('pointerdown', () => { ac(); Musica.empieza(); }, { once: true });
const leeEnlace = () => { const m = /^#avance-(.+)$/.exec(location.hash); if (!m) return false; const s = deCodigo(m[1]); history.replaceState(null, '', location.pathname + location.search); if (s) aplica(s); return !!s; };
if (!leeEnlace()) S.n && S.x ? portada() : (S = { ...VACIO }, inicio());
addEventListener('hashchange', leeEnlace);
if (/WhatsApp|Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent)) { const a = document.createElement('p'); a.className = 'aviso'; a.textContent = 'Para hablar con el micrófono, abre esta página en Chrome o Safari (menú ⋮ o compartir).'; a.onclick = () => a.remove(); document.body.append(a); }
if ('serviceWorker' in navigator && location.protocol === 'https:' && window.top === window) navigator.serviceWorker.register('sw.js').catch(() => { });
