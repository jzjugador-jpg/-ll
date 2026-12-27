{
const $ = s => document.querySelector(s), L = Logica, CLAVE = 'agency-social-os-v1';
const e = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (n, d = 0) => new Intl.NumberFormat('es-VE', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' }).format(n);
const bs = c => 'Bs. ' + nf(c / 100, 2), usd = n => 'USD ' + nf(n, 2);
const fch = (s, o = { day: 'numeric', month: 'short' }) => new Date(s + 'T00:00').toLocaleDateString('es-VE', o);
const mesDe = () => new Date().toLocaleDateString('es-VE', { month: 'long' });
let S, atras = [], ui = { vista: 'tablero', post: null, red: 'Instagram', t: 0, play: false, dur: 21, fac: null };
try { S = JSON.parse(localStorage.getItem(CLAVE)); if (S?.v !== 1) S = null; } catch { S = null; }
S ||= datosIniciales();
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(S)); } catch {} };
const C = (id = S.cliente) => S.clientes.find(c => c.id === id), P = id => S.posts.find(p => p.id === id);
const mios = est => S.posts.filter(p => p.c === S.cliente && (!est || p.estado === est)).sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
const vid = () => S.video[S.cliente];
const nombreEstado = k => ESTADOS.find(x => x[0] === k)[1], nombreMod = k => MODULOS.find(x => x[0] === k)[1];

// ---------- Núcleo: cambios con deshacer, y bus de eventos ----------
function hacer(msg, fn, fijo) {
  const antes = JSON.stringify(S);
  try { fn(); } catch (err) { S = JSON.parse(antes); avisar(err.message); return false; }
  fijo ? atras = [] : (atras.push(antes), atras.length > 30 && atras.shift());
  guardar(); pintar(); if (msg) avisar(msg, !fijo); return true;
}
function emitir(de, a, txt, hecho) { S.eventos.unshift({ h: Date.now(), de, a, txt, c: S.cliente }); S.eventos.length = Math.min(S.eventos.length, 60); if (hecho) S.hechos[hecho] = 1; }
let reloj;
function avisar(t, des) { const x = $('#aviso'); x.innerHTML = `<span>${e(t)}</span>${des ? '<button data-a="deshacer">Deshacer</button>' : ''}`; x.hidden = false; ($('#dlg').open ? $('#dlg') : document.body).append(x); clearTimeout(reloj); reloj = setTimeout(() => x.hidden = true, 6000); }
function dlg(html) { document.body.append($('#aviso')); const d = $('#dlg'); d.innerHTML = html; if (!d.open) d.showModal(); d.scrollTop = 0; }
const cerrar = () => { document.body.append($('#aviso')); $('#dlg').close(); };
$('#dlg').addEventListener('close', () => document.body.append($('#aviso')));
const X = '<button class="t x np" data-a="cerrar">Cerrar</button>';

// ---------- Cálculos por cliente ----------
function kpi(id) {
  const c = C(id), pub = S.posts.filter(p => p.c === id && p.m), s = k => pub.reduce((a, p) => a + p.m[k], 0);
  const alcance = S.semanas[id].slice(-4).reduce((a, b) => a + b, 0), r = k => Math.round(alcance * s(k) / (s('alcance') || 1));
  const v = { alcance, guardados: r('guardados'), clics: r('clics') };
  return [['Alcance', 'alcance'], ['Guardados', 'guardados'], ['Clics al enlace', 'clics']].map(([n, k]) => ({ n, k, v: v[k], meta: c.metas[k], pct: v[k] / c.metas[k] }));
}
const vencidas = id => S.docs.filter(d => d.c === id && d.estado === 'pendiente' && d.vence < enDias(0));
function saludDe(id) {
  const k = kpi(id), dias = Math.round((hoy0() - new Date(S.minutas[id][0][0] + 'T00:00')) / DIA);
  return L.salud({ metas: k.reduce((a, x) => a + Math.min(1, x.pct), 0) / 3, vencidas: vencidas(id).length, diasAprobacion: C(id).diasAprobacion, diasSinContacto: dias });
}
function hallazgos(id = S.cliente) {
  const pub = S.posts.filter(p => p.c === id && p.m), c = C(id), out = [];
  if (pub.length < 2) return out;
  const f = L.promedioPor(pub, 'formato', 'alcance'), g = L.promedioPor(pub, 'pilar', 'guardados'), k = kpi(id).sort((a, b) => a.pct - b.pct)[0];
  const sig = tema => c.ideas[tema]?.find(t => !S.posts.some(p => p.titulo === t)) || c.ideas[tema]?.[0] || 'Nueva idea';
  if (f.length > 1) out.push({ t: `${f[0].k} alcanza ${nf(f[0].v / f.at(-1).v, 1)} veces más que ${f.at(-1).k}`, d: `Promedio de ${nf(f[0].v)} personas frente a ${nf(f.at(-1).v)}. Conviene mover una pieza de ${f.at(-1).k} a ${f[0].k}.`, formato: f[0].k, pilar: g[0].k, titulo: sig(g[0].k) });
  if (g.length > 1) out.push({ t: `«${g[0].k}» es el pilar que más se guarda`, d: `${nf(g[0].v)} guardados por pieza; «${g.at(-1).k}» logra ${nf(g.at(-1).v)}. Un carrusel de este pilar alarga su vida útil.`, formato: 'Carrusel', pilar: g[0].k, titulo: c.ideas[g[0].k]?.filter(t => !S.posts.some(p => p.titulo === t))[1] || sig(g[0].k) });
  const falta = k.meta - k.v, pil = c.pilares.find(x => !g.some(y => y.k === x)) || g.at(-1).k;
  out.push(falta > 0 ? { t: `${k.n}: faltan ${nf(falta)} para la meta`, d: `Va en ${nf(k.pct * 100)} %. Una pieza extra con llamada a la acción clara ayuda a cerrar la diferencia.`, formato: f[0].k, pilar: pil, titulo: sig(pil) }
    : { t: 'Todas las metas del mes están cumplidas', d: 'Es buen momento para subir la meta o proponer un servicio adicional.', formato: f[0].k, pilar: pil, titulo: sig(pil) });
  return out;
}
function upsell(id) {
  const c = C(id), h = saludDe(id), f = L.promedioPor(S.posts.filter(p => p.c === id && p.m), 'formato', 'alcance');
  if (vencidas(id).length) return { t: 'Cobrar antes de ofrecer', d: `Tiene ${vencidas(id).length} factura vencida. Primero una llamada; después, la propuesta.` };
  if (h.total < 55) return { t: 'Recuperar antes de ofrecer', d: 'La salud está baja. Agende una reunión de resultados.' };
  if (f[0]?.k === 'Reel') return { t: 'Paquete de 4 reels al mes', d: `Sus reels promedian ${nf(f[0].v)} personas, su mejor formato.`, usd: Math.round(c.usd * .3 / 10) * 10 };
  return { t: 'Boletín mensual por correo', d: `${f[0]?.k || 'Su contenido'} funciona bien y se puede reutilizar.`, usd: 180 };
}

