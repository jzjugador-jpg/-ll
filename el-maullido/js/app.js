/* LA APP: vistas, barra del profe, mando a distancia y archivo. */
let vista = 'inicio', pila = [], signif = false, rol = 'pantalla', guionAbierto = false, pausa = false, claveAntes = '', borr = null;
const R = { room: null, ult: null, mandos: 0, vivo: 0, env: null, n: 0 };
const $ = s => document.querySelector(s);
const ir = v => { vista = v; quitaGlobo(); pinta(); scrollTo(0, 0); };
let avisoT; function aviso(t, malo) { const a = $('#aviso'); a.replaceChildren(typeof t === 'string' ? t : tx(t, 'span')); a.className = 'ver' + (malo ? ' malo' : ''); clearTimeout(avisoT); avisoT = setTimeout(() => a.className = '', malo ? 9000 : 3500); }
const textoError = (e, en) => { const c = e && (e.code || e.message); return c === 'declined' ? (en ? 'Not saved: the download was cancelled.' : 'No se ha guardado: se canceló la descarga.') : c === 'rate_limited' ? (en ? 'Wait a moment and try again.' : 'Espera un momento y prueba otra vez.') : (en ? 'This view cannot save files. Open the link in a browser on a computer.' : 'Desde aquí no se pueden guardar archivos. Abre el enlace en un navegador, en el ordenador.'); };

/* única puerta para cambiar el estado: guarda para deshacer, cambia, pinta y avisa al mando */
function hacer(a, v) {
  if (rol === 'mando') return manda(a, v);
  if (a === 'deshacer') { if (pila.length) { const s = E.cur ? E.cur.seg : 0; E = JSON.parse(pila.pop()); if (E.cur) E.cur.seg = Math.max(s, E.cur.seg); vista = E.cur ? 'sesion' : vista; tras(); } return; }
  if (!E.cur) return; const p = paso(), P = PASOS[p.t], s = E.cur.sub, antes = JSON.stringify(E);
  if (a === 'marca') { v = +v; if (![1, 2, 3].includes(v) || !P.marca || !P.marca(s)) return; if (v === 3 && P.con && P.con(s)) { aviso(['Con pista, lo máximo es 2.', 'With a hint, the most is 2.']); return; } }
  if ((a === 'pista' && P.pista && !P.pista(s)) || (a === 'destapa' && P.ver_ && !P.ver_(s))) return;
  if (a === 'frase') { apuntaFrase(v || {}); if (p.t === 'defensa' && E.frases.length) E.frases[E.frases.length - 1].port = 1; borr = null; aviso(['Frase apuntada.', 'Sentence saved.']); }
  else if (a === 'saltar') sigue();
  else if (a === 'fase') { const i = E.cur.pasos.findIndex(x => x.f === +v); if (i >= 0) { E.cur.i = i; E.cur.sub = {}; } }
  else P.hacer.call(P, a, v, s);
  if (JSON.stringify(E) !== antes) { pila.push(antes); if (pila.length > 60) pila.shift(); sinGuardar = true; }
  tras();
}
function tras() { rescateGuarda(); pinta(); difunde(); }
async function guardar() { const n = nombreArchivo(), d = aTexto(E); try { await guardaComo(n, d, 'application/json'); sinGuardar = false; aviso(['Avance guardado. Es el archivo que subirás la próxima vez.', 'Progress saved. Upload this file next time.']); pinta(); return true; } catch (e) { aviso(textoError(e), 1); return false; } }
async function cierraYGuarda() { if (!E.cur) return; pila.push(JSON.stringify(E)); cerrarSesion(); sinGuardar = true; vista = 'inicio'; const g = guardar(); tras(); scrollTo(0, 0); await g; }
async function subir(f) {
  if (!f) return; let t; try { if (f.size > 5e6) throw 0; t = await f.text(); } catch { return aviso('No se ha podido leer el archivo. No se ha cambiado nada.', 1); }
  const r = leeArchivo(t); if (!r.ok) return aviso(r.por, 1);
  const pon = () => { pila.push(JSON.stringify(E)); E = r.est; sinGuardar = false; vista = E.cur ? 'sesion' : 'inicio'; pausa = false; tras(); aviso(E.cur ? ['Seguimos justo donde lo dejasteis.', 'Right where you left off.'] : ['Avance cargado.', 'Progress loaded.']); };
  if (sinGuardar) pregunta(['Hay cambios sin guardar en esta pantalla. ¿Los cambias por los del archivo?', 'There are unsaved changes on this screen. Replace them with the file?'], ['Sí, usar el archivo', 'Yes, use the file'], pon); else pon();
}
function pregunta(par, si, fn) { const d = h('dialog', { class: 'dialogo' }, tx(par, 'p'), h('div', { class: 'acciones' }, boton(si, () => { d.close(); d.remove(); fn(); }, 'rojo'), boton(['Cancelar', 'Cancel'], () => { d.close(); d.remove(); }, 'blanco'))); document.body.append(d); d.showModal(); }
const elegirArchivo = () => { const i = h('input', { type: 'file', accept: '.json,application/json', onchange: () => { subir(i.files[0]); i.remove(); }, style: 'display:none', id: 'archivo' }); $('#archivo') && $('#archivo').remove(); document.body.append(i); i.click(); };
function arranca(n) { const f = () => { pila.push(JSON.stringify(E)); empezar(n); vista = 'sesion'; pausa = false; sinGuardar = true; tras(); precarga(n); scrollTo(0, 0); }; if (E.cur) pregunta([`Hay una sesión ${E.cur.n} a medias. ¿Empezar la ${n} y dejar esa sin cerrar?`, `Session ${E.cur.n} is unfinished. Start ${n} and leave it open?`], ['Empezar la ' + n, 'Start ' + n], f); else f(); }
function precarga(n) { const S = SES[n - 1], l = new Set(['sala', 'juzgado', S.f].map(f => `img/${f}.webp`)); [0, 1].forEach(i => l.add(urlGato(i))); (E.cur ? E.cur.pasos : []).forEach(p => (p.p || []).forEach(id => PALABRAS[id].d.split(' ').forEach(x => { const q = x.split(',')[0]; if (!/^[@!ab]/.test(q)) l.add(urlEmoji(q)); }))); l.forEach(u => { new Image().src = u; }); }

