import { Readable } from 'node:stream';
import { ErrorApp } from '@aso/shared';
import { origenPermitido, sesion } from '@/lib/sesion';
import { subir } from '@/servicios/videos';
export async function POST(r: Request) {
  if (!origenPermitido(r.headers.get('origin'))) return Response.json({ error: 'Origen no permitido.' }, { status: 403 });
  const s = await sesion(); if (!s) return Response.json({ error: 'Tu sesión venció. Entra otra vez.' }, { status: 401 });
  if (!r.body) return Response.json({ error: 'El archivo está vacío.' }, { status: 400 });
  try { return Response.json(await subir(s.ctx, new URL(r.url).searchParams.get('nombre') || 'archivo', (r.headers.get('content-type') ?? '').split(';')[0]!, Readable.fromWeb(r.body as Parameters<typeof Readable.fromWeb>[0]))); }
  catch (e) { if (e instanceof ErrorApp) return Response.json({ error: e.message }, { status: 400 }); console.error(e); return Response.json({ error: 'No se pudo guardar el archivo.' }, { status: 500 }); }
}
