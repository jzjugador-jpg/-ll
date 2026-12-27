import { ErrorApp } from './errores.ts';

// Dinero siempre en céntimos enteros. La tasa va en diezmilésimas de Bs. por USD (400,1234 → 4001234).
export type RetencionIva = 0 | 75 | 100;
export interface EntradaDocumento {
  usdCent: number;
  tasa: number;
  exento: boolean;
  /** Porción pagada en divisas fuera de la banca nacional, de 0 a 100. */
  pctDivisas: number;
  /** La agencia es sujeto pasivo especial y por eso percibe IGTF. */
  agenciaEspecial: boolean;
  retIva: RetencionIva;
  /** Porcentaje de ISLR en centésimas: 2 % → 200. */
  islrCentesimas: number;
}
export interface Totales { base: number; iva: number; total: number; enDivisas: number; igtf: number; retenIva: number; retenIslr: number; aPagar: number; neto: number }
export const IVA_PCT = 16, IGTF_PCT = 3;

/** Multiplica y divide con enteros grandes; redondea la mitad hacia arriba. */
const prop = (a: number, num: number, den: number) => Number((BigInt(a) * BigInt(num) * 2n + BigInt(den)) / (BigInt(den) * 2n));

export function calcularDocumento(e: EntradaDocumento): Totales {
  const entero = (n: number) => Number.isSafeInteger(n);
  if (!entero(e.usdCent) || e.usdCent <= 0) throw new ErrorApp('VALIDACION', 'El monto debe ser mayor que cero.');
  if (!entero(e.tasa) || e.tasa <= 0) throw new ErrorApp('VALIDACION', 'Falta la tasa BCV del día.');
  if (!entero(e.pctDivisas) || e.pctDivisas < 0 || e.pctDivisas > 100) throw new ErrorApp('VALIDACION', 'La parte en divisas va de 0 a 100 %.');
  if (!entero(e.islrCentesimas) || e.islrCentesimas < 0 || e.islrCentesimas > 3400) throw new ErrorApp('VALIDACION', 'La retención de ISLR va de 0 a 34 %.');
  const base = prop(e.usdCent, e.tasa, 10_000);
  const iva = e.exento ? 0 : prop(base, IVA_PCT, 100);
  const total = base + iva;
  const enDivisas = prop(total, e.pctDivisas, 100);
  const igtf = e.agenciaEspecial ? prop(enDivisas, IGTF_PCT, 100) : 0;
  const retenIva = prop(iva, e.retIva, 100);
  const retenIslr = prop(base, e.islrCentesimas, 10_000);
  return { base, iva, total, enDivisas, igtf, retenIva, retenIslr, aPagar: total + igtf, neto: total + igtf - retenIva - retenIslr };
}
export const negar = (t: Totales): Totales => Object.fromEntries(Object.entries(t).map(([k, v]) => [k, v === 0 ? 0 : -v])) as unknown as Totales;

/** Valida el dígito verificador del RIF y lo devuelve como J-12345678-9. */
export function normalizarRif(texto: string): string {
  const m = /^([VEJPGC])-?(\d{7,8})-?(\d)$/.exec(texto.trim().toUpperCase().replace(/[\s.]/g, ''));
  if (!m) throw new ErrorApp('VALIDACION', 'El RIF debe tener la forma J-12345678-9.');
  const [, letra, numero, dv] = m as unknown as [string, string, string, string];
  const cuerpo = numero.padStart(8, '0');
  if (digitoRif(letra, cuerpo) !== Number(dv)) throw new ErrorApp('VALIDACION', 'El RIF no es correcto: revisa los números y el último dígito.');
  return `${letra}-${cuerpo}-${dv}`;
}
export function digitoRif(letra: string, cuerpo: string): number {
  const inicial = { V: 1, E: 2, J: 3, C: 3, P: 4, G: 5 }[letra] ?? 0;
  const pesos = [3, 2, 7, 6, 5, 4, 3, 2];
  const suma = pesos.reduce((a, p, i) => a + p * Number(cuerpo[i]), inicial * 4);
  const r = 11 - (suma % 11);
  return r > 9 ? 0 : r;
}