/* ---------- inicio ---------- */
function verInicio() {
  const c = E.cur, n = c ? c.n : Math.min(16, E.sig), fin = !c && E.sig > 16, S = SES[n - 1], nuevo = !E.hechas.length && !c, res = nuevo ? rescateLee() : null, hay = res && (res.est.hechas.length || res.est.cur);
  const sel = h('select', { id: 'otra', 'aria-label': 'Elegir sesión' }, SES.map(x => h('option', { value: x.n, selected: x.n === n }, `${x.n} · ${nom(x.t[0])}`)));
  return h('div', { class: 'inicio' },
    h('section', { class: 'hoy' }, portada(n), h('div', { class: 'hoy-lado' },
      h('p', { class: 'sem' }, `Semana ${S.sem} · ${SEMANAS[S.sem - 1][0]}`),
      tx(fin ? ['Caso cerrado. Las 16 portadas son tuyas.', 'Case closed. All 16 front pages are yours.'] : c ? ['La sesión está a medias. Sigue donde la dejaste.', 'The session is unfinished. Pick up where you left it.'] : nuevo ? ['Tu cliente es un gato. Y no es inocente.', 'Your client is a cat. And he is not innocent.'] : ['El periódico espera tu próxima frase.', 'The paper is waiting for your next sentence.'], 'h1'),
      tx(['Eres su abogado. Cuanto mejor hables, peor se pone la historia.', 'You are the lawyer. The better you speak, the worse the story gets.'], 'p', 'bajada'),
      h('div', { class: 'acciones' }, c ? boton([`Seguir la sesión ${n}`, `Continue session ${n}`], () => ir('sesion'), 'rojo gordo') : fin ? boton(['Ver el avance', 'See progress'], () => ir('avance'), 'rojo gordo') : boton([`Empezar la sesión ${n}`, `Start session ${n}`], () => arranca(n), 'rojo gordo'), boton(['Subir el avance', 'Upload progress'], elegirArchivo, 'blanco gordo'), sinGuardar || E.hechas.length ? boton(['Guardar el avance', 'Save progress'], guardar, 'blanco gordo' + (sinGuardar ? ' aviso' : '')) : null),
      hay ? h('div', { class: 'rescate' }, tx([`Este navegador tiene una copia de rescate del ${fechaDe(res.f)}. Si perdiste el archivo, puedes seguir con ella.`, 'This browser has a backup copy. If you lost the file, you can use it.'], 'p'), boton(['Usar la copia de rescate', 'Use the backup'], () => { E = res.est; sinGuardar = true; vista = E.cur ? 'sesion' : 'inicio'; tras(); }, 'blanco')) : null)),
    h('section', { class: 'hemeroteca' }, tx(['Tus portadas', 'Your front pages'], 'h2'), [1, 2, 3, 4].map(w => h('div', { class: 'semana' }, h('h3', {}, `${w}. ${SEMANAS[w - 1][0]}`), h('div', { class: 'tira' }, SES.filter(x => x.sem === w).map(x => { const he = E.hechas.find(y => y.n === x.n), t = he && titular(x.n); return h('div', { class: 'ejemplar' + (he ? '' : ' futura') }, portada(x.n, he ? { titulo: t, propio: !!t, ...cuadroDe(x.n, he.def && he.def.o3 != null ? he.def : null) } : {})); }))))),
    h('section', { class: 'profe' }, h('h2', {}, 'Para el profe'), h('div', { class: 'profe-f' }, h('label', {}, 'Abrir otra sesión ', sel), h('button', { type: 'button', class: 'bt blanco', onclick: () => arranca(+sel.value) }, 'Abrir'), null),
      h('details', {}, h('summary', {}, 'Cómo se usa'), h('ol', {}, [
        'Comparte esta pantalla por Zoom y dale el control al alumno. Él toca, elige y arrastra. No puede avanzar solo: avanza cuando tú marcas.',
        'Marca con la barra negra de abajo o con las teclas. «Guion» enseña las respuestas en la pantalla: léelo antes de compartirla.',
        'Teclas: 1 no salió · 2 con ayuda · 3 solo · P pista · D destapar · Intro seguir · Z deshacer.',
        'Marca 3 solo si salió sin pista. Una palabra que sabía y no sale baja de nivel, y vuelve en la sesión siguiente.',
        'Cuando diga una buena frase, apúntala con sus palabras: sube a lo más alto lo que usó y será su portada.',
        'Guarda el avance antes de colgar. Puedes guardarlo a mitad de clase: al subirlo, sigue en el mismo punto.'].map(t => h('li', {}, t))))));
}
function verPruebas() {
  return h('div', { class: 'pruebas' }, tx(['Tablero de pruebas', 'Evidence board'], 'h1'), tx(['Aquí se quedan las comparaciones que ya has visto. Míralas siempre que quieras.', 'The comparisons you have already seen stay here. Look any time.'], 'p'),
    E.comp.length ? h('div', { class: 'tarjetas' }, Object.keys(COMP).filter(k => E.comp.includes(k)).map(k => { const C = COMP[k]; return h('article', { class: 'tarjeta' }, tx(C.t, 'h3'), h('div', { class: 'cajas c' + C.cajas.length }, C.cajas.map(([d, n, es, en]) => h('div', { class: 'caja' }, dib(d, 'c-dib'), h('strong', { lang: 'es' }, nom(n)), tx([es, en], 'span', 'c-que'))))); })) : h('p', { class: 'vacio' }, 'El tablero está vacío. La primera prueba llega en la sesión 1.'));
}

