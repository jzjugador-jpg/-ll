import { sql } from 'drizzle-orm';
import { bigint, boolean, date, index, integer, jsonb, pgTable, primaryKey, smallint, text, timestamp, uniqueIndex, uuid } from 'drizzle-orm/pg-core';
import type { Estado, Red, Rol, Totales } from '@aso/shared';

const pk = () => uuid('id').primaryKey().defaultRandom();
const ws = () => uuid('workspace_id').notNull().references(() => agencias.id, { onDelete: 'cascade' });
const creado = () => timestamp('creado', { withTimezone: true }).notNull().defaultNow();
const lista = (n: string) => text(n).array().notNull().default(sql`'{}'::text[]`);
const vacio = (n: string) => text(n).notNull().default('');

// ---------- Núcleo ----------
export const agencias = pgTable('agencias', { id: pk(), nombre: text('nombre').notNull(), rif: vacio('rif'), razonSocial: vacio('razon_social'), direccionFiscal: vacio('direccion_fiscal'), especial: boolean('especial').notNull().default(false), calendarioToken: text('calendario_token').notNull().unique(), creado: creado() });
export const usuarios = pgTable('usuarios', { id: pk(), email: text('email').notNull().unique(), nombre: text('nombre').notNull(), clave: text('clave').notNull(), creado: creado() });
export const miembros = pgTable('miembros', { workspaceId: ws(), usuarioId: uuid('usuario_id').notNull().references(() => usuarios.id, { onDelete: 'cascade' }), rol: text('rol').$type<Rol>().notNull() }, t => [primaryKey({ columns: [t.workspaceId, t.usuarioId] })]);
export const sesiones = pgTable('sesiones', { id: text('id').primaryKey(), usuarioId: uuid('usuario_id').notNull().references(() => usuarios.id, { onDelete: 'cascade' }), workspaceId: ws(), expira: timestamp('expira', { withTimezone: true }).notNull() });
export const invitaciones = pgTable('invitaciones', { id: pk(), workspaceId: ws(), email: text('email').notNull(), rol: text('rol').$type<Rol>().notNull(), tokenHash: text('token_hash').notNull().unique(), expira: timestamp('expira', { withTimezone: true }).notNull(), usada: boolean('usada').notNull().default(false) });
export const intentos = pgTable('intentos', { clave: text('clave').primaryKey(), cuenta: integer('cuenta').notNull(), desde: timestamp('desde', { withTimezone: true }).notNull().defaultNow() });
export const auditoria = pgTable('auditoria', { id: pk(), workspaceId: ws(), usuarioId: uuid('usuario_id'), autor: text('autor').notNull(), accion: text('accion').notNull(), entidad: text('entidad').notNull(), entidadId: uuid('entidad_id'), detalle: vacio('detalle'), creado: creado() }, t => [index().on(t.workspaceId, t.creado)]);
export const eventos = pgTable('eventos', { id: pk(), workspaceId: ws(), tipo: text('tipo').notNull(), datos: jsonb('datos').notNull(), creado: creado(), procesado: timestamp('procesado', { withTimezone: true }) }, t => [index('eventos_pendientes').on(t.creado).where(sql`procesado is null`)]);
export const correos = pgTable('correos', { id: pk(), workspaceId: ws(), para: text('para').notNull(), asunto: text('asunto').notNull(), cuerpo: text('cuerpo').notNull(), estado: text('estado').$type<'enviado' | 'error' | 'sin_proveedor'>().notNull(), error: vacio('error'), creado: creado() });
export const archivos = pgTable('archivos', { id: pk(), workspaceId: ws(), nombre: text('nombre').notNull(), tipo: text('tipo').notNull(), bytes: bigint('bytes', { mode: 'number' }).notNull(), clave: text('clave').notNull(), creado: creado() });

