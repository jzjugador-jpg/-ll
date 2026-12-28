import Link from 'next/link';
import { redirect } from 'next/navigation';
import { FORMATOS, puede } from '@aso/shared';
import { Editor } from '@/componentes/editor';
import { Icono } from '@/componentes/icono';
import { Avatar } from '@/componentes/piezas';
import { paraEditor } from '@/lib/editor';
import { hoy, sumarDias } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { guardarPublicacion } from '../../acciones';
export const metadata = { title: 'Nueva publicación' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string; fecha?: string; formato?: string; pilar?: string }> }) {
  const q = await searchParams, { ctx } = await requerir(), xs = await listarClientes(ctx); if (!xs.length) redirect('/clientes/nuevo'); const c = xs.find(x => x.id === q.cliente) ?? (xs.length === 1 ? xs[0] : undefined), fecha = /^\d{4}-\d{2}-\d{2}$/.test(q.fecha ?? '') ? q.fecha! : '';
  if (!c) return <><div className="cab"><h1>¿Para quién es?</h1></div><div className="tarjetas">{xs.map(x => <Link key={x.id} className="tarjeta" href={`/nueva?cliente=${x.id}${fecha && `&fecha=${fecha}`}`}><span className="f" style={{ flexWrap: 'nowrap' }}><Avatar c={x} t={48} /><h3>{x.nombre}</h3></span></Link>)}</div></>;
  return <><div className="cab"><div><Link className="volver" href={`/clientes/${c.id}`}><Icono n="atras" t={18} />{c.nombre}</Link><h1>Nueva publicación</h1></div></div><Editor nueva envia={puede(ctx.rol, 'clientes')} accion={guardarPublicacion.bind(null, null)} c={paraEditor(c)} v={{ titulo: '', copy: '', formato: FORMATOS.find(f => f === q.formato) ?? 'Imagen', pilar: q.pilar && c.pilares.includes(q.pilar) ? q.pilar : c.pilares[0] ?? '', redes: c.redes, textos: {}, primerComentario: '', fecha: fecha || sumarDias(hoy(), 1), hora: '12:00', archivo: null }} /></>;
}
