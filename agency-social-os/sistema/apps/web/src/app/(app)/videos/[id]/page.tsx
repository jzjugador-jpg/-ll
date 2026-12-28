import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ErrorApp } from '@aso/shared';
import { Icono } from '@/componentes/icono';
import { Formulario } from '@/componentes/formulario';
import { Refrescar } from '@/componentes/refrescar';
import { Opciones, Revision } from '@/componentes/video';
import { requerir } from '@/lib/sesion';
import { verVideo } from '@/servicios/videos';
import { reprocesar } from '../../../acciones';
export default async function Pagina({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ v?: string }> }) {
  const { ctx } = await requerir(), { id } = await params, x = await verVideo(ctx, id).catch(e => { if (e instanceof ErrorApp) notFound(); throw e; }), { v, c, versiones, comentarios } = x, q = (await searchParams).v, ver = q === 'original' ? undefined : versiones.find(z => String(z.numero) === q) ?? versiones[0], ocupado = v.estado === 'en_cola' || v.estado === 'procesando', r = ver?.resultado;
  return <>{ocupado && <Refrescar />}<div className="cab"><div><Link className="volver" href={`/clientes/${c.id}/videos`}><Icono n="atras" t={18} />{c.nombre}</Link><h1 style={{ marginTop: 6 }}>{v.titulo}</h1></div></div>{ocupado && <p className="ok" role="status" style={{ marginBottom: 18 }}>{v.estado === 'en_cola' ? 'Tu video está en espera.' : 'Estamos editando tu video.'} Puedes cerrar esta página.</p>}{v.estado === 'error' && <p className="aviso" style={{ marginBottom: 18 }}>{v.error}</p>}
    <div className="dos"><div><nav className="seg" aria-label="Versiones" style={{ marginBottom: 14 }}><Link href="?v=original" aria-current={!ver ? 'page' : undefined}>Original</Link>{versiones.map(z => <Link key={z.id} href={`?v=${z.numero}`} aria-current={ver?.id === z.id ? 'page' : undefined}>Versión {z.numero}</Link>)}</nav><Revision key={ver?.id ?? 'o'} id={id} src={`/archivo/${ver?.archivoId ?? v.videoArchivoId}`} comentarios={comentarios.map(({ id, autor, texto, segundo, resuelto }) => ({ id, autor, texto, segundo, resuelto }))} /></div>
      <aside className="v">{r && <div className="caja v"><h2>Versión {ver!.numero}</h2><dl className="datos">{r.duracion !== undefined && <><dt>Dura</dt><dd>{r.duracion} s</dd></>}{!!r.segundosCortados && <><dt>Pausas quitadas</dt><dd>{r.segundosCortados} s</dd></>}{r.desfaseMs !== undefined && (r.confianza ?? 0) >= 0.2 && <><dt>Audio movido</dt><dd>{(r.desfaseMs / 1000).toFixed(2)} s</dd></>}</dl>{r.avisos?.map(a => <p key={a} className="aviso">{a}</p>)}<a className="btn" href={`/archivo/${ver!.archivoId}?bajar`}>Descargar</a></div>}
        {!ocupado && <div className="caja"><Formulario accion={reprocesar.bind(null, id)}><Opciones v={v.opciones} audio={!!v.audioArchivoId} /><button>{versiones.length ? 'Hacer otra versión' : 'Editar de nuevo'}</button></Formulario></div>}</aside></div></>;
}
