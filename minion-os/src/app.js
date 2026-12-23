{
'use strict';
const $ = s => document.querySelector(s), esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nf = (n, d = 2) => n.toLocaleString('es-VE', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: true });
const usd = c => (c < 0 ? '−' : '') + '$' + nf(Math.abs(c) / 100), usd0 = c => (c < 0 ? '−' : '') + '$' + nf(Math.abs(c) / 100, 0), usdf = n => usd(L.cent(n)), bs = c => (c < 0 ? '−' : '') + 'Bs ' + nf(Math.abs(c) / 100), pct = (m, d = 0) => nf(m * 100, d) + '%';
const plural = (n, a, b) => `${nf(n, 0)} ${n === 1 ? a : b}`, uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8), copia = o => JSON.parse(JSON.stringify(o));
const IC = { inicio: 'M3 11l9-8 9 8v10h-6v-6H9v6H3z', prod: 'M4 20V10M10 20V4M16 20v-8M22 20H2', sube: 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4', dia: 'M9 11l3 3 8-8M20 12v8H4V4h11', cli: 'M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8M22 21v-2a4 4 0 00-3-3.9M16 3.1a4 4 0 010 7.8', sis: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.500-1-8-4-8-9V6zM9 12l2 2 4-4', si: 'M5 12l5 5L20 7', no: 'M6 6l12 12M18 6L6 18', ojo: 'M12 8v5M12 17v.01M12 3l10 18H2z', plata: 'M12 2v20M17 6H9.500a3.500 3.500 0 000 7h5a3.500 3.500 0 010 7H6', reloj: 'M12 7v5l3 3M12 21a9 9 0 100-18 9 9 0 000 18', combo: 'M8 12h8M12 8v8M4 4h16v16H4z', msj: 'M21 12a8 8 0 01-12 7l-5 1 1-5a8 8 0 1116-3z', red: 'M5 13a10 10 0 0114 0M8.500 16.500a5 5 0 017 0M12 20v.01M2 9a15 15 0 0120 0', arch: 'M14 3H6v18h12V7zM14 3v4h4', baja: 'M12 4v12M7 11l5 5 5-5M4 20h16', arriba: 'M12 19V5M6 11l6-6 6 6', abajo: 'M12 5v14M6 13l6 6 6-6', caja: 'M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5M12 13v8' };
const ic = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${IC[k]}"/></svg>`;
const ICE = { rojo: 'no', ambar: 'ojo', verde: 'si' }, et = (c, t, i) => `<span class="et ${c}">${ic(i || ICE[c])}${t}</span>`;
const DS = ['dom', 'lun', 'mar', 'mié', 'jue', 'vie', 'sáb'], DL = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'], hh = h => (h % 12 || 12) + (h < 12 ? ' am' : ' pm');
const fc = d => { const [, m, x] = d.split('-'); return +x + '/' + +m; }, fl = d => DL[L.diaSem(d)] + ' ' + fc(d);
const HOY = new Date(), hoyT = D.fecha(HOY), H = D.historia(HOY), P0 = Object.fromEntries(D.productos.map(p => [p.id, p])), SKUS = new Set(Object.keys(P0));
const NOM = Object.fromEntries(D.clientes.map(c => [c.cedula, c.nombre]));
const FEJ = H.flatMap(f => f.items.map(i => ({ f: f.id, d: f.dia, h: f.h, c: f.cedula, n: NOM[f.cedula] || '', s: i.sku, q: i.cant, t: i.total, m: f.metodo })));
const PAGO = { usd: 'Dólares en efectivo', zelle: 'Zelle', bs: 'Bolívares en efectivo', pmovil: 'Pago Móvil', punto: 'Punto de venta', otro: 'Sin identificar' }, KP = { pmovil: 's1', punto: 's2', usd: 's3', bs: 's4', zelle: 's5', otro: 'sub' };
const EST = ['Pendiente', 'En producción', 'Listo', 'En delivery', 'Entregado'];

// ---------- Estado ----------
const inicial = () => ({ v: 2, tasa: 400, tasaDe: '', precios: {}, conteos: {}, contado: {}, cierres: [], facturas: [], lote: 0, cola: [], nube: [], ultima: '', pasos: [], tasaRevisar: null, falla: { red: 0, bcv: 0, cristy: 0 },
  pedidos: [['Torta con relleno molde 22', 'Ana Rivas', 'Centro', 2000, 1000, 0, 1], ['Torta de chocolate molde 22', 'Carlos Lara', 'Tipuro', 2400, 2400, 0, 2], ['Tequeños, 4 docenas', 'Rosa Bello', '', 2400, 1200, 1, 0], ['Torta de chocolate molde 22', 'Paola Brito', 'Zona Industrial', 2400, 0, 1, 0], ['Torta con relleno molde 22', 'Miguel Tovar', '', 2000, 2000, 2, 0], ['Tequeños, 2 docenas', 'Elena Prado', 'El Silencio / La Floresta', 1200, 600, 0, 3]].map(([que, quien, zona, total, abono, en, est], i) => ({ id: 'p' + i, que, quien, zona, total, abono, para: D.fecha(D.dia(HOY, -en)), est })) });
const lee = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
let sinDisco = false; const pon = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); sinDisco = false; } catch { sinDisco = true; } };
const vale = s => s && s.v === 2 && s.tasa > 0 && Array.isArray(s.pedidos) && Array.isArray(s.cola) && s.falla;
let resp = lee('minion2.respaldos'), avisoIni = ''; if (!Array.isArray(resp)) resp = [];
let S = lee('minion2.estado');
if (!vale(S)) { let habia = false; try { habia = !!localStorage.getItem('minion2.estado'); } catch {} const b = resp.find(r => vale(r.s)); S = b ? copia(b.s) : inicial(); if (habia) avisoIni = b ? 'Los datos estaban dañados. Se recuperó el último respaldo.' : 'Los datos estaban dañados. Se reinició el demo.'; }
// Los archivos cargados pueden ser grandes: van a IndexedDB, no a localStorage.
const idb = f => new Promise((ok, mal) => { const a = indexedDB.open('minion2', 1); a.onupgradeneeded = () => a.result.createObjectStore('d'); a.onerror = () => mal(a.error); a.onsuccess = () => { const t = a.result.transaction('d', 'readwrite'), r = f(t.objectStore('d')); t.oncomplete = () => { a.result.close(); ok(r.result); }; t.onabort = () => mal(t.error); }; });
let MIO = null, U = { per: 'sem', prod: null, sube: 20, ins: 'huevo', todo: 0, nuBase: null, seg: 'En riesgo', tab: 'hornear', preg: null };
async function guardaMio() { try { await idb(o => MIO ? o.put(MIO, 'mio') : o.delete('mio')); } catch { aviso('Tus datos cargaron, pero este navegador no pudo guardarlos para la próxima vez.'); } }
const red = () => !S.falla.red, guardar = () => pon('minion2.estado', S);
function sync() { if (!red() || !S.cola.length) return 0; const r = L.sincronizar(S.cola, S.nube); S.nube = r.recibidas.slice(-500); S.cola = []; return r.nuevas; }
// Todo cambio queda guardado primero y se envía después.
function anotar(que) { S.cola.push({ id: uid(), que, hora: Date.now() }); guardar(); sync(); guardar(); }
function respaldar() { resp.unshift({ id: uid(), hora: Date.now(), s: copia(S) }); resp = resp.slice(0, 7); pon('minion2.respaldos', resp); }
let tAv; function aviso(t) { $('#aviso').textContent = t; $('#aviso').classList.add('si'); clearTimeout(tAv); tAv = setTimeout(() => $('#aviso').classList.remove('si'), 4200); }

