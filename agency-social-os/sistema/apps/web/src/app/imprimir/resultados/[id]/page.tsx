import { Informe } from '@/componentes/informe';
import { Avatar, tonos } from '@/componentes/piezas';
import { clienteRuta } from '@/lib/cliente';
import { esMes, mes as nombre, mesActual } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { resultados } from '@/servicios/resultados';
/** Los resultados del mes, sin los consejos internos, listos para guardar en PDF y enviar al cliente. */
export default async function Pagina({ params, searchParams }: { params: Promise<{ id: string }>; searchParams: Promise<{ mes?: string }> }) {
  const { agencia } = await requerir(), { ctx, c } = await clienteRuta((await params).id), q = (await searchParams).mes, mes = esMes(q) ? q : mesActual();
  return <><header className="marca" style={{ ...tonos(c.color), background: 'var(--c)', color: 'var(--t)' }}><Avatar c={c} t={48} /><div><h3>{c.nombre}</h3><small style={{ color: 'inherit' }}>Por {agencia.nombre}</small></div></header><main><h1 style={{ marginBottom: 24 }}>{nombre(mes)}</h1><Informe r={{ ...(await resultados(ctx, c.id, mes)), consejos: [] }} /></main></>;
}
