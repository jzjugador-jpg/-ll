import Link from 'next/link';
import { requerir } from '@/lib/sesion';
import { hace } from '@/lib/formato';
import { Refrescar } from '@/componentes/refrescar';
import { listarVideos } from '@/servicios/videos';
export const metadata = { title: 'Videos' }; const N = { subido: 'Subido', en_cola: 'En espera', procesando: 'Editando…', listo: 'Listo', error: 'Falló' };
export default async function Pagina() { const { ctx } = await requerir(), xs = await listarVideos(ctx); return <><div className="cab"><h1>Videos</h1>{xs.length > 0 && <Link className="btn p" href="/videos/nuevo">Subir video</Link>}</div>{xs.some(x => x.v.estado === 'en_cola' || x.v.estado === 'procesando') && <Refrescar />}{xs.length ? <div className="v papel" style={{ gap: 10 }}>{xs.map(({ v, c }) => <Link key={v.id} href={`/videos/${v.id}`} className="btn fila sola" style={{ gridTemplateColumns: 'minmax(0,1fr) auto' }}><span className="v" style={{ gap: 2 }}><b>{v.titulo}</b><small>{c.nombre}, {hace(v.creado)}</small></span><span className={`et ${v.estado === 'error' ? 'mal' : ''}`}>{N[v.estado]}</span></Link>)}</div> : <div className="vacio"><h2>Sube tu primera grabación</h2><p>Quitamos las pausas, la pasamos a vertical y le ponemos el audio del micrófono.</p><Link className="btn p" href="/videos/nuevo">Subir video</Link></div>}</>; }
