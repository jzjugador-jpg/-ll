/** Proceso aparte para un solo video: si falla o se queda sin memoria, el programa sigue abierto. */
import type { OpcionesVideo } from '@aso/db';
import { detener, ErrorVideo, procesar } from './edicion.ts';
import { reconocedor } from './voz.ts';

export interface Pedido { opciones: OpcionesVideo; video: string; audio: string | null; dir: string; ffmpeg: string; fuentes: string; voz: string }
export type Entrega = { salida: string; resultado: Awaited<ReturnType<typeof procesar>>['resultado'] } | { error: string; claro: boolean };
process.on('disconnect', () => { detener(); process.exit(1); });
process.once('message', async (p: Pedido) => {
  let r: Entrega;
  try { r = await procesar({ ffmpeg: p.ffmpeg, fuentes: p.fuentes, transcribir: reconocedor(p.voz) }, p.dir, p.video, p.audio, p.opciones); }
  catch (e) { console.error(e); r = { error: (e as Error).message, claro: e instanceof ErrorVideo }; }
  process.send!(r, () => process.exit(0));
});
