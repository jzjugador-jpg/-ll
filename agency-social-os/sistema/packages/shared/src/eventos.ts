/** Contrato entre módulos. Un módulo nunca llama a otro: deja un evento y el proceso de colas lo reparte. */
export interface Eventos {
  'publicacion.revision': { publicacionId: string };
  'publicacion.enviada_cliente': { publicacionId: string; enlace: string };
  'publicacion.aprobada': { publicacionId: string };
  'publicacion.cambios_pedidos': { publicacionId: string; nota: string };
  'publicacion.programada': { publicacionId: string; cuando: string };
  'documento.emitido': { documentoId: string };
  'miembro.invitado': { email: string; enlace: string };
}
export type TipoEvento = keyof Eventos;
export const COLAS = { eventos: 'eventos', publicar: 'publicar', video: 'video' } as const;
