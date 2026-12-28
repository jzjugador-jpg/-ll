/** Lo que ofrece la ventana del programa de escritorio (apps/escritorio/src/puente.ts). En un navegador no existe. */
type RespuestaAso = Promise<{ ok?: string; error?: string }>;
interface Window { aso?: { confirmar(texto: string): Promise<boolean>; pdf(ruta: string, nombre: string): RespuestaAso; guardarCopia(): RespuestaAso; abrirCopia(): RespuestaAso; carpeta(): Promise<unknown>; guardarIA(llave: string): RespuestaAso } }
