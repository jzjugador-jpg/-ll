import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { NextConfig } from 'next';

const raiz = resolve(process.cwd(), '../..'), env = resolve(raiz, '.env');
if (existsSync(env)) process.loadEnvFile(env);
// Algunos túneles (GitHub Codespaces) cambian el origen que ve el servidor. ORIGENES_EXTRA lo declara; en producción queda vacío.
const origenes = [process.env.APP_URL && URL.canParse(process.env.APP_URL) ? new URL(process.env.APP_URL).host : '', ...(process.env.ORIGENES_EXTRA ?? '').split(',')].map(x => x.trim()).filter(Boolean);
const dev = process.env.NODE_ENV !== 'production', escritorio = process.env.PARA === 'escritorio';
const csp = [`default-src 'self'`, `script-src 'self' 'unsafe-inline'${dev ? " 'unsafe-eval'" : ''}`, `style-src 'self' 'unsafe-inline'`, `img-src 'self' data: blob: https:`, `media-src 'self' blob: https:`, `connect-src 'self'${dev ? ' ws:' : ''}`, `frame-ancestors 'none'`, `base-uri 'self'`, `form-action 'self'`, `object-src 'none'`].join('; ');
export default {
  // El programa de escritorio lleva solo lo que usa, en su propia carpeta.
  ...(escritorio && { output: 'standalone', distDir: '.next-escritorio', images: { unoptimized: true } }),
  transpilePackages: ['@aso/shared', '@aso/db', '@aso/almacen'],
  serverExternalPackages: ['pg'],
  turbopack: { root: raiz },
  poweredByHeader: false,
  experimental: { serverActions: { allowedOrigins: origenes } },
  headers: async () => [
    { source: '/:path*', headers: [{ key: 'Content-Security-Policy', value: csp }, { key: 'X-Content-Type-Options', value: 'nosniff' }, { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' }] },
    { source: '/:tipo(a|i|invitacion)/:token', headers: [{ key: 'Referrer-Policy', value: 'no-referrer' }, { key: 'X-Robots-Tag', value: 'noindex' }, { key: 'Cache-Control', value: 'no-store' }] }
  ]
} satisfies NextConfig;
