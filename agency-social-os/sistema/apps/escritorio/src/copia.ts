/** Un solo archivo con todo: los datos y las imágenes y videos. Sirve para guardarlo aparte o pasarse a otra computadora. */
import { existsSync, mkdirSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import type { PGlite } from '@electric-sql/pglite';
import * as tar from 'tar';

const BD = 'bd.tar.gz', FICHA = 'agencia.json';
export async function crearCopia(archivo: string, bd: PGlite, datos: string) {
  const dir = mkdtempSync(join(datos, 'copiando-')), parte = `${archivo}.parte`;
  try {
    writeFileSync(join(dir, BD), Buffer.from(await (await bd.dumpDataDir('gzip')).arrayBuffer())); writeFileSync(join(dir, FICHA), JSON.stringify({ programa: 'agency-social-os', version: 1, fecha: new Date().toISOString() }));
    await tar.create({ file: parte, cwd: dir, portable: true }, [FICHA, BD]);
    if (existsSync(join(datos, 'archivos'))) await tar.update({ file: parte, cwd: datos, portable: true }, ['archivos', 'secreto.txt']);
    renameSync(parte, archivo);
  } finally { rmSync(dir, { recursive: true, force: true }); rmSync(parte, { force: true }); }
}
/** Pone los datos de una copia en lugar de los actuales, que quedan guardados aparte. Se usa con la base cerrada. */
export async function sacarCopia(archivo: string, datos: string) {
  const nueva = mkdtempSync(join(dirname(datos), 'aso-abriendo-'));
  try {
    try {
      await tar.extract({ file: archivo, cwd: nueva, strict: true, filter: (r, e) => /^(agencia\.json|bd\.tar\.gz|secreto\.txt|archivos(\/.*)?)$/.test(r) && 'type' in e && (e.type === 'File' || e.type === 'Directory') });
      if ((JSON.parse(readFileSync(join(nueva, FICHA), 'utf8')) as { programa?: string }).programa !== 'agency-social-os' || !existsSync(join(nueva, BD))) throw new Error('faltan partes');
    } catch (e) { throw new Error('Ese archivo no es una copia de Agency Social OS, o está dañado.', { cause: e }); }
    const { PGlite } = await import('@electric-sql/pglite'), bd = await PGlite.create({ dataDir: join(nueva, 'bd'), loadDataDir: new Blob([readFileSync(join(nueva, BD))]) }); await bd.close();
    rmSync(join(nueva, BD)); rmSync(join(nueva, FICHA)); mkdirSync(join(nueva, 'archivos'), { recursive: true });
    const guardados = `${datos}-antes-${new Date().toISOString().replace(/[:.]/g, '-')}`; if (existsSync(datos)) renameSync(datos, guardados);
    try { renameSync(nueva, datos); } catch (e) { if (existsSync(guardados)) renameSync(guardados, datos); throw e; }
    return guardados;
  } catch (e) { rmSync(nueva, { recursive: true, force: true }); throw e; }
}
