import { createHash, randomBytes, randomUUID, scrypt as scryptCb, timingSafeEqual, type ScryptOptions } from 'node:crypto';
import { and, count, eq, gt, like, sql } from 'drizzle-orm';
import { emitir, enSistema, tablas as t, type Tx } from '@aso/db';
import { claveNueva, enEscritorio, ErrorApp, esquemaRegistro, ROLES, validar, type Rol } from '@aso/shared';
import { z } from 'zod';
import { anotar, codigoPg, con, exigir, type Contexto } from './contexto.ts';

const COSTO: ScryptOptions = { N: 2 ** 16, r: 8, p: 1, maxmem: 128 * 1024 * 1024 };
const scrypt = (clave: string, sal: Buffer) => new Promise<Buffer>((ok, mal) => scryptCb(clave.normalize('NFKC'), sal, 32, COSTO, (e, k) => (e ? mal(e) : ok(k))));
export const resumen = (token: string) => createHash('sha256').update(token).digest('hex');
export const nuevoToken = () => randomBytes(32).toString('base64url');
export async function cifrar(clave: string) { const sal = randomBytes(16); return `${sal.toString('hex')}:${(await scrypt(clave, sal)).toString('hex')}`; }
async function coincide(clave: string, guardada: string) { const [s = '', h = ''] = guardada.split(':'), k = await scrypt(clave, Buffer.from(s, 'hex')), b = Buffer.from(h, 'hex'); return b.length === k.length && timingSafeEqual(k, b); }
const FALSA = `${'00'.repeat(16)}:${'00'.repeat(32)}`;
const DIAS = enEscritorio() ? 365 : 30;

/** Hasta `max` intentos por clave cada 15 minutos. */
export async function limitar(clave: string, max: number) {
  const [r] = await enSistema(tx => tx.insert(t.intentos).values({ clave, cuenta: 1 }).onConflictDoUpdate({ target: t.intentos.clave, set: { cuenta: sql`case when ${t.intentos.desde} < now() - interval '15 minutes' then 1 else ${t.intentos.cuenta} + 1 end`, desde: sql`case when ${t.intentos.desde} < now() - interval '15 minutes' then now() else ${t.intentos.desde} end` } }).returning());
  if (r!.cuenta > max) throw new ErrorApp('SIN_PERMISO', 'Demasiados intentos. Espera 15 minutos y prueba otra vez.');
}
export async function abrirSesion(tx: Tx, usuarioId: string, workspaceId: string) {
  const token = nuevoToken(), expira = new Date(Date.now() + DIAS * 864e5);
  await tx.insert(t.sesiones).values({ id: resumen(token), usuarioId, workspaceId, expira });
  return { token, expira };
}
export async function registroAbierto() { return process.env.REGISTRO === 'abierto' || (await enSistema(tx => tx.select({ n: count() }).from(t.agencias)))[0]!.n === 0; }
async function fundar(tx: Tx, d: { agencia: string; nombre: string; email: string; clave: string }) {
  const [a] = await tx.insert(t.agencias).values({ nombre: d.agencia, calendarioToken: nuevoToken() }).returning();
  const [u] = await tx.insert(t.usuarios).values({ email: d.email, nombre: d.nombre, clave: d.clave }).returning();
  await tx.insert(t.miembros).values({ workspaceId: a!.id, usuarioId: u!.id, rol: 'dueno' });
  await anotar(tx, { workspaceId: a!.id, usuarioId: u!.id, nombre: u!.nombre }, 'Creó la agencia', 'agencia', a!.id);
  return abrirSesion(tx, u!.id, a!.id);
}
export async function registrar(datos: unknown) {
  const d = validar(esquemaRegistro, datos), clave = await cifrar(d.clave);
  try {
    return await enSistema(async tx => {
      await tx.execute(sql`select pg_advisory_xact_lock(724001)`); // dos registros a la vez no pueden ser ambos «el primero»
      if (process.env.REGISTRO !== 'abierto' && (await tx.select({ n: count() }).from(t.agencias))[0]!.n > 0) throw new ErrorApp('SIN_PERMISO', 'El registro está cerrado. Pide una invitación a tu agencia.');
      return fundar(tx, { ...d, clave });
    });
  } catch (e) { if (codigoPg(e) === '23505') throw new ErrorApp('CONFLICTO', 'Ya hay una cuenta con ese correo. Entra con tu clave.'); throw e; }
}
export async function entrar(email: string, clave: string, ip: string) {
  const e = email.trim().toLowerCase();
  await limitar(`entrar:ip:${ip}`, 60); await limitar(`entrar:${resumen(e)}`, 10);
  const [x] = await enSistema(tx => tx.select({ u: t.usuarios, m: t.miembros }).from(t.usuarios).innerJoin(t.miembros, eq(t.miembros.usuarioId, t.usuarios.id)).where(eq(t.usuarios.email, e)).limit(1));
  const bien = await coincide(clave, x?.u.clave ?? FALSA);
  if (!x || !bien) throw new ErrorApp('SIN_PERMISO', 'El correo o la clave no coinciden. Toca «Ver» para revisar lo que escribiste.');
  return enSistema(async tx => { await tx.delete(t.intentos).where(eq(t.intentos.clave, `entrar:${resumen(e)}`)); return abrirSesion(tx, x.u.id, x.m.workspaceId); });
}
/** Para quien administra el servidor. */
export const correosRegistrados = async () => (await enSistema(tx => tx.select({ e: t.usuarios.email }).from(t.usuarios).orderBy(t.usuarios.creado))).map(x => x.e);
export const salir = (token: string) => enSistema(tx => tx.delete(t.sesiones).where(eq(t.sesiones.id, resumen(token))));
export async function leerSesion(token: string) {
  const [x] = await enSistema(tx => tx.select({ u: t.usuarios, m: t.miembros, a: t.agencias }).from(t.sesiones).innerJoin(t.usuarios, eq(t.usuarios.id, t.sesiones.usuarioId)).innerJoin(t.miembros, and(eq(t.miembros.usuarioId, t.sesiones.usuarioId), eq(t.miembros.workspaceId, t.sesiones.workspaceId))).innerJoin(t.agencias, eq(t.agencias.id, t.sesiones.workspaceId)).where(and(eq(t.sesiones.id, resumen(token)), gt(t.sesiones.expira, sql`now()`))));
  return x ? { ctx: { workspaceId: x.a.id, usuarioId: x.u.id, nombre: x.u.nombre, email: x.u.email, rol: x.m.rol } satisfies Contexto, agencia: x.a } : null;
}

