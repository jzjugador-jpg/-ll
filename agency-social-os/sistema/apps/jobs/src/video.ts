import { createWriteStream, openAsBlob } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { setTimeout as esperar } from 'node:timers/promises';
import { eq, inArray, max } from 'drizzle-orm';
import { almacen } from '@aso/almacen';
import { enAgencia, enSistema, tablas as t, type OpcionesVideo, type ResultadoVideo } from '@aso/db';

export class ErrorEdicion extends Error {}
export const videosPendientes = () => enSistema(tx => tx.select({ id: t.videos.id, workspaceId: t.videos.workspaceId }).from(t.videos).where(inArray(t.videos.estado, ['en_cola', 'procesando'])).limit(100));

/** Quien edita el video: el servicio con Python en el servidor, o FFmpeg dentro del programa de escritorio. */
export interface EditorVideo { editar(p: { opciones: OpcionesVideo; video: string; audio: string | null; dir: string }): Promise<{ salida: Readable; resultado: ResultadoVideo; limpiar?: () => Promise<unknown> }> }

async function api(ruta: string, op: RequestInit = {}) {
  const r = await fetch(`${process.env.MEDIA_URL}${ruta}`, { ...op, headers: { authorization: `Bearer ${process.env.SECRETO}` } });
  if (!r.ok) throw new Error(`El servicio de video respondió ${r.status}.`);
  return r;
}
export class EditorServicio implements EditorVideo {
  async editar({ opciones, video, audio }: Parameters<EditorVideo['editar']>[0]) {
    const f = new FormData(); f.set('opciones', JSON.stringify(opciones));
    for (const [n, r] of [['video', video], ['audio', audio]] as const) if (r) f.set(n, await openAsBlob(r), n);
    const { id } = await (await api('/trabajos', { method: 'POST', body: f })).json() as { id: string };
    let s: { estado: string; error?: string; resultado?: ResultadoVideo };
    do { await esperar(1500); s = await (await api(`/trabajos/${id}`)).json() as typeof s; } while (s.estado !== 'listo' && s.estado !== 'error');
    const limpiar = () => api(`/trabajos/${id}`, { method: 'DELETE' });
    if (s.estado === 'error') { await limpiar(); throw new ErrorEdicion(s.error); }
    return { salida: Readable.fromWeb((await api(`/trabajos/${id}/salida`)).body as Parameters<typeof Readable.fromWeb>[0]), resultado: s.resultado ?? {}, limpiar };
  }
}

/** La edición ocurre aparte; aquí solo se llevan y traen archivos. */
export async function procesarVideo(workspaceId: string, id: string, editor: EditorVideo = new EditorServicio()) {
  const x = await enAgencia(workspaceId, async tx => {
    const [v] = await tx.update(t.videos).set({ estado: 'procesando', error: '' }).where(eq(t.videos.id, id)).returning();
    if (!v) return null;
    const ar = await tx.select().from(t.archivos).where(inArray(t.archivos.id, [v.videoArchivoId, ...(v.audioArchivoId ? [v.audioArchivoId] : [])]));
    return { v, video: ar.find(a => a.id === v.videoArchivoId)!, audio: ar.find(a => a.id === v.audioArchivoId) };
  });
  if (!x) return;
  const dir = await mkdtemp(join(tmpdir(), 'aso-'));
  try {
    const traer = async (n: string, clave: string) => { const r = join(dir, n); await pipeline(await almacen().leer(clave), createWriteStream(r)); return r; };
    const r = await editor.editar({ opciones: x.v.opciones, video: await traer('video', x.video.clave), audio: x.audio ? await traer('audio', x.audio.clave) : null, dir });
    const archivoId = crypto.randomUUID(), clave = `${workspaceId}/${archivoId}`, bytes = await almacen().guardar(clave, 'video/mp4', r.salida);
    await enAgencia(workspaceId, async tx => {
      await tx.insert(t.archivos).values({ id: archivoId, workspaceId, nombre: `${x.v.titulo}.mp4`, tipo: 'video/mp4', bytes, clave });
      const [m] = await tx.select({ n: max(t.versionesVideo.numero) }).from(t.versionesVideo).where(eq(t.versionesVideo.videoId, id));
      await tx.insert(t.versionesVideo).values({ workspaceId, videoId: id, numero: (m?.n ?? 0) + 1, archivoId, resultado: r.resultado });
      await tx.update(t.videos).set({ estado: 'listo' }).where(eq(t.videos.id, id));
    });
    await r.limpiar?.().catch(() => {});
  } finally { await rm(dir, { recursive: true, force: true }); }
}
export const videoConError = (workspaceId: string, id: string, e: Error) => enAgencia(workspaceId, tx => tx.update(t.videos).set({ estado: 'error', error: e instanceof ErrorEdicion ? e.message : 'El servicio de video no respondió. Inténtalo de nuevo en unos minutos.' }).where(eq(t.videos.id, id)));