// ---------- Datos activos: ejemplo o archivo cargado ----------
const insumos = (extra = {}) => { const o = copia(D.insumos); for (const [k, v] of Object.entries({ ...S.precios, ...extra })) if (o[k]) o[k].precio = v; return o; };
const prodsEj = (ins = insumos()) => Object.fromEntries(D.productos.map(p => [p.id, { sku: p.id, nombre: p.nombre, cat: p.cat, precio: p.precio, propio: !!D.recetas[p.id], stock: p.queda || undefined, costo: D.recetas[p.id] ? L.costoReceta(p.id, D.recetas, ins, S.tasa) : p.cristy }]));
function base() {
  const b = MIO ? { filas: MIO.filas, prods: MIO.prods, ej: false } : { filas: FEJ, prods: prodsEj(), ej: true };
  let a = '', z = ''; for (const f of b.filas) { if (!f.d) continue; if (!a || f.d < a) a = f.d; if (f.d > z) z = f.d; } b.ini = a; b.fin = z; return b;
}
const PER = { dia: ['Último día', 1, 7], sem: ['7 días', 7, 7], mes: ['28 días', 28, 28], todo: ['Todo', 0, 0] };
function rango(b, per = U.per) { const [, n, salto] = PER[per]; if (!b.fin || !n) return { de: '', a: '9', n: 0 }; const de = L.masDias(b.fin, 1 - n), pde = L.masDias(de, -salto); return { de, a: b.fin, n, pde: pde >= b.ini ? pde : null, pa: L.masDias(b.fin, -salto) }; }
const nombre = (b, id) => b.prods[id]?.nombre || id;
const lista = (b, an) => Object.values(b.prods).map(p => { const v = an.prods[p.sku]; return { ...p, id: p.sku, q: v?.q || 0, t: v?.t || 0, m: p.costo > 0 && p.precio > 0 ? L.margen(p.precio, p.costo) : null, gana: p.costo > 0 ? p.precio - p.costo : null }; });
function tickets(b) { const g = new Map(); for (const f of b.filas) { const k = f.d + '|' + f.f; if (!g.has(k)) g.set(k, { items: [] }); g.get(k).items.push({ sku: f.s }); } return [...g.values()]; }
function clientes(b) {
  const g = {}; for (const f of b.filas) { const id = L.cedula(f.c) || (f.n && !/contado|consumidor|general|generico/i.test(f.n) ? f.n.toLowerCase() : null); if (!id || !f.d) continue; const c = g[id] ??= { id, n: f.n || 'V-…' + id.slice(-3), t: 0, k: new Set(), u: '', fav: {}, torta: '' }; c.t += f.t; c.k.add(f.d + f.f); if (f.d > c.u) c.u = f.d; c.fav[f.s] = (c.fav[f.s] || 0) + f.q; if (/torta|pastel|cake/i.test(nombre(b, f.s))) { const e = L.masDias(f.d, 365), x = L.masDias(b.fin, 31); if (e > b.fin && e <= x) c.torta = e; } }
  const l = Object.values(g), ts = l.map(c => c.t).sort((a, z) => z - a), corte = b.ej ? 10000 : ts[Math.floor(ts.length * .2)] || 0, dif = d => Math.round((new Date(b.fin + 'T12:00') - new Date(d + 'T12:00')) / 864e5);
  return l.map(c => { const o = { ...c, veces: c.k.size, monto: c.t, dias: dif(c.u), fav: Object.entries(c.fav).sort((x, y) => y[1] - x[1])[0][0] }; return { ...o, seg: L.segmento(o, corte, b.ej ? 10 : 5) }; }).sort((x, y) => y.monto - x.monto);
}
const cumples = (b, cl) => b.ej ? [['Luisa Cedeño', 4], ['Oscar Ruiz', 9], ['Diana Fuentes', 16]].map(([n, e]) => ({ n, d: D.fecha(D.dia(HOY, -e)) })) : cl.filter(c => c.torta).map(c => ({ n: c.n, d: c.torta }));
const manana = b => L.masDias(b.fin, 1);
function plan(b) {
  if (!b.fin) return []; const d = manana(b), dias = [7, 14, 21, 28].map(x => L.masDias(d, -x)).filter(x => x >= b.ini), v = {}, tot = {};
  for (const f of b.filas) { tot[f.s] = (tot[f.s] || 0) + f.q; const i = dias.indexOf(f.d); if (i >= 0) (v[f.s] ??= dias.map(() => 0))[i] += f.q; }
  const ids = b.ej ? D.productos.filter(p => D.recetas[p.id] && !['Cafetería', 'Helados'].includes(p.cat)).map(p => p.id) : Object.keys(tot).sort((x, y) => tot[y] - tot[x]).slice(0, 12);
  return ids.map(id => { const k = 'q_' + id, q = S.conteos[k] ?? (b.ej ? P0[id].queda : 0); return { id, k, nombre: nombre(b, id), q, ...L.pronostico(v[id] || [], q) }; });
}
const esperado = b => { const e = {}; for (const f of b.filas) if (f.d === b.fin) e[f.m] = (e[f.m] || 0) + f.t; return e; };
function cie(b) { const e = esperado(b), ini = {}; for (const k in L.METODOS) ini[k] = L.METODOS[k][1] === 'Bs' ? Math.round((e[k] || 0) * S.tasa) / 100 : (e[k] || 0) / 100; if (b.ej) ini.usd = Math.max(0, +(ini.usd - 3).toFixed(2)); const ct = { ...ini, ...S.contado }; return { ...L.cierre(e, ct, S.tasa), ct, otro: e.otro || 0 }; }
const TEO = [['helado100', 142, 131], ['tresleches', 6, 5], ['racionchoc', 9, 9], ['cachito', 7, 5]];
const mermas = b => TEO.map(([id, teo, def]) => { const k = 'f_' + id, fis = S.conteos[k] ?? def; return { id, k, nombre: nombre(b, id), teo, fis, ...L.merma(teo, fis, b.prods[id].costo) }; });

// ---------- Gráficos ----------
const tope = m => { if (!(m > 0)) return 1; const e = 10 ** Math.floor(Math.log10(m)); return [1, 1.5, 2, 3, 4, 5, 8, 10].find(x => x * e >= m) * e; };
const eje = c => !c ? '$0' : c >= 1e6 ? '$' + nf(c / 1e5, c % 1e5 ? 1 : 0) + 'k' : '$' + nf(c / 100, c < 1000 ? 1 : 0);
function columnas(ds, ley) {
  const mx = tope(Math.max(...ds.map(d => Math.max(d.v, d.p || 0)))), hayP = ds.some(d => d.p != null), pas = Math.ceil(ds.length / 8), im = ds.reduce((a, d, i) => d.v > ds[a].v ? i : a, 0);
  return `${hayP ? `<div class="ley"><span style="--k:var(--s1)"><i></i>${ley[0]}</span><span style="--k:var(--pal)"><i></i>${ley[1]}</span></div>` : ''}<div class="cols${hayP ? '' : ' solo'}" role="img" aria-label="Gráfico de columnas. El valor más alto es ${esc(ds[im].l)} con ${usd0(ds[im].v)}">${[0, .5, 1].map(x => `<div class="gr" style="bottom:${x * 100}%"><span>${eje(mx * x)}</span></div>`).join('')}<div class="bs">${ds.map((d, i) => `<div class="${i === im ? 'max' : ''}" data-tip="${esc(d.tip)}">${i === im ? `<b style="bottom:calc(${d.v / mx * 100}% + 3px)">${usd0(d.v)}</b>` : ''}${hayP ? `<i class="p" style="height:${Math.max(0, d.p || 0) / mx * 100}%"></i>` : ''}<i style="height:${Math.max(0, d.v) / mx * 100}%"></i></div>`).join('')}</div></div><div class="ejex" aria-hidden="true">${ds.map((d, i) => `<span>${i % pas ? '' : esc(d.l).replace(' ', '<br>')}</span>`).join('')}</div>
  <details><summary>Ver los números</summary><table><tr><th>Fecha</th><th>${ley[0]}</th>${hayP ? `<th>${ley[1]}</th>` : ''}</tr>${ds.map(d => `<tr><td>${esc(d.l)}</td><td>${usd(d.v)}</td>${hayP ? `<td>${usd(d.p || 0)}</td>` : ''}</tr>`).join('')}</table></details>`;
}
const barras = (ds, meta) => { const mx = meta ? 1 : Math.max(...ds.map(d => d.v), 1); return `<div class="hb">${ds.map(d => `<div class="${d.c || ''}"${d.id ? ` data-prod="${esc(d.id)}"` : ''} data-tip="${esc(d.tip || d.n + ': ' + d.x)}"><div class="t"><span>${esc(d.n)}</span><b class="num">${d.x}</b></div><div class="v"><i style="width:${Math.max(d.v > 0 ? 1 : 0, d.v / mx * 100)}%"></i>${meta ? `<u style="left:${meta * 100}%"></u>` : ''}</div></div>`).join('')}</div>`; };
function dona(ds) {
  const tot = ds.reduce((s, d) => s + d.v, 0) || 1, R = 60, C = 2 * Math.PI * R; let ac = 0;
  return `<div class="dona"><svg viewBox="0 0 168 168" role="img" aria-label="${esc(ds.map(d => d.n + ' ' + pct(d.v / tot)).join(', '))}"><g transform="rotate(-90 84 84)">${ds.map(d => { const l = d.v / tot * C, s = `<circle cx="84" cy="84" r="${R}" fill="none" stroke="var(--${d.k})" stroke-width="26" stroke-dasharray="${Math.max(1, l - 2)} ${C}" stroke-dashoffset="${-ac}" data-tip="${esc(d.n + ': ' + usd(d.v))}"/>`; ac += l; return s; }).join('')}</g><text x="84" y="82" text-anchor="middle" fill="var(--ink)" font-size="26" font-weight="700">${pct(ds[0].v / tot)}</text><text x="84" y="100" text-anchor="middle" fill="var(--sub)" font-size="13">${esc(ds[0].n.length < 13 ? ds[0].n : ds[0].n.split(' ')[0])}</text></svg><ul>${ds.map(d => `<li style="--k:var(--${d.k})"><i></i>${d.n}<b class="num">${pct(d.v / tot)}</b></li>`).join('')}</ul></div>`;
}
function calor(an) {
  const hs = an.horas.map((v, h) => [v, h]).filter(x => x[0] > 0).map(x => x[1]), a = Math.min(...hs), z = Math.max(...hs), mx = Math.max(...an.calor.flat()), n = z - a + 1, or = [1, 2, 3, 4, 5, 6, 0];
  return `<div class="calor" style="grid-template-columns:32px repeat(${n},minmax(0,1fr))" role="img" aria-label="Mapa de ventas por día y hora">${or.map(d => `<b>${DS[d]}</b>${Array.from({ length: n }, (_, i) => { const v = an.calor[d][a + i]; return `<i style="${v > 0 ? `background:color-mix(in srgb,var(--s1) ${Math.round(12 + 88 * v / mx)}%,var(--card))` : ''}" data-tip="${DL[d]}, ${hh(a + i)}: ${usd(v)}"></i>`; }).join('')}`).join('')}<span></span>${Array.from({ length: n }, (_, i) => `<span>${i % 3 ? '' : (a + i) % 12 || 12}</span>`).join('')}</div><div class="ley" style="margin-top:8px"><span style="--k:var(--sua)"><i></i>Menos ventas</span><span style="--k:var(--s1)"><i></i>Más ventas</span></div>`;
}
const wa = (t, x = 'Escribirle') => `<a class="bt" href="https://wa.me/?text=${encodeURIComponent(t)}" target="_blank" rel="noopener">${ic('msj')}${x}</a>`, corto = s => s.split(' ')[0];
const vacio = (i, t, d) => `<section class="card" style="text-align:center;padding:36px 20px"><span class="ico azul" style="margin:0 auto 10px">${ic(i)}</span><h2>${t}</h2><p style="margin:6px auto 14px">${d}</p><a class="bt pri" href="#cargar">${ic('sube')}Cargar archivo</a></section>`;
const seg = (at, v, ops) => `<div class="seg">${ops.map(([k, t]) => `<button data-${at}="${k}" aria-pressed="${k === v}">${t}</button>`).join('')}</div>`;

