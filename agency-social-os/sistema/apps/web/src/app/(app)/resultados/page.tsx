import Link from 'next/link';
import { puede } from '@aso/shared';
import { Boton } from '@/componentes/formulario';
import { Imprimir } from '@/componentes/refrescar';
import { Informe } from '@/componentes/informe';
import { esMes, mes as nombre, mesActual, sumarMes } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { resultados } from '@/servicios/resultados';
import { crearEnlace } from '../../acciones';
export const metadata = { title: 'Resultados' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string; mes?: string }> }) {
  const { ctx } = await requerir(), q = await searchParams, xs = await listarClientes(ctx), c = xs.find(x => x.id === q.cliente) ?? xs[0], mes = esMes(q.mes) ? q.mes : mesActual(); if (!c) return <div className="vacio"><h1>Resultados</h1><p>Aparecen cuando publiques para un cliente.</p><Link className="btn p" href="/clientes/nuevo">Crear cliente</Link></div>;
  const ir = (cl: string, m: string) => `/resultados?cliente=${cl}&mes=${m}`;
  return <><div className="cab"><div><h1>{c.nombre}</h1><p>{nombre(mes)}</p></div><div className="f np"><Link className="btn" href={ir(c.id, sumarMes(mes, -1))} aria-label="Mes anterior">←</Link><Link className="btn" href={ir(c.id, sumarMes(mes, 1))} aria-label="Mes siguiente">→</Link><Imprimir /></div></div><div className="np v" style={{ marginBottom: 20 }}><nav className="seg" aria-label="Cliente" style={{ justifySelf: 'start' }}>{xs.map(x => <Link key={x.id} href={ir(x.id, mes)} aria-current={x.id === c.id ? 'page' : undefined}>{x.nombre}</Link>)}</nav></div>
    <Informe r={await resultados(ctx, c.id, mes)} crear={`/nueva?cliente=${c.id}`} />{puede(ctx.rol, 'clientes') && <section className="np v papel"><Boton whatsapp={c.contactoTel.replace(/\D/g, '')} accion={crearEnlace.bind(null, c.id, 'informe')}>Crear enlace para el cliente</Boton></section>}</>;
}
