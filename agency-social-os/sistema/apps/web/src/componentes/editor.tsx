'use client';
import { useMemo, useState } from 'react';
import { adaptar, FORMATOS, LIMITE, prohibidasEn, REDES, type Red } from '@aso/shared';
import { Formulario, Subir } from './formulario';
import { Avatar, Poster } from './piezas';
import type { Accion } from '@/lib/tipos';
export interface ClienteEditor { id: string; nombre: string; color: string; logoId: string | null; web: string; pilares: string[]; prohibidas: string[]; etiquetas: string[]; redes: Red[] }
export interface Valores { clienteId: string; titulo: string; copy: string; formato: string; pilar: string; redes: Red[]; textos: Partial<Record<Red, string>>; primerComentario: string; fecha: string; hora: string; archivo: { id: string; tipo: string; nombre: string } | null }
export function Editor({ accion, clientes, v, nueva }: { accion: Accion; clientes: ClienteEditor[]; v: Valores; nueva: boolean }) {
  const [d, setD] = useState(v), [red, setRed] = useState<Red>(v.redes[0] ?? 'Instagram'), [sube, setSube] = useState(false), c = clientes.find(x => x.id === d.clienteId) ?? clientes[0]!;
  const pon = (x: Partial<Valores>) => setD(a => ({ ...a, ...x })), activa = d.redes.includes(red) ? red : d.redes[0];
  const malas = useMemo(() => prohibidasEn([d.titulo, d.copy, d.primerComentario, ...Object.values(d.textos)].join(' | '), c.prohibidas), [d, c]);
  const auto = (r: Red) => adaptar(r, { titulo: d.titulo, copy: d.copy, etiquetas: c.etiquetas, enlace: c.web ? '{enlace}' : '' }), texto = activa ? d.textos[activa]?.trim() || auto(activa) : '';
  return <Formulario accion={accion} className="dos"><div className="v" style={{ gap: 20 }}>
    <div className="g2"><label>Cliente<select name="clienteId" value={c.id} onChange={e => { const n = clientes.find(x => x.id === e.target.value)!; pon({ clienteId: n.id, pilar: n.pilares[0] ?? '', redes: n.redes }); }}>{clientes.map(x => <option key={x.id} value={x.id}>{x.nombre}</option>)}</select></label><label>Tema<select name="pilar" value={d.pilar} onChange={e => pon({ pilar: e.target.value })}>{[...new Set([...c.pilares, ...(d.clienteId === v.clienteId && v.pilar ? [v.pilar] : [])])].map(x => <option key={x}>{x}</option>)}</select></label></div>
    <label>Título<input name="titulo" value={d.titulo} maxLength={140} required onChange={e => pon({ titulo: e.target.value })} /></label>
    <label>Texto<textarea name="copy" rows={6} value={d.copy} maxLength={5000} onChange={e => pon({ copy: e.target.value })} /></label>
    {malas.length > 0 && <p className="aviso" role="alert">{c.nombre} no quiere que digas: <b>{malas.join(', ')}</b></p>}
    <fieldset className="chips"><legend>Formato</legend>{FORMATOS.map(f => <label key={f}><input type="radio" name="formato" value={f} checked={d.formato === f} onChange={() => pon({ formato: f })} />{f}</label>)}</fieldset>
    <fieldset className="chips"><legend>¿Dónde se publica?</legend>{REDES.map(r => <label key={r}><input type="checkbox" name="redes" value={r} checked={d.redes.includes(r)} onChange={e => { pon({ redes: REDES.filter(x => (x === r ? e.target.checked : d.redes.includes(x))) }); if (e.target.checked) setRed(r); }} />{r}</label>)}</fieldset>
    <Subir nombre="archivoId" titulo="Imagen o video" acepta="image/jpeg,image/png,image/webp,image/gif,video/mp4,video/quicktime,video/webm" inicial={v.archivo} alCambiar={a => pon({ archivo: a && { ...a, nombre: '' } })} alOcupar={setSube} />
    <div className="g2"><label>Día<input type="date" name="fecha" value={d.fecha} required onChange={e => pon({ fecha: e.target.value })} /></label><label>Hora<input type="time" name="hora" value={d.hora} required onChange={e => pon({ hora: e.target.value })} /></label></div>
    <details><summary>Cambiar el texto de una red</summary><div className="v">{d.redes.map(r => <label key={r}>{r}<textarea name={`texto_${r}`} rows={4} maxLength={LIMITE[r]} value={d.textos[r] ?? ''} placeholder={auto(r)} onFocus={() => setRed(r)} onChange={e => pon({ textos: { ...d.textos, [r]: e.target.value } })} /></label>)}<span className="pista">Si lo dejas vacío, se adapta solo. Donde escribas {'{enlace}'} va el enlace que cuenta los clics.</span></div></details>
    <details><summary>Primer comentario</summary><div><label>Se publica debajo, si la red lo permite<textarea name="primerComentario" rows={3} maxLength={1000} value={d.primerComentario} onChange={e => pon({ primerComentario: e.target.value })} /></label></div></details>
    <div className="f"><button className="p" name="luego" value="revision" disabled={sube || malas.length > 0}>Guardar y pasar a revisión</button><button name="luego" value="" disabled={sube}>{nueva ? 'Guardar borrador' : 'Guardar'}</button></div>
  </div><aside className="v"><div className="seg" role="group" aria-label="Vista previa por red">{d.redes.map(r => <button type="button" key={r} aria-pressed={r === activa} onClick={() => setRed(r)}>{r}</button>)}</div>
    <div className="tel"><div className="cabt"><Avatar c={c} t={34} /><b>{c.nombre}</b></div><Poster color={c.color} titulo={d.titulo} src={d.archivo && `/archivo/${d.archivo.id}`} tipo={d.archivo?.tipo} /><p className="txt texto" style={{ padding: '10px 12px' }}>{texto || 'Aquí verás el texto como sale en cada red.'}</p></div>{activa && <p className="pista" style={{ textAlign: 'center' }}>{texto.length} de {LIMITE[activa]} caracteres</p>}</aside></Formulario>;
}
