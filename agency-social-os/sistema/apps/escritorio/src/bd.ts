import { AsyncLocalStorage } from 'node:async_hooks';
import { PGlite } from '@electric-sql/pglite';
import { drizzle } from 'drizzle-orm/pglite';
import { migrate } from 'drizzle-orm/pglite/migrator';
import { tablas, usarBd, type Bd } from '@aso/db';

const dentro = new AsyncLocalStorage<true>();
/** Abre PostgreSQL dentro del programa. Las reglas son las mismas del servidor: se trabaja como aso_app, sujeto a RLS. */
export async function abrirBd(carpeta: string | undefined, migraciones: string, copia?: Blob) {
  const pg = await PGlite.create({ ...(carpeta && { dataDir: carpeta }), ...(copia && { loadDataDir: copia }) });
  await pg.exec(`do $$ begin if not exists (select from pg_roles where rolname = 'aso_app') then create role aso_app nologin nosuperuser nobypassrls; end if; end $$`);
  await migrate(drizzle(pg), { migrationsFolder: migraciones });
  await pg.exec('set role aso_app');
  // Las dos versiones de Drizzle comparten la misma forma; solo cambia quién ejecuta la consulta.
  const d = drizzle(pg, { schema: tablas });
  // Hay una sola conexión: abrir una transacción dentro de otra esperaría para siempre, así que falla enseguida y a la vista.
  usarBd({ transaction: (fn: Parameters<typeof d.transaction>[0]) => { if (dentro.getStore()) return Promise.reject(new Error('Transacción dentro de otra: usa el mismo tx.')); return dentro.run(true, () => d.transaction(fn)); } } as unknown as Bd);
  return pg;
}
