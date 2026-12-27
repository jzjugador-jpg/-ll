import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { setTimeout as esperar } from 'node:timers/promises';
import { Queue, UnrecoverableError, Worker, type Job } from 'bullmq';
import { asc, eq, isNull, sql } from 'drizzle-orm';
import { Redis } from 'ioredis';
import { cerrarBd, enSistema, tablas as t } from '@aso/db';
import { COLAS } from '@aso/shared';
import { avisar } from './avisos.ts';
import { ErrorDefinitivo } from './publicador.ts';
import { marcarError, prepararEnvios, publicarEnvio } from './publicar.ts';
import { ErrorEdicion, procesarVideo, videoConError, videosPendientes } from './video.ts';

const env = fileURLToPath(new URL('../../../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);
const url = process.env.REDIS_URL; if (!url) throw new Error('Falta REDIS_URL.');

interface Tarea { id: string; workspaceId: string }
const connection = new Redis(url, { maxRetriesPerRequest: null });
connection.on('error', e => console.error('Redis:', e.message));
// La base de datos es la verdad y Redis solo reparte: si Redis se vacía, lo pendiente se vuelve a encolar.
const op = { attempts: 5, backoff: { type: 'exponential', delay: 10_000 }, removeOnComplete: true, removeOnFail: true };
const colas = { eventos: new Queue<Tarea>(COLAS.eventos, { connection }), publicar: new Queue<Tarea>(COLAS.publicar, { connection }), video: new Queue<Tarea>(COLAS.video, { connection }) };
const encolar = (q: Queue<Tarea>, xs: Tarea[], intentos = op.attempts) => Promise.all(xs.map(x => q.add('tarea', { id: x.id, workspaceId: x.workspaceId }, { ...op, attempts: intentos, jobId: x.id })));

const definitivo = async (fn: () => Promise<unknown>) => { try { await fn(); } catch (e) { if (e instanceof ErrorDefinitivo || e instanceof ErrorEdicion) throw Object.assign(new UnrecoverableError(e.message), { original: e }); throw e; } };
const alAgotarse = (w: Worker<Tarea>, fn: (d: Tarea, e: Error) => Promise<unknown>) => {
  w.on('failed', (j: Job<Tarea> | undefined, e: Error) => {
    console.error(`${w.name} ${j?.id}: ${e.message}`);
    if (j && (e instanceof UnrecoverableError || j.attemptsMade >= (j.opts.attempts ?? 1))) fn(j.data, (e as { original?: Error }).original ?? e).catch(x => console.error(x));
  });
  w.on('error', e => console.error(`${w.name}:`, e.message));
  return w;
};
const cerrarEvento = (id: string) => enSistema(tx => tx.update(t.eventos).set({ procesado: sql`now()` }).where(eq(t.eventos.id, id)));
const trabajadores = [
  alAgotarse(new Worker<Tarea>(COLAS.eventos, j => enSistema(async tx => {
    const [e] = await tx.select().from(t.eventos).where(eq(t.eventos.id, j.data.id)).for('update');
    if (!e || e.procesado) return;
    await avisar(tx, e); await tx.update(t.eventos).set({ procesado: sql`now()` }).where(eq(t.eventos.id, e.id));
  }), { connection, concurrency: 5 }), d => cerrarEvento(d.id)),
  alAgotarse(new Worker<Tarea>(COLAS.publicar, j => definitivo(() => publicarEnvio(j.data.workspaceId, j.data.id)), { connection, concurrency: 5 }), (d, e) => marcarError(d.workspaceId, d.id, e)),
  alAgotarse(new Worker<Tarea>(COLAS.video, j => definitivo(() => procesarVideo(j.data.workspaceId, j.data.id)), { connection, concurrency: 2, lockDuration: 120_000 }), (d, e) => videoConError(d.workspaceId, d.id, e))
];

let vivo = true;
const parar = () => { vivo = false; };
process.on('SIGTERM', parar); process.on('SIGINT', parar);
console.log('Procesos en marcha.');
while (vivo) {
  try {
    await encolar(colas.eventos, await enSistema(tx => tx.select({ id: t.eventos.id, workspaceId: t.eventos.workspaceId }).from(t.eventos).where(isNull(t.eventos.procesado)).orderBy(asc(t.eventos.creado)).limit(200)));
    await encolar(colas.publicar, await prepararEnvios());
    await encolar(colas.video, await videosPendientes(), 3);
    await enSistema(tx => tx.delete(t.sesiones).where(sql`expira < now()`));
  } catch (e) { console.error('Ronda:', (e as Error).message); }
  await esperar(2000);
}
await Promise.all(trabajadores.map(w => w.close())); await Promise.all(Object.values(colas).map(q => q.close())); connection.disconnect(); await cerrarBd();
