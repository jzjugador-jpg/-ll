import { Avatar, Poster, tonos } from '@/componentes/piezas';
import { clienteRuta } from '@/lib/cliente';
import { cuando } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { porEstado } from '@/servicios/contenido';
/** Hoja que el programa de escritorio guarda en PDF para que el cliente vea lo que tiene por aprobar. */
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { agencia } = await requerir(), { ctx, c } = await clienteRuta((await params).id), xs = await porEstado(ctx, ['cliente'], c.id);
  return <><header className="marca" style={{ ...tonos(c.color), background: 'var(--c)', color: 'var(--t)' }}><Avatar c={c} t={48} /><div><h3>{c.nombre}</h3><small style={{ color: 'inherit' }}>Contenido de {agencia.nombre}</small></div></header>
    <main><h1 style={{ marginBottom: 24 }}>{xs.length === 1 ? 'Tienes 1 publicación por aprobar' : `Tienes ${xs.length} publicaciones por aprobar`}</h1><div className="muro hoja">{xs.map(({ p, tipoArchivo }, i) => { const video = tipoArchivo?.startsWith('video/'); return <article key={p.id}><Poster color={c.color} titulo={p.titulo} src={video ? null : p.archivoId && `/archivo/${p.archivoId}`} tipo={tipoArchivo} /><div className="v"><span className="sub">{cuando(p.programadaPara)} · {p.redes.join(', ')} · {p.formato}</span><h2>{i + 1}. {p.titulo}</h2><p className="texto">{p.copy}</p>{video && <p className="sub">El video va en un archivo aparte.</p>}</div></article>; })}</div><p style={{ marginTop: 24 }}>Respóndenos con el número de cada publicación: «aprobada» o qué te gustaría cambiar.</p></main></>;
}
