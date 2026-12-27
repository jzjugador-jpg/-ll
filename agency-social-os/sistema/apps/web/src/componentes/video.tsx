'use client';
import { useRef, useState } from 'react';
import { Boton, Formulario, Subir } from './formulario';
import { comentar, resolver } from '@/app/acciones';
import type { Accion } from '@/lib/tipos';
export interface Op { sincronizar: boolean; silencios: boolean; vertical: boolean; subtitulos: boolean }
const mmss = (s: number) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
const NOMBRES: [keyof Op, string][] = [['silencios', 'Quitar las pausas'], ['vertical', 'Convertir a vertical'], ['subtitulos', 'Poner subtítulos'], ['sincronizar', 'Usar el audio del micrófono']];
export function Opciones({ v, audio }: { v: Op; audio: boolean }) { return <fieldset className="chips"><legend>¿Qué le hacemos?</legend>{NOMBRES.filter(([k]) => audio || k !== 'sincronizar').map(([k, n]) => <label key={k}><input type="checkbox" name="opciones" value={k} defaultChecked={v[k]} />{n}</label>)}</fieldset>; }
export function NuevoVideo({ accion, clientes, inicial }: { accion: Accion; clientes: { id: string; nombre: string }[]; inicial?: string }) {
  const [audio, setAudio] = useState(false), [n, setN] = useState(0), ocupar = (b: boolean) => setN(x => x + (b ? 1 : -1));
  return <Formulario accion={accion} className="v papel"><div className="g2"><label>Cliente<select name="clienteId" defaultValue={inicial}>{clientes.map(c => <option key={c.id} value={c.id}>{c.nombre}</option>)}</select></label><label>Título<input name="titulo" required maxLength={140} /></label></div>
    <Subir nombre="video" titulo="Video de la cámara" acepta="video/mp4,video/quicktime,video/webm" alOcupar={ocupar} /><Subir nombre="audio" titulo="Audio del micrófono (opcional)" acepta="audio/*" alCambiar={a => setAudio(!!a)} alOcupar={ocupar} />
    <Opciones key={String(audio)} audio={audio} v={{ sincronizar: true, silencios: true, vertical: true, subtitulos: false }} /><div className="f"><button className="p" disabled={n > 0}>Editar video</button></div></Formulario>;
}
export function Revision({ id, src, comentarios }: { id: string; src: string; comentarios: { id: string; autor: string; texto: string; segundo: number | null; resuelto: boolean }[] }) {
  const v = useRef<HTMLVideoElement>(null), [t, setT] = useState(0);
  return <div className="v"><video className="gr" ref={v} src={src} controls playsInline preload="metadata" onTimeUpdate={e => setT(e.currentTarget.currentTime)} />
    <Formulario accion={comentar.bind(null, { videoId: id })} limpiar><input type="hidden" name="segundo" value={Math.floor(t)} readOnly /><label>Comentario en {mmss(t)}<textarea name="texto" rows={2} style={{ minHeight: 70 }} required onFocus={() => v.current?.pause()} /></label><div className="f"><button>Comentar</button></div></Formulario>
    <ul className="lista">{comentarios.map(c => <li key={c.id} className="f sep"><span className="crece"><button type="button" className="t" onClick={() => { if (v.current && c.segundo !== null) { v.current.currentTime = c.segundo; void v.current.play(); } }}>{mmss(c.segundo ?? 0)}</button> <span style={{ textDecoration: c.resuelto ? 'line-through' : undefined }}><b>{c.autor}:</b> {c.texto}</span></span><Boton className="t" accion={resolver.bind(null, c.id, !c.resuelto)}>{c.resuelto ? 'Reabrir' : 'Listo'}</Boton></li>)}</ul></div>;
}
