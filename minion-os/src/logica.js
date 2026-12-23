// Lógica de negocio de Minion OS. Sin pantalla ni red: todo se puede probar con `node --test`.
// El dinero de caja va en centavos enteros. Los costos unitarios van en USD con decimales.
(function (raiz) {
  'use strict';
  const cent = n => Math.round((n + Number.EPSILON) * 100);

  // Acepta 1.234,56 · 1,234.56 · 12,5 · 12.5. Devuelve NaN si no es un número.
  function numero(t) {
    let s = String(t ?? '').replace(/[^\d.,-]/g, '');
    if (!/\d/.test(s)) return NaN;
    const c = s.lastIndexOf(','), p = s.lastIndexOf('.');
    if (c >= 0 && p >= 0) s = c > p ? s.replace(/\./g, '').replace(',', '.') : s.replace(/,/g, '');
    else s = s.replace(',', '.');
    return /^-?\d*\.?\d+$/.test(s) ? Number(s) : NaN;
  }

  // ---------- Tasa ----------
  // Nunca deja al sistema sin tasa: si la nueva no llega o es absurda, sigue con la última buena.
  function elegirTasa(nueva, ultima, saltoMax = 0.15) {
    if (!(nueva > 0) || !isFinite(nueva)) return { tasa: ultima, estado: 'respaldo', motivo: 'El BCV no respondió' };
    if (Math.abs(nueva / ultima - 1) > saltoMax) return { tasa: ultima, estado: 'revisar', propuesta: nueva, motivo: 'La tasa recibida saltó demasiado' };
    return { tasa: nueva, estado: 'ok' };
  }

  // ---------- Costos ----------
  function costoInsumo(i, tasa) {
    const usd = i.moneda === 'Bs' ? i.precio / tasa : i.precio;
    return usd / (i.contenido * i.rinde);
  }
  // Las recetas pueden contener otras recetas. Detecta ciclos en vez de colgarse.
  function costoReceta(id, recetas, insumos, tasa, camino = []) {
    if (camino.includes(id)) throw new Error('Receta circular: ' + [...camino, id].join(' > '));
    const r = recetas[id];
    if (!r) throw new Error('No existe la receta ' + id);
    let t = 0;
    for (const [ref, cant] of r.lleva) {
      if (insumos[ref]) t += costoInsumo(insumos[ref], tasa) * cant;
      else t += costoReceta(ref, recetas, insumos, tasa, [...camino, id]) * cant;
    }
    return t / r.salen;
  }
  const margen = (precio, costo) => precio > 0 ? (precio - costo) / precio : 0;
  const semaforo = m => m < 0.30 ? 'rojo' : m < 0.40 ? 'ambar' : 'verde';
  // Precio para llegar al margen, redondeado hacia arriba a 5 centavos.
  const precioSugerido = (costo, meta) => Math.ceil(+(costo / (1 - meta) * 20).toFixed(6)) / 20;

  // ---------- Archivo de Cristy ----------
  function leerCSV(texto) {
    texto = String(texto).replace(/^\uFEFF/, '');
    const l1 = texto.split(/\r?\n/, 1)[0];
    const sep = [';', '\t', ','].sort((a, b) => l1.split(b).length - l1.split(a).length)[0];
    const filas = []; let f = [], c = '', q = false;
    for (let i = 0; i < texto.length; i++) {
      const x = texto[i];
      if (q) { if (x === '"') { if (texto[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; }
      else if (x === '"') q = true;
      else if (x === sep) { f.push(c); c = ''; }
      else if (x === '\n' || x === '\r') { if (x === '\r' && texto[i + 1] === '\n') i++; f.push(c); filas.push(f); f = []; c = ''; }
      else c += x;
    }
    if (c || f.length) { f.push(c); filas.push(f); }
    return filas.filter(r => r.some(v => v.trim()));
  }
  const llano = s => String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const COLUMNAS = {
    factura: ['nrofactura', 'factura', 'numerofactura', 'nfactura'], fecha: ['fechahora', 'fecha'],
    cedula: ['cedulacliente', 'cedula', 'rif'], cliente: ['nombrecliente', 'cliente'],
    sku: ['codigosku', 'codigo', 'sku'], cant: ['cantidad', 'cant'],
    precio: ['preciounitario', 'precio'], total: ['total', 'importe'], metodo: ['metodopago', 'metododepago', 'pago']
  };
  // Una factura entra completa o no entra. Repetir el archivo no duplica nada.
  function importarVentas(texto, skus, yaEstan) {
    const filas = leerCSV(texto), cab = (filas.shift() || []).map(llano), pos = {};
    for (const k in COLUMNAS) pos[k] = cab.findIndex(h => COLUMNAS[k].includes(h));
    const faltan = ['factura', 'sku', 'cant', 'precio', 'total'].filter(k => pos[k] < 0);
    if (faltan.length) return { error: 'Al archivo le faltan columnas: ' + faltan.join(', '), nuevas: [], repetidas: 0, apartadas: [] };
    const grupos = new Map(), apartadas = [];
    filas.forEach((r, n) => {
      const v = k => pos[k] < 0 ? '' : (r[pos[k]] || '').trim();
      const nro = v('factura'), linea = n + 2;
      if (!nro) { apartadas.push({ factura: '(sin número)', motivo: `fila ${linea}: falta el número de factura` }); return; }
      if (!grupos.has(nro)) grupos.set(nro, { id: nro, fecha: v('fecha'), cedula: v('cedula'), cliente: v('cliente'), metodo: v('metodo'), items: [], malo: '' });
      const g = grupos.get(nro), q = numero(v('cant')), p = numero(v('precio')), t = numero(v('total'));
      if (g.malo) return;
      if (!skus.has(v('sku'))) g.malo = `fila ${linea}: el código ${v('sku') || '(vacío)'} no existe`;
      else if (!(q > 0)) g.malo = `fila ${linea}: la cantidad no es válida`;
      else if (!(p >= 0) || !(t >= 0)) g.malo = `fila ${linea}: el precio no es un número`;
      else if (Math.abs(cent(q * p) - cent(t)) > 1) g.malo = `fila ${linea}: cantidad por precio no da el total`;
      else g.items.push({ sku: v('sku'), cant: q, precio: p, total: cent(t) });
    });
    const nuevas = []; let repetidas = 0;
    for (const g of grupos.values()) {
      if (yaEstan.has(g.id)) repetidas++;
      else if (g.malo) apartadas.push({ factura: g.id, motivo: g.malo });
      else { delete g.malo; nuevas.push(g); }
    }
    return { nuevas, repetidas, apartadas };
  }

  // ---------- Cierre ----------
  const METODOS = { usd: ['USD efectivo', 'USD'], zelle: ['Zelle', 'USD'], bs: ['Bs efectivo', 'Bs'], pmovil: ['Pago Móvil', 'Bs'], punto: ['Punto de venta', 'Bs'] };
  // esperado: centavos USD por método. contado: monto en la moneda de cada método.
  function cierre(esperado, contado, tasa) {
    const filas = Object.entries(METODOS).map(([k, [nombre, mon]]) => {
      const esp = mon === 'Bs' ? Math.round((esperado[k] || 0) * tasa) : (esperado[k] || 0);
      const con = cent(contado[k] || 0);
      return { k, nombre, mon, esp, con, dif: con - esp, difUsd: mon === 'Bs' ? Math.round((con - esp) / tasa) : con - esp };
    });
    return { filas, tasa, difUsd: filas.reduce((s, f) => s + f.difUsd, 0) };
  }

  // ---------- Producción ----------
  // Mismo día de la semana, últimas 4 semanas. Pesa más lo reciente. Suma 10% de colchón y resta lo que queda.
  function pronostico(hist, queda, colchon = 0.10) {
    const w = [.4, .3, .2, .1], n = hist.slice(0, 4), sw = n.reduce((s, _, i) => s + w[i], 0);
    const venta = sw ? n.reduce((s, x, i) => s + x * w[i], 0) / sw : 0;
    return { venta, hacer: Math.max(0, Math.ceil(+(venta * (1 + colchon) - queda).toFixed(6))) };
  }
  const merma = (teorico, fisico, costo) => ({ unidades: teorico - fisico, usd: cent((teorico - fisico) * costo) });

  // ---------- Menú ----------
  // Método clásico de ingeniería de menú: popular = 70% o más de la venta promedio; rentable = ganancia por unidad sobre el promedio.
  function matriz(ps) {
    const v = ps.filter(p => p.vendidos > 0), tot = v.reduce((s, p) => s + p.vendidos, 0);
    const corte = tot / v.length * .7, media = v.reduce((s, p) => s + p.gana * p.vendidos, 0) / tot;
    return v.map(p => ({ ...p, cuadro: p.vendidos >= corte ? (p.gana >= media ? 'estrella' : 'caballo') : (p.gana >= media ? 'rompecabezas' : 'perro') }));
  }
  // lift > 1: se compran juntos más de lo que se esperaría por azar.
  function combos(facturas, minimo = 8) {
    const n = facturas.length, uno = {}, par = {};
    for (const f of facturas) {
      const s = [...new Set(f.items.map(i => i.sku))].sort();
      s.forEach((a, i) => { uno[a] = (uno[a] || 0) + 1; for (const b of s.slice(i + 1)) par[a + '|' + b] = (par[a + '|' + b] || 0) + 1; });
    }
    return Object.entries(par).map(([k, veces]) => { const [a, b] = k.split('|'); return { a, b, veces, lift: veces * n / (uno[a] * uno[b]) }; })
      .filter(x => x.veces >= minimo && x.lift > 1.2).sort((x, y) => y.lift - x.lift);
  }

  // ---------- Clientes ----------
  function cedula(t) { const d = String(t || '').replace(/^\s*[VE]\s*-?/i, '').replace(/[.\s-]/g, ''); return /^\d{6,9}$/.test(d) ? d : null; }
  const segmento = (c, monto = 10000, veces = 10) => c.dias > 45 ? 'Perdido' : c.dias > 21 ? 'En riesgo' : c.veces >= veces && c.monto >= monto ? 'VIP' : c.veces >= 4 ? 'Recurrente' : 'Nuevo';

  // ---------- Archivos de cualquier sistema (Excel o CSV) ----------
  const CAMPOS = {
    fecha: ['fecha', 'fechahora', 'fechaemision', 'dia', 'date'], hora: ['hora', 'time'],
    factura: ['factura', 'nrofactura', 'numerofactura', 'nfactura', 'ticket', 'documento', 'nrodocumento', 'recibo', 'orden', 'pedido'],
    sku: ['codigosku', 'codigo', 'sku', 'codigoproducto', 'cod', 'referencia'], producto: ['producto', 'nombreproducto', 'descripcion', 'articulo', 'item', 'nombre'],
    categoria: ['categoria', 'departamento', 'grupo', 'linea', 'familia'], cant: ['cantidad', 'cant', 'unidades', 'qty', 'vendidos'],
    precio: ['preciounitario', 'precio', 'preciomaximo', 'precioventa', 'pvp', 'punitario'], total: ['total', 'importe', 'monto', 'totalusd', 'ventatotal', 'subtotal'],
    costo: ['costo', 'costounitario', 'costoactual', 'coste'], stock: ['existencia', 'existencias', 'stock', 'inventario'],
    metodo: ['metodopago', 'metododepago', 'formadepago', 'formapago', 'pago', 'tipodepago'], cedula: ['cedulacliente', 'cedula', 'rif', 'cirif', 'documentocliente', 'cedularif'],
    cliente: ['nombrecliente', 'cliente', 'razonsocial'], moneda: ['moneda', 'divisa']
  };
  // Devuelve { campo: número de columna }. Primero nombres exactos, después parecidos.
  function emparejar(cab) {
    const c = cab.map(llano), m = {}, usadas = new Set();
    const toma = (k, i) => { if (i >= 0) { m[k] = i; usadas.add(i); } };
    for (const k in CAMPOS) for (const n of CAMPOS[k]) if (!(k in m)) toma(k, c.findIndex((x, i) => x === n && !usadas.has(i)));
    for (const k in CAMPOS) if (!(k in m)) toma(k, c.findIndex((x, i) => x && !usadas.has(i) && (/cliente/.test(x) ? k === 'cliente' || k === 'cedula' : true) && CAMPOS[k].some(n => n.length > 3 && x.includes(n))));
    return m;
  }
  // Los reportes suelen traer títulos arriba: busca la fila que más parece un encabezado.
  function hallarCabecera(filas) {
    let mejor = 0, pts = 0;
    filas.slice(0, 25).forEach((f, i) => { const p = Object.keys(emparejar(f.map(x => typeof x === 'string' ? x : ''))).length; if (p > pts) { pts = p; mejor = i; } });
    return { fila: mejor, puntos: pts };
  }
  const tipoArchivo = m => 'cant' in m && ('fecha' in m || 'factura' in m || 'total' in m) ? 'ventas' : 'costo' in m || 'stock' in m || 'precio' in m ? 'productos' : 'ventas';
  const dinero = v => typeof v === 'number' ? v : /^\D*[1-9]\d{0,2}([.,])\d{3}(\1\d{3})*\D*$/.test(String(v ?? '')) ? Number(String(v).replace(/[^\d-]/g, '')) : numero(v);
  const cifra = v => typeof v === 'number' ? v : numero(v);
  const dos = n => String(n).padStart(2, '0');
  function valida(a, m, d) { const x = new Date(a, m - 1, d, 12); return x.getMonth() === m - 1 && x.getDate() === d && a > 1999 && a < 2100 ? `${a}-${dos(m)}-${dos(d)}` : null; }
  function leerHora(v) {
    if (typeof v === 'number') return Math.floor(v % 1 * 24 + 1e-6);
    const t = String(v ?? '').match(/(\d{1,2}):\d{2}(?::\d{2})?\s*([ap])?/i); if (!t) return -1;
    let h = +t[1]; if (t[2]) h = h % 12 + (/p/i.test(t[2]) ? 12 : 0); return h < 24 ? h : -1;
  }
  // Día primero, como en Latinoamérica, salvo que la columna demuestre lo contrario (mesPrimero).
  function leerFecha(v, mesPrimero) {
    if (typeof v === 'number') { if (v < 20000 || v > 80000) return null; const x = new Date(Date.UTC(1899, 11, 30) + Math.floor(v) * 864e5); return { d: valida(x.getUTCFullYear(), x.getUTCMonth() + 1, x.getUTCDate()), h: v % 1 ? leerHora(v) : -1 }; }
    const s = String(v ?? '').trim(); let r = s.match(/^(\d{4})[-/.](\d{1,2})[-/.](\d{1,2})/), d;
    if (r) d = valida(+r[1], +r[2], +r[3]);
    else if ((r = s.match(/^(\d{1,2})[-/.](\d{1,2})[-/.](\d{4}|\d{2})\b/))) { const a = +r[3] < 100 ? 2000 + +r[3] : +r[3]; d = mesPrimero ? valida(a, +r[1], +r[2]) : valida(a, +r[2], +r[1]); }
    return d ? { d, h: leerHora(s) } : null;
  }
  function esMesPrimero(vals) { let a = false, b = false; for (const v of vals) { const r = String(v ?? '').match(/^(\d{1,2})[-/.](\d{1,2})[-/.]\d/); if (r) { if (+r[1] > 12) a = true; if (+r[2] > 12) b = true; } } return b && !a; }
  function metodoPago(t) {
    const s = String(t ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
    return /zelle/.test(s) ? 'zelle' : /movil/.test(s) ? 'pmovil' : /punto|tarjeta|debito|credito|td[dc]/.test(s) ? 'punto' : /\bbs\b|bolivar|\bves\b/.test(s) ? 'bs' : /usd|dolar|divisa|\$/.test(s) ? 'usd' : 'otro';
  }
  const esBs = (t, def) => { const s = llano(t || ''); return s ? /^(bs|bsd|bss|ves|bolivar)/.test(s) : def; };
  // op: { bs: los montos vienen en bolívares, tasa }. Los totales salen en centavos de USD.
  function leerVentas(filas, desde, m, op = {}) {
    const out = [], malas = [], av = { total: 0, devueltas: 0 }, prods = {}, v = (r, k) => k in m ? r[m[k]] : undefined, txt = x => String(x ?? '').trim();
    const mp = 'fecha' in m && esMesPrimero(filas.slice(desde).map(r => r[m.fecha])); let ant = {};
    for (let n = desde; n < filas.length; n++) {
      const r = filas[n]; if (!r || !r.some(x => txt(x))) continue;
      const malo = t => malas.push({ fila: n + 1, motivo: t });
      const cod = txt(v(r, 'sku')), nom = txt(v(r, 'producto'));
      if (!cod && !nom) { malo('no dice qué producto es'); continue; }
      if (/^(sub)?total/i.test(cod || nom)) continue;
      const q = cifra(v(r, 'cant')); let p = dinero(v(r, 'precio')), t = dinero(v(r, 'total'));
      if (!q) { malo('la cantidad no es un número válido'); continue; }
      if (isNaN(t) && isNaN(p)) { malo('no tiene precio ni total'); continue; }
      if ('total' in m && txt(v(r, 'total')) && isNaN(t)) { malo('el total no es un número'); continue; }
      if (isNaN(t)) t = p * q; else if (!isNaN(p) && Math.abs(p * q - t) > Math.max(.02, Math.abs(t) * .005)) av.total++;
      let f = txt(v(r, 'factura')), fe = 'fecha' in m ? leerFecha(v(r, 'fecha'), mp) : null;
      const hereda = !f && !txt(v(r, 'fecha')) && ant.d; // reportes que escriben la factura solo en su primera fila
      if ('fecha' in m && !fe && !hereda) { malo('la fecha no se entiende'); continue; }
      const hh = 'hora' in m ? leerHora(v(r, 'hora')) : -1;
      if (!hereda) ant = { f: f || 'fila' + (n + 1), d: fe ? fe.d : '', h: hh >= 0 ? hh : fe ? fe.h : -1, c: txt(v(r, 'cedula')), n: txt(v(r, 'cliente')), m: metodoPago(v(r, 'metodo')) };
      const div = esBs(txt(v(r, 'moneda')), !!op.bs) ? op.tasa : 1, s = cod || llano(nom);
      if (q < 0 || t < 0) av.devueltas++;
      out.push({ ...ant, s, q, t: cent(t / div) });
      const co = cifra(v(r, 'costo')), P = prods[s] ??= { sku: s, nombre: nom || cod, cat: txt(v(r, 'categoria')) || 'Sin categoría' };
      P.precio = Math.abs(t / q) / div; if (co > 0) P.costo = co / div;
    }
    return { filas: out, malas, avisos: av, productos: Object.values(prods), conFecha: 'fecha' in m };
  }
  function leerProductos(filas, desde, m, op = {}) {
    const out = [], malas = [], txt = x => String(x ?? '').trim();
    for (let n = desde; n < filas.length; n++) {
      const r = filas[n]; if (!r || !r.some(x => txt(x))) continue;
      const v = k => k in m ? r[m[k]] : undefined, cod = txt(v('sku')), nom = txt(v('producto')); if ((!cod && !nom) || /^(sub)?total/i.test(cod || nom)) continue;
      const div = esBs(txt(v('moneda')), !!op.bs) ? op.tasa : 1, co = dinero(v('costo')), pr = dinero(v('precio')), st = cifra(v('stock'));
      if (!(co > 0) && !(pr > 0)) { malas.push({ fila: n + 1, motivo: 'no tiene costo ni precio' }); continue; }
      const o = { sku: cod || llano(nom), nombre: nom || cod }; if (txt(v('categoria'))) o.cat = txt(v('categoria')); if (co > 0) o.costo = co / div; if (pr > 0) o.precio = pr / div; if (!isNaN(st)) o.stock = st; out.push(o);
    }
    return { productos: out, malas };
  }
  // Une el listado con lo vendido: por código y, si no coincide, por nombre.
  function unirProductos(base, nuevos) {
    const o = Object.fromEntries(Object.entries(base).map(([k, p]) => [k, { ...p }])), nom = {}; for (const k in o) nom[llano(o[k].nombre)] = k;
    let unidos = 0; const alias = {};
    for (const p of nuevos) {
      const k = o[p.sku] ? p.sku : nom[llano(p.nombre)]; if (!k) { o[p.sku] = { cat: 'Sin categoría', ...p }; continue; }
      unidos++; if (k !== p.sku) alias[p.sku] = k;
      const q = { ...p, sku: k, precio: o[k].precio || p.precio }; if (q.cat === 'Sin categoría') delete q.cat; if (p.nombre === p.sku) delete q.nombre; // no pisa un dato bueno con uno vacío
      o[k] = { ...o[k], ...q };
    }
    return { productos: o, unidos, alias };
  }

  // ---------- Análisis ----------
  const masDias = (d, n) => { const [a, m, x] = d.split('-').map(Number), f = new Date(a, m - 1, x + n, 12); return `${f.getFullYear()}-${dos(f.getMonth() + 1)}-${dos(f.getDate())}`; };
  const diaSem = d => { const [a, m, x] = d.split('-').map(Number); return new Date(a, m - 1, x, 12).getDay(); };
  function analizar(filas, prods, desde = '', hasta = '9') {
    const r = { total: 0, gana: 0, conCosto: 0, dias: {}, horas: Array(24).fill(0), calor: Array.from({ length: 7 }, () => Array(24).fill(0)), prods: {}, metodos: {}, conHora: false }, tk = new Set();
    for (const f of filas) {
      if (f.d < desde || f.d > hasta) continue;
      r.total += f.t; tk.add(f.d + '|' + f.f); if (f.d) r.dias[f.d] = (r.dias[f.d] || 0) + f.t; r.metodos[f.m] = (r.metodos[f.m] || 0) + f.t;
      const c = prods[f.s]?.costo, p = r.prods[f.s] ??= { id: f.s, q: 0, t: 0, g: null }; p.q += f.q; p.t += f.t;
      if (c > 0) { const g = f.t - c * f.q * 100; r.gana += g; r.conCosto += f.t; p.g = (p.g || 0) + g; }
      if (f.h >= 0 && f.d) { r.conHora = true; r.horas[f.h] += f.t; r.calor[diaSem(f.d)][f.h] += f.t; }
    }
    r.tickets = tk.size; r.gana = Math.round(r.gana); r.cobertura = r.total ? r.conCosto / r.total : 0; return r;
  }

  // ---------- Cola sin internet ----------
  // Cada operación lleva id. Si se envía dos veces, el servidor la guarda una sola vez.
  function sincronizar(cola, recibidas) {
    const r = new Set(recibidas); let nuevas = 0;
    for (const op of cola) if (!r.has(op.id)) { r.add(op.id); nuevas++; }
    return { recibidas: [...r], cola: [], nuevas };
  }

  const L = { cent, numero, elegirTasa, costoInsumo, costoReceta, margen, semaforo, precioSugerido, leerCSV, importarVentas, METODOS, cierre, pronostico, merma, matriz, combos, cedula, segmento, sincronizar, emparejar, hallarCabecera, tipoArchivo, leerFecha, metodoPago, leerVentas, leerProductos, unirProductos, masDias, diaSem, analizar };
  if (typeof module !== 'undefined') module.exports = L; else raiz.L = L;
})(globalThis);
