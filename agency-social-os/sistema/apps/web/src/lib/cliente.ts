import { notFound } from 'next/navigation';
import { cache } from 'react';
import { ErrorApp } from '@aso/shared';
import { requerir } from '@/lib/sesion';
import { obtenerCliente } from '@/servicios/clientes';
/** Cliente de la ruta, una sola vez por visita aunque lo pidan el marco y la página. */
export const clienteRuta = cache(async (id: string) => { const { ctx } = await requerir(); return { ctx, c: await obtenerCliente(ctx, id).catch(e => { if (e instanceof ErrorApp) notFound(); throw e; }) }; });