// ---------- Equipo ----------
export const equipo = (c: Contexto) => con(c, async tx => ({
  miembros: await tx.select({ id: t.usuarios.id, nombre: t.usuarios.nombre, email: t.usuarios.email, rol: t.miembros.rol }).from(t.miembros).innerJoin(t.usuarios, eq(t.usuarios.id, t.miembros.usuarioId)),
  invitaciones: await tx.select().from(t.invitaciones).where(and(eq(t.invitaciones.usada, false), gt(t.invitaciones.expira, sql`now()`)))
}));
export async function invitar(c: Contexto, datos: unknown, base: string) {
  exigir(c, 'ajustes');
  const d = validar(z.object({ email: z.email('El correo no es válido.').transform(s => s.toLowerCase()), rol: z.enum(ROLES) }), datos), token = nuevoToken(), enlace = `${base}/invitacion/${token}`;
  if ((await enSistema(tx => tx.select().from(t.usuarios).where(eq(t.usuarios.email, d.email)))).length) throw new ErrorApp('CONFLICTO', 'Ese correo ya tiene una cuenta.');
  await con(c, async tx => {
    await tx.insert(t.invitaciones).values({ workspaceId: c.workspaceId, email: d.email, rol: d.rol, tokenHash: resumen(token), expira: new Date(Date.now() + 7 * 864e5) });
    await emitir(tx, c.workspaceId, 'miembro.invitado', { email: d.email, enlace }); await anotar(tx, c, `Invitó a ${d.email}`, 'equipo', null);
  });
  return enlace;
}
export async function verInvitacion(token: string) { return (await enSistema(tx => tx.select({ i: t.invitaciones, a: t.agencias }).from(t.invitaciones).innerJoin(t.agencias, eq(t.agencias.id, t.invitaciones.workspaceId)).where(and(eq(t.invitaciones.tokenHash, resumen(token)), eq(t.invitaciones.usada, false), gt(t.invitaciones.expira, sql`now()`)))))[0]; }
export async function aceptarInvitacion(token: string, datos: unknown) {
  const d = validar(z.object({ nombre: z.string().trim().min(1, 'Escribe tu nombre.').max(80), clave: claveNueva }), datos), clave = await cifrar(d.clave);
  try {
    return await enSistema(async tx => {
      const [i] = await tx.update(t.invitaciones).set({ usada: true }).where(and(eq(t.invitaciones.tokenHash, resumen(token)), eq(t.invitaciones.usada, false), gt(t.invitaciones.expira, sql`now()`))).returning();
      if (!i) throw new ErrorApp('NO_ENCONTRADO', 'La invitación venció o ya se usó. Pide otra.');
      const [u] = await tx.insert(t.usuarios).values({ email: i.email, nombre: d.nombre, clave }).returning();
      await tx.insert(t.miembros).values({ workspaceId: i.workspaceId, usuarioId: u!.id, rol: i.rol });
      await anotar(tx, { workspaceId: i.workspaceId, usuarioId: u!.id, nombre: d.nombre }, 'Entró al equipo', 'equipo', u!.id);
      return abrirSesion(tx, u!.id, i.workspaceId);
    });
  } catch (e) { if (codigoPg(e) === '23505') throw new ErrorApp('CONFLICTO', 'Ese correo ya tiene una cuenta.'); throw e; }
}
export async function quitarMiembro(c: Contexto, usuarioId: string) {
  exigir(c, 'ajustes'); if (usuarioId === c.usuarioId) throw new ErrorApp('CONFLICTO', 'No puedes quitarte a ti.');
  await con(c, async tx => { await tx.delete(t.miembros).where(eq(t.miembros.usuarioId, usuarioId)); await anotar(tx, c, 'Quitó a una persona del equipo', 'equipo', usuarioId); });
  await enSistema(async tx => { await tx.delete(t.sesiones).where(and(eq(t.sesiones.usuarioId, usuarioId), eq(t.sesiones.workspaceId, c.workspaceId))); if (!(await tx.select().from(t.miembros).where(eq(t.miembros.usuarioId, usuarioId))).length) await tx.delete(t.usuarios).where(eq(t.usuarios.id, usuarioId)); });
}
export async function cambiarRol(c: Contexto, usuarioId: string, rol: Rol) {
  exigir(c, 'ajustes'); if (usuarioId === c.usuarioId) throw new ErrorApp('CONFLICTO', 'No puedes cambiar tu propio rol.');
  const r = validar(z.enum(ROLES), rol);
  await con(c, async tx => { await tx.update(t.miembros).set({ rol: r }).where(eq(t.miembros.usuarioId, usuarioId)); await anotar(tx, c, `Cambió un rol a ${r}`, 'equipo', usuarioId); });
}
export async function cambiarClave(c: Contexto, actual: string, nueva: string, tokenActual: string) {
  const n = validar(claveNueva, nueva); await limitar(`clave:${c.usuarioId}`, 10);
  const [u] = await enSistema(tx => tx.select().from(t.usuarios).where(eq(t.usuarios.id, c.usuarioId)));
  if (!u || !(await coincide(actual, u.clave))) throw new ErrorApp('SIN_PERMISO', 'Tu clave actual no es esa.');
  const clave = await cifrar(n);
  await enSistema(async tx => { await tx.update(t.usuarios).set({ clave }).where(eq(t.usuarios.id, c.usuarioId)); await tx.delete(t.sesiones).where(and(eq(t.sesiones.usuarioId, c.usuarioId), sql`${t.sesiones.id} <> ${resumen(tokenActual)}`)); });
}

