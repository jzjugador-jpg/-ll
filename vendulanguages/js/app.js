/* ── PORTADA, REGISTRO Y RECORRIDO. Lo comparten los dos juegos: todo lo propio de cada uno está en CURSO y UNIDADES (js/historia.js) ── */
let VIAJE = 0;
const pantalla = (id, h) => { calla(); $$('.pant').forEach(e => e.remove()); const E = document.createElement('main'); E.className = 'pant ' + id; E.innerHTML = h; $('#app').append(E); $('#juego').hidden = id !== 'x'; return E; };
const LOGO = '<h1 class="logo"><span>Vendu</span>Languages</h1>', BMUS = '<button class="bmus" data-mus></button>';
const uniDe = c => UNIDADES.find(u => u.ids?.includes(c)) || UNIDADES[0], viste = u => { document.documentElement.dataset.u = u.pal; };
/* el registro ES el pedido: esta misma pantalla vuelve al final */
const pedidoHTML = sel => `<div class="pedido">${cuenta({ cl: 'gran', hora: `<span class="reloj">${CURSO.antes}</span>`, l: [`${CURSO.cuenta[3]} <q>${esc(S.n)}</q>`] })}<h2>${CURSO.pregunta}</h2><div class="ops3">${Object.entries(VAR).map(([k, v]) => `<button data-x="${k}" ${sel ? 'disabled' : ''}>${v.pide}</button>`).join('')}</div></div>`;
function inicio() {
  viste(UNIDADES[0]); pantalla('ini', `<div class="foto">${im(CURSO.poster)}${LOGO}</div><div class="hoja"><p class="lema">${CURSO.lema}</p><button class="gr" id="em">${_('Empezar')}</button><button class="tx" id="cod">${_('Ya tengo un código')}</button><button class="tx" id="oidi">${_('Otro idioma')}</button></div>`);
  $('#em').onclick = () => { ac(); Musica.pon('noche'); Musica.empieza(); fx('ding'); A.src = `${VOZDIR}${clave(CURSO.guia, CURSO.saludo)}.mp3`; A.volume = 0; A.play().then(() => { A.pause(); A.volume = 1; }).catch(() => { A.volume = 1; }); prologo(); }; $('#cod').onclick = () => codigo(inicio); $('#oidi').onclick = () => idiomas(IDC);
}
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
/* ── EL MENÚ: cuatro pestañas ── */
let TAB = 'ruta', UV = 0; const PEST = { ruta: ['Ruta', 'ruta'], caso: ['El caso', 'caso'], repaso: ['Repaso', 'cartas'], yo: ['Mi avance', 'yo'] };
const PROX = () => `<em class="prox">${_('Próximamente')}</em>`, hechas = c => S.h.includes(c), primera = c => uniDe(c).ids[0] === c, libre = c => PRUEBA || primera(c) || hechas(c - 1), cerrada = u => !!u.ids && u.ids.every(hechas);
const claseSig = () => CLASES(S.x, S).find(c => !hechas(c.id)), sigDe = u => CLASES(S.x, S).find(c => u.ids.includes(c.id) && !hechas(c.id));
const uniVista = () => UNIDADES.find(u => u.id === UV && u.ids) || uniDe(claseSig()?.id || NCL);
function portada(tab) {
  VIAJE++; delete $('#app').dataset.luz; $$('.golpe,.confeti').forEach(e => e.remove()); if (PEST[tab]) TAB = tab; const U = uniVista(); viste(U); Musica.pon(cerrada(U) ? 'dia' : U.amb || 'noche'); if (AC) Musica.empieza();
  $('#app').classList.remove('estudio'); window.PARTE = null; const E = pantalla('port t-' + TAB, `<header class="cab">${LOGO}<button class="bidi" id="bidi" aria-label="${_('Cambiar de idioma')}">${IDC.toUpperCase()}</button>${BMUS}</header><div class="cont">${VISTA[TAB](U)}</div><nav class="nav">${Object.entries(PEST).map(([k, [n, i]]) => `<button data-t="${k}" ${k === TAB ? 'aria-current="page"' : ''}>${ic(i)}<span>${_(n)}</span></button>`).join('')}</nav>`);
  $$('[data-mus]', E).forEach(b => { b.innerHTML = ic('mus'); botonMus(b); });
  $('#bidi').onclick = () => { fx('toque'); idiomas(IDC); };
  $('.nav', E).onclick = v => { const b = v.target.closest('[data-t]'); if (b && b.dataset.t !== TAB) { fx('carta'); portada(b.dataset.t); } }; ARMA[TAB]?.(E, U);
}
const mayu = t => t[0].toUpperCase() + t.slice(1), paisDe = c => (PAISES.find(p => p[0] === c) || ['', ''])[1];
const VISTA = {
  ruta(U) {
    const C = CLASES(S.x, S).filter(c => U.ids.includes(c.id)), sig = sigDe(U), n = C.filter(c => hechas(c.id)).length;
    return `<section class="uni"><div class="uimg">${im(U.img)}</div><div class="utx"><small>${_('Unidad {0}', U.id)}</small><h2>${U.n}</h2><p>${!sig ? U.cerrado : n ? esc(C.find(c => c.id === sig.id - 1)?.gancho || U.intro) : U.intro}</p><div class="pasos4" aria-label="${_('{0} de 4 clases hechas', n)}">${C.map(c => `<i class="${hechas(c.id) ? 'h' : ''}"></i>`).join('')}</div></div></section>
    ${sig ? `<button class="gr" id="ir">${S.k?.[0] === sig.id - 1 && S.k[1] ? _('Seguir donde iba: clase {0}', sig.id) : n ? _('Seguir: clase {0}', sig.id) : U.entrar}</button>` : `<button class="gr" id="fin2">${_('Ver el final otra vez')}</button>`}
    <div class="riel">${C.map(c => `<button class="tk ${hechas(c.id) ? 'h' : ''} ${sig?.id === c.id ? 'a' : ''}" data-c="${c.id}" ${libre(c.id) ? '' : 'disabled'}><small>No. ${c.id}</small><b>${c.tit}</b>${leeH(c.tit, 'i')}<span>${c.sub}</span><i class="npar">${_('{0} partes cortas', c.partes.length)}</i>${hechas(c.id) ? `<em>${ic('ok')}</em>` : libre(c.id) ? '' : ic('candado')}</button>`).join('')}</div>
    <div class="camino"><h2>${CURSO.camino}</h2>${UNIDADES.filter(u => u !== U).map(u => `<button class="parada ${u.ids ? 'lista' : ''}" data-u="${u.id}">${im(u.img)}<span><small>${_('Unidad {0}', u.id)}</small><b>${u.n}</b><i>${u.lugar}</i>${u.ids ? `<em class="prox si">${cerrada(u) ? _('Caso cerrado') : _('Lista para jugar')}</em>` : PROX()}</span></button>`).join('')}</div>`;
  },
  caso(U) {
    const n = Math.max(0, ...S.h.filter(c => U.ids.includes(c)).map(c => U.ids.indexOf(c) + 1)), p = CLASES(S.x, S).filter(c => U.ids.includes(c.id) && hechas(c.id)), sg = UNIDADES[UNIDADES.indexOf(U) + 1];
    return `<h2 class="th">${n === 4 ? _('Caso cerrado') : U.caso(S.x)}</h2>${tablero(U, n)}${p.length ? `<ol class="pistas">${p.map(c => `<li><b>${c.pista[0]}</b> ${esc(llena(c.pista[1]))}</li>`).join('')}</ol>` : `<p class="nota izq">${_('Todavía no hay pistas. Cada clase trae una.')}</p>`}
    <h2 class="th">${_('Las reglas de este sitio')}</h2><ol class="pistas reglas">${U.reglas.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ol>${sg ? parada(sg, _('Caso {0}', sg.id)) : ''}`;
  },
  repaso() {
    const ab = c => PRUEBA || hechas(c), NV = Object.keys(VOCAB).map(Number), W = NV.filter(ab).flatMap(c => VOCAB[c]), F = [...new Set(CLASES(S.x, S).filter(c => ab(c.id)).flatMap(c => c.figs))], T = Object.keys(FIG);
    return `<h2 class="th">${_('Tus palabras')} <i>${_('{0} de {1}', W.length, Object.values(VOCAB).flat().length)}</i></h2>${W.length ? `<div class="pals">${W.map(k => { const c = CARTA[k]; return `<button data-p="${k}" class="c-${c.c}">${c.img ? c.k === 'P' ? lug(c.img) : im(c.img) : ''}<b>${esc(c.t)}</b><span hidden>${esc(c.es)}</span></button>`; }).join('')}</div>` : `<p class="nota izq">${_('Aquí aparecen las palabras de cada clase que termines. Tócalas para oírlas y ver qué significan.')}</p>`}
    <h2 class="th">${_('Tus explicaciones')}</h2>${(X => X.length ? `<div class="ley">${X.map(x => `<button data-lx="${x.id}">${esc(x.t)}</button>`).join('')}</div>` : `<p class="nota izq">${_('Cada vez que una clase explica algo, se guarda aquí para volver a leerlo.')}</p>`)(CLASES(S.x, S).flatMap(c => explicadas(c.id)))}
    <h2 class="th">${_('Las cinco figuras')} <i>${_('{0} de {1}', F.length, 5)}</i></h2><p class="nota izq">${_('Los trucos con los que este sitio explica el inglés.')}</p><div class="figs">${T.map(k => F.includes(k) ? `<div><b>${FIG[k][0]}</b><p>${FIG[k][1]}</p><q>${FIG[k][2]}</q></div>` : `<div class="falta"><b>${FIG[k][0]}</b><p>${_('Todavía no te ha salido.')}</p></div>`).join('')}</div>
    <h2 class="th">${_('Practicar')}</h2><div class="prac"><button id="inter" ${ab(1) ? '' : 'disabled'}>${im('phone')}<b>${_('Interrupción')}</b><span>${ab(1) ? _('Alguien dice algo raro. Entiéndelo.') : _('Se abre al terminar la clase 1.')}</span></button><button id="nums" ${NCL > 4 && ab(5) ? '' : 'disabled'}>${im('key')}<b>${_('Las llaves')}</b>${NCL > 4 ? `<span>${ab(5) ? _('Oyes un número y das la llave.') : _('Se abre al terminar la clase 5.')}</span>` : PROX()}</button><button disabled>${im('tele')}<b>${_('Escuchar la tele')}</b>${PROX()}</button></div>`;
  },
  yo() {
    const W = Object.keys(VOCAB).map(Number).filter(hechas).flatMap(c => VOCAB[c]).length, nP = Object.keys(PELIS).length, nO = Object.keys(PERDIDOS).length;
    return `<section class="ficha-yo">${im('yo')}<div><small>${S.c ? _('De {0}', paisDe(S.c)) : `${CURSO.cuenta[1]} ${CURSO.mesa}`}</small><h2>${esc(S.n)}</h2><p>${_('{0} de {1} clases', S.h.length, NCL)} · ${S.d === 1 ? _('1 frase dicha') : _('{0} frases dichas', S.d)} · ${_('{0} palabras', W)}</p></div></section>
    <ul class="pue">${CLASES(S.x, S).map(c => `<li class="${hechas(c.id) ? '' : 'falta'}">${ic(hechas(c.id) ? 'ok' : 'candado')}${c.puede}</li>`).join('')}</ul>
    <section class="perd esce"><h2 class="th">${_('Escenas que provocaste')} <i>${_('{0} de {1}', S.p.length, nP)}</i></h2><div>${Object.keys(PELIS).map(k => `<button data-e="${k}" class="${S.p.includes(k) ? '' : 'falta'}" ${S.p.includes(k) ? '' : 'disabled'} aria-label="${S.p.includes(k) ? PELIS[k][0] : _('Todavía no la has provocado')}">${S.p.includes(k) ? im('c_' + archivoDe(k)) : ic('candado')}</button>`).join('')}</div><p class="nota izq">${S.p.length ? _('Toca una para volver a verla.') : _('Cada vez que una frase tuya se cumple, la escena se guarda aquí.')}</p></section>
    <section class="perd obj"><h2 class="th">${_('Objetos perdidos')} <i>${_('{0} de {1}', S.o.length, nO)}</i></h2><div>${Object.keys(PERDIDOS).map(k => `<button data-o="${k}" class="${S.o.includes(k) ? '' : 'falta'}" ${S.o.includes(k) ? '' : 'disabled'} aria-label="${S.o.includes(k) ? PERDIDOS[k][0] : _('Todavía no lo tienes')}">${im(k)}</button>`).join('')}</div><p class="nota izq" id="po">${S.o.length ? _('Toca uno para oírlo.') : _('Al terminar cada clase aparece uno. No se puede elegir.')}</p></section>
    <div class="llevar"><h2 class="th">${_('A tu ritmo')}</h2><button class="inte" id="aju" role="switch" aria-checked="${!AJ.auto}"><span>${_('La historia me espera')}<small>${_('Si lo apagas, corre sola como una película.')}</small></span><i></i></button><button class="inte" id="ajt" role="switch" aria-checked="${!!AJ.trad}"><span>${_('Ver la traducción')}<small>${_('Apágalo cuando quieras un reto mayor.')}</small></span><i></i></button></div>
    <div class="llevar"><h2 class="th">${_('No lo pierdas')}</h2><p class="nota izq">${GUARDA ? _('Tu avance está guardado en este dispositivo. Llévate una copia por si lo cambias.') : _('Este navegador no deja guardar. Llévate tu código.')}</p><button class="gr" id="gu">${_('Guardar mi avance')}</button><button class="tx2" id="cd">${_('Usar un código')}</button></div>
    <footer><button class="tx" id="pr">${PRUEBA ? _('Modo prueba activado') : _('Modo prueba: abrir todo')}</button><p>${_('Las voces están generadas por ordenador. La música se inventa sola mientras juegas.')}</p></footer>`;
  }
};
const parada = (u, sup) => `<button class="parada sola" ${u.ids ? `data-ir="${u.id}"` : 'disabled'}>${im(u.img)}<span><small>${sup}</small><b>${u.n}</b><i>${u.gancho}</i>${u.ids ? `<em class="prox si">${_('Lista para jugar')}</em>` : PROX()}</span></button>`;
const irUnidad = id => { UV = +id; fx('puerta'); portada('ruta'); $('.cont').scrollTop = 0; };
document.addEventListener('click', v => { const b = v.target.closest?.('[data-ir]'); if (b) irUnidad(b.dataset.ir); });
const ARMA = {
  ruta(E, U) {
    const sig = sigDe(U); $('.riel', E).onclick = v => { const b = v.target.closest('[data-c]'); if (b) inicioClase(b.dataset.c - 1); }; $('#ir') && ($('#ir').onclick = () => inicioClase(sig.id - 1)); $('#fin2') && ($('#fin2').onclick = () => inicioClase(U.ids.at(-1) - 1));
    $('.camino', E).onclick = v => { const b = v.target.closest('[data-u]'); if (!b) return; const u = UNIDADES.find(x => x.id === +b.dataset.u); if (u.ids) return irUnidad(u.id); fx('toque'); hojaModal(`<div class="hu">${im(u.img)}</div><small class="sm">${_('Unidad {0}', u.id)} · ${u.lugar}</small><h2>${u.n}</h2><p><b>${u.gancho}</b></p><p class="nota">${_('Aprenderás: {0}.', u.d[0].toLowerCase() + u.d.slice(1))}</p><ol class="hc">${u.clases.map((c, i) => `<li><span>No. ${i + 1}</span><b>${esc(c)}</b>${ic('candado')}</li>`).join('')}</ol>${PROX()}`); };
  },
  repaso(E) {
    const P = $('.pals', E); if (P) P.onclick = v => { const b = v.target.closest('[data-p]'); if (!b) return; const s = $('span', b); s.hidden = !s.hidden; b.classList.toggle('v', !s.hidden); if (!s.hidden) habla('yo', CARTA[b.dataset.p].t); };
    $('.ley', E) && ($('.ley', E).onclick = v => { const b = v.target.closest('[data-lx]'); if (b) verExpl(CLASES(S.x, S)[b.dataset.lx.split('.')[0] - 1].pasos.find(p => p.id === b.dataset.lx)); });
    $('#inter').onclick = async () => { const id = ++VIAJE; await JUEGO.random({ de: +azar(Object.keys(RAROS).filter(c => PRUEBA || hechas(+c))) }); if (id === VIAJE) portada('repaso'); };
    $('#nums').onclick = async () => { const id = ++VIAJE, c = CLASES(S.x, S)[4], p = c.pasos.find(p => p.k === 'llaves'); $$('.pant').forEach(e => e.remove()); viste(uniDe(5)); abreJuego(); reparto(p.q); await JUEGO.llaves(p); if (id === VIAJE) portada('repaso'); };
  },
  yo(E) { $('.esce > div', E).onclick = v => { const b = v.target.closest('[data-e]'); if (!b) return; const n = archivoDe(b.dataset.e); hojaModal(`<h2>${PELIS[b.dataset.e][0]}</h2><video class="car" src="img/c_${n}.mp4" poster="${src('c_' + n)}" autoplay muted playsinline loop></video>`); PELIS[b.dataset.e][1].forEach(([t, s]) => setTimeout(() => fx(s), t * 1000)); }; $('.obj > div', E).onclick = v => { const b = v.target.closest('[data-o]'); if (b) { const [t, e] = PERDIDOS[b.dataset.o]; $('#po').textContent = `${t} ${e}`; habla(b.dataset.o, t); } }; $('#aju').onclick = () => { fx('toque'); ajusta('auto', AJ.auto ? 0 : 1); $('#aju').setAttribute('aria-checked', !AJ.auto); }; $('#ajt').onclick = () => { fx('toque'); ajusta('trad', AJ.trad ? 0 : 1); $('#ajt').setAttribute('aria-checked', !!AJ.trad); }; $('#gu').onclick = () => guardarHoja(); $('#cd').onclick = () => codigo(portada); $('#pr').onclick = () => { PRUEBA = !PRUEBA; portada(PRUEBA ? 'ruta' : 'yo'); }; }
};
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
  const C = CLASES(S.x, S), c = C[i], U = uniDe(i + 1), u = U.ids.at(-1) === i + 1, k = U.ids.indexOf(i + 1) + 1, sg = UNIDADES[UNIDADES.indexOf(U) + 1], id = VIAJE, LL = montaje(); if (u && U.secreto) { await vinetas(U.secreto); if (id !== VIAJE) return; } if (u) UV = sg?.ids ? sg.id : U.id;
  pantalla('res', `<div class="ftab">${tablero(U, k)}</div><div class="hoja"><p class="sm">${_('Pista {0}', k)} · ${c.pista[0]}</p><h2>${u ? esc(llena(U.final)) : esc(c.gancho)}</h2>${u ? `<p class="lema">${U.finalTx}</p><ul class="pue">${C.filter(x => U.ids.includes(x.id)).map(x => `<li>${ic('ok')}${x.puede}</li>`).join('')}</ul>` : `<p class="lema">${esc(c.pista[1])}</p><p class="pue1">${ic('ok')}${c.puede}.</p>`}<p class="nota">${min(ms)} · ${n === 1 ? _('1 frase dicha') : _('{0} frases dichas', n)}${TOMAS ? ` · ${TOMAS === 1 ? _('1 toma falsa') : _('{0} tomas falsas', TOMAS)}` : ''}</p>${u ? (sg ? parada(sg, _('Unidad {0}', sg.id)) : '') : `<button class="gr" id="nx">${_('Clase {0}', i + 2)}: ${C[i + 1].tit}</button>`}${LL.length > 1 ? `<button class="tx2" id="cz">${_('Compartir lo que ya digo')}</button>` : ''}<button class="${u ? 'gr' : 'tx2'}" id="gu">${_('Guardar mi avance')}</button><button class="tx" id="ho">${_('Volver al menú')}</button></div>`);
  $('#nx') && ($('#nx').onclick = () => inicioClase(i + 1)); $('#cz') && ($('#cz').onclick = () => comparte(LL, i)); $('#gu').onclick = () => guardarHoja(); $('#ho').onclick = () => portada('ruta'); if (!CALMA) $$('.corcho figure').forEach((f, k) => f.animate([{ transform: 'translateY(-60px) rotate(9deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, delay: 120 * k, fill: 'backwards', easing: 'cubic-bezier(.2,1.3,.4,1)' }));
}
/* ── llevarse el avance sin servidor ── */
const ENLACE = /^https?:$/.test(location.protocol) && !/claude|anthropic/.test(location.hostname + (location.ancestorOrigins?.[0] || '')) && window.top === window;
function hojaModal(h) { const D = document.createElement('dialog'); D.innerHTML = h + `<button class="tx" data-z>${_('Cerrar')}</button>`; document.body.append(D); D.showModal(); D.onclose = () => D.remove(); $('[data-z]', D).onclick = () => D.close(); return D; }
function guardarHoja() {
  const c = aCodigo(S), u = ENLACE ? location.origin + location.pathname + '?c=' + IDC + '#avance-' + c : c, m = ENLACE ? _('Mi avance en VenduLanguages: {0}', u) : _('Mi código de VenduLanguages: {0}', c);
  const D = hojaModal(`<h2>${_('Guarda tu avance')}</h2><p>${GUARDA ? _('Ya está guardado en este dispositivo. Pero si borras los datos o cambias de teléfono, se pierde.') : _('Este navegador no deja guardar aquí, así que llévate el código.')} ${ENLACE ? _('Envíate este enlace y podrás seguir donde estabas.') : _('Envíate este código y podrás seguir donde estabas.')}</p><textarea readonly rows="3" aria-label="${_('Tu código')}">${u}</textarea><a class="gr" target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent(m)}">${_('Enviármelo por WhatsApp')}</a><button class="tx2" id="cp">${_('Copiar')}</button><p class="nota">${_('Lleva dentro tu nombre, tu país y las clases hechas. Nada más.')}</p>`);
  $('#cp', D).onclick = async () => { const t = $('textarea', D); try { await navigator.clipboard.writeText(u); } catch { t.select(); document.execCommand?.('copy'); } $('#cp', D).textContent = _('Copiado'); };
}
function codigo(vuelta) { const D = hojaModal(`<h2>${_('Pega tu código o tu enlace')}</h2><textarea rows="4" id="tc" aria-label="${_('Tu código')}"></textarea><p class="oido no" aria-live="polite"></p><button class="gr" id="us">${_('Recuperar mi avance')}</button>`); $('#us', D).onclick = () => { const s = deCodigo($('#tc', D).value); if (!s) { $('.oido', D).textContent = _('Ese código no está completo. Cópialo entero.'); return; } D.close(); aplica(s); }; }
function aplica(s) { if (S.n && S.h.length > s.h.length) { const D = hojaModal(`<h2>${_('Aquí tienes más avance')}</h2><p>${_('En este dispositivo hay {0} clases hechas y el código trae {1}.', S.h.length, s.h.length)}</p><button class="gr" id="m">${_('Quedarme con el de aquí')}</button><button class="tx2" id="o">${_('Usar el del código')}</button>`); $('#m', D).onclick = () => { D.close(); portada(); }; $('#o', D).onclick = () => { S = s; guarda(); D.close(); portada(); }; } else { S = s; guarda(); portada(); } }

$('#sal').onclick = () => { calla(); ESC?.(); $$('.raro,.recuerdo').forEach(e => e.remove()); S.x ? portada('ruta') : (VIAJE++, inicio()); };
$('#cua').onclick = () => { fx('toque'); calla(); cuaderno(); }; $('#cua').setAttribute('aria-label', _('Tu cuaderno')); $('#sal').innerHTML = ic('x'); $('#mus').innerHTML = ic('mus'); botonMus($('#mus')); S = carga();
addEventListener('pointerdown', () => { ac(); Musica.empieza(); }, { once: true });
const leeEnlace = () => { const m = /^#avance-(.+)$/.exec(location.hash); if (!m) return false; const s = deCodigo(m[1]); history.replaceState(null, '', location.pathname + location.search); if (s) aplica(s); return !!s; };
if (!leeEnlace()) S.n && S.x ? portada() : (S = { ...VACIO }, inicio());
addEventListener('hashchange', leeEnlace);
if (/WhatsApp|Instagram|FBAN|FBAV|; wv\)/.test(navigator.userAgent)) { const a = document.createElement('p'); a.className = 'aviso'; a.textContent = _('Para hablar con el micrófono, abre esta página en Chrome o Safari (menú ⋮ o compartir).'); a.onclick = () => a.remove(); document.body.append(a); }
