import { enEscritorio, NOMBRE_ESTADO } from '@aso/shared';
import { base } from '@/lib/sesion';
import { calendarioIcs } from '@/servicios/contenido';
export async function GET(r: Request, { params }: { params: Promise<{ token: string }> }) {
  const x = await calendarioIcs((await params).token.replace(/\.ics$/, '')); if (!x) return new Response('No existe', { status: 404 });
  const esc = (s: string) => s.replace(/[\\;,]/g, c => `\\${c}`).replace(/\r?\n/g, '\\n'), f = (d: Date) => d.toISOString().replace(/[-:]|\.\d+/g, '');
  // iCalendar limita cada línea a 75 bytes; se corta por carácter para no partir acentos.
  const doblar = (l: string) => { let o = '', n = 0; for (const c of l) { const b = Buffer.byteLength(c); if (n + b > 73) { o += '\r\n '; n = 1; } o += c; n += b; } return o; };
  const L = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Agency Social OS//ES', `X-WR-CALNAME:${esc(x.agencia.nombre)}`, ...x.filas.flatMap(({ p, c }) => ['BEGIN:VEVENT', `UID:${p.id}`, `DTSTAMP:${f(new Date())}`, `DTSTART:${f(p.programadaPara)}`, `DTEND:${f(new Date(p.programadaPara.getTime() + 18e5))}`, `SUMMARY:${esc(`${c.nombre}: ${p.titulo}`)}`, `DESCRIPTION:${esc(`${NOMBRE_ESTADO[p.estado]} · ${p.redes.join(', ')}`)}`, ...(enEscritorio() ? [] : [`URL:${base()}/publicacion/${p.id}`]), 'END:VEVENT']), 'END:VCALENDAR'];
  return new Response(L.map(doblar).join('\r\n') + '\r\n', { headers: { 'content-type': 'text/calendar; charset=utf-8', 'cache-control': 'private, max-age=600', ...(new URL(r.url).searchParams.has('bajar') && { 'content-disposition': 'attachment; filename="calendario.ics"' }) } });
}
