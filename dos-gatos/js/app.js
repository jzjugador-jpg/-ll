/* APP: inicio, camino, clase, avance y archivo */
let vista = 'inicio', signif = false, ingles = false, editaGatos = false, claveA = '';
const $ = q => document.querySelector(q);
let tAviso; function aviso(par, malo) { const a = $('#aviso'); a.replaceChildren(tx(par, 'span')); a.className = 'ver' + (malo ? ' malo' : ''); clearTimeout(tAviso); tAviso = setTimeout(() => a.className = '', malo ? 7000 : 3600); }
function pregunta(par, si, fn, no = ['Cancelar', 'Cancel']) { const d = h('dialog', {}, tx(par, 'p'), h('div', { class: 'acc' }, B(no, () => d.close()), B(si, () => { d.close(); fn(); }, 'pri'))); d.addEventListener('close', () => d.remove()); document.body.append(d); d.showModal(); }
const toca = () => { sinGuardar = true; if (E.cur || E.hechas.length) copiaGuarda(); };
function ve(v) { vista = v; signif = false; pinta(); scrollTo(0, 0); }

/* ---------- la clase ---------- */
/* las palabras que peor lleva de las clases indicadas; a igual nivel, las que menos ha visto */
/* dos dibujos que se confunden no salen nunca en el mismo tablero */
const PARECEN = [['perezoso', 'sueno']], chocan = l => PARECEN.find(p => p.every(w => l.includes(w)));
function flojas(cuantas, de) { const P = de.flatMap(n => CLASES[n].pal.flat()).map((id, i) => { const l = pruebasP(id), u = l.slice(-4); return { id, i, v: u.length ? u.reduce((a, b) => a + b, 0) / u.length : 2, n: l.length }; }); return P.sort((a, b) => a.v - b.v || a.n - b.n || a.i - b.i).slice(0, cuantas).map(x => x.id); }
function repaso(de) { const l = flojas(99, de), r = []; l.forEach(w => { if (r.length < 4 && !chocan([...r, w])) r.push(w); }); return r; }
const antesDe = n => Object.keys(CLASES).map(Number).filter(m => m < n && CLASES[m].pal);
function monta(n) { if (CLASES[n].partes) return montaPrueba(n); const c = CLASES[n], v = antesDe(n), l = [{ k: 'lio' }, ...(v.length ? [{ k: 'pares', g: 'r', ids: repaso(v) }] : []), ...c.pal.map((_, g) => ({ k: 'pares', g })), ...c.mira.map((_, x) => ({ k: 'mira', x })), ...c.orden.map(id => ({ k: 'prac', id })), ...c.dice.map(id => ({ k: 'habla', id })), ...c.cuenta.map((_, x) => ({ k: 'cuenta', x })), { k: 'cuenta', x: 'todo' }, { k: 'cierre' }]; l.forEach(p => { p.s = {}; }); return { n, l, i: 0, ev: {}, seg: 0 }; }
function aparta() { if (E.cur) { (E.medias = E.medias || {})[E.cur.n] = E.cur; if (esEx(E.cur.n)) E.cur.pausa = 1; E.cur = null; } }
function empieza(n) { aparta(); if (E.medias) delete E.medias[n]; E.cur = monta(n); toca(); ve('clase'); }
function sigue() {
  const c = E.cur, p = pant();
  /* lo que se escapó vuelve una vez, al final de la práctica */
  if (p.k === 'prac' && !p.rep && c.l[c.i + 1].k !== 'prac') { const f = c.l.filter(q => q.k === 'prac' && !q.rep && q.s.n && !c.l.some(r => r.rep && r.id === q.id)); c.l.splice(c.i + 1, 0, ...f.map(q => ({ k: 'prac', id: q.id, rep: 1, s: {} }))); }
  c.i++; signif = false; toca(); pinta(); scrollTo(0, 0); entra();
}
function atras() { if (!E.cur.i) return ve('inicio'); E.cur.i--; signif = false; toca(); pinta(); scrollTo(0, 0); }
function entra() { const p = pant(), P = PANT[p.k]; if (P.entra) P.entra(p); }
async function guarda(luego) {
  try { await guardaComo(nombreArchivo(), aTexto(E)); sinGuardar = false; aviso(['Avance guardado. Cuando vuelvas, súbelo desde el inicio.', 'Progress saved. Upload it from the home page next time.']); if (luego) luego(); pinta(); }
  catch (e) { if (e && (e.name === 'AbortError' || /cancel|declin|denied/i.test(e.code + ' ' + e.message))) aviso(['No se guardó: cancelaste la descarga.', 'Not saved: you cancelled the download.']); else aviso(['No se pudo descargar. Prueba otra vez.', 'The download failed. Try again.'], true); }
}
function termina() { const c = E.cur, r = esEx(c.n) ? corrige(c) : null; E.hechas.push({ n: c.n, ev: r ? r.ev : c.ev, seg: c.seg, f: new Date().toISOString().slice(0, 10), ...(r ? { nota: { total: r.total, pts: r.pts } } : {}) }); E.cur = null; toca(); ve('avance'); guarda(); }
function carga(est) { E = est; if (E.cur && esEx(E.cur.n) && !PANT[pant().k].libre) E.cur.pausa = 1; sinGuardar = false; editaGatos = !hayGatos(); copiaGuarda(); ve(E.cur ? 'clase' : 'inicio'); aviso(E.cur ? ['Seguimos justo donde lo dejaste.', 'Right where you left off.'] : ['Avance cargado.', 'Progress loaded.']); }
$('#archivo').addEventListener('change', async e => {
  const f = e.target.files[0]; e.target.value = ''; if (!f) return; let t = ''; try { t = await f.text(); } catch { }
  const r = leeArchivo(t); if (!r.ok) return aviso(r.por, true);
  if (r.gatos) { E.gatos = r.gatos; editaGatos = !hayGatos(); toca(); ve('inicio'); return aviso(['Gatos traídos: {A} y {B}.', 'Cats imported: {A} and {B}.']); }
  if (sinGuardar && (E.cur || E.hechas.length)) pregunta(['Lo de esta pantalla no está guardado. ¿Cambiarlo por el archivo?', 'This screen has unsaved progress. Replace it with the file?'], ['Usar el archivo', 'Use the file'], () => carga(r.est)); else carga(r.est);
});
const sube = () => $('#archivo').click();

