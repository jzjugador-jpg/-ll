import Link from 'next/link';
import { crearLocal, entrarComo } from '@/app/acciones';
import { perfiles } from '@/servicios/acceso';
import { Ejemplo } from './ejemplo';
import { Formulario } from './formulario';
import { Avatar } from './piezas';
/** Entrada del programa de escritorio: sin correos ni claves, cada quien toca su nombre. */
export async function EntradaLocal({ nueva }: { nueva: boolean }) {
  const xs = await perfiles(), crear = nueva || !xs.length;
  return <main className="puerta"><div><span className="logo">Agency Social OS</span>{crear
    ? <><div><h1>Crea tu agencia</h1><p className="sub" style={{ marginTop: 8 }}>Todo se guarda en esta computadora. No necesitas correo ni clave.</p></div><Formulario accion={crearLocal}><label>Nombre de la agencia<input name="agencia" required maxLength={80} autoFocus /></label><label>Tu nombre<input name="nombre" autoComplete="name" required maxLength={80} /></label><button className="p">Crear agencia</button></Formulario>{xs.length > 0 && <p><Link href="/entrar">Volver</Link></p>}</>
    : <><h1>¿Quién eres?</h1><div className="v" style={{ gap: 10 }}>{xs.map(x => <form key={x.usuarioId + x.workspaceId} action={entrarComo.bind(null, x.usuarioId, x.workspaceId)}><button className="fila" style={{ width: '100%', gridTemplateColumns: 'auto minmax(0,1fr)', textAlign: 'start' }}><Avatar c={{ nombre: x.nombre, color: '#0068d6', logoId: null }} t={48} /><span className="v" style={{ gap: 0 }}><b>{x.nombre}</b><small>{x.agencia}</small></span></button></form>)}</div><Link className="btn" href="/registro">Crear otra agencia</Link></>}<Ejemplo /></div></main>;
}
