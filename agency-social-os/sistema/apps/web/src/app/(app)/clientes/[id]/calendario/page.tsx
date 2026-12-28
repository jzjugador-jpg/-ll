import { CalendarioMes } from '@/componentes/calendario-mes';
import { clienteRuta } from '@/lib/cliente';
export const metadata = { title: 'Calendario' };
export default async function Pagina({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ mes?: string }> }) { const { id } = await params, { ctx } = await clienteRuta(id); return <CalendarioMes ctx={ctx} pedido={(await searchParams).mes} cliente={id} ruta={m => `/clientes/${id}/calendario?mes=${m}`} />; }
