import { redirect } from 'next/navigation';
import { Editor } from '@/componentes/editor';
import { paraEditor } from '@/lib/editor';
import { hoy, sumarDias } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { guardarPublicacion } from '../../acciones';
export const metadata = { title: 'Nueva publicación' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string; fecha?: string; formato?: string; pilar?: string }> }) {
  const q = await searchParams, { ctx } = await requerir(), xs = await listarClientes(ctx); if (!xs.length) redirect('/clientes/nuevo'); const c = xs.find(x => x.id === q.cliente) ?? xs[0]!;
  return <><div className="cab"><h1>Nueva publicación</h1></div><Editor nueva accion={guardarPublicacion.bind(null, null)} clientes={xs.map(paraEditor)} v={{ clienteId: c.id, titulo: '', copy: '', formato: q.formato ?? 'Imagen', pilar: q.pilar && c.pilares.includes(q.pilar) ? q.pilar : c.pilares[0] ?? '', redes: c.redes, textos: {}, primerComentario: '', fecha: /^\d{4}-\d{2}-\d{2}$/.test(q.fecha ?? '') ? q.fecha! : sumarDias(hoy(), 1), hora: '12:00', archivo: null }} /></>;
}
