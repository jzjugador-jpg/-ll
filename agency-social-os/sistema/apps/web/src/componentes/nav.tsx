'use client';
import Link from 'next/link';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef } from 'react';
import { Icono, type NombreIcono } from './icono';
import { Avatar } from './piezas';
export function Nav({ enlaces }: { enlaces: [string, string, NombreIcono][] }) { const p = usePathname(); return <>{enlaces.map(([h, n, i]) => <Link key={h} href={h} className="op" data-guia={h.slice(1)} aria-current={p === h || (h !== '/clientes' && p.startsWith(`${h}/`)) || (h === '/clientes' && p.startsWith('/clientes')) ? 'page' : undefined}><Icono n={i} /><span>{n}</span></Link>)}</>; }
export function NavClientes({ xs }: { xs: { id: string; nombre: string; color: string; logoId: string | null }[] }) { const p = usePathname(), q = useSearchParams().get('cliente'); return <>{xs.map(c => <Link key={c.id} href={`/clientes/${c.id}`} className="op" data-guia="cliente" aria-current={p.startsWith(`/clientes/${c.id}`) || q === c.id ? 'page' : undefined}><Avatar c={c} t={26} /><span>{c.nombre}</span></Link>)}</>; }
export function Pestanas({ id }: { id: string }) { const p = usePathname(), n = useRef<HTMLElement>(null); useEffect(() => { const a = n.current?.querySelector<HTMLElement>('[aria-current]'); if (a) n.current!.scrollLeft = a.offsetLeft - n.current!.offsetLeft - 40; }, [p]); const b = `/clientes/${id}`; return <nav ref={n} className="seg" aria-label="Secciones del cliente" data-guia="pestanas">{[['', 'Contenido'], ['/calendario', 'Calendario'], ['/videos', 'Videos'], ['/resultados', 'Resultados'], ['/marca', 'Marca y datos']].map(([r, n]) => <Link key={r} href={b + r} aria-current={p === b + r || (r === '/marca' && p.endsWith('/editar')) ? 'page' : undefined}>{n}</Link>)}</nav>; }
