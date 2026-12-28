import { fork } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { ErrorEdicion, type EditorVideo } from '../../jobs/src/video.ts';
import type { Entrega, Pedido } from './proceso-video.ts';

/** Edita con el FFmpeg que trae el programa, de uno en uno para no trabar la computadora. */
export class EditorLocal implements EditorVideo {
  private turno: Promise<unknown> = Promise.resolve(); private vivos = new Set<ReturnType<typeof fork>>();
  private guion: string; private medios: Pick<Pedido, 'ffmpeg' | 'fuentes' | 'voz'>;
  constructor(guion: string, medios: Pick<Pedido, 'ffmpeg' | 'fuentes' | 'voz'>) { this.guion = guion; this.medios = medios; }
  editar(p: Parameters<EditorVideo['editar']>[0]) {
    const r = this.turno.then(() => this.uno(p)); this.turno = r.catch(() => {}); return r;
  }
  private async uno(p: Parameters<EditorVideo['editar']>[0]) {
    const r = await new Promise<Entrega>((ok, mal) => {
      const h = fork(this.guion, { env: { ...process.env, ELECTRON_RUN_AS_NODE: '1' }, stdio: ['ignore', 'inherit', 'inherit', 'ipc'] }); this.vivos.add(h);
      h.once('message', m => ok(m as Entrega)); h.once('error', mal); h.once('exit', c => { this.vivos.delete(h); mal(new Error(`El editor de video se cerró (${c}).`)); });
      h.send({ ...p, ...this.medios } satisfies Pedido);
    });
    if ('error' in r) throw r.claro ? new ErrorEdicion(r.error) : new Error(r.error);
    return { salida: createReadStream(r.salida), resultado: r.resultado };
  }
  cerrar() { for (const h of this.vivos) if (h.connected) h.disconnect(); }
}
