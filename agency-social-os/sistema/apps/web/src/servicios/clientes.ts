import { and, asc, desc, eq, inArray, isNotNull, isNull, sql } from 'drizzle-orm';
import { tablas as t, type Tx } from '@aso/db';
import { calcularSalud, ErrorApp, esquemaCliente, esquemaMetas, METRICAS, validar, type Salud } from '@aso/shared';
import { z } from 'zod';
import { hoy, mesActual } from '../lib/formato.ts';
import { anotar, codigoPg, con, exigir, noEsta, type Contexto } from './contexto.ts';

export type Cliente = typeof t.clientes.$inferSelect;
const repetido = (e: unknown): never => { if (codigoPg(e) === '23505') throw new ErrorApp('CONFLICTO', 'Ya tienes un cliente activo con ese nombre.'); throw e; };
const logo = z.uuid().nullable().catch(null);

export const listarClientes = (c: Contexto, archivados = false): Promise<Cliente[]> => con(c, tx => tx.select().from(t.clientes).where(archivados ? isNotNull(t.clientes.archivado) : isNull(t.clientes.archivado)).orderBy(asc(sql`lower(${t.clientes.nombre})`)));
export async function clienteDe(tx: Tx, id: string): Promise<Cliente> { if (!z.uuid().safeParse(id).success) throw noEsta('ese cliente'); const [x] = await tx.select().from(t.clientes).where(eq(t.clientes.id, id)); if (!x) throw noEsta('ese cliente'); return x; }
export const obtenerCliente = (c: Contexto, id: string) => con(c, tx => clienteDe(tx, id));
export async function clienteActivo(tx: Tx, id: string) { const x = await clienteDe(tx, id); if (x.archivado) throw new ErrorApp('CONFLICTO', `${x.nombre} está archivado. Reactívalo para trabajar con él.`); return x; }

