import { Resend } from 'resend';
import { tablas as t, type Tx } from '@aso/db';

export interface Correo { para: string; asunto: string; cuerpo: string; clave: string }
export interface ProveedorCorreo { enviar(c: Correo): Promise<void> }

class ConResend implements ProveedorCorreo {
  private r: Resend; private de: string;
  constructor(llave: string, de: string) { this.r = new Resend(llave); this.de = de; }
  async enviar(c: Correo) {
    const { error } = await this.r.emails.send({ from: this.de, to: c.para, subject: c.asunto, text: c.cuerpo }, { idempotencyKey: c.clave });
    if (error) throw new Error(error.message);
  }
}
export const proveedorCorreo = (): ProveedorCorreo | null => process.env.RESEND_API_KEY && process.env.CORREO_DE ? new ConResend(process.env.RESEND_API_KEY, process.env.CORREO_DE) : null;

/** Envía y deja constancia. Sin proveedor, el correo queda en la bandeja para copiarlo a mano. */
export async function enviarCorreo(tx: Tx, workspaceId: string, c: Correo, p = proveedorCorreo()) {
  let estado: 'enviado' | 'error' | 'sin_proveedor' = 'sin_proveedor', error = '';
  if (p) try { await p.enviar(c); estado = 'enviado'; } catch (e) { estado = 'error'; error = (e as Error).message; }
  await tx.insert(t.correos).values({ workspaceId, para: c.para, asunto: c.asunto, cuerpo: c.cuerpo, estado, error });
}
