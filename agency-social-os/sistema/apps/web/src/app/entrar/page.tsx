import Link from 'next/link';
import { entrar } from '../acciones';
import { Formulario } from '@/componentes/formulario';
import { registroAbierto } from '@/servicios/acceso';
export const metadata = { title: 'Entrar' }; export const dynamic = 'force-dynamic';
export default async function Pagina() { const abierto = await registroAbierto(); return <main className="puerta"><div><span className="logo">Agency Social OS</span><h1>Entra a tu agencia</h1><Formulario accion={entrar}><label>Correo<input name="email" type="email" autoComplete="username" required /></label><label>Clave<input name="clave" type="password" autoComplete="current-password" required /></label><button className="p">Entrar</button></Formulario>{abierto && <p>¿Primera vez? <Link href="/registro">Crea tu agencia</Link></p>}</div></main>; }
