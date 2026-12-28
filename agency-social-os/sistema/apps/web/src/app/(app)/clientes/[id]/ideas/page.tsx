import Link from 'next/link';
import { Formulario } from '@/componentes/formulario';
import { clienteRuta } from '@/lib/cliente';
import { hoy, mes, mesActual, sumarMes } from '@/lib/formato';
import { hayIA } from '@/servicios/plan';
import { planificar } from '../../../../acciones';
export const metadata = { title: 'Ideas para el mes' };
export default async function Pagina({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params, { c } = await clienteRuta(id), m = mesActual();
  return <div className="bloque papel"><h2>Ideas para el mes</h2><p>Repartimos publicaciones en el calendario con los temas de {c.nombre}: {c.pilares.join(', ')}. Quedan como borradores para que las ajustes.</p><Formulario accion={planificar.bind(null, id)}><div className="g2"><label>Mes<select name="mes" defaultValue={Number(hoy().slice(8)) > 24 ? sumarMes(m, 1) : m}>{[0, 1, 2].map(i => sumarMes(m, i)).map(x => <option key={x} value={x}>{mes(x)}</option>)}</select></label><label>¿Cuántas publicaciones?<input type="number" name="cantidad" min={1} max={30} defaultValue={12} /></label></div><div className="f"><button className="p">Proponer ideas</button><Link className="btn" href={`/clientes/${id}`}>Cancelar</Link></div><p className="pista">{hayIA() ? 'Claude escribe los borradores con la ficha de la marca. Tarda hasta un par de minutos.' : 'Te damos los títulos y formatos; los textos los escribes tú.'}</p></Formulario></div>;
}
