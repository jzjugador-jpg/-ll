import { desc } from 'drizzle-orm';
import { tablas as t } from '@aso/db';
import { con, exigir, type Contexto } from './contexto.ts';
export const bitacora = (c: Contexto) => { exigir(c, 'ajustes'); return con(c, async tx => ({ actividad: await tx.select().from(t.auditoria).orderBy(desc(t.auditoria.creado)).limit(60), correos: await tx.select().from(t.correos).orderBy(desc(t.correos.creado)).limit(30) })); };
