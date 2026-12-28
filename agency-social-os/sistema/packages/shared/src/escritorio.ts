/** Verdadero en el programa de escritorio, donde no hay servidor: los enlaces de esta computadora no se abren desde otra. */
export const enEscritorio = () => process.env.ESCRITORIO === 'si';
/** Enlace que se escribe en una publicación. Sin servidor no se pueden contar los clics, así que va directo a la página del cliente. */
export const enlaceCorto = (base: string, l: { codigo: string; destino: string }) => (enEscritorio() ? l.destino : `${base}/r/${l.codigo}`);
