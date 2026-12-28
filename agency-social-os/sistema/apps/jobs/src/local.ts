import { setTimeout as esperar } from 'node:timers/promises';
import { eq } from 'drizzle-orm';
import { enAgencia, tablas as t } from '@aso/db';
import { esDefinitivo, limpiarSesiones, trabajos, type Tarea } from './tareas.ts';
import type { EditorVideo } from './video.ts';

/** Reparte las tareas dentro del mismo programa, sin Redis. La base de datos sigue siendo la verdad: al volver a abrir, lo pendiente se retoma. */
export function arrancarLocal({ editor, alTerminar, cada = 2000, espera = 10_000 }: { editor: EditorVideo; alTerminar?: (cola: string, d: Tarea) => void; cada?: number; espera?: number }) {
  const parar = new AbortController(), enCurso = new Set<Promise<unknown>>();
  const colas = Object.entries(trabajos(editor)).map(([nombre, x]) => ({ nombre, x, dentro: new Set<string>(), fallos: new Map<string, { n: number; desde: number }>() }));
  const hacer = async ({ nombre, x, dentro, fallos }: (typeof colas)[number], d: Tarea) => {
    dentro.add(d.id);
    try { await x.hacer(d); fallos.delete(d.id); alTerminar?.(nombre, d); } catch (e) {
      if (parar.signal.aborted) return; // se está cerrando: queda pendiente para la próxima vez
      const n = (fallos.get(d.id)?.n ?? 0) + 1; console.error(`${nombre} ${d.id}: ${(e as Error).message}`);
      if (esDefinitivo(e) || n >= x.intentos) { fallos.delete(d.id); await x.agotada(d, e as Error).then(() => alTerminar?.(nombre, d), y => console.error(y)); }
      else fallos.set(d.id, { n, desde: Date.now() + espera * 2 ** (n - 1) });
    } finally { dentro.delete(d.id); }
  };
  const bucle = (async () => {
    while (!parar.signal.aborted) {
      try {
        for (const c of colas) for (const d of await c.x.pendientes()) {
          if (c.dentro.size >= c.x.aLaVez) break;
          if (c.dentro.has(d.id) || (c.fallos.get(d.id)?.desde ?? 0) > Date.now()) continue;
          const p: Promise<unknown> = hacer(c, d).finally(() => enCurso.delete(p)); enCurso.add(p);
        }
        await limpiarSesiones();
      } catch (e) { if (!parar.signal.aborted) console.error('Ronda:', (e as Error).message); }
      await esperar(cada, undefined, { signal: parar.signal }).catch(() => {});
    }
  })();
  return async () => { parar.abort(); await bucle; await Promise.race([Promise.allSettled(enCurso), esperar(4000)]); };
}

export interface Novedad { titulo: string; cuerpo: string; ruta: string }
/** Lo que la persona tiene que saber al terminar una tarea: toca publicar a mano, algo falló o su video está listo. */
export const novedad = (cola: string, d: Tarea): Promise<Novedad | null> => enAgencia(d.workspaceId, async tx => {
  if (cola === 'publicar') {
    const [x] = await tx.select({ e: t.envios, p: t.publicaciones, c: t.clientes }).from(t.envios).innerJoin(t.publicaciones, eq(t.publicaciones.id, t.envios.publicacionId)).innerJoin(t.clientes, eq(t.clientes.id, t.publicaciones.clienteId)).where(eq(t.envios.id, d.id));
    if (x?.e.estado === 'por_confirmar' || x?.e.estado === 'error') return { titulo: x.e.estado === 'error' ? `Falló en ${x.e.red}` : `Toca publicar en ${x.e.red}`, cuerpo: `${x.c.nombre}: ${x.p.titulo}`, ruta: `/publicacion/${x.p.id}#redes` };
  }
  if (cola === 'video') { const [v] = await tx.select().from(t.videos).where(eq(t.videos.id, d.id)); if (v) return { titulo: v.estado === 'listo' ? 'Tu video está listo' : 'No se pudo editar el video', cuerpo: v.titulo, ruta: `/videos/${v.id}` }; }
  return null;
});
