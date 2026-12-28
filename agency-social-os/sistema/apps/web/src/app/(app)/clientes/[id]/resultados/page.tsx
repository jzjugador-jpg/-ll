import Link from 'next/link';
import { puede } from '@aso/shared';
import { Boton } from '@/componentes/formulario';
import { Informe } from '@/componentes/informe';
import { Imprimir } from '@/componentes/refrescar';
import { clienteRuta } from '@/lib/cliente';
import { esMes, mes as nombre, mesActual, sumarMes } from '@/lib/formato';
import { resultados } from '@/servicios/resultados';
import { crearEnlace } from '../../../../acciones';
export const metadata = { title: 'Resultados' };
export default async function Pagina({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ mes?: string }> }) {
  const { id } = await params, { ctx, c } = await clienteRuta(id), q = (await searchParams).mes, mes = esMes(q) ? q : mesActual(), ir = (m: string) => `/clientes/${id}/resultados?mes=${m}`;
  return <><div className="cab"><h2>{nombre(mes)}</h2><div className="f np"><Link className="btn" href={ir(sumarMes(mes, -1))} aria-label="Mes anterior">←</Link><Link className="btn" href={ir(sumarMes(mes, 1))} aria-label="Mes siguiente">→</Link><Imprimir /></div></div>
    <Informe r={await resultados(ctx, id, mes)} crear={`/nueva?cliente=${id}`} />{puede(ctx.rol, 'clientes') && !c.archivado && <section className="np caja v papel"><h2>Muéstraselos a {c.contactoNombre || c.nombre}</h2><p className="sub">Verá estos resultados en una página propia, sin crear cuenta.</p><Boton whatsapp={c.contactoTel.replace(/\D/g, '')} accion={crearEnlace.bind(null, id, 'informe')}>Crear enlace para el cliente</Boton></section>}</>;
}
