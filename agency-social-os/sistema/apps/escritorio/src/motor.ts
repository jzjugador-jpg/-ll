/** Todo lo que antes hacía el servidor, en un solo proceso dentro del programa: base de datos, páginas, publicación y video. */
import { randomBytes, timingSafeEqual } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createServer, type RequestListener, type Server } from 'node:http';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { arrancarLocal, novedad, type Novedad } from '../../jobs/src/local.ts';
import { abrirBd } from './bd.ts';
import { crearCopia, sacarCopia } from './copia.ts';
import { EditorLocal } from './editor.ts';

export interface Inicio { datos: string; recursos: string; llave: string; puerto: number; ia: string }
export type AlMotor = { hacer: 'empezar'; inicio: Inicio } | { hacer: 'copia'; archivo: string } | { hacer: 'restaurar'; archivo: string; datos: string } | { hacer: 'ia'; llave: string } | { hacer: 'cerrar' };
export type DelMotor = { listo: number } | { fallo: string } | { copia: true | string } | { restaurada: true | string } | { aviso: Novedad } | { cerrado: true };

const puerta = process.parentPort, decir = (m: DelMotor) => puerta.postMessage(m);
let cerrar: (() => Promise<void>) | undefined, copiar: ((archivo: string) => Promise<void>) | undefined;
const ponerIA = (k: string) => { if (k) process.env.ANTHROPIC_API_KEY = k; else delete process.env.ANTHROPIC_API_KEY; };

async function empezar(i: Inicio) {
  const en = (...x: string[]) => join(i.datos, ...x), exe = process.platform === 'win32' ? '.exe' : '', secreto = en('secreto.txt');
  mkdirSync(en('archivos'), { recursive: true });
  if (!existsSync(secreto)) writeFileSync(secreto, randomBytes(32).toString('hex'), { mode: 0o600 });
  Object.assign(process.env, { NODE_ENV: 'production', ESCRITORIO: 'si', EJEMPLO: 'si', REGISTRO: 'abierto', ALMACEN: 'disco', ALMACEN_RUTA: en('archivos'), SECRETO: readFileSync(secreto, 'utf8'), NEXT_TELEMETRY_DISABLED: '1' }); ponerIA(i.ia);
  const migraciones = join(i.recursos, 'migraciones'), bd = await abrirConRespaldo(en('bd'), en('copias'), migraciones);

  // Las páginas solo responden a la ventana del programa: cada vez que se abre hay una llave nueva que nadie más conoce.
  const llave = Buffer.from(i.llave), pasa = (v: unknown) => { const b = Buffer.from(String(v ?? '')); return b.length === llave.length && timingSafeEqual(b, llave); };
  let atender: RequestListener = (_q, r) => { r.writeHead(503).end(); };
  const web = createServer((q, r) => { if (!pasa(q.headers['x-aso-llave'])) { r.writeHead(403, { 'content-type': 'text/plain; charset=utf-8' }).end('Abre Agency Social OS desde su icono.'); return; } delete q.headers['x-aso-llave']; void atender(q, r); });
  web.requestTimeout = 0; // subir un video grande puede tardar
  const puerto = await escuchar(web, i.puerto); process.env.APP_URL = `http://127.0.0.1:${puerto}`;
  const dir = join(i.recursos, 'web', 'apps', 'web'); process.chdir(dir);
  process.env.__NEXT_PRIVATE_STANDALONE_CONFIG = readFileSync(join(dir, 'config.json'), 'utf8');
  const next = createRequire(join(dir, 'config.json'))('next') as (o: object) => { prepare(): Promise<void>; getRequestHandler(): RequestListener };
  const app = next({ dev: false, dir, hostname: '127.0.0.1', port: puerto, customServer: true, httpServer: web });
  await app.prepare(); atender = app.getRequestHandler();

  const voz = join(i.recursos, 'voz'), editor = new EditorLocal(join(i.recursos, 'motor', 'proceso-video.cjs'), { ffmpeg: join(i.recursos, 'medios', `ffmpeg${exe}`), fuentes: join(i.recursos, 'fuentes'), voz });
  const parar = arrancarLocal({ editor, alTerminar: (cola, d) => void novedad(cola, d).then(n => { if (n) decir({ aviso: n }); }, e => console.error('Aviso:', (e as Error).message)) });
  copiar = async archivo => { await crearCopia(archivo, bd, i.datos); };
  cerrar = async () => { editor.cerrar(); await parar(); web.close(); web.closeAllConnections(); await bd.close(); };
  decir({ listo: puerto });
  await respaldoDelDia(bd, en('copias'));
}
const escuchar = (s: Server, puerto: number) => new Promise<number>((ok, mal) => {
  // Si otro programa ocupa el puerto de siempre, se usa cualquiera libre.
  s.once('error', (e: NodeJS.ErrnoException) => (puerto && ['EADDRINUSE', 'EACCES'].includes(e.code ?? '') ? escuchar(s, 0).then(ok, mal) : mal(e)));
  s.listen(puerto, '127.0.0.1', () => ok((s.address() as { port: number }).port));
});

