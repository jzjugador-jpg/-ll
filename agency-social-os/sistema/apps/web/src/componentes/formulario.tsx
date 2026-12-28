'use client';
import { useEffect, useRef, useState, useTransition } from 'react';
import type { Accion, Respuesta } from '@/lib/tipos';

export function Copiar({ texto, whatsapp, etiqueta }: { texto: string; whatsapp?: string | undefined; etiqueta?: string }) {
  const [ya, setYa] = useState(false), campo = useRef<HTMLInputElement>(null);
  if (etiqueta) return <div><button type="button" onClick={() => void navigator.clipboard.writeText(texto).then(() => setYa(true), () => setYa(false))}>{ya ? 'Copiado' : etiqueta}</button></div>;
  return <div className="copiar"><input readOnly ref={campo} value={texto} aria-label="Enlace" onFocus={e => e.target.select()} />
    <button type="button" onClick={async () => { try { await navigator.clipboard.writeText(texto); setYa(true); } catch { campo.current?.select(); } }}>{ya ? 'Copiado' : 'Copiar'}</button>
    {whatsapp !== undefined && <a className="btn" target="_blank" rel="noreferrer" href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(`Hola, aquí puedes ver tu contenido: ${texto}`)}`}>Enviar por WhatsApp</a>}</div>;
}
export function Respuestas({ r, whatsapp }: { r: Respuesta; whatsapp?: string | undefined }) {
  return <div role="status" className="v" style={{ gap: 8 }}>{r.error && <p className="aviso">{r.error}</p>}{r.aviso && <p className="ok">{r.aviso}</p>}{r.enlace && <Copiar texto={r.enlace} whatsapp={whatsapp} />}</div>;
}
/** Envía sin borrar lo escrito cuando hay un error. */
export function Formulario({ accion, children, className = 'v', limpiar, whatsapp }: { accion: Accion; children: React.ReactNode; className?: string; limpiar?: boolean; whatsapp?: string }) {
  const [r, setR] = useState<Respuesta>({}), [ocupado, ir] = useTransition();
  return <form className={className} aria-busy={ocupado} onSubmit={e => { e.preventDefault(); if (ocupado) return; const f = e.currentTarget, d = new FormData(f, (e.nativeEvent as SubmitEvent).submitter); setR({}); ir(async () => { let x: Respuesta | undefined; try { x = await accion(d); } catch { x = { error: 'No hay conexión. Lo que escribiste sigue aquí: inténtalo otra vez.' }; } if (!x) return; setR(x); if (x.ok && limpiar) f.reset(); }); }}>
    {children}{(r.error || r.aviso || r.enlace) && <Respuestas r={r} whatsapp={whatsapp} />}</form>;
}
export function Boton({ accion, children, className, confirmar, whatsapp }: { accion: () => Promise<Respuesta>; children: React.ReactNode; className?: string; confirmar?: string; whatsapp?: string }) {
  const [r, setR] = useState<Respuesta>({}), [ocupado, ir] = useTransition();
  return <><button type="button" className={className} disabled={ocupado} onClick={() => { setR({}); ir(async () => { if (confirmar && !(await (window.aso?.confirmar(confirmar) ?? window.confirm(confirmar)))) return; try { setR((await accion()) ?? {}); } catch { setR({ error: 'No hay conexión. Inténtalo otra vez.' }); } }); }}>{ocupado ? 'Un momento…' : children}</button>{(r.error || r.aviso || r.enlace) && <Respuestas r={r} whatsapp={whatsapp} />}</>;
}
export function Etiquetas({ nombre, titulo, pista, inicial = [], ejemplo, max, sugerencias = [] }: { nombre: string; titulo: string; pista?: string; inicial?: string[]; ejemplo?: string; max: number; sugerencias?: string[] }) {
  const [xs, setXs] = useState(inicial), [v, setV] = useState(''), id = `e-${nombre}`;
  const sumar = (s: string) => { const n = s.split(',').map(x => x.trim().slice(0, 60)).filter(Boolean); if (n.length) setXs(a => [...new Set([...a, ...n])].slice(0, max)); setV(''); };
  return <div className="v" style={{ gap: 6 }}><label htmlFor={id}>{titulo}</label>
    <div className="etq">{xs.map(x => <span key={x}>{x}<button type="button" aria-label={`Quitar ${x}`} onClick={() => setXs(a => a.filter(y => y !== x))}>×</button><input type="hidden" name={nombre} value={x} /></span>)}
      <input id={id} type="text" value={v} placeholder={xs.length ? 'Agregar otro' : ejemplo} onChange={e => (e.target.value.includes(',') ? sumar(e.target.value) : setV(e.target.value))} onKeyDown={e => { if (e.key === 'Enter') { e.preventDefault(); sumar(v); } if (e.key === 'Backspace' && !v) setXs(a => a.slice(0, -1)); }} onBlur={() => sumar(v)} /></div>
    {sugerencias.some(x => !xs.includes(x)) && <div className="chips">{sugerencias.filter(x => !xs.includes(x)).map(x => <button type="button" key={x} onClick={() => sumar(x)}>+ {x}</button>)}</div>}
    {pista && <span className="pista">{pista}</span>}</div>;
}
export function Subir({ nombre, titulo, acepta, inicial, alCambiar, alOcupar }: { nombre: string; titulo: string; acepta: string; inicial?: { id: string; nombre: string } | null; alCambiar?: (a: { id: string; tipo: string; nombre: string } | null) => void; alOcupar?: (b: boolean) => void }) {
  const [a, setA] = useState(inicial ?? null), [pct, setPct] = useState<number | null>(null), [error, setError] = useState(''), x = useRef<XMLHttpRequest>(null);
  useEffect(() => () => x.current?.abort(), []);
  const subir = (f: File | undefined) => {
    if (!f) return; setError(''); setPct(0); alOcupar?.(true);
    const r = (x.current = new XMLHttpRequest()), fin = (m?: string) => { setPct(null); alOcupar?.(false); if (m) setError(m); };
    r.open('POST', `/api/archivos?nombre=${encodeURIComponent(f.name)}`); r.setRequestHeader('content-type', f.type || 'application/octet-stream');
    r.upload.onprogress = e => setPct(Math.round(e.loaded / e.total * 100)); r.onerror = () => fin('Se cortó la subida. Inténtalo otra vez.');
    r.onload = () => { let j: { id?: string; tipo?: string; nombre?: string; error?: string } = {}; try { j = JSON.parse(r.responseText); } catch { /* respuesta de un proxy */ } if (r.status === 200 && j.id) { setA({ id: j.id, nombre: j.nombre! }); alCambiar?.({ id: j.id, tipo: j.tipo!, nombre: j.nombre! }); fin(); } else fin(j.error ?? 'No se pudo subir el archivo.'); };
    r.send(f);
  };
  return <div className="v" style={{ gap: 6 }}><b style={{ fontSize: 15, fontWeight: 600 }}>{titulo}</b><div className="sube"><input type="hidden" name={nombre} value={a?.id ?? ''} />
    <label className="btn">{a ? 'Cambiar archivo' : 'Elegir archivo'}<input type="file" accept={acepta} aria-label={titulo} onChange={e => { subir(e.target.files?.[0]); e.target.value = ''; }} /></label>
    {pct !== null ? <><progress value={pct} max={100} aria-label="Subiendo" /><span>{pct} %</span></> : a ? <><span className="crece" style={{ overflowWrap: 'anywhere' }}>{a.nombre}</span><button type="button" className="t" onClick={() => { setA(null); alCambiar?.(null); }}>Quitar</button></> : <span className="pista">Hasta 2 GB</span>}</div>{error && <p className="aviso" role="alert">{error}</p>}</div>;
}
/** Vuelve a pedir la página mientras algo se está procesando. */
export { Refrescar } from './refrescar';