// ---------- Vistas ----------
const barra = (n, v, pct, mal) => `<div class="bar"><div class="f sep"><span>${n}</span><b>${v}</b></div><i><b class="${mal ? 'mal' : ''}" style="width:${Math.max(1, Math.min(100, pct))}%"></b></i></div>`;
const cab = (t, p, b = '') => `<div class="cab"><div><h1>${t}</h1><p>${p}</p></div><div class="f">${b}</div></div>`;
const RECORRIDO = [['cliente', 'estrategia', 'Consiga la aprobación del cliente con el link mágico'], ['sync', 'produccion', 'Sincronice el audio del micrófono con el video'], ['publicado', 'difusion', 'Publique una pieza en todas sus redes'], ['decision', 'analitica', 'Convierta una métrica en una pieza nueva'], ['proforma', 'clientes', 'Emita una proforma con IVA e IGTF'], ['fiscal', 'clientes', 'Pásela a factura por la vía fiscal']];
const V = {
  inicio() {
    const c = C(), k = kpi(c.id), pend = mios('cliente').length, h = saludDe(c.id), prox = mios('programado')[0], porCobrar = S.docs.filter(d => d.c === c.id && d.estado === 'pendiente').length, abiertos = vid().coment.filter(x => !x.ok).length;
    return cab(e(c.nombre), `${e(c.rubro)}. Lo que pasa en un módulo mueve al siguiente.`) +
    `<div class="flujo">${[['estrategia', pend, pend === 1 ? 'pieza espera al cliente' : 'piezas esperan al cliente'], ['produccion', abiertos, abiertos === 1 ? 'comentario de video abierto' : 'comentarios de video abiertos'], ['difusion', mios('programado').length, prox ? 'en cola; sale ' + fch(prox.fecha) : 'en cola'], ['analitica', nf(k[0].pct * 100) + ' %', 'de la meta de alcance'], ['clientes', h.total, `de salud. ${h.nivel}${porCobrar ? `; ${porCobrar} por cobrar` : ''}`]].map(([m, n, t]) => `<a href="#${m}"><b>${nombreMod(m)}</b><span class="big">${n}</span><span>${t}</span></a>`).join('')}</div>
    <div class="g2 ga" style="margin-top:40px"><div><h2>Recorrido de la demo</h2><ul class="lista" style="margin-top:14px">${RECORRIDO.map(([id, m, t], i) => `<li><span class="tick ${S.hechos[id] ? 'si' : ''}">${S.hechos[id] ? '✓' : i + 1}</span><div class="${S.hechos[id] ? 'no' : ''}">${t}</div><a href="#${m}">Ir a ${nombreMod(m)}</a></li>`).join('')}</ul></div>
    <div><h2>Eventos entre módulos</h2><ul class="lista" style="margin-top:14px">${S.eventos.slice(0, 7).map(x => `<li><div>${e(x.txt)}<br><small>${nombreMod(x.de)} → ${nombreMod(x.a)} · ${e(C(x.c).nombre)} · ${new Date(x.h).toLocaleString('es-VE', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })}</small></div></li>`).join('')}</ul></div></div>`;
  },
  estrategia() {
    const c = C(), av = { borrador: ['enviarRev', 'Pasar a revisión'], revision: ['enviarCli', 'Enviar al cliente'], cliente: ['magico', 'Abrir link mágico'], programado: ['irCola', 'Ver en la cola'] };
    const pieza = p => { const mal = p.estado !== 'publicado' && L.prohibidasEn(p.titulo + ' ' + p.copy, c.prohibidas); return `<article class="pz"><button class="tit" data-a="editar" data-id="${p.id}">${e(p.titulo)}</button><small>${fch(p.fecha)}, ${p.hora}<br>${p.formato} · ${e(p.pilar)}</small>${mal?.length ? `<span class="et mal">Prohibida: ${e(mal.join(', '))}</span>` : ''}${p.nota ? `<span class="et mal">Cliente: ${e(p.nota)}</span>` : ''}${av[p.estado] ? `<button data-a="${av[p.estado][0]}" data-id="${p.id}" ${p.estado === 'cliente' ? 'class="p"' : ''}>${av[p.estado][1]}</button>` : ''}</article>`; };
    const lunes = hoy0(); lunes.setDate(lunes.getDate() - (lunes.getDay() + 6) % 7 - 7);
    const dias = Array.from({ length: 35 }, (_, i) => { const d = new Date(lunes); d.setDate(d.getDate() + i); return d; });
    return cab('Estrategia y planificación', `La parrilla de ${e(c.nombre)}, de la idea a la aprobación.`, '<button data-a="editar" data-id="">Nueva pieza</button><button class="p" data-a="plan">Generar plan del mes</button>') +
    `<div class="f" style="margin-bottom:16px" role="group" aria-label="Vista">${[['tablero', 'Tablero'], ['calendario', 'Calendario']].map(([k, t]) => `<button data-a="vista" data-id="${k}" aria-pressed="${ui.vista === k}" class="${ui.vista === k ? 'p' : ''}">${t}</button>`).join('')}</div>` +
    (ui.vista === 'tablero' ? `<div class="tabl">${ESTADOS.map(([k, t]) => { const l = mios(k); return `<div class="col"><h3>${t}<span>${l.length}</span></h3>${l.map(pieza).join('') || '<small>Sin piezas.</small>'}</div>`; }).join('')}</div>`
    : `<div class="scroll"><div class="cal">${['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => `<div class="d">${d}</div>`).join('')}${dias.map(d => `<div class="${iso(d) === enDias(0) ? 'hoy' : ''}">${d.getDate() === 1 || +d === +lunes ? fch(iso(d)) : d.getDate()}${mios().filter(p => p.fecha === iso(d)).map(p => `<button data-a="editar" data-id="${p.id}" class="${['programado', 'publicado'].includes(p.estado) ? '' : 'off'}">${e(p.titulo)}</button>`).join('')}</div>`).join('')}</div></div><p class="sub" style="margin-top:8px">En verde, lo aprobado o publicado. Con borde, lo pendiente.</p>`) +
    `<section class="g2 ga"><div class="v"><h2>Matriz de marca</h2><label>Tono de voz<textarea data-c="tono" id="tono">${e(c.tono)}</textarea></label><label>Palabras prohibidas, separadas por comas<input data-c="prohibidas" id="prohibidas" value="${e(c.prohibidas.join(', '))}"></label><label>Cliente ideal<input data-c="persona" id="persona" value="${e(c.persona)}"></label><label>Oferta<input data-c="oferta" id="oferta" value="${e(c.oferta)}"></label><label>Competidores<input data-c="competidores" id="compet" value="${e(c.competidores)}"></label>
    <div class="f"><b>Pilares</b>${c.pilares.map(x => `<span class="et">${e(x)}</span>`).join('')}<b>Colores</b>${[c.color, c.claro].map(x => `<span class="et" style="background:${x};color:${x === c.color ? '#fff' : '#0b0b10'}">${x}</span>`).join('')}</div></div>
    <div class="v"><h2>Metas de ${mesDe()}</h2>${kpi(c.id).map(k => `<div class="v" style="gap:8px">${barra(k.n, `${nf(k.v)} de ${nf(k.meta)}`, k.pct * 100, k.pct < .6)}<label>Meta<input type="number" min="1" id="meta-${k.k}" data-meta="${k.k}" value="${k.meta}"></label></div>`).join('')}</div></section>`;
  },
  produccion() {
    const v = vid(), c = C(), car = mios().filter(p => p.formato === 'Carrusel' && p.estado !== 'publicado')[0] || mios()[0];
    return cab('Edición y producción', 'El video y las piezas gráficas de la parrilla.', v.sync && v.corte && v.subs && v.vertical ? '<button class="p" data-a="version">Guardar como versión nueva</button>' : '<button class="p" data-a="todo">Aplicar los cuatro pasos</button>') +
    `<div class="g2 ga"><div class="v"><h2>Sincronía de audio</h2><p>La cámara y el micrófono externo grabaron lo mismo, pero no empezaron a la vez. El sistema compara las dos ondas y calcula la diferencia.</p>
    <div><small>Audio de la cámara</small><canvas id="o1" class="onda"></canvas><small>Micrófono externo${v.sync ? ', ya alineado' : ''}</small><canvas id="o2" class="onda"></canvas>${v.sync ? '<small>Parecido entre ondas según el desfase; el pico marca la respuesta</small><canvas id="o3" class="onda"></canvas>' : ''}</div>
    ${v.sync ? `<div class="ok"><b>Desfase encontrado: ${nf(v.sync.ms)} ms</b>, con ${nf(v.sync.confianza * 100)} % de parecido. El desfase puesto era ${nf(v.desfase)} ms.</div>` : ''}
    <div class="g2"><label>Desfase que quiere simular: ${nf(v.desfase)} ms<input type="range" id="desf" data-v="desfase" min="-3000" max="3000" step="10" value="${v.desfase}"></label><label>Ruido en la cámara: ${nf(v.ruido * 100)} %<input type="range" id="ruido" data-v="ruido" min="0.05" max="0.8" step="0.05" value="${v.ruido}"></label></div>
    <div class="f"><button data-a="sync" class="${v.sync ? '' : 'p'}">Sincronizar audio</button></div>
    <div class="v" style="gap:0">${[['corte', 'Quitar silencios', v.corte ? `Se cortan ${nf(cortes().reduce((a, [x, y]) => a + y - x, 0), 1)} segundos en ${cortes().length} pausas` : 'Corta pausas de más de medio segundo'], ['subs', 'Subtítulos animados', 'Palabra por palabra, con el color de la marca'], ['vertical', 'Reencuadre a 9:16', 'De horizontal a vertical, siguiendo a la persona']].map(([k, t, d]) => `<label class="c"><input type="checkbox" id="ck-${k}" data-v="${k}" ${v[k] ? 'checked' : ''}><span><b>${t}</b><br><small>${d}</small></span></label>`).join('')}</div></div>
    <div class="v"><div class="f sep"><h2>Revisión</h2><span class="et">Versión ${v.version}</span></div><div class="vis"><canvas id="cine"></canvas></div><input type="range" id="tiempo" aria-label="Posición del video" min="0" max="21" step="0.05" value="${ui.t}"><div class="f sep"><button data-a="play" id="play">${ui.play ? 'Pausar' : 'Reproducir'}</button><b id="reloj" style="font-variant-numeric:tabular-nums"></b></div>
    <form data-f="coment" class="f"><input id="nuevoc" name="txt" placeholder="Comentar en este segundo" aria-label="Comentario" style="flex:1" required><button>Comentar</button></form>
    <ul class="lista">${v.coment.map((x, i) => `<li><button class="t" data-a="saltar" data-id="${x.t}">${tc(x.t)}</button><div class="${x.ok ? 'no' : ''}">${e(x.txt)}</div><button class="t" data-a="resolver" data-id="${i}">${x.ok ? 'Reabrir' : 'Resolver'}</button></li>`).join('')}</ul></div></div>
    <section><div class="f sep"><div><h2>Carrusel con plantilla de marca</h2><p class="sub" style="margin-top:6px">Se rellena desde la parrilla: «${e(car.titulo)}».</p></div><div class="f"><select id="carsel" aria-label="Pieza" style="width:auto;max-width:260px">${mios().map(p => `<option value="${p.id}" ${p.id === (ui.car || car.id) ? 'selected' : ''}>${e(p.titulo)}</option>`).join('')}</select><button data-a="png">Descargar imágenes</button></div></div><div class="lam" id="lam"></div></section>`;
  },
  difusion() {
    const cola = mios('programado'), todos = cola.length ? cola : mios().filter(p => p.estado !== 'publicado'), p = todos.find(x => x.id === ui.post) || todos[0], c = C(), camp = `${c.nombre} ${mesDe()}`;
    if (p && !p.redes.includes(ui.red)) ui.red = p.redes[0];
    const link = p && L.utm(c.web, ui.red, camp, p.titulo), r = L.azar(c.base), mapa = Array.from({ length: 7 }, (_, d) => ['08', '10', '12', '15', '18', '20'].map((h, i) => ({ d, h: h + ':00', v: Math.min(1, [.25, .35, .6, .4, .8, .7][i] * (d > 4 ? .7 : 1) + r() * .25) }))), mejor = mapa.flat().sort((a, b) => b.v - a.v)[0];
    const D = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];
    ui.mejor = mejor;
    return cab('Posteo y difusión', 'Una pieza, un texto para cada red y una cola que no pierde envíos.') +
    `<div class="g2 ga"><div class="v"><h2>Cola de publicación</h2><ul class="lista">${cola.map(q => `<li><div><button class="t" style="padding:0;text-align:start" data-a="elegir" data-id="${q.id}">${e(q.titulo)}</button><br><small>${fch(q.fecha, { weekday: 'long', day: 'numeric', month: 'short' })}, ${q.hora}</small><div class="f" style="margin-top:6px;gap:6px">${q.redes.map(x => `<span class="et ${q.envios[x] === 'error' ? 'mal' : ''}">${x}${q.envios[x] === 'ok' ? ' ✓' : q.envios[x] === 'error' ? ': sin permiso' : ''}</span>`).join('')}</div></div><button class="p" data-a="publicar" data-id="${q.id}">${Object.values(q.envios).includes('error') ? 'Reintentar' : 'Publicar ahora'}</button></li>`).join('') || '<li><div>No hay piezas aprobadas. Consiga una aprobación en Estrategia.</div></li>'}</ul>
    ${p ? `<h2 style="margin-top:14px">Texto por red</h2><small>${e(p.titulo)}</small><div class="f">${p.redes.map(x => `<button data-a="red" data-id="${x}" class="${x === ui.red ? 'p' : ''}" aria-pressed="${x === ui.red}">${x}</button>`).join('')}</div>${(t => `<div class="copy">${e(t)}</div><div class="f sep"><small>${nf(t.length)} de ${nf(L.LIMITE[ui.red])} caracteres</small><button data-a="copiar" data-t="${e(t)}">Copiar texto</button></div>`)(L.adaptar(ui.red, { titulo: p.titulo, copy: p.copy, tags: c.tags, enlace: link }))}
    <label>Primer comentario<input id="primer" data-p="primer" data-id="${p.id}" value="${e(p.primer)}" placeholder="Se publica justo después de la pieza"></label><b style="font-size:14px">Enlace con seguimiento</b><div class="copy">${e(link)}</div><div><button data-a="copiar" data-t="${e(link)}">Copiar enlace</button></div>` : ''}</div>
    <div class="v"><h2>Conexión por red</h2><p class="sub">Cambiar de proveedor no toca el resto del sistema. La vía nativa falla mientras la red revisa los permisos; pruébelo con TikTok.</p>${REDES.map(x => `<label>${x}<select id="ad-${x}" data-ad="${x}">${[['webhook', 'Webhook'], ['agregadora', 'API agregadora'], ['nativa', 'API nativa (permiso en revisión)']].map(([k, t]) => `<option value="${k}" ${S.adaptadores[x] === k ? 'selected' : ''}>${t}</option>`).join('')}</select></label>`).join('')}
    <h2 style="margin-top:14px">Mejor hora</h2><p class="sub">${D[mejor.d]} a las ${mejor.h}. Toque una casilla para mover allí ${p ? '«' + e(p.titulo) + '»' : 'la pieza elegida'}.</p><div class="mapa"><span></span>${mapa[0].map(x => `<span style="text-align:center">${x.h.slice(0, 2)} h</span>`).join('')}${mapa.map((f, d) => `<b>${D[d]}</b>` + f.map(x => `<button data-a="hora" data-id="${p?.id || ''}" data-d="${d}" data-h="${x.h}" class="${x === mejor ? 'on' : ''}" aria-label="${D[d]} ${x.h}" style="background:color-mix(in srgb,#00a862 ${Math.round(x.v * 100)}%,#eafaf2)">${Math.round(x.v * 100)}</button>`).join('')).join('')}</div></div></div>
    <section class="g2"><form data-f="correo" class="v"><h2>Correo segmentado</h2><label>Lista<select name="seg" id="seg">${segs().map(([k, n]) => `<option value="${k}">${k} (${nf(n)})</option>`).join('')}</select></label><label>Asunto<input name="asunto" id="asunto" required maxlength="80" value="${e(p?.titulo || 'Novedades del mes')}"></label><div><button class="p">Enviar correo de prueba</button></div></form>
    <div class="v"><h2>Resultados del correo</h2>${S.correos.filter(x => x.c === c.id).slice(0, 2).map(x => `<div class="v" style="gap:8px"><b>${e(x.asunto)}</b>${barra('Entregados', nf(x.ent), 100)}${barra('Abiertos', `${nf(x.ab)} (${nf(x.ab / x.ent * 100, 1)} %)`, x.ab / x.ent * 100)}${barra('Con clic', `${nf(x.cl)} (${nf(x.cl / x.ent * 100, 1)} %)`, x.cl / x.ent * 100)}</div>`).join('') || '<p class="sub">Aún no hay envíos. Los resultados son simulados y aparecen al enviar.</p>'}</div></section>`;
  },
  analitica() {
    const c = C(), k = kpi(c.id), pub = mios('publicado').reverse(), f = L.promedioPor(pub, 'formato', 'alcance'), s = S.semanas[c.id], dif = (s[11] / s[7] - 1) * 100;
    return cab('Analítica e inteligencia', `El alcance semanal ${dif >= 0 ? 'subió' : 'bajó'} ${nf(Math.abs(dif))} % en un mes.`, '<button data-a="informe">Ver informe del cliente</button>') +
    `<svg class="chart" id="lin" role="img" aria-label="Alcance semanal de las últimas doce semanas"></svg>
    <section class="g3">${k.map(x => `<div class="v" style="gap:6px"><span class="big" style="font-size:38px">${nf(x.v)}</span>${barra(x.n, nf(x.pct * 100) + ' % de la meta', x.pct * 100, x.pct < .6)}</div>`).join('')}</section>
    <section><h2>Qué hacer el mes que viene</h2><p class="sub">Reglas calculadas sobre las piezas publicadas. En el sistema final este análisis lo redacta la IA.</p><ul class="lista" style="margin-top:12px">${hallazgos().map((h, i) => `<li><div><h3>${e(h.t)}</h3><p style="margin-top:4px">${e(h.d)}</p></div><button class="p" data-a="decidir" data-id="${i}">Crear ${h.formato.toLowerCase()}</button></li>`).join('')}</ul></section>
    <section class="g2 ga"><div><h2>Piezas publicadas</h2><table class="stack"><thead><tr><th>Pieza</th><th class="n">Alcance</th><th class="n">Guardados</th><th class="n">Compartidos</th><th class="n">Retención</th></tr></thead><tbody>${pub.map(p => `<tr>${[['Pieza', `<span>${e(p.titulo)}<br><small>${p.formato}</small></span>`], ['Alcance', nf(p.m.alcance)], ['Guardados', nf(p.m.guardados)], ['Compartidos', nf(p.m.compartidos)], ['Retención', p.m.retencion ? p.m.retencion + ' %' : 'No aplica']].map(([l, v], i) => `<td data-l="${l}" class="${i ? 'n' : ''}">${v}</td>`).join('')}</tr>`).join('')}</tbody></table></div><div class="v"><h2>Alcance medio por formato</h2>${f.map(x => barra(x.k, nf(x.v), x.v / f[0].v * 100)).join('')}</div></section>`;
  },
  clientes() {
    const c = C(), h = saludDe(c.id), u = upsell(c.id), F = ui.fac?.c === c.id ? ui.fac : ui.fac = { c: c.id, concepto: `Plan ${c.plan}, ${mesDe()}`, usd: c.usd, exento: false, pct: 30, ret: c.reten, islr: c.islr };
    const fisc = S.docs.filter(d => d.tipo !== 'Proforma').sort((a, b) => a.fecha.localeCompare(b.fecha) || +a.id.slice(1) - +b.id.slice(1)), sum = k => fisc.reduce((a, d) => a + d.calc[k], 0);
    return cab('Clientes y facturación', `${S.clientes.length} contratos activos por ${usd(S.clientes.reduce((a, x) => a + x.usd, 0))} al mes.`) +
    `<table class="stack"><thead><tr><th>Cliente</th><th>Plan</th><th class="n">Mensual</th><th class="n">Salud</th><th>Estado</th></tr></thead><tbody>${S.clientes.map(x => { const s = saludDe(x.id); return `<tr><td data-l="Cliente"><button class="t" style="padding:0;min-height:0" data-a="cliente" data-id="${x.id}">${e(x.nombre)}</button></td><td data-l="Plan">${x.plan}</td><td data-l="Mensual" class="n">${usd(x.usd)}</td><td data-l="Salud" class="n"><b>${s.total}</b></td><td data-l="Estado"><span class="et ${s.total < 55 ? 'mal' : ''}">${s.nivel}</span></td></tr>`; }).join('')}</tbody></table>
    <section class="g3"><div class="v"><h2>Salud de ${e(c.nombre)}: ${h.total}</h2>${h.factores.map(f => barra(f.nombre, `${f.puntos} de ${f.peso}`, f.puntos / f.peso * 100, f.puntos / f.peso < .5)).join('')}</div>
    <div class="v"><h2>Siguiente paso comercial</h2><h3>${u.t}</h3><p>${u.d}</p>${u.usd ? `<p class="big" style="font-size:30px">${usd(u.usd)}<small> al mes</small></p><div><button data-a="upsell">Llevar a una proforma</button></div>` : ''}</div>
    <div class="v"><h2>Minutas</h2><form data-f="minuta" class="v"><textarea id="minuta" name="txt" aria-label="Minuta nueva" placeholder="Qué se habló y qué se acordó" required></textarea><div><button>Guardar minuta</button></div></form><ul class="lista">${S.minutas[c.id].slice(0, 3).map(([d, t]) => `<li><div>${e(t)}<br><small>${fch(d)}</small></div></li>`).join('')}</ul></div></section>
    <section class="g2"><div class="v"><h2>Nueva proforma</h2><label>Concepto<input id="f-concepto" data-fac="concepto" value="${e(F.concepto)}"></label><div class="g2"><label>Monto en USD<input id="f-usd" type="number" min="1" step="0.01" data-fac="usd" value="${F.usd}"></label><label>Tasa BCV del día (valor de ejemplo)<input id="f-tasa" type="number" min="0.0001" step="0.0001" data-g="tasa" value="${S.tasa}"></label><label>IVA<select id="f-ex" data-fac="exento"><option value="">16 %</option><option value="1" ${F.exento ? 'selected' : ''}>Exento</option></select></label><label>Retención de IVA<select id="f-ret" data-fac="ret">${[[0, 'No retiene'], [75, '75 %'], [100, '100 %']].map(([v, t]) => `<option value="${v}" ${F.ret == v ? 'selected' : ''}>${t}</option>`).join('')}</select></label><label>Retención de ISLR, en %<input id="f-islr" type="number" min="0" max="34" step="0.1" data-fac="islr" value="${F.islr}"></label><label><span class="fila">Pago en divisas: <span id="f-pctt">${F.pct} %</span></span><input id="f-pct" type="range" min="0" max="100" step="5" data-fac="pct" value="${F.pct}"></label></div><label class="c"><input type="checkbox" id="f-spe" data-g="esSPE" ${S.esSPE ? 'checked' : ''}>La agencia es sujeto pasivo especial y percibe IGTF</label></div>
    <div class="doc" id="previa"></div></section>
    <section><h2>Documentos de ${e(c.nombre)}</h2><ul class="lista">${S.docs.filter(d => d.c === c.id).map(d => `<li><div><button class="t" style="padding:0;min-height:0" data-a="verdoc" data-id="${d.id}">${d.tipo} ${d.num}</button> <span class="et ${d.estado === 'anulada' || (d.estado === 'pendiente' && d.vence < enDias(0)) ? 'mal' : ''}">${d.estado === 'pendiente' && d.vence < enDias(0) ? 'Vencida' : { pendiente: 'Por cobrar', cobrada: 'Cobrada', anulada: 'Anulada', emitida: 'Emitida' }[d.estado]}</span><br><small>${e(d.concepto)} · ${fch(d.fecha)} · ${bs(d.calc.aPagar)}</small></div><div class="f" style="flex:none">${d.tipo === 'Proforma' ? `<button class="p" data-a="fiscal" data-id="${d.id}">Emitir factura</button>` : ''}${d.estado === 'pendiente' ? `<button data-a="cobrar" data-id="${d.id}">Registrar pago</button>` : ''}${d.tipo === 'Factura' && d.estado !== 'anulada' ? `<button data-a="nc" data-id="${d.id}">Nota de crédito</button>` : ''}</div></li>`).join('') || '<li><div>Sin documentos todavía.</div></li>'}</ul></section>
    <section><h2>Libro de ventas</h2><p class="sub">Todos los clientes, en bolívares. Las proformas no entran.</p><table class="stack" style="margin-top:10px"><thead><tr><th>Fecha</th><th>Documento</th><th>N.º de control</th><th class="n">Base</th><th class="n">IVA</th><th class="n">IVA retenido</th><th class="n">Total</th></tr></thead><tbody>${fisc.map(d => `<tr><td data-l="Fecha">${fch(d.fecha)}</td><td data-l="Documento"><span>${d.num}<br><small>${e(C(d.c).nombre)}</small></span></td><td data-l="N.º de control">${e(d.control)}</td>${[['Base', 'base'], ['IVA', 'iva'], ['IVA retenido', 'retenIva'], ['Total', 'total']].map(([l, k]) => `<td class="n" data-l="${l}">${nf(d.calc[k] / 100, 2)}</td>`).join('')}</tr>`).join('')}</tbody><tfoot><tr><td data-l="">Totales</td><td></td><td></td>${[['Base', 'base'], ['IVA', 'iva'], ['IVA retenido', 'retenIva'], ['Total', 'total']].map(([l, k]) => `<td class="n" data-l="${l}">${nf(sum(k) / 100, 2)}</td>`).join('')}</tr></tfoot></table></section>`;
  }
};
const segs = () => { const b = C().base; return [['Clientes activos', Math.round(b * .11)], ['Interesados', Math.round(b * .19)], ['Sin compra en 90 días', Math.round(b * .07)]]; };
const tc = t => `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(Math.floor(t % 60)).padStart(2, '0')}`;

