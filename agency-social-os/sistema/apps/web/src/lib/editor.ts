import type { Cliente } from '@/servicios/clientes';
import type { ClienteEditor } from '@/componentes/editor';
/** Solo lo que el navegador necesita: los datos fiscales y de contacto se quedan en el servidor. */
export const paraEditor = ({ id, nombre, color, logoId, web, pilares, prohibidas, etiquetas, redes }: Cliente): ClienteEditor => ({ id, nombre, color, logoId, web, pilares, prohibidas, etiquetas, redes });
