import { verEjemplo } from '@/app/acciones';
import { enEscritorio } from '@aso/shared';
import { hayEjemplo } from '@/servicios/ejemplo';
import { Boton } from './formulario';
export const Ejemplo = () => hayEjemplo() && <div className="caja v"><h2>¿Primera vez aquí?</h2><p>Entra a una agencia de ejemplo y te guiamos paso a paso.{!enEscritorio() && ' No necesitas cuenta.'}</p><Boton accion={verEjemplo}>Ver el ejemplo con tutorial</Boton></div>;
