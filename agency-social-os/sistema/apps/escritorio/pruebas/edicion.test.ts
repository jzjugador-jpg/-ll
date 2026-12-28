/** Las mismas comprobaciones de apps/media-worker/pruebas/test_edicion.py, sobre la versión sin Python. */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { ass, desfase, ErrorVideo, leerFicha, procesar, tramos, type Medios } from '../src/edicion.ts';
import { palabras, trozos } from '../src/voz.ts';

const ffmpeg = process.env.FFMPEG ?? 'ffmpeg', fuentes = new URL('../recursos/fuentes', import.meta.url).pathname;
let semilla = 7; const azar = () => (semilla = (semilla * 48271) % 2147483647) / 2147483647, normal = (s: number) => s * Math.sqrt(-2 * Math.log(azar())) * Math.cos(2 * Math.PI * azar());
function habla(seg: number, hz = 16_000) { let v = 0; return Float32Array.from({ length: seg * hz }, (_, i) => { if (i % (hz / 8) === 0) v = .15 + .85 * azar(); return normal(.15) * v; }); }
const unir = (...xs: Float32Array[]) => { const r = new Float32Array(xs.reduce((n, x) => n + x.length, 0)); let i = 0; for (const x of xs) { r.set(x, i); i += x.length; } return r; };
function wav(r: string, x: Float32Array, hz = 16_000) { const b = Buffer.alloc(44 + x.length * 2); b.write('RIFF', 0); b.writeUInt32LE(36 + x.length * 2, 4); b.write('WAVEfmt ', 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(1, 22); b.writeUInt32LE(hz, 24); b.writeUInt32LE(hz * 2, 28); b.writeUInt16LE(2, 32); b.writeUInt16LE(16, 34); b.write('data', 36); b.writeUInt32LE(x.length * 2, 40); x.forEach((v, i) => b.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 32767), 44 + i * 2)); writeFileSync(r, b); }
const casi = (a: number, b: number, d: number) => assert.ok(Math.abs(a - b) <= d, `${a} no está cerca de ${b}`);
const op = { sincronizar: false, silencios: false, vertical: false, subtitulos: false };

test('desfase en ambos sentidos con ruido', () => {
  const x = habla(20, 8000);
  for (const lag of [0, 6000, -10000]) { const e = lag >= 0 ? x.slice(lag) : unir(Float32Array.from({ length: -lag }, () => normal(.01)), x), [s, c] = desfase(x.map(v => v + normal(.05)), e.map(v => .5 * v + normal(.02))); casi(s, lag / 8000, .002); assert.ok(c > .5, `confianza ${c}`); }
});
test('audios sin relación no dan confianza', () => { assert.ok(desfase(habla(20, 8000), habla(20, 8000))[1] < .2); assert.deepEqual(desfase(new Float32Array(8000), habla(1, 8000)), [0, 0]); });
test('tramos', () => { assert.deepEqual(tramos([], 10), [[0, 10]]); assert.deepEqual(tramos([[2, 4], [8, 10]], 10).map(t => t.map(v => Math.round(v * 100) / 100)), [[0, 2.12], [3.88, 8.12]]); });
test('subtítulos sin inyección de estilos', () => { const s = ass([[0, .4, ' Hola'], [.4, .9, '{\\fs200}mundo']], 1080, 1920); assert.ok(!s.includes('\\fs200}')); assert.equal(s.split('Dialogue').length - 1, 2); });
test('lee la ficha de un video de teléfono girado', () => assert.deepEqual(leerFicha('  Duration: 00:01:02.50, start: 0\n  Stream #0:0[0x1](und): Video: hevc (Main), yuv420p(tv, bt709), 1920x1080, 9 kb/s\n    Side data:\n      displaymatrix: rotation of -90.00 degrees\n  Stream #0:1(und): Audio: aac (LC), 44100 Hz\n'), { dur: 62.5, ancho: 1080, alto: 1920, audio: true }));
test('las palabras salen de las sílabas y con su tiempo', () => assert.deepEqual(palabras({ tokens: ['▁Bue', 'nos', '▁dí', 'as', '▁', ','], timestamps: [.1, .3, .5, .7, .9, .9] }, 10, 20).map(p => [p[2], Math.round(p[0] * 10) / 10, Math.round(p[1] * 10) / 10]), [['Buenos', 10.1, 10.5], ['días', 10.5, 11]]));
test('parte el audio largo donde hay silencio', () => { const x = unir(habla(14), new Float32Array(16_000), habla(14)), t = trozos(x); assert.equal(t.length, 2); casi(t[0]![1] / 16_000, 14.5, .5); assert.deepEqual(trozos(new Float32Array(16_000)), []); });

let d = ''; const m = (t: Medios['transcribir'] = null): Medios => ({ ffmpeg, fuentes, transcribir: t });
before(() => {
  d = mkdtempSync(join(tmpdir(), 'aso-p-')); const x = unir(habla(3), new Float32Array(32_000), habla(3));
  wav(join(d, 'cam.wav'), x.map(v => .4 * v + normal(.001))); wav(join(d, 'ext.wav'), unir(new Float32Array(12_000), x)); wav(join(d, 'otro.wav'), habla(8));
  execFileSync(ffmpeg, ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=s=640x360:r=25:d=8', '-i', join(d, 'cam.wav'), '-c:v', 'libx264', '-preset', 'ultrafast', '-c:a', 'aac', '-shortest', join(d, 'video.mp4')]);
});
after(() => rmSync(d, { recursive: true, force: true }));
const salida = (n: string) => mkdtempSync(join(d, n));
test('todo junto', async () => {
  const s = salida('a'), r = await procesar(m(() => [[.2, .8, 'Buenos'], [.8, 1.4, 'días']]), s, join(d, 'video.mp4'), join(d, 'ext.wav'), { sincronizar: true, silencios: true, vertical: true, subtitulos: true });
  let f = ''; try { execFileSync(ffmpeg, ['-hide_banner', '-i', r.salida], { stdio: 'pipe' }); } catch (e) { f = String((e as { stderr: Buffer }).stderr); }
  const i = leerFicha(f)!; assert.deepEqual([i.ancho, i.alto], [1080, 1920]); assert.match(f, /SAR 1:1/); casi(r.resultado.desfaseMs!, -750, 30);
  assert.ok(r.resultado.segundosCortados! > 1.3); casi(i.dur, 8 - r.resultado.segundosCortados!, .25); assert.deepEqual(r.resultado.avisos, []);
});
test('un audio ajeno conserva el de la cámara', async () => assert.equal((await procesar(m(), salida('b'), join(d, 'video.mp4'), join(d, 'otro.wav'), { ...op, sincronizar: true })).resultado.avisos!.length, 1));
test('un archivo que no es video da un mensaje claro', async () => { writeFileSync(join(d, 'x'), 'hola'); await assert.rejects(procesar(m(), salida('c'), join(d, 'x'), null, op), ErrorVideo); });
