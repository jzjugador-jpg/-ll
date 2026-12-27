import { and, asc, desc, eq, gte, inArray, isNull, lt, ne, sql } from 'drizzle-orm';
import { emitir, siguienteNumero, tablas as t, type Tx } from '@aso/db';
import { calcularDocumento, ErrorApp, esquemaCliente, esquemaCobro, esquemaEmision, esquemaPago, negar, validar } from '@aso/shared';
import { z } from 'zod';
import { hoy, sumarMes } from '../lib/formato.ts';
import { anotar, codigoPg, con, exigir, noEsta, type Contexto } from './contexto.ts';
import { clienteActivo } from './clientes.ts';

export type Documento = typeof t.documentos.$inferSelect;
/**
 * Puerto de emisión fiscal. Este sistema nunca genera números de control: vienen de tus Formas Libres
 * o de una imprenta digital autorizada, que se conecta escribiendo una clase con esta forma.
 */
export interface EmisorFiscal { emitir(d: { numero: string; receptor: Documento['receptor']; totales: Documento['totales']; fecha: string }): Promise<{ control: string }> }
const imprentaDigital = (): EmisorFiscal | null => null;

async function tasaDe(tx: Tx, fecha = hoy()) { const [x] = await tx.select().from(t.tasas).where(eq(t.tasas.fecha, fecha)); if (!x) throw new ErrorApp('VALIDACION', 'Escribe primero la tasa BCV de hoy, arriba en Cobros.'); return x.valor; }
export const tasaHoy = (c: Contexto) => con(c, async tx => (await tx.select().from(t.tasas).where(eq(t.tasas.fecha, hoy())))[0]?.valor ?? null);
export async function guardarTasa(c: Contexto, valor: number) {
  exigir(c, 'cobros'); if (!Number.isSafeInteger(valor) || valor <= 0 || valor > 1e12) throw new ErrorApp('VALIDACION', 'Revisa la tasa.');
  await con(c, async tx => { await tx.insert(t.tasas).values({ workspaceId: c.workspaceId, fecha: hoy(), valor }).onConflictDoUpdate({ target: [t.tasas.workspaceId, t.tasas.fecha], set: { valor } }); await anotar(tx, c, 'Guardó la tasa BCV', 'tasa', null, String(valor / 10_000)); });
}
const pagado = async (tx: Tx, d: Documento) => (await tx.select({ s: sql<number>`coalesce(sum(${t.pagos.montoCent}),0)::float8` }).from(t.pagos).where(inArray(t.pagos.documentoId, d.tipo === 'factura' && d.origenId ? [d.id, d.origenId] : [d.id])))[0]!.s;
export const listarDocumentos = (c: Contexto, clienteId?: string) => { exigir(c, 'cobros'); return con(c, tx => tx.select({ d: t.documentos, c: t.clientes }).from(t.documentos).innerJoin(t.clientes, eq(t.clientes.id, t.documentos.clienteId)).where(clienteId ? eq(t.documentos.clienteId, clienteId) : undefined).orderBy(desc(t.documentos.creado)).limit(300)); };
const buscar = async (tx: Tx, id: string, bloquear = false) => { if (!z.uuid().safeParse(id).success) throw noEsta('ese documento'); const q = tx.select().from(t.documentos).where(eq(t.documentos.id, id)), [d] = await (bloquear ? q.for('update') : q); if (!d) throw noEsta('ese documento'); return d; };
export const verDocumento = (c: Contexto, id: string) => { exigir(c, 'cobros'); return con(c, async tx => {
  const d = await buscar(tx, id), [cl] = await tx.select().from(t.clientes).where(eq(t.clientes.id, d.clienteId));
  return { d, c: cl!, pagado: await pagado(tx, d), pagos: await tx.select().from(t.pagos).where(inArray(t.pagos.documentoId, d.origenId && d.tipo === 'factura' ? [d.id, d.origenId] : [d.id])).orderBy(asc(t.pagos.creado)), relacionados: await tx.select().from(t.documentos).where(d.origenId ? sql`${t.documentos.origenId} = ${id} or ${t.documentos.id} = ${d.origenId}` : eq(t.documentos.origenId, id)) };
}); };
/** Clientes con mensualidad que ya llegaron a su día de cobro y no tienen documento este mes. */
export const porCobrarEsteMes = (c: Contexto) => { exigir(c, 'cobros'); const h = hoy(); return con(c, tx => tx.select().from(t.clientes).where(and(isNull(t.clientes.archivado), sql`${t.clientes.mensualCent} > 0`, sql`${t.clientes.diaCobro} <= ${Number(h.slice(8))}`, sql`not exists (select 1 from documentos d where d.cliente_id = ${t.clientes.id} and d.tipo <> 'nota_credito' and d.estado <> 'anulado' and d.fecha >= ${h.slice(0, 7) + '-01'})`))); };

