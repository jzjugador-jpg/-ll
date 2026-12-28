/** La cola sin Redis, sobre la base integrada: publica a su hora, avisa y edita videos con el proceso aparte. */
import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { Readable } from 'node:stream';
import { setTimeout as esperar } from 'node:timers/promises';
import { almacen } from '@aso/almacen';
import { emitir, enAgencia, enSistema, tablas as t } from '@aso/db';
import { arrancarLocal, novedad, type Novedad } from '../../jobs/src/local.ts';
import { ErrorEdicion, type EditorVideo } from '../../jobs/src/video.ts';

const dir = mkdtempSync(join(tmpdir(), 'aso-l-')); Object.assign(process.env, { ESCRITORIO: 'si', ALMACEN_RUTA: dir, SECRETO: 'x', WEBHOOK_LOCAL: 'si' });
let parar = async () => {}; after(async () => { await parar(); web.close(); rmSync(dir, { recursive: true, force: true }); });
const recibido: { texto: string; medio: { base64?: string; url?: string } | null }[] = [], web = createServer(async (q, r) => { let s = ''; for await (const c of q) s += c; recibido.push(JSON.parse(s)); r.end('{"url":"https://red.example/1"}'); }); await new Promise<void>(ok => web.listen(0, '127.0.0.1', ok));
const hasta = async (f: () => Promise<boolean>) => { for (let i = 0; i < 80; i++) { if (await f()) return; await esperar(50); } assert.fail('no llegó a tiempo'); };

test('una transacción dentro de otra falla enseguida en vez de trabar el programa', async () => {
  await assert.rejects(enSistema(() => enSistema(async () => 1)), /dentro de otra/); assert.equal(await enSistema(async () => 2), 2);
});
test('publica, avisa, edita y reintenta', async () => {
  const [a] = await enSistema(tx => tx.insert(t.agencias).values({ nombre: 'A', calendarioToken: 'c' }).returning()), workspaceId = a!.id, en = <R>(f: Parameters<typeof enAgencia<R>>[1]) => enAgencia(workspaceId, f);
  const archivo = async (tipo: string) => { const id = crypto.randomUUID(), clave = `${workspaceId}/${id}`, bytes = await almacen().guardar(clave, tipo, Readable.from([Buffer.from('hola')])); await en(tx => tx.insert(t.archivos).values({ id, workspaceId, nombre: 'f', tipo, bytes, clave })); return id; };
  const [c] = await en(tx => tx.insert(t.clientes).values({ workspaceId, nombre: 'Uno', color: '#000000', plan: 'E', mensualCent: 0, diaCobro: 1, retIva: 0, islrCentesimas: 0, redes: ['Instagram', 'Facebook'], pilares: ['a'], web: 'https://uno.example' }).returning());
  await en(tx => tx.insert(t.conexiones).values({ workspaceId, red: 'Facebook', modo: 'webhook', url: `http://127.0.0.1:${(web.address() as { port: number }).port}/`, secreto: 's' }));
  const foto = await archivo('image/png'), [p] = await en(async tx => { await emitir(tx, workspaceId, 'miembro.invitado', { email: 'x@ejemplo.com', enlace: 'x' }); return tx.insert(t.publicaciones).values({ workspaceId, clienteId: c!.id, titulo: 'Hola', copy: 'x', textos: { Facebook: 'Mira {enlace}' }, formato: 'Imagen', pilar: 'a', redes: ['Instagram', 'Facebook'], programadaPara: new Date(Date.now() - 1000), estado: 'programada', archivoId: foto }).returning(); });
  const video = await archivo('video/mp4'), [v, malo] = await en(tx => tx.insert(t.videos).values(['bueno', 'malo'].map(titulo => ({ workspaceId, clienteId: c!.id, titulo, videoArchivoId: video, opciones: { sincronizar: false, silencios: true, vertical: false, subtitulos: false }, estado: 'en_cola' as const }))).returning());
  let n = 0; const editor: EditorVideo = { editar: async () => { if (n++ === 0) throw new Error('tropiezo pasajero'); if (n === 2) throw new ErrorEdicion('archivo dañado'); return { salida: Readable.from([Buffer.from('listo')]), resultado: { duracion: 1 } }; } }, avisos: Novedad[] = [];
  parar = arrancarLocal({ editor, cada: 40, espera: 20, alTerminar: (k, d) => void novedad(k, d).then(x => { if (x) avisos.push(x); }) });
  await hasta(async () => { const vs = await en(tx => tx.select().from(t.videos)); return vs.every(x => x.estado === 'listo' || x.estado === 'error') && recibido.length > 0 && avisos.length >= 3; });
  const vs = await en(tx => tx.select().from(t.videos)); assert.deepEqual(vs.map(x => x.estado).sort(), ['error', 'listo']); assert.equal(vs.find(x => x.estado === 'error')!.error, 'archivo dañado'); assert.ok(v && malo);
  assert.equal((await en(tx => tx.select().from(t.versionesVideo))).length, 1);
  const envios = await en(tx => tx.select().from(t.envios)); assert.deepEqual(Object.fromEntries(envios.map(e => [e.red, e.estado])), { Instagram: 'por_confirmar', Facebook: 'enviado' });
  // lo que sale nunca apunta a esta computadora: el enlace va directo a la página del cliente y la imagen viaja dentro
  assert.match(recibido[0]!.texto, /https:\/\/uno\.example/); assert.doesNotMatch(JSON.stringify(recibido), /127\.0\.0\.1|localhost/); assert.equal(recibido[0]!.medio?.base64, Buffer.from('hola').toString('base64'));
  assert.ok(avisos.some(x => x.titulo === 'Toca publicar en Instagram' && x.ruta.includes(p!.id))); assert.equal((await en(tx => tx.select().from(t.correos))).length, 0);
});
