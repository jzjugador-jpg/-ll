/** Edición de video con FFmpeg: la misma receta de apps/media-worker/edicion.py, sin Python. Si cambias una, cambia la otra. */
import { spawn, type ChildProcess } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { OpcionesVideo, ResultadoVideo } from '@aso/db';

const HZ = 8000, MAX_SEG = 600; // basta con los primeros 10 min para alinear
/** Mensaje apto para mostrar a la persona. */
export class ErrorVideo extends Error {}
export type Palabra = [desde: number, hasta: number, texto: string];
export interface Medios { ffmpeg: string; fuentes: string; transcribir: ((pcm16k: Float32Array) => Palabra[]) | null }

/** Transformada rápida de Fourier en el sitio; n es potencia de dos. */
function fft(re: Float32Array, im: Float32Array, inversa = false) {
  const n = re.length;
  for (let i = 1, j = 0; i < n; i++) { let b = n >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { let x = re[i]!; re[i] = re[j]!; re[j] = x; x = im[i]!; im[i] = im[j]!; im[j] = x; } }
  const s = inversa ? 1 : -1, C = new Float32Array(n >> 1), S = new Float32Array(n >> 1);
  for (let i = 0; i < n >> 1; i++) { C[i] = Math.cos(2 * Math.PI * i / n); S[i] = s * Math.sin(2 * Math.PI * i / n); }
  for (let L = 2; L <= n; L *= 2) { const h = L >> 1, p = n / L; for (let i = 0; i < n; i += L) for (let k = 0, w = 0; k < h; k++, w += p) { const a = i + k, b = a + h, c = C[w]!, d = S[w]!, x = re[b]! * c - im[b]! * d, y = re[b]! * d + im[b]! * c; re[b] = re[a]! - x; im[b] = im[a]! - y; re[a] = re[a]! + x; im[a] = im[a]! + y; } }
}
/** Segundos que hay que retrasar `ext` para que coincida con `ref`, y confianza de 0 a 1. */
export function desfase(ref: Float32Array, ext: Float32Array, hz = HZ): [segundos: number, confianza: number] {
  if (!ref.some(Boolean) || !ext.some(Boolean)) return [0, 0];
  const media = (a: Float32Array) => { let t = 0; for (const x of a) t += x; return t / a.length; }, ma = media(ref), mb = media(ext);
  let n = 1; while (n < ref.length + ext.length) n *= 2;
  // Las dos señales reales van en una sola transformada: una como parte real y otra como imaginaria.
  const re = new Float32Array(n), im = new Float32Array(n); for (let i = 0; i < ref.length; i++) re[i] = ref[i]! - ma; for (let i = 0; i < ext.length; i++) im[i] = ext[i]! - mb;
  fft(re, im); let tope = 0;
  for (let k = 0; k <= n / 2; k++) {
    const j = (n - k) % n, ar = (re[k]! + re[j]!) / 2, ai = (im[k]! - im[j]!) / 2, br = (im[k]! + im[j]!) / 2, bi = (re[j]! - re[k]!) / 2, x = ar * br + ai * bi, y = ai * br - ar * bi;
    re[k] = x; im[k] = y; re[j] = x; im[j] = -y; tope = Math.max(tope, Math.hypot(x, y));
  }
  // Fase transformada (PHAT): afina el pico aunque los micrófonos suenen distinto.
  for (let k = 0; k < n; k++) { const m = Math.hypot(re[k]!, im[k]!) + 1e-9 * tope; re[k] = re[k]! / m; im[k] = im[k]! / m; }
  fft(re, im, true);
  let i = 0, suma = 0, cuad = 0; for (let k = 0; k < n; k++) { const v = re[k]!; if (v > re[i]!) i = k; suma += v; cuad += v * v; }
  const lag = i > n / 2 ? i - n : i;
  if (Math.min(ref.length - Math.max(lag, 0), ext.length - Math.max(-lag, 0)) < hz / 2) return [0, 0];
  // Confianza: qué tanto sobresale el pico frente al ruido de fondo.
  const desv = Math.sqrt(Math.max(0, cuad / n - (suma / n) ** 2));
  return [lag / hz, Math.min(1, Math.max(0, (re[i]! / (desv + 1e-12) - 6) / 24))];
}
/** Convierte los silencios en los tramos que se conservan, con un respiro a cada lado. */
export function tramos(silencios: [number, number][], dur: number, margen = 0.12): [number, number][] {
  const fuera: [number, number][] = []; let t = 0;
  for (const [ini, fin] of [...silencios].sort((x, y) => x[0] - y[0])) { const a = ini + margen, b = fin >= dur - 0.05 ? dur : fin - margen; if (b - a <= 0.05) continue; if (a - t > 0.1) fuera.push([t, a]); t = Math.max(t, b); }
  if (dur - t > 0.1) fuera.push([t, dur]); return fuera.length ? fuera : [[0, dur]];
}
const p2 = (n: number) => String(n).padStart(2, '0'), tiempo = (s: number) => { const c = Math.round(s * 100); return `${Math.floor(c / 360000)}:${p2(Math.floor(c / 6000) % 60)}:${p2(Math.floor(c / 100) % 60)}.${p2(c % 100)}`; };
/** Subtítulos por grupos cortos, resaltando la palabra que suena. */
export function ass(entrada: Palabra[], ancho: number, alto: number): string {
  const palabras = entrada.map(([a, b, w]): Palabra => [a, b, w.replace(/[{}\\\r\n]/g, '').trim()]).filter(p => p[2]), grupos: Palabra[][] = [], L = Math.min(ancho, alto);
  for (const p of palabras) { const g = grupos.at(-1); if (g && g.length < 4 && p[0] - g.at(-1)![1] < 0.6 && g.reduce((n, w) => n + w[2].length, 0) + p[2].length < 22) g.push(p); else grupos.push([p]); }
  const lineas = grupos.flatMap(g => g.flatMap(([a, b], i) => { const fin = g[i + 1]?.[0] ?? b; return fin > a ? [`Dialogue: 0,${tiempo(a)},${tiempo(fin)},S,${g.map((w, j) => (j === i ? `{\\c&H637AFF&}${w[2]}{\\c&HFFFFFF&}` : w[2])).join(' ')}`] : []; }));
  return `[Script Info]\nScriptType: v4.00+\nPlayResX: ${ancho}\nPlayResY: ${alto}\n\n[V4+ Styles]\nFormat: Name, Fontname, Fontsize, PrimaryColour, OutlineColour, BackColour, Bold, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV\nStyle: S,DejaVu Sans,${Math.round(L * .066)},&H00FFFFFF,&H00141F0A,&H00000000,-1,1,${Math.max(2, Math.round(L * .005))},0,2,${Math.floor(ancho / 14)},${Math.floor(ancho / 14)},${Math.round(alto * .18)}\n\n[Events]\nFormat: Layer, Start, End, Style, Text\n${lineas.join('\n')}\n`;
}

