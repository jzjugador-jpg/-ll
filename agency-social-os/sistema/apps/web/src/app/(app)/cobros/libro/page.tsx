import Link from 'next/link';
import { redirect } from 'next/navigation';
import { puede } from '@aso/shared';
import { bs, dia, esMes, mes as nombre, mesActual, sumarMes } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { libroVentas } from '@/servicios/cobros';
export const metadata = { title: 'Libro de ventas' };
export default async function Pagina({ searchParams }: { searchParams: Promise<{ mes?: string }> }) {
  const { ctx } = await requerir(); if (!puede(ctx.rol, 'cobros')) redirect('/hoy'); const q = (await searchParams).mes, m = esMes(q) ? q : mesActual(), xs = await libroVentas(ctx, m), s = (k: 'base' | 'iva' | 'igtf' | 'retenIva' | 'total') => xs.reduce((a, d) => a + d.totales[k], 0);
  return <><div className="cab"><div><p className="sub"><Link href="/cobros">Cobros</Link></p><h1 style={{ marginTop: 6 }}>Libro de ventas</h1><p>{nombre(m)}</p></div><div className="f np"><Link className="btn" href={`?mes=${sumarMes(m, -1)}`} aria-label="Mes anterior">←</Link><Link className="btn" href={`?mes=${sumarMes(m, 1)}`} aria-label="Mes siguiente">→</Link>{xs.length > 0 && <a className="btn" href={`/api/libro?mes=${m}`}>Descargar para Excel</a>}</div></div>
    {xs.length ? <div className="tabla"><table><thead><tr><th>Fecha</th><th>Documento</th><th>Control</th><th>Cliente</th><th>RIF</th><th className="n">Base</th><th className="n">IVA</th><th className="n">IVA retenido</th><th className="n">IGTF</th><th className="n">Total</th></tr></thead><tbody>{xs.map(d => <tr key={d.id}><td>{dia(d.fecha)}</td><td><Link href={`/cobros/${d.id}`}>{d.numero}</Link></td><td>{d.control}</td><td>{d.receptor.nombre}</td><td className="n">{d.receptor.rif}</td><td className="n">{bs(d.totales.base)}</td><td className="n">{bs(d.totales.iva)}</td><td className="n">{bs(d.totales.retenIva)}</td><td className="n">{bs(d.totales.igtf)}</td><td className="n">{bs(d.totales.total)}</td></tr>)}<tr><td colSpan={5}><b>Totales</b></td>{(['base', 'iva', 'retenIva', 'igtf', 'total'] as const).map(k => <td key={k} className="n"><b>{bs(s(k))}</b></td>)}</tr></tbody></table></div> : <p className="sub">No hay facturas este mes.</p>}<p className="pista np" style={{ marginTop: 16 }}>Pídele a tu contador que revise el formato antes de declarar.</p></>;
}
