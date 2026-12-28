import type { CSSProperties } from 'react';
import { NOMBRE_ESTADO, type Estado, type Salud } from '@aso/shared';
/** Texto claro u oscuro, el que más contraste dé sobre el color de la marca. */
export function tonos(color: string): CSSProperties {
  const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(color.slice(i, i + 2), 16) / 255; return v <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }) as [number, number, number], L = .2126 * r + .7152 * g + .0722 * b;
  return { '--c': color, '--t': 1.05 / (L + .05) >= (L + .05) / .0595 ? '#ffffff' : '#10201c' } as CSSProperties;
}
export function Avatar({ c, t = 40, src }: { c: { nombre: string; color: string; logoId: string | null }; t?: number; src?: string }) {
  const l = c.nombre.split(/\s+/).slice(0, 2).map(x => x[0]?.toUpperCase()).join('');
  return <span className="ava" style={{ ...tonos(c.color), fontSize: t }} aria-hidden>{c.logoId ? <img src={src ?? `/archivo/${c.logoId}`} alt="" /> : <span>{l}</span>}</span>;
}
export function Poster({ color, titulo, src, tipo, controles }: { color: string; titulo: string; src?: string | null | undefined; tipo?: string | null | undefined; controles?: boolean }) {
  return <span className="poster" style={tonos(color)}>{src && tipo?.startsWith('image/') ? <img src={src} alt="" /> : src && tipo?.startsWith('video/') ? <video src={controles ? src : `${src}#t=0.1`} controls={controles} muted={!controles} preload="metadata" playsInline /> : <b>{titulo || 'Tu título'}</b>}</span>;
}
export const Etapa = ({ e }: { e: Estado }) => <span className={`es s-${e}`}>{NOMBRE_ESTADO[e]}</span>;
export function Barra({ nombre, valor, meta, txt }: { nombre: string; valor: number; meta: number; txt: string }) { const p = meta ? Math.min(100, valor / meta * 100) : 0; return <div className="bar"><span className="f sep"><b>{nombre}</b><span>{txt}</span></span><i><b style={{ width: `${p}%` }} /></i></div>; }
export function SaludTxt({ s }: { s: Salud }) { return s.nivel === 'Sin datos' ? <span className="et" title="Aparece cuando haya metas, notas o aprobaciones">Sin datos aún</span> : <span className={`et ${s.nivel === 'Riesgo de fuga' ? 'mal' : s.nivel === 'Sana' ? 'bien' : ''}`}>{s.nivel} · {s.total}/100</span>; }
