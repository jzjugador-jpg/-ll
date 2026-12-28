/** Reconoce lo que se dice en español, sin internet. Devuelve cada palabra con su momento. */
import { createRequire } from 'node:module';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import type { Palabra } from './edicion.ts';

const HZ = 16_000, MARCO = HZ / 50; // 20 ms
interface Resultado { tokens?: string[]; timestamps?: number[] }
interface Reconocedor { createStream(): { acceptWaveform(o: { samples: Float32Array; sampleRate: number }): void }; decode(s: unknown): void; getResult(s: unknown): Resultado }

/** Parte el audio en trozos de hasta 20 s, cortando en el punto más callado para no partir palabras. */
export function trozos(x: Float32Array, max = 20): [number, number][] {
  const n = Math.ceil(x.length / MARCO), e = new Float32Array(n), M = max * 50, xs: [number, number][] = [];
  for (let i = 0; i < n; i++) { let s = 0; const a = i * MARCO, b = Math.min(x.length, a + MARCO); for (let k = a; k < b; k++) s += x[k]! ** 2; e[i] = Math.sqrt(s / (b - a)); }
  for (let i = 0; i < n;) {
    let f = n;
    if (n - i > M) { let menor = Infinity; for (let k = i + (M >> 1); k < i + M - 8; k++) { let s = 0; for (let j = 0; j < 8; j++) s += e[k + j]!; if (s <= menor) { menor = s; f = k + 4; } } }
    if (e.subarray(i, f).some(v => v > 0.003)) xs.push([i * MARCO, Math.min(x.length, f * MARCO)]);
    i = f;
  }
  return xs;
}
/** Une las sílabas que entrega el modelo en palabras. */
export function palabras({ tokens = [], timestamps = [] }: Resultado, desde: number, hasta: number): Palabra[] {
  const xs: Palabra[] = [];
  tokens.forEach((t, i) => { const nueva = /^[▁ ]/.test(t), s = t.replace(/^[▁ ]+/, ''), a = desde + timestamps[i]!, p = xs.at(-1); if (nueva || !p) xs.push([a, a + 0.3, s]); else { p[2] += s; p[1] = a + 0.3; } });
  return xs.filter(p => /[\p{L}\p{N}]/u.test(p[2])).map((p, i, l) => [p[0], Math.min(p[1], l[i + 1]?.[0] ?? hasta), p[2]]);
}
/** `carpeta` contiene model.int8.onnx y tokens.txt. Null si este programa no trae el modelo. */
export function reconocedor(carpeta: string): ((x: Float32Array) => Palabra[]) | null {
  if (!existsSync(join(carpeta, 'model.int8.onnx'))) return null;
  return x => {
    // Con rutas cortas funciona aunque el nombre de usuario de Windows lleve acentos.
    const antes = process.cwd(); process.chdir(carpeta);
    try {
      const { OfflineRecognizer } = createRequire(import.meta.url)('sherpa-onnx-node') as { OfflineRecognizer: new (c: unknown) => Reconocedor };
      const r = new OfflineRecognizer({ featConfig: { sampleRate: HZ, featureDim: 80 }, modelConfig: { nemoCtc: { model: 'model.int8.onnx' }, tokens: 'tokens.txt', numThreads: Math.min(4, Math.max(1, (navigator.hardwareConcurrency ?? 2) - 1)), provider: 'cpu', debug: false } });
      return trozos(x).flatMap(([a, b]) => { const s = r.createStream(); s.acceptWaveform({ samples: x.slice(a, b), sampleRate: HZ }); r.decode(s); return palabras(r.getResult(s), a / HZ, b / HZ); });
    } finally { process.chdir(antes); }
  };
}