// ---------- Documento ----------
function filas(k, d) {
  return `<table><tbody>${[['Base imponible', k.base], [d.exento ? 'IVA, exento' : 'IVA 16 %', k.iva], ['Total del documento', k.total], [`IGTF 3 % sobre ${bs(k.enDivisas)} en divisas`, k.igtf]].map(([a, v]) => `<tr><td>${a}</td><td class="n">${bs(v)}</td></tr>`).join('')}<tr class="tot"><td>A pagar</td><td class="n">${bs(k.aPagar)}</td></tr>${[['Retención de IVA', -k.retenIva], ['Retención de ISLR', -k.retenIslr], ['Neto que recibe la agencia', k.neto]].map(([a, v]) => `<tr><td>${a}</td><td class="n">${bs(v || 0)}</td></tr>`).join('')}</tbody></table><small>Referencia: ${usd(k.aPagar / 100 / d.tasa)} a ${nf(d.tasa, 4)} Bs./USD.</small>`;
}
const calcF = () => { const f = ui.fac; return L.calcularDocumento({ usdCent: Math.round(f.usd * 100), tasa: S.tasa, exento: !!f.exento, pctDivisas: +f.pct, esSPE: S.esSPE, retIva: +f.ret, islr: +f.islr }); };
function previa() {
  const el = $('#previa'); if (!el) return;
  try { el.innerHTML = `<h3>${e(ui.fac.concepto)}</h3>${filas(calcF(), { exento: ui.fac.exento, tasa: S.tasa })}<button class="p" data-a="proforma">Crear proforma y bloquear la tasa</button>`; }
  catch (x) { el.innerHTML = `<div class="aviso">${e(x.message)}</div>`; }
}
const sigNum = (tipo, pre) => pre + '-' + String(Math.max(0, ...S.docs.filter(d => d.tipo === tipo).map(d => +d.num.slice(pre.length + 1))) + 1).padStart(4, '0');