/* ---------- inicio ---------- */
function barraCopia() { const c = !E.cur && !E.hechas.length && copiaLee(); return c ? h('div', { class: 'copia' }, h('span', {}, `En este navegador quedó una clase sin guardar (${new Date(c.f).toLocaleString('es', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}).`), B(['Recuperarla', 'Recover it'], () => { carga(c.est); sinGuardar = true; })) : null; }
function verGatos() {
  const listo = () => { E.gatos.forEach(g => { g.nombre = g.nombre.trim(); }); if (!hayGatos()) return aviso(['Falta el nombre de un gato.', 'One cat has no name yet.']); editaGatos = false; toca(); ve('inicio'); };
  return h('div', { class: 'ancho gatos' }, h('div', {}, tx(['¿Quiénes son los gatos?', 'Who are the cats?'], 'h1'), tx(['Se pone una vez. Salen en todas las clases.', 'You set this once. They are in every class.'], 'p', 'nota')),
    h('div', { class: 'g2' }, E.gatos.map((g, i) => h('div', { class: 'gato1' }, h('div', { class: 'retrato', style: `background-image:url(${urlGato(i)})` }), h('div', { class: 'cam' }, h('label', { for: 'g' + i }, i ? 'El gordo se llama' : 'El delgado se llama'), h('input', { id: 'g' + i, value: g.nombre, maxlength: 16, autocomplete: 'off', oninput: e => { g.nombre = e.target.value.replace(/[{}]/g, ''); } }), h('div', { class: 'acc' }, [['o', 'Gato'], ['a', 'Gata']].map(([k, t]) => h('button', { type: 'button', class: 'b', 'aria-pressed': String(g.g === k), onclick: () => { g.g = k; pinta(); } }, t)))),
      h('div', { class: 'pelos' }, Object.keys(PELOS).map(k => h('button', { type: 'button', class: 'pelo', 'aria-label': PELOS[k][0], title: PELOS[k][0], 'aria-pressed': String(g.pelo === k), onclick: () => { g.pelo = k; pinta(); } }, h('i', { style: `background-image:url(img/g/${i ? 'b' : 'a'}_${k}.webp)` }))))))),
    h('div', { class: 'acc' }, B(['Listo', 'Done'], listo, 'pri gr'), B(['Traerlos de mi archivo de avance', 'Bring them from my progress file'], sube)));
}
function verInicio() {
  const nums = Object.keys(CLASES).map(Number).filter(Boolean), sigui = nums.find(m => !E.hechas.some(x => x.n === m)), n = E.cur ? E.cur.n : sigui || nums[nums.length - 1], c = CLASES[n], hecha = !E.cur && !sigui, media = m => !!(E.medias && E.medias[m]);
  const camino = h('section', { class: 'ancho camino' }, tx(['El camino', 'The path'], 'h2'), tx(['Cada semana, tres días traen algo nuevo y el cuarto es una prueba. El último día hay examen: con reloj y un solo intento.', 'Each week, three days bring something new and the fourth is a test. On the last day there is an exam: timed, with one try only.'], 'p', 'nota'), h('div', { style: 'height:14px' }), CAMINO.map((s, i) => h('div', { class: 'sem' }, h('h3', {}, h('small', {}, 'Semana ' + (i + 1)), tx(s.t, 'span')), h('div', { class: 'dias' }, s.d.map((d, k) => { const m = i * 4 + k + 1, hay = CLASES[m], he = E.hechas.some(x => x.n === m); const ex = m === 16; return h(hay || ex ? 'button' : 'div', { type: hay || ex ? 'button' : null, class: 'dia ' + (hay && m === n && !hecha ? 'ahora' : he ? 'hecha' : hay ? 'lista' : ex ? 'muestra' : 'falta'), onclick: hay ? () => abre(m) : ex ? abreExamen : null }, h('small', {}, media(m) || (E.cur && E.cur.n === m) ? `Día ${k + 1} · a medias` : he ? `Día ${k + 1} · hecha` : hay ? `Día ${k + 1}` : ex ? `Día ${k + 1} · ver muestra` : `Día ${k + 1} · en camino`), tx(d, 'span')); })))));
  function abre(m) {
    if (E.cur && E.cur.n === m) return ve('clase');
    if (media(m)) { const c = E.medias[m]; delete E.medias[m]; aparta(); E.cur = c; toca(); return ve('clase'); }
    if (E.hechas.some(x => x.n === m)) return pregunta(['Esta ya está hecha. ¿Repetirla? Lo de antes no se borra.', 'This one is done. Do it again? Nothing gets deleted.'], ['Repetirla', 'Do it again'], () => empieza(m));
    if (m !== n) return pregunta([`Antes va el día ${(n - 1) % 4 + 1}. ¿Abrir el día ${(m - 1) % 4 + 1} igualmente? No se pierde nada.`, `Day ${(n - 1) % 4 + 1} comes first. Open day ${(m - 1) % 4 + 1} anyway? Nothing gets lost.`], ['Abrirlo', 'Open it'], () => empieza(m));
    empieza(m);
  }
  return h('div', {}, barraCopia(),
    h('section', { class: 'hoy' }, escena(...c.port), h('div', { class: 'que' }, tx(c.t, 'h1'), tx(c.obj, 'p'), h('div', { class: 'acc' }, B(E.cur || media(n) ? (c.partes ? ['Continuar la prueba', 'Continue the test'] : ['Continuar la clase', 'Continue']) : hecha ? ['Repetirla', 'Do it again'] : c.partes ? ['Empezar la prueba', 'Start the test'] : ['Empezar la clase', 'Start the class'], () => abre(n), 'pri gr'), B(['Subir mi avance', 'Upload my progress'], sube, 'lig')))),
    camino, h('section', { class: 'ancho bloque' }, h('details', {}, h('summary', {}, 'Para el profe'), h('div', { class: 'guia' },
      h('p', {}, 'La web corrige todo menos lo que dice en voz alta. Eso lo marcas tú con un toque.'),
      h('table', {}, h('tbody', {}, [['Repaso · 2 a 4 min', 'Ocho palabras con su foto. Desde el día 2, antes salen cuatro que ya vio: la web elige las que peor lleva.'], ['Mira · 3 min', 'Tres escenas que enseñan lo nuevo del día. Pregúntale qué ve antes de tocar «¿Y después?».'], ['Practica · 7 min', 'Quince ejercicios. Desde el día 2, tres son de días anteriores. Déjalo solo. Si falla, la web pregunta «¿Estás seguro?» y puede cambiarla. Lo que falle vuelve al final.'], ['Habla · 7 min', 'Arma la frase, se tapa y la dice. Toca «La dijo» si salió entera aunque suene regular. Si se atasca, «Todavía no»: la ve otra vez y cuenta con ayuda.'], ['Cuéntalo · 4 min', 'Tres fotos y solo un dibujo. Día 1: piedra (es), nube (está), mochila (tiene). Día 2: imán (quiere), llave (puede), flecha (va a). Día 3: máscara (quién), linterna (dónde), bumerán (por qué). Vale cualquier frase entera suya que use esa palabra. Espera ocho segundos antes de «Darle una ayuda». Luego, las tres seguidas.'], ['Cierre · 2 min', 'Qué salió hoy y el archivo.']].map(r => h('tr', {}, h('td', {}, r[0]), h('td', {}, r[1]))))),
      h('p', {}, 'El día 4 es una prueba de unos 20 minutos: ocho palabras, seis frases, un texto, una historia de seis fotos y tres preguntas suyas. Con reloj, un solo intento y sin ayudas. La nota cuenta en «Cómo va».'), h('p', {}, 'El examen del último día dura unos 25 minutos: ocho frases largas, un texto entero, una historia de ocho fotos y tres preguntas. Todo con reloj, un solo intento y sin pistas. Puedes abrir la muestra desde el camino. Si falla Zoom, usa «Pausa».'), h('p', {}, 'Para mirar una clase antes, ábrela y luego recarga la página sin guardar: su archivo no cambia.'), h('p', {}, 'Si se te va el dedo, usa «Corregir la marca». «Atrás» vuelve a cualquier pantalla sin perder nada.')))),
    h('section', { class: 'ancho', style: 'padding-bottom:40px' }, B(['Cambiar los gatos', 'Change the cats'], () => { editaGatos = true; ve('inicio'); })));
}

