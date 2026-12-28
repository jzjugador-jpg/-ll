import { ErrorApp } from './errores.ts';

export const REDES = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube'] as const;
export type Red = (typeof REDES)[number];
export const FORMATOS = ['Imagen', 'Carrusel', 'Reel', 'Historia'] as const;
export const ESTADOS = ['borrador', 'revision', 'cliente', 'programada', 'publicada'] as const;
export type Estado = (typeof ESTADOS)[number];
export const NOMBRE_ESTADO: Record<Estado, string> = { borrador: 'Borrador', revision: 'En revisión', cliente: 'Espera al cliente', programada: 'Programada', publicada: 'Publicada' };

const SIGUIENTES: Record<Estado, readonly Estado[]> = {
  borrador: ['revision', 'cliente'], revision: ['cliente', 'borrador'], cliente: ['programada', 'borrador'], programada: ['publicada', 'borrador'], publicada: []
};
export function pasar(de: Estado, a: Estado): Estado {
  if (!SIGUIENTES[de].includes(a)) throw new ErrorApp('CONFLICTO', `Una pieza en «${NOMBRE_ESTADO[de]}» no puede pasar a «${NOMBRE_ESTADO[a]}».`);
  return a;
}

const plano = (s: string) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const palabras = (s: string) => ` ${plano(s).replace(/[^a-z0-9%]+/g, ' ').trim()} `;
/** Ignora acentos y mayúsculas; busca palabras completas. */
export function prohibidasEn(texto: string, lista: readonly string[]): string[] {
  const t = palabras(texto);
  return lista.filter(p => { const q = palabras(p); return q.trim() !== '' && t.includes(q); });
}
export const slug = (s: string) => plano(s).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export function conUtm(url: string, red: string, campana: string, contenido: string): string {
  let u: URL;
  try { u = new URL(/^https?:\/\//i.test(url) ? url : `https://${url}`); } catch { throw new ErrorApp('VALIDACION', 'La dirección web del cliente no es válida.'); }
  for (const [k, v] of [['utm_source', red], ['utm_medium', 'social'], ['utm_campaign', campana], ['utm_content', contenido]] as const) u.searchParams.set(k, slug(v));
  return u.href;
}
export const LIMITE: Record<Red, number> = { Instagram: 2200, Facebook: 5000, TikTok: 2200, LinkedIn: 3000, YouTube: 5000 };
const recorta = (s: string, n: number) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
export function adaptar(red: Red, p: { titulo: string; copy: string; etiquetas: readonly string[]; enlace: string }): string {
  const primera = (/^[^.!?]+[.!?]*/.exec(p.copy)?.[0] ?? p.copy).trim();
  const h = (n: number) => p.etiquetas.slice(0, n).map(t => `#${t.replace(/^#|\s/g, '')}`).join(' ');
  const partes: Record<Red, string[]> = {
    Instagram: [p.copy, p.enlace && 'Enlace en la bio.', h(5)],
    Facebook: [p.copy, p.enlace],
    TikTok: [`${primera} ${h(3)}`],
    LinkedIn: [p.titulo, p.copy.replace(/([.!?]) /g, '$1\n\n'), p.enlace],
    YouTube: [recorta(p.titulo, 100), p.copy, p.enlace, h(3)]
  };
  return recorta(partes[red].filter(Boolean).join('\n\n').trim(), LIMITE[red]);
}
