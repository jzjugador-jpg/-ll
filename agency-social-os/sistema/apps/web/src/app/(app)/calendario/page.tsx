import Link from 'next/link';
import { CalendarioMes } from '@/componentes/calendario-mes';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
export const metadata = { title: 'Calendario' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ mes?: string; cliente?: string }> }) {
  const q = await searchParams, { ctx } = await requerir(), xs = await listarClientes(ctx), cliente = xs.find(c => c.id === q.cliente)?.id ?? '', ir = (m: string, c = cliente) => `/calendario?mes=${m}${c ? `&cliente=${c}` : ''}`;
  return <CalendarioMes nivel="h1" ctx={ctx} pedido={q.mes} cliente={cliente} ruta={ir} filtro={mes => xs.length > 1 && <div style={{ marginBottom: 18 }}><nav className="seg" aria-label="Filtrar por cliente"><Link href={ir(mes, '')} aria-current={!cliente ? 'page' : undefined}>Todos</Link>{xs.map(c => <Link key={c.id} href={ir(mes, c.id)} aria-current={cliente === c.id ? 'page' : undefined}>{c.nombre}</Link>)}</nav></div>} />;
}