export async function crearProforma(c: Contexto, datos: unknown) {
  exigir(c, 'cobros'); const d = validar(esquemaCobro, datos), fecha = hoy(); if (d.vence < fecha) throw new ErrorApp('VALIDACION', 'La fecha de vencimiento ya pasó.');
  return con(c, async tx => {
    const cl = await clienteActivo(tx, d.clienteId), tasa = await tasaDe(tx), [ag] = await tx.select().from(t.agencias);
    const totales = calcularDocumento({ ...d, tasa, agenciaEspecial: ag!.especial });
    const [x] = await tx.insert(t.documentos).values({ workspaceId: c.workspaceId, clienteId: cl.id, tipo: 'proforma', numero: await siguienteNumero(tx, c.workspaceId, 'PF'), receptor: { nombre: cl.razonSocial || cl.nombre, rif: cl.rif, direccion: cl.direccionFiscal }, concepto: d.concepto, usdCent: d.usdCent, tasa, exento: d.exento, pctDivisas: d.pctDivisas, totales, fecha, vence: d.vence, estado: 'pendiente' }).returning();
    await anotar(tx, c, `Creó la proforma ${x!.numero}`, 'documento', x!.id); return x!.id;
  });
}
async function controlDe(datos: unknown, d: Parameters<EmisorFiscal['emitir']>[0]) {
  const e = validar(esquemaEmision, datos); if (e.via === 'libre') return e;
  const im = imprentaDigital(); if (!im) throw new ErrorApp('NO_CONFIGURADO', 'Todavía no hay una imprenta digital conectada. Usa el número de control de tu Forma Libre.');
  return { via: 'digital' as const, control: (await im.emitir(d)).control };
}
const controlRepetido = (e: unknown): never => { if (codigoPg(e) === '23505') throw new ErrorApp('CONFLICTO', 'Ese número de control ya se usó, o este documento ya fue emitido.'); throw e; };
/** Convierte la proforma en factura con la tasa del día. Desde aquí no se edita: solo se corrige con nota de crédito. */
export async function emitirFactura(c: Contexto, id: string, emision: unknown) {
  exigir(c, 'cobros');
  return con(c, async tx => {
    const p = await buscar(tx, id, true); if (p.tipo !== 'proforma') throw new ErrorApp('CONFLICTO', 'Solo se factura una proforma.');
    if (p.estado === 'emitida' || p.estado === 'anulado') throw new ErrorApp('CONFLICTO', 'Esta proforma ya está cerrada.');
    const [cl] = await tx.select().from(t.clientes).where(eq(t.clientes.id, p.clienteId)), [ag] = await tx.select().from(t.agencias);
    if (!ag!.rif || !ag!.razonSocial || !ag!.direccionFiscal) throw new ErrorApp('VALIDACION', 'Completa los datos fiscales de tu agencia en Ajustes antes de facturar.');
    if (!cl!.rif || !cl!.razonSocial || !cl!.direccionFiscal) throw new ErrorApp('VALIDACION', `Completa la razón social, el RIF y la dirección fiscal de ${cl!.nombre} en su ficha.`);
    const tasa = await tasaDe(tx), tp = p.totales, retIva = (tp.iva ? Math.round(tp.retenIva / tp.iva * 100) : 0) as 0 | 75 | 100;
    const totales = calcularDocumento({ usdCent: p.usdCent, tasa, exento: p.exento, pctDivisas: p.pctDivisas, agenciaEspecial: ag!.especial, retIva, islrCentesimas: Math.round(tp.retenIslr / tp.base * 10_000) });
    const receptor = { nombre: cl!.razonSocial, rif: cl!.rif, direccion: cl!.direccionFiscal }, numero = await siguienteNumero(tx, c.workspaceId, 'F'), fecha = hoy();
    const e = await controlDe(emision, { numero, receptor, totales, fecha }), yaPagado = await pagado(tx, p);
    const [f] = await tx.insert(t.documentos).values({ workspaceId: c.workspaceId, clienteId: p.clienteId, tipo: 'factura', numero, control: e.control, via: e.via, receptor, concepto: p.concepto, usdCent: p.usdCent, tasa, exento: p.exento, pctDivisas: p.pctDivisas, totales, fecha, vence: p.vence < fecha ? fecha : p.vence, estado: p.estado === 'pagado' || yaPagado >= totales.neto ? 'pagado' : 'pendiente', origenId: p.id }).returning();
    await tx.update(t.documentos).set({ estado: 'emitida' }).where(eq(t.documentos.id, p.id));
    await emitir(tx, c.workspaceId, 'documento.emitido', { documentoId: f!.id }); await anotar(tx, c, `Emitió la factura ${numero}`, 'documento', f!.id, `Control ${e.control}`); return f!.id;
  }).catch(controlRepetido);
}
export async function notaCredito(c: Contexto, id: string, motivo: string, emision: unknown) {
  exigir(c, 'cobros'); const m = validar(z.string().trim().min(3, 'Escribe el motivo.').max(180), motivo);
  return con(c, async tx => {
    const f = await buscar(tx, id, true); if (f.tipo !== 'factura' || f.estado === 'anulado') throw new ErrorApp('CONFLICTO', 'Solo se anula una factura vigente.');
    const numero = await siguienteNumero(tx, c.workspaceId, 'NC'), totales = negar(f.totales), fecha = hoy(), e = await controlDe(emision, { numero, receptor: f.receptor, totales, fecha });
    const [n] = await tx.insert(t.documentos).values({ workspaceId: c.workspaceId, clienteId: f.clienteId, tipo: 'nota_credito', numero, control: e.control, via: e.via, receptor: f.receptor, concepto: `Anula la factura ${f.numero}: ${m}`, usdCent: -f.usdCent, tasa: f.tasa, exento: f.exento, pctDivisas: f.pctDivisas, totales, fecha, vence: fecha, estado: 'emitida', origenId: f.id }).returning();
    await tx.update(t.documentos).set({ estado: 'anulado' }).where(eq(t.documentos.id, f.id)); await anotar(tx, c, `Anuló la factura ${f.numero} con ${numero}`, 'documento', n!.id, m); return n!.id;
  }).catch(controlRepetido);
}
export async function registrarPago(c: Contexto, datos: unknown) {
  exigir(c, 'cobros'); const d = validar(esquemaPago, datos); if (d.fecha > hoy()) throw new ErrorApp('VALIDACION', 'La fecha del pago no puede ser futura.');
  await con(c, async tx => {
    const x = await buscar(tx, d.documentoId, true); if (x.estado !== 'pendiente') throw new ErrorApp('CONFLICTO', 'Este documento no tiene saldo pendiente.');
    const antes = await pagado(tx, x), saldo = x.totales.neto - antes; if (d.montoCent > saldo) throw new ErrorApp('VALIDACION', 'El pago es mayor que el saldo pendiente.');
    await tx.insert(t.pagos).values({ ...d, workspaceId: c.workspaceId }); if (d.montoCent === saldo) await tx.update(t.documentos).set({ estado: 'pagado' }).where(eq(t.documentos.id, x.id));
    await anotar(tx, c, `Registró un pago de ${x.numero}`, 'documento', x.id, String(d.montoCent / 100));
  });
}
export async function anularProforma(c: Contexto, id: string) { exigir(c, 'cobros'); await con(c, async tx => { const p = await buscar(tx, id, true); if (p.tipo !== 'proforma' || p.estado !== 'pendiente' || await pagado(tx, p)) throw new ErrorApp('CONFLICTO', 'Solo se anula una proforma pendiente y sin pagos.'); await tx.update(t.documentos).set({ estado: 'anulado' }).where(eq(t.documentos.id, id)); await anotar(tx, c, `Anuló la proforma ${p.numero}`, 'documento', id); }); }
export const libroVentas = (c: Contexto, mes: string) => { exigir(c, 'cobros'); return con(c, tx => tx.select().from(t.documentos).where(and(ne(t.documentos.tipo, 'proforma'), gte(t.documentos.fecha, `${mes}-01`), lt(t.documentos.fecha, `${sumarMes(mes, 1)}-01`))).orderBy(asc(t.documentos.fecha), asc(t.documentos.creado))); };
export async function guardarAgencia(c: Contexto, datos: unknown) {
  exigir(c, 'ajustes'); const e = esquemaCliente;
  const d = validar(z.object({ nombre: e.shape.nombre, razonSocial: e.shape.razonSocial, rif: e.shape.rif, direccionFiscal: e.shape.direccionFiscal, especial: z.boolean() }), datos);
  await con(c, async tx => { await tx.update(t.agencias).set(d).where(eq(t.agencias.id, c.workspaceId)); await anotar(tx, c, 'Cambió los datos de la agencia', 'agencia', c.workspaceId); });
}
