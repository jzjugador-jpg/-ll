import type { Metadata, Viewport } from 'next';
import './estilo.css';
export const metadata: Metadata = { title: { default: 'Agency Social OS', template: '%s · Agency Social OS' }, robots: { index: false } };
export const viewport: Viewport = { themeColor: [{ media: '(prefers-color-scheme: light)', color: '#f5f5f7' }, { media: '(prefers-color-scheme: dark)', color: '#000000' }] };
export default function Raiz({ children }: { children: React.ReactNode }) { return <html lang="es-VE"><body>{children}</body></html>; }
