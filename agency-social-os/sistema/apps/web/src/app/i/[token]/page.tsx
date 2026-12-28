import Link from 'next/link';
import { rutaFirmada } from '@aso/almacen';
import { Informe } from '@/componentes/informe';
import { Imprimir } from '@/componentes/escritorio';
import { Avatar, tonos } from '@/componentes/piezas';
import { esMes, mes as nombre, mesActual, sumarMes } from '@/lib/formato';
import { abrirEnlace } from '@/servicios/contenido';
import { resultadosPublicos } from '@/servicios/resultados';
export default async function Pagina({ params, searchParams }: { params: Promise<{ token: string }>; searchParams: Promise<{ mes?: string }> }) {
  const x = await abrirEnlace((await params).token, 'informe'); if (!x) return <main className="puerta"><div><h1>Este enlace venció</h1><p>Pídele uno nuevo a tu agencia.</p></div></main>;
  const q = (await searchParams).mes, mes = esMes(q) ? q : mesActual(), r = await resultadosPublicos(x.workspaceId, x.cliente.id, mes);
  return <><header className="marca" style={{ ...tonos(x.cliente.color), background: 'var(--c)', color: 'var(--t)' }}><Avatar c={x.cliente} t={48} {...(x.cliente.logoId && { src: rutaFirmada(x.cliente.logoId) })} /><div><h3>{x.cliente.nombre}</h3><small style={{ color: 'inherit' }}>Por {x.agencia.nombre}</small></div></header><main style={{ marginInline: 'auto', maxWidth: 1040 }}><div className="cab"><h1>{nombre(mes)}</h1><div className="f np"><Link className="btn" href={`?mes=${sumarMes(mes, -1)}`} aria-label="Mes anterior">←</Link><Link className="btn" href={`?mes=${sumarMes(mes, 1)}`} aria-label="Mes siguiente">→</Link><Imprimir /></div></div><Informe r={{ ...r, consejos: [] }} /></main></>;
}
