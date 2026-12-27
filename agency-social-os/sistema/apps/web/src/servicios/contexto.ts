import { puede, ErrorApp, type Permiso, type Rol } from '@aso/shared';
import { enAgencia, tablas as t, type Tx } from '@aso/db';
export interface Contexto { workspaceId: string; usuarioId: string; nombre: string; email: string; rol: Rol }
export function exigir(c: Contexto, p: Permiso) { if (!puede(c.rol, p)) throw new ErrorApp('SIN_PERMISO', 'Tu rol no permite hacer esto. Pídeselo a quien administra la agencia.'); }
export const con = <R>(c: Contexto, fn: (tx: Tx) => Promise<R>) => enAgencia(c.workspaceId, fn);
export const anotar = (tx: Tx, c: Pick<Contexto, 'workspaceId' | 'nombre'> & { usuarioId?: string }, accion: string, entidad: string, entidadId: string | null, detalle = '') => tx.insert(t.auditoria).values({ workspaceId: c.workspaceId, usuarioId: c.usuarioId ?? null, autor: c.nombre, accion, entidad, entidadId, detalle });
/** Código del error de Postgres, venga envuelto o no. */
export const codigoPg = (e: unknown): string | undefined => { const x = e as { code?: string; cause?: unknown }; return x?.code ?? (x?.cause ? codigoPg(x.cause) : undefined); };
export const noEsta = (que: string) => new ErrorApp('NO_ENCONTRADO', `No encontramos ${que}.`);
