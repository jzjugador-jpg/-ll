import { ErrorApp } from '@aso/shared';
export const ZONA = 'America/Caracas';
const p2 = (n: number) => String(n).padStart(2, '0');
/** Partes de una fecha en hora de Caracas. */
export function caracas(d: Date) { const x = new Date(d.getTime() - 4 * 3600_000); return { fecha: x.toISOString().slice(0, 10), hora: x.toISOString().slice(11, 16), mes: x.toISOString().slice(0, 7), dia: x.getUTCDate(), semana: (x.getUTCDay() + 6) % 7 }; }
export const hoy = () => caracas(new Date()).fecha;
export const mesActual = () => hoy().slice(0, 7);
export const deCaracas = (fecha: string, hora: string) => new Date(`${fecha}T${hora}:00-04:00`);
export const sumarDias = (f: string, n: number) => new Date(Date.parse(f) + n * 864e5).toISOString().slice(0, 10);
export const sumarMes = (m: string, n: number) => { const [a, b] = m.split('-').map(Number) as [number, number], t = a * 12 + b - 1 + n; return `${Math.floor(t / 12)}-${p2(t % 12 + 1)}`; };
export const esMes = (s: unknown): s is string => typeof s === 'string' && /^\d{4}-(0[1-9]|1[0-2])$/.test(s);
const f = (o: Intl.DateTimeFormatOptions, tz = ZONA) => new Intl.DateTimeFormat('es-VE', { ...o, timeZone: tz });
const fCorta = f({ weekday: 'short', day: 'numeric', month: 'short' }), fDia = f({ day: 'numeric', month: 'short', year: 'numeric' }, 'UTC'), fMes = f({ month: 'long', year: 'numeric' }, 'UTC');
export const cuando = (d: Date) => `${fCorta.format(d).replaceAll('.', '')}, ${caracas(d).hora}`;
export const dia = (iso: string) => fDia.format(new Date(iso));
export const mes = (m: string) => { const s = fMes.format(new Date(`${m}-01`)); return s[0]!.toUpperCase() + s.slice(1); };
export const hace = (d: Date) => { const n = Math.floor((Date.now() - d.getTime()) / 864e5); return n <= 0 ? 'hoy' : n === 1 ? 'ayer' : `hace ${n} días`; };
const n2 = new Intl.NumberFormat('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 2, useGrouping: 'always' }), n0 = new Intl.NumberFormat('es-VE', { useGrouping: 'always' });
export const num = (n: number) => n0.format(n);
export const bs = (c: number) => `Bs. ${n2.format(c / 100)}`;
export const usd = (c: number) => `$ ${n2.format(c / 100)}`;
export const tasaTxt = (t: number) => new Intl.NumberFormat('es-VE', { minimumFractionDigits: 2, maximumFractionDigits: 4 }).format(t / 10_000);
/** Acepta 1.234,56 · 1234.56 · 1234,5 y devuelve enteros con los decimales pedidos. */
export function aEntero(texto: string, decimales: number, campo: string): number {
  let s = texto.trim().replace(/\s/g, '');
  if (s.includes(',')) s = s.replaceAll('.', '').replace(',', '.'); else if (/^\d{1,3}(\.\d{3}){2,}$/.test(s)) s = s.replaceAll('.', '');
  const m = new RegExp(`^(\\d{1,12})(?:\\.(\\d{0,${decimales}}))?$`).exec(s);
  if (!m) throw new ErrorApp('VALIDACION', `${campo}: escribe un número como 1.234,56.`);
  return Number(m[1]! + (m[2] ?? '').padEnd(decimales, '0'));
}
