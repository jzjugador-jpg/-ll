import { puede } from '@aso/shared';
import { Boton } from '@/componentes/formulario';
import { Pestanas } from '@/componentes/nav';
import { Avatar } from '@/componentes/piezas';
import { clienteRuta } from '@/lib/cliente';
import { archivarCliente } from '../../../acciones';
export default async function Espacio({ children, params }: { children: React.ReactNode; params: Promise<{ id: string }> }) {
  const { id } = await params, { ctx, c } = await clienteRuta(id);
  return <><header className="quien"><Avatar c={c} t={64} /><div><h1>{c.nombre}</h1><p>{[c.rubro, c.redes.join(', ')].filter(Boolean).join(' · ')}</p></div></header>
    {c.archivado && <div className="aviso f sep" style={{ marginBottom: 24 }}><span>Este cliente está archivado. Su historial sigue aquí.</span>{puede(ctx.rol, 'clientes') && <Boton accion={archivarCliente.bind(null, id, false)}>Reactivar</Boton>}</div>}
    <div className="pest np"><Pestanas id={id} /></div>{children}</>;
}
