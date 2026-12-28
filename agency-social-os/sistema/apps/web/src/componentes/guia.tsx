'use client';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
/** Tutorial sobre la app real: señala algo, la persona lo hace, y avanza solo al detectarlo. */
interface Paso { en: RegExp; ver?: string; titulo: string; texto: string; toca?: string; hasta?: RegExp; llena?: boolean; libre?: boolean }
const CLIENTE = /^\/clientes\/[0-9a-f-]{36}$/, EDITOR = /^\/(nueva|publicacion\/.+)$/;
const inicio = (hay: boolean): Paso[] => hay
  ? [{ en: /^\/hoy$/, titulo: 'Te enseñamos en dos minutos', texto: 'Este es Inicio: aquí ves tus clientes y lo que te toca hacer hoy. Vamos a crear una publicación juntos.' }, { en: /^\/hoy$/, ver: 'cliente', titulo: 'Entra a un cliente', texto: 'Todo el trabajo de un cliente está dentro de su espacio.', toca: 'Toca el cliente señalado', hasta: CLIENTE }]
  : [{ en: /^\/hoy$/, ver: 'nuevo-cliente', titulo: 'Crea tu primer cliente', texto: 'Con su nombre y un tema ya puedes empezar.', toca: 'Toca el botón señalado', hasta: /^\/clientes\/nuevo$/ }, { en: /^\/clientes\/nuevo$/, libre: true, titulo: 'Crea el cliente y seguimos', texto: '', toca: ' ', hasta: CLIENTE }];