const DIAS = 7, respaldos = (c: string) => (existsSync(c) ? readdirSync(c).filter(f => /^\d{4}-\d\d-\d\d\.tar\.gz$/.test(f)).sort() : []);
/** Un respaldo de los datos por día de uso; se conservan los últimos siete. */
async function respaldoDelDia(bd: Awaited<ReturnType<typeof abrirBd>>, carpeta: string) {
  try {
    const hoy = `${new Date().toISOString().slice(0, 10)}.tar.gz`; if (respaldos(carpeta).includes(hoy)) return;
    mkdirSync(carpeta, { recursive: true }); const f = await bd.dumpDataDir('gzip'), listo = join(carpeta, hoy);
    writeFileSync(`${listo}.parte`, Buffer.from(await f.arrayBuffer())); renameSync(`${listo}.parte`, listo);
    for (const v of respaldos(carpeta).slice(0, -DIAS)) rmSync(join(carpeta, v), { force: true });
  } catch (e) { console.error('Respaldo:', (e as Error).message); }
}
/** Si los datos se dañaron, por un apagón por ejemplo, los aparta sin borrarlos y abre el último respaldo que funcione. */
async function abrirConRespaldo(carpeta: string, copias: string, migraciones: string) {
  try { return await abrirBd(carpeta, migraciones); } catch (e) {
    console.error('La base de datos no abrió:', e); const xs = respaldos(copias).reverse(); if (!existsSync(carpeta) || !xs.length) throw e;
    renameSync(carpeta, `${carpeta}-dañada-${Date.now()}`);
    for (const f of xs) try { const bd = await abrirBd(carpeta, migraciones, new Blob([readFileSync(join(copias, f))])); decir({ aviso: { titulo: 'Recuperamos tus datos', cuerpo: `El programa se cerró mal la última vez. Abrimos el respaldo del ${f.slice(0, 10)}.`, ruta: '/hoy' } }); return bd; } catch (e2) { console.error(f, e2); rmSync(carpeta, { recursive: true, force: true }); }
    throw e;
  }
}
puerta.on('message', async ({ data }: { data: AlMotor }) => {
  if (data.hacer === 'empezar') await empezar(data.inicio).catch(e => { console.error(e); decir({ fallo: (e as Error).message }); });
  if (data.hacer === 'ia') ponerIA(data.llave);
  if (data.hacer === 'copia') await (copiar?.(data.archivo) ?? Promise.reject(new Error('Todavía está abriendo.'))).then(() => decir({ copia: true }), e => { console.error(e); decir({ copia: (e as Error).message }); });
  if (data.hacer === 'restaurar') await sacarCopia(data.archivo, data.datos).then(() => decir({ restaurada: true }), e => { console.error(e); decir({ restaurada: (e as Error).message }); });
  if (data.hacer === 'cerrar') { await cerrar?.().catch(e => console.error(e)); decir({ cerrado: true }); setTimeout(() => process.exit(0), 200); }
});
