import Link from 'next/link';
import { puede } from '@aso/shared';
import { Boton } from '@/componentes/formulario';
import { Avatar, SaludTxt } from '@/componentes/piezas';
import { usd } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes, saludDe } from '@/servicios/clientes';
import { archivarCliente } from '../../acciones';
export const metadata = { title: 'Clientes' };
export default async function Pagina() {
  const { ctx } = await requerir(), [xs, viejos] = await Promise.all([listarClientes(ctx), listarClientes(ctx, true)]), g = puede(ctx.rol, 'clientes'), salud = g ? await saludDe(ctx, xs.map(x => x.id)) : null;
  return <><div className="cab"><div><h1>Clientes</h1><p>Elige uno para trabajar en lo suyo.</p></div>{g && xs.length > 0 && <Link className="btn p" href="/clientes/nuevo">Crear cliente</Link>}</div>
    {xs.length ? <div className="tarjetas">{xs.map(c => <Link key={c.id} href={`/clientes/${c.id}`} className="tarjeta"><span className="f" style={{ flexWrap: 'nowrap', gap: 14 }}><Avatar c={c} t={54} /><span><h2>{c.nombre}</h2><span className="sub">{c.rubro || c.redes.join(', ')}</span></span></span><span className="f sep">{salud && <SaludTxt s={salud.get(c.id)!} />}{g && c.mensualCent > 0 && <span className="sub">{usd(c.mensualCent)} al mes</span>}</span></Link>)}</div> : <div className="vacio"><h2>Todavía no tienes clientes</h2>{g ? <><p>Con el nombre y un tema ya puedes hacerle contenido.</p><Link className="btn p" href="/clientes/nuevo">Crear cliente</Link></> : <p>Pídele a un gestor que cree el primero.</p>}</div>}
    {viejos.length > 0 && <section className="papel"><details><summary>Archivados ({viejos.length})</summary><ul className="lista">{viejos.map(c => <li key={c.id} className="f sep"><Link href={`/clientes/${c.id}`}>{c.nombre}</Link>{g && <Boton accion={archivarCliente.bind(null, c.id, false)}>Reactivar</Boton>}</li>)}</ul></details></section>}</>;
}
