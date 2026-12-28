/** Se carga antes de las pruebas de packages/db: comprueba que la base integrada cumple las mismas garantías que PostgreSQL. */
import { fileURLToPath } from 'node:url';
import { abrirBd } from '../src/bd.ts';
await abrirBd(undefined, fileURLToPath(new URL('../../../packages/db/migraciones', import.meta.url)));
