// node --test agency-social-os/pruebas.test.js
const { test } = require('node:test'), A = require('node:assert/strict'), L = require('./sitio/logica.js');
const b = { usdCent: 100000, tasa: 400, exento: false, pctDivisas: 0, esSPE: true, retIva: 0, islr: 0 };
test('IVA 16% y sin IGTF cuando todo se paga en bolívares', () => {
  const c = L.calcularDocumento(b); A.equal(c.base, 40000000); A.equal(c.iva, 6400000); A.equal(c.igtf, 0); A.equal(c.aPagar, 46400000);
});
test('IGTF 3% solo sobre la porción en divisas, y solo si la agencia es SPE', () => {
  const c = L.calcularDocumento({ ...b, pctDivisas: 50 }); A.equal(c.enDivisas, 23200000); A.equal(c.igtf, 696000);
  A.equal(L.calcularDocumento({ ...b, pctDivisas: 50, esSPE: false }).igtf, 0);
});
test('retenciones: 75% del IVA e ISLR sobre la base', () => {
  const c = L.calcularDocumento({ ...b, retIva: 75, islr: 2 }); A.equal(c.retenIva, 4800000); A.equal(c.retenIslr, 800000); A.equal(c.neto, 40800000);
});
test('exento no lleva IVA; montos inválidos se rechazan', () => {
  A.equal(L.calcularDocumento({ ...b, exento: true, retIva: 75 }).retenIva, 0);
  A.throws(() => L.calcularDocumento({ ...b, usdCent: 0 })); A.throws(() => L.calcularDocumento({ ...b, tasa: 0 }));
});
test('la nota de crédito anula exactamente la factura', () => {
  const calc = L.calcularDocumento({ ...b, tasa: 387.4219, pctDivisas: 33 }), n = L.notaCredito({ calc });
  for (const k in calc) A.equal(calc[k] + n[k], 0);
});
test('palabras prohibidas: ignora acentos y mayúsculas, no trozos de palabra', () => {
  A.deepEqual(L.prohibidasEn('El café MÁS Barato', ['barato', 'cafe']), ['barato', 'cafe']);
  A.deepEqual(L.prohibidasEn('Baratísimo', ['barato']), []);
});
test('UTM conserva los parámetros y copy respeta el límite', () => {
  const u = new URL(L.utm('ejemplo.com/x?a=1', 'Instagram', 'Café Enero', 'Mi título'));
  A.equal(u.searchParams.get('a'), '1'); A.equal(u.searchParams.get('utm_campaign'), 'cafe-enero');
  for (const r in L.LIMITE) A.ok(L.adaptar(r, { titulo: 't', copy: 'palabra '.repeat(2000), tags: ['a'], enlace: 'x' }).length <= L.LIMITE[r]);
});
test('la correlación encuentra el desfase real, con ruido', () => {
  const fr = [[.5, 3], [4.2, 7], [8.1, 11], [12, 15.5], [17, 20]];
  for (const d of [-2300, -40, 0, 730, 1840, 3000]) for (const ru of [.05, .5]) {
    const t = L.tomas(fr, 21, d, ru, d + 9000); A.equal(L.correlar(t.cam, t.mic).ms, d);
  }
});
test('silencios detecta las pausas largas', () => {
  A.equal(L.silencios(L.tomas([[0, 3], [5, 8]], 8, 0, .1, 3).mic).length, 1);
});
test('salud: pesos suman 100 y una factura vencida baja la nota', () => {
  const x = { metas: 1, vencidas: 0, diasAprobacion: 1, diasSinContacto: 2 }; A.equal(L.salud(x).total, 100); A.equal(L.salud({ ...x, vencidas: 1 }).total, 85);
});
