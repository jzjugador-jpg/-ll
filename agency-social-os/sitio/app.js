{
const $ = s => document.querySelector(s), L = Logica, { poster, avatar, ic, dibujo } = Arte, CLAVE = 'agency-social-os-v2';
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (n, d = 0) => new Intl.NumberFormat('es-VE', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' }).format(n);
const bs = c => 'Bs. ' + nf(c / 100, 2), usd = n => 'USD ' + nf(n, 2);
const fch = (s, o = { day: 'numeric', month: 'short' }) => new Date(s + 'T00:00').toLocaleDateString('es-VE', o);
const LARGA = { weekday: 'long', day: 'numeric', month: 'long' }, CORTA = { weekday: 'short', day: 'numeric', month: 'short' };
const mesDe = () => new Date().toLocaleDateString('es-VE', { month: 'long' }), may = s => s[0].toUpperCase() + s.slice(1);
const movil = matchMedia('(max-width:759px)'), HORAS = ['08:00', '10:00', '12:00', '15:00', '18:00', '20:00'], DS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
let S, atras = [], ui = { vista: 'semana', sem: 0, filtro: '', t: 0, play: false, dur: 21, todas: false, cobro: 'docs', ed: null, fac: null };
try { S = JSON.parse(localStorage.getItem(CLAVE)); if (S?.v !== 2) S = null; } catch { S = null; }
S ||= datosIniciales();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch {} };
const C = (id = S.cliente) => S.clientes.find(c => c.id === id), P = id => S.posts.find(p => p.id === id), D = id => S.docs.find(d => d.id === id);
const orden = (a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora);
const mios = est => S.posts.filter(p => p.c === S.cliente && (!est || p.estado === est)).sort(orden);
const vid = (id = S.cliente) => S.video[id], est = p => `<span class="es s-${p.estado}">${ESTADOS.find(x => x[0] === p.estado)[1]}</span>`;
const sigla = { Instagram: 'IG', Facebook: 'FB', TikTok: 'TT', LinkedIn: 'IN', YouTube: 'YT' }, redes = l => l.map(r => `<span class="red" title="${r}">${sigla[r]}</span>`).join('');
const mini = (p, c = C(p.c)) => `<span class="mini">${poster(c, p)}${p.formato === 'Reel' ? ic('play', 24) : p.formato === 'Carrusel' ? ic('carrusel', 24) : ''}</span>`;
const vetadas = p => p.estado === 'publicado' ? [] : L.prohibidasEn(p.titulo + ' ' + p.copy, C(p.c || S.cliente).prohibidas);
const malas = p => Object.keys(p.envios || {}).filter(r => p.envios[r] === 'error');

// ---------- Cambios con deshacer y avisos ----------
function hacer(msg, fn, fijo) {
  const antes = JSON.stringify(S);
  try { fn(); } catch (err) { S = JSON.parse(antes); avisar(err.message); return false; }
  fijo ? atras = [] : (atras.push(antes), atras.length > 30 && atras.shift());
  guardar(); pintar(); if (msg) avisar(msg, !fijo); return true;
}
const emitir = (txt, hecho, c = S.cliente) => { S.eventos.unshift({ h: Date.now(), txt, c }); S.eventos.length = Math.min(S.eventos.length, 40); if (hecho) S.hechos[hecho] = 1; };
let reloj;
function avisar(t, des) { const x = $('#aviso'); x.innerHTML = `<span>${e(t)}</span>${des ? '<button data-a="deshacer">Deshacer</button>' : ''}`; x.hidden = false; ($('#dlg').open ? $('#dlg') : document.body).append(x); clearTimeout(reloj); reloj = setTimeout(() => x.hidden = true, 6500); }
function dlg(html, ancho) { document.body.append($('#aviso')); const d = $('#dlg'), y = d.scrollTop; d.className = ancho ? 'ancho' : ''; d.innerHTML = html; if (!d.open) { d.showModal(); d.scrollTop = 0; } else d.scrollTop = y; }
const cerrarDlg = () => { document.body.append($('#aviso')); if ($('#dlg').open) $('#dlg').close(); $('#dlg').innerHTML = ''; };
const cab = (t, b = '') => `<div class="dc"><h2>${t}</h2><div class="f">${b}<button class="i np" data-a="cerrar" aria-label="Cerrar">${ic('x')}</button></div></div>`;
$('#dlg').addEventListener('cancel', ev => { ev.preventDefault(); A.cerrar(); });
$('#dlg').addEventListener('click', ev => { if (ev.target === $('#dlg')) A.cerrar(); });

// ---------- Cálculos por cliente ----------
function kpi(id) {
  const c = C(id), pub = S.posts.filter(p => p.c === id && p.m), s = k => pub.reduce((a, p) => a + p.m[k], 0), alcance = S.semanas[id].slice(-4).reduce((a, b) => a + b, 0), r = k => Math.round(alcance * s(k) / (s('alcance') || 1));
  const v = { alcance, guardados: r('guardados'), clics: r('clics') };
  return [['Personas alcanzadas', 'alcance'], ['Veces guardado', 'guardados'], ['Clics al enlace', 'clics']].map(([n, k]) => ({ n, k, v: v[k], meta: c.metas[k], pct: v[k] / c.metas[k] }));
}
const vencida = d => d.estado === 'pendiente' && d.vence < enDias(0), vencidas = id => S.docs.filter(d => d.c === id && vencida(d));
const diasDesde = f => Math.round((hoy0() - new Date(f + 'T00:00')) / DIA), sinHablar = id => diasDesde(S.minutas[id][0][0]);
const saludDe = id => L.salud({ metas: kpi(id).reduce((a, x) => a + Math.min(1, x.pct), 0) / 3, vencidas: vencidas(id).length, diasAprobacion: C(id).diasAprobacion, diasSinContacto: sinHablar(id) });
function hallazgos(id = S.cliente) {
  const pub = S.posts.filter(p => p.c === id && p.m), c = C(id), out = []; if (pub.length < 2) return out;
  const f = L.promedioPor(pub, 'formato', 'alcance'), g = L.promedioPor(pub, 'pilar', 'guardados'), k = kpi(id).sort((a, b) => a.pct - b.pct)[0], usados = new Set(S.posts.map(p => p.titulo));
  const sig = t => { const x = c.ideas[t]?.find(i => !usados.has(i)) || c.ideas[t]?.[0] || 'Nueva idea'; usados.add(x); return x; }, art = x => ({ Imagen: 'una imagen', Historia: 'una historia', Carrusel: 'un carrusel', Reel: 'un reel' }[x]);
  if (f.length > 1) out.push({ t: `Haz más ${f[0].k === 'Reel' ? 'reels' : f[0].k.toLowerCase() + 's'}`, d: `En promedio los ven ${nf(f[0].v)} personas; ${art(f.at(-1).k)} llega a ${nf(f.at(-1).v)}.`, formato: f[0].k, pilar: g[0].k, titulo: sig(g[0].k) });
  if (g.length > 1) out.push({ t: `Habla más de ${g[0].k.toLowerCase()}`, d: `Es lo que más guardan: ${nf(g[0].v)} veces por publicación, frente a ${nf(g.at(-1).v)} de ${g.at(-1).k.toLowerCase()}.`, formato: 'Carrusel', pilar: g[0].k, titulo: sig(g[0].k) });
  const falta = k.meta - k.v, pil = c.pilares.find(x => !g.some(y => y.k === x)) || g.at(-1).k;
  out.push(falta > 0 ? { t: `Suma una pieza para llegar a la meta`, d: `${k.n}: faltan ${nf(falta)}. Va en ${nf(k.pct * 100)} %.`, formato: f[0].k, pilar: pil, titulo: sig(pil) } : { t: 'Sube la meta del próximo mes', d: 'Ya cumpliste las tres. También es buen momento para proponer un servicio nuevo.', formato: f[0].k, pilar: pil, titulo: sig(pil) });
  return out;
}
function upsell(id) {
  const c = C(id), f = L.promedioPor(S.posts.filter(p => p.c === id && p.m), 'formato', 'alcance');
  if (vencidas(id).length) return { t: 'Cobra antes de ofrecer algo nuevo', d: `Tiene una factura vencida. Primero una llamada; después, la propuesta.` };
  if (saludDe(id).total < 55) return { t: 'Recupera la relación', d: 'Agenda una reunión para mostrar resultados.' };
  if (f[0]?.k === 'Reel') return { t: 'Paquete de 4 reels al mes', d: `Sus reels llegan a ${nf(f[0].v)} personas en promedio. Es su mejor formato.`, usd: Math.round(c.usd * .3 / 10) * 10 };
  return { t: 'Boletín mensual por correo', d: 'Reutiliza el contenido que ya funciona.', usd: 180 };
}
const mapaHoras = id => { const r = L.azar(C(id).base); return Array.from({ length: 7 }, (_, d) => HORAS.map((h, i) => ({ d, h, v: Math.min(1, [.25, .35, .6, .4, .8, .7][i] * (d > 4 ? .7 : 1) + r() * .25) }))); };
const mejorDe = id => mapaHoras(id).flat().sort((a, b) => b.v - a.v)[0];
function proxima(id) { const m = mejorDe(id), d = hoy0(); do d.setDate(d.getDate() + 1); while ((d.getDay() + 6) % 7 !== m.d); return { fecha: iso(d), hora: m.h }; }

// ---------- Lo pendiente, de todos los clientes ----------
function tareas() {
  const t = [], n = id => C(id).nombre;
  S.docs.filter(vencida).forEach(d => t.push({ o: 0, c: d.c, t: `${n(d.c)} debe ${bs(d.calc.aPagar)}`, d: `La factura ${d.num} venció hace ${diasDesde(d.vence)} días.`, a: 'cobrar', id: d.id, b: 'Registrar pago' }));
  S.posts.slice().sort(orden).forEach(p => {
    const m = malas(p), v = vetadas(p);
    if (m.length) t.push({ o: 1, p, t: `«${p.titulo}» no salió en ${m.join(', ')}`, d: 'Falta un permiso. Se arregla con un clic.', a: 'editar', id: p.id, b: 'Arreglar' });
    else if (p.estado === 'cliente') t.push({ o: 2, p, t: `${n(p.c)} debe aprobar «${p.titulo}»`, d: `Está para el ${fch(p.fecha, LARGA)}.`, a: 'magico', id: p.id, b: 'Ver como cliente' });
    else if (p.estado === 'revision') t.push({ o: 3, p, t: `Revisa «${p.titulo}»`, d: `${n(p.c)}. Si está bien, envíala al cliente.`, a: 'editar', id: p.id, b: 'Revisar' });
    else if (v.length) t.push({ o: 4, p, t: `Corrige «${p.titulo}»`, d: `${n(p.c)} no permite decir «${v.join('», «')}».`, a: 'editar', id: p.id, b: 'Corregir' });
  });
  S.clientes.forEach(c => { const x = vid(c.id).coment.filter(q => !q.ok); if (sinHablar(c.id) > 21) t.push({ o: 5, c: c.id, t: `Llama a ${c.nombre}`, d: `Hace ${sinHablar(c.id)} días que no anotas una conversación.`, a: 'irCliente', id: c.id, b: 'Ver cliente' }); if (x.length) t.push({ o: 6, c: c.id, t: `Video de ${c.nombre}: ${x.length} ${x.length === 1 ? 'comentario' : 'comentarios'} por resolver`, d: `«${x[0].txt}», en ${tc(x[0].t)}.`, a: 'irVideo', id: c.id, b: 'Ver video' }); });
  return t.sort((a, b) => a.o - b.o);
}

// ---------- Pantallas ----------
const barra = (n, v, pct, mal) => `<div class="bar"><div class="f sep"><span>${n}</span><b>${v}</b></div><i><b class="${mal ? 'mal' : ''}" style="width:${Math.max(1, Math.min(100, pct))}%"></b></i></div>`;
const top_ = (t, p, b = '') => `<div class="cab"><div><h1>${t}</h1>${p ? `<p>${p}</p>` : ''}</div><div class="f">${b}</div></div>`;
const seg = (acc, ops, act) => `<div class="seg" role="group">${ops.map(([k, t]) => `<button data-a="${acc}" data-id="${k}" aria-pressed="${k === act}">${t}</button>`).join('')}</div>`;
const GUIA = [['cliente', 'Aprueba una publicación como si fueras el cliente'], ['publicado', 'Publica una pieza en todas sus redes'], ['sync', 'Arregla el audio de un video'], ['decision', 'Convierte un resultado en una idea nueva'], ['proforma', 'Haz un cobro con sus impuestos'], ['fiscal', 'Conviértelo en factura']];
const MENU = [['hoy', 'Hoy'], ['calendario', 'Calendario'], ['videos', 'Videos'], ['correos', 'Correos'], ['resultados', 'Resultados'], ['cobros', 'Cobros'], ['cliente', 'Cliente']];
const ficha = p => `<button class="ficha s-${p.estado}" data-a="editar" data-id="${p.id}" ${p.estado === 'publicado' ? '' : 'draggable="true"'} title="${e(p.titulo)}">${mini(p)}<span>${e(p.titulo)}</span></button>`;
const fila = p => `<button class="fila" data-a="editar" data-id="${p.id}">${mini(p)}<span><small>${p.hora} · ${p.formato}</small><h3>${e(p.titulo)}</h3><span class="f">${est(p)}${redes(p.redes)}</span></span></button>`;

function telefono(p, red, c = C(p.c || S.cliente)) {
  const vert = ['TikTok', 'YouTube'].includes(red), txt = textoDe(p, red, c), cabeza = `<div class="cabt">${avatar(c, 34)}<b>${e(c.nombre)}</b></div>`;
  if (vert) return `<div class="tel vert">${mini(p, c)}<div class="txt"><b>${e(c.nombre)}</b><br><span>${e(txt)}</span></div></div>`;
  const acc = red === 'Instagram' ? `<div class="acc">${ic('corazon')}${ic('globo')}${ic('enviar')}${ic('guardar')}</div>` : `<div class="acc sub"><span>Me gusta</span><span>Comentar</span><span>Compartir</span></div>`;
  return `<div class="tel">${cabeza}${red === 'Instagram' ? mini(p, c) + acc + `<div class="txt">${e(txt)}</div>` : `<div class="txt">${e(txt)}</div>` + mini(p, c) + acc}</div>`;
}
const enlaceDe = (p, red, c) => L.utm(c.web, red, `${c.nombre} ${mesDe()}`, p.titulo || 'pieza');
const textoDe = (p, red, c = C(p.c || S.cliente)) => p.textos?.[red] || L.adaptar(red, { titulo: p.titulo, copy: p.copy || 'Aquí verás tu texto.', tags: c.tags, enlace: enlaceDe(p, red, c) });

const V = {
  hoy() {
    const t = tareas(), ver = ui.todas ? t : t.slice(0, 6), falta = GUIA.filter(g => !S.hechos[g[0]]).length, prox = S.posts.filter(p => p.estado === 'programado').sort(orden).slice(0, 4);
    return top_(t.length ? `Tienes ${t.length} ${t.length === 1 ? 'pendiente' : 'pendientes'}` : 'Todo al día', `${may(fch(enDias(0), LARGA))}. Lo más urgente va primero.`) +
    (falta && !S.sinGuia ? `<div class="guia"><div class="f sep"><h2>${falta === GUIA.length ? 'Conoce el sistema en seis pasos' : `Te ${falta === 1 ? 'queda un paso' : `quedan ${falta} pasos`} para conocerlo`}</h2><button class="t" data-a="sinGuia">Ocultar</button></div><ol>${GUIA.map(([k, x], i) => `<li class="${S.hechos[k] ? 'si' : ''}"><button data-a="guia" data-id="${k}"><span class="pt">${S.hechos[k] ? ic('ok', 16) : i + 1}</span>${x}</button></li>`).join('')}</ol></div>` : '') +
    `<div class="g2 ga" style="grid-auto-flow:row"><section style="grid-column:auto"><h2>Por hacer</h2>${ver.map(x => `<div class="tarea">${x.p ? mini(x.p) : avatar(C(x.c), 52)}<div><h3>${e(x.t)}</h3><small>${e(x.d)}</small></div><button data-a="${x.a}" data-id="${x.id}">${x.b}</button></div>`).join('') || '<div class="ok">No hay nada pendiente. Buen momento para crear contenido.</div>'}${t.length > ver.length ? `<button class="t" style="margin-top:10px" data-a="todas">Ver los ${t.length} pendientes</button>` : ''}</section>
    <div><section><h2>Tus clientes</h2>${S.clientes.map(c => { const h = saludDe(c.id); return `<div class="cli">${avatar(c, 44)}<div><b>${e(c.nombre)}</b><br><small>${h.nivel} · ${h.total} de 100</small></div><button data-a="irCliente" data-id="${c.id}" aria-label="Ver ${e(c.nombre)}">Ver</button></div>`; }).join('')}</section>
    <section><h2>Salen pronto</h2><div class="v" style="gap:8px">${prox.map(p => `<button class="fila" data-a="editar" data-id="${p.id}">${mini(p)}<span><small>${may(fch(p.fecha, CORTA))}, ${p.hora}</small><h3>${e(p.titulo)}</h3><span class="f">${redes(p.redes)}</span></span></button>`).join('') || '<p class="sub">No hay publicaciones programadas.</p>'}</div></section>
    <section><details><summary>Lo último que pasó</summary><div><ul class="lista">${S.eventos.slice(0, 8).map(x => `<li>${e(x.txt)}<br><small>${e(C(x.c).nombre)}, ${new Date(x.h).toLocaleString('es-VE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</small></li>`).join('')}</ul></div></details></section></div></div>`;
  },
  calendario() {
    // La semana arranca ayer, para que lo que viene siempre esté a la vista; el mes, en lunes.
    const mes = ui.vista === 'mes', lun = hoy0(); lun.setDate(lun.getDate() - (mes && !movil.matches ? (lun.getDay() + 6) % 7 : 1) + ui.sem * 7);
    const dia = (n, b = lun) => { const d = new Date(b); d.setDate(d.getDate() + n); return iso(d); }, lista = mios().filter(p => !ui.filtro || p.estado === ui.filtro), hoy = enDias(0), mapa = mapaHoras(S.cliente), mejor = mejorDe(S.cliente);
    const dsem = f => (new Date(f + 'T00:00').getDay() + 6) % 7, banda = h => HORAS.reduce((a, x) => x <= h ? x : a, HORAS[0]), mas = (f, h, t) => f >= hoy ? `<button class="mas" data-a="nueva" data-f="${f}" data-h="${h}" aria-label="Crear el ${fch(f)} a las ${h}">${ic('suma', 18)}</button>` : '';
    const agenda = ps => { const g = {}; ps.forEach(p => (g[p.fecha] ||= []).push(p)); return `<div class="agenda">${Object.entries(g).map(([f, l]) => `<div class="v" style="gap:8px"><h3>${f === hoy ? 'Hoy, ' : ''}${f === hoy ? fch(f, LARGA) : may(fch(f, LARGA))}</h3>${l.map(fila).join('')}</div>`).join('') || '<div class="ok">No hay publicaciones en estas fechas.</div>'}</div>`; };
    let cuerpo = '';
    if (ui.vista === 'semana') { const ds = Array.from({ length: 7 }, (_, i) => dia(i)); cuerpo = movil.matches ? agenda(lista.filter(p => ds.includes(p.fecha))) : `<div class="sem"><div class="dia"></div>${ds.map((f, i) => `<div class="dia ${f === hoy ? 'hoy' : ''}">${f === hoy ? 'Hoy' : DS[dsem(f)]}<b>${+f.slice(8)}</b></div>`).join('')}${HORAS.map((h, j) => `<div class="hr">${h}</div>` + ds.map((f, i) => `<div class="hueco ${f < hoy ? 'pas' : ''}" data-f="${f}" data-h="${h}" ${f < hoy ? '' : `style="background:color-mix(in srgb,var(--barra) ${Math.round(Math.max(0, mapa[dsem(f)][j].v - .35) * 38)}%,transparent)"`}>${lista.filter(p => p.fecha === f && banda(p.hora) === h).map(ficha).join('')}${mas(f, h)}</div>`).join('')).join('')}</div><p class="sub" style="margin-top:12px">Cuanto más verde, más gente conectada. La mejor hora es el ${fch(proxima(S.cliente).fecha, { weekday: 'long' })} a las ${mejor.h}. Arrastra una pieza para moverla o toca un hueco para crear.</p>`; }
    if (ui.vista === 'mes') { const ini = new Date(lun); if (!movil.matches) ini.setDate(ini.getDate() - 7); const ds = Array.from({ length: 35 }, (_, i) => dia(i, ini)); cuerpo = movil.matches ? agenda(lista.filter(p => ds.includes(p.fecha))) : `<div class="mes">${DS.map(d => `<div class="cd">${d}</div>`).join('')}${ds.map((f, i) => `<div class="hueco ${f < hoy ? 'pas' : ''} ${f === hoy ? 'hoyd' : ''}" data-f="${f}"><b>${+f.slice(8) === 1 || !i ? fch(f) : +f.slice(8)}</b>${lista.filter(p => p.fecha === f).map(ficha).join('')}${mas(f, mejor.h)}</div>`).join('')}</div>`; }
    if (ui.vista === 'muro') cuerpo = `<div class="muro">${lista.filter(p => p.estado !== 'publicado').map(p => `<article>${telefono(p, p.redes[0])}<div class="v"><div>${est(p)}<h2 style="margin-top:8px">${e(p.titulo)}</h2><p class="sub">${may(fch(p.fecha, LARGA))}, ${p.hora}</p></div><div class="f">${redes(p.redes)}</div>${notas(p)}<div><button data-a="editar" data-id="${p.id}">Abrir</button></div></div></article>`).join('') || '<div class="ok">No hay publicaciones con este filtro.</div>'}</div>`;
    if (ui.vista === 'perfil') cuerpo = `<p class="sub" style="margin-bottom:14px">Así se verá el perfil de Instagram cuando salga todo lo planificado.</p><div class="cuad">${lista.filter(p => p.redes.includes('Instagram') && p.formato !== 'Historia').reverse().map(p => `<button data-a="editar" data-id="${p.id}" aria-label="${e(p.titulo)}">${mini(p)}${p.estado === 'publicado' ? '' : est(p)}</button>`).join('')}</div>`;
    return top_('Calendario', `${e(C().nombre)}, de la idea a la publicación.`, `<button data-a="plan">Llenar el mes con ideas</button>`) +
    `<div class="f sep" style="margin-bottom:18px"><div class="f">${seg('vista', [['semana', 'Semana'], ['mes', 'Mes'], ['muro', 'Publicaciones'], ['perfil', 'Perfil']], ui.vista)}${['semana', 'mes'].includes(ui.vista) ? `<div class="f" style="gap:4px"><button class="i t" data-a="mover" data-id="-1" aria-label="Semana anterior">${ic('izq')}</button><button class="t" data-a="mover" data-id="0">Hoy</button><button class="i t" data-a="mover" data-id="1" aria-label="Semana siguiente">${ic('der')}</button></div>` : ''}</div><label style="display:flex;align-items:center;gap:10px"><select id="filtro" aria-label="Mostrar">${[['', 'Todas'], ...ESTADOS].map(([k, t]) => `<option value="${k}" ${ui.filtro === k ? 'selected' : ''}>${t}${k ? '' : ' las publicaciones'}</option>`).join('')}</select></label></div>${cuerpo}<div class="f" style="margin-top:20px;gap:18px">${ESTADOS.map(([k, t]) => `<span class="es s-${k}">${t}</span>`).join('')}</div>`;
  },
  videos() {
    const v = vid(), listo = v.sync && v.corte && v.subs && v.vertical;
    return top_('Videos', 'Audio limpio, sin pausas, con subtítulos y listo para el teléfono.') +
    `<div class="g2 ga"><div class="v"><div class="vis"><canvas id="cine"></canvas></div><div class="linea">${v.coment.map((x, i) => `<button class="${x.ok ? 'no' : ''}" style="left:${x.t / ui.dur * 100}%" data-a="saltar" data-id="${x.t}" aria-label="Comentario en ${tc(x.t)}">${i + 1}</button>`).join('')}<input type="range" id="tiempo" aria-label="Posición del video" min="0" max="21" step="0.05" value="${ui.t}"></div><div class="f sep"><button data-a="play" id="play">${ui.play ? 'Pausar' : 'Reproducir'}</button><b id="reloj" style="font-variant-numeric:tabular-nums"></b></div>
    <form data-f="coment" class="f"><input id="nuevoc" name="txt" class="crece" style="width:auto" placeholder="Escribe un comentario en este segundo" aria-label="Comentario" required><button>Comentar</button></form></div>
    <div class="v">${listo ? `<div class="ok"><b>El video está listo.</b> Versión ${v.version}.</div><button data-a="version">Guardar como versión ${v.version + 1}</button>` : `<button class="p" data-a="todo" style="min-height:54px;font-size:17px">Arreglar el video con un clic</button>`}
    <div class="v" style="gap:6px">${[['sync', 'Sincronizar el micrófono', v.sync ? `Corregido: ${nf(Math.abs(v.sync.ms))} ms de ${v.sync.ms < 0 ? 'adelanto' : 'retraso'}` : 'El sonido y la imagen no empiezan a la vez'], ['corte', 'Quitar las pausas', v.corte ? `${nf(cortes().reduce((a, [x, y]) => a + y - x, 0), 1)} segundos menos` : 'Corta los silencios de más de medio segundo'], ['subs', 'Poner subtítulos', 'Palabra por palabra, con el color de la marca'], ['vertical', 'Pasar a vertical', 'Para reels y TikTok']].map(([k, t, d]) => `<label class="c"><input type="checkbox" id="ck-${k}" data-v="${k}" ${v[k] ? 'checked' : ''}><span><b>${t}</b><br><small>${d}</small></span></label>`).join('')}</div>
    <h2 style="margin-top:10px">Comentarios</h2><ul class="lista">${v.coment.map((x, i) => `<li class="f sep"><div class="crece"><button class="t" style="padding:0 6px 0 0;min-height:32px" data-a="saltar" data-id="${x.t}">${tc(x.t)}</button><span ${x.ok ? 'class="sub"' : ''}>${e(x.txt)}</span></div><button class="t" data-a="resolver" data-id="${i}">${x.ok ? 'Reabrir' : 'Listo'}</button></li>`).join('')}</ul></div></div>
    <section><details id="ondas" ${ui.ondas ? 'open' : ''}><summary>Cómo encuentra el desfase del audio</summary><div class="v"><p>Compara la forma de los dos sonidos y busca dónde encajan mejor. Mueve los controles y vuelve a probar: el cálculo es real.</p><div><small>Cámara</small><canvas id="o1" class="onda"></canvas><small>Micrófono${v.sync ? ', ya alineado' : ''}</small><canvas id="o2" class="onda"></canvas>${v.sync ? `<small>Coincidencia; el pico es la respuesta: ${nf(v.sync.ms)} ms, con ${nf(v.sync.confianza * 100)} % de parecido</small><canvas id="o3" class="onda"></canvas>` : ''}</div><div class="g2"><label>Desfase simulado: ${nf(v.desfase)} ms<input type="range" id="desf" data-v="desfase" min="-3000" max="3000" step="10" value="${v.desfase}"></label><label>Ruido de fondo: ${nf(v.ruido * 100)} %<input type="range" id="ruido" data-v="ruido" min="0.05" max="0.8" step="0.05" value="${v.ruido}"></label></div>${v.sync ? '' : '<div><button data-a="sync">Encontrar el desfase</button></div>'}</div></details></section>`;
  },
  correos() {
    const c = C(), env = S.correos.filter(x => x.c === c.id);
    return top_('Correos', `Escribe a los contactos de ${e(c.nombre)}.`) + `<div class="g2"><form data-f="correo" class="v"><label>¿A quién?<select name="seg" id="seg">${segs().map(([k, n]) => `<option value="${k}">${k} (${nf(n)} personas)</option>`).join('')}</select></label><label>Asunto<input name="asunto" id="asunto" required maxlength="80" value="${e(mios('programado')[0]?.titulo || 'Novedades del mes')}"></label><label>Mensaje<textarea name="cuerpo" id="cuerpo" required>${e(S.copys[c.id])}</textarea></label><div><button class="p">Enviar correo</button></div><small>El envío y sus resultados son simulados.</small></form><div class="v"><h2>${env.length ? 'Resultados' : 'Aquí verás quién lo abrió'}</h2>${env.slice(0, 3).map(x => `<div class="idea"><h3>${e(x.asunto)}</h3>${barra('Recibieron', nf(x.ent), 100)}${barra('Abrieron', `${nf(x.ab)} (${nf(x.ab / x.ent * 100)} %)`, x.ab / x.ent * 100)}${barra('Hicieron clic', `${nf(x.cl)} (${nf(x.cl / x.ent * 100)} %)`, x.cl / x.ent * 100)}</div>`).join('') || '<p class="sub">Aún no has enviado correos de este cliente.</p>'}</div></div>`;
  },
  resultados() {
    const c = C(), k = kpi(c.id), pub = mios('publicado').sort((a, b) => b.m.alcance - a.m.alcance), f = L.promedioPor(pub, 'formato', 'alcance'), s = S.semanas[c.id], dif = (s[11] / s[7] - 1) * 100;
    return top_(`${e(c.nombre)} llegó a ${Math.abs(dif) < 1 ? 'la misma gente' : `${nf(Math.abs(dif))} % ${dif > 0 ? 'más' : 'menos'} personas`}`, 'Esta semana, comparada con la de hace un mes.', '<button data-a="informe">Informe para el cliente</button>') +
    `<svg class="chart" id="lin" role="img" aria-label="Personas alcanzadas por semana, últimas doce semanas"></svg><section class="g3">${k.map(x => `<div class="v" style="gap:6px"><span class="num">${nf(x.v)}</span>${barra(x.n, nf(x.pct * 100) + ' % de la meta', x.pct * 100, x.pct < .6)}</div>`).join('')}</section>
    <section><h2>Qué hacer ahora</h2><div class="g3">${hallazgos().map((h, i) => `<div class="idea"><div><h3>${e(h.t)}</h3><p style="margin-top:6px">${e(h.d)}</p></div><button data-a="decidir" data-id="${i}">Crear ${h.formato.toLowerCase()}</button></div>`).join('')}</div><p class="sub" style="margin-top:10px">Sale de reglas sobre tus publicaciones. En el sistema final lo redacta la IA.</p></section>
    <section class="g2 ga"><div><h2>Lo que más funcionó</h2><table class="stack"><thead><tr><th>Publicación</th><th class="n">Alcance</th><th class="n">Guardados</th><th class="n">Vieron el video</th></tr></thead><tbody>${pub.map(p => `<tr><td data-l="Publicación"><span>${e(p.titulo)}<br><small>${p.formato}</small></span></td><td class="n" data-l="Alcance">${nf(p.m.alcance)}</td><td class="n" data-l="Guardados">${nf(p.m.guardados)}</td><td class="n" data-l="Vieron el video">${p.m.retencion ? p.m.retencion + ' %' : 'No es video'}</td></tr>`).join('')}</tbody></table></div><div class="v"><h2>Personas por formato</h2>${f.map(x => barra(x.k, nf(x.v), x.v / f[0].v * 100)).join('')}</div></section>`;
  },
  cobros() {
    const pend = S.docs.filter(d => d.estado === 'pendiente'), fis = S.docs.filter(d => d.tipo !== 'Proforma').sort((a, b) => a.fecha.localeCompare(b.fecha) || +a.id.slice(1) - +b.id.slice(1)), sum = k => fis.reduce((a, d) => a + d.calc[k], 0), COL = [['Base', 'base'], ['IVA', 'iva'], ['IVA retenido', 'retenIva'], ['Total', 'total']];
    return top_(pend.length ? `Te deben ${bs(pend.reduce((a, d) => a + d.calc.aPagar, 0))}` : 'Nadie te debe', `${pend.length} ${pend.length === 1 ? 'documento' : 'documentos'} por cobrar entre todos tus clientes.`, '<button class="p" data-a="cobro">Nuevo cobro</button>') + seg('pes', [['docs', 'Documentos'], ['libro', 'Libro de ventas']], ui.cobro) +
    (ui.cobro === 'docs' ? `<div style="margin-top:14px">${S.docs.map(d => `<div class="tarea">${avatar(C(d.c), 44)}<div><h3>${d.tipo} ${d.num} · ${bs(d.calc.aPagar)}</h3><small>${e(C(d.c).nombre)}. ${e(d.concepto)}.</small> <span class="et ${vencida(d) || d.estado === 'anulada' ? 'mal' : ''}">${vencida(d) ? `Vencida hace ${diasDesde(d.vence)} días` : { pendiente: 'Vence ' + fch(d.vence), cobrada: 'Pagada', anulada: 'Anulada', emitida: 'Emitida' }[d.estado]}</span></div><div class="f" style="grid-column:-2">${d.estado === 'pendiente' ? `<button data-a="cobrar" data-id="${d.id}">Registrar pago</button>` : ''}${d.tipo === 'Proforma' ? `<button data-a="fiscal" data-id="${d.id}">Hacer factura</button>` : ''}<button class="t" data-a="verdoc" data-id="${d.id}">Ver</button></div></div>`).join('')}</div>`
    : `<p class="sub" style="margin:14px 0">Facturas y notas de crédito de todos los clientes, en bolívares.</p><table class="stack"><thead><tr><th>Fecha</th><th>Documento</th><th>N.º de control</th>${COL.map(x => `<th class="n">${x[0]}</th>`).join('')}</tr></thead><tbody>${fis.map(d => `<tr><td data-l="Fecha">${fch(d.fecha)}</td><td data-l="Documento"><span>${d.num}<br><small>${e(C(d.c).nombre)}</small></span></td><td data-l="N.º de control">${e(d.control)}</td>${COL.map(([l, k]) => `<td class="n" data-l="${l}">${nf(d.calc[k] / 100, 2)}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><td data-l="Totales"></td><td></td><td></td>${COL.map(([l, k]) => `<td class="n" data-l="${l}">${nf(sum(k) / 100, 2)}</td>`).join('')}</tr></tfoot></table>`);
  },
  cliente() {
    const c = C(), h = saludDe(c.id), u = upsell(c.id);
    return `<div class="cab"><div class="f" style="gap:16px">${avatar(c, 68)}<div><h1>${e(c.nombre)}</h1><p>${e(c.rubro)}. Plan ${c.plan}, ${usd(c.usd)} al mes.</p></div></div></div>
    <div class="g3"><div class="v"><h2>Relación: ${h.nivel.toLowerCase()}, ${h.total} de 100</h2>${h.factores.map(f => barra(f.nombre, `${f.puntos} de ${f.peso}`, f.puntos / f.peso * 100, f.puntos / f.peso < .5)).join('')}</div><div class="idea"><div><small>Siguiente paso</small><h2 style="margin:4px 0 8px">${u.t}</h2><p>${u.d}</p>${u.usd ? `<p class="num" style="margin-top:10px">${usd(u.usd)}</p><small>al mes</small>` : ''}</div>${u.usd ? '<button data-a="upsell">Preparar el cobro</button>' : vencidas(c.id).length ? '<button data-a="irCobros">Ver la factura</button>' : ''}</div>
    <div class="v"><h2>Conversaciones</h2><form data-f="minuta" class="v"><textarea id="minuta" name="txt" style="min-height:80px" aria-label="Conversación nueva" placeholder="¿Qué acordaron?" required></textarea><div><button>Anotar</button></div></form><ul class="lista">${S.minutas[c.id].slice(0, 3).map(([d, t]) => `<li>${e(t)}<br><small>${fch(d)}</small></li>`).join('')}</ul></div></div>
    <section class="g2 ga"><div class="v"><h2>Su marca</h2><p class="sub">El sistema usa esto para proponer ideas y avisarte si un texto no encaja.</p><label>Palabras que no se pueden usar, separadas por comas<input data-c="prohibidas" id="prohibidas" value="${e(c.prohibidas.join(', '))}"></label><label>Cómo habla<input data-c="tono" id="tono" value="${e(c.tono)}"></label><label>A quién le habla<input data-c="persona" id="persona" value="${e(c.persona)}"></label><label>Qué vende<input data-c="oferta" id="oferta" value="${e(c.oferta)}"></label><label>Con quién compite<input data-c="competidores" id="compet" value="${e(c.competidores)}"></label><div class="f"><b>Temas</b>${c.pilares.map(x => `<span class="et">${e(x)}</span>`).join('')}</div></div>
    <div><div class="v"><h2>Metas de ${mesDe()}</h2>${kpi(c.id).map(k => `<label>${k.n} (va en ${nf(k.v)})<input type="number" min="1" id="meta-${k.k}" data-meta="${k.k}" value="${k.meta}"></label>`).join('')}</div>
    <section><details><summary>Cómo se conecta cada red</summary><div class="v"><p class="sub">Vale para todos los clientes. La conexión directa necesita que la red apruebe un permiso; mientras tanto, usa un intermediario.</p>${REDES.map(x => `<label>${x}<select id="ad-${x}" data-ad="${x}">${[['webhook', 'Webhook'], ['agregadora', 'Servicio intermediario'], ['nativa', 'Directa (permiso en revisión)']].map(([k, t]) => `<option value="${k}" ${S.adaptadores[x] === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}</div></details></section></div></section>`;
  }
};
const segs = () => { const b = C().base; return [['Clientes activos', Math.round(b * .11)], ['Interesados', Math.round(b * .19)], ['Sin compra en 90 días', Math.round(b * .07)]]; };
const tc = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;
const notas = p => p.notas.map(n => `<div class="nota ${n.de === 'cliente' ? 'cl' : ''}"><b>${n.de === 'cliente' ? e(C(p.c).nombre) : 'Equipo'}</b><br>${e(n.txt)}</div>`).join('');

// ---------- Editor: una sola ventana para toda la vida de la pieza ----------
const SIG = { borrador: ['Enviar a revisión', 'Tu equipo la revisa antes que el cliente.'], revision: ['Pedir aprobación al cliente', 'Recibe un enlace; no necesita cuenta.'], cliente: ['Ver como cliente', 'Falta su respuesta.'], programado: ['Publicar ahora', ''] };
function abrirEd(p) { ui.ed = { ...structuredClone(p), orig: JSON.stringify(p) }; ui.red = p.redes[0]; pintarEd(); }
const limpio = () => { const { orig, ...p } = ui.ed; return p; }, sucio = () => ui.ed && JSON.stringify(limpio()) !== ui.ed.orig;
function pintarEd() {
  const p = ui.ed, c = C(p.c), fin = p.estado === 'publicado', i = ESTADOS.findIndex(x => x[0] === p.estado), px = proxima(p.c), foco = document.activeElement?.id, err = malas(p), op = (l, v) => l.map(x => `<option ${x === v ? 'selected' : ''}>${e(x)}</option>`).join('');
  if (!p.redes.includes(ui.red)) ui.red = p.redes[0] || 'Instagram';
  dlg(cab(p.id ? 'Publicación' : 'Nueva publicación', `<span class="f sub" style="gap:8px">${avatar(c, 28)}${e(c.nombre)}</span>`) + `<div class="db"><ol class="pasos">${ESTADOS.map(([k, t], j) => `<li class="${j < i ? 'ya' : j === i ? 'act' : ''}" ${j === i ? 'aria-current="step"' : ''}>${t}</li>`).join('')}</ol><div class="ed"><div class="v">
  ${err.map(r => `<div class="aviso f sep"><span><b>No salió en ${r}.</b> La red aún no aprueba el permiso.</span><button data-a="arreglar" data-id="${r}">Enviar por el intermediario</button></div>`).join('')}
  ${fin ? `<div class="ok"><b>Ya salió.</b> La vieron ${nf(p.m.alcance)} personas, la guardaron ${nf(p.m.guardados)} veces y dio ${nf(p.m.clics)} clics.</div>` : ''}${notas(p)}
  <fieldset ${fin ? 'disabled' : ''} class="v" style="border:0;padding:0;margin:0;gap:18px"><div class="f" role="group" aria-label="Redes">${REDES.map(r => `<button type="button" class="chip" data-a="tred" data-id="${r}" aria-pressed="${p.redes.includes(r)}"><span class="red">${sigla[r]}</span>${r}</button>`).join('')}</div>
  <label>Título<input id="e-titulo" data-e="titulo" value="${e(p.titulo)}" placeholder="¿De qué trata?"></label><label>Texto<textarea id="e-copy" data-e="copy" rows="5" placeholder="Escríbelo una vez; se adapta a cada red">${e(p.copy)}</textarea></label><div id="chk"></div>
  <div class="g2"><label>Formato<select id="e-formato" data-e="formato">${op(FORMATOS, p.formato)}</select></label><label>Tema<select id="e-pilar" data-e="pilar">${op(c.pilares, p.pilar)}</select></label><label>Día<input type="date" id="e-fecha" data-e="fecha" min="${fin ? '' : enDias(0)}" value="${p.fecha}"></label><label>Hora<input type="time" id="e-hora" data-e="hora" value="${p.hora}"></label></div>
  ${!fin && (p.fecha !== px.fecha || p.hora !== px.hora) ? `<div><button type="button" class="t" data-a="mejor">${ic('reloj', 18)}Usar la mejor hora: ${fch(px.fecha, { weekday: 'long' })} a las ${px.hora}</button></div>` : ''}
  <details ${ui.mas ? 'open' : ''} id="masop"><summary>Más opciones</summary><div class="v"><label>Texto solo para ${ui.red}<textarea id="e-red" data-red="${ui.red}">${e(textoDe(p, ui.red, c))}</textarea></label><label>Primer comentario<input id="e-primer" data-e="primer" value="${e(p.primer)}" placeholder="Sale justo después de publicar"></label><label>Enlace que mide los clics<input readonly id="e-link" value="${e(enlaceDe(p, ui.red, c))}"></label><div><button type="button" data-a="copiar" data-t="${e(enlaceDe(p, ui.red, c))}">Copiar enlace</button></div></div></details></fieldset>
  ${p.id && !fin ? '<form data-f="nota" class="f"><input id="e-nota" name="txt" class="crece" style="width:auto" placeholder="Comentario para el equipo" aria-label="Comentario para el equipo" required><button>Comentar</button></form>' : ''}
  ${p.formato === 'Carrusel' ? `<div class="v"><div class="f sep"><h3>Láminas con la marca</h3><button class="t" data-a="png">Descargar en PNG</button></div><div class="lam" id="lam"></div></div>` : ''}</div>
  <div class="v"><div class="seg" role="group" aria-label="Vista previa" style="justify-self:center">${p.redes.map(r => `<button data-a="vred" data-id="${r}" aria-pressed="${r === ui.red}">${r}</button>`).join('')}</div><div id="prev"></div></div></div></div>
  <div class="dp">${p.id && !fin ? '<button class="t" data-a="borrar">Eliminar</button>' : '<span></span>'}<div class="f"><small>${p.estado === 'programado' ? `Sale sola el ${fch(p.fecha, CORTA)} a las ${p.hora}.` : SIG[p.estado]?.[1] || ''}</small>${fin ? '<button data-a="cerrar">Cerrar</button>' : `<button data-a="cerrar">Guardar</button><button class="p" data-a="siguiente">${SIG[p.estado][0]}</button>`}</div></div>`, 1);
  refrescar(); if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
}
let lamT;
function refrescar() {
  const p = ui.ed; $('#prev').innerHTML = p.redes.length ? telefono(p, ui.red) : '<div class="aviso">Elige al menos una red.</div>';
  const v = vetadas(p); $('#chk').innerHTML = v.length ? `<div class="aviso">${e(C(p.c).nombre)} no permite decir <b>«${e(v.join('», «'))}»</b>. Cámbialo para continuar.</div>` : '';
  clearTimeout(lamT); if ($('#lam')) lamT = setTimeout(() => laminas(p), $('#lam').children.length ? 400 : 0);
}
// Guarda lo escrito. Devuelve la pieza, o null si no se puede.
function guardarEd(callado) {
  const p = limpio(), viejo = P(p.id);
  if (!p.titulo.trim()) { avisar('Ponle un título.'); return null; } if (!p.redes.length) { avisar('Elige al menos una red.'); return null; } if (!p.fecha || !p.hora) { avisar('Falta el día o la hora.'); return null; }
  if (!sucio() && viejo) return viejo;
  const cambia = viejo && viejo.estado !== 'borrador' && ['titulo', 'copy', 'formato'].some(k => viejo[k] !== p[k]) || viejo && JSON.stringify(viejo.textos) !== JSON.stringify(p.textos) && viejo.estado !== 'borrador';
  hacer(callado ? '' : cambia ? 'Guardada. Como cambió el contenido, vuelve a borrador.' : 'Guardada', () => { if (cambia) p.estado = 'borrador'; if (viejo) Object.assign(viejo, p); else { p.id = 'p' + (Math.max(...S.posts.map(q => +q.id.slice(1))) + 1); S.posts.push(p); } });
  const q = P(p.id); ui.ed = { ...structuredClone(q), orig: JSON.stringify(q) }; ui.devuelta = cambia; return q;
}
const nuevaPieza = x => ({ id: '', c: S.cliente, ...proxima(S.cliente), formato: 'Imagen', pilar: C().pilares[0], titulo: '', estado: 'borrador', copy: '', redes: ['Instagram', 'Facebook'], primer: '', envios: {}, textos: {}, notas: [], m: null, ...x });
function crear(x) { const p = nuevaPieza({ copy: S.copys[S.cliente], redes: x.formato === 'Reel' ? ['Instagram', 'TikTok', 'YouTube'] : ['Instagram', 'Facebook'], ...x }); p.id = 'p' + (Math.max(...S.posts.map(q => +q.id.slice(1))) + 1); S.posts.push(p); return p; }
function publicar(id) {
  let f = [];
  hacer('', () => { const p = P(id); p.redes.forEach(r => { if (p.envios[r] !== 'ok') p.envios[r] = S.adaptadores[r] === 'nativa' ? 'error' : 'ok'; }); f = malas(p);
    if (f.length) emitir(`«${p.titulo}» no salió en ${f.join(', ')}`, '', p.c);
    else { p.estado = 'publicado'; p.fecha = enDias(0); p.m = metricas(C(p.c), p.formato, +p.id.slice(1) + 7); S.semanas[p.c][11] += p.m.alcance; emitir(`Salió «${p.titulo}» y ya tiene métricas`, 'publicado', p.c); } });
  abrirEd(P(id)); avisar(f.length ? `Salió en las demás redes. Falta ${f.join(', ')}.` : 'Publicada (simulado). Los números ya están en Resultados.', true);
}

// ---------- Cobros ----------
function filas(k, d, corto) {
  const l = [['Servicio', k.base], [d.exento ? 'IVA, exento' : 'IVA 16 %', k.iva], ...(k.igtf || !corto ? [[`IGTF 3 % sobre ${bs(k.enDivisas)} en divisas`, k.igtf]] : [])], r = [['Te retienen de IVA', -k.retenIva], ['Te retienen de ISLR', -k.retenIslr]].filter(x => x[1]);
  return `<table><tbody>${l.map(([a, v]) => `<tr><td>${a}</td><td class="n">${bs(v)}</td></tr>`).join('')}<tr class="tot"><td>Paga el cliente</td><td class="n">${bs(k.aPagar)}</td></tr>${r.map(([a, v]) => `<tr><td>${a}</td><td class="n">${bs(v)}</td></tr>`).join('')}${r.length ? `<tr><td><b>Recibes</b></td><td class="n"><b>${bs(k.neto)}</b></td></tr>` : ''}</tbody></table><small>Equivale a ${usd(k.aPagar / 100 / d.tasa)}, a ${nf(d.tasa, 2)} Bs. por dólar.</small>`;
}
const facDe = (c, x) => ({ c: c.id, concepto: `Plan ${c.plan}, ${mesDe()}`, usd: c.usd, exento: false, pct: 0, ret: c.reten, islr: c.islr, ...x });
const calcF = () => { const f = ui.fac; return L.calcularDocumento({ usdCent: Math.round(f.usd * 100), tasa: S.tasa, exento: !!f.exento, pctDivisas: +f.pct, esSPE: S.esSPE, retIva: +f.ret, islr: +f.islr }); };
function previa() { const el = $('#previa'); if (!el) return; let ok = true; try { el.innerHTML = filas(calcF(), { exento: ui.fac.exento, tasa: S.tasa }); } catch (x) { ok = false; el.innerHTML = `<div class="aviso">${e(x.message)}</div>`; } $('#b-crear').disabled = !ok; $('#resumen').textContent = `${ui.fac.exento ? 'sin IVA' : 'IVA 16 %'}, retención ${+ui.fac.ret ? ui.fac.ret + ' %' : 'ninguna'}, ISLR ${ui.fac.islr} %`; }
function pintarCobro() {
  const F = ui.fac;
  dlg(cab('Nuevo cobro') + `<div class="db ed"><div class="v" style="gap:18px"><label>¿A quién le cobras?<select id="f-c" data-fac="c">${S.clientes.map(c => `<option value="${c.id}" ${c.id === F.c ? 'selected' : ''}>${e(c.nombre)}</option>`).join('')}</select></label><label>¿Por qué?<input id="f-concepto" data-fac="concepto" value="${e(F.concepto)}"></label><label>¿Cuánto, en dólares?<input id="f-usd" type="number" min="1" step="0.01" data-fac="usd" value="${F.usd}"></label>
  <div class="v" style="gap:8px"><b style="font-size:15px">¿Cómo te paga?</b>${seg('pct', [['0', 'En bolívares'], ['50', 'Mitad y mitad'], ['100', 'En divisas']], String(F.pct))}<label>Parte en divisas: ${F.pct} %<input id="f-pct" type="range" min="0" max="100" step="5" data-fac="pct" value="${F.pct}"></label></div>
  <label>Tasa BCV de hoy (400 es un ejemplo)<input id="f-tasa" type="number" min="0.0001" step="0.0001" data-g="tasa" value="${S.tasa}"></label>
  <details id="imp" ${ui.imp ? 'open' : ''}><summary>Impuestos: <span id="resumen" style="font-weight:400"></span></summary><div class="v"><label>IVA<select id="f-ex" data-fac="exento"><option value="">16 %</option><option value="1" ${F.exento ? 'selected' : ''}>Exento</option></select></label><label>El cliente retiene del IVA<select id="f-ret" data-fac="ret">${[[0, 'Nada'], [75, '75 %'], [100, '100 %']].map(([v, t]) => `<option value="${v}" ${F.ret == v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label>El cliente retiene de ISLR, en %<input id="f-islr" type="number" min="0" max="34" step="0.1" data-fac="islr" value="${F.islr}"></label><label class="c"><input type="checkbox" id="f-spe" data-g="esSPE" ${S.esSPE ? 'checked' : ''}>Mi agencia es sujeto pasivo especial y cobra IGTF</label></div></details></div><div class="recibo" id="previa"></div></div>
  <div class="dp"><small>La tasa queda fija en el documento.</small><button class="p" id="b-crear" data-a="proforma">Crear proforma</button></div>`, 1); previa();
}

// ---------- Video y láminas ----------
let tomaCache = {};
function toma() { const v = vid(), k = [S.cliente, v.desfase, v.ruido].join(); if (tomaCache.k !== k) tomaCache = { k, ...L.tomas(S.guion[S.cliente], 21, v.desfase, v.ruido, v.semilla) }; return tomaCache; }
const cortes = () => L.silencios(toma().mic);
function lienzo(c) { const w = c.clientWidth, h = c.clientHeight, d = devicePixelRatio || 1; c.width = w * d; c.height = h * d; const x = c.getContext('2d'); x.scale(d, d); return [x, w, h]; }
function ondas() {
  if (!$('#o1')?.clientWidth) return;
  const v = vid(), t = toma(), tinta = getComputedStyle(document.body).color, pinta = (id, a, lag, col) => { const [x, w, h] = lienzo($(id)); x.fillStyle = col; const n = a.length, bars = Math.floor(w / 3); for (let i = 0; i < bars; i++) { const j = Math.floor(i / bars * n), k = Math.floor((i + 1) / bars * n); let m = 0; for (let q = j; q < k; q++) m = Math.max(m, a[q - lag] || 0); x.fillRect(i * 3, h / 2 - m * h * .45, 2, Math.max(1, m * h * .9)); } if (id === '#o2' && v.corte) { x.fillStyle = '#b3261e44'; cortes().forEach(([p, q]) => x.fillRect((p * 100 + lag) / n * w, 0, (q - p) * 100 / n * w, h)); } };
  pinta('#o1', t.cam, 0, tinta); pinta('#o2', t.mic, v.sync ? v.sync.ms / 10 : 0, '#00a07f');
  if ($('#o3')) { const { curva } = L.correlar(t.cam, t.mic), [x, w, h] = lienzo($('#o3')), mx = Math.max(...curva), mn = Math.min(...curva); x.strokeStyle = '#00a07f'; x.lineWidth = 2; x.beginPath(); curva.forEach((r, i) => x.lineTo(i / curva.length * w, h - 5 - (r - mn) / (mx - mn) * (h - 12))); x.stroke(); }
}
function cine() {
  const c = $('#cine'); if (!c) return;
  const v = vid(), m = C(), t = ui.t, ver = v.vertical, W = ver ? 540 : 960, H = ver ? 960 : 540;
  c.width = W; c.height = H; c.style.cssText = ver ? 'width:auto;height:460px;border-radius:10px' : 'width:100%;border-radius:6px';
  const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, m.claro); g.addColorStop(1, '#fff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = m.color; x.globalAlpha = .16; x.beginPath(); x.arc(W * .72, H * .3, ver ? 230 : 210, 0, 7); x.fill(); x.globalAlpha = 1;
  const px = ver ? W * .42 : W * .3, py = H * (ver ? .47 : .52), k = ver ? 1.45 : 1.15, act = S.guion[S.cliente].find(([a, b]) => t >= a && t < b), boca = act ? 5 + Math.abs(Math.sin(t * 13)) * 13 : 3, me = Math.sin(t * 1.4) * 4;
  // persona
  x.save(); x.translate(px + me, py); x.scale(k, k); x.fillStyle = m.color; x.beginPath(); x.moveTo(-125, 420); x.bezierCurveTo(-120, 130, -80, 100, 0, 96); x.bezierCurveTo(80, 100, 120, 130, 125, 420); x.fill();
  x.fillStyle = '#a5653f'; x.fillRect(-22, 52, 44, 56); x.fillStyle = '#2a1710'; x.beginPath(); x.ellipse(0, -14, 78, 86, 0, 0, 7); x.fill(); x.fillStyle = '#bd7a50'; x.beginPath(); x.ellipse(0, 6, 56, 68, 0, 0, 7); x.fill(); x.fillStyle = '#2a1710'; x.beginPath(); x.ellipse(-12, -52, 60, 26, -.25, 0, 7); x.fill();
  [-22, 22].forEach(a => { x.beginPath(); x.arc(a, 0, t % 4 > 3.85 ? 1.5 : 5, 0, 7); x.fill(); }); x.fillStyle = '#6d2320'; x.beginPath(); x.ellipse(0, 38, 17, boca, 0, 0, 7); x.fill(); x.restore();
  dibujo(x, m.dibujo, ver ? W * .76 : W * .7, H * (ver ? .66 : .5), ver ? 1.7 : 2.3, m.color, m.claro);
  if (v.subs && act) { const w = act[2].split(' '), i = Math.min(w.length - 1, Math.floor((t - act[0]) / (act[1] - act[0]) * w.length)); let z = ver ? 50 : 46; x.font = `700 ${z}px "Inter Tight",sans-serif`; const lin = [[]]; w.forEach((p, j) => { const l = lin.at(-1); if (l.length && x.measureText([...l.map(q => q[0]), p].join(' ')).width > W * .84) lin.push([[p, j]]); else l.push([p, j]); }); x.textBaseline = 'middle'; lin.forEach((l, n) => { const an = x.measureText(l.map(q => q[0]).join(' ')).width, y = H * .86 + (n - lin.length + 1) * z * 1.25; let q = (W - an) / 2; x.fillStyle = '#10201c'; x.beginPath(); x.roundRect(q - 18, y - z * .65, an + 36, z * 1.3, 10); x.fill(); l.forEach(([p, j]) => { x.fillStyle = j === i ? m.claro : j < i ? '#fff' : '#ffffff88'; x.fillText(p, q, y); q += x.measureText(p + ' ').width; }); }); }
  $('#reloj').textContent = `${tc(t)} de ${tc(ui.dur)}`; const s = $('#tiempo'); if (document.activeElement !== s || ui.play) s.value = t;
}
let ult = 0;
function paso(h) {
  if (!ui.play || !$('#cine')) { ui.play = false; return; }
  ui.t += Math.min(.1, (h - ult) / 1000); ult = h;
  if (vid().corte) { const k = cortes().find(([a, b]) => ui.t > a + .08 && ui.t < b - .08); if (k) ui.t = k[1] - .08; }
  if (ui.t >= ui.dur - .02) { ui.t = 0; ui.play = false; $('#play').textContent = 'Reproducir'; }
  cine(); requestAnimationFrame(paso);
}
function laminas(p) {
  const cont = $('#lam'); if (!cont || !p) return; const m = C(p.c); cont.innerHTML = '';
  const fr = (p.copy.match(/[^.!?]+[.!?]*/g) || []).map(s => s.trim()).filter(Boolean).slice(0, 4), tx = [p.titulo || 'Título', ...fr, m.nombre];
  tx.forEach((s, i) => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; c.role = 'img'; c.ariaLabel = `Lámina ${i + 1}: ${s}`; const x = c.getContext('2d'), osc = i % 2 === 0, fin = i === tx.length - 1; x.fillStyle = osc || fin ? m.color : m.claro; x.fillRect(0, 0, 1080, 1350);
    const cl = osc || fin; x.fillStyle = cl ? '#ffffff22' : m.color + '22'; x.beginPath(); x.arc(i % 2 ? 160 : 920, 1130, 360, 0, 7); x.fill(); if (!i || fin) { x.fillStyle = m.claro; x.beginPath(); x.arc(760, 960, 260, 0, 7); x.fill(); dibujo(x, m.dibujo, 750, 975, 3.1, m.color, m.claro); }
    x.fillStyle = cl ? '#fff' : '#10201c'; const z = i && !fin ? 84 : 112; x.font = `700 ${z}px "Inter Tight",sans-serif`; let l = '', y = 210; s.split(' ').forEach(w => { if (x.measureText(l + w).width > 880) { x.fillText(l, 90, y); y += z * 1.12; l = ''; } l += w + ' '; }); x.fillText(l, 90, y);
    x.font = '600 38px Inter,sans-serif'; x.fillText(fin ? m.web : `${i + 1} de ${tx.length}`, 90, 1270); cont.append(c); });
}
function linea() {
  const el = $('#lin'); if (!el) return; const s = S.semanas[S.cliente], W = el.clientWidth, H = 260, meta = C().metas.alcance / 4, mx = Math.max(...s, meta) * 1.16, X0 = 4, xx = i => X0 + i / 11 * (W - 70), y = v => H - 30 - v / mx * (H - 44), pts = s.map((v, i) => `${xx(i)},${y(v)}`).join(' ');
  el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  el.innerHTML = `<polygon points="${xx(0)},${H - 30} ${pts} ${xx(11)},${H - 30}" fill="var(--sur)"/><line x1="0" x2="${W}" y1="${y(meta)}" y2="${y(meta)}" stroke="var(--ink)" stroke-dasharray="5 5"/><text x="4" y="${y(meta) - 8}" style="fill:var(--ink)">Meta semanal: ${nf(meta)}</text><polyline points="${pts}" fill="none" stroke="var(--barra)" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${xx(11)}" cy="${y(s[11])}" r="6" fill="var(--barra)"/><text x="${xx(11) + 12}" y="${y(s[11]) + (Math.abs(y(s[11]) - y(meta)) < 14 ? 20 : 5)}" style="fill:var(--ink);font-weight:700;font-size:15px">${nf(s[11])}</text><text x="4" y="${H - 8}">Hace 11 semanas</text><text x="${xx(11)}" y="${H - 8}" text-anchor="end">Esta semana</text>` + s.map((v, i) => `<rect x="${xx(i) - 14}" y="0" width="28" height="${H}" fill="transparent"><title>${i === 11 ? 'Esta semana' : `Hace ${11 - i} semanas`}: ${nf(v)}</title></rect>`).join('');
}
// ---------- Pintar ----------
const ruta = () => V[location.hash.slice(1)] ? location.hash.slice(1) : 'hoy';
function pintar() {
  const r = ruta(), foco = document.activeElement?.id, n = tareas().length, global = ['hoy', 'cobros'].includes(r);
  $('#b-nueva').innerHTML = ic('suma') + 'Crear publicación';
  $('#menu').innerHTML = MENU.map(([k, t]) => `<a href="#${k}" ${k === r ? 'aria-current="page"' : ''}>${ic(k)}${t}${k === 'hoy' && n ? `<b aria-label="${n} pendientes">${n}</b>` : ''}</a>`).join('');
  $('#marcas').innerHTML = S.clientes.map(c => `<button data-a="cambiar" data-id="${c.id}" aria-pressed="${!global && c.id === S.cliente}">${avatar(c, 32)}${e(c.nombre)}</button>`).join('');
  $('#movil').innerHTML = global ? `<a class="logo crece" style="padding:0" href="#hoy">Agency Social OS</a><button class="p" data-a="nueva">${ic('suma', 18)}Crear</button>` : `${avatar(C(), 36)}<select id="sel-c" aria-label="Cliente">${S.clientes.map(c => `<option value="${c.id}" ${c.id === S.cliente ? 'selected' : ''}>${e(c.nombre)}</option>`).join('')}</select><button class="p" data-a="nueva">${ic('suma', 18)}Crear</button>`;
  $('#abajo').innerHTML = [...['hoy', 'calendario', 'resultados', 'cobros'].map(k => `<a href="#${k}" ${k === r ? 'aria-current="page"' : ''}>${ic(k)}${MENU.find(m => m[0] === k)[1]}</a>`), `<button data-a="mas" ${['videos', 'correos', 'cliente'].includes(r) ? 'aria-current="true"' : ''}>${ic('mas')}Más</button>`].join('');
  $('#app').innerHTML = V[r]();
  ondas(); cine(); linea(); if (foco) document.getElementById(foco)?.focus({ preventScroll: true });
}
const ir = h => { if (location.hash === '#' + h) pintar(); else location.hash = h; };
function sincronizar() { const t = toma(), { ms, confianza } = L.correlar(t.cam, t.mic); vid().sync = { ms, confianza }; emitir('Se sincronizó el audio de un video', 'sync'); }
const irA = (id, h) => { S.cliente = id; ui.t = 0; ui.play = false; guardar(); ir(h); };

// ---------- Acciones ----------
const A = {
  cerrar() { if (ui.ed) { if (sucio() && (ui.ed.titulo.trim() || ui.ed.id)) { if (!guardarEd()) return; } ui.ed = null; } cerrarDlg(); },
  deshacer() { if (!atras.length) return; S = JSON.parse(atras.pop()); guardar(); ui.ed = null; cerrarDlg(); pintar(); avisar('Cambio deshecho'); },
  reiniciar() { dlg(cab('¿Empezar de cero?') + '<div class="db v"><p>Se borran tus cambios y vuelven los datos de ejemplo.</p><div><button class="p" data-a="reiniciarSi">Reiniciar</button></div></div>'); },
  reiniciarSi() { cerrarDlg(); ui.fac = null; ui.t = 0; hacer('Demo reiniciada', () => { S = datosIniciales(); }); },
  mas() { dlg(cab('Más') + `<div class="db v">${['videos', 'correos', 'cliente'].map(k => `<button style="justify-content:start;min-height:54px" data-a="irMenu" data-id="${k}">${ic(k)}${MENU.find(m => m[0] === k)[1]}</button>`).join('')}<small>Demo con datos inventados. Nada se publica ni se factura de verdad.</small><div><button class="t" data-a="reiniciar">Reiniciar la demo</button></div></div>`); },
  irMenu(k) { cerrarDlg(); ir(k); }, irCliente: id => irA(id, 'cliente'), irVideo: id => irA(id, 'videos'), irCobros() { ui.cobro = 'docs'; ir('cobros'); },
  cambiar(id) { irA(id, ['hoy', 'cobros'].includes(ruta()) ? 'calendario' : ruta()); },
  sinGuia() { hacer('Guía oculta', () => S.sinGuia = true); }, todas() { ui.todas = true; pintar(); },
  guia(k) {
    if (k === 'cliente') { const p = S.posts.filter(x => x.estado === 'cliente').sort(orden)[0]; p ? A.magico(p.id) : avisar('No hay piezas esperando al cliente. Envía una desde el calendario.'); }
    if (k === 'publicado') { const p = S.posts.filter(x => x.estado === 'programado').sort(orden)[0]; p ? A.editar(p.id) : avisar('Primero aprueba una publicación.'); }
    if (k === 'sync') ir('videos'); if (k === 'decision') ir('resultados'); if (k === 'proforma') { ir('cobros'); A.cobro(); }
    if (k === 'fiscal') { const d = S.docs.find(x => x.tipo === 'Proforma'); if (d) { ir('cobros'); A.fiscal(d.id); } else avisar('Primero crea un cobro, en el paso 5.'); }
  },
  vista(k) { ui.vista = k; pintar(); }, mover(n) { ui.sem = +n ? ui.sem + +n : 0; pintar(); }, pes(k) { ui.cobro = k; pintar(); },
  nueva(_, b) { abrirEd(nuevaPieza(b.dataset.f ? { fecha: b.dataset.f, hora: b.dataset.h } : {})); },
  editar(id) { const p = P(id); S.cliente = p.c; guardar(); pintar(); abrirEd(p); },
  tred(r) { const l = ui.ed.redes; ui.ed.redes = l.includes(r) ? l.filter(x => x !== r) : REDES.filter(x => l.includes(x) || x === r); if (ui.ed.redes.includes(r)) ui.red = r; pintarEd(); },
  vred(r) { ui.red = r; pintarEd(); }, mejor() { Object.assign(ui.ed, proxima(ui.ed.c)); pintarEd(); },
  borrar() { const id = ui.ed.id; ui.ed = null; cerrarDlg(); hacer('Publicación eliminada', () => S.posts = S.posts.filter(p => p.id !== id)); },
  siguiente() {
    const v = vetadas(ui.ed); if (v.length) return avisar(`Cambia «${v.join('», «')}» para continuar.`); if (!ui.ed.copy.trim()) return avisar('Escribe el texto de la publicación.');
    ui.devuelta = false; const p = guardarEd(true); if (!p) return; if (ui.devuelta) { pintarEd(); return avisar('El contenido cambió, así que vuelve a borrador.', true); }
    if (p.estado === 'cliente') return A.magico(p.id); if (p.estado === 'programado') return publicar(p.id);
    const a = p.estado; hacer(a === 'borrador' ? 'En revisión. Se avisó al equipo (simulado).' : 'Enlace enviado al cliente (simulado).', () => { const q = P(p.id); q.estado = a === 'borrador' ? 'revision' : 'cliente'; emitir(a === 'borrador' ? `«${q.titulo}» pasó a revisión` : `Se pidió la aprobación de «${q.titulo}»`, '', q.c); }); abrirEd(P(p.id));
  },
  arreglar(r) { hacer('', () => { S.adaptadores[r] = 'agregadora'; }); publicar(ui.ed.id); },
  magico(id) { ui.ed = null; const p = P(id), c = C(p.c), l = S.posts.filter(x => x.c === p.c && x.estado === 'cliente').sort(orden); S.cliente = p.c;
    dlg(`<div class="marca" style="background:${c.color}">${avatar(c, 44)}<div><h2>${e(c.nombre)}</h2>Esto ve tu cliente al abrir el enlace, sin cuenta</div><button class="i" data-a="cerrar" aria-label="Cerrar">${ic('x')}</button></div><div class="db ed"><div>${telefono(p, p.redes[0])}</div><div class="v"><small>Publicación ${l.indexOf(p) + 1} de ${l.length}</small><h2>${e(p.titulo)}</h2><p>Sale el ${fch(p.fecha, LARGA)} a las ${p.hora}, en ${p.redes.join(', ')}.</p>${notas(p)}<button class="p" style="min-height:56px;font-size:18px" data-a="aprobar" data-id="${id}">${ic('ok')}Aprobar</button><form data-f="cambios" data-id="${id}" class="v"><label>¿Quieres cambiar algo?<textarea id="m-nota" name="nota" style="min-height:84px" required placeholder="Escribe qué cambiarías"></textarea></label><div><button>Pedir el cambio</button></div></form></div></div>`, 1); },
  aprobar(id) { const c = P(id).c; hacer('Aprobada. Queda programada.', () => { const p = P(id); p.estado = 'programado'; emitir(`El cliente aprobó «${p.titulo}»`, 'cliente', p.c); }); const s = S.posts.filter(x => x.c === c && x.estado === 'cliente').sort(orden)[0]; if (s) A.magico(s.id); else cerrarDlg(); avisar(s ? 'Aprobada. Falta esta.' : 'Todo aprobado y programado.', true); },
  plan() { dlg(cab('Llenar el mes con ideas') + `<form data-f="plan" class="db v" style="gap:18px"><p>Reparte los temas de ${e(C().nombre)} en cuatro semanas, a su mejor hora. Quedan como borradores.</p><label>¿Cuántas por semana?<select name="n" id="pl-n"><option>1</option><option selected>2</option><option>3</option></select></label><label>¿Qué buscas?<select name="obj" id="pl-o"><option value="Reel">Que más gente vea la marca</option><option value="Carrusel">Que la gente guarde el contenido</option></select></label><div><button class="p">Crear borradores</button></div><small>En la demo las ideas salen de una lista. En el sistema final las propone la IA.</small></form>`); },
  sync() { ui.ondas = true; hacer('Audio sincronizado', sincronizar); },
  todo() { hacer('Video listo', () => { sincronizar(); Object.assign(vid(), { corte: true, subs: true, vertical: true }); }); },
  version() { hacer('Versión guardada', () => { vid().version++; emitir(`Video listo, versión ${vid().version}`); }); },
  play() { ui.play = !ui.play; $('#play').textContent = ui.play ? 'Pausar' : 'Reproducir'; if (ui.play) { ult = performance.now(); requestAnimationFrame(paso); } },
  saltar(t) { ui.t = +t; cine(); }, resolver(i) { hacer('', () => { const x = vid().coment[i]; x.ok = !x.ok; }); },
  png() { const n = L.slug(ui.ed.titulo) || 'lamina'; document.querySelectorAll('#lam canvas').forEach((c, i) => setTimeout(() => { const a = document.createElement('a'); a.download = `${n}-${i + 1}.png`; a.href = c.toDataURL('image/png'); a.click(); }, i * 250)); avisar('Descargando las láminas'); },
  copiar(_, b) { (navigator.clipboard?.writeText(b.dataset.t) || Promise.reject()).then(() => avisar('Copiado'), () => avisar('No se pudo copiar. Selecciona el texto a mano.')); },
  decidir(i) { const h = hallazgos()[i]; let p; hacer('', () => { p = crear({ titulo: h.titulo, formato: h.formato, pilar: h.pilar }); emitir(`Idea nueva a partir de los resultados: «${h.titulo}»`, 'decision'); }); abrirEd(p); avisar('Borrador listo para editar', true); },
  informe() { const c = C(), pub = mios('publicado').sort((a, b) => b.m.alcance - a.m.alcance).slice(0, 3); dlg(`<div class="marca" style="background:${c.color}">${avatar(c, 48)}<div><h2>${e(c.nombre)}</h2>Resultados de ${new Date().toLocaleDateString('es-VE', { month: 'long', year: 'numeric' })}</div><button class="i np" data-a="cerrar" aria-label="Cerrar">${ic('x')}</button></div><div class="db v">${kpi(c.id).map(x => barra(x.n, `${nf(x.v)} de ${nf(x.meta)}`, x.pct * 100, x.pct < .6)).join('')}<h2 style="margin-top:12px">Lo que más funcionó</h2><div class="g3" style="grid-template-columns:repeat(3,minmax(0,1fr));gap:12px">${pub.map(p => `<div>${mini(p)}<b>${nf(p.m.alcance)}</b><br><small>personas</small></div>`).join('')}</div><h2 style="margin-top:12px">El próximo mes</h2>${hallazgos().map(h => `<p><b>${e(h.t)}.</b> ${e(h.d)}</p>`).join('')}<div class="np"><button class="p" data-a="imprimir">Guardar en PDF</button></div></div>`); },
  imprimir() { window.print(); },
  cobro() { ui.fac = facDe(C()); pintarCobro(); }, upsell() { const u = upsell(S.cliente); ui.fac = facDe(C(), { concepto: u.t, usd: u.usd }); pintarCobro(); }, pct(v) { ui.fac.pct = +v; pintarCobro(); },
  proforma() { let d; const f = ui.fac; if (!f.concepto.trim()) return avisar('Escribe por qué cobras.'); if (hacer('', () => { d = { id: nid(), tipo: 'Proforma', num: sigNum('Proforma', 'PF'), control: '', via: '', c: f.c, concepto: f.concepto, fecha: enDias(0), vence: enDias(15), usd: +f.usd, tasa: S.tasa, exento: !!f.exento, estado: 'pendiente', calc: calcF() }; S.docs.unshift(d); emitir(`Se creó la proforma ${d.num}`, 'proforma', f.c); })) { cerrarDlg(); ui.cobro = 'docs'; ir('cobros'); setTimeout(() => avisar(`Proforma ${d.num} creada`, true)); } },
  verdoc(id) { const d = D(id), c = C(d.c); dlg(cab(`${d.tipo} ${d.num}`) + `<div class="db v"><div class="f" style="gap:14px">${avatar(c, 44)}<div><b>${e(c.nombre)}</b><br><small>RIF ${c.rif} · ${fch(d.fecha, { day: 'numeric', month: 'long', year: 'numeric' })}</small></div></div><p>${e(d.concepto)}</p>${d.tipo === 'Proforma' ? '' : `<div class="ok">N.º de control: ${e(d.control)}. ${e(d.via)}.${d.ref ? ` Anula ${d.ref}.` : ''}</div>`}<div class="recibo">${filas(d.calc, d)}</div><small>${d.tipo === 'Proforma' ? 'Documento interno, sin valor fiscal.' : 'Demostración, sin validez ante el SENIAT.'}</small><div class="f np"><button data-a="imprimir">Guardar en PDF</button>${d.tipo === 'Factura' && d.estado !== 'anulada' ? `<button class="t" data-a="nc" data-id="${id}">Anular con nota de crédito</button>` : ''}</div></div>`); },
  cobrar(id) { hacer('Pago registrado', () => { const d = D(id); d.estado = 'cobrada'; emitir(`Pagaron ${d.num}`, '', d.c); }); },
  fiscal(id) { const d = D(id); dlg(cab(`Hacer factura de ${d.num}`) + `<form data-f="fiscal" data-id="${id}" class="db v" style="gap:18px"><p>El número de control siempre lo da una imprenta autorizada por el SENIAT. Una vez emitida, la factura no se edita.</p><label>¿Quién da el número?<select id="via" name="via"><option value="digital">Imprenta digital, por internet (simulada)</option><option value="libre">Papel que ya viene numerado</option></select></label><label id="ctl" hidden>Número de control del papel<input name="control" id="control" pattern="\\d{2}-\\d{6,8}" placeholder="00-000103" title="Dos dígitos, guion y de seis a ocho dígitos"></label><div><button class="p">Emitir factura</button></div></form>`); },
  nc(id) { const d = D(id); dlg(cab(`¿Anular ${d.num}?`) + `<div class="db v"><p>La factura se conserva y se crea una nota de crédito por ${bs(d.calc.aPagar)}, con la misma tasa. No se puede deshacer.</p><div><button class="p" data-a="ncSi" data-id="${id}">Emitir nota de crédito</button></div></div>`); },
  ncSi(id) { cerrarDlg(); hacer('Nota de crédito emitida', () => { const d = D(id); d.estado = 'anulada'; S.docs.unshift({ ...d, id: nid(), tipo: 'Nota de crédito', num: sigNum('Nota de crédito', 'NC'), ref: d.num, control: 'Simulado', via: 'Imprenta digital (simulada)', fecha: enDias(0), estado: 'emitida', concepto: `Anula ${d.num}`, calc: L.notaCredito(d) }); emitir(`Se anuló ${d.num}`, '', d.c); }, true); }
};
const nid = () => 'd' + (Math.max(...S.docs.map(x => +x.id.slice(1))) + 1), sigNum = (tipo, pre) => pre + '-' + String(Math.max(S.serie?.[pre] || 0, ...S.docs.filter(d => d.tipo === tipo).map(d => +d.num.slice(pre.length + 1))) + 1).padStart(4, '0');
const F = {
  cambios(d, f) { const id = f.dataset.id; cerrarDlg(); hacer('Cambio pedido. La pieza vuelve a borrador.', () => { const p = P(id); p.estado = 'borrador'; p.notas.push({ de: 'cliente', txt: d.get('nota') }); emitir(`El cliente pidió cambios en «${p.titulo}»`, '', p.c); }); },
  nota(d) { const txt = d.get('txt').trim(); if (!txt || !guardarEd(true)) return; const id = ui.ed.id; hacer('', () => P(id).notas.push({ de: 'equipo', txt })); abrirEd(P(id)); },
  plan(d) { cerrarDlg(); const n = +d.get('n'), obj = d.get('obj'), c = C(), lib = []; for (let i = 0; i < 4; i++) c.pilares.forEach(p => { const t = c.ideas[p]?.[i]; if (t && !S.posts.some(x => x.titulo === t)) lib.push([p, t]); }); const tot = Math.min(n * 4, lib.length); if (!tot) return avisar('Ya usaste todas las ideas de ejemplo de esta marca.'); const mez = [obj, obj === 'Reel' ? 'Carrusel' : 'Reel', obj, 'Imagen']; ui.vista = 'mes'; hacer(`${tot} borradores creados`, () => { for (let i = 0; i < tot; i++) crear({ titulo: lib[i][1], pilar: lib[i][0], formato: mez[i % 4], fecha: enDias(3 + Math.floor(i * 7 / n)), hora: mejorDe(c.id).h }); emitir(`Plan del mes con ${tot} borradores`); }); },
  coment(d) { hacer('', () => { vid().coment.push({ t: Math.floor(ui.t), txt: d.get('txt'), ok: false }); vid().coment.sort((a, b) => a.t - b.t); }); },
  correo(d) { hacer('Correo enviado (simulado)', () => { const s = segs().find(x => x[0] === d.get('seg')), r = L.azar(S.correos.length * 31 + s[1]), ent = Math.round(s[1] * .975), ab = Math.round(ent * (.24 + r() * .18)); S.correos.unshift({ c: S.cliente, asunto: d.get('asunto'), ent, ab, cl: Math.round(ab * (.1 + r() * .12)) }); emitir(`Se envió el correo «${d.get('asunto')}»`); }); },
  minuta(d) { hacer('Conversación anotada', () => { S.minutas[S.cliente].unshift([enDias(0), d.get('txt')]); emitir('Conversación anotada'); }); },
  fiscal(d, f) { const libre = d.get('via') === 'libre', ctl = d.get('control').trim(); if (libre && S.docs.some(x => x.control === ctl)) return avisar('Ese número de control ya se usó.'); cerrarDlg(); hacer('Factura emitida (demostración)', () => { const x = D(f.dataset.id), pf = x.num; (S.serie ||= {}).PF = Math.max(S.serie.PF || 0, +pf.slice(3)); Object.assign(x, { num: sigNum('Factura', 'F'), tipo: 'Factura', via: libre ? 'Papel numerado' : 'Imprenta digital (simulada)', control: libre ? ctl : 'Simulado', fecha: enDias(0) }); emitir(`${pf} ahora es la factura ${x.num}`, 'fiscal', x.c); }, true); }
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (b) A[b.dataset.a]?.(b.dataset.id, b); });
document.addEventListener('submit', ev => { const f = ev.target.closest('[data-f]'); if (f) { ev.preventDefault(); F[f.dataset.f](new FormData(f), f); } });
document.addEventListener('toggle', ev => { const k = { ondas: 'ondas', masop: 'mas', imp: 'imp' }[ev.target.id]; if (k && ev.target.isConnected) { ui[k] = ev.target.open; if (k === 'ondas') ondas(); } }, true);
document.addEventListener('input', ev => {
  const t = ev.target, d = t.dataset;
  if (t.id === 'tiempo') { ui.t = +t.value; cine(); }
  if (d.e) { ui.ed[d.e] = t.value; refrescar(); if (d.e !== 'primer' && $('#e-red') && !ui.ed.textos[ui.red]) $('#e-red').value = textoDe(ui.ed, ui.red); }
  if (d.red) { ui.ed.textos[d.red] = t.value; refrescar(); }
  if (d.fac && d.fac !== 'c') { ui.fac[d.fac] = d.fac === 'exento' ? !!t.value : t.value; if (d.fac === 'pct') t.previousSibling.textContent = `Parte en divisas: ${t.value} %`; previa(); }
  if (d.g) { S[d.g] = t.type === 'checkbox' ? t.checked : +t.value; guardar(); previa(); }
});
document.addEventListener('change', ev => {
  const t = ev.target, d = t.dataset;
  if (t.id === 'sel-c') A.cambiar(t.value);
  else if (t.id === 'filtro') { ui.filtro = t.value; pintar(); }
  else if (t.id === 'via') { $('#ctl').hidden = t.value !== 'libre'; $('#control').required = t.value === 'libre'; }
  else if (['formato', 'fecha', 'hora'].includes(d.e)) pintarEd();
  else if (d.fac === 'c') { ui.fac = facDe(C(t.value), { pct: ui.fac.pct }); pintarCobro(); } else if (d.fac === 'pct') pintarCobro();
  else if (d.c) hacer('Marca actualizada', () => C()[d.c] = d.c === 'prohibidas' ? t.value.split(',').map(s => s.trim()).filter(Boolean) : t.value);
  else if (d.meta) hacer('Meta actualizada', () => { if (!(+t.value > 0)) throw new Error('La meta debe ser mayor que cero.'); C().metas[d.meta] = +t.value; }) || pintar();
  else if (d.v) hacer('', () => { const v = vid(); if (d.v === 'sync') return t.checked ? sincronizar() : v.sync = null; v[d.v] = t.type === 'checkbox' ? t.checked : +t.value; if (d.v === 'desfase' || d.v === 'ruido') v.sync = null; });
  else if (d.ad) hacer(`${d.ad}: conexión cambiada`, () => S.adaptadores[d.ad] = t.value);
});
// Arrastrar en el calendario
let arr; const hue = ev => ev.target.closest?.('.hueco'), quita = () => document.querySelectorAll('.sobre').forEach(x => x.classList.remove('sobre'));
document.addEventListener('dragstart', ev => { const f = ev.target.closest?.('.ficha'); if (f) { arr = f.dataset.id; ev.dataTransfer.setData('text/plain', arr); } });
document.addEventListener('dragover', ev => { const h = hue(ev); if (arr && h) { ev.preventDefault(); quita(); h.classList.add('sobre'); } });
document.addEventListener('dragend', () => { arr = null; quita(); });
document.addEventListener('drop', ev => { const h = hue(ev); if (!arr || !h) return; ev.preventDefault(); const id = arr; arr = null; quita(); const { f, h: hr } = h.dataset; if (f < enDias(0)) return avisar('Ese día ya pasó.'); hacer(`Movida al ${fch(f, CORTA)}`, () => { const p = P(id); p.fecha = f; if (hr) p.hora = hr; }); });
addEventListener('hashchange', () => { ui.play = false; pintar(); scrollTo(0, 0); });
let an; addEventListener('resize', () => { cancelAnimationFrame(an); an = requestAnimationFrame(() => { ondas(); linea(); }); });
movil.addEventListener('change', pintar); matchMedia('(prefers-color-scheme:dark)').addEventListener('change', () => { ondas(); linea(); });
pintar(); document.fonts?.load('800 40px "Inter Tight"').then(cine);
}
