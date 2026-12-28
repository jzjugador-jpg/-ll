import { notFound, redirect } from 'next/navigation';
import { enEscritorio, ErrorApp, puede } from '@aso/shared';
import { FichaCliente } from '@/componentes/ficha-cliente';
import { requerir } from '@/lib/sesion';
import { obtenerCliente } from '@/servicios/clientes';
import { archivoDe } from '@/servicios/videos';
import { guardarCliente } from '../../../../acciones';
export const metadata = { title: 'Editar cliente' };
const dec = (n: number) => (n ? (n / 100).toFixed(2).replace('.', ',') : '');
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) { const { ctx } = await requerir(), { id } = await params; if (!puede(ctx.rol, 'clientes')) redirect(`/clientes/${id}`); const c = await obtenerCliente(ctx, id).catch(e => { if (e instanceof ErrorApp) notFound(); throw e; }), l = c.logoId ? await archivoDe(ctx, c.logoId) : undefined;
  return <><div className="cab"><h2>Editar datos</h2></div><FichaCliente nuevo={false} local={enEscritorio()} accion={guardarCliente.bind(null, id)} v={{ nombre: c.nombre, rubro: c.rubro, color: c.color, web: c.web, logo: l ? { id: l.id, nombre: l.nombre } : null, contactoNombre: c.contactoNombre, contactoEmail: c.contactoEmail, contactoTel: c.contactoTel, razonSocial: c.razonSocial, rif: c.rif, direccionFiscal: c.direccionFiscal, plan: c.plan, mensual: dec(c.mensualCent), diaCobro: c.diaCobro, retIva: c.retIva, islr: dec(c.islrCentesimas), redes: c.redes, tono: c.tono, persona: c.persona, oferta: c.oferta, competidores: c.competidores, pilares: c.pilares, prohibidas: c.prohibidas, etiquetas: c.etiquetas }} /></>; }
