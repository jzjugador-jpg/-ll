'use client';
import { useId, useState } from 'react';
/** Campo de clave con un botón para ver lo que se escribió. */
export function Clave({ nombre, titulo = 'Clave', nueva }: { nombre: string; titulo?: string; nueva?: boolean }) {
  const [ver, setVer] = useState(false), id = useId();
  return <div className="v" style={{ gap: 6 }}><label htmlFor={id}>{titulo}</label>
    <div className="clave"><input id={id} name={nombre} type={ver ? 'text' : 'password'} autoComplete={nueva ? 'new-password' : 'current-password'} autoCapitalize="none" autoCorrect="off" spellCheck={false} minLength={nueva ? 10 : undefined} required /><button type="button" title={ver ? 'Ocultar lo que escribiste' : 'Ver lo que escribiste'} aria-controls={id} onClick={() => setVer(!ver)}>{ver ? 'Ocultar' : 'Ver'}</button></div>
    {nueva && <span className="pista">Mínimo 10 caracteres</span>}</div>;
}
