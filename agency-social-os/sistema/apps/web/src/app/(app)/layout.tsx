import Link from 'next/link';
import { NOMBRE_ROL, puede } from '@aso/shared';
import { Nav } from '@/componentes/nav';
import { requerir } from '@/lib/sesion';
import { salir } from '../acciones';
export default async function Marco({ children }: { children: React.ReactNode }) {
  const { ctx, agencia } = await requerir(), cobra = puede(ctx.rol, 'cobros'), nav: [string, string][] = [['/hoy', 'Hoy'], ['/clientes', 'Clientes'], ['/calendario', 'Calendario'], ['/videos', 'Videos'], ['/resultados', 'Resultados'], ...(cobra ? [['/cobros', 'Cobros'] as [string, string]] : []), ['/ajustes', ctx.rol === 'dueno' ? 'Equipo y ajustes' : 'Ajustes']];
  return <><header id="movil"><Link href="/ajustes" className="logo" style={{ padding: 0 }}>{agencia.nombre}</Link><span className="f"><Link href="/videos">Videos</Link><Link href="/ajustes">Ajustes</Link><Link className="btn p" href="/nueva">Crear</Link></span></header>
    <aside id="lado"><Link href="/hoy" className="logo">{agencia.nombre}</Link><Link className="btn p" href="/nueva">Crear publicación</Link><nav aria-label="Principal"><Nav enlaces={nav} /></nav><div className="fin"><small>{ctx.nombre}<br />{NOMBRE_ROL[ctx.rol].split(':')[0]}</small><form action={salir}><button>Salir</button></form></div></aside>
    <main>{children}</main><nav id="abajo" aria-label="Principal"><Nav enlaces={[nav[0]!, nav[1]!, nav[2]!, nav[4]!, cobra ? ['/cobros', 'Cobros'] : ['/ajustes', 'Ajustes']]} /></nav></>;
}
