import { and, eq, inArray } from 'drizzle-orm';
import { tablas as t, type Tx } from '@aso/db';
import { enEscritorio, type Eventos, type TipoEvento } from '@aso/shared';
import { enviarCorreo } from './correo.ts';

const APP = () => process.env.APP_URL ?? 'http://localhost:3000';
interface Evento { id: string; workspaceId: string; tipo: string; datos: unknown }

/** Traduce cada evento de negocio a correos. Los módulos no saben que esto existe. */
export async function avisar(tx: Tx, e: Evento) {
  if (enEscritorio()) return; // sin servidor no hay a quién escribirle: todo pasa en esta misma computadora
  const mandar = (para: string[], asunto: string, cuerpo: string) => Promise.all([...new Set(para.filter(Boolean))].map((p, i) => enviarCorreo(tx, e.workspaceId, { para: p, asunto, cuerpo, clave: `${e.id}-${i}` })));
  const equipo = async (roles: ('dueno' | 'gestor' | 'creador')[]) => (await tx.select({ email: t.usuarios.email }).from(t.miembros).innerJoin(t.usuarios, eq(t.usuarios.id, t.miembros.usuarioId)).where(and(eq(t.miembros.workspaceId, e.workspaceId), inArray(t.miembros.rol, roles)))).map(x => x.email);
  const pub = async (id: string) => (await tx.select({ p: t.publicaciones, c: t.clientes }).from(t.publicaciones).innerJoin(t.clientes, eq(t.clientes.id, t.publicaciones.clienteId)).where(eq(t.publicaciones.id, id)))[0];
  const [ag] = await tx.select().from(t.agencias).where(eq(t.agencias.id, e.workspaceId));
  const d = <K extends TipoEvento>() => e.datos as Eventos[K];
  switch (e.tipo as TipoEvento) {
    case 'publicacion.revision': { const x = await pub(d<'publicacion.revision'>().publicacionId); if (x) await mandar(await equipo(['dueno', 'gestor']), `Por revisar: ${x.p.titulo}`, `«${x.p.titulo}», de ${x.c.nombre}, está lista para revisar.\n\n${APP()}/publicacion/${x.p.id}`); break; }
    case 'publicacion.enviada_cliente': { const { publicacionId, enlace } = d<'publicacion.enviada_cliente'>(), x = await pub(publicacionId); if (x) await mandar([x.c.contactoEmail], `${ag?.nombre}: tienes contenido por aprobar`, `Hola${x.c.contactoNombre ? ' ' + x.c.contactoNombre : ''}:\n\n«${x.p.titulo}» espera tu aprobación. Ábrela aquí, sin crear cuenta:\n${enlace}\n\nEl enlace vence en 14 días.\n\n${ag?.nombre}`); break; }
    case 'publicacion.aprobada': { const x = await pub(d<'publicacion.aprobada'>().publicacionId); if (x) await mandar(await equipo(['dueno', 'gestor', 'creador']), `${x.c.nombre} aprobó «${x.p.titulo}»`, `Quedó programada.\n\n${APP()}/publicacion/${x.p.id}`); break; }
    case 'publicacion.cambios_pedidos': { const { publicacionId, nota } = d<'publicacion.cambios_pedidos'>(), x = await pub(publicacionId); if (x) await mandar(await equipo(['dueno', 'gestor', 'creador']), `${x.c.nombre} pidió cambios en «${x.p.titulo}»`, `${nota}\n\n${APP()}/publicacion/${x.p.id}`); break; }
    case 'miembro.invitado': { const { email, enlace } = d<'miembro.invitado'>(); await mandar([email], `Te invitaron a ${ag?.nombre}`, `Crea tu clave aquí:\n${enlace}\n\nLa invitación vence en 7 días.`); break; }
    case 'publicacion.programada': case 'documento.emitido': break;
  }
}
