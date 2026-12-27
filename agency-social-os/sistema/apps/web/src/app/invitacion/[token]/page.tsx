import { aceptarInvitacion } from '../../acciones';
import { Formulario } from '@/componentes/formulario';
import { Clave } from '@/componentes/clave';
import { verInvitacion } from '@/servicios/acceso';
export default async function Pagina({ params }: { params: Promise<{ token: string }> }) { const { token } = await params, x = await verInvitacion(token); return <main className="puerta"><div><span className="logo">Agency Social OS</span>{x ? <><h1>Únete a {x.a.nombre}</h1><Formulario accion={aceptarInvitacion.bind(null, token)}><label>Correo<input value={x.i.email} readOnly autoComplete="username" /></label><label>Tu nombre<input name="nombre" autoComplete="name" required /></label><Clave nombre="clave" titulo="Crea tu clave" nueva /><button className="p">Entrar al equipo</button></Formulario></> : <><h1>La invitación venció</h1><p>Pide otra a quien administra la agencia.</p></>}</div></main>; }