// ---------- Video ----------
let tomaCache = {};
function toma() { const v = vid(), k = [S.cliente, v.desfase, v.ruido].join(); if (tomaCache.k !== k) tomaCache = { k, ...L.tomas(S.guion[S.cliente], 21, v.desfase, v.ruido, v.semilla) }; return tomaCache; }
const cortes = () => L.silencios(toma().mic);
const css = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
function lienzo(c) { const w = c.clientWidth, h = c.clientHeight, d = devicePixelRatio || 1; c.width = w * d; c.height = h * d; const x = c.getContext('2d'); x.scale(d, d); return [x, w, h]; }
function ondas() {
  if (!$('#o1')) return;
  const v = vid(), t = toma(), tinta = getComputedStyle(document.body).color, pinta = (id, a, lag, col) => { const [x, w, h] = lienzo($(id)); x.fillStyle = col; const n = a.length, bars = Math.floor(w / 3); for (let i = 0; i < bars; i++) { const j = Math.floor(i / bars * n), k = Math.floor((i + 1) / bars * n); let m = 0; for (let q = j; q < k; q++) m = Math.max(m, a[q - lag] || 0); x.fillRect(i * 3, h / 2 - m * h * .45, 2, Math.max(1, m * h * .9)); } if (id === '#o2' && v.corte) { x.fillStyle = '#b3261e44'; cortes().forEach(([p, q]) => x.fillRect((p * 100 + lag) / n * w, 0, (q - p) * 100 / n * w, h)); } };
  pinta('#o1', t.cam, 0, tinta); pinta('#o2', t.mic, v.sync ? v.sync.ms / 10 : 0, '#00a862');
  if ($('#o3')) { const { curva } = L.correlar(t.cam, t.mic), [x, w, h] = lienzo($('#o3')), mx = Math.max(...curva), mn = Math.min(...curva); x.strokeStyle = '#00a862'; x.lineWidth = 2; x.beginPath(); curva.forEach((r, i) => x.lineTo(i / curva.length * w, h - 5 - (r - mn) / (mx - mn) * (h - 12))); x.stroke(); }
}
function dibujo(x, tipo, cx, cy, s, col, claro) {
  x.save(); x.translate(cx, cy); x.scale(s, s); x.lineCap = x.lineJoin = 'round';
  if (tipo === 'taza') { x.strokeStyle = col; x.lineWidth = 9; x.beginPath(); x.arc(44, 6, 17, -1.4, 1.4); x.stroke(); x.fillStyle = col; x.beginPath(); x.moveTo(-42, -26); x.lineTo(42, -26); x.quadraticCurveTo(40, 40, 12, 42); x.lineTo(-12, 42); x.quadraticCurveTo(-40, 40, -42, -26); x.fill(); x.fillStyle = '#2b1208'; x.beginPath(); x.ellipse(0, -26, 42, 9, 0, 0, 7); x.fill(); x.fillStyle = '#0002'; x.beginPath(); x.moveTo(20, -18); x.quadraticCurveTo(22, 30, 2, 42); x.lineTo(12, 42); x.quadraticCurveTo(38, 36, 41, -20); x.fill(); x.strokeStyle = '#fffb'; x.lineWidth = 5; [-14, 12].forEach(a => { x.beginPath(); x.moveTo(a, -44); x.bezierCurveTo(a - 12, -56, a + 12, -64, a, -78); x.stroke(); }); }
  if (tipo === 'diente') { x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-40, -30); x.bezierCurveTo(-36, -58, -10, -48, 0, -42); x.bezierCurveTo(10, -48, 36, -58, 40, -30); x.bezierCurveTo(46, 4, 30, 14, 26, 46); x.bezierCurveTo(22, 66, 10, 58, 8, 30); x.bezierCurveTo(6, 14, -6, 14, -8, 30); x.bezierCurveTo(-10, 58, -22, 66, -26, 46); x.bezierCurveTo(-30, 14, -46, 4, -40, -30); x.fill(); x.strokeStyle = col; x.lineWidth = 4; x.stroke(); x.lineWidth = 6; x.beginPath(); x.arc(0, -16, 16, .3, 2.8); x.stroke(); }
  if (tipo === 'vestido') { x.fillStyle = col; x.beginPath(); x.moveTo(-18, -56); x.quadraticCurveTo(0, -36, 18, -56); x.lineTo(27, -50); x.quadraticCurveTo(18, -22, 15, -10); x.quadraticCurveTo(34, 26, 48, 58); x.quadraticCurveTo(0, 74, -48, 58); x.quadraticCurveTo(-34, 26, -15, -10); x.quadraticCurveTo(-18, -22, -27, -50); x.fill(); x.fillStyle = '#0002'; x.beginPath(); x.moveTo(6, -10); x.quadraticCurveTo(14, 30, 12, 66); x.quadraticCurveTo(34, 64, 48, 58); x.quadraticCurveTo(34, 26, 15, -10); x.fill(); x.fillStyle = claro; x.fillRect(-16, -13, 32, 6); }
  x.restore();
}
function cine() {
  const c = $('#cine'); if (!c) return;
  const v = vid(), m = C(), t = ui.t, ver = v.vertical, W = ver ? 540 : 960, H = ver ? 960 : 540;
  c.width = W; c.height = H; c.style.cssText = ver ? 'width:auto;height:400px;border-radius:6px' : 'width:100%;border-radius:6px';
  const x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 0, H); g.addColorStop(0, m.claro); g.addColorStop(1, '#fff'); x.fillStyle = g; x.fillRect(0, 0, W, H);
  x.fillStyle = m.color; x.globalAlpha = .16; x.beginPath(); x.arc(W * .72, H * .3, ver ? 230 : 210, 0, 7); x.fill(); x.globalAlpha = 1;
  const px = ver ? W * .42 : W * .3, py = H * (ver ? .47 : .52), k = ver ? 1.45 : 1.15, act = S.guion[S.cliente].find(([a, b]) => t >= a && t < b), boca = act ? 5 + Math.abs(Math.sin(t * 13)) * 13 : 3, me = Math.sin(t * 1.4) * 4;
  // persona
  x.save(); x.translate(px + me, py); x.scale(k, k); x.fillStyle = m.color; x.beginPath(); x.moveTo(-125, 420); x.bezierCurveTo(-120, 130, -80, 100, 0, 96); x.bezierCurveTo(80, 100, 120, 130, 125, 420); x.fill();
  x.fillStyle = '#a5653f'; x.fillRect(-22, 52, 44, 56); x.fillStyle = '#2a1710'; x.beginPath(); x.ellipse(0, -14, 78, 86, 0, 0, 7); x.fill(); x.fillStyle = '#bd7a50'; x.beginPath(); x.ellipse(0, 6, 56, 68, 0, 0, 7); x.fill(); x.fillStyle = '#2a1710'; x.beginPath(); x.ellipse(-12, -52, 60, 26, -.25, 0, 7); x.fill();
  [-22, 22].forEach(a => { x.beginPath(); x.arc(a, 0, t % 4 > 3.85 ? 1.5 : 5, 0, 7); x.fill(); }); x.fillStyle = '#6d2320'; x.beginPath(); x.ellipse(0, 38, 17, boca, 0, 0, 7); x.fill(); x.restore();
  dibujo(x, m.dibujo, ver ? W * .76 : W * .7, H * (ver ? .66 : .5), ver ? 1.7 : 2.3, m.color, m.claro);
  if (v.subs && act) { const w = act[2].split(' '), i = Math.min(w.length - 1, Math.floor((t - act[0]) / (act[1] - act[0]) * w.length)); let z = ver ? 50 : 46; x.font = `700 ${z}px "Space Grotesk",sans-serif`; const lin = [[]]; w.forEach((p, j) => { const l = lin.at(-1); if (l.length && x.measureText([...l.map(q => q[0]), p].join(' ')).width > W * .84) lin.push([[p, j]]); else l.push([p, j]); }); x.textBaseline = 'middle'; lin.forEach((l, n) => { const an = x.measureText(l.map(q => q[0]).join(' ')).width, y = H * .86 + (n - lin.length + 1) * z * 1.25; let q = (W - an) / 2; x.fillStyle = '#0b0b10'; x.beginPath(); x.roundRect(q - 18, y - z * .65, an + 36, z * 1.3, 10); x.fill(); l.forEach(([p, j]) => { x.fillStyle = j === i ? m.claro : j < i ? '#fff' : '#ffffff88'; x.fillText(p, q, y); q += x.measureText(p + ' ').width; }); }); }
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
function laminas() {
  const cont = $('#lam'); if (!cont) return; const p = P($('#carsel').value), m = C(); cont.innerHTML = '';
  const fr = p.copy.match(/[^.!?]+[.!?]*/g).map(s => s.trim()).filter(Boolean).slice(0, 4), tx = [p.titulo, ...fr, m.nombre];
  tx.forEach((s, i) => { const c = document.createElement('canvas'); c.width = 1080; c.height = 1350; c.role = 'img'; c.ariaLabel = `Lámina ${i + 1}: ${s}`; const x = c.getContext('2d'), osc = i % 2 === 0, fin = i === tx.length - 1; x.fillStyle = osc || fin ? m.color : m.claro; x.fillRect(0, 0, 1080, 1350);
    const cl = osc || fin; x.fillStyle = cl ? '#ffffff22' : m.color + '22'; x.beginPath(); x.arc(i % 2 ? 160 : 920, 1130, 360, 0, 7); x.fill(); if (!i || fin) { x.fillStyle = m.claro; x.beginPath(); x.arc(760, 960, 260, 0, 7); x.fill(); dibujo(x, m.dibujo, 750, 975, 3.1, m.color, m.claro); }
    x.fillStyle = cl ? '#fff' : '#0b0b10'; const z = i && !fin ? 84 : 112; x.font = `700 ${z}px "Space Grotesk",sans-serif`; let l = '', y = 210; s.split(' ').forEach(w => { if (x.measureText(l + w).width > 880) { x.fillText(l, 90, y); y += z * 1.12; l = ''; } l += w + ' '; }); x.fillText(l, 90, y);
    x.font = '600 38px Inter,sans-serif'; x.fillText(fin ? m.web : `${i + 1} de ${tx.length}`, 90, 1270); cont.append(c); });
}
function linea() {
  const el = $('#lin'); if (!el) return; const s = S.semanas[S.cliente], W = el.clientWidth, H = 260, meta = C().metas.alcance / 4, mx = Math.max(...s, meta) * 1.16, X0 = 4, xx = i => X0 + i / 11 * (W - 70), y = v => H - 30 - v / mx * (H - 44), pts = s.map((v, i) => `${xx(i)},${y(v)}`).join(' ');
  el.setAttribute('viewBox', `0 0 ${W} ${H}`);
  el.innerHTML = `<polygon points="${xx(0)},${H - 30} ${pts} ${xx(11)},${H - 30}" fill="var(--mist)"/><line x1="0" x2="${W}" y1="${y(meta)}" y2="${y(meta)}" stroke="var(--ink)" stroke-dasharray="5 5"/><text x="4" y="${y(meta) - 8}" style="fill:var(--ink)">Meta semanal: ${nf(meta)}</text><polyline points="${pts}" fill="none" stroke="#00a862" stroke-width="3.5" stroke-linejoin="round"/><circle cx="${xx(11)}" cy="${y(s[11])}" r="6" fill="#00a862"/><text x="${xx(11) + 12}" y="${y(s[11]) + (Math.abs(y(s[11]) - y(meta)) < 14 ? 20 : 5)}" style="fill:var(--ink);font-weight:700;font-size:15px">${nf(s[11])}</text><text x="4" y="${H - 8}">Hace 12 semanas</text><text x="${xx(11)}" y="${H - 8}" text-anchor="end">Esta semana</text>` + s.map((v, i) => `<rect x="${xx(i) - 14}" y="0" width="28" height="${H}" fill="transparent"><title>${i === 11 ? 'Esta semana' : `Hace ${11 - i} semanas`}: ${nf(v)}</title></rect>`).join('');
}

