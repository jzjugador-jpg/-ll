import Link from 'next/link';
import { enEscritorio, puede } from '@aso/shared';
import { Pdf } from '@/componentes/escritorio';
import { Boton } from '@/componentes/formulario';
import { Crear, Post } from '@/componentes/post';
import { clienteRuta } from '@/lib/cliente';
import { porEstado } from '@/servicios/contenido';
import { crearEnlace } from '../../../acciones';
export default async function Pagina({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ nuevo?: string }> }) {
  const { id } = await params, { ctx, c } = await clienteRuta(id), xs = c.archivado ? [] : await porEstado(ctx, ['borrador', 'revision', 'cliente', 'programada', 'publicada'], id), de = (...e: string[]) => xs.filter(f => e.includes(f.p.estado)), nuevo = !!(await searchParams).nuevo, hechas = de('publicada').reverse();
  const Grupo = ({ t, d, e }: { t: string; d: string; e: typeof xs }) => e.length ? <section><h2>{t}</h2><p className="sub" style={{ margin: '-10px 0 14px' }}>{d}</p><div className="posts">{e.slice(0, 12).map(f => <Post key={f.p.id} f={f} />)}</div>{e.length > 12 && <p style={{ marginTop: 14 }}><Link href={`/clientes/${id}/calendario`}>Ver las {e.length} en el calendario</Link></p>}</section> : null;
  return <>{!c.archivado && <section style={{ margin: 0 }}><h2>{nuevo ? `${c.nombre} está listo. ¿Qué hacemos primero?` : '¿Qué quieres crear?'}</h2><Crear id={id} /></section>}
    <Grupo t="Por terminar" d="Complétalas y envíalas." e={de('borrador', 'revision')} />
    {de('cliente').length > 0 && <Grupo t={`Esperan a ${c.contactoNombre || c.nombre}`} d={enEscritorio() ? 'Cuando te responda, ábrelas y anótalo.' : 'Se programan solas cuando las apruebe.'} e={de('cliente')} />}
    {de('cliente').length > 0 && puede(ctx.rol, 'clientes') && <div className="v papel" style={{ marginTop: 18, justifyItems: 'start' }}>{enEscritorio() ? <Pdf ruta={`/imprimir/aprobar/${id}`} nombre={`${c.nombre}: por aprobar`}>Guardar PDF para que apruebe</Pdf> : <Boton whatsapp={c.contactoTel.replace(/\D/g, '')} accion={crearEnlace.bind(null, id, 'aprobacion')}>Crear enlace para que apruebe</Boton>}</div>}
    <Grupo t="Programadas" d="Aprobadas y con fecha." e={de('programada')} /><Grupo t="Publicadas" d="Duplícalas o conviértelas a otro formato para reutilizarlas." e={hechas} />
    {!xs.length && !c.archivado && <p className="sub" style={{ marginTop: 28 }}>Lo que crees para {c.nombre} aparecerá aquí.</p>}</>;
}
