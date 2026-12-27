import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import pg from 'pg';

const env = fileURLToPath(new URL('../../../.env', import.meta.url));
if (existsSync(env)) process.loadEnvFile(env);
// Migra con el usuario dueño; la aplicación entra con aso_app, que está sujeto a RLS.
const url = process.env.DATABASE_URL_ADMIN, clave = process.env.APP_DB_PASSWORD;
if (!url || !clave) throw new Error('Faltan DATABASE_URL_ADMIN o APP_DB_PASSWORD.');
const c = new pg.Client({ connectionString: url });
await c.connect();
try {
  await c.query(`do $$ begin if not exists (select from pg_roles where rolname = 'aso_app') then create role aso_app login nosuperuser nobypassrls; end if; end $$`);
  await c.query(`alter role aso_app password ${c.escapeLiteral(clave)}`);
  await migrate(drizzle(c), { migrationsFolder: fileURLToPath(new URL('../migraciones', import.meta.url)) });
  console.log('Base de datos al día.');
} finally { await c.end(); }