// ---------- Recomendaciones ----------
function acciones(b) {
  const an = L.analizar(b.filas, b.prods, b.fin ? L.masDias(b.fin, -27) : ''), ls = lista(b, an), r = [], cl = clientes(b);
  const bajo = ls.filter(p => p.m !== null && p.m < .3 && (p.q > 0 || !b.filas.length)).sort((x, y) => (L.precioSugerido(y.costo, .4) - y.precio) * y.q - (L.precioSugerido(x.costo, .4) - x.precio) * x.q);
  if (bajo[0]) { const p = bajo[0]; r.push({ i: 'plata', c: 'rojo', t: p.m < 0 ? `Pierdes con ${esc(p.nombre)}` : `Casi no ganas con ${esc(p.nombre)}`, d: `Te cuesta ${usdf(p.costo)} y lo vendes a ${usdf(p.precio)}. Para ganar 40% sería ${usdf(L.precioSugerido(p.costo, .4))}.`, b: `<a class="bt" href="#productos">Ver productos</a>` }); }
  if (b.ej) { const de = S.pedidos.filter(p => p.para <= hoyT && p.est < 4 && p.total > p.abono); if (de.length) r.push({ i: 'reloj', c: 'ambar', t: `Cobra ${usd(de.reduce((s, p) => s + p.total - p.abono, 0))} en pedidos de hoy`, d: de.map(p => esc(p.quien)).join(', ') + '.', b: `<button data-tab="pedidos">Ver pedidos</button>` }); }
  const ri = cl.filter(c => c.seg === 'En riesgo'); if (ri.length) r.push({ i: 'msj', c: 'azul', t: `Escríbele a ${plural(ri.length, 'cliente que no volvió', 'clientes que no volvieron')}`, d: ri.slice(0, 3).map(c => esc(c.n)).join(', ') + '. El mensaje ya está escrito.', b: `<a class="bt" href="#clientes">Ver clientes</a>` });
  if (r.length < 3) { const x = L.combos(tickets(b))[0]; if (x) r.push({ i: 'combo', c: 'verde', t: 'Arma este combo', d: `${esc(nombre(b, x.a))} con ${esc(nombre(b, x.b))}. Ya se compraron juntos ${x.veces} veces.`, b: `<a class="bt" href="#productos">Ver combos</a>` }); }
  if (r.length < 3 && an.conHora) { const h = an.horas.indexOf(Math.max(...an.horas)); r.push({ i: 'reloj', c: 'azul', t: `Prepárate para las ${hh(h)}`, d: `Es tu hora más fuerte: ${pct(an.horas[h] / an.total)} de las ventas.`, b: `<button data-tab="hornear">Ver qué preparar</button>` }); }
  return r.slice(0, 3);
}
const tarjetas = l => `<div class="acc">${l.map(a => `<article><span class="ico ${a.c}">${ic(a.i)}</span><div><strong>${a.t}</strong><div class="sub" style="margin-top:4px">${a.d}</div></div>${a.b || ''}</article>`).join('')}</div>`;
const PREG = {
  '¿Dónde pierdo dinero?': b => { const an = L.analizar(b.filas, b.prods, b.fin ? L.masDias(b.fin, -27) : ''), l = lista(b, an).filter(p => p.m !== null && p.m < .4 && p.q > 0).map(p => ({ ...p, f: (L.precioSugerido(p.costo, .4) - p.precio) * p.q * 100 })).sort((x, y) => y.f - x.f).slice(0, 5); return l.length ? ['En 28 días dejaste de ganar esto, comparado con un margen de 40%:', barras(l.map(p => ({ n: p.nombre, v: p.f, x: usd0(p.f), c: 'rojo' })))] : [an.conCosto ? 'Todo lo que vendes deja 40% o más.' : 'Para saberlo necesito los costos. Carga tu listado de productos.']; },
  '¿Cuál es mi mejor día?': b => { const an = L.analizar(b.filas, b.prods), s = Array(7).fill(0), n = Array(7).fill(0); for (const d in an.dias) { s[L.diaSem(d)] += an.dias[d]; n[L.diaSem(d)]++; } const l = [1, 2, 3, 4, 5, 6, 0].filter(i => n[i]).map(i => ({ n: DL[i], v: s[i] / n[i], x: usd0(s[i] / n[i]) })); return l.length ? ['Venta promedio de cada día:', barras(l)] : ['El archivo no trae fechas.']; },
  '¿Quiénes son mis mejores clientes?': b => { const l = clientes(b).slice(0, 5); return l.length ? ['Los que más compraron:', barras(l.map(c => ({ n: c.n, v: c.monto, x: usd0(c.monto), tip: `${c.n}: ${plural(c.veces, 'compra', 'compras')}` })))] : ['El archivo no trae cédulas ni nombres de clientes.']; },
  '¿Qué preparo mañana?': b => { const l = plan(b).filter(p => p.hacer).sort((x, y) => y.hacer - x.hacer); return l.length ? [`Para el ${fl(manana(b))}:`, barras(l.map(p => ({ n: p.nombre, v: p.hacer, x: nf(p.hacer, 0) })))] : ['Hace falta al menos una semana de ventas con fecha.']; }
};

// ---------- Carga de archivos ----------
let C = null;
const ET = { producto: 'Producto', sku: 'Código', cant: 'Cantidad', total: 'Total', precio: 'Precio', fecha: 'Fecha', hora: 'Hora', factura: 'Factura', cedula: 'Cédula', cliente: 'Cliente', metodo: 'Forma de pago', categoria: 'Categoría', costo: 'Costo', stock: 'Existencia', moneda: 'Moneda' };
const CV = { ventas: ['producto', 'sku', 'cant', 'total', 'precio', 'fecha', 'hora', 'factura', 'cliente', 'cedula', 'metodo', 'categoria', 'costo', 'moneda'], productos: ['producto', 'sku', 'costo', 'precio', 'stock', 'categoria', 'moneda'] };
function leerExcel(buf) { // en un hilo aparte, con límite de tiempo: un archivo raro no congela ni daña la página
  return new Promise((ok, mal) => {
    const u = URL.createObjectURL(new Blob([$('#xlsx').textContent, ';onmessage=e=>{try{const w=XLSX.read(e.data,{type:"array"});postMessage(w.SheetNames.slice(0,15).map(n=>({n,filas:XLSX.utils.sheet_to_json(w.Sheets[n],{header:1,raw:true,defval:"",blankrows:true})})))}catch(x){postMessage({error:x.message})}}'], { type: 'text/javascript' })), w = new Worker(u);
    const fin = () => { clearTimeout(t); w.terminate(); URL.revokeObjectURL(u); }, t = setTimeout(() => { fin(); mal(new Error('El archivo tardó demasiado en abrir.')); }, 45000);
    w.onmessage = e => { fin(); e.data.error ? mal(new Error('No se pudo abrir ese Excel. Si tiene clave, quítasela.')) : ok(e.data); }; w.onerror = () => { fin(); mal(new Error('No se pudo abrir ese Excel.')); }; w.postMessage(buf);
  });
}
async function abrir(file) {
  if (!file) return; location.hash = 'cargar'; C = { nombre: file.name, leyendo: true }; ver();
  try {
    if (file.size > 25e6) throw new Error('El archivo pesa más de 25 MB. Exporta un periodo más corto.');
    if (/\.(pdf|docx?|jpe?g|png|heic|zip)$/i.test(file.name)) throw new Error('Ese tipo de archivo no sirve. Exporta el reporte como Excel o CSV.');
    const buf = await file.arrayBuffer(), b = new Uint8Array(buf); let hojas;
    if (/\.(xlsx?|xlsm|xlsb|ods)$/i.test(file.name) || (b[0] === 0x50 && b[1] === 0x4B) || (b[0] === 0xD0 && b[1] === 0xCF)) hojas = await leerExcel(buf);
    else { let t; try { t = new TextDecoder('utf-8', { fatal: true }).decode(buf); } catch { t = new TextDecoder('windows-1252').decode(buf); } hojas = [{ n: 'Archivo', filas: L.leerCSV(t) }]; }
    hojas = hojas.filter(h => h.filas.some(f => f.some(x => x !== ''))).map(h => ({ ...h, ...L.hallarCabecera(h.filas) })); if (!hojas.length) throw new Error('El archivo está vacío.');
    C = { nombre: file.name, hojas }; elegirHoja(hojas.reduce((m, h, i) => h.puntos > hojas[m].puntos ? i : m, 0));
  } catch (e) { C = { error: e.message }; }
  ver();
}
function elegirHoja(i) {
  const h = C.hojas[i]; C.hoja = i; C.cab = h.filas[h.fila].map((x, j) => String(x).trim() || 'Columna ' + (j + 1)); C.mapa = L.emparejar(h.filas[h.fila].map(String)); C.tipo = L.tipoArchivo(C.mapa); C.modo = 'reemplazar';
  const m = C.mapa.moneda; C.bs = m === undefined ? /bs|bol[ií]v/i.test(C.cab[C.mapa.total] ?? '') : false; C.tasa = S.tasa; releer();
}
function releer() { const h = C.hojas[C.hoja], op = { bs: C.bs, tasa: C.tasa }, m = C.mapa; C.falta = !('producto' in m) && !('sku' in m) ? 'el producto' : C.tipo === 'ventas' ? !('cant' in m) ? 'la cantidad' : !('total' in m) && !('precio' in m) ? 'el total o el precio' : '' : !('costo' in m) && !('precio' in m) ? 'el costo o el precio' : ''; C.r = C.falta ? null : C.tipo === 'ventas' ? L.leerVentas(h.filas, h.fila + 1, m, op) : L.leerProductos(h.filas, h.fila + 1, m, op); }
async function aplicar() {
  const r = C.r, suma = C.modo === 'agregar' && MIO, viejo = suma ? MIO : { filas: [], prods: {}, archivos: [] }; let res;
  if (C.tipo === 'ventas') {
    const conserva = MIO ? Object.fromEntries(Object.entries(MIO.prods).filter(([, p]) => p.costo > 0)) : {}, u = L.unirProductos(suma ? MIO.prods : conserva, r.productos);
    let fs = r.filas.map(f => u.alias[f.s] ? { ...f, s: u.alias[f.s] } : f); const cl = f => /^fila\d+$/.test(f.f) ? [f.d, f.f, f.s, f.t].join('|') : f.d + '|' + f.f, ya = new Set(viejo.filas.map(cl)), n0 = fs.length; fs = fs.filter(f => !ya.has(cl(f)));
    MIO = { filas: viejo.filas.concat(fs), prods: u.productos, archivos: [...viejo.archivos, C.nombre] }; res = { n: fs.length, rep: n0 - fs.length };
  } else { const b = MIO || viejo, u = L.unirProductos(b.prods, r.productos); MIO = { filas: b.filas, prods: u.productos, archivos: [...b.archivos, C.nombre] }; res = { n: r.productos.length, unidos: u.unidos }; }
  C = { listo: true, tipo: C.tipo, malas: r.malas, avisos: r.avisos, ...res }; U.per = 'todo'; U.prod = null; S.contado = {}; anotar('Archivo cargado'); ver(); scrollTo(0, 0); await guardaMio();
}

