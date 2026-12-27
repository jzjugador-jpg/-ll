import Link from 'next/link';
import { puede } from '@aso/shared';
import { Etapa, Poster } from '@/componentes/piezas';
import { cuando, usd } from '@/lib/formato';
import { requerir } from '@/lib/sesion';
import { listarClientes } from '@/servicios/clientes';
import { porCobrarEsteMes } from '@/servicios/cobros';
import { enviosAtascados, porEstado, type Fila } from '@/servicios/contenido';
export const metadata = { title: 'Hoy' };
const Lista = ({ titulo, filas, boton }: { titulo: string; filas: Fila[]; boton: string }) => filas.length ? <section><h2>{titulo}</h2><div className="v" style={{ gap: 10 }}>{filas.slice(0, 8).map(({ p, c, tipoArchivo }) => <Link key={p.id} href={`/publicacion/${p.id}`} className="btn fila"><Poster color={c.color} titulo={p.titulo} src={p.archivoId && `/archivo/${p.archivoId}`} tipo={tipoArchivo} /><span className="v" style={{ gap: 3 }}><small>{c.nombre} · {cuando(p.programadaPara)}</small><b>{p.titulo}</b><span className="f sep"><Etapa e={p.estado} /><span style={{ color: 'var(--hi)', fontWeight: 600 }}>{boton}</span></span></span></Link>)}{filas.length > 8 && <Link href="/calendario">Ver las {filas.length} en el calendario</Link>}</div></section> : null;
export default async function Pagina() {
  const { ctx } = await requerir(), [clientes, todas, envios, cobrar] = await Promise.all([listarClientes(ctx), porEstado(ctx, ['borrador', 'revision', 'cliente', 'programada']), enviosAtascados(ctx), puede(ctx.rol, 'cobros') ? porCobrarEsteMes(ctx) : []]), de = (e: string) => todas.filter(f => f.p.estado === e), atascadas = new Set(envios.map(e => e.p.id));
  if (!clientes.length) return <><div className="cab"><h1>Hola, {ctx.nombre.split(' ')[0]}</h1></div><div className="vacio"><h2>Empieza con tu primer cliente</h2><p>Con el nombre y un tema ya puedes planear su mes.</p><Link className="btn p" href="/clientes/nuevo">Crear cliente</Link></div></>;
  const nada = !envios.length && !cobrar.length && !todas.length;
  return <><div className="cab"><div><h1>Hola, {ctx.nombre.split(' ')[0]}</h1><p>{nada ? 'No tienes nada pendiente.' : 'Esto es lo que te toca.'}</p></div></div>
    {nada && <div className="vacio"><h2>Planea el mes de un cliente</h2><p>Te proponemos las ideas y tú las ajustas.</p><Link className="btn p" href="/clientes">Elegir cliente</Link></div>}
    {envios.length > 0 && <section><h2>Por publicar o arreglar</h2><div className="v" style={{ gap: 10 }}>{[...new Map(envios.map(e => [e.p.id, e])).values()].map(({ p, c }) => { const suyos = envios.filter(e => e.p.id === p.id), mal = suyos.some(e => e.e.estado === 'error'); return <Link key={p.id} href={`/publicacion/${p.id}#redes`} className="btn fila sola"><span className={`et ${mal ? 'mal' : ''}`}>{suyos.length}</span><span className="v" style={{ gap: 2 }}><b>{p.titulo}</b><small>{c.nombre} · {mal ? 'Falló en' : 'Toca publicar en'} {suyos.map(s => s.e.red).join(', ')}</small></span><span style={{ color: 'var(--hi)' }}>Abrir</span></Link>; })}</div></section>}
    <Lista titulo="Por revisar" filas={de('revision')} boton="Revisar" /><Lista titulo="Esperan al cliente" filas={de('cliente')} boton="Ver" /><Lista titulo="Por terminar" filas={de('borrador')} boton="Seguir" /><Lista titulo="Listas para salir" filas={de('programada').filter(f => !atascadas.has(f.p.id))} boton="Ver" />
    {cobrar.length > 0 && <section><h2>Toca cobrar</h2><div className="v" style={{ gap: 10 }}>{cobrar.map(c => <Link key={c.id} href={`/cobros/nuevo?cliente=${c.id}`} className="btn fila sola"><span className="et">Día {c.diaCobro}</span><span className="v" style={{ gap: 2 }}><b>{c.nombre}</b><small>{usd(c.mensualCent)}</small></span><span style={{ color: 'var(--hi)' }}>Cobrar</span></Link>)}</div></section>}</>;
}
