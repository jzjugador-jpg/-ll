import { ErrorApp } from '@aso/shared';
import { esMes } from '@/lib/formato';
import { sesion } from '@/lib/sesion';
import { libroVentas } from '@/servicios/cobros';
export async function GET(r: Request) {
  const s = await sesion(), m = new URL(r.url).searchParams.get('mes'); if (!s) return new Response('Entra primero', { status: 401 }); if (!esMes(m)) return new Response('Mes no válido', { status: 400 });
  // El apóstrofo evita que Excel ejecute como fórmula un nombre que empiece por = + - @.
  const t = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replaceAll('"', '""')}"`, n = (c: number) => (c / 100).toFixed(2).replace('.', ',');
  try {
    const xs = await libroVentas(s.ctx, m), L = [['Fecha', 'Tipo', 'Número', 'Control', 'Cliente', 'RIF', 'Exento', 'Base', 'IVA', 'IVA retenido', 'IGTF', 'Total', 'Tasa'].map(t).join(';'), ...xs.map(d => [t(d.fecha), t(d.tipo === 'factura' ? 'Factura' : 'Nota de crédito'), t(d.numero), t(d.control ?? ''), t(d.receptor.nombre), t(d.receptor.rif), n(d.exento ? d.totales.base : 0), n(d.exento ? 0 : d.totales.base), n(d.totales.iva), n(d.totales.retenIva), n(d.totales.igtf), n(d.totales.total), String(d.tasa / 10_000).replace('.', ',')].join(';'))];
    return new Response(`\uFEFF${L.join('\r\n')}\r\n`, { headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': `attachment; filename="libro-ventas-${m}.csv"`, 'cache-control': 'no-store' } });
  } catch (e) { if (e instanceof ErrorApp) return new Response(e.message, { status: 403 }); throw e; }
}
