// Todos los datos son inventados: nombres, ventas, recetas, precios y costos.
(function (raiz) {
  'use strict';
  const I = (nombre, compra, precio, moneda, contenido, unidad, rinde = 1) => ({ nombre, compra, precio, moneda, contenido, unidad, rinde });
  const insumos = {
    harina: I('Harina de trigo', 'saco de 45 kg', 42, 'USD', 45, 'kg', .98),
    azucar: I('Azúcar', 'saco de 25 kg', 29, 'USD', 25, 'kg'),
    huevo: I('Huevos', 'cartón de 30', 2640, 'Bs', 30, 'und', .97),
    leche: I('Leche líquida', 'litro', 660, 'Bs', 1, 'L'),
    mantequilla: I('Mantequilla', 'caja de 5 kg', 38, 'USD', 5, 'kg'),
    condensada: I('Leche condensada', 'lata de 1 kg', 5.4, 'USD', 1, 'kg', .97),
    crema: I('Crema para batir', 'litro', 5.6, 'USD', 1, 'L', .95),
    cacao: I('Cacao en polvo', 'bolsa de 1 kg', 13, 'USD', 1, 'kg'),
    queso: I('Queso blanco', 'kilo', 2600, 'Bs', 1, 'kg', .95),
    jamon: I('Jamón', 'pieza de 3 kg', 21, 'USD', 3, 'kg', .93),
    cafe: I('Café molido', 'kilo', 13.5, 'USD', 1, 'kg'),
    helado: I('Helado duro', 'cubeta de 5 kg', 48, 'USD', 5, 'kg', .92),
    aceite: I('Aceite', 'bidón de 18 L', 47, 'USD', 18, 'L'),
    caja: I('Caja para torta', 'paquete de 25', 24, 'USD', 25, 'und'),
    envase: I('Vaso o envase', 'paquete de 100', 9, 'USD', 100, 'und')
  };
  const recetas = {
    bizcocho: { nombre: 'Bizcocho base', salen: 1, lleva: [['harina', .45], ['azucar', .4], ['huevo', 6], ['leche', .3], ['mantequilla', .22]] },
    masa: { nombre: 'Masa dulce (kg)', salen: 1.7, lleva: [['harina', 1], ['azucar', .15], ['huevo', 2], ['leche', .35], ['mantequilla', .12]] },
    torta22: { salen: 1, lleva: [['bizcocho', 1], ['crema', .9], ['condensada', .5], ['caja', 1]] },
    tortachoc: { salen: 1, lleva: [['bizcocho', 1], ['cacao', .18], ['crema', .45], ['caja', 1]] },
    racionchoc: { salen: 10, lleva: [['tortachoc', 1], ['envase', 10]] },
    tresleches: { salen: 12, lleva: [['bizcocho', 1], ['condensada', .8], ['crema', .7], ['leche', .6], ['envase', 12]] },
    quesillo: { salen: 10, lleva: [['huevo', 8], ['condensada', .8], ['leche', .8], ['azucar', .2], ['envase', 10]] },
    golfeado: { salen: 1, lleva: [['masa', .11], ['queso', .025], ['azucar', .03]] },
    cachito: { salen: 1, lleva: [['masa', .1], ['jamon', .065]] },
    tequenos: { salen: 1, lleva: [['masa', .3], ['queso', .26], ['aceite', .08], ['envase', 1]] },
    pastelito: { salen: 1, lleva: [['masa', .06], ['queso', .03], ['aceite', .03]] },
    pan: { salen: 1, lleva: [['masa', .22]] },
    cafeleche: { salen: 1, lleva: [['cafe', .014], ['leche', .12], ['azucar', .01], ['envase', 1]] },
    negrito: { salen: 1, lleva: [['cafe', .012], ['azucar', .008], ['envase', 1]] },
    helado100: { salen: 1, lleva: [['helado', .1], ['envase', 1]] }
  };
  // id, nombre, categoría, precio, costo anotado en Chrystal, venta diaria aproximada, queda en vitrina
  const productos = [
    ['torta22', 'Torta con relleno molde 22', 'Tortas enteras', 20, 13, 3, 1], ['tortachoc', 'Torta de chocolate molde 22', 'Tortas enteras', 24, 12, 2.4, 0],
    ['racionchoc', 'Ración de chocolate', 'Raciones', 2.5, 1, 17, 4], ['tresleches', 'Tres leches', 'Porciones frías', 3, 1.5, 15, 3],
    ['quesillo', 'Quesillo', 'Porciones frías', 2, 1, 11, 5], ['golfeado', 'Golfeado', 'Panadería', 1.25, .5, 24, 2],
    ['cachito', 'Cachito de jamón', 'Panadería', 1.75, 1, 28, 3], ['pan', 'Pan dulce', 'Panadería', 1.2, .5, 9, 4],
    ['pastelito', 'Pastelito de queso', 'Bocadillos', 1, .5, 21, 6], ['tequenos', 'Tequeños, docena', 'Pasapalos', 6, 3, 5, 0],
    ['cafeleche', 'Café con leche', 'Cafetería', 1.5, .5, 34, 0], ['negrito', 'Café negro', 'Cafetería', 1, .5, 19, 0],
    ['helado100', 'Helado duro, 100 g', 'Helados', 2.5, 1, 38, 0],
    ['naranjada', 'Naranjada 1 L', 'Bebidas', 1.5, 1.35, 13, 48], ['malta', 'Malta', 'Bebidas', 1.25, 1.1, 18, 60],
    ['refresco2', 'Refresco 2 L', 'Bebidas', 2.75, 2, 7, 30], ['agua', 'Agua 600 ml', 'Bebidas', .75, .4, 14, 72],
    ['chocolate', 'Chocolate en barra', 'Golosinas', 1.5, 1, 6, 40], ['velas', 'Velas de cumpleaños', 'Confitería', 1.5, .5, 4, 35]
  ].map(([id, nombre, cat, precio, anotado, dia, queda]) => ({ id, nombre, cat, precio, anotado, dia, queda }));

  const nombres = 'Ana Rivas,Luis Marcano,Carmen Salazar,Pedro Guevara,Rosa Bello,Jesús Natera,María Febres,Carlos Lara,Yelitza Mota,Daniel Rengel,Génesis Coa,Andrés Pinto,Luisa Cedeño,Miguel Tovar,Karla Rondón,José Azócar,Diana Fuentes,Rafael Maita,Paola Brito,Iván Leonett,Nora Campos,Simón Vallejo,Elena Prado,Víctor Arcia,Marta Gil,Oscar Ruiz,Sofía León,Hugo Parra,Inés Mata,Tomás Vera'.split(',');
  const zonas = ['Centro', 'Tipuro', 'El Silencio / La Floresta', 'Zona Industrial'];
  function azar(s) { let a = 0; for (const c of s) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) >>> 0; return () => { a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  const clientes = nombres.map((nombre, i) => {
    const r = azar('cli' + i);
    return { cedula: String(Math.round([1.1e7, 1.7e7, 2.4e7, 3.05e7][i % 4] + r() * 4e6)), nombre, zona: zonas[Math.floor(r() * 4)], peso: i < 5 ? 7 : 1 + r() * 2, desde: 56, hasta: i % 6 === 5 ? 46 + i % 7 : i % 7 === 3 ? 24 + i % 9 : 0 };
  });
  const fecha = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  const dia = (hoy, atras) => new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate() - atras, 12);
  const FUERZA = [1.35, .8, .85, .9, .95, 1.2, 1.4];
  const JUNTOS = { torta22: ['velas', .55], tortachoc: ['velas', .5], racionchoc: ['cafeleche', .4], golfeado: ['cafeleche', .35], cachito: ['malta', .3], tequenos: ['refresco2', .45] };
  const P = Object.fromEntries(productos.map(p => [p.id, p]));
  const HORAS = [0, 0, 0, 0, 0, 0, 2, 7, 11, 9, 6, 5, 7, 5, 4, 7, 11, 13, 11, 7, 3], SH = HORAS.reduce((a, b) => a + b);
  const hora = z => { z *= SH; return HORAS.findIndex(x => (z -= x) < 0); };
  // Estacionalidad inventada por categoría, enero a diciembre.
  const EST = { 'Tortas enteras': [.8, 1.1, .9, .95, 1.35, 1.1, 1, .9, .9, .95, 1, 1.4], Helados: [.9, 1, 1.15, 1.25, 1.15, 1, 1.15, 1.2, 1, .95, .9, 1], Pasapalos: [.7, .9, .85, .9, 1.1, 1.05, 1.1, .9, .9, 1, 1.15, 1.7], Panadería: [1, .95, .95, 1.1, 1, 1, .95, .9, 1.05, 1, 1.05, 1.15] };
  const esta = (cat, m) => EST[cat]?.[m] || [.92, .97, .97, 1, 1.05, 1, 1, .97, .98, 1, 1.02, 1.12][m];
  const tasaEj = atras => Math.round(400 * Math.exp(-.0015 * atras) * 100) / 100;
  function facturasDia(d, atras) {
    const r = azar(fecha(d)), rh = azar('h' + fecha(d)), out = [], fz = FUERZA[d.getDay()] * (1 + (56 - atras) * .0015);
    const bolsa = productos.flatMap(p => Array(Math.round(p.dia * 2 * esta(p.cat, d.getMonth()))).fill(p.id));
    const n = Math.round(105 * fz * bolsa.length / BASE * (.92 + r() * .16));
    for (let i = 0; i < n; i++) {
      const s = new Map(), pon = (id, q = 1) => s.set(id, (s.get(id) || 0) + q);
      const veces = 1 + (r() < .45) + (r() < .15);
      for (let k = 0; k < veces; k++) { const id = bolsa[Math.floor(r() * bolsa.length)]; pon(id, r() < .22 && P[id].precio < 5 ? 2 : 1); const j = JUNTOS[id]; if (j && r() < j[1]) pon(j[0]); }
      const items = [...s].map(([sku, cant]) => ({ sku, cant, precio: P[sku].precio, total: Math.round(cant * P[sku].precio * 100) }));
      let cli = null;
      if (r() < .1) { const act = clientes.filter(c => atras >= c.hasta), t = act.reduce((x, c) => x + c.peso, 0); let z = r() * t; cli = act.find(c => (z -= c.peso) <= 0) || act[0]; }
      const m = r();
      out.push({ id: fecha(d).replace(/-/g, '') + '-' + (i + 1), dia: fecha(d), atras, cedula: cli ? cli.cedula : '', zona: cli && rh() < .45 ? cli.zona : '', ta: tasaEj(atras), items, total: items.reduce((x, y) => x + y.total, 0), h: hora(rh()), metodo: m < .24 ? 'usd' : m < .29 ? 'zelle' : m < .38 ? 'bs' : m < .72 ? 'pmovil' : 'punto' });
    }
    return out;
  }
  const BASE = productos.reduce((s, p) => s + p.dia * 2, 0);
  const historia = (hoy, dias = 56) => { const f = []; for (let a = 1; a <= dias; a++) f.push(...facturasDia(dia(hoy, a), a)); return f; };
  // Archivo de ventas como el que exportaría Chrystal Ultra Plus (columnas de la guía de Minion OS).
  function archivoChrystal(hoy, lote, danado) {
    const r = azar(fecha(hoy) + 'lote' + lote), f = [['Nro Factura', 'Fecha/Hora', 'Cédula Cliente', 'Nombre Cliente', 'Código SKU', 'Cantidad', 'Precio Unitario', 'Total', 'Método Pago'].join(';')];
    const co = n => n.toFixed(2).replace('.', ',');
    for (let i = 0; i < 14; i++) {
      const p = productos[Math.floor(r() * productos.length)], q = 1 + Math.floor(r() * 2), nro = 'H' + String(lote).padStart(3, '0') + '-' + String(i + 1).padStart(2, '0');
      let sku = p.id, tot = co(q * p.precio);
      if (danado && i === 4) sku = 'XX-999'; if (danado && i === 9) tot = '#¡REF!';
      f.push([nro, fecha(hoy), '', 'Cliente Contado', sku, q, co(p.precio), tot, 'Pago Móvil'].join(';'));
    }
    return f.join('\r\n');
  }
  // Reporte de ejemplo para probar la carga: título arriba, fechas con día primero, coma decimal y tres errores a propósito.
  const NOMB = { usd: 'USD efectivo', zelle: 'Zelle', bs: 'Bs efectivo', pmovil: 'Pago Móvil', punto: 'Punto de venta' };
  function ventasEjemplo(hoy) {
    const f = ['Reporte de ventas (ejemplo inventado)', '', 'Nro Factura;Fecha/Hora;Cédula Cliente;Nombre Cliente;Código;Descripción;Categoría;Cantidad;Precio Unitario;Total;Método Pago'], co = n => n.toFixed(2).replace('.', ',');
    for (let a = 45; a >= 3; a--) for (const x of facturasDia(dia(hoy, a), a)) for (const i of x.items) f.push([x.id, x.dia.split('-').reverse().join('/') + ' ' + String(x.h).padStart(2, '0') + ':15', x.cedula ? 'V-' + x.cedula : '', x.cedula ? clientes.find(c => c.cedula === x.cedula).nombre : 'Cliente Contado', i.sku, P[i.sku].nombre, P[i.sku].cat, i.cant, co(i.precio), co(i.total / 100), NOMB[x.metodo]].join(';'));
    const r = f[40].split(';'); r[7] = 'dos'; f[40] = r.join(';'); const s = f[90].split(';'); s[1] = 'ayer'; f[90] = s.join(';'); const t = f[140].split(';'); t[9] = '#¡REF!'; f[140] = t.join(';');
    return f.join('\r\n');
  }
  // Meses anteriores al detalle: solo el resumen, para no generar cientos de miles de filas en un teléfono.
  function mesesViejos(hoy, hasta, cuantos) {
    const o = {}; for (let n = 1; n <= cuantos; n++) {
      const f = new Date(hasta.getFullYear(), hasta.getMonth() - n, 15, 12), ym = fecha(f).slice(0, 7), dm = new Date(f.getFullYear(), f.getMonth() + 1, 0).getDate(), at = Math.round((hoy - f) / 864e5), r = azar('mes' + ym), cre = Math.exp(-.00033 * at) * (.97 + r() * .06);
      const m = o[ym] = { ym, prods: {}, ta: tasaEj(at), tk: 0 }; let t = 0;
      for (const p of productos) { const j = Object.entries(JUNTOS).filter(([, v]) => v[0] === p.id).reduce((s, [a, v]) => s + P[a].dia * v[1], 0), q = Math.round((p.dia * .92 + j * .85) * dm * esta(p.cat, f.getMonth()) * cre * (.95 + r() * .1) * .9); m.prods[p.id] = { q, t: Math.round(q * p.precio * 100) }; t += m.prods[p.id].t; } m.tk = Math.round(t / 470);
    } return o;
  }
  const mermaMes = ym => Math.round((90 + azar('mer' + ym)() * 110) * 100);
  const comprasBase = [['Harina de trigo', 'Molinos del Este', 'saco 45 kg', 4, 42, .05], ['Azúcar', 'Molinos del Este', 'saco 25 kg', 4, 29, .02], ['Huevos', 'Granja La Loma', 'cartón 30', 40, 6.6, .22], ['Leche líquida', 'Lácteos Sur', 'litro', 110, 1.65, .12], ['Mantequilla', 'Lácteos Sur', 'caja 5 kg', 7, 38, .09], ['Queso blanco', 'Lácteos Sur', 'kg', 60, 6.5, .15], ['Helado duro', 'Helados Oriente', 'cubeta 5 kg', 22, 48, .04], ['Jamón', 'Embutidos Sol', 'pieza 3 kg', 20, 21, .06]];
  // Dos años de compras quincenales. La última trae cambios de precio y un error de unidad a propósito (aceite por litro, no por bidón).
  function compras(hoy) {
    const o = []; for (let n = 25; n >= 0; n--) for (const dd of n ? [6, 20] : [1]) { const f = n ? new Date(hoy.getFullYear(), hoy.getMonth() - n, dd, 12) : dia(hoy, 2), at = Math.round((hoy - f) / 864e5); if (at < 2) continue;
      for (const [nom, prov, uni, q, p, inf] of comprasBase) { const u = Math.round(p * Math.exp(-inf * at / 365) * (n ? .985 + azar(nom + fecha(f))() * .03 : nom === 'Huevos' ? 1.14 : nom === 'Mantequilla' ? 1.08 : 1) * 100) / 100; o.push({ d: fecha(f), prov, f: 'C' + fecha(f).slice(2).replace(/-/g, ''), nom, uni, q, pu: u, t: Math.round(u * q * 100), ta: tasaEj(at) }); } }
    o.push({ d: fecha(dia(hoy, 2)), prov: 'Embutidos Sol', f: 'C-77', nom: 'Aceite', uni: 'litro', q: 18, pu: 2.75, t: 4950, ta: tasaEj(2) }); return o;
  }
  const f2 = (hoy, n) => fecha(dia(hoy, n));
  const cobrar = hoy => [['Colegio Los Pinos', '', 18500, 24, 9], ['Pedro Guevara', clientes[3].cedula, 4200, 40, 25], ['Oficina Técnica Delta', '', 9600, 12, -3], ['Marta Gil', clientes[24].cedula, 2400, 6, -9]].map(([n, c, s, a, v], i) => ({ n, c, f: 'F-' + (310 + i), d: f2(hoy, a), v: f2(hoy, v), s }));
  const pagar = hoy => [['Lácteos Sur', 41200, 16, 1], ['Molinos del Este', 28400, 9, -5], ['Helados Oriente', 105600, 8, -7], ['Granja La Loma', 26400, 30, 8], ['Embutidos Sol', 42000, 4, -14]].map(([n, s, a, v], i) => ({ n, c: '', f: 'P-' + (88 + i), d: f2(hoy, a), v: f2(hoy, v), s }));
  // Lotes bancarios por día y método. El último día le falta un Pago Móvil, a propósito.
  function bancos(hist) { const o = {}; for (const f of hist) if (['pmovil', 'punto', 'zelle'].includes(f.metodo)) { const k = f.dia + '|' + f.metodo; (o[k] ??= { d: f.dia, c: NOMB[f.metodo], m: f.metodo, e: 0, x: 0, ta: f.ta }).e += f.total; } const l = Object.values(o), u = l.filter(x => x.m === 'pmovil').sort((a, b) => a.d < b.d ? 1 : -1)[0]; if (u) u.e -= 850; return l; }
  const gastos = [['Nómina', 260000], ['Alquiler', 80000], ['Electricidad y gas', 35000], ['Contador', 15000], ['Internet y teléfono', 6000]].map(([n, usd], i) => ({ id: 'g' + i, n, usd }));
  // Reportes de ejemplo, uno por módulo de Chrystal Ultra Plus.
  function ejemplo(tipo, hoy) {
    if (tipo === 'ventas') return ventasEjemplo(hoy); const co = c => (c / 100).toFixed(2).replace('.', ','), fd = d => d.split('-').reverse().join('/'), une = (t, l) => [t, ...l.map(x => x.join(';'))].join('\r\n');
    if (tipo === 'productos') return une('Categoría;Código;Nombre;Unidad;Costo;Existencia;Precio Máximo;% Utilidad;Moneda', productos.map(p => [p.cat, p.id, p.nombre, 'UND', co(p.anotado * 100), p.queda + 5, co(p.precio * 100), Math.round((1 - p.anotado / p.precio) * 100), 'USD']));
    if (tipo === 'compras') return une('Fecha;Proveedor;Nro Factura;Descripción;Unidad;Cantidad;Costo Unitario;Total;Moneda;Tasa BCV', compras(hoy).map(c => [fd(c.d), c.prov, c.f, c.nom, c.uni, c.q, co(c.pu * 100), co(c.t), 'USD', co(c.ta * 100)]));
    if (tipo === 'bancos') return une('Fecha;Descripción;Referencia;Débito;Crédito;Moneda', bancos(historia(hoy, 45)).map((b, i) => [fd(b.d), 'Lote ' + b.c, 9000 + i, '', co(b.e), 'USD']));
    const pg = tipo === 'cxp'; return une((pg ? 'Proveedor' : 'Cliente;Cédula') + ';Nro Factura;Fecha;Vencimiento;Saldo Pendiente;Moneda', (pg ? pagar : cobrar)(hoy).map(c => [c.n, ...(pg ? [] : [c.c]), c.f, fd(c.d), fd(c.v), co(c.s), 'USD']));
  }
  const ENVIO = { Centro: 200, Tipuro: 300, 'El Silencio / La Floresta': 250, 'Zona Industrial': 350 }; // tarifas inventadas
  const D = { ENVIO, mesesViejos, mermaMes, compras, cobrar, pagar, bancos, gastos, ejemplo, tasaEj, ventasEjemplo, insumos, recetas, productos, clientes, zonas, historia, archivoChrystal, fecha, dia };
  if (typeof module !== 'undefined') module.exports = D; else raiz.D = D;
})(globalThis);