// ---------- FFmpeg ----------
let hijo: ChildProcess | undefined;
/** Para que FFmpeg no siga trabajando solo cuando se cierra el programa. */
export const detener = () => { hijo?.kill(); };
function correr(ffmpeg: string, args: string[], { cwd, tolerar }: { cwd?: string; tolerar?: boolean } = {}): Promise<{ salida: Buffer; texto: string }> {
  return new Promise((ok, mal) => {
    const p = (hijo = spawn(ffmpeg, args, { cwd, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] })), partes: Buffer[] = []; let texto = '';
    p.stdout!.on('data', (b: Buffer) => partes.push(b)); p.stderr!.setEncoding('utf8').on('data', s => { texto += s; if (texto.length > 4e6) texto = texto.slice(-3e6); });
    p.on('error', mal);
    p.on('close', c => { if (c && !tolerar) { console.error(texto.slice(-2000)); mal(new ErrorVideo('No se pudo procesar el video. Revisa que el archivo no esté dañado.')); } else ok({ salida: Buffer.concat(partes), texto }); });
  });
}
const segundos = (h: string, m: string, s: string) => Number(h) * 3600 + Number(m) * 60 + Number(s);
export interface Info { dur: number; ancho: number; alto: number; audio: boolean }
/** Lee la ficha que FFmpeg imprime de cada archivo; así no hace falta llevar también ffprobe. */
export function leerFicha(texto: string): Info | null {
  const f = texto.split(/^Output #/m)[0]!, pistas = f.split(/^\s*Stream #/m).slice(1), v = pistas.find(p => /^[^\n]*: Video: /.test(p)), m = v && /, (\d{2,5})x(\d{2,5})/.exec(v); if (!m) return null;
  const d = /Duration: (\d+):(\d+):([\d.]+)/.exec(f), giro = Math.abs(Number(/rotation of (-?[\d.]+)/.exec(v)?.[1] ?? 0)), [an, al] = [Number(m[1]), Number(m[2])], deLado = giro === 90 || giro === 270;
  return { dur: d ? segundos(d[1]!, d[2]!, d[3]!) : 0, ancho: deLado ? al : an, alto: deLado ? an : al, audio: pistas.some(p => /^[^\n]*: Audio: /.test(p)) };
}
async function info(ffmpeg: string, r: string): Promise<Info> {
  const i = leerFicha((await correr(ffmpeg, ['-hide_banner', '-i', r], { tolerar: true })).texto); if (!i) throw new ErrorVideo('El archivo no contiene video.');
  // Los videos grabados desde el navegador no dicen cuánto duran: se recorren para saberlo.
  if (!i.dur) { const m = [...(await correr(ffmpeg, ['-hide_banner', '-i', r, '-map', '0:v:0', '-c', 'copy', '-f', 'null', '-'])).texto.matchAll(/time=(\d+):(\d+):([\d.]+)/g)].at(-1); i.dur = m ? segundos(m[1]!, m[2]!, m[3]!) : 0; }
  if (!i.dur) throw new ErrorVideo('No se pudo leer cuánto dura el video. Revisa que el archivo no esté dañado.');
  return i;
}
async function pcm(ffmpeg: string, r: string, hz: number, filtro = '', max = 0): Promise<Float32Array> {
  const { salida } = await correr(ffmpeg, ['-v', 'error', ...(max ? ['-t', String(max)] : []), '-i', r, '-vn', ...(filtro ? ['-af', filtro] : []), '-ac', '1', '-ar', String(hz), '-f', 's16le', '-']), f = new Float32Array(salida.length >> 1);
  for (let i = 0; i < f.length; i++) f[i] = salida.readInt16LE(i * 2) / 32768; return f;
}
async function silencios(ffmpeg: string, r: string, dur: number): Promise<[number, number][]> {
  const { texto } = await correr(ffmpeg, ['-hide_banner', '-nostats', '-i', r, '-vn', '-af', 'silencedetect=noise=-35dB:d=0.6', '-f', 'null', '-']), sacar = (re: RegExp) => [...texto.matchAll(re)].map(m => Number(m[1]));
  const fin = sacar(/silence_end: ([\d.]+)/g); return sacar(/silence_start: (-?[\d.]+)/g).map((a, i) => [Math.max(0, a), fin[i] ?? dur]);
}
const n3 = (n: number) => n.toFixed(3), r1 = (n: number) => Math.round(n * 10) / 10;

export async function procesar(m: Medios, dir: string, video: string, audio: string | null, op: OpcionesVideo): Promise<{ salida: string; resultado: ResultadoVideo }> {
  const i = await info(m.ffmpeg, video), avisos: string[] = [], res: ResultadoVideo = { avisos };
  let a = i.audio, base = video;
  // Paso 1: audio definitivo pegado al video original, sin recomprimir la imagen.
  if (audio && op.sincronizar) {
    const [seg, conf] = i.audio ? desfase(await pcm(m.ffmpeg, video, HZ, '', MAX_SEG), await pcm(m.ffmpeg, audio, HZ, '', MAX_SEG)) : [0, 0];
    Object.assign(res, { desfaseMs: Math.round(seg * 1000), confianza: Math.round(conf * 100) / 100 });
    if (conf < 0.2) avisos.push(i.audio ? 'No se pudo alinear el audio con seguridad. Se dejó el audio original de la cámara.' : 'El video no trae audio de cámara: se usó el audio externo desde el inicio.');
    if (conf >= 0.2 || !i.audio) {
      a = true; base = join(dir, 'base.mkv');
      const ajuste = seg >= 0 ? `adelay=${Math.round(seg * 1000)}:all=1` : `atrim=start=${(-seg).toFixed(4)},asetpts=PTS-STARTPTS`;
      await correr(m.ffmpeg, ['-v', 'error', '-y', '-i', video, '-i', audio, '-filter_complex', `[1:a:0]${ajuste},apad,atrim=end=${n3(i.dur)}[mezcla]`, '-map', '0:v:0', '-map', '[mezcla]', '-c:v', 'copy', '-c:a', 'pcm_s16le', base]);
    }
  }
  // Paso 2: cortes, encuadre y subtítulos en una sola compresión.
  let tr: [number, number][] = [[0, i.dur]], an = i.ancho, al = i.alto, af = ''; const vf: string[] = [];
  if (op.silencios) { if (a) tr = tramos(await silencios(m.ffmpeg, base, i.dur), i.dur); else avisos.push('El video no tiene audio, así que no hay pausas que quitar.'); }
  if (tr.length > 1 || tr[0]![0] !== 0 || tr[0]![1] !== i.dur) { const sel = tr.map(([s, f]) => `between(t,${n3(s)},${n3(f)})`).join('+'); vf.push('fps=30', `select='${sel}'`, 'setpts=N/FRAME_RATE/TB'); af = `aselect='${sel}',asetpts=N/SR/TB,`; }
  if (op.vertical && an * 16 > al * 9) { vf.push("crop='trunc(ih*9/16/2)*2':ih", 'scale=1080:1920:flags=lanczos', 'setsar=1'); an = 1080; al = 1920; } else vf.push("scale='trunc(iw/2)*2':'trunc(ih/2)*2'");
  if (op.subtitulos) {
    if (!a) avisos.push('El video no tiene audio, así que no hay nada que subtitular.');
    else {
      if (!m.transcribir) throw new ErrorVideo('Los subtítulos automáticos no están instalados.');
      const palabras = m.transcribir(await pcm(m.ffmpeg, base, 16_000, `${af}aresample=16000`));
      if (palabras.length) { mkdirSync(join(dir, 'fuentes'), { recursive: true }); for (const f of readdirSync(m.fuentes)) copyFileSync(join(m.fuentes, f), join(dir, 'fuentes', f)); writeFileSync(join(dir, 'sub.ass'), ass(palabras, an, al)); vf.push('subtitles=sub.ass:fontsdir=fuentes'); }
      else avisos.push('No se escucharon palabras para subtitular.');
    }
  }
  const salida = join(dir, 'salida.mp4'), guion = join(dir, 'filtro.txt'); // en archivo: con muchos cortes no cabe en la línea de comandos
  writeFileSync(guion, [`[0:v:0]${vf.join(',')},format=yuv420p[v]`, ...(a ? [`[0:a:0]${af}loudnorm=I=-14:TP=-1.5,aresample=48000[a]`] : [])].join(';'));
  await correr(m.ffmpeg, ['-v', 'error', '-y', '-i', base, '-filter_complex_script', guion, '-map', '[v]', ...(a ? ['-map', '[a]', '-c:a', 'aac', '-b:a', '160k'] : []), '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', '-movflags', '+faststart', salida], { cwd: dir });
  return { salida, resultado: { ...res, segundosCortados: r1(i.dur - tr.reduce((n, [s, f]) => n + f - s, 0)), duracion: r1((await info(m.ffmpeg, salida)).dur) } };
}