export async function crearCliente(c: Contexto, datos: unknown, logoId: unknown = null) {
  exigir(c, 'clientes'); const d = validar(esquemaCliente, datos);
  return con(c, async tx => {
    const [x] = await tx.insert(t.clientes).values({ ...d, logoId: logo.parse(logoId), workspaceId: c.workspaceId }).returning();
    await anotar(tx, c, `Creó el cliente ${d.nombre}`, 'cliente', x!.id); return x!;
  }).catch(repetido);
}
export async function editarCliente(c: Contexto, id: string, datos: unknown, logoId: unknown) {
  exigir(c, 'clientes'); const d = validar(esquemaCliente, datos);
  return con(c, async tx => {
    const antes = await clienteDe(tx, id), cambio = Object.keys(d).filter(k => JSON.stringify(d[k as keyof typeof d]) !== JSON.stringify(antes[k as keyof Cliente]));
    const [x] = await tx.update(t.clientes).set({ ...d, logoId: logo.parse(logoId) }).where(eq(t.clientes.id, id)).returning();
    await anotar(tx, c, `Editó el cliente ${d.nombre}`, 'cliente', id, cambio.join(', ')); return x!;
  }).catch(repetido);
}
/** Archivar no borra nada: su historial y sus facturas siguen ahí. Lo que estaba por salir vuelve a borrador. */
export async function archivarCliente(c: Contexto, id: string, archivar: boolean) {
  exigir(c, 'clientes');
  return con(c, async tx => {
    const x = await clienteDe(tx, id);
    await tx.update(t.clientes).set({ archivado: archivar ? sql`now()` : null }).where(eq(t.clientes.id, id));
    if (archivar) {
      await tx.update(t.publicaciones).set({ estado: 'borrador' }).where(and(eq(t.publicaciones.clienteId, id), inArray(t.publicaciones.estado, ['programada', 'cliente', 'revision']), sql`not exists (select 1 from envios e where e.publicacion_id = ${t.publicaciones.id})`));
      await tx.update(t.enlaces).set({ revocado: true }).where(eq(t.enlaces.clienteId, id));
    }
    await anotar(tx, c, `${archivar ? 'Archivó' : 'Reactivó'} el cliente ${x.nombre}`, 'cliente', id);
  }).catch(repetido);
}
export async function guardarMetas(c: Contexto, datos: unknown) {
  exigir(c, 'clientes'); const d = validar(esquemaMetas, datos);
  await con(c, async tx => { await clienteActivo(tx, d.clienteId); await tx.insert(t.metas).values({ ...d, workspaceId: c.workspaceId }).onConflictDoUpdate({ target: [t.metas.clienteId, t.metas.periodo], set: { alcance: d.alcance, guardados: d.guardados, clics: d.clics } }); });
}
export const minutasDe = (c: Contexto, clienteId: string) => con(c, tx => tx.select().from(t.minutas).where(eq(t.minutas.clienteId, clienteId)).orderBy(desc(t.minutas.creado)));
export async function agregarMinuta(c: Contexto, clienteId: string, texto: string) {
  const x = validar(z.string().trim().min(1, 'Escribe la nota.').max(4000), texto);
  await con(c, async tx => { await clienteDe(tx, clienteId); await tx.insert(t.minutas).values({ workspaceId: c.workspaceId, clienteId, texto: x, autor: c.nombre }); });
}
export async function avanceMetas(tx: Tx, clienteId: string, periodo: string) {
  const [m] = await tx.select().from(t.metas).where(and(eq(t.metas.clienteId, clienteId), eq(t.metas.periodo, periodo)));
  const [s] = await tx.select({ alcance: sql<number>`coalesce(sum(${t.metricas.alcance}),0)::float8`, guardados: sql<number>`coalesce(sum(${t.metricas.guardados}),0)::float8`, clics: sql<number>`coalesce(sum(greatest(${t.metricas.clics}, coalesce(${t.enlacesCortos.clics}, 0))),0)::float8` }).from(t.metricas).innerJoin(t.publicaciones, eq(t.publicaciones.id, t.metricas.publicacionId)).leftJoin(t.enlacesCortos, and(eq(t.enlacesCortos.publicacionId, t.metricas.publicacionId), eq(t.enlacesCortos.red, t.metricas.red))).where(and(eq(t.publicaciones.clienteId, clienteId), sql`to_char(${t.publicaciones.publicada} at time zone 'America/Caracas','YYYY-MM') = ${periodo}`));
  return METRICAS.map(k => ({ clave: k, valor: s![k], meta: m?.[k] ?? 0 }));
}
export const saludDe = (c: Contexto, ids: string[]): Promise<Map<string, Salud>> => con(c, async tx => {
  const out = new Map<string, Salud>(), dd = new Date(), avanceMes = dd.getUTCDate() / 30;
  for (const id of ids) {
    const metas = (await avanceMetas(tx, id, mesActual())).filter(m => m.meta > 0);
    const [v] = await tx.select({ n: sql<number>`count(*)::int` }).from(t.documentos).where(and(eq(t.documentos.clienteId, id), eq(t.documentos.estado, 'pendiente'), sql`${t.documentos.vence} < ${hoy()}`));
    const [a] = await tx.select({ d: sql<number | null>`avg(extract(epoch from (${t.publicaciones.aprobada} - ${t.publicaciones.enviadaCliente}))/86400)::float8` }).from(t.publicaciones).where(and(eq(t.publicaciones.clienteId, id), isNotNull(t.publicaciones.aprobada), isNotNull(t.publicaciones.enviadaCliente), sql`${t.publicaciones.aprobada} > now() - interval '60 days'`));
    const [k] = await tx.select({ d: sql<number | null>`(extract(epoch from now() - max(${t.minutas.creado}))/86400)::float8` }).from(t.minutas).where(eq(t.minutas.clienteId, id));
    out.set(id, calcularSalud({ metas: metas.length ? metas.reduce((s, m) => s + Math.min(1, m.valor / Math.max(1, m.meta * avanceMes)), 0) / metas.length : null, vencidas: v!.n, diasAprobacion: a!.d, diasSinContacto: k!.d }));
  }
  return out;
});
