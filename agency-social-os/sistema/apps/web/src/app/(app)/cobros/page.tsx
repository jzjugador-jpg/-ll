import Link from 'next/link';
import { redirect } from 'next/navigation';
import { puede } from '@aso/shared';
import { Formulario } from '@/componentes/formulario';
import { bs, dia, hoy, tasaTxt, usd } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarDocumentos, porCobrarEsteMes, tasaHoy } from '@/servicios/cobros';
import { guardarTasa } from '../../acciones';
export const metadata = { title: 'Cobros' }; const T = { proforma: 'Proforma', factura: 'Factura', nota_credito: 'Nota de crédito' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ cliente?: string }> }) {
  const { ctx } = await requerir(); if (!puede(ctx.rol, 'cobros')) redirect('/hoy'); const q = (await searchParams).cliente, [tasa, toca, xs] = await Promise.all([tasaHoy(ctx), porCobrarEsteMes(ctx), listarDocumentos(ctx, /^[0-9a-f-]{36}$/.test(q ?? '') ? q : undefined)]);
  const est = (d: (typeof xs)[number]['d']) => d.estado === 'pendiente' ? (d.vence < hoy() ? 'Vencido' : 'Por cobrar') : { pagado: 'Pagado', anulado: 'Anulado', emitida: d.tipo === 'proforma' ? 'Facturada' : 'Emitida' }[d.estado];
  return <><div className="cab"><h1>Cobros</h1><div className="f"><Link className="btn" href="/cobros/libro">Libro de ventas</Link><Link className="btn p" href="/cobros/nuevo">Cobrar</Link></div></div>
    <div className={tasa ? 'caja papel' : 'guia papel'}><Formulario accion={guardarTasa}><div className="f sep"><h3>{tasa ? `Tasa BCV de hoy: Bs. ${tasaTxt(tasa)}` : '¿Cuál es la tasa BCV de hoy?'}</h3><a href="https://www.bcv.org.ve" target="_blank" rel="noreferrer">Consultar en el BCV</a></div><div className="f"><input name="tasa" inputMode="decimal" aria-label="Tasa BCV" placeholder="Bolívares por dólar" required style={{ width: 210 }} /><button className={tasa ? '' : 'p'}>{tasa ? 'Corregir' : 'Guardar tasa'}</button></div></Formulario></div>
    {toca.length > 0 && <section className="papel"><h2>Toca cobrar</h2><ul className="lista">{toca.map(c => <li key={c.id} className="f sep"><span><b>{c.nombre}</b><br /><small>{usd(c.mensualCent)}, día {c.diaCobro}</small></span><Link className="btn" href={`/cobros/nuevo?cliente=${c.id}`}>Cobrar</Link></li>)}</ul></section>}
    <section><h2>Documentos</h2>{xs.length ? <div className="tabla"><table><thead><tr><th>Documento</th><th>Cliente</th><th>Fecha</th><th>Estado</th><th className="n">Total</th></tr></thead><tbody>{xs.map(({ d, c }) => <tr key={d.id}><td><Link href={`/cobros/${d.id}`}>{d.numero}</Link><br /><small>{T[d.tipo]}</small></td><td>{c.nombre}</td><td>{dia(d.fecha)}</td><td><span className={`et ${est(d) === 'Vencido' ? 'mal' : ''}`}>{est(d)}</span></td><td className="n">{bs(d.totales.aPagar)}<br /><small>{usd(d.usdCent)} + imp.</small></td></tr>)}</tbody></table></div> : <p className="sub">Todavía no hay cobros.</p>}</section></>;
}
