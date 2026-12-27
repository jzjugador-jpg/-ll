export interface Factor { nombre: string; peso: number; puntos: number }
export interface Salud { total: number; nivel: 'Sana' | 'Atención' | 'Riesgo de fuga' | 'Sin datos'; factores: Factor[] }
/** null = todavía no hay datos de ese factor: no suma ni resta, y el resto se reparte sobre 100. */
export function calcularSalud(x: { metas: number | null; vencidas: number; diasAprobacion: number | null; diasSinContacto: number | null }): Salud {
  const lim = (n: number) => Math.max(0, Math.min(1, n));
  const brutos: [string, number, number | null][] = [
    ['Cumplimiento de metas', 35, x.metas === null ? null : lim(x.metas)],
    ['Pagos al día', 25, lim(1 - x.vencidas * 0.6)],
    ['Rapidez al aprobar', 20, x.diasAprobacion === null ? null : lim(1 - (x.diasAprobacion - 1) / 6)],
    ['Contacto reciente', 20, x.diasSinContacto === null ? null : lim(1 - (x.diasSinContacto - 7) / 28)]
  ];
  const con = brutos.filter((b): b is [string, number, number] => b[2] !== null);
  const factores = con.map(([nombre, peso, v]) => ({ nombre, peso, puntos: Math.round(peso * v) }));
  const pesos = factores.reduce((a, f) => a + f.peso, 0), total = Math.round(factores.reduce((a, f) => a + f.puntos, 0) / pesos * 100);
  return { total, factores, nivel: con.length < 2 ? 'Sin datos' : total >= 75 ? 'Sana' : total >= 55 ? 'Atención' : 'Riesgo de fuga' };
}

export interface Medida { formato: string; pilar: string; alcance: number; guardados: number; clics: number }
export interface Hallazgo { titulo: string; detalle: string; formato: string; pilar: string }
export function promedioPor(ps: readonly Medida[], clave: 'formato' | 'pilar', metrica: 'alcance' | 'guardados') {
  const g = new Map<string, number[]>();
  for (const p of ps) g.set(p[clave], [...(g.get(p[clave]) ?? []), p[metrica]]);
  return [...g].map(([k, v]) => ({ k, n: v.length, v: Math.round(v.reduce((a, b) => a + b, 0) / v.length) })).sort((a, b) => b.v - a.v);
}
const plural: Record<string, string> = { Reel: 'reels', Carrusel: 'carruseles', Imagen: 'imágenes', Historia: 'historias' };
export function hallazgos(ps: readonly Medida[], metas: readonly { nombre: string; valor: number; meta: number }[]): Hallazgo[] {
  if (ps.length < 3) return [];
  const nf = (n: number) => new Intl.NumberFormat('es-VE', { useGrouping: 'always' }).format(n), out: Hallazgo[] = [];
  const f = promedioPor(ps, 'formato', 'alcance'), g = promedioPor(ps, 'pilar', 'guardados'), f0 = f[0]!, g0 = g[0]!, fz = f.at(-1)!, gz = g.at(-1)!;
  if (f.length > 1 && f0.v > fz.v * 1.2) out.push({ titulo: `Haz más ${plural[f0.k] ?? f0.k}`, detalle: `Llegan a ${nf(f0.v)} personas en promedio; las ${plural[fz.k] ?? fz.k}, a ${nf(fz.v)}.`.replace('las reels', 'los reels').replace('las carruseles', 'los carruseles'), formato: f0.k, pilar: g0.k });
  if (g.length > 1 && g0.v > gz.v * 1.2) out.push({ titulo: `Habla más de ${g0.k.toLowerCase()}`, detalle: `Se guarda ${nf(g0.v)} veces por publicación, frente a ${nf(gz.v)} de ${gz.k.toLowerCase()}.`, formato: 'Carrusel', pilar: g0.k });
  const falta = metas.filter(m => m.meta > 0 && m.valor < m.meta).sort((a, b) => a.valor / a.meta - b.valor / b.meta)[0];
  if (falta) out.push({ titulo: 'Suma una pieza para llegar a la meta', detalle: `${falta.nombre}: faltan ${nf(falta.meta - falta.valor)}.`, formato: f0.k, pilar: g0.k });
  return out;
}
