import { createHmac } from 'node:crypto';
import { lookup as resolver } from 'node:dns';
import { request as https } from 'node:https';
import { request as http } from 'node:http';
import { BlockList, isIP, type LookupFunction } from 'node:net';
import type { Red } from '@aso/shared';

export interface Envio { id: string; red: Red; texto: string; primerComentario: string; medio: { url: string; tipo: string } | { nombre: string; tipo: string; base64: string } | null; cliente: string }
export type Resultado = { estado: 'enviado'; url: string } | { estado: 'por_confirmar' };
/** Un fallo que no se arregla repitiendo: datos rechazados o conexión mal configurada. */
export class ErrorDefinitivo extends Error {}

/** Puerto de publicación. Para sumar Meta, TikTok o LinkedIn directo se escribe otra clase; el resto no cambia. */
export interface SocialPublisherAdapter { publicar(e: Envio): Promise<Resultado> }

/** Una persona publica a mano y lo confirma en la aplicación. */
export class PublicadorManual implements SocialPublisherAdapter { async publicar(): Promise<Resultado> { return { estado: 'por_confirmar' }; } }

const privadas = new BlockList();
for (const [r, n] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16], ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15], ['224.0.0.0', 3]] as const) privadas.addSubnet(r, n, 'ipv4');
for (const [r, n] of [['::', 128], ['::1', 128], ['fc00::', 7], ['fe80::', 10], ['ff00::', 8], ['64:ff9b::', 96]] as const) privadas.addSubnet(r, n, 'ipv6');
export const esPrivada = (ip: string) => { const v = isIP(ip); return v === 0 || privadas.check(ip, v === 6 ? 'ipv6' : 'ipv4'); };

/** Resuelve y revisa en el mismo paso: la dirección validada es la que se usa. */
const lookupPublico: LookupFunction = (host, op, cb) => resolver(host, { ...op, all: true }, (err, dirs) => {
  if (err) return cb(err, '', 0);
  if (!dirs.length || dirs.some(d => esPrivada(d.address))) return cb(new ErrorDefinitivo('La dirección de la conexión apunta a una red privada.') as NodeJS.ErrnoException, '', 0);
  if (op.all) (cb as unknown as (e: null, d: typeof dirs) => void)(null, dirs); else cb(null, dirs[0]!.address, dirs[0]!.family);
});

/** Envía a Make, Zapier, n8n, Ayrshare u otro agregador que ya tenga las cuentas conectadas. */
export class PublicadorWebhook implements SocialPublisherAdapter {
  private url: string; private secreto: string; private local: boolean;
  constructor(url: string, secreto: string, permitirLocal = process.env.WEBHOOK_LOCAL === 'si') { this.url = url; this.secreto = secreto; this.local = permitirLocal; }
  async publicar(e: Envio): Promise<Resultado> {
    const u = new URL(this.url), cuerpo = JSON.stringify(e), ts = String(Math.floor(Date.now() / 1000));
    if (!this.local && (u.protocol !== 'https:' || (isIP(u.hostname.replace(/^\[|\]$/g, '')) && esPrivada(u.hostname.replace(/^\[|\]$/g, ''))))) throw new ErrorDefinitivo('La conexión debe ser una dirección https pública.');
    const { codigo, texto } = await new Promise<{ codigo: number; texto: string }>((ok, mal) => {
      const r = (u.protocol === 'https:' ? https : http)(u, { method: 'POST', timeout: 30_000, ...(!this.local && { lookup: lookupPublico }), headers: { 'content-type': 'application/json', 'content-length': Buffer.byteLength(cuerpo), 'idempotency-key': e.id, 'x-aso-fecha': ts, 'x-aso-firma': createHmac('sha256', this.secreto).update(`${ts}.${cuerpo}`).digest('hex') } }, res => {
        let s = ''; res.setEncoding('utf8'); res.on('data', c => { if (s.length < 10_000) s += c; }); res.on('end', () => ok({ codigo: res.statusCode ?? 0, texto: s })); res.on('error', mal);
      });
      r.on('timeout', () => r.destroy(new Error('La conexión no respondió en 30 segundos.'))); r.on('error', mal); r.end(cuerpo);
    });
    if (codigo === 408 || codigo === 429 || codigo >= 500) throw new Error(`La conexión falló por ahora (código ${codigo}).`);
    if (codigo < 200 || codigo >= 300) throw new ErrorDefinitivo(`La conexión rechazó la publicación (código ${codigo}).`);
    // Recibido no es publicado: solo se da por publicada si devuelve el enlace final.
    try { const x = JSON.parse(texto) as { url?: unknown }; if (typeof x.url === 'string' && /^https?:\/\//.test(x.url)) return { estado: 'enviado', url: x.url }; } catch { /* respuesta sin JSON */ }
    return { estado: 'por_confirmar' };
  }
}
