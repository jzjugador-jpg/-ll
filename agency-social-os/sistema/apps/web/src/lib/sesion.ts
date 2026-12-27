import 'server-only';
import { cache } from 'react';
import { cookies, headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { leerSesion } from '@/servicios/acceso';
export const COOKIE = 'aso_sesion';
export const base = () => (process.env.APP_URL ?? 'http://localhost:3000').replace(/\/$/, '');
export function origenPermitido(origen: string | null) {
  if (!origen || !URL.canParse(origen)) return false;
  return origen === new URL(base()).origin || (process.env.ORIGENES_EXTRA ?? '').split(',').map(x => x.trim()).filter(Boolean).includes(new URL(origen).host);
}
export const tokenSesion = async () => (await cookies()).get(COOKIE)?.value ?? '';
export const sesion = cache(async () => { const x = await tokenSesion(); return x ? leerSesion(x) : null; });
export async function requerir() { const s = await sesion(); if (!s) redirect('/entrar'); return s; }
export async function ponerSesion(s: { token: string; expira: Date }) { (await cookies()).set(COOKIE, s.token, { httpOnly: true, sameSite: 'lax', secure: base().startsWith('https:'), path: '/', expires: s.expira }); }
export const quitarSesion = async () => { (await cookies()).delete(COOKIE); };
/** Último salto: lo escribe el proxy propio, no el visitante. */
export const ip = async () => (await headers()).get('x-forwarded-for')?.split(',').at(-1)?.trim() || 'local';
