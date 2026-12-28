import { and, asc, desc, eq, gte, inArray, isNull, lt, sql, type SQL } from 'drizzle-orm';
import { emitir, enAgencia, enSistema, tablas as t, type Tx } from '@aso/db';
import { enEscritorio, ErrorApp, esquemaPublicacion, pasar, prohibidasEn, REDES, validar, type Estado, type Red, FORMATOS } from '@aso/shared';
import { z } from 'zod';
import { nuevoToken, resumen } from './acceso.ts';
import { anotar, con, exigir, noEsta, type Contexto } from './contexto.ts';
import { clienteActivo, type Cliente } from './clientes.ts';

export type Publicacion = typeof t.publicaciones.$inferSelect;
export interface Fila { p: Publicacion; c: Cliente; tipoArchivo: string | null }
const filas = (tx: Tx, donde: SQL | undefined, orden: 'asc' | 'desc' = 'asc'): Promise<Fila[]> => tx.select({ p: t.publicaciones, c: t.clientes, tipoArchivo: t.archivos.tipo }).from(t.publicaciones).innerJoin(t.clientes, eq(t.clientes.id, t.publicaciones.clienteId)).leftJoin(t.archivos, eq(t.archivos.id, t.publicaciones.archivoId)).where(donde).orderBy((orden === 'asc' ? asc : desc)(t.publicaciones.programadaPara)).limit(500);
const uuidOk = (id: string, q: string) => { if (!z.uuid().safeParse(id).success) throw noEsta(q); };

export const enRango = (c: Contexto, desde: Date, hasta: Date, clienteId?: string) => con(c, tx => filas(tx, and(isNull(t.clientes.archivado), gte(t.publicaciones.programadaPara, desde), lt(t.publicaciones.programadaPara, hasta), clienteId ? eq(t.publicaciones.clienteId, clienteId) : undefined)));
export const porEstado = (c: Contexto, estados: Estado[], clienteId?: string) => con(c, tx => filas(tx, and(isNull(t.clientes.archivado), inArray(t.publicaciones.estado, estados), clienteId ? eq(t.publicaciones.clienteId, clienteId) : undefined)));
export const enviosAtascados = (c: Contexto) => con(c, tx => tx.select({ e: t.envios, p: t.publicaciones, c: t.clientes }).from(t.envios).innerJoin(t.publicaciones, eq(t.publicaciones.id, t.envios.publicacionId)).innerJoin(t.clientes, eq(t.clientes.id, t.publicaciones.clienteId)).where(inArray(t.envios.estado, ['error', 'por_confirmar'])).orderBy(asc(t.envios.actualizado)).limit(100));
export async function obtener(c: Contexto, id: string) {
  uuidOk(id, 'esa publicación');
  return con(c, async tx => {
    const [f] = await filas(tx, eq(t.publicaciones.id, id)); if (!f) throw noEsta('esa publicación');
    return { ...f, comentarios: await tx.select().from(t.comentarios).where(eq(t.comentarios.publicacionId, id)).orderBy(asc(t.comentarios.creado)), envios: await tx.select().from(t.envios).where(eq(t.envios.publicacionId, id)).orderBy(asc(t.envios.red)), cortos: await tx.select().from(t.enlacesCortos).where(eq(t.enlacesCortos.publicacionId, id)) };
  });
}
/** Revisa título, texto y versiones por red contra las palabras prohibidas del cliente. */
export const problemas = (p: Pick<Publicacion, 'titulo' | 'copy' | 'textos' | 'primerComentario'>, c: Pick<Cliente, 'prohibidas'>) => prohibidasEn([p.titulo, p.copy, p.primerComentario, ...Object.values(p.textos)].join(' | '), c.prohibidas);

