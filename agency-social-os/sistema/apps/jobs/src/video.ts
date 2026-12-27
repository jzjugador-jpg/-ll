import { createWriteStream, openAsBlob } from 'node:fs';
import { mkdtemp, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { setTimeout as esperar } from 'node:timers/promises';
import { eq, inArray, max } from 'drizzle-orm';
import { almacen } from '@aso/almacen';
import { enAgencia, enSistema, tablas as t, type ResultadoVideo } from '@aso/db';

export class ErrorEdicion extends Error {}
export const videosPendientes = () => enSistema(tx => tx.select({ id: t.videos.id, workspaceId: t.videos.workspaceId }).from(t.videos).where(inArray(t.videos.estado, ['en_cola', 'procesando'])).limit(100));

async function api(ruta: string, op: RequestInit = {}) {
  const r = await fetch(`${process.env.MEDIA_URL}${ruta}`, { ...op, headers: { authorization: `Bearer ${process.env.SECRETO}` } });
  if (!r.ok) throw new Error(`El servicio de video respondió ${r.status}.`);
  return r;
}

/** La edición ocurre en el servicio aparte; aquí solo se llevan y traen archivos. */
export async function procesarVideo(workspaceId: string, id: string) {
  const x = await enAgencia(workspaceId, async tx => {
    const [v] = await tx.update(t.videos).set({ estado: 'procesando', error: '' }).where(eq(t.videos.id, id)).returning();
    if (!v) return null;
    const ar = await tx.select().from(t.archivos).where(inArray(t.archivos.id, [v.videoArchivoId, ...(v.audioArchivoId ? [v.audioArchivoId] : [])]));
    return { v, video: ar.find(a => a.id === v.videoArchivoId)!, audio: ar.find(a => a.id === v.audioArchivoId) };
  });
  if (!x) return;
  const dir = await mkdtemp(join(tmpdir(), 'aso-'));
  try {
    const f = new FormData(); f.set('opciones', JSON.stringify(x.v.opciones));
    for (const [n, a] of [['video', x.video], ['audio', x.audio]] as const) if (a) { const r = join(dir, n); await pipeline(await almacen().leer(a.clave), createWriteStream(r)); f.set(n, await openAsBlob(r), n); }
    const { id: trabajo } = await (await api('/trabajos', { method: 'POST', body: f })).json() as { id: string };
    let s: { estado: string; error?: string; resultado?: ResultadoVideo };
    do { await esperar(1500); s = await (await api(`/trabajos/${trabajo}`)).json() as typeof s; } while (s.estado !== 'listo' && s.estado !== 'error');
    if (s.estado === 'error') { await api(`/trabajos/${trabajo}`, { method: 'DELETE' }); throw new ErrorEdicion(s.error); }
    const archivoId = crypto.randomUUID(), clave = `${workspaceId}/${archivoId}`;
    const bytes = await almacen().guardar(clave, 'video/mp4', Readable.fromWeb((await api(`/trabajos/${trabajo}/salida`)).body as Parameters<typeof Readable.fromWeb>[0]));
    await enAgencia(workspaceId, async tx => {
      await tx.insert(t.archivos).values({ id: archivoId, workspaceId, nombre: `${x.v.titulo}.mp4`, tipo: 'video/mp4', bytes, clave });
      const [m] = await tx.select({ n: max(t.versionesVideo.numero) }).from(t.versionesVideo).where(eq(t.versionesVideo.videoId, id));
      await tx.insert(t.versionesVideo).values({ workspaceId, videoId: id, numero: (m?.n ?? 0) + 1, archivoId, resultado: s.resultado ?? {} });
      await tx.update(t.videos).set({ estado: 'listo' }).where(eq(t.videos.id, id));
    });
    await api(`/trabajos/${trabajo}`, { method: 'DELETE' }).catch(() => {});
  } finally { await rm(dir, { recursive: true, force: true }); }
}
export const videoConError = (workspaceId: string, id: string, e: Error) => enAgencia(workspaceId, tx => tx.update(t.videos).set({ estado: 'error', error: e instanceof ErrorEdicion ? e.message : 'El servicio de video no respondió. Inténtalo de nuevo en unos minutos.' }).where(eq(t.videos.id, id)));
