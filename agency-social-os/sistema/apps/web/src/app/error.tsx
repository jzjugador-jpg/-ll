'use client';
export default function Fallo({ reset }: { reset: () => void }) { return <main className="puerta"><div role="alert"><h1>Algo falló de nuestro lado</h1><p>Lo que ya guardaste está a salvo.</p><button className="p" onClick={reset}>Intentar de nuevo</button></div></main>; }