export async function guardarPublicacion(c: Contexto, id: string | null, datos: unknown): Promise<string> {
  exigir(c, 'contenido'); const d = validar(esquemaPublicacion, datos), v = { ...d, programadaPara: new Date(d.programadaPara) };
  return con(c, async tx => {
    await clienteActivo(tx, d.clienteId);
    if (!id) { const [x] = await tx.insert(t.publicaciones).values({ ...v, workspaceId: c.workspaceId }).returning(); await anotar(tx, c, `Creó «${d.titulo}»`, 'publicacion', x!.id); return x!.id; }
    uuidOk(id, 'esa publicación');
    const [a] = await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, id)).for('update'); if (!a) throw noEsta('esa publicación');
    if (a.estado !== 'borrador' && a.estado !== 'revision') throw new ErrorApp('CONFLICTO', 'Para editarla, primero devuélvela a borrador.');
    await tx.update(t.publicaciones).set(v).where(eq(t.publicaciones.id, id)); await anotar(tx, c, `Editó «${d.titulo}»`, 'publicacion', id); return id;
  });
}
export async function mover(c: Contexto, id: string, cuando: Date) {
  exigir(c, 'contenido'); if (Number.isNaN(cuando.getTime())) throw new ErrorApp('VALIDACION', 'Falta el día o la hora.'); uuidOk(id, 'esa publicación');
  await con(c, async tx => {
    const [a] = await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, id)).for('update'); if (!a) throw noEsta('esa publicación');
    if (a.estado === 'publicada' || (await tx.select().from(t.envios).where(eq(t.envios.publicacionId, id))).length) throw new ErrorApp('CONFLICTO', 'Ya salió a publicarse: no se puede mover.');
    await tx.update(t.publicaciones).set({ programadaPara: cuando }).where(eq(t.publicaciones.id, id)); await anotar(tx, c, `Movió «${a.titulo}»`, 'publicacion', id, cuando.toISOString());
  });
}
/** Copia una publicación como borrador: igual, en otro formato o repetida cada semana. Nunca copia aprobaciones ni resultados. */
export async function duplicarPublicacion(c: Contexto, id: string, o: { formato?: string; veces?: number }): Promise<string[]> {
  exigir(c, 'contenido'); uuidOk(id, 'esa publicación'); const d = validar(z.object({ formato: z.enum(FORMATOS).optional(), veces: z.int().min(1).max(8).default(1) }), o);
  return con(c, async tx => {
    const [p] = await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, id)); if (!p) throw noEsta('esa publicación'); await clienteActivo(tx, p.clienteId);
    let base = p.programadaPara.getTime(); while (base + 7 * 864e5 < Date.now()) base += 7 * 864e5; // mismo día y hora, en semanas que aún no pasan
    const xs = await tx.insert(t.publicaciones).values(Array.from({ length: d.veces }, (_, i) => ({ workspaceId: c.workspaceId, clienteId: p.clienteId, titulo: p.titulo, copy: p.copy, formato: d.formato ?? p.formato, pilar: p.pilar, redes: p.redes, textos: p.textos, primerComentario: p.primerComentario, archivoId: p.archivoId, programadaPara: new Date(base + (i + 1) * 7 * 864e5) }))).returning({ id: t.publicaciones.id });
    await anotar(tx, c, d.formato ? `Convirtió «${p.titulo}» en ${d.formato.toLowerCase()}` : `Duplicó «${p.titulo}»`, 'publicacion', id, String(d.veces)); return xs.map(x => x.id);
  });
}
export async function eliminarPublicacion(c: Contexto, id: string) {
  exigir(c, 'contenido'); uuidOk(id, 'esa publicación');
  await con(c, async tx => { const [x] = await tx.delete(t.publicaciones).where(and(eq(t.publicaciones.id, id), eq(t.publicaciones.estado, 'borrador'))).returning(); if (!x) throw new ErrorApp('CONFLICTO', 'Solo se eliminan borradores.'); await anotar(tx, c, `Eliminó «${x.titulo}»`, 'publicacion', id); });
}
export async function crearEnlace(tx: Tx, workspaceId: string, clienteId: string, tipo: 'aprobacion' | 'informe', base: string, dias: number) {
  const token = nuevoToken(); await tx.insert(t.enlaces).values({ workspaceId, clienteId, tipo, tokenHash: resumen(token), expira: new Date(Date.now() + dias * 864e5) });
  return `${base}/${tipo === 'aprobacion' ? 'a' : 'i'}/${token}`;
}
export async function cambiarEstado(c: Contexto, id: string, a: Estado, base: string): Promise<{ enlace?: string }> {
  exigir(c, a === 'cliente' || a === 'programada' ? 'clientes' : 'contenido'); uuidOk(id, 'esa publicación');
  return con(c, async tx => {
    const [p] = await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, id)).for('update'); if (!p) throw noEsta('esa publicación');
    const cl = await clienteActivo(tx, p.clienteId); pasar(p.estado, a);
    if (a === 'publicada') throw new ErrorApp('CONFLICTO', 'Se marca como publicada cuando todas las redes confirman.');
    if (a === 'borrador' && (await tx.select().from(t.envios).where(eq(t.envios.publicacionId, id))).length) throw new ErrorApp('CONFLICTO', 'Ya salió a publicarse: no puede volver a borrador.');
    if (a !== 'borrador') { const m = problemas(p, cl); if (m.length) throw new ErrorApp('VALIDACION', `${cl.nombre} no quiere que digas: ${m.join(', ')}. Cámbialo antes de seguir.`); if (!p.copy.trim()) throw new ErrorApp('VALIDACION', 'Falta el texto de la publicación.'); const hueco = /\[[^\]]+\]/.exec([p.titulo, p.copy, p.primerComentario, ...Object.values(p.textos)].join('\n')); if (hueco) throw new ErrorApp('VALIDACION', `Completa lo que quedó entre corchetes: ${hueco[0]}`); }
    let enlace: string | undefined;
    await tx.update(t.publicaciones).set({ estado: a, ...(a === 'cliente' && { enviadaCliente: sql`now()`, aprobada: null }), ...(a === 'programada' && { aprobada: sql`now()` }) }).where(eq(t.publicaciones.id, id));
    if (a === 'revision') await emitir(tx, c.workspaceId, 'publicacion.revision', { publicacionId: id });
    if (a === 'cliente') { if (!enEscritorio()) enlace = await crearEnlace(tx, c.workspaceId, cl.id, 'aprobacion', base, 14); await emitir(tx, c.workspaceId, 'publicacion.enviada_cliente', { publicacionId: id, enlace: enlace ?? '' }); }
    if (a === 'programada') await emitir(tx, c.workspaceId, 'publicacion.programada', { publicacionId: id, cuando: p.programadaPara.toISOString() });
    await anotar(tx, c, a === 'programada' ? `Aprobó en nombre del cliente «${p.titulo}»` : `Pasó «${p.titulo}» a ${a}`, 'publicacion', id);
    return enlace ? { enlace } : {};
  });
}
/** El cliente respondió por teléfono o por mensaje: su pedido queda como comentario suyo y la publicación vuelve a borrador. */
export async function anotarCambio(c: Contexto, id: string, nota: string) {
  exigir(c, 'clientes'); uuidOk(id, 'esa publicación'); const texto = validar(z.string().trim().min(3, 'Escribe qué pidió cambiar.').max(2000), nota);
  await con(c, async tx => {
    const [p] = await tx.update(t.publicaciones).set({ estado: 'borrador' }).where(and(eq(t.publicaciones.id, id), eq(t.publicaciones.estado, 'cliente'))).returning(); if (!p) throw new ErrorApp('CONFLICTO', 'Esta publicación ya no espera respuesta.');
    const [cl] = await tx.select().from(t.clientes).where(eq(t.clientes.id, p.clienteId));
    await tx.insert(t.comentarios).values({ workspaceId: c.workspaceId, publicacionId: id, de: 'cliente', autor: cl!.contactoNombre || cl!.nombre, texto });
    await emitir(tx, c.workspaceId, 'publicacion.cambios_pedidos', { publicacionId: id, nota: texto }); await anotar(tx, c, `Anotó los cambios que pidió el cliente en «${p.titulo}»`, 'publicacion', id);
  });
}
export const enlaceParaCliente = (c: Contexto, clienteId: string, tipo: 'aprobacion' | 'informe', base: string) => { exigir(c, 'clientes'); return con(c, async tx => { await clienteActivo(tx, clienteId); await anotar(tx, c, `Creó un enlace de ${tipo}`, 'cliente', clienteId); return crearEnlace(tx, c.workspaceId, clienteId, tipo, base, tipo === 'informe' ? 60 : 14); }); };
export async function comentar(c: Contexto, en: { publicacionId?: string; videoId?: string }, texto: string, segundo: number | null = null) {
  const x = validar(z.string().trim().min(1, 'Escribe el comentario.').max(2000), texto);
  await con(c, tx => tx.insert(t.comentarios).values({ workspaceId: c.workspaceId, ...en, de: 'equipo', autor: c.nombre, texto: x, segundo }));
}
export const resolver = (c: Contexto, id: string, si: boolean) => con(c, tx => tx.update(t.comentarios).set({ resuelto: si }).where(eq(t.comentarios.id, id)));

