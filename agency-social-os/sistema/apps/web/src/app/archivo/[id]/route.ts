import { Readable } from 'node:stream';
import { almacen, firmaValida } from '@aso/almacen';
import { sesion } from '@/lib/sesion';
import { archivoDe, archivoFirmado, TIPOS } from '@/servicios/videos';
export async function GET(r: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, q = new URL(r.url).searchParams, firmado = firmaValida(id, q.get('e'), q.get('f')), s = firmado ? null : await sesion();
  const a = firmado ? await archivoFirmado(id) : s ? await archivoDe(s.ctx, id) : undefined; if (!a || !TIPOS.includes(a.tipo)) return new Response('No encontrado', { status: 404 });
  const directo = await almacen().enlaceDirecto(a.clave, 3600); if (directo) return new Response(null, { status: 302, headers: { location: directo, 'cache-control': 'private, max-age=1800' } });
  const h: Record<string, string> = { 'content-type': a.tipo, 'accept-ranges': 'bytes', 'cache-control': 'private, max-age=86400', 'content-disposition': `${q.has('bajar') ? 'attachment' : 'inline'}; filename*=UTF-8''${encodeURIComponent(a.nombre).replace(/['()*]/g, c => `%${c.charCodeAt(0).toString(16)}`)}` };
  const cuerpo = async (rango?: { desde: number; hasta: number }) => Readable.toWeb(await almacen().leer(a.clave, rango)) as unknown as ReadableStream;
  const m = /^bytes=(\d*)-(\d*)$/.exec(r.headers.get('range') ?? '');
  if (m && (m[1] || m[2])) {
    const desde = m[1] ? Number(m[1]) : Math.max(0, a.bytes - Number(m[2])), hasta = m[1] && m[2] ? Math.min(Number(m[2]), a.bytes - 1) : a.bytes - 1;
    if (desde > hasta) return new Response(null, { status: 416, headers: { 'content-range': `bytes */${a.bytes}` } });
    return new Response(await cuerpo({ desde, hasta }), { status: 206, headers: { ...h, 'content-range': `bytes ${desde}-${hasta}/${a.bytes}`, 'content-length': String(hasta - desde + 1) } });
  }
  return new Response(await cuerpo(), { headers: { ...h, 'content-length': String(a.bytes) } });
}
