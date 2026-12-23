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
  // id, nombre, categoría, precio, costo que tiene Cristy, venta diaria aproximada, queda en vitrina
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
  ].map(([id, nombre, cat, precio, cristy, dia, queda]) => ({ id, nombre, cat, precio, cristy, dia, queda }));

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
  function facturasDia(d, atras) {
    const r = azar(fecha(d)), rh = azar('h' + fecha(d)), out = [], fz = FUERZA[d.getDay()] * (1 + (56 - atras) * .0015);
    const bolsa = productos.flatMap(p => Array(Math.round(p.dia * 2)).fill(p.id));
    const n = Math.round(105 * fz * (.92 + r() * .16));
    for (let i = 0; i < n; i++) {
      const s = new Map(), pon = (id, q = 1) => s.set(id, (s.get(id) || 0) + q);
      const veces = 1 + (r() < .45) + (r() < .15);
      for (let k = 0; k < veces; k++) { const id = bolsa[Math.floor(r() * bolsa.length)]; pon(id, r() < .22 && P[id].precio < 5 ? 2 : 1); const j = JUNTOS[id]; if (j && r() < j[1]) pon(j[0]); }
      const items = [...s].map(([sku, cant]) => ({ sku, cant, precio: P[sku].precio, total: Math.round(cant * P[sku].precio * 100) }));
      let cli = null;
      if (r() < .1) { const act = clientes.filter(c => atras >= c.hasta), t = act.reduce((x, c) => x + c.peso, 0); let z = r() * t; cli = act.find(c => (z -= c.peso) <= 0) || act[0]; }
      const m = r();
      out.push({ id: fecha(d).replace(/-/g, '') + '-' + (i + 1), dia: fecha(d), atras, cedula: cli ? cli.cedula : '', items, total: items.reduce((x, y) => x + y.total, 0), h: hora(rh()), metodo: m < .24 ? 'usd' : m < .29 ? 'zelle' : m < .38 ? 'bs' : m < .72 ? 'pmovil' : 'punto' });
    }
    return out;
  }
  const historia = hoy => { const f = []; for (let a = 1; a <= 56; a++) f.push(...facturasDia(dia(hoy, a), a)); return f; };
  // Archivo de ventas como el que exportaría Cristy (columnas de la guía de Minion OS).
  function archivoCristy(hoy, lote, danado) {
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
  const D = { ventasEjemplo, insumos, recetas, productos, clientes, zonas, historia, archivoCristy, fecha, dia };
  if (typeof module !== 'undefined') module.exports = D; else raiz.D = D;
})(globalThis);