// ---------- Programa de escritorio ----------
// Los datos ya están en la computadora de quien los usa: una clave aquí estorba y no protege nada. En un servidor esto no existe.
const soloLocal = () => { if (!enEscritorio()) throw new ErrorApp('NO_ENCONTRADO', 'Esto solo existe en el programa de escritorio.'); };
/** Cuenta sin correo ni clave: con la clave vacía nadie puede entrar por el formulario de un servidor si algún día se mudan los datos. */
const sinClave = () => ({ email: `${randomUUID()}@${LOCAL}`, clave: '' });
const LOCAL = 'escritorio.invalid', nombrePropio = z.string().trim().min(1, 'Escribe el nombre.').max(80);
export async function perfiles() { soloLocal(); return enSistema(tx => tx.select({ usuarioId: t.usuarios.id, workspaceId: t.agencias.id, nombre: t.usuarios.nombre, agencia: t.agencias.nombre }).from(t.miembros).innerJoin(t.usuarios, eq(t.usuarios.id, t.miembros.usuarioId)).innerJoin(t.agencias, eq(t.agencias.id, t.miembros.workspaceId)).where(like(t.usuarios.email, `%@${LOCAL}`)).orderBy(t.agencias.creado, t.usuarios.creado)); }
export async function entrarComo(usuarioId: string, workspaceId: string) {
  if (!(await perfiles()).some(p => p.usuarioId === usuarioId && p.workspaceId === workspaceId)) throw new ErrorApp('NO_ENCONTRADO', 'Esa persona ya no está en el equipo.');
  return enSistema(tx => abrirSesion(tx, usuarioId, workspaceId));
}
export async function crearLocal(datos: unknown) { soloLocal(); const d = validar(z.object({ agencia: z.string().trim().min(1, 'Escribe el nombre de tu agencia.').max(80), nombre: nombrePropio }), datos); return enSistema(tx => fundar(tx, { ...d, ...sinClave() })); }
export async function agregarPersona(c: Contexto, datos: unknown) {
  soloLocal(); exigir(c, 'ajustes'); const d = validar(z.object({ nombre: nombrePropio, rol: z.enum(ROLES) }), datos);
  await enSistema(async tx => { const [u] = await tx.insert(t.usuarios).values({ nombre: d.nombre, ...sinClave() }).returning(); await tx.insert(t.miembros).values({ workspaceId: c.workspaceId, usuarioId: u!.id, rol: d.rol }); await anotar(tx, c, `Agregó a ${d.nombre} al equipo`, 'equipo', u!.id); });
}
/** Para quien administra el servidor: pone una clave nueva al azar y cierra las sesiones abiertas. */
export async function restablecerClave(email: string): Promise<string | null> {
  const nueva = randomBytes(12).toString('base64url'), clave = await cifrar(nueva);
  return enSistema(async tx => { const [u] = await tx.update(t.usuarios).set({ clave }).where(eq(t.usuarios.email, email.trim().toLowerCase())).returning(); if (!u) return null; await tx.delete(t.sesiones).where(eq(t.sesiones.usuarioId, u.id)); return nueva; });
}
