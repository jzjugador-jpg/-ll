import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import { sql } from 'drizzle-orm';
import pg from 'pg';
import type { Eventos, TipoEvento } from '@aso/shared';
import * as t from './esquema.ts';

export * as tablas from './esquema.ts';
export type { OpcionesVideo, ResultadoVideo } from './esquema.ts';
export type Bd = NodePgDatabase<typeof t>;
export type Tx = Parameters<Parameters<Bd['transaction']>[0]>[0];

const g = globalThis as unknown as { asoPool?: pg.Pool; asoBd?: Bd };
function pool(): pg.Pool {
  if (!process.env.DATABASE_URL) throw new Error('Falta DATABASE_URL. Copia .env.example a .env.');
  return (g.asoPool ??= new pg.Pool({ connectionString: process.env.DATABASE_URL, max: 10 }));
}
const bd = () => g.asoBd ?? drizzle(pool(), { schema: t });
/** El programa de escritorio trae su propia base de datos y la pone aquí antes de arrancar. */
export const usarBd = (b: Bd | undefined) => { g.asoBd = b; };
export const cerrarBd = async () => { await g.asoPool?.end(); g.asoPool = undefined; };

/** Todo acceso a datos de una agencia pasa por aquí. RLS impide ver filas de otra aunque la consulta lo olvide. */
export const enAgencia = <R>(workspaceId: string, fn: (tx: Tx) => Promise<R>): Promise<R> =>
  bd().transaction(async tx => { await tx.execute(sql`select set_config('app.agencia', ${workspaceId}, true)`); return fn(tx); });

/** Solo para lo que ocurre antes de saber la agencia: entrar, enlaces públicos y la cola. */
export const enSistema = <R>(fn: (tx: Tx) => Promise<R>): Promise<R> =>
  bd().transaction(async tx => { await tx.execute(sql`select set_config('app.sistema', 'si', true)`); return fn(tx); });

export const emitir = <K extends TipoEvento>(tx: Tx, workspaceId: string, tipo: K, datos: Eventos[K]) => tx.insert(t.eventos).values({ workspaceId, tipo, datos });

export async function siguienteNumero(tx: Tx, workspaceId: string, serie: 'PF' | 'F' | 'NC'): Promise<string> {
  const [r] = await tx.insert(t.contadores).values({ workspaceId, serie, valor: 1 }).onConflictDoUpdate({ target: [t.contadores.workspaceId, t.contadores.serie], set: { valor: sql`${t.contadores.valor} + 1` } }).returning();
  return `${serie}-${String(r!.valor).padStart(6, '0')}`;
}
