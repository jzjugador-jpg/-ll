import Link from 'next/link';
import { entrar } from '../acciones';
import { enEscritorio } from '@aso/shared';
import { EntradaLocal } from '@/componentes/entrada';
import { Formulario } from '@/componentes/formulario';
import { Clave } from '@/componentes/clave';
import { Ejemplo } from '@/componentes/ejemplo';
import { hayEjemplo } from '@/servicios/ejemplo';
import { registroAbierto } from '@/servicios/acceso';
export const metadata = { title: 'Entrar' }; export const dynamic = 'force-dynamic';
export default async function Pagina() { if (enEscritorio()) return <EntradaLocal nueva={false} />; const abierto = await registroAbierto(); return <main className="puerta"><div><span className="logo">Agency Social OS</span><h1>Entra a tu agencia</h1><Formulario accion={entrar}><label>Correo<input name="email" type="email" autoComplete="username" required /></label><Clave nombre="clave" /><button className="p">Entrar</button></Formulario>{abierto ? <Link className="btn" href="/registro">Crear una agencia nueva</Link> : <p className="pista">¿Todavía no tienes cuenta? Pide una invitación a la persona dueña de tu agencia. La crea en «Equipo y ajustes».</p>}<Ejemplo /><details><summary>Olvidé mi clave</summary><p>Quien administra el servidor puede darte una nueva con este comando:</p><p className="texto"><code>{hayEjemplo() ? 'bash agency-social-os/sistema/probar.sh clave tu@correo.com' : 'docker compose exec web node scripts/clave.ts tu@correo.com'}</code></p></details></div></main>; }
