'use strict';
// Delivery: lo que ve quien reparte y lo que organiza el negocio. Solo definiciones; se carga antes que app.js.
const MOTIVO = ['No contesta', 'La dirección no es correcta', 'No tiene cómo pagar', 'El pedido se dañó'];
const reps = () => US.filter(u => u.activo && u.rol !== 'dueno' && u.permisos.reparto), repDe = p => reps().find(u => u.id === p.rep) || null;
const abiertoD = p => p.zona && p.est < 4, debeP = p => Math.max(0, p.total - p.abono), hoyE = p => p.est === 4 && p.entrego && D.fecha(new Date(p.entrego)) === hoyT;
const ahora = () => { const d = new Date(); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const hora12 = h => { const [a, m] = h.split(':'); return `${a % 12 || 12}:${m} ${a < 12 ? 'am' : 'pm'}`; };
const tarde = p => p.est < 4 && (p.para < hoyT || (p.para === hoyT && !!p.hora && p.hora < ahora()));
const cuando = p => tarde(p) ? et('rojo', p.para < hoyT ? 'Atrasado' : 'Tarde, era a las ' + hora12(p.hora), 'reloj') : p.para === hoyT ? et('ambar', p.hora ? 'Hoy a las ' + hora12(p.hora) : 'Hoy', 'reloj') : `<span class="sub">${fl(p.para)}${p.hora ? ', ' + hora12(p.hora) : ''}</span>`;
const porHora = (a, b) => (a.para + (a.hora || '99')).localeCompare(b.para + (b.hora || '99')) || a.zona.localeCompare(b.zona);
const minutos = p => p.salio && p.entrego ? Math.max(1, Math.round((p.entrego - p.salio) / 6e4)) : null;

// ---------- Mapas y mensajes ----------
const lugar = p => [p.dir, p.zona, 'Maturín, Monagas, Venezuela'].filter(Boolean).join(', ');
const mapa = p => L.enlaceMapa(p.ubi) || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(lugar(p));
const ruta = l => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(lugar(l.at(-1))) + (l.length > 1 ? '&waypoints=' + encodeURIComponent(l.slice(0, -1).map(lugar).join('|')) : '');
const link = (h, i, t, c) => `<a class="bt ${c || ''}" href="${esc(h)}" target="_blank" rel="noopener">${ic(i)}${t}</a>`;
const waA = (tel, t) => `https://wa.me/${L.telWa(tel)}?text=${encodeURIComponent(t)}`;
const vuelto = p => p.paga > debeP(p) && debeP(p) ? p.paga - debeP(p) : 0;
const cobra = p => debeP(p) ? `Cobra ${usd(debeP(p))}` : 'Ya está pagado';
const paraRep = p => `*Pedido para ${p.quien}*\n${p.que}\n${p.hora ? 'Entregar a las ' + hora12(p.hora) + '\n' : ''}Zona: ${p.zona}\nDirección: ${p.dir || 'pregúntale al cliente'}\n${p.tel ? 'Teléfono: ' + p.tel + '\n' : ''}${cobra(p)}${debeP(p) ? ` (Bs ${nf(debeP(p) * S.tasa / 100)})` : ''}${vuelto(p) ? `. Lleva ${usd(vuelto(p))} de vuelto` : ''}\nMapa: ${mapa(p)}`;

// ---------- Datos de ejemplo ----------
function conDelivery(l) { // completa los pedidos de ejemplo; todos los datos son inventados
  const h = m => { const d = new Date(HOY.getTime() + m * 6e4); return D.fecha(d) === hoyT ? String(d.getHours()).padStart(2, '0') + ':' + (d.getMinutes() < 30 ? '00' : '30') : '23:30'; };
  const X = { p0: ['Calle 4, casa 12. Portón verde', h(120), 0], p1: ['Av. principal, edificio Las Palmas, piso 2', h(60), 'u4', 0], p3: ['Galpón 7, al lado de la ferretería', '15:00', 0, 3000], p5: ['Calle 9 con carrera 3, casa 21', h(30), 'u4', 2000] };
  l.forEach((p, i) => { const x = X[p.id]; p.tel ??= '0400-555010' + i; if (x && p.dir === undefined) { const e = D.ENVIO[p.zona]; Object.assign(p, { dir: x[0], hora: x[1], rep: x[2] || '', paga: x[3] || 0, envio: e }); p.total += e; if (p.abono === p.total - e) p.abono = p.total; if (p.est === 3) p.salio = Date.now() - 9 * 6e4; } });
  if (!l.some(p => p.id === 'p6')) {
    const m = Date.now(), n = (id, que, quien, zona, dir, tot, ab, est, extra) => ({ id, que, quien, zona, dir, tel: '0400-555010' + id.slice(1), envio: D.ENVIO[zona], total: tot + D.ENVIO[zona], abono: ab ? tot + D.ENVIO[zona] : 0, para: hoyT, est, paga: 0, rep: '', ...extra });
    l.push(n('p6', 'Torta fría tres leches', 'Julio Marín', 'Tipuro', 'Calle 2, quinta La Esperanza', 1800, 0, 2, { hora: h(60), paga: 2500 }), n('p7', 'Tequeños, 3 docenas', 'Nora Díaz', 'Tipuro', 'Residencias Moriche, torre B', 1800, 1, 2, { hora: h(90) }),
      n('p8', 'Torta de chocolate molde 22', 'Irene Salas', 'Centro', 'Calle 7, local 3', 2400, 1, 4, { rep: 'u4', hora: h(-90), salio: m - 130 * 6e4, entrego: m - 112 * 6e4, cobro: { m: 'usd', t: 2600, rep: 'u4' } }), n('p9', 'Pasapalos, 5 docenas', 'Tomás Vera', 'Zona Industrial', 'Oficinas del galpón 2', 3000, 1, 4, { rep: 'u4', hora: h(-60), salio: m - 95 * 6e4, entrego: m - 64 * 6e4, cobro: { m: 'pmovil', t: 3350, rep: 'u4' } }));
  }
  return l;
}

// ---------- Pantalla de quien reparte ----------
const mios = () => pedidos().filter(p => p.zona && p.rep === quien().id);
const porRendir = id => pedidos().filter(p => p.cobro && p.cobro.rep === id && !p.cobro.rendido && ['usd', 'bs'].includes(p.cobro.m));
const enMano = l => ({ usd: suma(l.filter(p => p.cobro.m === 'usd').map(p => p.cobro), 't'), bs: suma(l.filter(p => p.cobro.m === 'bs').map(p => ({ t: p.cobro.bs })), 't') });
const billetes = x => [x.usd ? usd(x.usd) : '', x.bs ? bs(x.bs) : ''].filter(Boolean).join(' y ') || '$0,00';
function tarjetaRep(p, sig) {
  const de = debeP(p), vu = vuelto(p);
  return `<article class="envio${sig ? ' sig' : ''}"><div class="f en">${cuando(p)}<span class="et azul">${ic('pin')}${esc(p.zona)}</span></div><h2>${esc(p.quien)}</h2><p class="dir">${esc(p.dir || 'Sin dirección: llama al cliente')}</p><p class="sub">${esc(p.que)}</p>
  <div class="cobrar ${de ? 'ambar' : 'verde'}">${de ? `<div><span>Cobra</span><strong>${usd(de)}</strong><span>${bs(Math.round(de * S.tasa))}</span></div>${vu ? `<div><span>Paga con ${usd(p.paga)}</span><b>Lleva ${usd(vu)} de vuelto</b></div>` : ''}` : `<b>${ic('si')} Ya está pagado, no cobres</b>`}</div>
  ${p.est >= 2 ? `<div class="tres">${link(mapa(p), 'pin', 'Mapa')}${p.tel ? link('tel:' + p.tel.replace(/[^\d+]/g, ''), 'tel', 'Llamar') : ''}${link(waA(p.tel, `¡Hola ${corto(p.quien)}! Soy ${corto(quien().nombre)}, de Minions. ${p.est === 3 ? 'Voy en camino con tu pedido.' : 'Pronto salgo con tu pedido.'}${de ? ` El total por pagar es ${usd(de)}.` : ''}`), 'msj', 'Avisar')}</div>` : ''}
  ${p.inc ? `<div class="resp" style="background:var(--rojob)"><b>Avisaste: ${esc(p.inc.m)}.</b> Quedó anotado. Si se resolvió, sigue con la entrega.</div>` : ''}
  ${p.est < 2 ? '<p class="sub" style="margin:12px 0 0">Todavía se está preparando.</p>' : p.est === 2 ? `<button class="pri ancho" data-sale="${p.id}">Salir a entregar</button>` : U.ent === p.id ? `<div class="resp"><b>¿Cómo te pagó?</b><div class="f" style="margin-top:10px">${[['usd', 'Dólares'], ['bs', 'Bolívares'], ['pmovil', 'Pago Móvil'], ['zelle', 'Zelle'], ['debe', 'Quedó debiendo']].map(([k, t]) => `<button data-cobro="${k}" data-id="${p.id}">${t}</button>`).join('')}</div></div>` : `<button class="pri ancho" data-entrega="${p.id}">Ya lo entregué</button>`}
  ${p.est === 3 && !p.inc ? `<details><summary>Tuve un problema</summary><div class="f">${MOTIVO.map((m, i) => `<button data-inc="${i}" data-id="${p.id}">${m}</button>`).join('')}</div></details>` : ''}</article>`;
}
const VR = {
  reparto() {
    const l = mios(), cam = l.filter(p => p.est === 3).sort(porHora), li = l.filter(p => p.est === 2).sort(porHora), pre = l.filter(p => p.est < 2).sort(porHora), he = l.filter(hoyE), re = porRendir(quien().id), mano = enMano(re), n = cam.length + li.length, activos = cam.length ? cam : li;
    const fr = cam.length ? `Vas en camino con ${plural(cam.length, 'pedido', 'pedidos')}.` : li.length ? `${plural(li.length, 'pedido listo', 'pedidos listos')} para salir.` : pre.length ? 'Tu próximo pedido se está preparando.' : 'No tienes pedidos asignados por ahora.';
    return `<section class="hero"><div><h1>${saludo()}, ${esc(quien().nombre)}!</h1><p>${fr}</p></div>${escena('', 1)}</section>
    <div class="kpi tri"><div><span class="sub">Por entregar</span><strong>${n}</strong></div><div><span class="sub">Entregados hoy</span><strong>${he.length}</strong></div><div><span class="sub">${S.pagoRep ? 'Ganaste hoy' : 'Llevas en efectivo'}</span><strong>${S.pagoRep ? usd(he.length * S.pagoRep) : billetes(mano)}</strong></div></div>
    ${mano.usd || mano.bs ? `<section class="card todo efe">${ic('plata')}<div><b>Llevas ${billetes(mano)} en efectivo</b><div class="sub">Entrégalo en caja al volver. Ahí lo marcan como recibido.</div></div></section>` : ''}
    ${li.length > 1 || activos.length > 1 ? `<div class="f" style="margin-top:16px">${li.length > 1 ? `<button class="pri" data-a="salirtodo">Salir con los ${li.length} listos</button>` : ''}${activos.length > 1 ? link(ruta(activos.slice(0, 4)), 'pin', activos.length > 4 ? 'Ver ruta de los 4 primeros' : 'Ver la ruta completa') : ''}</div>` : ''}
    ${cam.length ? `<h2 class="tt">En camino</h2><div class="envios">${cam.map((p, i) => tarjetaRep(p, !i)).join('')}</div>` : ''}${li.length ? `<h2 class="tt">Listos para llevar</h2><div class="envios">${li.map((p, i) => tarjetaRep(p, !i && !cam.length)).join('')}</div>` : ''}${pre.length ? `<h2 class="tt">Vienen después</h2><div class="envios">${pre.map(p => tarjetaRep(p)).join('')}</div>` : ''}
    ${he.length ? `<section class="card"><h2>Entregados hoy</h2><ul class="li">${he.map(p => `<li><div><b>${esc(p.quien)}</b><div class="sub">${esc(p.zona)}${minutos(p) ? `, ${minutos(p)} min` : ''}</div></div>${p.cobro ? et('verde', `${usd(p.cobro.t)} ${PAGO[p.cobro.m].split(' ')[0]}`) : debeP(p) ? et('ambar', 'Quedó debiendo') : et('verde', 'Estaba pagado')}</li>`).join('')}</ul></section>` : ''}`;
  },

  // ---------- Pantalla del negocio ----------
  despacho() {
    const ab = pedidos().filter(abiertoD).sort(porHora), sin = ab.filter(p => !repDe(p)), con = ab.filter(p => repDe(p)), prob = ab.filter(p => p.inc), rs = reps(), he = pedidos().filter(p => p.zona && hoyE(p)), ms = he.map(minutos).filter(Boolean), at = he.filter(p => !p.hora || ahoraDe(p.entrego) <= p.hora).length;
    const gz = {}; for (const p of sin.filter(p => p.para <= hoyT)) (gz[p.zona] ??= []).push(p); const junta = Object.entries(gz).filter(x => x[1].length > 1), hz = {}; for (const p of he) hz[p.zona] = (hz[p.zona] || 0) + 1;
    const sel = p => rs.length ? `<label class="sub">Lo lleva<select id="rep_${p.id}" data-rep="${p.id}"><option value="">Sin repartidor</option>${rs.map(u => `<option value="${u.id}"${p.rep === u.id ? ' selected' : ''}>${esc(u.nombre)}</option>`).join('')}</select></label>` : '';
    const car = p => `<article class="envio"><div class="f en">${cuando(p)}${et(p.est === 3 ? 'azul' : p.est === 2 ? 'verde' : 'ambar', p.est === 3 ? 'En camino' : EST[p.est], p.est === 2 ? 'si' : 'reloj')}</div><h2>${esc(p.quien)}</h2><p class="sub">${esc(p.que)}</p><p><b>${esc(p.zona)}</b>${p.dir ? '. ' + esc(p.dir) : ''}<br><span class="sub">${cobra(p)}${vuelto(p) ? `, lleva ${usd(vuelto(p))} de vuelto` : ''}</span></p>${p.inc ? `<div class="resp" style="background:var(--rojob)"><b>${esc(p.inc.m)}</b><div class="f" style="margin-top:8px"><button data-reint="${p.id}">Volver a intentar</button>${p.tel ? link(waA(p.tel, `¡Hola ${corto(p.quien)}! Te escribe Minions por tu pedido. ¿Nos ayudas a coordinar la entrega?`), 'msj', 'Escribir al cliente') : ''}</div></div>` : ''}${sel(p)}${repDe(p) ? `<div style="margin-top:10px">${link('https://wa.me/?text=' + encodeURIComponent(paraRep(p)), 'msj', `Enviárselo a ${esc(corto(repDe(p).nombre))}`)}</div>` : ''}</article>`;
    return `<h1>${prob.length ? `${plural(prob.length, 'entrega tiene', 'entregas tienen')} un problema` : sin.length ? `${plural(sin.length, 'pedido', 'pedidos')} sin repartidor` : ab.length ? 'Todo el delivery está asignado' : 'No hay deliverys pendientes'}</h1><p>Elige quién lleva cada pedido. Luego envíaselo por WhatsApp con un toque.</p>
    <div class="kpi"><div><span class="sub">Por entregar</span><strong>${ab.length}</strong></div><div><span class="sub">En camino</span><strong>${ab.filter(p => p.est === 3).length}</strong></div><div><span class="sub">Tiempo promedio</span><strong>${ms.length ? Math.round(ms.reduce((a, b) => a + b, 0) / ms.length) + ' min' : 'Sin datos'}</strong></div><div><span class="sub">A tiempo hoy</span><strong>${he.length ? `${at} de ${he.length}` : 'Sin datos'}</strong></div></div>
    ${rs.length ? '' : `<section class="card"><b>Todavía no hay quien reparta.</b><p>Agrega una persona con el rol Delivery.</p>${puede('dueno') ? '<a class="bt pri" href="#usuarios">Agregar persona</a>' : ''}</section>`}
    ${junta.length && rs.length ? `<section class="card todo junta">${ic('pin')}<div><b>${junta.map(([z, l]) => `${l.length} pedidos van a ${esc(z)}`).join(' y ')}</b><div class="sub">Si van en el mismo viaje, ahorras tiempo y gasolina.</div></div></section>` : ''}
    ${sin.length ? `<div class="f en tt"><h2>Sin repartidor</h2>${rs.length ? '<button class="pri" data-a="autoasigna">Repartir por zona</button>' : ''}</div><div class="envios">${sin.map(car).join('')}</div>` : ''}${con.length ? `<h2 class="tt">Asignados</h2><div class="envios">${con.map(car).join('')}</div>` : ''}
    <h2 class="tt">Quién reparte</h2><div class="tarj">${rs.map(u => { const m = porRendir(u.id), x = enMano(m), c = ab.filter(p => p.rep === u.id), e = he.filter(p => p.rep === u.id).length; return `<article><div class="f" style="flex-wrap:nowrap">${cara(u)}<div><b>${esc(u.nombre)}</b><div class="sub">${c.some(p => p.est === 3) ? 'En la calle' : 'Disponible'}. ${plural(c.length, 'pendiente', 'pendientes')}, ${plural(e, 'entregado hoy', 'entregados hoy')}</div></div></div>${m.length ? `<p style="margin:12px 0 10px">Trae <b>${billetes(x)}</b> de ${plural(m.length, 'pedido', 'pedidos')}.</p><button data-rinde="${u.id}">Recibí el dinero</button>` : '<p class="sub" style="margin:12px 0 0">No tiene efectivo por entregar.</p>'}${S.pagoRep ? `<div class="sub" style="margin-top:10px">Le toca hoy: ${usd(e * S.pagoRep)}</div>` : ''}</article>`; }).join('')}</div>
    <div class="g2">${he.length ? `<section class="card"><h2>Entregas de hoy por zona</h2>${barras(Object.entries(hz).sort((a, b) => b[1] - a[1]).map(([n, v]) => ({ n, v, x: v })))}${S.pagoRep ? `<div class="resp">Cobraste ${usd(suma(he.map(p => ({ t: p.envio || 0 })), 't'))} en envíos y te toca pagar ${usd(he.length * S.pagoRep)} a quienes reparten.</div>` : ''}</section>` : ''}
    ${puede('dueno') ? `<section class="card"><h2>Precio del envío</h2><span class="sub">Se suma solo al agregar un pedido.</span><ul class="li">${D.zonas.map((z, i) => `<li><div>${esc(z)}</div><input type="number" inputmode="decimal" min="0" step="0.25" id="en_${i}" data-envio="${esc(z)}" value="${(S.envios[z] || 0) / 100}" aria-label="Envío a ${esc(z)} en dólares" style="width:104px"></li>`).join('')}<li><div><b>Pago por cada entrega</b><div class="sub">Escribe 0 si pagas de otra forma.</div></div><input type="number" inputmode="decimal" min="0" step="0.25" id="pagorep" value="${S.pagoRep / 100}" aria-label="Pago por entrega en dólares" style="width:104px"></li></ul></section>` : ''}</div>`;
  }
};
const ahoraDe = t => { const d = new Date(t); return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0'); };
const AR = {
  salirtodo: () => { const l = mios().filter(p => p.est === 2); l.forEach(p => { p.est = 3; p.salio = Date.now(); }); anotar('Salida a entregar'); ver(); scrollTo(0, 0); aviso(`Saliste con ${plural(l.length, 'pedido', 'pedidos')}. ¡Buen viaje!`); },
  autoasigna: () => { const rs = reps().map(u => ({ id: u.id, n: pedidos().filter(p => abiertoD(p) && p.rep === u.id).length })), r = L.repartir(pedidos().filter(p => abiertoD(p) && !repDe(p)), rs); for (const p of pedidos()) if (r[p.id]) p.rep = r[p.id]; anotar('Delivery asignado'); ver(); aviso(`${plural(Object.keys(r).length, 'pedido asignado', 'pedidos asignados')} por zona.`); }
};
function entregado(p, m) { const de = debeP(p); if (de && m !== 'debe') { p.cobro = { m, t: de, rep: p.rep, bs: m === 'bs' ? Math.round(de * S.tasa) : 0 }; p.abono = p.total; } p.est = 4; p.entrego = Date.now(); delete p.inc; U.ent = null; anotar('Pedido entregado'); ver(); fiesta(); aviso(`Entregado a ${p.quien}.`); }
function clicRep(d) {
  if (!['sale', 'entrega', 'cobro', 'inc', 'reint', 'rinde'].some(k => d[k] !== undefined)) return false;
  if (d.rinde || d.reint) { if (!puede('despacho')) return true; if (d.reint) { const p = pedidos().find(x => x.id === d.reint); delete p.inc; p.est = 2; delete p.salio; anotar('Reintento de entrega'); ver(); } else { const l = porRendir(d.rinde), x = billetes(enMano(l)); l.forEach(p => { p.cobro.rendido = Date.now(); p.cobro.recibe = yo().nombre; }); anotar('Dinero de delivery recibido'); ver(); aviso(`Recibiste ${x}.`); } return true; }
  const p = pedidos().find(x => x.id === (d.sale || d.entrega || d.id)); if (!p || !puede('reparto') || p.rep !== quien().id) return true; // nadie toca pedidos de otra persona
  if (d.sale) { p.est = 3; p.salio = Date.now(); anotar('Salida a entregar'); ver(); } else if (d.entrega) { if (debeP(p)) { U.ent = p.id; ver(); } else entregado(p); } else if (d.cobro) entregado(p, d.cobro); else { p.inc = { m: MOTIVO[+d.inc], h: Date.now() }; anotar('Problema en entrega'); ver(); aviso('Listo, quedó anotado. Llama también al negocio.'); }
  return true;
}
document.addEventListener('change', e => {
  const t = e.target, v = Number(t.value); if (t.dataset.rep && puede('despacho')) { const p = pedidos().find(x => x.id === t.dataset.rep); p.rep = t.value; if (p.est === 3) { p.est = 2; delete p.salio; } anotar('Delivery asignado'); ver(); aviso(p.rep ? `Lo lleva ${repDe(p).nombre}.` : 'Quedó sin repartidor.'); }
  else if ((t.dataset.envio || t.id === 'pagorep') && puede('dueno')) { if (!(v >= 0) || t.value === '') aviso('Escribe un número válido.'); else { t.id === 'pagorep' ? S.pagoRep = L.cent(v) : S.envios[t.dataset.envio] = L.cent(v); anotar('Tarifa de delivery'); aviso('Precio guardado.'); } ver(); }
});
