import { randomBytes } from 'node:crypto';
import { and, eq, lte, notExists, sql } from 'drizzle-orm';
import { almacen, rutaFirmada } from '@aso/almacen';
import { enAgencia, enSistema, tablas as t } from '@aso/db';
import { adaptar, conUtm, enEscritorio, enlaceCorto } from '@aso/shared';
import { ErrorDefinitivo, PublicadorManual, PublicadorWebhook, type Envio, type SocialPublisherAdapter } from './publicador.ts';

/** Crea un envío por red para cada publicación aprobada cuya hora llegó. Repetirlo no duplica nada. */
export const prepararEnvios = () => enSistema(async tx => {
  const listas = await tx.select().from(t.publicaciones).where(and(eq(t.publicaciones.estado, 'programada'), lte(t.publicaciones.programadaPara, sql`now()`), notExists(tx.select({ x: sql`1` }).from(t.envios).where(eq(t.envios.publicacionId, t.publicaciones.id))))).limit(200);
  for (const p of listas) await tx.insert(t.envios).values(p.redes.map(red => ({ workspaceId: p.workspaceId, publicacionId: p.id, red }))).onConflictDoNothing();
  return tx.select({ id: t.envios.id, workspaceId: t.envios.workspaceId }).from(t.envios).where(eq(t.envios.estado, 'pendiente')).limit(500);
});

const LIMITE_DENTRO = 4 * 1024 ** 2;
/** Desde un servidor va un enlace temporal. Desde una computadora no hay enlace que otro pueda abrir: va el archivo dentro del aviso. */
async function medio(app: string, a: typeof t.archivos.$inferSelect): Promise<Envio['medio']> {
  if (!enEscritorio()) return { url: app + rutaFirmada(a.id, 2), tipo: a.tipo };
  if (a.bytes > LIMITE_DENTRO) throw new ErrorDefinitivo('El archivo pesa más de 4 MB y no puede salir solo desde esta computadora. Publícala a mano.');
  return { nombre: a.nombre, tipo: a.tipo, base64: Buffer.concat(await (await almacen().leer(a.clave)).toArray() as Buffer[]).toString('base64') };
}

export async function publicarEnvio(workspaceId: string, envioId: string, elegir?: (red: string) => SocialPublisherAdapter) {
  const APP = process.env.APP_URL ?? 'http://localhost:3000';
  const datos = await enAgencia(workspaceId, async tx => {
    const [x] = await tx.select({ e: t.envios, p: t.publicaciones, c: t.clientes, k: t.conexiones, a: t.archivos }).from(t.envios)
      .innerJoin(t.publicaciones, eq(t.publicaciones.id, t.envios.publicacionId)).innerJoin(t.clientes, eq(t.clientes.id, t.publicaciones.clienteId))
      .leftJoin(t.conexiones, eq(t.conexiones.red, t.envios.red)).leftJoin(t.archivos, eq(t.archivos.id, t.publicaciones.archivoId)).where(eq(t.envios.id, envioId));
    if (!x || x.e.estado !== 'pendiente' || x.p.estado !== 'programada') return null;
    let enlace = '';
    if (x.c.web) {
      await tx.insert(t.enlacesCortos).values({ codigo: randomBytes(5).toString('base64url'), workspaceId, publicacionId: x.p.id, red: x.e.red, destino: conUtm(x.c.web, x.e.red, x.p.pilar, x.p.titulo) }).onConflictDoNothing();
      const [l] = await tx.select().from(t.enlacesCortos).where(and(eq(t.enlacesCortos.publicacionId, x.p.id), eq(t.enlacesCortos.red, x.e.red)));
      enlace = enlaceCorto(APP, l!);
    }
    return { ...x, enlace };
  });
  if (!datos) return;
  const { e, p, c, k, a, enlace } = datos;
  const propio = p.textos[e.red]?.replaceAll('{enlace}', enlace);
  const adaptador = elegir?.(e.red) ?? (k?.modo === 'webhook' ? new PublicadorWebhook(k.url, k.secreto) : new PublicadorManual());
  const r = await adaptador.publicar({ id: e.id, red: e.red, cliente: c.nombre, texto: propio || adaptar(e.red, { titulo: p.titulo, copy: p.copy, etiquetas: c.etiquetas, enlace }), primerComentario: p.primerComentario.replaceAll('{enlace}', enlace), medio: a && !(adaptador instanceof PublicadorManual) ? await medio(APP, a) : null });
  await enAgencia(workspaceId, async tx => {
    await tx.update(t.envios).set({ estado: r.estado, url: r.estado === 'enviado' ? r.url : '', error: '', actualizado: sql`now()` }).where(eq(t.envios.id, envioId));
    // Bloquea la publicación para que dos redes que terminan a la vez no dejen el estado a medias.
    await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, p.id)).for('update');
    const todos = await tx.select().from(t.envios).where(eq(t.envios.publicacionId, p.id));
    if (todos.every(v => v.estado === 'enviado')) await tx.update(t.publicaciones).set({ estado: 'publicada', publicada: sql`now()` }).where(eq(t.publicaciones.id, p.id));
  });
}
export const marcarError = (workspaceId: string, envioId: string, e: Error) => enAgencia(workspaceId, tx => tx.update(t.envios).set({ estado: 'error', error: e instanceof ErrorDefinitivo ? e.message : `No se pudo enviar después de varios intentos. ${e.message}`, actualizado: sql`now()` }).where(and(eq(t.envios.id, envioId), eq(t.envios.estado, 'pendiente'))));
