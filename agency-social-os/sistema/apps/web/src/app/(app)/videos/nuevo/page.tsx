import { redirect } from 'next/navigation';
import { NuevoVideo } from '@/componentes/video';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { crearVideo } from '../../../acciones';
export const metadata = { title: 'Subir video' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string }> }) { const q = (await searchParams).cliente, { ctx } = await requerir(), xs = await listarClientes(ctx); if (!xs.length) redirect('/clientes/nuevo'); return <><div className="cab"><h1>Subir video</h1></div><NuevoVideo accion={crearVideo} {...(q && { inicial: q })} clientes={xs.map(({ id, nombre }) => ({ id, nombre }))} /></>; }