/* ---------- la frase de el alumno ---------- */
const chipsE = t => detecta(t), chipsW = t => detectaPal(t);
function cajaFrase(id) {
  borr = borr || { t: '', e: {}, w: {}, solo: true }; const cont = h('div', { class: 'f-chips' }), b = borr;
  const pon = () => { const e = ESTR_ORDEN.filter(x => b.e[x] ?? (detecta(b.t).includes(x))), w = ORDEN.filter(x => b.w[x] ?? (detectaPal(b.t).includes(x))); cont.replaceChildren(...[[e, 'e', x => ESTR[x].es], [w, 'w', x => PALABRAS[x].es]].flatMap(([l, k, f]) => l.map(x => h('button', { type: 'button', class: 'chip si ' + k, 'aria-label': 'Quitar ' + f(x), onclick: () => { b[k][x] = false; pon(); } }, f(x), ' ×'))), mas); return { e, w }; };
  const mas = h('select', { class: 'mas', 'aria-label': 'Añadir estructura', onchange: e => { if (e.target.value) { b.e[e.target.value] = true; e.target.value = ''; pon(); } } }, h('option', { value: '' }, '+ estructura'), ESTR_ORDEN.map(x => h('option', { value: x }, ESTR[x].es)));
  const ta = h('textarea', { id, rows: 2, maxlength: 400, placeholder: 'Escribe la frase tal como la dijo', 'aria-label': 'Su frase', oninput: e => { b.t = e.target.value; pon(); } }); ta.value = b.t;
  const solo = h('input', { type: 'checkbox', id: id + '-s', onchange: e => b.solo = e.target.checked }); solo.checked = b.solo;
  const el = h('div', { class: 'frase-caja' }, ta, cont, h('div', { class: 'f-pie' }, h('label', { for: id + '-s' }, solo, ' La dijo sin ayuda'), h('button', { type: 'button', class: 'bt rojo', onclick: () => { if (!b.t.trim()) return ta.focus(); const { e, w } = pon(); hacer('frase', { t: b.t, e, w, solo: b.solo }); borr = null; if (rol === 'mando') pintaMando(); else cierraFrase(); } }, 'Apuntar'))); pon(); return el;
}
function abreFrase() { cierraFrase(); $('#frase').replaceChildren(h('div', { class: 'f-cab' }, h('strong', {}, 'La frase del alumno'), h('button', { type: 'button', class: 'x', 'aria-label': 'Cerrar', onclick: cierraFrase }, '×')), cajaFrase('ta')); $('#frase').hidden = false; $('#ta').focus(); }
const cierraFrase = () => { $('#frase').hidden = true; $('#frase').replaceChildren(); };

