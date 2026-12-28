import Link from 'next/link';
import type { Contexto } from '@/servicios/contexto';
import { caracas, deCaracas, esMes, hoy, mes as nombreMes, mesActual, sumarDias, sumarMes } from '@/lib/formato';
import { enRango } from '@/servicios/contenido';
import { Mes } from './calendario';
export async function CalendarioMes({ ctx, pedido, cliente = '', ruta, filtro, nivel: H = 'h2' }: { ctx: Contexto; pedido?: string | undefined; cliente?: string; ruta: (mes: string) => string; filtro?: (mes: string) => React.ReactNode; nivel?: 'h1' | 'h2' }) {
  const mes = esMes(pedido) ? pedido : mesActual(), primero = `${mes}-01`, ini = sumarDias(primero, -((new Date(primero).getUTCDay() + 6) % 7)), finMes = `${sumarMes(mes, 1)}-01`, dias: string[] = []; for (let d = ini; d < finMes || dias.length % 7; d = sumarDias(d, 1)) dias.push(d);
  const piezas = (await enRango(ctx, deCaracas(ini, '00:00'), deCaracas(sumarDias(dias.at(-1)!, 1), '00:00'), cliente || undefined)).map(({ p, c }) => ({ id: p.id, titulo: p.titulo, cliente: cliente ? '' : c.nombre, color: c.color, estado: p.estado, ...(({ fecha, hora }) => ({ fecha, hora }))(caracas(p.programadaPara)) }));
  return <><div className="cab"><H>{nombreMes(mes)}</H><div className="f"><Link className="btn" href={ruta(sumarMes(mes, -1))} aria-label="Mes anterior">←</Link><Link className="btn" href={ruta(mesActual())}>Hoy</Link><Link className="btn" href={ruta(sumarMes(mes, 1))} aria-label="Mes siguiente">→</Link></div></div>
    {filtro?.(mes)}<div data-guia="mes"><Mes key={`${mes}${cliente}`} dias={dias} mes={mes} hoy={hoy()} piezas={piezas} cliente={cliente} /></div><p className="sub solo-gr" style={{ marginTop: 12 }}>Arrastra una publicación para cambiar el día. Toca un número para crear una ese día.</p></>;
}
