'use client';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
export function Refrescar({ cada = 3000 }: { cada?: number }) { const r = useRouter(); useEffect(() => { const i = setInterval(() => r.refresh(), cada); return () => clearInterval(i); }, [r, cada]); return null; }
export function Imprimir() { return <button type="button" onClick={() => window.print()}>Imprimir o guardar PDF</button>; }