// ---------- Envíos a las redes ----------
export async function confirmarEnvio(c: Contexto, id: string, url: string) {
  exigir(c, 'contenido'); const u = validar(z.union([z.literal(''), z.url({ protocol: /^https?$/, message: 'El enlace de la publicación no es válido.' })]), url.trim());
  await con(c, async tx => {
    const [e] = await tx.update(t.envios).set({ estado: 'enviado', url: u, error: '', actualizado: sql`now()` }).where(and(eq(t.envios.id, id), inArray(t.envios.estado, ['por_confirmar', 'error']))).returning(); if (!e) throw noEsta('ese envío');
    await tx.select().from(t.publicaciones).where(eq(t.publicaciones.id, e.publicacionId)).for('update');
    if ((await tx.select().from(t.envios).where(eq(t.envios.publicacionId, e.publicacionId))).every(v => v.estado === 'enviado')) await tx.update(t.publicaciones).set({ estado: 'publicada', publicada: sql`now()` }).where(eq(t.publicaciones.id, e.publicacionId));
    await anotar(tx, c, `Confirmó la publicación en ${e.red}`, 'publicacion', e.publicacionId, u);
  });
}
export const reintentarEnvio = (c: Contexto, id: string) => { exigir(c, 'contenido'); return con(c, tx => tx.update(t.envios).set({ estado: 'pendiente', error: '', intentos: sql`${t.envios.intentos} + 1`, actualizado: sql`now()` }).where(and(eq(t.envios.id, id), eq(t.envios.estado, 'error')))); };
export const conexiones = (c: Contexto) => con(c, tx => tx.select().from(t.conexiones));
export async function guardarConexion(c: Contexto, red: string, modo: string, url: string) {
  exigir(c, 'ajustes');
  const d = validar(z.discriminatedUnion('modo', [z.object({ red: z.enum(REDES), modo: z.literal('manual') }), z.object({ red: z.enum(REDES), modo: z.literal('webhook'), url: z.url({ protocol: /^https$/, message: 'Pega la dirección https que te da Make, Zapier o n8n.' }) })]), { red, modo, url: url.trim() });
  await con(c, async tx => {
    const v = { modo: d.modo, url: d.modo === 'webhook' ? d.url : '' };
    await tx.insert(t.conexiones).values({ workspaceId: c.workspaceId, red: d.red as Red, ...v, secreto: nuevoToken() }).onConflictDoUpdate({ target: [t.conexiones.workspaceId, t.conexiones.red], set: v }); await anotar(tx, c, `Cambió la conexión de ${d.red} a ${d.modo}`, 'conexion', null);
  });
}

