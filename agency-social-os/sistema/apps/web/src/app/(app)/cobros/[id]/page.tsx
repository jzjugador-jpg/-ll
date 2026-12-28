import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ErrorApp } from '@aso/shared';
import { Recibo } from '@/componentes/cobro';
import { Boton, Formulario } from '@/componentes/formulario';
import { Imprimir } from '@/componentes/escritorio';
import { bs, dia, hoy, tasaTxt, usd } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { verDocumento } from '@/servicios/cobros';
import { anularProforma, emitirFactura, notaCredito, registrarPago } from '../../../acciones';
const T = { proforma: 'Proforma', factura: 'Factura', nota_credito: 'Nota de crédito' };
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { ctx, agencia: a } = await requerir(), { d, c, pagado, pagos, relacionados } = await (async () => verDocumento(ctx, (await params).id))().catch(e => { if (e instanceof ErrorApp) notFound(); throw e; }), saldo = Math.max(0, d.totales.neto - pagado), dec = (saldo / 100).toFixed(2).replace('.', ',');
  const control = <label>Número de control de tu Forma Libre<input name="control" required placeholder="00-000123" pattern="\d{2}-\d{6,8}" /></label>;
  return <><div className="cab"><div><p className="sub"><Link href="/cobros">Cobros</Link></p><h1 style={{ marginTop: 6 }}>{T[d.tipo]} {d.numero}</h1></div><div className="np"><Imprimir /></div></div>
    <div className="dos"><article className="v" style={{ gap: 20 }}><div className="g2"><div><small>De</small><p><b>{a.razonSocial || a.nombre}</b><br />{a.rif}<br />{a.direccionFiscal}</p></div><div><small>Para</small><p><b>{d.receptor.nombre}</b><br />{d.receptor.rif}<br />{d.receptor.direccion}</p></div></div>
      <dl className="datos"><dt>Concepto</dt><dd>{d.concepto}</dd><dt>Fecha</dt><dd>{dia(d.fecha)}</dd>{d.tipo !== 'nota_credito' && <><dt>Vence</dt><dd>{dia(d.vence)}</dd></>}{d.control && <><dt>N.º de control</dt><dd>{d.control}</dd></>}<dt>Referencia</dt><dd>{usd(d.usdCent)} a Bs. {tasaTxt(d.tasa)}</dd></dl><div className="recibo"><Recibo t={d.totales} /></div>{d.tipo === 'proforma' && <p className="pista">Este documento no es una factura y no tiene validez fiscal.</p>}{d.estado === 'anulado' && <p className="aviso">Documento anulado</p>}
      {pagos.length > 0 && <div><h3>Pagos</h3><ul className="lista">{pagos.map(p => <li key={p.id} className="f sep"><span>{dia(p.fecha)}, {p.forma === 'divisas' ? 'divisas' : 'bolívares'} {p.referencia && `(${p.referencia})`}</span><b>{bs(p.montoCent)}</b></li>)}</ul></div>}{relacionados.length > 0 && <p className="np">Relacionado: {relacionados.map(r => <Link key={r.id} href={`/cobros/${r.id}`} style={{ marginRight: 10 }}>{T[r.tipo]} {r.numero}</Link>)}</p>}</article>
      <aside className="v np" style={{ gap: 18 }}>
        {d.estado === 'pendiente' && <div className="caja"><h2>Registrar pago</h2><Formulario accion={registrarPago.bind(null, d.id)}><p>Saldo: <b>{bs(saldo)}</b></p><label>Monto en bolívares<input name="monto" inputMode="decimal" defaultValue={dec} required /></label><label>Forma<select name="forma"><option value="bolivares">Bolívares</option><option value="divisas">Divisas</option></select></label><label>Fecha<input type="date" name="fecha" defaultValue={hoy()} max={hoy()} required /></label><label>Referencia<input name="referencia" maxLength={80} /></label><button className="p">Guardar pago</button></Formulario></div>}
        {d.tipo === 'proforma' && (d.estado === 'pendiente' || d.estado === 'pagado') && <div className="caja"><h2>Emitir factura</h2><Formulario accion={emitirFactura.bind(null, d.id)}><p className="sub">Usa la tasa de hoy. Después no se puede editar.</p>{control}<button>Emitir factura</button></Formulario></div>}
        {d.tipo === 'factura' && d.estado !== 'anulado' && <details><summary>Anular con nota de crédito</summary><Formulario accion={notaCredito.bind(null, d.id)}><label>Motivo<input name="motivo" required minLength={3} maxLength={180} /></label>{control}<button>Emitir nota de crédito</button></Formulario></details>}
        {d.tipo === 'proforma' && d.estado === 'pendiente' && !pagado && <Boton className="t peligro" confirmar={`¿Anular la proforma ${d.numero}?`} accion={anularProforma.bind(null, d.id)}>Anular proforma</Boton>}<Link href={`/clientes/${c.id}`}>Ver ficha de {c.nombre}</Link></aside></div></>;
}