// ---------- Vistas ----------
const V = {
  inicio() {
    const b = base(); if (!b.filas.length) return `<h1>Tu listado está cargado</h1>${vacio('arch', 'Falta el reporte de ventas', 'Con las ventas verás tus mejores días, horas, productos y clientes.')}`;
    if (!b.fin) U.per = 'todo'; const r = rango(b), an = L.analizar(b.filas, b.prods, r.de, r.a), pr = r.pde ? L.analizar(b.filas, b.prods, r.pde, r.pa) : null, dif = pr && pr.total ? an.total / pr.total - 1 : null;
    const tit = U.per === 'dia' ? `El ${fl(b.fin)} vendiste` : U.per === 'todo' ? 'En total vendiste' : `En ${r.n} días vendiste`, ley = U.per === 'dia' ? ['Este día', 'Una semana antes'] : ['Este periodo', 'Periodo anterior'];
    let ds = [];
    if (U.per === 'dia' && an.conHora) { const hs = an.horas.map((v, h) => h).filter(h => an.horas[h] || pr?.horas[h]); for (let h = hs[0]; h <= hs.at(-1); h++) ds.push({ l: hh(h), v: an.horas[h], p: pr?.horas[h], tip: `${hh(h)}: ${usd(an.horas[h])}${pr ? `\nUna semana antes: ${usd(pr.horas[h])}` : ''}` }); }
    else if (b.fin) {
      const ini = r.n ? r.de : b.ini, n = Math.round((new Date(b.fin + 'T12:00') - new Date(ini + 'T12:00')) / 864e5) + 1;
      if (n > 62) { const ms = {}; for (const d in an.dias) ms[d.slice(0, 7)] = (ms[d.slice(0, 7)] || 0) + an.dias[d]; ds = Object.keys(ms).sort().map(k => { const l = k.slice(5) + '/' + k.slice(2, 4); return { l, v: ms[k], tip: `${l}: ${usd(ms[k])}` }; }); }
      else for (let i = 0; i < n; i++) { const d = L.masDias(ini, i), v = an.dias[d] || 0, pd = pr && r.n <= 7 ? pr.dias[L.masDias(d, -PER[U.per][2])] || 0 : null; ds.push({ l: n <= 7 ? DS[L.diaSem(d)] + ' ' + fc(d) : fc(d), v, p: pd, tip: `${fl(d)}: ${usd(v)}${pd !== null ? `\nSemana anterior: ${usd(pd)}` : ''}` }); }
    }
    const top = Object.values(an.prods).sort((x, y) => y.t - x.t).slice(0, 6), pg = Object.entries(an.metodos).filter(x => x[1] > 0).sort((x, y) => y[1] - x[1]).map(([k, v]) => ({ n: PAGO[k], v, k: KP[k] })), ult = b.fin ? Array.from({ length: 14 }, (_, i) => L.masDias(b.fin, i - 13)).filter(d => d >= b.ini) : [], ad = ult.map(d => L.analizar(b.filas, b.prods, d, d)), sp = f => { if (ad.length < 3) return ''; const m = Math.max(...ad.map(f), 1); return `<div class="spark" aria-hidden="true">${ad.map(x => `<i style="height:${Math.max(0, f(x)) / m * 100}%"></i>`).join('')}</div>`; };
    return `<div class="f en"><div><div class="sub">${tit}</div><h1 class="num" style="font-size:clamp(38px,8vw,60px)">${usd0(an.total)}</h1>${dif !== null ? et(dif >= 0 ? 'verde' : 'rojo', `${pct(Math.abs(dif))} ${dif >= 0 ? 'más' : 'menos'} que ${U.per === 'dia' ? 'hace una semana' : 'el periodo anterior'}`, dif >= 0 ? 'arriba' : 'abajo') : ''}</div>${b.fin ? seg('per', U.per, Object.entries(PER).map(([k, v]) => [k, v[0]])) : ''}</div>
    ${ds.length ? `<section class="card"><h2>${U.per === 'dia' && an.conHora ? 'Ventas por hora' : 'Ventas en el tiempo'}</h2>${columnas(ds, ley)}</section>` : ''}
    <div class="kpi"><div><span class="sub">Ganancia sobre costo</span>${an.conCosto ? `<strong class="num">${usd0(an.gana)}</strong>${an.cobertura < .98 ? `<span class="sub">Con costo: ${pct(an.cobertura)} de las ventas</span>` : sp(x => x.gana)}` : '<strong>Faltan costos</strong><a href="#cargar" class="sub">Cargar listado</a>'}</div><div><span class="sub">Compras</span><strong class="num">${nf(an.tickets, 0)}</strong>${sp(x => x.tickets)}</div><div><span class="sub">Cada compra, en promedio</span><strong class="num">${usd(Math.round(an.total / (an.tickets || 1)))}</strong>${sp(x => x.tickets ? x.total / x.tickets : 0)}</div><div><span class="sub">Producto estrella</span><strong style="font-size:19px;margin-top:4px">${top[0] ? esc(nombre(b, top[0].id)) : 'Ninguno'}</strong><span class="sub">${top[0] ? pct(top[0].t / an.total) + ' de las ventas' : ''}</span></div></div>
    <h2 style="margin-top:26px">Haz esto primero</h2>${tarjetas(acciones(b))}
    <div class="g2"><section class="card"><h2>Lo que más vendes</h2>${barras(top.map(p => ({ n: nombre(b, p.id), v: p.t, x: usd0(p.t), tip: `${nombre(b, p.id)}\n${nf(p.q, p.q % 1 ? 2 : 0)} unidades` })))}</section><section class="card"><h2>Cómo te pagan</h2>${pg.length === 1 && pg[0].k === 'sub' ? '<p class="sub">El archivo no trae la forma de pago.</p>' : dona(pg)}</section></div>
    ${an.conHora ? `<section class="card"><h2>Cuándo se llena el negocio</h2><span class="sub">Toca un cuadro para ver el monto.</span>${calor(an)}</section>` : ''}
    <section class="card"><h2>Pregúntale a tu negocio</h2>${b.ej ? '<span class="sub">Todos los números de este ejemplo son inventados.</span>' : ''}<div class="f" style="margin-top:10px">${Object.keys(PREG).map((q, i) => `<button data-preg="${i}" aria-pressed="${U.preg === i}">${q}</button>`).join('')}</div>${U.preg !== null ? (([t, g]) => `<div class="resp"><b>${t}</b>${g || ''}</div>`)(Object.values(PREG)[U.preg](b)) : ''}</section>`;
  },
  productos() {
    const b = base(), an = L.analizar(b.filas, b.prods, b.fin ? L.masDias(b.fin, -27) : ''), ls = lista(b, an), con = ls.filter(p => p.m !== null);
    if (!con.length) return `<h1>¿Qué productos te dejan dinero?</h1>${vacio('plata', 'Faltan los costos', 'Carga tu listado de productos con una columna de costo. Se une solo con tus ventas.')}<section class="card"><h2>Lo que más vendes en 28 días</h2>${barras(ls.sort((x, y) => y.t - x.t).slice(0, 12).map(p => ({ n: p.nombre, v: p.t, x: usd0(p.t) })))}</section>`;
    const mx = L.matriz(con.map(p => ({ ...p, vendidos: p.q }))).sort((x, y) => y.t - x.t).slice(0, 40), bajos = con.filter(p => p.m < .4).length, sel = con.find(p => p.id === U.prod) || con.reduce((x, y) => y.m < x.m ? y : x), rk = (a, v) => a.length < 2 ? .5 : a.filter(x => x < v).length / (a.length - 1), lado = (p, k, si) => { const g = mx.filter(o => si(o) === si(p)).map(o => o[k]); return (si(p) ? .54 : 0) + .46 * rk(g, p[k]); }, pop = p => /estrella|caballo/.test(p.cuadro), ren = p => /estrella|rompecabezas/.test(p.cuadro);
    const Q = { estrella: 'Se vende mucho y deja buena ganancia. Que nunca falte.', caballo: 'Se vende mucho pero deja poco. Baja su costo o véndelo en combo.', rompecabezas: 'Deja buena ganancia pero sale poco. Ponlo más a la vista.', perro: 'Sale poco y deja poco. Sube el precio o retíralo.' }, qq = mx.find(p => p.id === sel.id)?.cuadro;
    const cb = L.combos(tickets(b)).slice(0, 3), orden = con.slice().sort((x, y) => x.m - y.m), ver2 = U.todo ? orden : orden.slice(0, 8), rot = new Set([...mx.slice(0, 2), ...mx.slice().sort((x, y) => y.gana - x.gana).slice(0, 1)].map(p => p.id));
    return `<h1>${bajos ? `${plural(bajos, 'producto deja', 'productos dejan')} menos de 40%` : 'Todos tus productos dejan 40% o más'}</h1><p>Toca un producto para ver cuánto te queda.</p>
    <div class="g2">${mx.length > 2 ? `<section class="card"><h2>Mapa de productos</h2><div class="ley">${[['verde', '40% o más'], ['ambar', '30 a 40%'], ['rojo', 'Menos de 30%']].map(([c, t]) => `<span class="${c}" style="--k:var(--m)"><i style="border-radius:50%"></i>${t}</span>`).join('')}</div><div class="mapa"><span style="left:0;top:0">Dales más vista</span><span style="right:0;top:0;text-align:right">Tus estrellas</span><span style="left:0;bottom:0">Revísalos</span><span style="right:0;bottom:0;text-align:right">Dejan poco</span>${mx.map(p => { const x = 8 + 84 * lado(p, 'q', pop), y = 80 - 64 * lado(p, 'gana', ren); return `<button class="${L.semaforo(p.m)}" style="left:${x}%;top:${y}%" data-prod="${esc(p.id)}" data-tip="${esc(p.nombre)}\n${nf(p.q, 0)} vendidos, ganas ${usdf(p.gana)} c/u" aria-label="${esc(p.nombre)}" aria-pressed="${p.id === sel.id}"></button>${p.id === sel.id || (rot.has(p.id) && Math.abs(x - 50) < 38) ? `<em style="left:${Math.min(76, Math.max(24, x))}%;top:${y}%">${esc(p.nombre.slice(0, 24))}</em>` : ''}`; }).join('')}</div><div class="f en sub"><span>← Se vende menos</span><span>Se vende más →</span></div><span class="sub">Más arriba, más ganancia por unidad. Últimos 28 días.</span></section>` : ''}
    <section class="card" id="ficha"><span class="sub">${esc(sel.cat || '')}</span><h2 style="font-size:24px">${esc(sel.nombre)}</h2><p>${sel.m < 0 ? `Por cada dólar que vendes pierdes <b>${plural(Math.round(-sel.m * 100), 'centavo', 'centavos')}</b>.` : `De cada dólar que vendes te ${Math.round(sel.m * 100) === 1 ? 'queda' : 'quedan'} <b>${plural(Math.round(sel.m * 100), 'centavo', 'centavos')}</b>.`}</p><div class="parte" role="img" aria-label="Costo ${usdf(sel.costo)}, ganancia ${usdf(sel.gana)}"><div style="flex:${Math.max(0, sel.costo)};background:var(--line)">${sel.m < .85 ? 'Costo ' + usdf(sel.costo) : ''}</div>${sel.gana > 0 ? `<div class="${L.semaforo(sel.m)}" style="flex:${sel.gana};background:var(--b);color:var(--c);border:2px solid var(--m)">${sel.m > .3 ? 'Ganas ' + usdf(sel.gana) : ''}</div>` : ''}</div><div class="f">${et(L.semaforo(sel.m), 'Margen ' + pct(sel.m, 1))}<span>Precio: <b>${usdf(sel.precio)}</b></span>${sel.q ? `<span>Vendidos: <b>${nf(sel.q, 0)}</b></span>` : ''}</div>${sel.m < .4 ? `<div class="resp">Para que te quede 40%, el precio sería <b>${usdf(L.precioSugerido(sel.costo, .4))}</b>. Si el mercado no lo aguanta, véndelo en combo con algo que deje más.</div>` : ''}${qq ? `<div class="resp">${Q[qq]}</div>` : ''}<p class="sub" style="margin-top:12px">${b.ej ? 'El costo cuenta ingredientes y empaque. Falta mano de obra y servicios.' : 'El costo es el que trae tu archivo.'}</p></section></div>
    <div class="g2"><section class="card"><h2>Cuánto deja cada producto</h2><span class="sub">La línea punteada es la meta de 40%.</span>${barras(ver2.map(p => ({ id: p.id, n: p.nombre, v: Math.max(0, p.m), x: pct(p.m), c: L.semaforo(p.m) })), .4)}${orden.length > 8 ? `<button data-a="todo" style="margin-top:14px">${U.todo ? 'Ver menos' : `Ver los ${orden.length}`}</button>` : ''}</section>
    <section class="card"><h2>¿Y si suben los costos?</h2>${b.ej ? `<label class="sub">Ingrediente<select id="ins">${Object.entries(insumos()).map(([k, i]) => `<option value="${k}"${k === U.ins ? ' selected' : ''}>${i.nombre}</option>`).join('')}</select></label>` : '<span class="sub">Todos tus costos a la vez.</span>'}<label style="display:block;margin-top:12px">Sube <b id="subeT">${U.sube}%</b><input type="range" id="sube" min="0" max="100" step="5" value="${U.sube}"></label><div id="sim">${simula(b)}</div></section></div>
    ${cb.length ? `<h2 style="margin-top:26px">Combos que tus clientes ya arman</h2><div class="tarj">${cb.map(x => { const p = b.prods[x.a], q = b.prods[x.b], n = p.precio + q.precio, c = Math.ceil(n * .92 * 20 - 1e-9) / 20, m = p.costo > 0 && q.costo > 0 ? L.margen(c, p.costo + q.costo) : null; return `<article><b>${esc(p.nombre)}</b><div class="sub">con</div><b>${esc(q.nombre)}</b><div class="f en" style="margin-top:12px"><strong style="font-size:24px">${usdf(c)}</strong><s class="sub">${usdf(n)}</s></div><div class="f en sub" style="margin-top:6px"><span>${x.veces} veces juntos</span>${m !== null ? et(L.semaforo(m), pct(m)) : ''}</div></article>`; }).join('')}</div>` : ''}`;
  },
  clientes() {
    const b = base(), l = clientes(b); if (!l.length) return `<h1>Conoce a tus clientes</h1>${vacio('cli', 'El archivo no identifica clientes', 'Incluye la cédula o el nombre del cliente en tu reporte de ventas.')}`;
    const G = [['VIP', 's1', 'Compran mucho y seguido'], ['Recurrente', 's3', 'Vuelven con frecuencia'], ['Nuevo', 's5', 'Pocas compras todavía'], ['En riesgo', 's4', 'Entre 3 y 6 semanas sin venir'], ['Perdido', 's2', 'Más de 45 días sin venir']].map(g => [...g, l.filter(c => c.seg === g[0])]), g = G.find(x => x[0] === U.seg && x[3].length) || G.find(x => x[3].length), cu = cumples(b, l), ir = l.filter(c => ['En riesgo', 'Perdido'].includes(c.seg)).length;
    return `<h1>${ir ? `${ir} de ${l.length} clientes dejaron de venir` : 'Tus clientes siguen viniendo'}</h1>
    <section class="card"><h2>Tus clientes por grupo</h2><div class="parte" style="height:28px" role="img" aria-label="${G.map(x => x[0] + ' ' + x[3].length).join(', ')}">${G.filter(x => x[3].length).map(x => `<div style="flex:${x[3].length};background:var(--${x[1]})" data-tip="${x[0]}: ${x[3].length}"></div>`).join('')}</div><div class="f">${G.filter(x => x[3].length).map(x => `<button data-seg="${x[0]}" aria-pressed="${x === g}" style="${x === g ? 'border:2px solid var(--ink)' : ''}"><i style="width:12px;height:12px;border-radius:4px;background:var(--${x[1]})"></i>${x[0]} <b>${x[3].length}</b></button>`).join('')}</div></section>
    ${cu.length ? `<h2 style="margin-top:26px">Cumpleaños cerca</h2><span class="sub">Compraron una torta hace unos 11 meses.</span><div class="tarj">${cu.slice(0, 6).map(c => `<article><b>${esc(c.n)}</b><div class="sub" style="margin:4px 0 12px">Cerca del ${fl(c.d)}</div>${wa(`¡Hola ${corto(c.n)}! Te saluda Minions. El año pasado por estas fechas nos encargaste una torta. ¿Te apartamos una?`)}</article>`).join('')}</div>` : ''}
    <h2 style="margin-top:26px">${g[0]}</h2><span class="sub">${g[2]}</span><div class="tarj">${g[3].slice(0, 30).map(c => `<article><div class="f" style="flex-wrap:nowrap"><span class="av">${esc(c.n[0].toUpperCase())}</span><div><b>${esc(c.n)}</b><div class="sub">${c.dias === 0 ? 'Vino el último día' : `Última compra hace ${plural(c.dias, 'día', 'días')}`}</div></div></div><p style="margin:12px 0"><b>${usd0(c.monto)}</b> en ${plural(c.veces, 'compra', 'compras')}<br><span class="sub">Su favorito: ${esc(nombre(b, c.fav))}</span></p>${wa(`¡Hola ${corto(c.n)}! Te saluda Minions. Hoy tenemos ${nombre(b, c.fav).toLowerCase()}. ¿Te apartamos?`)}</article>`).join('')}</div>${g[3].length > 30 ? `<p class="sub" style="margin-top:12px">Se muestran los 30 que más han comprado.</p>` : ''}`;
  },
  dia() {
    const b = base(), T = [['hornear', 'Preparar'], ['pedidos', 'Pedidos'], ['caja', 'Caja'], ...(b.ej ? [['contar', 'Contar']] : [])]; if (!T.some(t => t[0] === U.tab)) U.tab = 'hornear';
    return seg('tab', U.tab, T) + `<div style="margin-top:16px">${W[U.tab](b)}</div>`;
  },
  cargar() {
    const p = !C || C.error || C.leyendo ? 0 : C.listo ? 2 : 1, mg = `<ol class="migas">${['Elige el archivo', 'Revisa', 'Mira el análisis'].map((t, i) => `<li class="${i <= p ? 's' : ''}">${t}</li>`).join('')}</ol>`;
    if (C?.leyendo) return `<h1>Leyendo ${esc(C.nombre)}…</h1>${mg}`;
    if (p === 0) return `<h1>Carga tu archivo y mira el análisis</h1>${mg}${C?.error ? `<div class="resp" style="background:var(--rojob)" role="alert"><b>No se pudo leer.</b> ${esc(C.error)}</div>` : ''}
      <div class="suelta" id="suelta">${ic('sube')}<strong>Elige tu Excel o CSV, o suéltalo aquí</strong><span class="sub">Ventas o listado de productos. El sistema reconoce cuál es.</span><button class="pri" data-a="elegir">Elegir archivo</button></div>
      <div class="f" style="margin-top:16px"><button data-a="ejemplo">${ic('arch')}Probar con un archivo de ejemplo</button><button data-a="plantilla">${ic('baja')}Descargar plantilla</button>${MIO ? `<button data-a="volver">${ic('no')}Quitar mis datos</button>` : ''}</div>
      <div class="g2"><section class="card"><span class="ico azul">${ic('prod')}</span><h2 style="margin-top:10px">Reporte de ventas</h2><p>Necesita producto, cantidad y total. Con fecha, hora, cliente y forma de pago el análisis es más completo.</p></section><section class="card"><span class="ico verde">${ic('caja')}</span><h2 style="margin-top:10px">Listado de productos</h2><p>Con el costo de cada producto verás cuánto ganas. Se une a tus ventas por código o por nombre.</p></section></div><p class="sub" style="margin-top:16px">Tu archivo se analiza en este mismo equipo. No se envía a ningún lado.</p>`;
    if (p === 1) {
      const h = C.hojas[C.hoja], ej = h.filas.slice(h.fila + 1).find(f => f.filter(x => x !== '').length > 1) || [], r = C.r, v = C.tipo === 'ventas', ob = v ? ['producto', 'cant', 'total'] : ['producto', 'costo'], n = r ? (v ? r.filas : r.productos).length : 0, an = r && v ? L.analizar(r.filas, {}) : null, ds = an ? Object.keys(an.dias).sort() : [];
      const op = k => `<option value="">No está</option>${C.cab.map((c, i) => `<option value="${i}"${C.mapa[k] === i ? ' selected' : ''}>${esc(c)}</option>`).join('')}`, muestra = k => { const i = C.mapa[k]; if (i === undefined) return ''; const x = ej[i]; if (k === 'fecha') { const f = L.leerFecha(x); if (f) return fc(f.d) + '/' + f.d.slice(0, 4); } return String(x ?? ''); };
      const campo = k => `<label for="m_${k}">${ET[k]}</label><select id="m_${k}" data-mapa="${k}">${op(k)}</select><small>${muestra(k) ? 'Ej.: ' + esc(muestra(k)) : ''}</small>`;
      return `<h1>${C.falta ? `Falta indicar ${C.falta}` : v ? `Encontramos ${usd0(an.total)} en ventas` : `Encontramos ${plural(n, 'producto', 'productos')}`}</h1>${mg}
      <section class="card">${C.falta ? `<p>${et('ambar', 'Elige la columna correcta abajo')}</p>` : `<div class="f">${et('verde', plural(n, 'fila lista', 'filas listas'))}${ds.length ? `<span>Del ${fc(ds[0])} al ${fc(ds.at(-1))}</span>` : ''}${r.malas.length ? et('ambar', plural(r.malas.length, 'fila con problemas', 'filas con problemas')) : ''}</div>`}
      <div class="g2"><label class="sub">Este archivo es<select id="tipo"><option value="ventas"${v ? ' selected' : ''}>Reporte de ventas</option><option value="productos"${v ? '' : ' selected'}>Listado de productos</option></select></label><label class="sub">Los montos están en<select id="mon"><option value="0">Dólares</option><option value="1"${C.bs ? ' selected' : ''}>Bolívares</option></select></label>${C.bs ? `<label class="sub">Tasa para convertir (Bs por dólar)<input type="number" inputmode="decimal" id="ctasa" min="0.01" step="0.01" value="${C.tasa}"></label>` : ''}${C.hojas.length > 1 ? `<label class="sub">Hoja<select id="hoja">${C.hojas.map((x, i) => `<option value="${i}"${i === C.hoja ? ' selected' : ''}>${esc(x.n)}</option>`).join('')}</select></label>` : ''}${v && MIO?.filas.length ? `<label class="sub">Ya tienes ventas cargadas<select id="modo"><option value="reemplazar">Reemplazarlas</option><option value="agregar"${C.modo === 'agregar' ? ' selected' : ''}>Agregar estas</option></select></label>` : ''}</div>
      <div class="f" style="margin-top:16px"><button class="pri" data-a="aplicar"${n ? '' : ' disabled'}>Ver mi análisis</button><button data-a="otro">Elegir otro archivo</button></div></section>
      <section class="card"><h2>¿Las columnas están bien?</h2><span class="sub">Las reconocimos solos. Cambia la que no corresponda.</span><div class="emp">${ob.map(campo).join('')}</div><details id="mas"><summary>Más columnas</summary><div class="emp" style="margin-top:0">${CV[C.tipo].filter(k => !ob.includes(k)).map(campo).join('')}</div></details>${r?.malas.length ? `<details id="malas"><summary>Filas que se apartan (${r.malas.length})</summary><ul class="li">${r.malas.slice(0, 20).map(m => `<li>Fila ${m.fila}: ${m.motivo}</li>`).join('')}</ul></details>` : ''}${r?.avisos?.total ? `<p class="sub">En ${plural(r.avisos.total, 'fila', 'filas')} cantidad por precio no da el total. Se usa el total del archivo, porque puede incluir impuesto o descuento.</p>` : ''}</section>`;
    }
    const b = base(), an = L.analizar(b.filas, b.prods), ls = Object.values(an.prods).sort((x, y) => y.t - x.t), hs = [];
    if (ls.length) { const n = Math.min(3, ls.length); hs.push({ i: 'prod', c: 'azul', t: `${pct(ls.slice(0, n).reduce((s, p) => s + p.t, 0) / an.total)} de tus ventas viene de ${plural(n, 'producto', 'productos')}`, d: ls.slice(0, n).map(p => esc(nombre(b, p.id))).join(', ') + '.' }); }
    if (an.conHora) { let m = [0, 0, 0]; an.calor.forEach((f, d) => f.forEach((x, h) => { if (x > m[0]) m = [x, d, h]; })); hs.push({ i: 'reloj', c: 'azul', t: `Tu momento más fuerte: ${DL[m[1]]} a las ${hh(m[2])}`, d: 'Ten personal y producto listos antes de esa hora.' }); }
    hs.push(...acciones(b)); if (ls.length && !an.conCosto) hs.push({ i: 'plata', c: 'ambar', t: 'Falta saber cuánto ganas', d: 'Carga tu listado de productos con costos.', b: '<button data-a="otro">Cargar listado</button>' });
    return `<h1>Listo. Esto encontramos</h1>${mg}<div class="f" style="margin-top:14px">${et('verde', C.tipo === 'ventas' ? plural(C.n, 'fila cargada', 'filas cargadas') : plural(C.n, 'producto cargado', 'productos cargados'))}${C.unidos ? et('verde', `${C.unidos} unidos a tus ventas`) : ''}${C.rep ? et('ambar', plural(C.rep, 'repetida ignorada', 'repetidas ignoradas')) : ''}${C.malas.length ? et('ambar', plural(C.malas.length, 'apartada', 'apartadas')) : ''}</div>${tarjetas(hs.slice(0, 6))}<div class="f" style="margin-top:18px"><a class="bt pri" href="#${b.filas.length ? 'inicio' : 'productos'}">Ver el tablero completo</a><button data-a="otro">Cargar otro archivo</button></div>`;
  },
  sistema() {
    const F = [['red', 'red', 'Se cae internet'], ['bcv', 'plata', 'El BCV manda una tasa absurda'], ['cristy', 'arch', 'El archivo de Cristy llega dañado']], al = Object.values(S.falla).some(Boolean);
    return `<h1>${al ? 'Con fallas, y sigue trabajando' : 'Todo está funcionando'}</h1><p>Enciende una falla y corre la rutina para ver cómo se recupera. Aquí las conexiones son simuladas.</p>
    <section class="card"><h2>Provoca una falla</h2><div class="fall">${F.map(([k, i, t]) => `<button data-falla="${k}" aria-pressed="${!!S.falla[k]}">${ic(i)}<span>${t}<br><small>${S.falla[k] ? 'Encendida' : 'Apagada'}</small></span></button>`).join('')}</div></section>
    <section class="card"><div class="f en"><div><h2>Rutina automática</h2><span class="sub">Corre sola la primera vez que abres cada día.</span></div><button class="pri" data-a="correr"${corriendo ? ' disabled' : ''}>${corriendo ? 'Trabajando…' : 'Correr ahora'}</button></div><ul class="li">${S.pasos.map(p => `<li><span class="ico ${p.cls}">${ic(ICE[p.cls])}</span><div><b>${esc(p.t)}</b><div class="sub">${esc(p.d)}</div></div></li>`).join('')}</ul>${S.tasaRevisar ? `<div class="resp">Llegó una tasa de Bs ${nf(S.tasaRevisar)}. ¿Es correcta?<div class="f" style="margin-top:10px"><button data-a="tasano">No, descartar</button><button data-a="tasasi">Sí, usarla</button></div></div>` : ''}</section>
    <section class="card"><h2>Respaldos</h2><ul class="li">${resp.map(r => `<li><div>${new Date(r.hora).toLocaleString('es-VE', { dateStyle: 'medium', timeStyle: 'short', hour12: false })}</div><button data-rest="${r.id}">Restaurar</button></li>`).join('')}</ul><span class="sub">Guardan tasa, pedidos, conteos y cierres.</span></section>
    <section class="card"><h2>Empezar de cero</h2><p>Borra los cambios y los archivos cargados en este equipo.</p><button data-a="cero">Reiniciar demo</button></section>`;
  }
};
function simula(b) {
  const f = 1 + U.sube / 100, nu = b.ej ? prodsEj(insumos({ [U.ins]: insumos()[U.ins].precio * f })) : null;
  const l = Object.values(b.prods).filter(p => p.costo > 0 && p.precio > 0).map(p => { const c = nu ? nu[p.sku].costo : p.costo * f; return { p, a: L.margen(p.precio, p.costo), d: L.margen(p.precio, c) }; }).filter(x => x.a - x.d > 1e-6 || !U.sube).sort((x, y) => (x.d - x.a) - (y.d - y.a)).slice(0, 5);
  return l.length ? barras(l.map(x => ({ n: x.p.nombre, v: Math.max(0, x.d), x: `${pct(x.a)} → ${pct(x.d)}`, c: L.semaforo(x.d) })), .4) : '<p class="sub">Ningún producto cambia.</p>';
}
const paso = (k, v) => `<div class="step"><button data-mas="${esc(k)}" data-n="-1" aria-label="Uno menos">−</button><input type="number" inputmode="numeric" min="0" id="i_${esc(k)}" data-c="${esc(k)}" value="${v}" aria-label="Cantidad"><button data-mas="${esc(k)}" data-n="1" aria-label="Uno más">+</button></div>`;
const W = {
  hornear(b) {
    const l = plan(b).sort((x, y) => y.hacer - x.hacer); if (!l.length || !l.some(p => p.venta > 0)) return `<h1>Qué preparar</h1>${vacio('reloj', 'Hacen falta más ventas', 'Con una semana de ventas con fecha se calcula cuánto preparar.')}`;
    const mx = Math.max(...l.map(p => Math.max(p.hacer, p.q))); return `<h1>Prepara ${nf(l.reduce((s, p) => s + p.hacer, 0), 0)} unidades para el ${fl(manana(b))}</h1><p>Se calcula con los últimos ${DL[L.diaSem(manana(b))]}${[0, 6].includes(L.diaSem(manana(b))) ? 's' : ''} y se resta lo que te queda.</p><section class="card"><ul class="li">${l.map(p => `<li style="flex-wrap:wrap"><div style="flex:1 1 220px"><b>${esc(p.nombre)}</b><div class="hb" style="margin-top:4px"><div data-tip="Venta esperada: ${nf(p.venta, 0)}"><div class="v"><i style="width:${p.hacer / mx * 100}%"></i></div></div></div></div><div style="flex:0 0 74px;text-align:center"><b style="font-size:26px;line-height:1">${nf(p.hacer, 0)}</b><div class="sub">hacer</div></div><div style="flex:0 0 auto;text-align:center">${paso(p.k, p.q)}<span class="sub">te quedan</span></div></li>`).join('')}</ul></section>`;
  },
  pedidos() {
    const a = S.pedidos.filter(p => p.est < 4).sort((x, y) => x.para < y.para ? -1 : 1), h = S.pedidos.filter(p => p.est === 4), car = p => `<article><div class="f en"><b>${esc(p.quien)}</b>${p.est === 4 ? et('verde', 'Entregado') : p.para <= hoyT ? et('ambar', p.para < hoyT ? 'Atrasado' : 'Hoy', 'reloj') : `<span class="sub">${fl(p.para)}</span>`}</div><div>${esc(p.que)}</div><div class="sub">${p.zona ? 'Delivery: ' + esc(p.zona) : 'Retira en tienda'}</div><div class="pasos" role="img" aria-label="${EST[p.est]}">${EST.map((_, i) => `<i class="${i <= p.est ? 's' : ''}"></i>`).join('')}</div><div class="f en"><b>${EST[p.est]}</b>${p.total > p.abono ? `<span>Debe <b>${usd(p.total - p.abono)}</b></span>` : et('verde', 'Pagado')}</div>${p.est < 4 ? `<div class="f" style="margin-top:12px"><button class="pri" data-mover="${p.id}" style="flex:1 1 150px">Pasar a: ${p.est === 2 && !p.zona ? EST[4] : EST[p.est + 1]}</button>${p.total > p.abono ? `<button data-pagar="${p.id}" style="flex:1 1 100px">Ya pagó</button>` : ''}</div>` : ''}</article>`;
    return `<h1>${plural(a.length, 'pedido abierto', 'pedidos abiertos')}, te deben ${usd(a.reduce((s, p) => s + p.total - p.abono, 0))}</h1><details id="nuevo" class="card"><summary>Agregar pedido</summary><div class="g2" style="margin-top:0"><label>Qué pidió<input id="n_que"></label><label>Cliente<input id="n_quien"></label><label>Total ($)<input type="number" inputmode="decimal" min="0" step="0.01" id="n_total"></label><label>Abono ($)<input type="number" inputmode="decimal" min="0" step="0.01" id="n_abono" value="0"></label><label>Para el día<input type="date" id="n_para" value="${hoyT}"></label><label>Entrega<select id="n_zona"><option value="">Retira en tienda</option>${D.zonas.map(z => `<option>${z}</option>`).join('')}</select></label></div><button class="pri" data-a="pedido" style="margin-top:14px">Guardar pedido</button></details><div class="tarj">${a.map(car).join('')}${h.slice(-3).map(car).join('')}</div>`;
  },
  caja(b) {
    if (!b.fin) return `<h1>Cierre de caja</h1>${vacio('caja', 'El archivo no trae fechas', 'Con la fecha se calcula cuánto debe haber en caja.')}`;
    const c = cie(b), d = c.difUsd; return `<h1>${d === 0 ? 'La caja cuadra' : d < 0 ? `Faltan ${usd(-d)}` : `Sobran ${usd(d)}`}</h1><p>Ventas del ${fl(b.fin)}. Escribe lo que contaste.</p><div class="tarj">${c.filas.map(f => `<article><div class="f en"><b>${PAGO[f.k]}</b>${f.difUsd === 0 && !f.dif ? et('verde', 'Cuadra') : et(Math.abs(f.difUsd) > 200 ? 'rojo' : 'ambar', (f.dif < 0 ? 'Falta ' : 'Sobra ') + (f.mon === 'Bs' ? bs : usd)(Math.abs(f.dif)))}</div><div class="sub" style="margin:8px 0 4px">Debe haber ${f.mon === 'Bs' ? bs(f.esp) : usd(f.esp)}</div><input type="number" inputmode="decimal" min="0" step="0.01" id="c_${f.k}" data-caja="${f.k}" value="${c.ct[f.k]}" aria-label="Contado en ${PAGO[f.k]}" style="font-size:20px;font-weight:600"></article>`).join('')}<article><b>Tasa BCV</b><div class="sub" style="margin:8px 0 4px">Bolívares por dólar</div><input type="number" inputmode="decimal" id="tasa" min="0.01" step="0.01" value="${S.tasa}" style="font-size:20px;font-weight:600"></article></div>${c.otro ? `<p class="sub" style="margin-top:12px">${usd(c.otro)} no tienen una forma de pago reconocida y no entran en el cuadre.</p>` : ''}<button class="pri" data-a="cerrar" style="margin-top:16px">Cerrar caja</button>${S.cierres.length ? `<section class="card"><h2>Cierres guardados</h2><ul class="li">${S.cierres.slice(0, 7).map(x => `<li><div>${new Date(x.hora).toLocaleString('es-VE', { dateStyle: 'medium', timeStyle: 'short', hour12: false })}<div class="sub">Tasa Bs ${nf(x.tasa)}</div></div>${x.dif === 0 ? et('verde', 'Cuadró') : et('ambar', usd(x.dif))}</li>`).join('')}</ul></section>` : ''}`;
  },
  contar(b) {
    const l = mermas(b), t = l.reduce((s, m) => s + m.usd, 0); return `<h1>${t > 0 ? `Se perdieron ${usd(t)} en producto` : 'El conteo cuadra'}</h1><p>Compara lo que debería haber con lo que cuentas.</p><section class="card"><ul class="li">${l.map(m => `<li style="flex-wrap:wrap"><div style="flex:1 1 220px"><div class="f en"><b>${esc(m.nombre)}</b>${et(m.usd > 500 ? 'rojo' : m.usd > 0 ? 'ambar' : 'verde', m.unidades > 0 ? `Faltan ${m.unidades}, ${usd(m.usd)}` : m.unidades < 0 ? `Sobran ${-m.unidades}` : 'Completo')}</div><div class="hb" style="margin-top:6px"><div class="${m.usd > 500 ? 'rojo' : m.usd > 0 ? 'ambar' : 'verde'}"><div class="v"><i style="width:${Math.min(100, m.fis / m.teo * 100)}%"></i></div></div></div><span class="sub">Debería haber ${m.teo}</span></div>${paso(m.k, m.fis)}</li>`).join('')}</ul></section>`;
  }
};

