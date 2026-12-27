'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
export function Nav({ enlaces }: { enlaces: [string, string][] }) { const p = usePathname(); return <>{enlaces.map(([h, n]) => <Link key={h} href={h} aria-current={p === h || p.startsWith(`${h}/`) || (h === '/calendario' && p.startsWith('/publicacion')) ? 'page' : undefined}>{n}</Link>)}</>; }
