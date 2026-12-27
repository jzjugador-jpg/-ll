import Link from 'next/link';
import { Mes } from '@/componentes/calendario';
import { caracas, deCaracas, esMes, hoy, mes as nombreMes, mesActual, sumarDias, sumarMes } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { enRango } from '@/servicios/contenido';
export const metadata = { title: 'Calendario' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ mes?: string; cliente?: string }> }) {
  const q = await searchParams, { ctx } = await requerir(), mes = esMes(q.mes) ? q.mes : mesActual(), clientes = await listarClientes(ctx), cliente = clientes.find(c => c.id === q.cliente)?.id ?? '';
  const primero = `${mes}-01`, ini = sumarDias(primero, -((new Date(primero).getUTCDay() + 6) % 7)), finMes = `${sumarMes(mes, 1)}-01`, dias: string[] = []; for (let d = ini; d < finMes || dias.length % 7; d = sumarDias(d, 1)) dias.push(d);
  const piezas = (await enRango(ctx, deCaracas(ini, '00:00'), deCaracas(sumarDias(dias.at(-1)!, 1), '00:00'), cliente || undefined)).map(({ p, c }) => ({ id: p.id, titulo: p.titulo, cliente: c.nombre, color: c.color, estado: p.estado, ...(({ fecha, hora }) => ({ fecha, hora }))(caracas(p.programadaPara)) }));
  const ir = (m: string, c = cliente) => `/calendario?mes=${m}${c ? `&cliente=${c}` : ''}`;
  return <><div className="cab"><h1>{nombreMes(mes)}</h1><div className="f"><Link className="btn" href={ir(sumarMes(mes, -1))} aria-label="Mes anterior">←</Link><Link className="btn" href={ir(mesActual())}>Hoy</Link><Link className="btn" href={ir(sumarMes(mes, 1))} aria-label="Mes siguiente">→</Link></div></div>
    <div style={{ marginBottom: 18 }}><nav className="seg" aria-label="Filtrar por cliente"><Link href={ir(mes, '')} aria-current={!cliente ? 'page' : undefined}>Todos</Link>{clientes.map(c => <Link key={c.id} href={ir(mes, c.id)} aria-current={cliente === c.id ? 'page' : undefined}>{c.nombre}</Link>)}</nav></div>
    <Mes key={`${mes}${cliente}`} dias={dias} mes={mes} hoy={hoy()} piezas={piezas} cliente={cliente} /><p className="sub solo-gr" style={{ marginTop: 12 }}>Arrastra una publicación para cambiar el día. Toca un número para crear una ese día.</p></>;
}