// ---------- Rutina ----------
let corriendo = false;
async function rutina(auto) {
  if (corriendo) return; corriendo = true; S.pasos = []; const mio = MIO;
  const da = async (cls, t, d) => { S.pasos.push({ cls, t, d }); if (vista() === 'sistema') ver(); if (!auto) await new Promise(r => setTimeout(r, 280)); };
  const intenta = async (t, f) => { try { await da(...f()); } catch (e) { await da('rojo', t, 'Falló y se saltó: ' + e.message); } }; // si un paso falla, los demás siguen
  await intenta('Ventas de Cristy', () => { S.lote++; const r = L.importarVentas(D.archivoCristy(HOY, S.lote, S.falla.cristy), SKUS, new Set(S.facturas)); S.facturas.push(...r.nuevas.map(f => f.id)); return [r.apartadas.length ? 'ambar' : 'verde', 'Ventas de Cristy', `${r.nuevas.length} facturas leídas` + (r.apartadas.length ? `. ${r.apartadas.length} dañadas se apartaron` : '')]; });
  await intenta('Tasa BCV', () => { const x = S.tasa, r = L.elegirTasa(!red() ? null : S.falla.bcv ? x * 10 : Math.round(x * 100.3) / 100, x); S.tasaRevisar = r.estado === 'revisar' ? r.propuesta : null; if (r.estado === 'ok') { S.tasa = r.tasa; S.tasaDe = hoyT; return ['verde', 'Tasa BCV', 'Actualizada a Bs ' + nf(S.tasa)]; } return ['ambar', 'Tasa BCV', (r.estado === 'revisar' ? 'La tasa recibida no tiene sentido' : 'No hubo respuesta') + `. Se mantiene Bs ${nf(x)}`]; });
  await intenta('Costos', () => { prodsEj(); return ['verde', 'Costos', `${D.productos.filter(p => D.recetas[p.id]).length} recetas recalculadas`]; });
  await intenta('Plan', () => ['verde', 'Plan de producción', `${plan(base()).reduce((s, p) => s + p.hacer, 0)} unidades sugeridas`]);
  S.ultima = hoyT;
  await intenta('Respaldo', () => { anotar('Rutina'); respaldar(); return red() ? ['verde', 'Respaldo', 'Guardado en el equipo y enviado'] : ['ambar', 'Respaldo', 'Guardado en el equipo. Se enviará al volver internet']; });
  guardar(); corriendo = false; ver();
}

