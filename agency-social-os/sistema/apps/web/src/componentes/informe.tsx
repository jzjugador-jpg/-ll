import Link from 'next/link';
import { Barra } from './piezas';
import { num } from '@/lib/formato';
import type { Resultados } from '@/servicios/resultados';
export function Informe({ r, crear }: { r: Resultados; crear?: string }) {
  const conDatos = r.filas.filter(f => f.con > 0);
  return <><div className="g3">{r.avance.map(a => <div className="caja v" key={a.clave} style={{ gap: 8 }}><span className="sub">{a.nombre}</span><span className="num">{num(a.valor)}</span>{a.meta > 0 && <Barra nombre="" valor={a.valor} meta={a.meta} txt={`Meta: ${num(a.meta)}`} />}</div>)}</div>
    {r.consejos.length > 0 && <section><h2>Qué hacer ahora</h2><div className="g3">{r.consejos.map(c => <div className="idea" key={c.titulo}><div><h3>{c.titulo}</h3><p>{c.detalle}</p></div>{crear && <Link className="btn" href={`${crear}&formato=${encodeURIComponent(c.formato)}&pilar=${encodeURIComponent(c.pilar)}`}>Crear publicación</Link>}</div>)}</div></section>}
    <section><h2>Publicaciones</h2>{r.filas.length ? <div className="tabla"><table><thead><tr><th>Publicación</th><th className="n">Alcance</th><th className="n">Guardados</th><th className="n">Compartidos</th><th className="n">Clics</th></tr></thead><tbody>{r.filas.map(f => <tr key={f.id}><td>{crear ? <Link href={`/publicacion/${f.id}#redes`}>{f.titulo}</Link> : f.titulo}<br /><small>{f.formato}, {f.pilar}</small></td>{f.con ? [f.alcance, f.guardados, f.compartidos, f.clics].map((n, i) => <td className="n" key={i}>{num(n)}</td>) : <td colSpan={4} className="n sub">{crear ? 'Faltan los resultados' : 'Aún sin medir'}</td>}</tr>)}</tbody></table></div> : <p className="sub">Este mes no hay publicaciones confirmadas.</p>}{crear && r.filas.length > 0 && conDatos.length < 3 && <p className="sub" style={{ marginTop: 12 }}>Los consejos aparecen con tres publicaciones medidas.</p>}</section></>;
}
