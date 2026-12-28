import { asc, eq, isNull, sql } from 'drizzle-orm';
import { enSistema, tablas as t } from '@aso/db';
import type { COLAS } from '@aso/shared';
import { avisar } from './avisos.ts';
import { ErrorDefinitivo } from './publicador.ts';
import { marcarError, prepararEnvios, publicarEnvio } from './publicar.ts';
import { ErrorEdicion, procesarVideo, videoConError, videosPendientes, type EditorVideo } from './video.ts';

export interface Tarea { id: string; workspaceId: string }
/** Qué se hace en segundo plano. Quien reparte (Redis en el servidor, memoria en la computadora) no cambia lo que se hace. */
export interface Trabajo {
  intentos: number; aLaVez: number;
  pendientes(): Promise<Tarea[]>;
  hacer(d: Tarea): Promise<unknown>;
  /** Cuando ya no se va a intentar más. */
  agotada(d: Tarea, e: Error): Promise<unknown>;
}
/** Fallos que no se arreglan repitiendo. */
export const esDefinitivo = (e: unknown) => e instanceof ErrorDefinitivo || e instanceof ErrorEdicion;

const procesado = (id: string) => enSistema(tx => tx.update(t.eventos).set({ procesado: sql`now()` }).where(eq(t.eventos.id, id)));
export const trabajos = (editor?: EditorVideo): Record<keyof typeof COLAS, Trabajo> => ({
  eventos: {
    intentos: 5, aLaVez: 5, agotada: d => procesado(d.id),
    pendientes: () => enSistema(tx => tx.select({ id: t.eventos.id, workspaceId: t.eventos.workspaceId }).from(t.eventos).where(isNull(t.eventos.procesado)).orderBy(asc(t.eventos.creado)).limit(200)),
    hacer: d => enSistema(async tx => {
      const [e] = await tx.select().from(t.eventos).where(eq(t.eventos.id, d.id)).for('update');
      if (!e || e.procesado) return;
      await avisar(tx, e); await tx.update(t.eventos).set({ procesado: sql`now()` }).where(eq(t.eventos.id, e.id));
    })
  },
  publicar: { intentos: 5, aLaVez: 5, pendientes: prepararEnvios, hacer: d => publicarEnvio(d.workspaceId, d.id), agotada: (d, e) => marcarError(d.workspaceId, d.id, e) },
  video: { intentos: 3, aLaVez: 2, pendientes: videosPendientes, hacer: d => procesarVideo(d.workspaceId, d.id, editor), agotada: (d, e) => videoConError(d.workspaceId, d.id, e) }
});
export const limpiarSesiones = () => enSistema(tx => tx.delete(t.sesiones).where(sql`expira < now()`));
