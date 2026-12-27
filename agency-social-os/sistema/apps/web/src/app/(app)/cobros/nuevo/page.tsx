import { redirect } from 'next/navigation';
import Link from 'next/link';
import { puede } from '@aso/shared';
import { NuevoCobro } from '@/componentes/cobro';
import { hoy, mes, mesActual, sumarDias } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { tasaHoy } from '@/servicios/cobros';
import { crearProforma } from '../../../acciones';
export const metadata = { title: 'Cobrar' }; const dec = (n: number) => (n ? (n / 100).toFixed(2).replace('.', ',') : '');
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string }> }) {
  const { ctx, agencia } = await requerir(); if (!puede(ctx.rol, 'cobros')) redirect('/hoy'); const xs = await listarClientes(ctx); if (!xs.length) redirect('/clientes/nuevo'); const tasa = await tasaHoy(ctx), q = (await searchParams).cliente;
  return <><div className="cab"><div><h1>Cobrar</h1><p>Creas una proforma. La factura se emite después, con tu número de control.</p></div></div>{tasa ? <NuevoCobro accion={crearProforma} clientes={xs.map(c => ({ id: c.id, nombre: c.nombre, usd: dec(c.mensualCent), retIva: c.retIva, islr: dec(c.islrCentesimas), plan: c.plan }))} inicial={xs.find(c => c.id === q)?.id ?? xs[0]!.id} tasa={tasa} especial={agencia.especial} vence={sumarDias(hoy(), 7)} mes={mes(mesActual()).toLowerCase()} /> : <div className="vacio"><h2>Falta la tasa BCV de hoy</h2><Link className="btn p" href="/cobros">Escribir la tasa</Link></div>}</>;
}
