import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { setTimeout as esperar } from 'node:timers/promises';
import { Queue, UnrecoverableError, Worker } from 'bullmq';
import { Redis } from 'ioredis';
import { cerrarBd } from '@aso/db';
import { COLAS } from '@aso/shared';
import { esDefinitivo, limpiarSesiones, trabajos, type Tarea } from './tareas.ts';

const env = fileURLToPath(new URL('../../../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);
const url = process.env.REDIS_URL; if (!url) throw new Error('Falta REDIS_URL.');

const connection = new Redis(url, { maxRetriesPerRequest: null });
connection.on('error', e => console.error('Redis:', e.message));
// La base de datos es la verdad y Redis solo reparte: si Redis se vacía, lo pendiente se vuelve a encolar.
const op = { backoff: { type: 'exponential', delay: 10_000 }, removeOnComplete: true, removeOnFail: true };
const activos = Object.entries(trabajos()).map(([k, x]) => {
  const nombre = COLAS[k as keyof typeof COLAS], cola = new Queue<Tarea>(nombre, { connection });
  const w = new Worker<Tarea>(nombre, async j => { try { await x.hacer(j.data); } catch (e) { if (esDefinitivo(e)) throw Object.assign(new UnrecoverableError((e as Error).message), { original: e }); throw e; } }, { connection, concurrency: x.aLaVez, ...(k === 'video' && { lockDuration: 120_000 }) });
  w.on('failed', (j, e) => {
    console.error(`${nombre} ${j?.id}: ${e.message}`);
    if (j && (e instanceof UnrecoverableError || j.attemptsMade >= (j.opts.attempts ?? 1))) x.agotada(j.data, (e as { original?: Error }).original ?? e).catch(y => console.error(y));
  });
  w.on('error', e => console.error(`${nombre}:`, e.message));
  return { cola, w, encolar: async () => { await Promise.all((await x.pendientes()).map(d => cola.add('tarea', { id: d.id, workspaceId: d.workspaceId }, { ...op, attempts: x.intentos, jobId: d.id }))); } };
});

let vivo = true;
const parar = () => { vivo = false; };
process.on('SIGTERM', parar); process.on('SIGINT', parar);
console.log('Procesos en marcha.');
while (vivo) {
  try { for (const a of activos) await a.encolar(); await limpiarSesiones(); } catch (e) { console.error('Ronda:', (e as Error).message); }
  await esperar(2000);
}
await Promise.all(activos.map(a => a.w.close())); await Promise.all(activos.map(a => a.cola.close())); connection.disconnect(); await cerrarBd();