// ---------- Pintar ----------
const ruta = () => V[location.hash.slice(1)] ? location.hash.slice(1) : 'inicio';
function pintar() {
  const r = ruta(), foco = document.activeElement?.id;
  $('#cliente').innerHTML = S.clientes.map(c => `<option value="${c.id}" ${c.id === S.cliente ? 'selected' : ''}>${e(c.nombre)}</option>`).join('');
  $('nav').innerHTML = [['inicio', 'Inicio'], ...MODULOS].map(([k, t]) => `<a href="#${k}" ${k === r ? 'aria-current="page"' : ''}>${t}</a>`).join('');
  const tab = $('.tabl')?.scrollLeft; $('#app').innerHTML = V[r]() + '<div class="f sep pie2"><small>Demo con datos inventados. Nada se publica, se envía ni se factura de verdad.</small><button data-a="reiniciar">Reiniciar demo</button></div>'; const act = $('nav [aria-current]'); $('nav').scrollLeft = act.offsetLeft - 60; if (tab && $('.tabl')) $('.tabl').scrollLeft = tab;
  if (ui.car && $('#carsel') && P(ui.car)?.c !== S.cliente) ui.car = null;
  previa(); ondas(); cine(); laminas(); linea(); if (foco && foco !== 'dlg') document.getElementById(foco)?.focus({ preventScroll: true });
}
function editar(id) {
  const p = P(id) || { titulo: '', copy: '', fecha: enDias(2), hora: '18:00', formato: 'Reel', pilar: C().pilares[0], redes: ['Instagram'], estado: 'borrador' }, fijo = p.estado === 'publicado', op = (l, v) => l.map(x => `<option ${x === v ? 'selected' : ''}>${e(x)}</option>`).join('');
  dlg(`${X}<h2>${id ? 'Editar pieza' : 'Nueva pieza'}</h2><form data-f="pieza" data-id="${id || ''}" class="v" style="margin-top:18px">${fijo ? '<div class="ok">Ya está publicada; no se puede cambiar.</div>' : p.estado !== 'borrador' ? '<div class="ok">Si cambia el título o el texto, vuelve a borrador para aprobarse de nuevo.</div>' : ''}<label>Título<input name="titulo" id="e-tit" required value="${e(p.titulo)}"></label><label>Texto<textarea name="copy" id="e-copy" rows="5" required>${e(p.copy)}</textarea></label><div class="g2"><label>Fecha<input type="date" name="fecha" id="e-fecha" required value="${p.fecha}"></label><label>Hora<input type="time" name="hora" id="e-hora" required value="${p.hora}"></label><label>Formato<select name="formato" id="e-for">${op(FORMATOS, p.formato)}</select></label><label>Pilar<select name="pilar" id="e-pil">${op(C().pilares, p.pilar)}</select></label></div><div class="f">${REDES.map(r => `<label class="c"><input type="checkbox" name="redes" value="${r}" ${p.redes.includes(r) ? 'checked' : ''}>${r}</label>`).join('')}</div>${fijo ? '' : `<div class="f"><button class="p">Guardar</button>${id ? `<button type="button" data-a="borrar" data-id="${id}">Eliminar</button>` : ''}</div>`}</form>`);
}
function crear(x) { const id = 'p' + (Math.max(...S.posts.map(p => +p.id.slice(1))) + 1); const p = { id, c: S.cliente, fecha: enDias(7), hora: '18:00', formato: 'Reel', pilar: C().pilares[0], titulo: '', estado: 'borrador', copy: S.copys[S.cliente], redes: x.formato === 'Reel' ? ['Instagram', 'TikTok', 'YouTube'] : ['Instagram', 'Facebook'], primer: '', envios: {}, nota: '', m: null, ...x }; S.posts.push(p); return p; }

