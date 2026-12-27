import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { eq } from 'drizzle-orm';
import { cerrarBd, enAgencia, enSistema, siguienteNumero, tablas as t } from '../src/index.ts';
import { calcularDocumento } from '@aso/shared';

const totales = calcularDocumento({ usdCent: 1000, tasa: 4_000_000, exento: false, pctDivisas: 0, agenciaEspecial: false, retIva: 0, islrCentesimas: 0 });
const cliente = (workspaceId: string, nombre: string) => ({ workspaceId, nombre, color: '#000000', plan: 'Esencial', mensualCent: 0, diaCobro: 1, retIva: 0 as const, islrCentesimas: 0, redes: ['Instagram' as const], pilares: ['a'] });
let a = '', b = '', ca = '', cb = '';
const falla = (p: Promise<unknown>, re: RegExp) => assert.rejects(p, (e: Error) => re.test(`${e.message} ${(e.cause as Error)?.message ?? ''}`));
before(async () => {
  [a, b] = await enSistema(async tx => (await tx.insert(t.agencias).values([{ nombre: 'A', calendarioToken: crypto.randomUUID() }, { nombre: 'B', calendarioToken: crypto.randomUUID() }]).returning()).map(x => x.id)) as [string, string];
  ca = await enAgencia(a, async tx => (await tx.insert(t.clientes).values(cliente(a, 'Uno')).returning())[0]!.id);
  cb = await enAgencia(b, async tx => (await tx.insert(t.clientes).values(cliente(b, 'Dos')).returning())[0]!.id);
});
after(cerrarBd);

test('una agencia no ve, no cambia ni borra clientes de otra', async () => {
  const v = await enAgencia(a, tx => tx.select().from(t.clientes)); assert.deepEqual(v.map(x => x.id), [ca]);
  assert.equal((await enAgencia(a, tx => tx.update(t.clientes).set({ nombre: 'x' }).where(eq(t.clientes.id, cb)).returning())).length, 0);
  assert.equal((await enAgencia(a, tx => tx.delete(t.clientes).where(eq(t.clientes.id, cb)).returning())).length, 0);
});
test('no se puede escribir a nombre de otra agencia ni enlazar sus clientes', async () => {
  await falla(enAgencia(a, tx => tx.insert(t.clientes).values(cliente(b, 'Colado'))), /row-level security/);
  await falla(enAgencia(a, tx => tx.insert(t.minutas).values({ workspaceId: a, clienteId: cb, texto: 'x', autor: 'x' })), /foreign key/);
});
test('una agencia no lee sesiones ni usuarios ajenos', async () => {
  await enSistema(tx => tx.insert(t.usuarios).values({ email: `${crypto.randomUUID()}@ejemplo.com`, nombre: 'x', clave: 'x' }));
  assert.equal((await enAgencia(a, tx => tx.select().from(t.usuarios))).length, 0); assert.equal((await enAgencia(a, tx => tx.select().from(t.sesiones))).length, 0);
});
const doc = (tipo: 'proforma' | 'factura', numero: string, control: string | null) => ({ workspaceId: a, clienteId: ca, tipo, numero, control, via: control ? 'libre' as const : null, receptor: { nombre: 'x', rif: '', direccion: '' }, concepto: 'c', usdCent: 1000, tasa: 4_000_000, exento: false, pctDivisas: 0, totales, fecha: '2026-01-01', vence: '2026-01-15', estado: 'pendiente' as const });
test('una factura no se edita ni se borra; una proforma sí se borra', async () => {
  const [f, p] = await enAgencia(a, tx => tx.insert(t.documentos).values([doc('factura', 'F-1', '00-000001'), doc('proforma', 'PF-1', null)]).returning());
  await falla(enAgencia(a, tx => tx.update(t.documentos).set({ concepto: 'otro' }).where(eq(t.documentos.id, f!.id))), /INMUTABLE/);
  await falla(enAgencia(a, tx => tx.delete(t.documentos).where(eq(t.documentos.id, f!.id))), /INMUTABLE/);
  await enAgencia(a, tx => tx.update(t.documentos).set({ estado: 'anulado' }).where(eq(t.documentos.id, f!.id)));
  await falla(enAgencia(a, tx => tx.update(t.documentos).set({ estado: 'pendiente' }).where(eq(t.documentos.id, f!.id))), /INMUTABLE/);
  assert.equal((await enAgencia(a, tx => tx.delete(t.documentos).where(eq(t.documentos.id, p!.id)).returning())).length, 1);
});
test('no hay factura sin número de control ni con uno repetido', async () => {
  await falla(enAgencia(a, tx => tx.insert(t.documentos).values(doc('factura', 'F-9', null))), /control_solo_libre/);
  await falla(enAgencia(a, tx => tx.insert(t.documentos).values(doc('factura', 'F-8', '00-000001'))), /documento_control/);
});
test('la numeración no se repite ni deja huecos con pedidos simultáneos', async () => {
  const n = await Promise.all(Array.from({ length: 20 }, () => enAgencia(a, tx => siguienteNumero(tx, a, 'NC'))));
  assert.deepEqual(n.sort(), Array.from({ length: 20 }, (_, i) => `NC-${String(i + 1).padStart(6, '0')}`));
});
test('la auditoría no se puede alterar', async () => {
  await enAgencia(a, tx => tx.insert(t.auditoria).values({ workspaceId: a, autor: 'x', accion: 'x', entidad: 'x' }));
  await falla(enAgencia(a, tx => tx.delete(t.auditoria)), /permission denied/); await falla(enAgencia(a, tx => tx.update(t.auditoria).set({ autor: 'y' })), /permission denied/);
});
