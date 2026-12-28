'use client';
import { useEffect, useRef } from 'react';
import { Icono } from './icono';
export function Menu({ nombre, children }: { nombre: string; children: React.ReactNode }) {
  const d = useRef<HTMLDetailsElement>(null);
  useEffect(() => { const f = (e: Event) => { if (d.current?.open && (e instanceof KeyboardEvent ? e.key === 'Escape' : !d.current.contains(e.target as Node))) d.current.open = false; }; addEventListener('pointerdown', f); addEventListener('keydown', f); return () => { removeEventListener('pointerdown', f); removeEventListener('keydown', f); }; }, []);
  return <details className="menu" ref={d}><summary aria-label={`Más acciones para ${nombre}`}><Icono n="puntos" /></summary><div>{children}</div></details>;
}