// ---------- Acciones ----------
const A = {
  cerrar, deshacer() { if (!atras.length) return; S = JSON.parse(atras.pop()); guardar(); pintar(); if ($('#dlg').open) cerrar(); avisar('Cambio deshecho'); },
  reiniciar() { dlg(`${X}<h2>¿Reiniciar la demo?</h2><p style="margin:14px 0">Se borra lo que haya cambiado y vuelven los datos de ejemplo.</p><button class="p" data-a="reiniciarSi">Reiniciar</button>`); },
  reiniciarSi() { cerrar(); hacer('Demo reiniciada', () => { S = datosIniciales(); ui.fac = null; ui.t = 0; }); },
  vista(id) { ui.vista = id; pintar(); }, editar, cliente(id) { S.cliente = id; ui.play = false; ui.t = 0; guardar(); pintar(); },
  borrar(id) { cerrar(); hacer('Pieza eliminada', () => S.posts = S.posts.filter(p => p.id !== id)); },
  enviarRev(id) { hacer('Pieza en revisión. Se avisó al equipo (simulado).', () => { const p = P(id), m = L.prohibidasEn(p.titulo + ' ' + p.copy, C().prohibidas); if (m.length) throw new Error(`No puede avanzar: la marca prohíbe «${m.join('», «')}».`); p.estado = 'revision'; p.nota = ''; emitir('estrategia', 'produccion', `«${p.titulo}» pasó a revisión`); }); },
  enviarCli(id) { hacer('Link mágico enviado al cliente (simulado).', () => { const p = P(id); p.estado = 'cliente'; emitir('estrategia', 'clientes', `Link mágico de «${p.titulo}» enviado al cliente`); }); },
  magico(id) { const p = P(id), c = C(); dlg(`<div class="marca" style="background:${c.color}">${X}<h2>${e(c.nombre)}</h2><p>Así lo ve su cliente al abrir el enlace: sin usuario ni contraseña.</p></div><h2>${e(p.titulo)}</h2><p class="sub" style="margin:6px 0 14px">${p.formato} para ${p.redes.join(', ')}. Sale el ${fch(p.fecha, { weekday: 'long', day: 'numeric', month: 'long' })} a las ${p.hora}.</p><div class="copy">${e(p.copy)}</div><form data-f="cambios" data-id="${id}" class="v" style="margin-top:18px"><button type="button" class="p" data-a="aprobar" data-id="${id}">Aprobar publicación</button><label>¿Quiere cambiar algo?<input id="m-nota" name="nota" required placeholder="Escriba el cambio"></label><div><button>Pedir cambios</button></div></form>`); },
  aprobar(id) { cerrar(); hacer('Aprobada por el cliente. Ya está en la cola.', () => { const p = P(id); p.estado = 'programado'; p.nota = ''; emitir('estrategia', 'difusion', `El cliente aprobó «${p.titulo}»; entra en la cola`, 'cliente'); }); },
  irCola(id) { ui.post = id; location.hash = 'difusion'; },
  plan() { dlg(`${X}<h2>Plan del mes para ${e(C().nombre)}</h2><p style="margin:10px 0 18px">Reparte los pilares y formatos en las próximas cuatro semanas. En esta demo las ideas vienen de una lista; en el sistema final las propone la IA con la matriz de marca.</p><form data-f="plan" class="v"><label>Piezas por semana<select name="n" id="pl-n"><option>1</option><option selected>2</option><option>3</option></select></label><label>Prioridad<select name="obj" id="pl-o"><option value="Reel">Más alcance</option><option value="Carrusel">Más guardados</option></select></label><div><button class="p">Crear borradores</button></div></form>`); },
  sync() { hacer('Audio sincronizado', () => { sincronizar(); }); },
  todo() { hacer('Video listo: sincronizado, sin silencios, con subtítulos y en vertical', () => { sincronizar(); Object.assign(vid(), { corte: true, subs: true, vertical: true }); }); },
  version() { hacer('Versión guardada', () => { const v = vid(); v.version++; emitir('produccion', 'difusion', `Video listo en versión ${v.version}`); }); },
  play() { ui.play = !ui.play; $('#play').textContent = ui.play ? 'Pausar' : 'Reproducir'; if (ui.play) { ult = performance.now(); requestAnimationFrame(paso); } },
  saltar(t) { ui.t = +t; cine(); }, resolver(i) { hacer('', () => { const x = vid().coment[i]; x.ok = !x.ok; }); },
  png() { document.querySelectorAll('#lam canvas').forEach((c, i) => setTimeout(() => { const a = document.createElement('a'); a.download = `${L.slug(P($('#carsel').value).titulo)}-${i + 1}.png`; a.href = c.toDataURL('image/png'); a.click(); }, i * 250)); avisar('Descargando las láminas en PNG'); },
  elegir(id) { ui.post = id; pintar(); }, red(r) { ui.red = r; pintar(); },
  copiar(_, b) { (navigator.clipboard?.writeText(b.dataset.t) || Promise.reject()).then(() => avisar('Copiado'), () => avisar('No se pudo copiar. Seleccione el texto a mano.')); },
  hora(id, b) { if (!id) return; hacer('', () => { const p = P(id), d = hoy0(); d.setDate(d.getDate() + 1); while ((d.getDay() + 6) % 7 !== +b.dataset.d) d.setDate(d.getDate() + 1); p.fecha = iso(d); p.hora = b.dataset.h; }); avisar(`Movida al ${fch(P(id).fecha, { weekday: 'long', day: 'numeric', month: 'short' })}, ${P(id).hora}`, true); },
  publicar(id) {
    let fallos = [];
    hacer('', () => { const p = P(id); p.redes.forEach(r => { if (p.envios[r] !== 'ok') p.envios[r] = S.adaptadores[r] === 'nativa' ? 'error' : 'ok'; }); fallos = p.redes.filter(r => p.envios[r] === 'error');
      if (fallos.length) emitir('difusion', 'estrategia', `«${p.titulo}» no salió en ${fallos.join(', ')}: falta permiso`);
      else { p.estado = 'publicado'; p.fecha = enDias(0); p.m = metricas(C(), p.formato, +p.id.slice(1) + 7); S.semanas[S.cliente][11] += p.m.alcance; emitir('difusion', 'analitica', `«${p.titulo}» publicada; llegaron sus métricas`, 'publicado'); } });
    avisar(fallos.length ? `Falta ${fallos.join(', ')}. Cambie su conexión y reintente; las demás no se repiten.` : 'Publicada (simulado). Las métricas ya están en Analítica.', true);
  },
  decidir(i) { const h = hallazgos()[i]; hacer(`Borrador creado en Estrategia: «${h.titulo}»`, () => { crear({ titulo: h.titulo, formato: h.formato, pilar: h.pilar }); emitir('analitica', 'estrategia', `Nuevo borrador a partir de datos: «${h.titulo}»`, 'decision'); }); },
  informe() { const c = C(), k = kpi(c.id), top = mios('publicado').sort((a, b) => b.m.alcance - a.m.alcance).slice(0, 3); dlg(`<div class="marca" style="background:${c.color}">${X}<h2>${e(c.nombre)}</h2><p>Informe de ${new Date().toLocaleDateString('es-VE', { month: 'long', year: 'numeric' })}</p></div><div class="v">${k.map(x => barra(x.n, `${nf(x.v)} de ${nf(x.meta)}`, x.pct * 100, x.pct < .6)).join('')}<h2 style="margin-top:12px">Lo que más funcionó</h2><ul class="lista">${top.map(p => `<li><div>${e(p.titulo)}<br><small>${p.formato}</small></div><b>${nf(p.m.alcance)}</b></li>`).join('')}</ul><h2>Siguiente mes</h2>${hallazgos().map(h => `<p><b>${e(h.t)}.</b> ${e(h.d)}</p>`).join('')}<div class="np"><button class="p" data-a="imprimir">Guardar en PDF</button></div></div>`); },
  imprimir() { window.print(); },
  upsell() { const u = upsell(S.cliente); ui.fac = { ...ui.fac, concepto: u.t, usd: u.usd }; pintar(); $('#f-concepto').scrollIntoView({ block: 'center' }); avisar('Propuesta cargada en la proforma'); },
  proforma() { hacer('Proforma creada con la tasa bloqueada', () => { const f = ui.fac, calc = calcF(); if (!f.concepto.trim()) throw new Error('Falta el concepto.'); const d = { id: 'd' + (Math.max(...S.docs.map(x => +x.id.slice(1))) + 1), tipo: 'Proforma', num: sigNum('Proforma', 'PF'), control: '', via: '', c: S.cliente, concepto: f.concepto, fecha: enDias(0), vence: enDias(15), usd: +f.usd, tasa: S.tasa, exento: !!f.exento, estado: 'pendiente', calc }; S.docs.unshift(d); emitir('clientes', 'clientes', `${d.num} creada a ${nf(S.tasa, 4)} Bs./USD`, 'proforma'); }); },
  verdoc(id) { const d = S.docs.find(x => x.id === id), c = C(d.c); dlg(`${X}<div class="v"><h2>${d.tipo} ${d.num}</h2><p>${e(c.nombre)}, RIF ${c.rif}<br>${e(d.concepto)}<br>${fch(d.fecha, { day: 'numeric', month: 'long', year: 'numeric' })}</p>${d.tipo === 'Proforma' ? '<div class="ok">Documento interno, sin valor fiscal.</div>' : `<div class="ok">N.º de control: ${e(d.control)}<br>Vía: ${e(d.via)}. ${d.ref ? 'Afecta a ' + d.ref + '. ' : ''}No se puede editar; se corrige con una nota.</div>`}${filas(d.calc, d)}<p class="sub">Documento de demostración, sin validez ante el SENIAT.</p><div class="np"><button data-a="imprimir">Guardar en PDF</button></div></div>`); },
  cobrar(id) { hacer('Pago registrado', () => { const d = S.docs.find(x => x.id === id); d.estado = 'cobrada'; emitir('clientes', 'estrategia', `${d.num} cobrada; se recalcula la salud del cliente`); }); },
  fiscal(id) { const d = S.docs.find(x => x.id === id); dlg(`${X}<h2>Emitir factura desde ${d.num}</h2><p style="margin:10px 0 18px">El sistema no inventa números de control. Los da una imprenta autorizada, por internet o en papel ya numerado. Después de emitir no se puede editar.</p><form data-f="fiscal" data-id="${id}" class="v"><label>Vía de emisión<select id="via" name="via"><option value="digital">Imprenta digital (respuesta simulada)</option><option value="libre">Forma libre, papel prenumerado</option></select></label><label id="ctl" hidden>Número de control impreso en el papel<input name="control" id="control" pattern="\\d{2}-\\d{6,8}" placeholder="00-000103" title="Dos dígitos, guion y de seis a ocho dígitos"></label><div><button class="p">Emitir factura</button></div></form>`); },
  nc(id) { const d = S.docs.find(x => x.id === id); dlg(`${X}<h2>Anular ${d.num} con nota de crédito</h2><p style="margin:12px 0 18px">La factura se queda como está. La nota resta ${bs(d.calc.aPagar)} con la misma tasa del documento original. Esto no se puede deshacer.</p><button class="p" data-a="ncSi" data-id="${id}">Emitir nota de crédito</button>`); },
  ncSi(id) { cerrar(); hacer('Nota de crédito emitida', () => { const d = S.docs.find(x => x.id === id); d.estado = 'anulada'; S.docs.unshift({ ...d, id: 'd' + (Math.max(...S.docs.map(x => +x.id.slice(1))) + 1), tipo: 'Nota de crédito', num: sigNum('Nota de crédito', 'NC'), ref: d.num, control: 'Simulado', via: 'Imprenta digital (simulada)', fecha: enDias(0), estado: 'emitida', concepto: `Anula ${d.num}`, calc: L.notaCredito(d) }); emitir('clientes', 'clientes', `Nota de crédito sobre ${d.num}`); }, true); }
};
function sincronizar() { const t = toma(), { ms, confianza } = L.correlar(t.cam, t.mic); vid().sync = { ms, confianza }; emitir('produccion', 'produccion', `Audio alineado: ${nf(ms)} ms`, 'sync'); }
const F = {
  pieza(d, f) { const id = f.dataset.id, redes = d.getAll('redes'); if (!redes.length) return avisar('Elija al menos una red.'); const x = { ...Object.fromEntries(['titulo', 'copy', 'fecha', 'hora', 'formato', 'pilar'].map(k => [k, d.get(k).trim()])), redes }; cerrar(); hacer('Pieza guardada', () => { if (!id) return crear(x); const p = P(id); if (p.titulo !== x.titulo || p.copy !== x.copy) p.estado = 'borrador'; Object.assign(p, x); }); },
  cambios(d, f) { cerrar(); hacer('El cliente pidió cambios. Vuelve a borrador.', () => { const p = P(f.dataset.id); p.estado = 'borrador'; p.nota = d.get('nota'); emitir('estrategia', 'produccion', `Cambios pedidos en «${p.titulo}»: ${p.nota}`); }); },
  plan(d) { cerrar(); const n = +d.get('n'), obj = d.get('obj'), c = C(), libres = []; for (let i = 0; i < 4; i++) c.pilares.forEach(p => { const t = c.ideas[p]?.[i]; if (t && !S.posts.some(x => x.titulo === t)) libres.push([p, t]); }); const tot = Math.min(n * 4, libres.length); if (!tot) return avisar('Ya se usaron todas las ideas de ejemplo de esta marca.'); const mez = [obj, obj === 'Reel' ? 'Carrusel' : 'Reel', obj, 'Imagen']; hacer(`${tot} borradores creados`, () => { for (let i = 0; i < tot; i++) crear({ titulo: libres[i][1], pilar: libres[i][0], formato: mez[i % 4], fecha: enDias(3 + Math.floor(i * 7 / n)), hora: ui.mejor?.h || '18:00' }); emitir('estrategia', 'produccion', `Plan del mes con ${tot} borradores`); }); },
  coment(d) { hacer('', () => { vid().coment.push({ t: Math.floor(ui.t), txt: d.get('txt'), ok: false }); vid().coment.sort((a, b) => a.t - b.t); }); },
  correo(d) { hacer('Envío simulado; resultados listos', () => { const s = segs().find(x => x[0] === d.get('seg')), r = L.azar(S.correos.length * 31 + s[1]), ent = Math.round(s[1] * .975), ab = Math.round(ent * (.24 + r() * .18)); S.correos.unshift({ c: S.cliente, asunto: d.get('asunto'), ent, ab, cl: Math.round(ab * (.1 + r() * .12)) }); emitir('difusion', 'analitica', `Correo «${d.get('asunto')}» con aperturas y clics`); }); },
  minuta(d) { hacer('Minuta guardada; el contacto cuenta para la salud', () => { S.minutas[S.cliente].unshift([enDias(0), d.get('txt')]); emitir('clientes', 'estrategia', 'Minuta nueva con acuerdos del cliente'); }); },
  fiscal(d, f) { const libre = d.get('via') === 'libre', ctl = d.get('control').trim(); if (libre && S.docs.some(x => x.control === ctl)) return avisar('Ese número de control ya se usó.'); cerrar(); hacer('Factura emitida (demostración)', () => { const x = S.docs.find(q => q.id === f.dataset.id); const pf = x.num; Object.assign(x, { num: sigNum('Factura', 'F'), tipo: 'Factura', via: libre ? 'Forma libre' : 'Imprenta digital (simulada)', control: libre ? ctl : 'Simulado', fecha: enDias(0) }); emitir('clientes', 'analitica', `${pf} pasó a factura ${x.num}`, 'fiscal'); }, true); }
};
document.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (b) A[b.dataset.a]?.(b.dataset.id, b); });
document.addEventListener('submit', ev => { const f = ev.target.closest('[data-f]'); if (f) { ev.preventDefault(); F[f.dataset.f](new FormData(f), f); } });
document.addEventListener('input', ev => { const t = ev.target, d = t.dataset; if (t.id === 'tiempo') { ui.t = +t.value; cine(); } if (d.fac) { ui.fac[d.fac] = d.fac === 'exento' ? !!t.value : t.value; if (d.fac === 'pct') $('#f-pctt').textContent = t.value + ' %'; previa(); } if (d.g) { S[d.g] = t.type === 'checkbox' ? t.checked : +t.value; guardar(); previa(); } });
document.addEventListener('change', ev => {
  const t = ev.target, d = t.dataset;
  if (t.id === 'cliente') A.cliente(t.value);
  else if (t.id === 'carsel') { ui.car = t.value; laminas(); }
  else if (t.id === 'via') { $('#ctl').hidden = t.value !== 'libre'; $('#control').required = t.value === 'libre'; }
  else if (d.c) hacer('Matriz de marca actualizada', () => C()[d.c] = d.c === 'prohibidas' ? t.value.split(',').map(s => s.trim()).filter(Boolean) : t.value);
  else if (d.meta) hacer('Meta actualizada', () => { if (!(+t.value > 0)) throw new Error('La meta debe ser mayor que cero.'); C().metas[d.meta] = +t.value; }) || pintar();
  else if (d.v) hacer('', () => { const v = vid(); v[d.v] = t.type === 'checkbox' ? t.checked : +t.value; if (d.v === 'desfase' || d.v === 'ruido') v.sync = null; });
  else if (d.ad) hacer(`${d.ad}: conexión cambiada`, () => S.adaptadores[d.ad] = t.value);
  else if (d.p) hacer('Primer comentario guardado', () => P(d.id)[d.p] = t.value);
});
addEventListener('hashchange', () => { ui.play = false; $('#aviso').hidden = true; if ($('#dlg').open) cerrar(); pintar(); scrollTo(0, 0); });
let an; addEventListener('resize', () => { cancelAnimationFrame(an); an = requestAnimationFrame(() => { ondas(); linea(); }); });
matchMedia('(prefers-color-scheme:dark)').addEventListener('change', ondas);
pintar(); document.fonts?.load('700 40px "Space Grotesk"').then(() => { laminas(); cine(); });
}
