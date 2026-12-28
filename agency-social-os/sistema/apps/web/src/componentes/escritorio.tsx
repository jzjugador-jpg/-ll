'use client';
import { useRouter } from 'next/navigation';
import { useEffect, useState, useTransition } from 'react';
type Hecho = { ok?: string; error?: string };
/** Botón que le pide algo a la computadora. Solo se muestra dentro del programa de escritorio. */
function Pedir({ que, children, className }: { que: () => Promise<Hecho>; children: React.ReactNode; className?: string | undefined }) {
  const [r, setR] = useState<Hecho>({}), [ocupado, ir] = useTransition();
  return <><button type="button" className={className} disabled={ocupado} onClick={() => { setR({}); ir(async () => { try { setR((await que()) ?? {}); } catch { setR({ error: 'No se pudo hacer. Inténtalo otra vez.' }); } }); }}>{ocupado ? 'Un momento…' : children}</button>{(r.ok || r.error) && <p role="status" className={r.error ? 'aviso' : 'ok'} style={{ flexBasis: '100%', overflowWrap: 'anywhere' }}>{r.error || r.ok}</p>}</>;
}
const falta = async (): Promise<Hecho> => ({ error: 'Abre Agency Social OS desde su icono para hacer esto.' });
export const Pdf = ({ ruta, nombre, className, children }: { ruta: string; nombre: string; className?: string; children: React.ReactNode }) => <Pedir className={className} que={() => window.aso?.pdf(ruta, nombre) ?? falta()}>{children}</Pedir>;
export const Copias = () => <div className="acc"><Pedir className="p" que={() => window.aso?.guardarCopia() ?? falta()}>Guardar una copia</Pedir><Pedir que={() => window.aso?.abrirCopia() ?? falta()}>Abrir una copia</Pedir><Pedir className="t" que={async () => { await window.aso?.carpeta(); return {}; }}>Ver la carpeta de mis datos</Pedir></div>;
export function LlaveIA({ puesta }: { puesta: boolean }) {
  const [k, setK] = useState(''), r = useRouter(), guardar = async (v: string) => { const x = await (window.aso?.guardarIA(v) ?? falta()); if (!x.error) { setK(''); setTimeout(() => r.refresh(), 200); } return x; };
  return <div className="v">{puesta && <p className="ok">Claude escribe tus ideas del mes.</p>}<label>{puesta ? 'Cambiar la llave' : 'Llave de Claude'}<input type="password" autoComplete="off" value={k} onChange={e => setK(e.target.value)} placeholder="sk-ant-…" /></label><div className="acc">{k.trim() && <Pedir className="p" que={() => guardar(k)}>Guardar llave</Pedir>}{puesta && <Pedir className="t" que={() => guardar('')}>Quitar la llave</Pedir>}</div></div>;
}
/** En el programa guarda un PDF; en el navegador abre la ventana de imprimir. */
export function Imprimir() {
  const [local, setLocal] = useState(false); useEffect(() => setLocal(!!window.aso), []);
  return local ? <Pedir que={() => window.aso!.pdf(location.pathname + location.search, document.querySelector('h1')?.textContent || document.title)}>Guardar PDF</Pedir> : <button type="button" onClick={() => window.print()}>Imprimir o guardar PDF</button>;
}
