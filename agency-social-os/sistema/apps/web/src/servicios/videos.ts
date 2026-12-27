import type { Readable } from 'node:stream';
import { asc, desc, eq, inArray, isNull } from 'drizzle-orm';
import { almacen, ArchivoMuyGrande } from '@aso/almacen';
import { enSistema, tablas as t } from '@aso/db';
import { ErrorApp, validar } from '@aso/shared';
import { z } from 'zod';
import { anotar, con, exigir, noEsta, type Contexto } from './contexto.ts';
import { clienteActivo } from './clientes.ts';

/** Lo que el navegador puede abrir sin riesgo. SVG y HTML quedan fuera porque pueden ejecutar código. */
export const TIPOS = ['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/quicktime', 'video/webm', 'audio/mpeg', 'audio/mp4', 'audio/x-m4a', 'audio/wav', 'audio/x-wav', 'audio/aac', 'audio/ogg'];
export async function subir(c: Contexto, nombre: string, tipo: string, datos: Readable) {
  exigir(c, 'contenido'); if (!TIPOS.includes(tipo)) throw new ErrorApp('VALIDACION', 'Sube una imagen (JPG, PNG, WebP), un video (MP4, MOV) o un audio (MP3, WAV, M4A).');
  const id = crypto.randomUUID(), clave = `${c.workspaceId}/${id}`; let bytes: number;
  try { bytes = await almacen().guardar(clave, tipo, datos); } catch (e) { if (e instanceof ArchivoMuyGrande) throw new ErrorApp('VALIDACION', e.message); throw e; }
  if (!bytes) { await almacen().borrar(clave); throw new ErrorApp('VALIDACION', 'El archivo está vacío.'); }
  await con(c, tx => tx.insert(t.archivos).values({ id, workspaceId: c.workspaceId, nombre: nombre.slice(0, 200), tipo, bytes, clave }));
  return { id, tipo, nombre };
}
const uno = z.uuid();
export const archivoDe = (c: Contexto, id: string) => uno.safeParse(id).success ? con(c, async tx => (await tx.select().from(t.archivos).where(eq(t.archivos.id, id)))[0]) : Promise.resolve(undefined);
/** Solo tras comprobar la firma del enlace. */
export const archivoFirmado = (id: string) => uno.safeParse(id).success ? enSistema(async tx => (await tx.select().from(t.archivos).where(eq(t.archivos.id, id)))[0]) : Promise.resolve(undefined);

export const listarVideos = (c: Contexto) => con(c, tx => tx.select({ v: t.videos, c: t.clientes }).from(t.videos).innerJoin(t.clientes, eq(t.clientes.id, t.videos.clienteId)).where(isNull(t.clientes.archivado)).orderBy(desc(t.videos.creado)).limit(200));
export async function crearVideo(c: Contexto, datos: unknown) {
  exigir(c, 'contenido');
  const d = validar(z.object({ clienteId: uno, titulo: z.string().trim().min(1, 'Ponle un título.').max(140), videoArchivoId: z.uuid('Falta subir el video.'), audioArchivoId: uno.nullable(), opciones: z.object({ sincronizar: z.boolean(), silencios: z.boolean(), vertical: z.boolean(), subtitulos: z.boolean() }) }), datos);
  return con(c, async tx => {
    await clienteActivo(tx, d.clienteId);
    const ar = await tx.select().from(t.archivos).where(inArray(t.archivos.id, [d.videoArchivoId, ...(d.audioArchivoId ? [d.audioArchivoId] : [])]));
    if (!ar.find(a => a.id === d.videoArchivoId)?.tipo.startsWith('video/')) throw new ErrorApp('VALIDACION', 'El primer archivo tiene que ser un video.');
    const [v] = await tx.insert(t.videos).values({ ...d, opciones: { ...d.opciones, sincronizar: d.opciones.sincronizar && !!d.audioArchivoId }, workspaceId: c.workspaceId, estado: 'en_cola' }).returning(); await anotar(tx, c, `Subió el video «${d.titulo}»`, 'video', v!.id); return v!.id;
  });
}
export const verVideo = (c: Contexto, id: string) => con(c, async tx => {
  if (!uno.safeParse(id).success) throw noEsta('ese video'); const [x] = await tx.select({ v: t.videos, c: t.clientes }).from(t.videos).innerJoin(t.clientes, eq(t.clientes.id, t.videos.clienteId)).where(eq(t.videos.id, id)); if (!x) throw noEsta('ese video');
  return { ...x, versiones: await tx.select().from(t.versionesVideo).where(eq(t.versionesVideo.videoId, id)).orderBy(desc(t.versionesVideo.numero)), comentarios: await tx.select().from(t.comentarios).where(eq(t.comentarios.videoId, id)).orderBy(asc(t.comentarios.segundo)) };
});
export async function reprocesar(c: Contexto, id: string, opciones: typeof t.videos.$inferSelect.opciones) { exigir(c, 'contenido'); await con(c, async tx => { const [v] = await tx.select().from(t.videos).where(eq(t.videos.id, id)).for('update'); if (!v) throw noEsta('ese video'); if (v.estado === 'en_cola' || v.estado === 'procesando') throw new ErrorApp('CONFLICTO', 'Este video ya se está editando.'); await tx.update(t.videos).set({ estado: 'en_cola', error: '', opciones: { ...opciones, sincronizar: opciones.sincronizar && !!v.audioArchivoId } }).where(eq(t.videos.id, id)); }); }