// ---------- Pintar ----------
const NAV = [['inicio', 'Inicio', 'inicio'], ['productos', 'Productos', 'prod'], ['cargar', 'Cargar', 'sube', 'sube'], ['dia', 'Día a día', 'dia'], ['clientes', 'Clientes', 'cli'], ['sistema', 'Sistema', 'sis', 'sis']];
const vista = () => { const h = location.hash.slice(1); return V[h] ? h : 'inicio'; };
function ver() {
  const v = vista(), foco = document.activeElement?.id, ab = [...document.querySelectorAll('#vista details')].map(d => d.open), bor = {}; document.querySelectorAll('[id^=n_]').forEach(e => bor[e.id] = e.value); $('#tip').hidden = true;
  $('nav').innerHTML = '<b>Minion OS</b>' + NAV.map(([k, t, i, c]) => `<a href="#${k}" class="${c || ''}"${k === v ? ' aria-current="page"' : ''}>${ic(i)}${t}</a>`).join('');
  $('#top').innerHTML = `<a href="#cargar">${ic('arch')}<span>${MIO ? esc(MIO.archivos.at(-1)) : 'Datos de ejemplo'}</span></a><a href="#sistema"><i class="pt" style="--c:var(--${red() ? 'verdem' : 'ambarm'})"></i><span>${sinDisco ? 'Este navegador no guarda' : red() ? 'Todo guardado' : `Sin internet, ${plural(S.cola.length, 'cambio espera', 'cambios esperan')}`}</span></a>`;
  try { $('#vista').innerHTML = V[v](); } catch (e) { console.error(e); $('#vista').innerHTML = `<h1>Esta sección falló</h1><p>El resto sigue funcionando. Detalle: ${esc(e.message)}</p>`; }
  if (ver.v === v) { document.querySelectorAll('#vista details').forEach((d, i) => { if (ab[i]) d.open = true; }); for (const k in bor) if ($('#' + k)) $('#' + k).value = bor[k]; if (foco) document.getElementById(foco)?.focus({ preventScroll: true }); } else if (ver.v) scrollTo(0, 0);
  ver.v = v;
}
const baja = (n, t) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\uFEFF' + t], { type: 'text/csv' })); a.download = n; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); };
const A = {
  elegir: () => $('#arch').click(), otro: () => { C = null; location.hash = 'cargar'; ver(); }, aplicar, todo: () => { U.todo = !U.todo; ver(); }, correr: () => rutina(),
  ejemplo: () => abrir(new File([D.ventasEjemplo(HOY)], 'ventas-de-ejemplo.csv')),
  plantilla: () => { baja('plantilla-ventas.csv', 'Factura;Fecha;Hora;Cédula;Cliente;Código;Producto;Categoría;Cantidad;Precio;Total;Costo;Forma de pago\r\n0001;22/12/2026;10:30;V-12345678;Cliente de prueba;CAF01;Café con leche;Cafetería;2;1,50;3,00;0,50;Pago Móvil\r\n'); aviso('Plantilla descargada. Ábrela en Excel y pega tus ventas.'); },
  volver: async () => { MIO = null; C = null; U.per = 'sem'; U.prod = null; S.contado = {}; guardar(); location.hash = 'inicio'; ver(); await guardaMio(); aviso('Volviste a los datos de ejemplo.'); },
  tasano: () => { S.tasaRevisar = null; anotar('Tasa descartada'); ver(); }, tasasi: () => { S.tasa = S.tasaRevisar; S.tasaDe = hoyT; S.tasaRevisar = null; S.contado = {}; anotar('Tasa confirmada'); ver(); },
  pedido: () => { const g = i => $('#n_' + i).value.trim(), t = L.cent(+g('total')), a = L.cent(+g('abono')); if (!g('que') || !g('quien') || !(t > 0) || !g('para')) return aviso('Falta qué pidió, el cliente, el total o el día.'); if (a < 0 || a > t) return aviso('El abono no puede pasar del total.'); S.pedidos.push({ id: uid(), que: g('que'), quien: g('quien'), zona: g('zona'), total: t, abono: a, para: g('para'), est: 0 }); anotar('Pedido nuevo'); ['que', 'quien', 'total'].forEach(i => $('#n_' + i).value = ''); $('#n_abono').value = 0; ver(); aviso('Pedido guardado.'); },
  cerrar: () => { const c = cie(base()); S.cierres.unshift({ id: uid(), hora: Date.now(), tasa: c.tasa, dif: c.difUsd }); anotar('Cierre'); ver(); aviso(red() ? 'Caja cerrada.' : 'Caja cerrada sin internet. Se enviará sola.'); },
  cero: async () => { S = inicial(); resp = []; pon('minion2.respaldos', []); MIO = null; C = null; guardar(); ver(); await guardaMio(); await rutina(true); aviso('Demo reiniciado.'); }
};
document.addEventListener('click', e => {
  const t = e.target.closest('[data-tip]'); t ? tip(t) : $('#tip').hidden = true;
  if (e.target.closest('#suelta') && !e.target.closest('button')) return A.elegir();
  const f = e.target.closest('[data-prod]'); if (f) { U.prod = f.dataset.prod; ver(); const r = $('#ficha')?.getBoundingClientRect(); if (r && (r.top < 0 || r.top > innerHeight * .75)) $('#ficha').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); return; }
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, ped = id => S.pedidos.find(p => p.id === id); if (corriendo) return aviso('Espera a que termine la rutina.');
  if (d.a) A[d.a](); else if (d.per) { U.per = d.per; ver(); } else if (d.tab) { U.tab = d.tab; vista() === 'dia' ? ver() : location.hash = 'dia'; } else if (d.seg) { U.seg = d.seg; ver(); } else if (d.preg) { U.preg = U.preg === +d.preg ? null : +d.preg; ver(); }
  else if (d.mas) { const i = $('#i_' + CSS.escape(d.mas)); S.conteos[d.mas] = Math.max(0, (+i.value || 0) + +d.n); anotar('Conteo'); ver(); }
  else if (d.mover) { const p = ped(d.mover); p.est = p.est === 2 && !p.zona ? 4 : p.est + 1; anotar('Pedido movido'); ver(); } else if (d.pagar) { const p = ped(d.pagar); p.abono = p.total; anotar('Pago'); ver(); aviso('Pago registrado.'); }
  else if (d.falla) { S.falla[d.falla] = S.falla[d.falla] ? 0 : 1; const n = d.falla === 'red' ? sync() : 0; guardar(); ver(); if (n) aviso(`Volvió internet. Cambios enviados sin duplicar: ${n}.`); }
  else if (d.rest) { const r = resp.find(x => x.id === d.rest), q = S.falla; respaldar(); S = copia(r.s); S.falla = q; anotar('Restaurado'); ver(); aviso('Respaldo restaurado.'); }
});
document.addEventListener('input', e => { if (e.target.id === 'sube') { U.sube = +e.target.value; $('#subeT').textContent = U.sube + '%'; $('#sim').innerHTML = simula(base()); } });
document.addEventListener('change', e => {
  const t = e.target, v = Number(t.value), num = t.value !== '' && v >= 0;
  if (t.id === 'arch') { const f = t.files[0]; abrir(f).finally(() => t.value = ''); }
  else if (t.id === 'ins') { U.ins = t.value; ver(); }
  else if (t.dataset.mapa) { const k = t.dataset.mapa; if (t.value === '') delete C.mapa[k]; else { for (const o in C.mapa) if (C.mapa[o] === +t.value) delete C.mapa[o]; C.mapa[k] = +t.value; } releer(); ver(); }
  else if (t.id === 'tipo') { C.tipo = t.value; releer(); ver(); } else if (t.id === 'mon') { C.bs = t.value === '1'; releer(); ver(); } else if (t.id === 'modo') C.modo = t.value; else if (t.id === 'hoja') { elegirHoja(+t.value); ver(); }
  else if (t.id === 'ctasa') { if (v > 0) { C.tasa = v; releer(); } else aviso('La tasa debe ser mayor que cero.'); ver(); }
  else if (t.dataset.c || t.dataset.caja) { if (!num) aviso('Escribe un número válido.'); else { t.dataset.c ? S.conteos[t.dataset.c] = v : S.contado[t.dataset.caja] = v; anotar('Conteo'); } ver(); }
  else if (t.id === 'tasa') { if (!(v > 0)) aviso('La tasa debe ser mayor que cero.'); else { S.tasa = v; S.tasaDe = hoyT; anotar('Tasa manual'); } ver(); }
});
function tip(t) { const x = $('#tip'); x.textContent = t.dataset.tip; x.hidden = false; const r = t.getBoundingClientRect(), w = x.offsetWidth, h = x.offsetHeight; x.style.left = Math.max(8, Math.min(innerWidth - w - 8, r.left + r.width / 2 - w / 2)) + 'px'; x.style.top = (r.top - h - 8 < 8 ? Math.min(innerHeight - h - 8, r.bottom + 8) : r.top - h - 8) + 'px'; }
document.addEventListener('pointerover', e => { if (e.pointerType !== 'mouse') return; const t = e.target.closest('[data-tip]'); t ? tip(t) : $('#tip').hidden = true; });
addEventListener('scroll', () => $('#tip').hidden = true, { passive: true });
for (const n of ['dragover', 'dragleave', 'drop']) addEventListener(n, e => { if (![...(e.dataTransfer?.types || [])].includes('Files')) return; e.preventDefault(); $('#suelta')?.classList.toggle('en', n === 'dragover'); if (n === 'drop') abrir(e.dataTransfer.files[0]); });
addEventListener('hashchange', () => { if (vista() === 'cargar' && C?.listo && ver.v !== 'cargar') C = null; ver(); });
(async () => {
  try { const m = await Promise.race([idb(o => o.get('mio')), new Promise(r => setTimeout(r, 2500))]); if (m && Array.isArray(m.filas) && m.prods) { MIO = m; U.per = 'todo'; } } catch {}
  ver(); if (avisoIni) aviso(avisoIni); if (S.ultima !== hoyT) rutina(true);
})();
}
