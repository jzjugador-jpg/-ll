import Link from 'next/link';
import { Suspense } from 'react';
import { enEscritorio, puede } from '@aso/shared';
import { Ayuda, Guia } from '@/componentes/guia';
import { Icono, type NombreIcono } from '@/componentes/icono';
import { Nav, NavClientes } from '@/componentes/nav';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { esEjemplo } from '@/servicios/ejemplo';
import { salir } from '../acciones';
export default async function Marco({ children }: { children: React.ReactNode }) {
  const { ctx, agencia } = await requerir(), xs = (await listarClientes(ctx)).map(({ id, nombre, color, logoId }) => ({ id, nombre, color, logoId }));
  const cobros: [string, string, NombreIcono][] = puede(ctx.rol, 'cobros') ? [['/cobros', 'Cobros', 'cobros']] : [], ini: [string, string, NombreIcono] = ['/hoy', 'Inicio', 'inicio'], cal: [string, string, NombreIcono] = ['/calendario', 'Calendario', 'calendario'];
  return <><header id="movil"><Link href="/hoy" className="logo">{agencia.nombre}</Link><Link className="btn p" href="/nueva"><Icono n="mas" t={18} />Crear</Link></header>
    <aside id="lado"><Link href="/hoy" className="logo">{agencia.nombre}</Link><Link className="btn p" href="/nueva"><Icono n="mas" t={18} />Crear publicación</Link>
      <nav aria-label="Principal"><Nav enlaces={[ini, cal, ...cobros]} /></nav>
      <nav aria-label="Clientes"><div className="tit"><Link href="/clientes" style={{ width: 'auto', padding: '0 6px', marginLeft: -6, borderRadius: 8 }}>Clientes</Link>{puede(ctx.rol, 'clientes') && <Link href="/clientes/nuevo" aria-label="Nuevo cliente" title="Nuevo cliente" data-guia="nuevo-cliente"><Icono n="mas" t={20} /></Link>}</div><Suspense><NavClientes xs={xs} /></Suspense></nav>
      <div className="fin"><Ayuda className="op"><Icono n="ayuda" /><span>Cómo se usa</span></Ayuda><Nav enlaces={[['/ajustes', ctx.rol === 'dueno' ? 'Equipo y ajustes' : 'Ajustes', 'ajustes']]} /><form action={salir}><button className="op"><Icono n="atras" /><span>{enEscritorio() ? 'Cambiar de agencia' : 'Salir'}</span></button></form><small>{ctx.nombre}</small></div></aside>
    <main>{children}</main><nav id="abajo" aria-label="Principal"><Nav enlaces={[ini, ['/clientes', 'Clientes', 'clientes'], cal, ...cobros, ['/ajustes', 'Ajustes', 'ajustes']]} /></nav><Guia hayClientes={xs.length > 0} ejemplo={esEjemplo(ctx.email)} local={enEscritorio()} /></>;
}
