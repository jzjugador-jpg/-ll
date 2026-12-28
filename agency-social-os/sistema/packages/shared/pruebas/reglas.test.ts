import { test } from 'node:test';
import assert from 'node:assert/strict';
import { adaptar, calcularDocumento, calcularSalud, conUtm, esquemaCliente, hallazgos, negar, normalizarRif, pasar, prohibidasEn, puede, REDES, LIMITE, validar } from '../src/index.ts';

const b = { usdCent: 100_000, tasa: 4_000_000, exento: false, pctDivisas: 0, agenciaEspecial: true, retIva: 0, islrCentesimas: 0 } as const;
test('IVA 16 % y sin IGTF si todo se paga en bolívares', () => { const c = calcularDocumento(b); assert.deepEqual([c.base, c.iva, c.igtf, c.aPagar], [40_000_000, 6_400_000, 0, 46_400_000]); });
test('IGTF 3 % solo sobre las divisas y solo si la agencia es sujeto pasivo especial', () => {
  assert.equal(calcularDocumento({ ...b, pctDivisas: 50 }).igtf, 696_000);
  assert.equal(calcularDocumento({ ...b, pctDivisas: 50, agenciaEspecial: false }).igtf, 0);
});
test('retenciones de IVA e ISLR', () => { const c = calcularDocumento({ ...b, retIva: 75, islrCentesimas: 200 }); assert.deepEqual([c.retenIva, c.retenIslr, c.neto], [4_800_000, 800_000, 40_800_000]); });
test('redondeo exacto con montos y tasas grandes, y la nota de crédito suma cero', () => {
  const c = calcularDocumento({ ...b, usdCent: 987_654_321, tasa: 3_874_219, pctDivisas: 33 });
  assert.equal(c.base, 382_638_913_585); // 987654321 × 387,4219 = 382638913584,59…
  const n = negar(c); for (const k of Object.keys(c) as (keyof typeof c)[]) assert.equal(c[k] + n[k], 0);
});
test('rechaza montos, tasas y porcentajes imposibles', () => { for (const x of [{ usdCent: 0 }, { usdCent: 1.5 }, { tasa: 0 }, { pctDivisas: 101 }, { islrCentesimas: -1 }]) assert.throws(() => calcularDocumento({ ...b, ...x })); });
test('RIF: acepta los correctos en cualquier formato y rechaza un dígito errado', () => {
  assert.equal(normalizarRif('j070133805'), 'J-07013380-5'); assert.equal(normalizarRif('J-00002961-0'), 'J-00002961-0');
  assert.throws(() => normalizarRif('J-07013380-4')); assert.throws(() => normalizarRif('hola'));
});
test('ficha de cliente: valida y completa lo que falta', () => {
  const c = validar(esquemaCliente, { nombre: ' Panadería Sol ', pilares: ['Pan', 'Pan'] });
  assert.equal(c.nombre, 'Panadería Sol'); assert.deepEqual(c.pilares, ['Pan']); assert.deepEqual(c.redes, ['Instagram']);
  assert.throws(() => validar(esquemaCliente, { nombre: '', pilares: ['a'] }), /nombre/);
  assert.throws(() => validar(esquemaCliente, { nombre: 'x', pilares: [] }), /tema/);
  assert.throws(() => validar(esquemaCliente, { nombre: 'x', pilares: ['a'], rif: 'J-1' }), /RIF/);
  assert.throws(() => validar(esquemaCliente, { nombre: 'x', pilares: ['a'], web: 'javascript:alert(1)' }));
});
test('el flujo no permite saltarse la aprobación', () => { assert.equal(pasar('cliente', 'programada'), 'programada'); assert.throws(() => pasar('borrador', 'programada')); assert.throws(() => pasar('revision', 'programada')); assert.throws(() => pasar('publicada', 'borrador')); });
test('palabras prohibidas, enlaces y límites por red', () => {
  assert.deepEqual(prohibidasEn('El café MÁS Barato', ['barato', 'cafe', 'bar']), ['barato', 'cafe']);
  const u = new URL(conUtm('ejemplo.com/x?a=1', 'Instagram', 'Café Enero', 'Mi título')); assert.equal(u.searchParams.get('a'), '1'); assert.equal(u.searchParams.get('utm_campaign'), 'cafe-enero');
  for (const r of REDES) assert.ok(adaptar(r, { titulo: 't', copy: 'palabra '.repeat(2000), etiquetas: ['a'], enlace: 'x' }).length <= LIMITE[r]);
});
test('salud: reparte los pesos cuando faltan datos y baja con facturas vencidas', () => {
  assert.equal(calcularSalud({ metas: null, vencidas: 0, diasAprobacion: null, diasSinContacto: null }).nivel, 'Sin datos');
  const x = { metas: 1, vencidas: 0, diasAprobacion: 1, diasSinContacto: 0 }; assert.equal(calcularSalud(x).total, 100); assert.equal(calcularSalud({ ...x, vencidas: 1 }).total, 85);
});
test('no hay consejos sin datos suficientes', () => assert.deepEqual(hallazgos([{ formato: 'Reel', pilar: 'a', alcance: 1, guardados: 1, clics: 1 }], []), []));
test('un creador no cobra ni ajusta', () => { assert.ok(puede('creador', 'contenido')); assert.ok(!puede('creador', 'cobros')); assert.ok(!puede('gestor', 'ajustes')); });
