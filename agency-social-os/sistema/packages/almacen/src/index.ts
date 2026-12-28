import { createHmac, timingSafeEqual } from 'node:crypto';
import { createReadStream, createWriteStream, existsSync } from 'node:fs';
import { mkdir, rm, stat } from 'node:fs/promises';
import { dirname, join, resolve, sep } from 'node:path';
import { Readable, Transform } from 'node:stream';
import { pipeline } from 'node:stream/promises';
import { DeleteObjectCommand, GetObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { Upload } from '@aws-sdk/lib-storage';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

export const LIMITE_BYTES = 2 * 1024 ** 3;
export class ArchivoMuyGrande extends Error {}

export interface Almacen {
  guardar(clave: string, tipo: string, datos: Readable): Promise<number>;
  leer(clave: string, rango?: { desde: number; hasta: number }): Promise<Readable>;
  borrar(clave: string): Promise<void>;
  /** Enlace directo temporal, o null si hay que servir el archivo desde la aplicación. */
  enlaceDirecto(clave: string, segundos: number): Promise<string | null>;
}

const contador = () => {
  let bytes = 0;
  const t = new Transform({ transform(c: Buffer, _e, cb) { bytes += c.length; cb(bytes > LIMITE_BYTES ? new ArchivoMuyGrande('El archivo supera 2 GB.') : null, c); } });
  return { t, bytes: () => bytes };
};

function raiz(): string {
  let d = process.cwd();
  while (!existsSync(join(d, 'pnpm-workspace.yaml')) && dirname(d) !== d) d = dirname(d);
  return d;
}

class Disco implements Almacen {
  private base = resolve(/* turbopackIgnore: true */ raiz(), process.env.ALMACEN_RUTA || './almacen');
  private ruta(clave: string) {
    const r = resolve(this.base, clave);
    if (!r.startsWith(this.base + sep)) throw new Error('Clave de archivo no válida.');
    return r;
  }
  async guardar(clave: string, _tipo: string, datos: Readable) {
    const r = this.ruta(clave), c = contador();
    await mkdir(dirname(r), { recursive: true });
    try { await pipeline(datos, c.t, createWriteStream(r, { flags: 'wx' })); } catch (e) { await rm(r, { force: true }); throw e; }
    return (await stat(r)).size;
  }
  async leer(clave: string, rango?: { desde: number; hasta: number }) { return createReadStream(this.ruta(clave), rango && { start: rango.desde, end: rango.hasta }); }
  async borrar(clave: string) { await rm(this.ruta(clave), { force: true }); }
  async enlaceDirecto() { return null; }
}

class S3 implements Almacen {
  private cubo = exigir('S3_BUCKET');
  private c = new S3Client({ region: process.env.S3_REGION || 'auto', ...(process.env.S3_ENDPOINT && { endpoint: process.env.S3_ENDPOINT }), credentials: { accessKeyId: exigir('S3_ACCESS_KEY_ID'), secretAccessKey: exigir('S3_SECRET_ACCESS_KEY') } });
  async guardar(clave: string, tipo: string, datos: Readable) {
    const c = contador(), cuerpo = datos.on('error', e => c.t.destroy(e)).pipe(c.t);
    await new Upload({ client: this.c, params: { Bucket: this.cubo, Key: clave, Body: cuerpo, ContentType: tipo } }).done();
    return c.bytes();
  }
  async leer(clave: string, rango?: { desde: number; hasta: number }) { return (await this.c.send(new GetObjectCommand({ Bucket: this.cubo, Key: clave, ...(rango && { Range: `bytes=${rango.desde}-${rango.hasta}` }) }))).Body as Readable; }
  async borrar(clave: string) { await this.c.send(new DeleteObjectCommand({ Bucket: this.cubo, Key: clave })); }
  async enlaceDirecto(clave: string, segundos: number) { return getSignedUrl(this.c, new GetObjectCommand({ Bucket: this.cubo, Key: clave }), { expiresIn: segundos }); }
}
function exigir(n: string) { const v = process.env[n]; if (!v) throw new Error(`Falta ${n} para guardar archivos en S3.`); return v; }

let actual: Almacen | undefined;
export const almacen = (): Almacen => (actual ??= process.env.ALMACEN === 's3' ? new S3() : new Disco());

const hmac = (id: string, vence: number) => createHmac('sha256', exigir('SECRETO')).update(`${id}.${vence}`).digest('base64url');
/** Ruta pública y temporal a un archivo, para clientes sin cuenta y para las redes. */
export function rutaFirmada(id: string, dias = 7): string { const e = Math.floor(Date.now() / 1000) + dias * 86400; return `/archivo/${id}?e=${e}&f=${hmac(id, e)}`; }
export function firmaValida(id: string, e: string | null, f: string | null): boolean {
  const vence = Number(e); if (!f || !Number.isInteger(vence) || vence < Date.now() / 1000) return false;
  const a = Buffer.from(hmac(id, vence)), b = Buffer.from(f); return a.length === b.length && timingSafeEqual(a, b);
}