/* ---------- controles del profe: los mismos en la barra y en el mando ---------- */
const reloj = s => `${Math.floor(s / 60)}:${dos(s % 60)}`;
function botones() {
  const P = PASOS[paso().t], s = E.cur.sub, g = P.guia(s), m = !!P.marca && P.marca(s), con = !!P.con && P.con(s);
  const b = (t, k, a, v, on = true, cls = '') => h('button', { type: 'button', class: 'jb ' + cls, disabled: !on, onclick: () => hacer(a, v) }, h('span', {}, t), k ? h('kbd', {}, k) : null);
  return { g, marcas: [b('No salió', '1', 'marca', 1, m, 'm1'), b('Con ayuda', '2', 'marca', 2, m, 'm2'), b('Solo', '3', 'marca', 3, m && !con, 'm3')], ayudas: [P.pista ? b('Pista', 'P', 'pista', 0, !!P.pista(s)) : null, P.ver_ ? b('Destapar', 'D', 'destapa', 0, !!P.ver_(s)) : null], seguir: g.seg ? b(g.seg, '↵', 'seguir', 0, true, 'seg') : null, otros: [b('Deshacer', 'Z', 'deshacer', 0, rol === 'mando' || pila.length > 0), b('Saltar', '', 'saltar', 0, E.cur.i < (E.cur.pasos.length || 99) - 1)] };
}
function barra() {
  const B = botones(), t = FASES[paso().f][2] * 60;
  if (R.mandos && !guionAbierto) return h('div', { class: 'barra fina' }, h('span', {}, 'Mando conectado'), h('span', { id: 'reloj' }, reloj(E.cur.seg)), h('button', { type: 'button', class: 'jb', onclick: () => { guionAbierto = 'barra'; pinta(); } }, 'Mostrar controles'), h('button', { type: 'button', class: 'jb', onclick: guardar }, 'Guardar'));
  return h('div', { class: 'barra' }, B.seguir ? h('div', { class: 'gr' }, B.seguir) : [h('div', { class: 'gr' }, B.ayudas), h('div', { class: 'gr marcas' }, B.marcas)], h('div', { class: 'gr fin' }, h('button', { type: 'button', class: 'jb', onclick: abreFrase }, 'Apuntar frase'), B.otros, h('button', { type: 'button', class: 'jb', 'aria-expanded': String(guionAbierto === true), onclick: () => { guionAbierto = guionAbierto === true ? false : true; pinta(); } }, 'Guion'), h('button', { type: 'button', class: 'jb', onclick: guardar }, 'Guardar'), h('button', { type: 'button', class: 'jb reloj' + (E.cur.seg > t ? ' tarde' : ''), id: 'reloj', title: 'Pausar o seguir el reloj', onclick: () => { pausa = !pausa; pinta(); } }, (pausa ? 'II ' : '') + reloj(E.cur.seg))));
}
function guion(g) { return h('div', { class: 'guion' }, h('strong', { class: 'g-t' }, g.t), g.lee ? h('p', { class: 'g-lee' }, 'Lee: ', h('b', { lang: 'es' }, nom(g.lee))) : null, g.sol ? h('p', { class: 'g-sol' }, h('b', { lang: 'es' }, nom(g.sol[0])), g.sol[1] ? h('span', { lang: 'en' }, nom(g.sol[1])) : null) : null, g.caja ? h('p', {}, 'Va en: ', h('b', {}, nom(g.caja))) : null, g.ay && g.ay.length ? h('p', { class: 'g-ay' }, 'Pistas: ', g.ay.map(nom).join(' → ')) : null, g.des ? h('p', {}, 'Después: ', h('b', { lang: 'es' }, nom(g.des))) : null, g.nota ? h('p', { class: 'g-nota' }, nom(g.nota)) : null); }

