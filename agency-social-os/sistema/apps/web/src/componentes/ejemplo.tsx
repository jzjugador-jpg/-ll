import { verEjemplo } from '@/app/acciones';
import { hayEjemplo } from '@/servicios/ejemplo';
import { Boton } from './formulario';
export const Ejemplo = () => hayEjemplo() && <div className="caja v"><h2>¿Solo quieres mirar?</h2><p>Entra a una agencia inventada, con clientes, calendario y cobros. No necesitas cuenta.</p><Boton accion={verEjemplo}>Ver el ejemplo</Boton></div>;