const resto = (ejemplo: boolean, local: boolean): Paso[] => [
  { en: CLIENTE, ver: 'pestanas', titulo: 'Este es su espacio', texto: 'Sus publicaciones, su calendario, sus videos, sus resultados y los datos de su marca. Nada se mezcla con otros clientes.' },
  { en: CLIENTE, ver: 'crear', titulo: 'Haz algo para él', texto: 'Elige qué quieres crear. Probemos con una imagen.', toca: 'Toca «Imagen»', hasta: /^\/nueva$/ },
  { en: EDITOR, ver: 'texto', titulo: 'Escribe la publicación', texto: 'Un título y un texto bastan. Si no se te ocurre cómo empezar, usa las frases de ayuda.', llena: true },
  { en: EDITOR, ver: 'imagen', titulo: 'Ponle una imagen', texto: 'Sube una foto o toca «Diseñar una imagen»: sale con el color y el logo del cliente.' },
  { en: EDITOR, ver: 'vista', titulo: 'Así se va a ver', texto: 'Cambia mientras escribes, y se adapta a cada red.' },
  ejemplo ? { en: EDITOR, ver: 'enviar', titulo: 'Mándala a aprobar', texto: 'La publicación queda guardada y lista para que tu cliente la vea.', toca: 'Toca «Enviar al cliente»', hasta: /^\/publicacion\// }
    // en una agencia real no se le manda una prueba a un cliente de verdad
    : { en: EDITOR, ver: 'enviar', titulo: 'Guárdala', texto: 'Por ahora guárdala como borrador. Cuando tengas una lista de verdad, usa «Enviar al cliente».', toca: 'Toca «Guardar borrador»', hasta: /^\/publicacion\// },
  local ? { en: /^\/publicacion\//, ver: 'sigue', titulo: 'Que tu cliente la apruebe', texto: 'Le mandas un PDF o el texto por WhatsApp. Cuando te responda, lo anotas aquí y queda programada.' } : { en: /^\/publicacion\//, ver: 'sigue', titulo: 'Tu cliente aprueba desde un enlace', texto: 'Al enviarla, creas un enlace y lo mandas por WhatsApp. No necesita cuenta. Cuando apruebe, queda programada sola.' },
  { en: /^\/publicacion\//, ver: 'calendario', titulo: 'Míralo en el calendario', texto: 'Ahí está el mes de todos tus clientes.', toca: 'Toca «Calendario»', hasta: /^\/calendario$/ },
  { en: /^\/calendario$/, ver: 'mes', titulo: 'Todo el mes de un vistazo', texto: 'En la computadora arrastras una publicación para cambiarla de día. En el teléfono, la abres y cambias la fecha.' },
  { en: /./, titulo: 'Eso es todo', texto: 'Crear, enviar, publicar y medir: siempre empieza por el cliente. Puedes repetir esto desde «Cómo se usa».' }
];
const CAJA = 'aso_guia';
export const Ayuda = ({ className, children }: { className?: string; children: React.ReactNode }) => <button type="button" className={className} onClick={() => dispatchEvent(new Event('aso:guia'))}>{children}</button>;
function escribir(sel: string, v: string) { const e = document.querySelector<HTMLInputElement | HTMLTextAreaElement>(sel); if (!e || e.value) return; Object.getOwnPropertyDescriptor(Object.getPrototypeOf(e), 'value')!.set!.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); }
export function Guia({ hayClientes, ejemplo, local }: { hayClientes: boolean; ejemplo: boolean; local: boolean }) {
  const ruta = usePathname(), r = useRouter(), [i, setI] = useState(-1), [con, setCon] = useState(hayClientes), [q, setQ] = useState<DOMRect | null>(null), caja = useRef<HTMLDivElement>(null), [alto, setAlto] = useState(220), pasos = [...inicio(con), ...resto(ejemplo, local)], p = pasos[i];
  const ir = (n: number, c = con) => { setI(n); setQ(null); if (n < 0) sessionStorage.removeItem(CAJA); else sessionStorage.setItem(CAJA, JSON.stringify([n, c])); };
  useEffect(() => { const x = sessionStorage.getItem(CAJA); if (new URLSearchParams(location.search).has('guia')) { history.replaceState(null, '', location.pathname); ir(0, hayClientes); } else if (x) { const [n, c] = JSON.parse(x) as [number, boolean]; setCon(c); setI(n); } }, []);
  useEffect(() => { const f = () => { setCon(hayClientes); ir(0, hayClientes); if (location.pathname !== '/hoy' && (hayClientes || location.pathname !== '/clientes/nuevo')) r.push('/hoy'); }; addEventListener('aso:guia', f); return () => removeEventListener('aso:guia', f); });
  useEffect(() => { if (p?.hasta?.test(ruta)) ir(i + 1); }, [ruta, i]);
  useEffect(() => { // sigue al elemento aunque la página cambie de tamaño o llegue más contenido
    if (!p) return; let visto: Element | undefined;
    const f = () => { const e = p.ver && p.en.test(ruta) ? [...document.querySelectorAll(`[data-guia="${p.ver}"]`)].find(x => x.getClientRects().length) : undefined; if (e && e !== visto) { visto = e; const b = e.getBoundingClientRect(); if (b.top < 70 || b.bottom > innerHeight - 90) e.scrollIntoView({ block: b.height > innerHeight * .5 ? 'start' : 'center' }); } setQ(e?.getBoundingClientRect() ?? null); if (caja.current) setAlto(caja.current.offsetHeight); };
    f(); const t = setInterval(f, 120); return () => clearInterval(t);
  }, [i, ruta]);
  useEffect(() => { if (!p) return; const f = (e: KeyboardEvent) => e.key === 'Escape' && ir(-1); addEventListener('keydown', f); return () => removeEventListener('keydown', f); });
  if (!p) return null;
  if (p.libre && p.en.test(ruta)) return <div className="tuto barra" role="status"><b>{p.titulo}</b><button type="button" className="t" onClick={() => ir(-1)}>Salir</button></div>;
  const fin = i === pasos.length - 1, fuera = !p.en.test(ruta), W = Math.min(340, innerWidth - 24), m = 14, lim = (n: number, a: number, b: number) => Math.max(a, Math.min(b, n));
  const sitio = !q ? { left: (innerWidth - W) / 2, top: (innerHeight - alto) / 2 } : q.right + W + 2 * m < innerWidth ? { left: q.right + m, top: lim(q.top, m, innerHeight - alto - m) } : q.bottom + alto + 2 * m < innerHeight ? { left: lim(q.left, 12, innerWidth - W - 12), top: q.bottom + m } : q.top - alto - m > 0 ? { left: lim(q.left, 12, innerWidth - W - 12), top: q.top - alto - m } : q.left - W - m > 0 ? { left: q.left - W - m, top: lim(q.top, m, innerHeight - alto - m) } : { left: (innerWidth - W) / 2, top: innerHeight - alto - (innerWidth < 960 ? 76 : m) };
  return <>{q ? <div className="foco" style={{ left: q.left - 6, top: q.top - 6, width: q.width + 12, height: q.height + 12 }} /> : <div className="velo" />}
    <div className="tuto" role="dialog" aria-label="Tutorial" aria-live="polite" ref={caja} style={sitio}><div className="av"><i style={{ width: `${(i + 1) / pasos.length * 100}%` }} /></div>
      {fuera ? <><h3>Saliste del camino</h3><p>Puedes mirar con calma. Cuando quieras, seguimos.</p><div className="f sep"><button type="button" className="t" onClick={() => ir(-1)}>Terminar</button><button type="button" className="p" onClick={() => { setCon(hayClientes); ir(0, hayClientes); r.push('/hoy'); }}>Empezar de nuevo</button></div></>
        : <><h3>{p.titulo}</h3><p>{p.texto}</p>{p.toca && <p className="toca">{p.toca}</p>}{p.llena && <button type="button" onClick={() => { escribir('input[name=titulo]', 'Hoy hay sorpresa en la tienda'); escribir('textarea[name=copy]', 'Pasa por aquí esta tarde. Tenemos algo nuevo y queremos que lo pruebes de primero.'); }}>Escríbelo por mí</button>}
          <div className="f sep">{fin ? <Link className="btn p" href="/clientes/nuevo" onClick={() => ir(-1)}>Crear un cliente</Link> : <small>{i + 1} de {pasos.length}</small>}<span className="f"><button type="button" className="t" onClick={() => ir(-1)}>{fin ? 'Seguir mirando' : 'Salir'}</button>{!p.toca && !fin && <button type="button" className="p" onClick={() => ir(i + 1)}>Siguiente</button>}</span></div>{fin && ejemplo && <p className="pista">Esta es la agencia de ejemplo. Para usar la tuya, toca {local ? '«Cambiar de agencia» y créala.' : '«Salir» (en el teléfono está en Ajustes) y crea tu cuenta.'}</p>}</>}
    </div></>;
}