/* ---------- avance ---------- */
function verAvance() {
  const cs = clases(), L = (es, en) => ingles ? en : es, seg = cs.reduce((a, c) => a + c.seg, 0), hay = cs.some(c => Object.keys(c.ev).length), P = Object.keys(PAL).filter(id => pruebasP(id).length);
  return h('div', { class: 'ancho avance' }, h('div', { class: 'acc' }, h('h1', { style: 'margin-right:auto' }, L('Cómo va', 'How it’s going')), h('button', { type: 'button', class: 'b', onclick: () => { ingles = !ingles; pinta(); } }, L('In English, for the family', 'En español'))),
    !hay ? h('p', { class: 'nota' }, L('Todavía no hay nada que enseñar. Al terminar la primera clase, aquí se ve qué estructuras usa.', 'Nothing to show yet. After the first class, this page shows which structures he can use.')) : [
      h('p', { class: 'nota' }, L(`${cs.length} ${cs.length === 1 ? 'clase' : 'clases'}, ${Math.max(1, Math.round(seg / 60))} min. El nivel sale de las cuatro últimas veces: sube si acierta y baja si se le olvida.`, `${cs.length} ${cs.length === 1 ? 'class' : 'classes'}, ${Math.max(1, Math.round(seg / 60))} min. Each level comes from the last four tries, so it can go up and also down.`)),
      tablaE(Object.keys(ESTR).filter(id => cs.some(c => Object.values(c.ev).some(x => x.e && x.e[id] != null))), cs, ingles), leyenda(ingles), E.hechas.some(c => c.nota) ? [h('h2', {}, L('Pruebas', 'Tests')), h('div', { class: 'notas' }, E.hechas.filter(c => c.nota).map(c => h('div', { class: 'nota1' }, L(`Semana ${CLASES[c.n].sem}`, `Week ${CLASES[c.n].sem}`), h('b', {}, `${c.nota.total} ${L('de', 'of')} 100`), h('small', {}, CLASES[c.n].partes.map(k => `${XPARTES[k][ingles ? 1 : 0]} ${c.nota.pts[k]}/${tope(CLASES[c.n], k)}`).join(' · ')))))] : null, dichas(cs, ingles) ? [h('h2', {}, L('Lo que dijo en voz alta', 'What he said out loud')), dichas(cs, ingles)] : null,
      P.length ? [h('h2', {}, L('Palabras', 'Words')), h('div', { class: 'pals' }, P.map(id => { const v = nivel(pruebasP(id)); return h('div', { class: 'palc' }, dib(PAL[id].d), nom(PAL[id].es), h('small', {}, ingles ? PAL[id].en : null, ingles ? h('br') : null, [L('se le escapó', 'missed it'), L('a la segunda', 'second try'), L('la reconoce', 'recognizes it')][v])); }))] : null,
      cs.length < 3 ? h('p', { class: 'nota' }, L('Con tan pocas clases esto es una foto, no una tendencia.', 'With so few classes, this is a snapshot, not a trend.')) : null],
    h('div', { class: 'acc' }, h('button', { type: 'button', class: 'b pri', onclick: () => ve('inicio') }, L('Volver al camino', 'Back to the path')), hay ? h('button', { type: 'button', class: 'b', onclick: () => guarda() }, L('Guardar avance', 'Save progress')) : null));
}