// ---------- Clientes ----------
export const clientes = pgTable('clientes', {
  id: pk(), workspaceId: ws(), nombre: text('nombre').notNull(), rubro: vacio('rubro'), color: text('color').notNull(), logoId: uuid('logo_id').references(() => archivos.id, { onDelete: 'set null' }), web: vacio('web'),
  contactoNombre: vacio('contacto_nombre'), contactoEmail: vacio('contacto_email'), contactoTel: vacio('contacto_tel'),
  razonSocial: vacio('razon_social'), rif: vacio('rif'), direccionFiscal: vacio('direccion_fiscal'),
  plan: text('plan').notNull(), mensualCent: bigint('mensual_cent', { mode: 'number' }).notNull(), diaCobro: smallint('dia_cobro').notNull(), retIva: smallint('ret_iva').$type<0 | 75 | 100>().notNull(), islrCentesimas: smallint('islr_centesimas').notNull(),
  redes: text('redes').array().$type<Red[]>().notNull(), tono: vacio('tono'), persona: vacio('persona'), oferta: vacio('oferta'), competidores: vacio('competidores'),
  pilares: lista('pilares'), prohibidas: lista('prohibidas'), etiquetas: lista('etiquetas'),
  archivado: timestamp('archivado', { withTimezone: true }), creado: creado()
}, t => [index().on(t.workspaceId), uniqueIndex('cliente_nombre').on(t.workspaceId, sql`lower(${t.nombre})`).where(sql`archivado is null`)]);
const cli = () => uuid('cliente_id').notNull().references(() => clientes.id, { onDelete: 'restrict' });
export const metas = pgTable('metas', { workspaceId: ws(), clienteId: cli(), periodo: text('periodo').notNull(), alcance: integer('alcance').notNull(), guardados: integer('guardados').notNull(), clics: integer('clics').notNull() }, t => [primaryKey({ columns: [t.clienteId, t.periodo] })]);
export const minutas = pgTable('minutas', { id: pk(), workspaceId: ws(), clienteId: cli(), texto: text('texto').notNull(), autor: text('autor').notNull(), creado: creado() });
export const enlaces = pgTable('enlaces', { id: pk(), workspaceId: ws(), clienteId: cli(), tipo: text('tipo').$type<'aprobacion' | 'informe'>().notNull(), tokenHash: text('token_hash').notNull().unique(), expira: timestamp('expira', { withTimezone: true }).notNull(), revocado: boolean('revocado').notNull().default(false), creado: creado() });

// ---------- Contenido ----------
export const publicaciones = pgTable('publicaciones', {
  id: pk(), workspaceId: ws(), clienteId: cli(), titulo: text('titulo').notNull(), copy: vacio('copy'), formato: text('formato').notNull(), pilar: text('pilar').notNull(), redes: text('redes').array().$type<Red[]>().notNull(),
  textos: jsonb('textos').$type<Partial<Record<Red, string>>>().notNull().default({}), primerComentario: vacio('primer_comentario'), archivoId: uuid('archivo_id').references(() => archivos.id, { onDelete: 'set null' }),
  programadaPara: timestamp('programada_para', { withTimezone: true }).notNull(), estado: text('estado').$type<Estado>().notNull().default('borrador'),
  enviadaCliente: timestamp('enviada_cliente', { withTimezone: true }), aprobada: timestamp('aprobada', { withTimezone: true }), publicada: timestamp('publicada', { withTimezone: true }), creado: creado()
}, t => [index().on(t.workspaceId, t.clienteId, t.programadaPara)]);
const pub = () => uuid('publicacion_id').notNull().references(() => publicaciones.id, { onDelete: 'cascade' });
export const comentarios = pgTable('comentarios', { id: pk(), workspaceId: ws(), publicacionId: uuid('publicacion_id').references(() => publicaciones.id, { onDelete: 'cascade' }), videoId: uuid('video_id').references(() => videos.id, { onDelete: 'cascade' }), de: text('de').$type<'equipo' | 'cliente'>().notNull(), autor: text('autor').notNull(), texto: text('texto').notNull(), segundo: integer('segundo'), resuelto: boolean('resuelto').notNull().default(false), creado: creado() });
export const conexiones = pgTable('conexiones', { workspaceId: ws(), red: text('red').$type<Red>().notNull(), modo: text('modo').$type<'manual' | 'webhook'>().notNull(), url: vacio('url'), secreto: vacio('secreto') }, t => [primaryKey({ columns: [t.workspaceId, t.red] })]);
export const envios = pgTable('envios', { id: pk(), workspaceId: ws(), publicacionId: pub(), red: text('red').$type<Red>().notNull(), estado: text('estado').$type<'pendiente' | 'enviado' | 'por_confirmar' | 'error'>().notNull().default('pendiente'), url: vacio('url'), error: vacio('error'), intentos: integer('intentos').notNull().default(0), actualizado: timestamp('actualizado', { withTimezone: true }).notNull().defaultNow() }, t => [uniqueIndex('envio_unico').on(t.publicacionId, t.red)]);
export const enlacesCortos = pgTable('enlaces_cortos', { codigo: text('codigo').primaryKey(), workspaceId: ws(), publicacionId: pub(), red: text('red').$type<Red>().notNull(), destino: text('destino').notNull(), clics: integer('clics').notNull().default(0) }, t => [uniqueIndex('corto_unico').on(t.publicacionId, t.red)]);
export const metricas = pgTable('metricas', { workspaceId: ws(), publicacionId: pub(), red: text('red').$type<Red>().notNull(), alcance: integer('alcance').notNull(), guardados: integer('guardados').notNull(), compartidos: integer('compartidos').notNull(), clics: integer('clics').notNull(), retencion: smallint('retencion'), actualizado: timestamp('actualizado', { withTimezone: true }).notNull().defaultNow() }, t => [primaryKey({ columns: [t.publicacionId, t.red] })]);