// ---------- Vista del cliente, sin cuenta ----------
export async function abrirEnlace(token: string, tipo: 'aprobacion' | 'informe') {
  if (token.length > 100) return null;
  const [x] = await enSistema(tx => tx.select({ e: t.enlaces, c: t.clientes, a: t.agencias }).from(t.enlaces).innerJoin(t.clientes, eq(t.clientes.id, t.enlaces.clienteId)).innerJoin(t.agencias, eq(t.agencias.id, t.enlaces.workspaceId)).where(and(eq(t.enlaces.tokenHash, resumen(token)), eq(t.enlaces.tipo, tipo), eq(t.enlaces.revocado, false), sql`${t.enlaces.expira} > now()`)));
  return x ? { workspaceId: x.a.id, agencia: x.a, cliente: x.c } : null;
}
export async function paraCliente(token: string) {
  const x = await abrirEnlace(token, 'aprobacion'); if (!x) return null;
  return { ...x, filas: await enAgencia(x.workspaceId, tx => filas(tx, and(eq(t.publicaciones.clienteId, x.cliente.id), eq(t.publicaciones.estado, 'cliente')))) };
}
export async function responderCliente(token: string, publicacionId: string, respuesta: { aprueba: true } | { aprueba: false; nota: string }) {
  const x = await abrirEnlace(token, 'aprobacion'); if (!x) throw new ErrorApp('SIN_PERMISO', 'El enlace venció. Pide uno nuevo a tu agencia.'); uuidOk(publicacionId, 'esa publicación');
  const autor = x.cliente.contactoNombre || x.cliente.nombre, nota = respuesta.aprueba ? '' : validar(z.string().trim().min(3, 'Cuéntanos qué cambiar.').max(2000), respuesta.nota);
  await enAgencia(x.workspaceId, async tx => {
    const [p] = await tx.update(t.publicaciones).set(respuesta.aprueba ? { estado: 'programada', aprobada: sql`now()` } : { estado: 'borrador' }).where(and(eq(t.publicaciones.id, publicacionId), eq(t.publicaciones.clienteId, x.cliente.id), eq(t.publicaciones.estado, 'cliente'))).returning();
    if (!p) throw new ErrorApp('CONFLICTO', 'Esta publicación ya fue respondida.');
    if (respuesta.aprueba) await emitir(tx, x.workspaceId, 'publicacion.aprobada', { publicacionId });
    else { await tx.insert(t.comentarios).values({ workspaceId: x.workspaceId, publicacionId, de: 'cliente', autor, texto: nota }); await emitir(tx, x.workspaceId, 'publicacion.cambios_pedidos', { publicacionId, nota }); }
    await anotar(tx, { workspaceId: x.workspaceId, nombre: `${autor} (cliente)` }, `${respuesta.aprueba ? 'Aprobó' : 'Pidió cambios en'} «${p.titulo}»`, 'publicacion', publicacionId);
  });
}
export const abrirCorto = async (codigo: string) => (await enSistema(tx => tx.update(t.enlacesCortos).set({ clics: sql`${t.enlacesCortos.clics} + 1` }).where(eq(t.enlacesCortos.codigo, codigo)).returning()))[0]?.destino;
export async function calendarioIcs(token: string) {
  const [a] = await enSistema(tx => tx.select().from(t.agencias).where(eq(t.agencias.calendarioToken, token))); if (!a) return null;
  return { agencia: a, filas: await enAgencia(a.id, tx => filas(tx, and(isNull(t.clientes.archivado), gte(t.publicaciones.programadaPara, new Date(Date.now() - 60 * 864e5))))) };
}
