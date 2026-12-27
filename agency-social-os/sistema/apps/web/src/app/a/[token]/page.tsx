import { rutaFirmada } from '@aso/almacen';
import { Avatar, Poster, tonos } from '@/componentes/piezas';
import { Boton, Formulario } from '@/componentes/formulario';
import { cuando } from '@/lib/formato';
import { paraCliente } from '@/servicios/contenido';
import { aprobarComoCliente, pedirCambios } from '../../acciones';
export default async function Pagina({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params, x = await paraCliente(token); if (!x) return <main className="puerta"><div><h1>Este enlace venció</h1><p>Pídele uno nuevo a tu agencia.</p></div></main>;
  const { cliente: c, filas } = x;
  return <><header className="marca" style={{ ...tonos(c.color), background: 'var(--c)', color: 'var(--t)' }}><Avatar c={c} t={48} {...(c.logoId && { src: rutaFirmada(c.logoId) })} /><div><h3>{c.nombre}</h3><small style={{ color: 'inherit' }}>Contenido de {x.agencia.nombre}</small></div></header>
    <main style={{ marginInline: 'auto', maxWidth: 980 }}>{filas.length ? <><h1 style={{ marginBottom: 24 }}>{filas.length === 1 ? 'Tienes 1 publicación por aprobar' : `Tienes ${filas.length} publicaciones por aprobar`}</h1><div className="muro">{filas.map(({ p, tipoArchivo }) => <article key={p.id}><Poster color={c.color} titulo={p.titulo} src={p.archivoId && rutaFirmada(p.archivoId)} tipo={tipoArchivo} controles /><div className="v"><span className="sub">{cuando(p.programadaPara)} · {p.redes.join(', ')} · {p.formato}</span><h2>{p.titulo}</h2><p className="texto">{p.copy}</p><Boton className="p" accion={aprobarComoCliente.bind(null, token, p.id)}>Aprobar</Boton><details><summary>Pedir un cambio</summary><Formulario accion={pedirCambios.bind(null, token, p.id)}><textarea name="nota" rows={3} aria-label="Qué cambiar" placeholder="¿Qué te gustaría cambiar?" required minLength={3} /><button>Enviar cambio</button></Formulario></details></div></article>)}</div></> : <div className="vacio"><h1>Todo al día</h1><p>No tienes nada por aprobar. Cuando haya algo nuevo, lo verás en este mismo enlace.</p></div>}</main></>;
}
