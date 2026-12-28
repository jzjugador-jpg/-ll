import Link from 'next/link';
import { registrarse } from '../acciones';
import { enEscritorio } from '@aso/shared';
import { EntradaLocal } from '@/componentes/entrada';
import { Formulario } from '@/componentes/formulario';
import { Clave } from '@/componentes/clave';
import { Ejemplo } from '@/componentes/ejemplo';
import { registroAbierto } from '@/servicios/acceso';
export const metadata = { title: 'Crear agencia' }; export const dynamic = 'force-dynamic';
export default async function Pagina() { if (enEscritorio()) return <EntradaLocal nueva={true} />; return <main className="puerta"><div><span className="logo">Agency Social OS</span>{await registroAbierto() ? <><h1>Crea tu agencia</h1><Formulario accion={registrarse}><label>Nombre de la agencia<input name="agencia" autoComplete="organization" required maxLength={80} /></label><label>Tu nombre<input name="nombre" autoComplete="name" required maxLength={80} /></label><label>Correo<input name="email" type="email" autoComplete="username" required /></label><Clave nombre="clave" nueva /><button className="p">Crear agencia</button></Formulario></> : <><h1>El registro está cerrado</h1><p>Pide una invitación a quien administra tu agencia.</p></>}<Ejemplo /><p><Link href="/entrar">Ya tengo cuenta</Link></p></div></main>; }