/* ---------- pintar ---------- */
function cabecera() {
  const s = vista === 'sesion' && E.cur, tab = (v, par) => h('button', { type: 'button', class: 'tab', 'aria-current': vista === v ? 'page' : null, onclick: () => ir(v) }, tx(par, 'span'));
  return [h('button', { type: 'button', class: 'logo', onclick: () => ir('inicio'), 'aria-label': 'El Maullido, portada' }, 'El Maullido'),
    s ? h('ol', { class: 'fases', 'aria-label': 'Fases' }, FASES.map(([es, en], i) => h('li', { class: i < paso().f ? 'si' : i === paso().f ? 'ya' : '' }, tx([es, en], 'span')))) : h('nav', {}, E.cur ? tab('sesion', ['Volver a la sesión', 'Back to session']) : null, tab('inicio', ['Portada', 'Front page']), tab('pruebas', ['Pruebas', 'Evidence']), tab('avance', ['Avance', 'Progress'])),
    h('div', { class: 'c-fin' }, s ? tab('pruebas', ['Pruebas', 'Evidence']) : null, h('button', { type: 'button', class: 'signif', 'aria-pressed': String(signif), onclick: () => { signif = !signif; if (signif && E.cur) E.cur.sig++; pinta(); } }, signif ? 'Solo español' : '¿Qué significa?'))];
}
function pinta() {
  if (rol === 'mando') return pintaMando(); quitaGlobo();
  if (vista === 'sesion' && !E.cur) vista = 'inicio';
  document.body.className = 'v-' + vista + (signif ? ' con-en' : ''); $('#cab').replaceChildren(...cabecera().filter(Boolean));
  const m = $('#vista'), b = $('#barra');
  if (vista === 'sesion') {
    const p = paso(), P = PASOS[p.t], s = E.cur.sub, k = [E.cur.n, E.cur.i, s.ab, s.i, s.k, s.op, !!s.hecho, s.o2, s.o3, s.caja, s.q].join('|');
    m.replaceChildren(P.ver.call(P, s)); m.classList.toggle('nuevo', k !== claveAntes); claveAntes = k;
    b.replaceChildren(...[guionAbierto === true ? guion(P.guia(s)) : null, barra()].filter(Boolean)); b.hidden = false;
  } else { claveAntes = ''; m.classList.remove('nuevo'); m.replaceChildren(vista === 'avance' ? verAvance() : vista === 'pruebas' ? verPruebas() : verInicio()); b.hidden = true; b.replaceChildren(); cierraFrase(); }
}
setInterval(() => { if (rol === 'mando' || vista !== 'sesion' || !E.cur || pausa || document.hidden) return; E.cur.seg++; const r = $('#reloj'); if (r) { r.textContent = reloj(E.cur.seg); r.classList.toggle('tarde', E.cur.seg > FASES[paso().f][2] * 60); } if (E.cur.seg % 20 === 0) rescateGuarda(); }, 1000);
addEventListener('keydown', e => {
  if (rol !== 'pantalla' || vista !== 'sesion' || e.ctrlKey || e.metaKey || e.altKey || e.repeat || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return;
  const k = e.key.toLowerCase(); if ('123'.includes(k) && k.length === 1) hacer('marca', +k); else if (k === 'p') hacer('pista'); else if (k === 'd') hacer('destapa'); else if (k === 'z') hacer('deshacer'); else if (k === 'enter' && e.target.tagName !== 'BUTTON') hacer('seguir'); else return; e.preventDefault();
});

/* ---------- el mando: mismo enlace, misma cuenta, otro aparato ---------- */
function resumen() { const c = E.cur, p = c && paso(), ids = c ? [c.sub.ab, ...(p.p || [])].filter(Boolean) : []; return { ult: R.ult, vista, gatos: E.gatos, fr: E.frases.length, cur: c ? { n: c.n, i: c.i, t: c.pasos.length, p, sub: c.sub, seg: c.seg } : null, w: Object.fromEntries(ids.map(id => [id, nivel(id)])) }; }
function difunde() { if (R.room && rol === 'pantalla') R.room.emit('estado', resumen()).catch(() => { }); }
function manda(a, v) { R.env = { id: Date.now() + '-' + (++R.n), a, v }; const e = R.env; let k = 0; const ya = () => { if (R.env !== e || k++ > 5) return; R.room && R.room.emit('accion', e).catch(() => { }); setTimeout(ya, 900); }; ya(); }
function aMando() { if (E.cur || E.hechas.length) return pregunta(['Esta pantalla tiene una sesión cargada. El mando va en otro aparato. ¿Convertir esta en mando de todas formas?', 'This screen has a session loaded. Turn it into the remote anyway?'], ['Sí, usarla de mando', 'Yes'], conv); conv(); function conv() { rol = 'mando'; R.est = null; R.room && R.room.presence({ rol }).catch(() => { }); pinta(); } }
function pintaMando() {
  document.body.className = 'v-mando'; $('#barra').hidden = true; $('#cab').replaceChildren(h('span', { class: 'logo' }, 'El Maullido'), h('button', { type: 'button', class: 'tab', onclick: () => { rol = 'pantalla'; E = nuevoEstado(); vista = 'inicio'; R.room && R.room.presence({ rol }).catch(() => { }); pinta(); } }, 'Salir del mando'));
  const m = $('#vista'), e = R.est, viva = Date.now() - R.vivo < 9000;
  if (!R.room) return m.replaceChildren(h('div', { class: 'espera' }, h('h2', {}, 'Conectando el mando…'), h('p', {}, 'Abre este mismo enlace en el ordenador, con la misma cuenta. Si tarda más de un minuto, usa la barra negra del ordenador: hace lo mismo.')));
  if (!e || !viva) return m.replaceChildren(h('div', { class: 'espera' }, h('h2', {}, 'Buscando la pantalla'), h('p', {}, 'Abre el enlace en el ordenador con la misma cuenta. El mando se conecta solo.')));
  if (!e.cur) return m.replaceChildren(h('div', { class: 'espera' }, h('h2', {}, 'Conectado'), h('p', {}, 'Empieza la sesión en el ordenador y aquí saldrá el guion.')));
  const act = document.activeElement && document.activeElement.id === 'ta-m', B = botones(), g = B.g; if (act && m.dataset.k === String(e.cur.i)) return;
  m.dataset.k = e.cur.i; const f = FASES[e.cur.p.f];
  m.replaceChildren(h('div', { class: 'mando' }, h('div', { class: 'm-cab' }, h('span', {}, `Sesión ${e.cur.n} · ${f[0]}`), h('span', { id: 'm-reloj', class: e.cur.seg > f[2] * 60 ? 'tarde' : '' }, `${reloj(e.cur.seg)} / ${f[2]}:00`)), guion(g), h('div', { class: 'gr ayudas' }, B.ayudas, B.seguir), h('div', { class: 'marcas' }, B.marcas), h('div', { class: 'm-frase' }, h('strong', {}, 'Su frase'), cajaFrase('ta-m')), h('div', { class: 'gr' }, B.otros, FASES.map(([es], i) => h('button', { type: 'button', class: 'jb', disabled: i === e.cur.p.f, onclick: () => hacer('fase', i) }, 'Ir a ' + es.toLowerCase())))));
}
function recibe(d) {
  if (!d || typeof d !== 'object' || !Array.isArray(d.gatos) || d.gatos.length !== 2) return; R.vivo = Date.now(); if (R.env && d.ult === R.env.id) R.env = null;
  const c = d.cur; if (c && !(SES[c.n - 1] && c.p && PASOS[c.p.t] && FASES[c.p.f] && c.sub)) return;
  const antes = R.est && JSON.stringify({ ...R.est, ult: 0, cur: { ...R.est.cur, seg: 0 } }), hoy = JSON.stringify({ ...d, ult: 0, cur: { ...c, seg: 0 } }); R.est = d;
  const b = nuevoEstado(); b.gatos = d.gatos; b.bautizados = true; for (const k in d.w || {}) if (d.w[k] != null) b.w[k] = { n: d.w[k], h: [], t: 0 }; if (c) { const ps = []; ps[c.i] = c.p; ps.length = c.t; b.cur = { n: c.n, i: c.i, pasos: ps, sub: c.sub, seg: c.seg }; } E = b;
  if (antes !== hoy || !$('.mando')) pintaMando(); else { const r = $('#m-reloj'); if (r && c) r.textContent = `${reloj(c.seg)} / ${FASES[c.p.f][2]}:00`; }
}
async function conecta() {
  let room = null; try { room = window.claude && claude.use ? await claude.use('room') : null; } catch { } if (!room) return; R.room = room; const mal = () => { R.room = null; R.mandos = 0; };
  room.presence({ rol }).catch(() => { });
  room.on('accion', m => { const d = m.data; if (!m.isMe || m.sameTab || rol !== 'pantalla' || !d || typeof d.a !== 'string') return; if (d.id === R.ult) return difunde(); R.ult = d.id; if (vista !== 'sesion' && E.cur) vista = 'sesion'; hacer(d.a, d.v); difunde(); }, mal);
  room.on('estado', m => { if (m.isMe && !m.sameTab && rol === 'mando') recibe(m.data); }, mal);
  room.onPeers(({ peers }) => { const n = peers.filter(p => p.isMe && !p.sameTab && p.presence && p.presence.rol === 'mando').length; if (n !== R.mandos) { R.mandos = n; if (rol === 'pantalla') { pinta(); difunde(); } } }, mal);
  setInterval(() => { if (rol === 'pantalla') { if (R.mandos) difunde(); } else if (Date.now() - R.vivo > 9000) pintaMando(); }, 2500);
  if (rol === 'mando') pinta();
}
function inicia(previo) {
  try { if (previo && previo.t) { const r = leeArchivo(previo.t); if (r.ok) { E = r.est; vista = previo.vista || 'inicio'; sinGuardar = !!previo.sin; } } if (previo && previo.rol === 'mando') rol = 'mando'; } catch { }
  if (/mando/.test(location.hash)) rol = 'mando';
  pinta(); descargas().then(d => { DESC = d; }); conecta(); precarga(Math.min(16, E.sig));
}
const caliente = window.claude && window.claude.hot;
if (caliente && caliente.snapshot) caliente.snapshot(() => ({ t: aTexto(E), vista, rol, sin: sinGuardar }));
if (caliente && caliente.ready) caliente.ready(inicia); else inicia(caliente && caliente.data);
