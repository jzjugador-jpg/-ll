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

  // ---------- Archivo de Chrystal Ultra Plus ----------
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
    sku: ['codigosku', 'codigo', 'sku', 'codigoproducto', 'cod'], producto: ['producto', 'nombreproducto', 'descripcion', 'articulo', 'item', 'nombre'],
    categoria: ['categoria', 'departamento', 'grupo', 'linea', 'familia'], cant: ['cantidad', 'cant', 'unidades', 'qty', 'vendidos'],
    precio: ['preciounitario', 'precio', 'preciomaximo', 'precioventa', 'pvp', 'punitario'], total: ['total', 'importe', 'monto', 'totalusd', 'ventatotal', 'subtotal'],
    costo: ['costo', 'costounitario', 'costoactual', 'coste'], stock: ['existencia', 'existencias', 'stock', 'inventario'],
    metodo: ['metodopago', 'metododepago', 'formadepago', 'formapago', 'pago', 'tipodepago'], cedula: ['cedulacliente', 'cedula', 'rif', 'cirif', 'documentocliente', 'cedularif'],
    cliente: ['nombrecliente', 'cliente', 'razonsocial'], moneda: ['moneda', 'divisa'],
    tasa: ['tasa', 'tasabcv', 'tasacambio', 'tasadecambio', 'factorcambio'], zona: ['zona', 'zonadelivery', 'sector'], unidad: ['unidad', 'unidadmedida', 'unidadcompra', 'presentacion', 'und'],
    proveedor: ['proveedor', 'nombreproveedor'], vence: ['vencimiento', 'fechavencimiento', 'fechadevencimiento', 'vence', 'fechavence'], saldo: ['saldo', 'saldopendiente', 'pendiente', 'saldoactual'],
    entra: ['credito', 'creditos', 'haber', 'ingreso', 'ingresos', 'abono', 'entrada'], sale: ['debito', 'debitos', 'debe', 'egreso', 'egresos', 'cargo', 'salida'], ref: ['referencia', 'nroreferencia', 'concepto', 'numeroreferencia']
  };
  // Devuelve { campo: número de columna }. Primero nombres exactos, después parecidos.
  function emparejar(cab) {
    const c = cab.map(llano), m = {}, usadas = new Set();
    const toma = (k, i) => { if (i >= 0) { m[k] = i; usadas.add(i); } };
    for (const k in CAMPOS) for (const n of CAMPOS[k]) if (!(k in m)) toma(k, c.findIndex((x, i) => x === n && !usadas.has(i)));
    for (const k in CAMPOS) if (!(k in m)) toma(k, c.findIndex((x, i) => x && !usadas.has(i) && (/cliente/.test(x) ? k === 'cliente' || k === 'cedula' : /proveedor/.test(x) ? k === 'proveedor' : /venc/.test(x) ? k === 'vence' : true) && CAMPOS[k].some(n => n.length > 3 && x.includes(n))));
    return m;
  }
  // Los reportes suelen traer títulos arriba: busca la fila que más parece un encabezado.
  function hallarCabecera(filas) {
    let mejor = 0, pts = 0;
    filas.slice(0, 25).forEach((f, i) => { const p = Object.keys(emparejar(f.map(x => typeof x === 'string' ? x : ''))).length; if (p > pts) { pts = p; mejor = i; } });
    return { fila: mejor, puntos: pts };
  }
  // Reconoce el reporte por sus columnas y, si hay duda, por el nombre del archivo o de la hoja.
  function tipoArchivo(m, nombre = '') {
    const n = llano(nombre), h = k => k in m;
    if (h('entra') || h('sale') || (/banco|extracto|movimiento/.test(n) && !h('cant'))) return 'bancos';
    if (h('saldo') && !h('cant')) return h('proveedor') || /pagar|cxp/.test(n) ? 'cxp' : 'cxc';
    if (h('cant') && (h('proveedor') || /compra/.test(n))) return 'compras';
    return h('cant') && (h('fecha') || h('factura') || h('total')) ? 'ventas' : h('costo') || h('stock') || h('precio') ? 'productos' : 'ventas';
  }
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
  // Tasa de una fila: la que trae el archivo; si no, la guardada para esa fecha; si no, la indicada al cargar.
  const tasaFila = (propia, d, op) => propia > 0 ? propia : op.tasas?.[d] || op.tasa || 1;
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
      const enBs = esBs(txt(v(r, 'moneda')), !!op.bs), ta = tasaFila(cifra(v(r, 'tasa')), ant.d, op), div = enBs ? ta : 1, s = cod || llano(nom);
      if (q < 0 || t < 0) av.devueltas++;
      // Doble registro: monto original, tasa de esa fecha y su equivalente en USD, que ya no cambia.
      out.push({ ...ant, z: txt(v(r, 'zona')), s, q, t: cent(t / div), o: cent(t), mo: enBs ? 'Bs' : 'USD', ta });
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
  // Recorre las filas con datos de un reporte administrativo y aparta las que fallan.
  function recorrer(filas, desde, m, op, f) {
    const out = [], malas = [], mp = 'fecha' in m && esMesPrimero(filas.slice(desde).map(r => r[m.fecha])), txt = x => String(x ?? '').trim();
    for (let n = desde; n < filas.length; n++) {
      const r = filas[n]; if (!r || !r.some(x => txt(x)) || r.some(x => /^(sub)?total/i.test(txt(x)))) continue;
      const v = k => k in m ? r[m[k]] : undefined, d = leerFecha(v('fecha'), mp)?.d || '', ta = tasaFila(cifra(v('tasa')), d, op), enBs = esBs(txt(v('moneda')), !!op.bs);
      const x = f({ v, t: k => txt(v(k)), $: k => dinero(v(k)), n: k => cifra(v(k)), d, ta, div: enBs ? ta : 1, enBs, fecha: k => leerFecha(v(k), mp)?.d || '' });
      typeof x === 'string' ? malas.push({ fila: n + 1, motivo: x }) : out.push(x);
    }
    return { filas: out, malas };
  }
  const leerCompras = (filas, desde, m, op = {}) => recorrer(filas, desde, m, op, r => {
    const nom = r.t('producto') || r.t('sku'), q = r.n('cant'); let pu = r.$('costo'), t = r.$('total'); if (!(pu > 0)) pu = r.$('precio');
    if (!nom) return 'no dice qué se compró'; if (!(q > 0)) return 'la cantidad no es un número válido'; if (!(t > 0) && !(pu > 0)) return 'no tiene costo ni total';
    if (!r.d) return 'la fecha no se entiende'; if (!(t > 0)) t = pu * q; if (!(pu > 0)) pu = t / q;
    return { d: r.d, prov: r.t('proveedor') || 'Sin proveedor', f: r.t('factura'), nom, uni: r.t('unidad'), q, pu: pu / r.div, t: cent(t / r.div), o: cent(t), mo: r.enBs ? 'Bs' : 'USD', ta: r.ta };
  });
  // Cuentas por cobrar y por pagar.
  const leerCuentas = (filas, desde, m, op = {}) => recorrer(filas, desde, m, op, r => {
    const n = r.t(op.pagar ? 'proveedor' : 'cliente') || r.t('cliente') || r.t('proveedor') || r.t('cedula'), s = isNaN(r.$('saldo')) ? r.$('total') : r.$('saldo');
    if (!n) return 'no dice de quién es la cuenta'; if (isNaN(s)) return 'el saldo no es un número';
    return { n, c: r.t('cedula'), f: r.t('factura'), d: r.d, v: r.fecha('vence') || r.d, s: cent(s / r.div), o: cent(s), mo: r.enBs ? 'Bs' : 'USD', ta: r.ta };
  });
  const leerBancos = (filas, desde, m, op = {}) => recorrer(filas, desde, m, op, r => {
    let e = r.$('entra') || 0, x = Math.abs(r.$('sale') || 0); if (!e && !x) { const t = r.$('total'); if (t > 0) e = t; else x = -t || 0; }
    if (!r.d) return 'la fecha no se entiende'; if (!e && !x) return 'no tiene monto';
    const c = [r.t('producto'), r.t('ref'), r.t('metodo')].filter(Boolean).join(' '); return { d: r.d, c, m: metodoPago(c), e: cent(e / r.div), x: cent(x / r.div), o: cent(e || -x), mo: r.enBs ? 'Bs' : 'USD', ta: r.ta };
  });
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

  // ---------- Costos desde Compras ----------
  // Propone, nunca aplica. Un salto grande suele ser un error de unidad (caja contra kilo).
  function proponerCosto(compra, insumo, tasa) {
    const hoy = insumo.moneda === 'Bs' ? insumo.precio / tasa : insumo.precio, base = compra.pu * insumo.contenido, r = compra.pu / hoy, rb = base / hoy;
    const cerca = x => x > .6 && x < 1.6; return { hoy, nuevo: compra.pu, cambio: r - 1, porBase: base, cambioBase: rb - 1, dudoso: !cerca(r), pareceBase: !cerca(r) && cerca(rb) };
  }
  const redondeado = c => c > 0 && cent(c) % 50 === 0 && Math.abs(c * 100 - cent(c)) < .01;
  const lineaNegocio = cat => { const c = llano(cat || ''); return /helado/.test(c) ? 'Helado duro' : /bebida|refresco|jugo|malta|cafeteria|golosina|confiteria/.test(c) ? 'Reventa y cafetería' : /delivery|extra/.test(c) ? 'Delivery' : 'Producción propia'; };
  // Orientativo: la cédula solo aproxima una generación.
  const cohorte = ced => { const n = Number(cedula(ced)); return !n ? null : n < 1e7 ? 'Menos de 10M' : n < 1.6e7 ? '10M a 15M' : n < 2.3e7 ? '16M a 22M' : n <= 3e7 ? '23M a 30M' : 'Más de 30M'; };

  // ---------- Dirección financiera ----------
  // Agrupa ventas por mes una sola vez; las pantallas leen este resumen y no las facturas.
  function porMes(filas, prods) {
    const o = {}, tk = {};
    for (const f of filas) {
      if (!f.d) continue; const k = f.d.slice(0, 7), P = prods[f.s] || {}, cat = P.cat || 'Sin categoría', x = o[k] ??= { ym: k, t: 0, bs: 0, conCosto: 0, costo: 0, tk: 0, prods: {}, cats: {}, metodos: {}, zonas: {}, dias: {} };
      const c = P.costo > 0 ? P.costo * f.q * 100 : 0; x.t += f.t; x.bs += f.t * (f.ta || 0); if (c) { x.conCosto += f.t; x.costo += c; }
      const p = x.prods[f.s] ??= { q: 0, t: 0, g: 0, c: 0 }; p.q += f.q; p.t += f.t; if (P.costo > 0) { p.g += f.t - c; p.c = 1; }
      x.cats[cat] = (x.cats[cat] || 0) + f.t; x.metodos[f.m] = (x.metodos[f.m] || 0) + f.t; x.dias[f.d] = 1;
      if (f.z) { const z = x.zonas[f.z] ??= { t: 0, g: 0 }; z.t += f.t; if (c) z.g += f.t - c; }
      const id = f.d + '|' + f.f; if (!(tk[k] ??= new Set()).has(id)) { tk[k].add(id); x.tk++; }
    }
    return o;
  }
  // Estado de resultados gerencial, en centavos de USD.
  function resultado(m, { merma = 0, gastos = 0 } = {}) {
    const ventas = Math.round(m.t), costo = Math.round(m.costo), bruta = ventas - costo, neta = bruta - merma - gastos;
    return { ventas, costo, bruta, merma, gastos, neta, mb: ventas ? bruta / ventas : 0, mn: ventas ? neta / ventas : 0, cobertura: ventas ? m.conCosto / m.t : 0 };
  }
  const mesMas = (ym, n) => { const [a, m] = ym.split('-').map(Number), x = a * 12 + m - 1 + n; return Math.floor(x / 12) + '-' + dos(x % 12 + 1); };
  const diasMes = ym => { const [a, m] = ym.split('-').map(Number); return new Date(a, m, 0).getDate(); };
  const variacion = (a, b) => b ? (a - b) / Math.abs(b) : null;
  function sumaMeses(ms) { const r = { t: 0, bs: 0, conCosto: 0, costo: 0, tk: 0, prods: {}, cats: {}, zonas: {} }; for (const m of ms) { for (const k of ['t', 'bs', 'conCosto', 'costo', 'tk']) r[k] += m[k]; for (const c in m.cats) r.cats[c] = (r.cats[c] || 0) + m.cats[c]; for (const p in m.prods) { const x = r.prods[p] ??= { q: 0, t: 0, g: 0, c: 0 }; x.q += m.prods[p].q; x.t += m.prods[p].t; x.g += m.prods[p].g; x.c ||= m.prods[p].c; } } return r; }
  // Clientes del mes anterior que volvieron este mes.
  function retencion(filas, ym) { const a = new Set(), b = new Set(), ant = mesMas(ym, -1); for (const f of filas) { const c = cedula(f.c); if (!c) continue; if (f.d.startsWith(ant)) a.add(c); else if (f.d.startsWith(ym)) b.add(c); } return a.size ? { antes: a.size, volvieron: [...a].filter(c => b.has(c)).length } : null; }
  // Índice de precios de insumos en Bs contra la tasa, base 100 en el primer mes. Encadena solo insumos presentes en ambos meses.
  function inflacion(compras) {
    const o = {}; for (const c of compras) { const m = o[c.d.slice(0, 7)] ??= { p: {}, ta: [] }; (m.p[llano(c.nom)] ??= []).push(c.pu * c.ta); m.ta.push(c.ta); }
    const med = a => a.reduce((x, y) => x + y, 0) / a.length, ms = Object.keys(o).sort(); let i = 100; const t0 = ms.length ? med(o[ms[0]].ta) : 1;
    return ms.map((k, n) => { if (n) { const a = o[ms[n - 1]].p, b = o[k].p, com = Object.keys(b).filter(x => a[x]); if (com.length) i *= Math.exp(med(com.map(x => Math.log(med(b[x]) / med(a[x]))))); } return { ym: k, insumos: i, bcv: med(o[k].ta) / t0 * 100 }; });
  }
  function presupuesto(r, e) { const ventas = Math.round(r.ventas * (1 + e.ventas)), costo = Math.round(r.costo * (1 + e.ventas) * (1 + e.costos)), gastos = Math.round(r.gastos * (1 + e.gastos)), merma = Math.round(r.merma * (1 + e.ventas)); return { ventas, costo, gastos, merma, neta: ventas - costo - gastos - merma }; }

  // ---------- Delivery ----------
  // Junta los pedidos de una misma zona en una sola persona y equilibra la carga. Devuelve { pedido: repartidor }.
  function repartir(pedidos, reps) {
    const z = {}, r = {}, c = reps.map(x => ({ ...x })); if (!c.length) return r; for (const p of pedidos) (z[p.zona] ??= []).push(p);
    for (const g of Object.values(z).sort((a, b) => b.length - a.length)) { const m = c.reduce((a, b) => b.n < a.n ? b : a); for (const p of g) r[p.id] = m.id; m.n += g.length; } return r;
  }
  // Teléfono venezolano al formato de wa.me. Vacío si no es válido: WhatsApp deja elegir el contacto.
  const telWa = t => { let n = String(t ?? '').replace(/\D/g, '').replace(/^00/, ''); if (/^0\d{10}$/.test(n)) n = '58' + n.slice(1); else if (/^4\d{9}$/.test(n)) n = '58' + n; return /^\d{11,15}$/.test(n) ? n : ''; };
  // Solo acepta enlaces de mapas conocidos o coordenadas.
  function enlaceMapa(t) {
    const x = String(t ?? '').trim(), m = /^(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)$/.exec(x); if (m) return `https://www.google.com/maps/search/?api=1&query=${m[1]}%2C${m[2]}`;
    try { const u = new URL(x); return u.protocol === 'https:' && /^((www|maps)\.google\.com|maps\.app\.goo\.gl|goo\.gl|(www\.)?waze\.com|ul\.waze\.com|maps\.apple\.com)$/.test(u.hostname) ? u.href : ''; } catch { return ''; }
  }

  // ---------- Claves ----------
  // SHA-256 en JavaScript puro: funciona también al abrir el archivo sin servidor. Protege poco por sí solo; es una demo.
  const K256 = [], H256 = []; for (let n = 2, i = 0; i < 64; n++) { let p = true; for (let d = 2; d * d <= n; d++) if (n % d === 0) { p = false; break; } if (p) { const f = x => (x - Math.floor(x)) * 4294967296 | 0; if (i < 8) H256.push(f(Math.sqrt(n))); K256.push(f(Math.cbrt(n))); i++; } }
  function sha256(t) {
    const b = [...new TextEncoder().encode(t)], bits = b.length * 8; b.push(128); while (b.length % 64 !== 56) b.push(0); b.push(0, 0, 0, 0, bits >>> 24, bits >>> 16 & 255, bits >>> 8 & 255, bits & 255);
    const h = H256.slice(), w = new Int32Array(64), r = (x, n) => x >>> n | x << 32 - n;
    for (let o = 0; o < b.length; o += 64) {
      for (let i = 0; i < 64; i++) w[i] = i < 16 ? b[o + i * 4] << 24 | b[o + i * 4 + 1] << 16 | b[o + i * 4 + 2] << 8 | b[o + i * 4 + 3] : (r(w[i - 2], 17) ^ r(w[i - 2], 19) ^ w[i - 2] >>> 10) + w[i - 7] + (r(w[i - 15], 7) ^ r(w[i - 15], 18) ^ w[i - 15] >>> 3) + w[i - 16];
      let [A, B, C, D, E, F, G, H] = h;
      for (let i = 0; i < 64; i++) { const x = H + (r(E, 6) ^ r(E, 11) ^ r(E, 25)) + (E & F ^ ~E & G) + K256[i] + w[i] | 0, y = (r(A, 2) ^ r(A, 13) ^ r(A, 22)) + (A & B ^ A & C ^ B & C) | 0; H = G; G = F; F = E; E = D + x | 0; D = C; C = B; B = A; A = x + y | 0; }
      [A, B, C, D, E, F, G, H].forEach((x, i) => h[i] = h[i] + x | 0);
    }
    return h.map(x => (x >>> 0).toString(16).padStart(8, '0')).join('');
  }
  const huella = (clave, sal) => { let x = sal + '|' + clave; for (let i = 0; i < 1500; i++) x = sha256(x + sal); return x; };

  // ---------- Cola sin internet ----------
  // Cada operación lleva id. Si se envía dos veces, el servidor la guarda una sola vez.
  function sincronizar(cola, recibidas) {
    const r = new Set(recibidas); let nuevas = 0;
    for (const op of cola) if (!r.has(op.id)) { r.add(op.id); nuevas++; }
    return { recibidas: [...r], cola: [], nuevas };
  }

  const L = { cent, numero, elegirTasa, costoInsumo, costoReceta, margen, semaforo, precioSugerido, leerCSV, importarVentas, METODOS, cierre, pronostico, merma, matriz, combos, cedula, segmento, sincronizar, emparejar, hallarCabecera, tipoArchivo, leerFecha, metodoPago, leerVentas, leerProductos, unirProductos, masDias, diaSem, analizar, llano, leerCompras, leerCuentas, leerBancos, proponerCosto, redondeado, lineaNegocio, cohorte, porMes, resultado, mesMas, diasMes, variacion, sumaMeses, retencion, inflacion, presupuesto, sha256, huella, repartir, telWa, enlaceMapa };
  if (typeof module !== 'undefined') module.exports = L; else raiz.L = L;
})(globalThis);
