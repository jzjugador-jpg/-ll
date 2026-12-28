import Link from 'next/link';
import { Refrescar } from '@/componentes/refrescar';
import { clienteRuta } from '@/lib/cliente';
import { hace } from '@/lib/formato';
import { listarVideos } from '@/servicios/videos';
export const metadata = { title: 'Videos' }; const N = { subido: 'Subido', en_cola: 'En espera', procesando: 'Editando…', listo: 'Listo', error: 'Falló' };
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, { ctx } = await clienteRuta(id), xs = (await listarVideos(ctx)).filter(x => x.c.id === id), nuevo = <Link className="btn p" href={`/videos/nuevo?cliente=${id}`}>Subir video</Link>;
  return xs.length ? <><div className="cab"><h2>Videos</h2>{nuevo}</div>{xs.some(x => x.v.estado === 'en_cola' || x.v.estado === 'procesando') && <Refrescar />}<div className="v papel" style={{ gap: 10 }}>{xs.map(({ v }) => <Link key={v.id} href={`/videos/${v.id}`} className="fila" style={{ gridTemplateColumns: 'minmax(0,1fr) auto', paddingLeft: 18 }}><span className="v" style={{ gap: 2 }}><b>{v.titulo}</b><small>{hace(v.creado)}</small></span><span className={`et ${v.estado === 'error' ? 'mal' : v.estado === 'listo' ? 'bien' : ''}`}>{N[v.estado]}</span></Link>)}</div></>
    : <div className="vacio"><h2>Sube tu primera grabación</h2><p>Quitamos las pausas, la pasamos a vertical y le ponemos el audio del micrófono.</p>{nuevo}</div>;
}
