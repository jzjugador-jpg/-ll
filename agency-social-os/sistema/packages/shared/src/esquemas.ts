import { z } from 'zod';
import { FORMATOS, REDES } from './contenido.ts';
import { normalizarRif } from './fiscal.ts';
import { ErrorApp } from './errores.ts';

const texto = (max: number) => z.string().trim().max(max, `Máximo ${max} caracteres.`);
const requerido = (max: number, msg: string) => texto(max).min(1, msg);
const lista = (max: number) => z.array(texto(60).min(1)).max(max).transform(l => [...new Set(l)]);
const color = z.string().regex(/^#[0-9a-f]{6}$/i, 'Elige un color.');
const correo = z.union([z.literal(''), z.email('El correo no es válido.')]);
const rif = texto(14).transform((v, ctx) => { if (!v) return ''; try { return normalizarRif(v); } catch (e) { ctx.addIssue({ code: 'custom', message: (e as ErrorApp).message }); return z.NEVER; } });
export const fechaISO = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Falta la fecha.').refine(s => !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s), 'La fecha no existe.');
const id = z.uuid();

export const PLANES = ['Esencial', 'Crecimiento', 'Premium', 'A medida'] as const;
export const esquemaCliente = z.object({
  nombre: requerido(80, 'Escribe el nombre del cliente.'), rubro: texto(80).default(''), color: color.default('#00463c'),
  web: texto(200).refine(v => !v || /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i.test(v), 'La dirección web no es válida.').default(''),
  contactoNombre: texto(80).default(''), contactoEmail: correo.default(''), contactoTel: texto(30).default(''),
  razonSocial: texto(120).default(''), rif: rif.default(''), direccionFiscal: texto(240).default(''),
  plan: z.enum(PLANES).default('Esencial'), mensualCent: z.int().min(0).max(100_000_000).default(0), diaCobro: z.int().min(1).max(28).default(1),
  retIva: z.union([z.literal(0), z.literal(75), z.literal(100)]).default(0), islrCentesimas: z.int().min(0).max(3400).default(0),
  redes: z.array(z.enum(REDES)).min(1, 'Elige al menos una red.').default(['Instagram']),
  tono: texto(400).default(''), persona: texto(400).default(''), oferta: texto(400).default(''), competidores: texto(400).default(''),
  pilares: lista(8).refine(l => l.length > 0, 'Agrega al menos un tema.'), prohibidas: lista(60).default([]), etiquetas: lista(15).default([])
});
export type DatosCliente = z.output<typeof esquemaCliente>;
export type EntradaCliente = z.input<typeof esquemaCliente>;

export const esquemaPublicacion = z.object({
  clienteId: id, titulo: requerido(140, 'Ponle un título.'), copy: texto(5000).default(''), formato: z.enum(FORMATOS), pilar: requerido(60, 'Elige un tema.'),
  redes: z.array(z.enum(REDES)).min(1, 'Elige al menos una red.'), textos: z.partialRecord(z.enum(REDES), texto(5000)).default({}), primerComentario: texto(1000).default(''),
  programadaPara: z.iso.datetime({ offset: true, message: 'Falta el día o la hora.' }), archivoId: id.nullable().default(null)
});
export const esquemaMetricas = z.object({ publicacionId: id, red: z.enum(REDES), alcance: z.int().min(0).max(2e9), guardados: z.int().min(0).max(2e9), compartidos: z.int().min(0).max(2e9), clics: z.int().min(0).max(2e9), retencion: z.int().min(0).max(100).nullable() });
export const METRICAS = ['alcance', 'guardados', 'clics'] as const;
export const NOMBRE_METRICA = { alcance: 'Personas alcanzadas', guardados: 'Veces guardado', clics: 'Clics al enlace' } as const;
export const esquemaMetas = z.object({ clienteId: id, periodo: z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/), alcance: z.int().min(0).max(2e9), guardados: z.int().min(0).max(2e9), clics: z.int().min(0).max(2e9) });
export const esquemaCobro = z.object({ clienteId: id, concepto: requerido(200, 'Escribe por qué cobras.'), usdCent: z.int().min(1, 'El monto debe ser mayor que cero.').max(1_000_000_000), pctDivisas: z.int().min(0).max(100), exento: z.boolean(), retIva: z.union([z.literal(0), z.literal(75), z.literal(100)]), islrCentesimas: z.int().min(0).max(3400), vence: fechaISO });
export const esquemaPago = z.object({ documentoId: id, montoCent: z.int().min(1, 'El monto debe ser mayor que cero.'), fecha: fechaISO, forma: z.enum(['bolivares', 'divisas']), referencia: texto(80).default('') });
export const esquemaEmision = z.discriminatedUnion('via', [z.object({ via: z.literal('libre'), control: z.string().trim().regex(/^\d{2}-\d{6,8}$/, 'El número de control va así: 00-000123.') }), z.object({ via: z.literal('digital') })]);
export const claveNueva = z.string().min(10, 'La clave debe tener al menos 10 caracteres.').max(200);
export const esquemaRegistro = z.object({ agencia: requerido(80, 'Escribe el nombre de tu agencia.'), nombre: requerido(80, 'Escribe tu nombre.'), email: z.email('El correo no es válido.').transform(s => s.toLowerCase()), clave: claveNueva });
export const ROLES = ['dueno', 'gestor', 'creador'] as const;
export type Rol = (typeof ROLES)[number];
export const NOMBRE_ROL: Record<Rol, string> = { dueno: 'Dueño: todo', gestor: 'Gestor: clientes, contenido y cobros', creador: 'Creador: solo contenido' };
const PERMISOS = { contenido: ['dueno', 'gestor', 'creador'], clientes: ['dueno', 'gestor'], cobros: ['dueno', 'gestor'], ajustes: ['dueno'] } as const satisfies Record<string, readonly Rol[]>;
export type Permiso = keyof typeof PERMISOS;
export const puede = (rol: Rol, p: Permiso) => (PERMISOS[p] as readonly Rol[]).includes(rol);

export function validar<T extends z.ZodType>(esquema: T, datos: unknown): z.output<T> {
  const r = esquema.safeParse(datos);
  if (!r.success) throw new ErrorApp('VALIDACION', r.error.issues[0]?.message ?? 'Revisa los datos.');
  return r.data;
}
