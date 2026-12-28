import Link from 'next/link';
import { FORMATOS } from '@aso/shared';
import { duplicar, eliminarPublicacion } from '@/app/acciones';
import { cuando } from '@/lib/formato';
import type { Fila } from '@/servicios/contenido';
import { Boton } from './formulario';
import { Icono } from './icono';
import { Menu } from './menu';
import { Etapa, Poster } from './piezas';
/** Lo que se puede hacer con una publicación, en cualquier pantalla donde aparezca. */
export function Acciones({ p }: { p: Pick<Fila['p'], 'id' | 'titulo' | 'formato' | 'estado'> }) {
  return <><Boton accion={duplicar.bind(null, p.id, {})}>Duplicar</Boton><Boton accion={duplicar.bind(null, p.id, { veces: 4 })} confirmar={`¿Crear 4 copias de «${p.titulo}», una por semana? Quedan en borrador.`}>Repetir 4 semanas</Boton>
    {FORMATOS.filter(f => f !== p.formato).map(f => <Boton key={f} accion={duplicar.bind(null, p.id, { formato: f })}>Convertir en {f.toLowerCase()}</Boton>)}
    {p.estado === 'borrador' && <Boton className="peligro" confirmar={`¿Eliminar «${p.titulo}»? No se puede deshacer.`} accion={eliminarPublicacion.bind(null, p.id)}>Eliminar borrador</Boton>}</>;
}
export function Post({ f: { p, c, tipoArchivo } }: { f: Fila }) {
  return <article className="post"><Link href={`/publicacion/${p.id}`}><Poster color={c.color} titulo={p.titulo} src={p.archivoId && `/archivo/${p.archivoId}`} tipo={tipoArchivo} /><span className="v" style={{ gap: 2 }}><span className="t2">{p.titulo}</span><small>{p.formato} · {cuando(p.programadaPara)}</small><Etapa e={p.estado} /></span></Link><Menu nombre={p.titulo}><Acciones p={p} /></Menu></article>;
}
export const Crear = ({ id }: { id: string }) => <nav className="crear" aria-label="Crear" data-guia="crear">{([['Imagen', 'Una foto o un diseño'], ['Carrusel', 'Para guardar y compartir'], ['Reel', 'Video corto vertical'], ['Historia', 'Dura 24 horas']] as const).map(([f, d]) => <Link key={f} href={`/nueva?cliente=${id}&formato=${f}`}><Icono n={f} /><b>{f}</b><small>{d}</small></Link>)}<Link href={`/videos/nuevo?cliente=${id}`}><Icono n="video" /><b>Editar un video</b><small>Quita pausas y ponlo vertical</small></Link><Link href={`/clientes/${id}/ideas`}><Icono n="ideas" /><b>Ideas para el mes</b><small>Llena su calendario</small></Link></nav>;
