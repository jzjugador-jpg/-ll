import { and, desc, eq, sql } from 'drizzle-orm';
import { enAgencia, tablas as t, type Tx } from '@aso/db';
import { esquemaMetricas, hallazgos, NOMBRE_METRICA, validar, ErrorApp } from '@aso/shared';
import { avanceMetas } from './clientes.ts';
import { con, exigir, type Contexto } from './contexto.ts';

async function reunir(tx: Tx, clienteId: string, periodo: string) {
  const filas = await tx.select({ id: t.publicaciones.id, titulo: t.publicaciones.titulo, formato: t.publicaciones.formato, pilar: t.publicaciones.pilar, redes: t.publicaciones.redes, publicada: t.publicaciones.publicada, con: sql<number>`count(${t.metricas.red})::int`, alcance: sql<number>`coalesce(sum(${t.metricas.alcance}),0)::float8`, guardados: sql<number>`coalesce(sum(${t.metricas.guardados}),0)::float8`, compartidos: sql<number>`coalesce(sum(${t.metricas.compartidos}),0)::float8`, clics: sql<number>`coalesce(sum(greatest(${t.metricas.clics}, coalesce(${t.enlacesCortos.clics}, 0))),0)::float8` })
    .from(t.publicaciones).leftJoin(t.metricas, eq(t.metricas.publicacionId, t.publicaciones.id)).leftJoin(t.enlacesCortos, and(eq(t.enlacesCortos.publicacionId, t.metricas.publicacionId), eq(t.enlacesCortos.red, t.metricas.red))).where(and(eq(t.publicaciones.clienteId, clienteId), eq(t.publicaciones.estado, 'publicada'), sql`to_char(${t.publicaciones.publicada} at time zone 'America/Caracas','YYYY-MM') = ${periodo}`)).groupBy(t.publicaciones.id).orderBy(desc(t.publicaciones.publicada));
  const avance = (await avanceMetas(tx, clienteId, periodo)).map(m => ({ ...m, nombre: NOMBRE_METRICA[m.clave] }));
  return { filas, avance, consejos: hallazgos(filas.filter(f => f.con > 0), avance) };
}
export type Resultados = Awaited<ReturnType<typeof reunir>>;
export const resultados = (c: Contexto, clienteId: string, periodo: string) => con(c, tx => reunir(tx, clienteId, periodo));
export const resultadosPublicos = (workspaceId: string, clienteId: string, periodo: string) => enAgencia(workspaceId, tx => reunir(tx, clienteId, periodo));
export const metricasDe = (c: Contexto, publicacionId: string) => con(c, tx => tx.select().from(t.metricas).where(eq(t.metricas.publicacionId, publicacionId)));
export async function guardarMetricas(c: Contexto, datos: unknown) {
  exigir(c, 'contenido'); const d = validar(esquemaMetricas, datos);
  await con(c, async tx => {
    const [p] = await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, d.publicacionId)); if (p?.estado !== 'publicada' || !p.redes.includes(d.red)) throw new ErrorApp('CONFLICTO', 'Solo se cargan resultados de lo ya publicado en esa red.');
    const { publicacionId: _p, red: _r, ...v } = d; await tx.insert(t.metricas).values({ ...d, workspaceId: c.workspaceId }).onConflictDoUpdate({ target: [t.metricas.publicacionId, t.metricas.red], set: { ...v, actualizado: sql`now()` } });
  });
}
