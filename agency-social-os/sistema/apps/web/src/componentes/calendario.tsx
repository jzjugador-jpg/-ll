'use client';
import Link from 'next/link';
import { useOptimistic, useState, useTransition } from 'react';
import { NOMBRE_ESTADO, type Estado } from '@aso/shared';
import { mover } from '@/app/acciones';
export interface Pieza { id: string; titulo: string; cliente: string; color: string; estado: Estado; fecha: string; hora: string }
/** Mes en pantallas grandes (se arrastra para cambiar el día) y agenda en el teléfono. */
export function Mes({ dias, mes, hoy, piezas, cliente }: { dias: string[]; mes: string; hoy: string; piezas: Pieza[]; cliente: string }) {
  const [xs, cambiar] = useOptimistic(piezas, (a, m: { id: string; fecha: string }) => a.map(p => (p.id === m.id ? { ...p, fecha: m.fecha } : p))), [sobre, setSobre] = useState(''), [error, setError] = useState(''), [, ir] = useTransition();
  const soltar = (id: string, fecha: string) => { setSobre(''); const p = xs.find(x => x.id === id); if (!p || p.fecha === fecha) return; setError(''); ir(async () => { cambiar({ id, fecha }); const r = await mover(id, `${fecha}T${p.hora}:00-04:00`); if (r.error) setError(r.error); }); };
  const Ficha = ({ p }: { p: Pieza }) => <Link href={`/publicacion/${p.id}`} className={`pz s-${p.estado}`} draggable={p.estado !== 'publicada'} onDragStart={e => e.dataTransfer.setData('text/plain', p.id)} title={`${NOMBRE_ESTADO[p.estado]} · ${p.titulo}`}><span>{p.hora} {p.cliente}</span>{p.titulo.length > 42 ? p.titulo.slice(0, 41) + '…' : p.titulo}</Link>;
  const conAlgo = dias.filter(d => d.startsWith(mes) && xs.some(p => p.fecha === d));
  return <>{error && <p className="aviso" role="alert" style={{ marginBottom: 12 }}>{error}</p>}
    <div className="calm solo-gr">{['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'].map(d => <div className="t" key={d}>{d}</div>)}{dias.map(d => <div key={d} className={`d ${d.startsWith(mes) ? '' : 'fuera'} ${d === hoy ? 'hoy' : ''} ${sobre === d ? 'sobre' : ''}`} onDragOver={e => { e.preventDefault(); setSobre(d); }} onDragLeave={() => setSobre('')} onDrop={e => { e.preventDefault(); soltar(e.dataTransfer.getData('text/plain'), d); }}><Link className="n1" href={`/nueva?fecha=${d}${cliente ? `&cliente=${cliente}` : ''}`} aria-label={`Crear publicación el ${d}`}>{Number(d.slice(8))}</Link>{xs.filter(p => p.fecha === d).map(p => <Ficha key={p.id} p={p} />)}</div>)}</div>
    <div className="agenda solo-ch">{conAlgo.length ? conAlgo.map(d => <div key={d} className="v" style={{ gap: 8 }}><h3>{new Intl.DateTimeFormat('es-VE', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(d))}</h3>{xs.filter(p => p.fecha === d).map(p => <Ficha key={p.id} p={p} />)}</div>) : <p>No hay nada este mes.</p>}</div></>;
}
