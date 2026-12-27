export type Respuesta = { ok?: true; error?: string; aviso?: string; enlace?: string };
export type Accion = (f: FormData) => Promise<Respuesta>;
