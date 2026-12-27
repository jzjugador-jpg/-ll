import type { Metadata, Viewport } from 'next';
import './base.css';
import './extra.css';
export const metadata: Metadata = { title: { default: 'Agency Social OS', template: '%s · Agency Social OS' }, robots: { index: false } };
export const viewport: Viewport = { themeColor: '#00463c' };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="es-VE"><body>{children}</body></html>; }