/* ---------- el segundo clic ----------
   Con Zoom un clic llega tarde y se repite. Cuando cambian los botones de abajo, no aceptan nada durante un momento:
   así ningún clic repetido se salta una pantalla. Si sigue pulsando, la espera se alarga. */
let ESPERA = 1200, fresco = 0, claveB = '', tFresco;
function reposa(ms) { fresco = Math.max(fresco, Date.now() + ms); $('#pie').classList.add('fresco'); clearTimeout(tFresco); tFresco = setTimeout(() => $('#pie').classList.remove('fresco'), Math.max(0, fresco - Date.now())); }
$('#pie').addEventListener('click', e => { if (Date.now() < fresco) { e.stopPropagation(); e.preventDefault(); reposa(Math.min(ESPERA, 700)); } }, true);
/* ---------- pintar ---------- */
function cabecera() {
  const sig = h('button', { type: 'button', class: 'b', 'aria-pressed': String(signif), onclick: () => { signif = !signif; pinta(); } }, '¿Qué significa?');
  if (vista !== 'clase') return [h('span', { class: 'logo' }, 'Dos gatos'), editaGatos ? null : [h('button', { type: 'button', class: 'b lig', onclick: () => ve(vista === 'avance' ? 'inicio' : 'avance') }, vista === 'avance' ? 'El camino' : 'Cómo va'), E.cur || E.hechas.length ? h('button', { type: 'button', class: 'b', onclick: () => guarda() }, 'Guardar') : null], vista === 'avance' ? null : sig].flat();
  const c = E.cur, pa = PANT[pant().k].pa;
  if (esEx(c.n)) { const P = PANT[pant().k], a = P.pa(pant()), XP = [...cl().partes, 'nota'].map(k => XPARTES[k]); return [h('button', { type: 'button', class: 'b lig hu', onclick: () => c.muestra ? pregunta(['¿Salir del examen? Se pierde lo que lleva.', 'Leave the exam? What he has done so far is lost.'], ['Salir', 'Leave'], saleExamen) : pregunta(['¿Salir de la prueba? Se queda en pausa donde está.', 'Leave the test? It stays paused where it is.'], ['Salir', 'Leave'], () => { if (!P.libre) c.pausa = 1; toca(); ve('inicio'); }) }, 'Salir'), h('div', { class: 'partes', role: 'img', 'aria-label': `Parte ${a + 1} de ${XP.length}: ${XP[a][0]}` }, XP.map((x, k) => { const l = c.l.map((q, i) => [q, i]).filter(([q]) => PANT[q.k].pa(q) === k); return h('div', { class: 'parte' + (k <= a ? ' ya' : '') }, h('i', { style: `--p:${k < a ? 100 : k > a ? 0 : Math.round((l.findIndex(([, i]) => i === c.i) + 1) / l.length * 100)}%` }), x[0]); })), P.libre ? sig : h('button', { type: 'button', class: 'b', onclick: () => { c.pausa = c.pausa ? 0 : 1; toca(); pinta(); } }, c.pausa ? 'Seguir' : 'Pausa'), h('button', { type: 'button', class: 'b', onclick: () => guarda() }, 'Guardar')]; }
  return [h('button', { type: 'button', class: 'b lig hu', onclick: atras }, '← Atrás'), h('div', { class: 'partes', role: 'img', 'aria-label': `Parte ${pa + 1} de 5: ${PARTES[pa][0]}` }, PARTES.map((p, k) => { const l = c.l.map((q, i) => [q, i]).filter(([q]) => PANT[q.k].pa === k), v = k < pa ? 100 : k > pa ? 0 : Math.round((l.findIndex(([, i]) => i === c.i) + 1) / l.length * 100); return h('div', { class: 'parte' + (k <= pa ? ' ya' : '') }, h('i', { style: `--p:${v}%` }), p[0]); })), sig, h('button', { type: 'button', class: 'b', onclick: () => guarda() }, 'Guardar')];
}
function pinta() {
  document.body.className = 'v-' + vista + (vista === 'clase' ? ' con-partes' : '') + (signif && vista !== 'avance' ? ' con-en' : '');
  const m = $('#vista'), pie = $('#pie'), foco = document.activeElement && document.activeElement.id; $('#cab').replaceChildren(...cabecera().filter(Boolean));
  if (enExamen() && E.cur.pausa) { claveA = claveB = ''; pie.hidden = true; copiaGuarda(); return m.replaceChildren(h('div', { class: 'idea' }, dib('⏱️,50,8,80'), h('div', {}, h('h2', {}, E.cur.muestra ? 'Examen en pausa' : 'Prueba en pausa'), h('p', { class: 'x' }, 'El reloj está parado. La pregunta se tapa hasta seguir.'), h('div', { style: 'height:22px' }), B(['Seguir', 'Resume'], () => { E.cur.pausa = 0; toca(); pinta(); }, 'pri gr')))); }
  if (vista === 'clase') {
    const p = pant(), P = PANT[p.k], s = p.s, k = [E.cur.i, s.f, s.b, s.c && !s.fin ? s.o : '', !!s.fin].join('|'); m.replaceChildren(P.ver(p)); m.classList.toggle('nuevo', k !== claveA); claveA = k;
    const f = P.pie(p); pie.className = f.cl || ''; pie.replaceChildren(h('div', { class: 'dice', role: f.reloj ? null : 'status' }, (f.dice || []).filter(Boolean)), h('div', { class: 'bot' }, f.bot.filter(Boolean))); pie.hidden = false; copiaGuarda();
    const kb = [E.cur.i, s.f, s.b, s.ay, f.cl, f.bot.filter(Boolean).map(x => x.textContent)].join('|'); if (kb !== claveB) { claveB = kb; if (ESPERA) reposa(f.cl === 'profe' ? 300 : ESPERA); } else if (Date.now() < fresco) pie.classList.add('fresco');
  } else { claveA = claveB = ''; m.classList.remove('nuevo'); pie.hidden = true; m.replaceChildren(...(vista === 'avance' ? [verAvance()] : editaGatos ? [barraCopia(), verGatos()] : [verInicio()]).filter(Boolean)); if (foco && $('#' + foco)) $('#' + foco).focus(); }
}
let ultimo = Date.now(); ['pointerdown', 'keydown'].forEach(t => addEventListener(t, () => { ultimo = Date.now(); }, true));
setInterval(() => { if (vista === 'clase' && E.cur && !document.hidden && Date.now() - ultimo < 120000) E.cur.seg++; }, 1000);
addEventListener('beforeunload', e => { if (sinGuardar && (E.cur || E.hechas.length)) { e.preventDefault(); e.returnValue = ''; } });
const caliente = window.claude && window.claude.hot;
if (caliente && caliente.snapshot) caliente.snapshot(() => ({ t: aTexto(E), vista, sin: sinGuardar, ed: editaGatos }));
function inicia(d) { try { const r = d && d.t && leeArchivo(d.t); if (r && r.est) { E = r.est; vista = d.vista === 'clase' && !E.cur ? 'inicio' : d.vista || 'inicio'; sinGuardar = !!d.sin; editaGatos = !!d.ed; } } catch { } if (!hayGatos()) editaGatos = true; pinta(); }
if (caliente && caliente.ready) caliente.ready(inicia); else inicia(caliente && caliente.data);
