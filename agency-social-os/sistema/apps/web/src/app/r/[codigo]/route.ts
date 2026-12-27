import { abrirCorto } from '@/servicios/contenido';
export async function GET(_: Request, { params }: { params: Promise<{ codigo: string }> }) { const d = await abrirCorto((await params).codigo); return d ? new Response(null, { status: 302, headers: { location: d, 'cache-control': 'no-store' } }) : new Response('Este enlace no existe', { status: 404 }); }
