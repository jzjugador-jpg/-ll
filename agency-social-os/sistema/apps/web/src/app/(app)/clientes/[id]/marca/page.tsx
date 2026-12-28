import Link from 'next/link';
import { METRICAS, NOMBRE_METRICA, puede } from '@aso/shared';
import { Boton, Formulario } from '@/componentes/formulario';
import { Barra, SaludTxt } from '@/componentes/piezas';
import { clienteRuta } from '@/lib/cliente';
import { hace, mes, mesActual, num, usd } from '@/lib/formato';
import { minutasDe, saludDe } from '@/servicios/clientes';
import { resultados } from '@/servicios/resultados';
import { agregarMinuta, archivarCliente, guardarMetas } from '../../../../acciones';
export const metadata = { title: 'Marca y datos' };
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, { ctx, c } = await clienteRuta(id), g = puede(ctx.rol, 'clientes'), m = mesActual(), [r, notas, salud] = await Promise.all([resultados(ctx, id, m), minutasDe(ctx, id), g ? saludDe(ctx, [id]) : null]), s = salud?.get(id), con = r.avance.filter(a => a.meta);
  const dato = (n: string, v: string) => v ? <><dt>{n}</dt><dd>{v}</dd></> : null;
  return <div className="dos"><div className="v" style={{ gap: 20 }}>
    <div className="caja"><div className="f sep" style={{ marginBottom: 16 }}><h2>La marca</h2>{g && !c.archivado && <Link className="btn" href={`/clientes/${id}/editar`}>Editar datos</Link>}</div><dl className="datos">{dato('Temas', c.pilares.join(', '))}{dato('Redes', c.redes.join(', '))}{dato('Web', c.web)}{dato('Tono', c.tono)}{dato('Le habla a', c.persona)}{dato('Vende', c.oferta)}{dato('Competencia', c.competidores)}{dato('Nunca decir', c.prohibidas.join(', '))}{dato('Etiquetas', c.etiquetas.map(x => `#${x}`).join(' '))}{g && <>{dato('Contacto', [c.contactoNombre, c.contactoEmail, c.contactoTel].filter(Boolean).join('\n'))}{dato('Plan', `${c.plan}${c.mensualCent ? `, ${usd(c.mensualCent)} el día ${c.diaCobro}` : ''}`)}{dato('Fiscal', [c.razonSocial, c.rif, c.direccionFiscal].filter(Boolean).join('\n'))}</>}</dl></div>
    <div className="caja v"><h2>Notas y reuniones</h2><Formulario accion={agregarMinuta.bind(null, id)} limpiar><textarea name="texto" rows={2} style={{ minHeight: 76 }} aria-label="Nota" placeholder="¿Qué hablaron? ¿Qué quedó pendiente?" required /><div className="f"><button>Guardar nota</button></div></Formulario>{notas.map(n => <div className="nota" key={n.id}><small>{n.autor}, {hace(n.creado)}</small><p className="texto">{n.texto}</p></div>)}</div>
  </div><aside className="v" style={{ gap: 20 }}>
    <div className="caja v"><h2>Metas de {mes(m).toLowerCase()}</h2>{con.map(a => <Barra key={a.clave} nombre={a.nombre} valor={a.valor} meta={a.meta} txt={`${num(a.valor)} de ${num(a.meta)}`} />)}{g && !c.archivado && <details open={!con.length}><summary>{con.length ? 'Cambiar metas' : 'Poner metas'}</summary><Formulario accion={guardarMetas.bind(null, id, m)}>{METRICAS.map(k => <label key={k}>{NOMBRE_METRICA[k]}<input name={k} inputMode="numeric" defaultValue={r.avance.find(a => a.clave === k)?.meta || ''} /></label>)}<button>Guardar metas</button></Formulario></details>}</div>
    {s && <div className="caja salud"><div className="f sep"><h2>¿Cómo va la relación?</h2><SaludTxt s={s} /></div>{s.nivel === 'Sin datos' ? <p className="sub">Pon metas y guarda una nota de tu última conversación para empezar a medirla.</p> : s.factores.map(f => <Barra key={f.nombre} nombre={f.nombre} valor={f.puntos} meta={f.peso} txt={`${f.puntos} de ${f.peso}`} />)}</div>}
    {g && <div className="v" style={{ justifyItems: 'start' }}><Link href={`/cobros?cliente=${id}`}>Ver sus cobros</Link>{!c.archivado && <Boton className="t peligro" confirmar={`¿Archivar a ${c.nombre}? Lo programado vuelve a borrador y sus enlaces dejan de funcionar. No se borra nada.`} accion={archivarCliente.bind(null, id, true)}>Archivar cliente</Boton>}</div>}
  </aside></div>;
}
