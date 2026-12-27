export type CodigoError = 'VALIDACION' | 'NO_ENCONTRADO' | 'SIN_PERMISO' | 'CONFLICTO' | 'INMUTABLE' | 'NO_CONFIGURADO' | 'PROVEEDOR';

/** Error esperado: su mensaje se le puede mostrar a la persona tal cual. */
export class ErrorApp extends Error {
  readonly codigo: CodigoError;
  constructor(codigo: CodigoError, mensaje: string, opciones?: ErrorOptions) {
    super(mensaje, opciones);
    this.name = 'ErrorApp';
    this.codigo = codigo;
  }
}