// ---------- Video ----------
export interface OpcionesVideo { sincronizar: boolean; silencios: boolean; vertical: boolean; subtitulos: boolean }
export interface ResultadoVideo { desfaseMs?: number; confianza?: number; segundosCortados?: number; duracion?: number; avisos?: string[] }
export const videos = pgTable('videos', { id: pk(), workspaceId: ws(), clienteId: cli(), titulo: text('titulo').notNull(), videoArchivoId: uuid('video_archivo_id').notNull().references(() => archivos.id), audioArchivoId: uuid('audio_archivo_id').references(() => archivos.id), opciones: jsonb('opciones').$type<OpcionesVideo>().notNull(), estado: text('estado').$type<'subido' | 'en_cola' | 'procesando' | 'listo' | 'error'>().notNull().default('subido'), error: vacio('error'), creado: creado() });
export const versionesVideo = pgTable('versiones_video', { id: pk(), workspaceId: ws(), videoId: uuid('video_id').notNull().references(() => videos.id, { onDelete: 'cascade' }), numero: integer('numero').notNull(), archivoId: uuid('archivo_id').notNull().references(() => archivos.id), resultado: jsonb('resultado').$type<ResultadoVideo>().notNull(), creado: creado() }, t => [uniqueIndex('version_unica').on(t.videoId, t.numero)]);

// ---------- Cobros ----------
export const tasas = pgTable('tasas', { workspaceId: ws(), fecha: date('fecha').notNull(), valor: bigint('valor', { mode: 'number' }).notNull() }, t => [primaryKey({ columns: [t.workspaceId, t.fecha] })]);
export const contadores = pgTable('contadores', { workspaceId: ws(), serie: text('serie').notNull(), valor: integer('valor').notNull() }, t => [primaryKey({ columns: [t.workspaceId, t.serie] })]);
export const documentos = pgTable('documentos', {
  id: pk(), workspaceId: ws(), clienteId: cli(), tipo: text('tipo').$type<'proforma' | 'factura' | 'nota_credito'>().notNull(), numero: text('numero').notNull(), control: text('control'), via: text('via').$type<'libre' | 'digital'>(),
  receptor: jsonb('receptor').$type<{ nombre: string; rif: string; direccion: string }>().notNull(), concepto: text('concepto').notNull(), usdCent: bigint('usd_cent', { mode: 'number' }).notNull(), tasa: bigint('tasa', { mode: 'number' }).notNull(), exento: boolean('exento').notNull(), pctDivisas: smallint('pct_divisas').notNull(),
  totales: jsonb('totales').$type<Totales>().notNull(), fecha: date('fecha').notNull(), vence: date('vence').notNull(), estado: text('estado').$type<'pendiente' | 'pagado' | 'anulado' | 'emitida'>().notNull(), origenId: uuid('origen_id'), creado: creado()
}, t => [uniqueIndex('documento_numero').on(t.workspaceId, t.tipo, t.numero), uniqueIndex('documento_control').on(t.workspaceId, t.control)]);
export const pagos = pgTable('pagos', { id: pk(), workspaceId: ws(), documentoId: uuid('documento_id').notNull().references(() => documentos.id), montoCent: bigint('monto_cent', { mode: 'number' }).notNull(), forma: text('forma').$type<'bolivares' | 'divisas'>().notNull(), fecha: date('fecha').notNull(), referencia: vacio('referencia'), creado: creado() });
