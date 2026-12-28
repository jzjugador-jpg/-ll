'use server';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { ErrorApp, type Estado, type Red, type Rol, REDES } from '@aso/shared';
import * as acceso from '@/servicios/acceso';
import * as clientes from '@/servicios/clientes';
import * as contenido from '@/servicios/contenido';
import * as cobros from '@/servicios/cobros';
import * as res from '@/servicios/resultados';
import * as videos from '@/servicios/videos';
import { abrirEjemplo } from '@/servicios/ejemplo';
import { crearPlan } from '@/servicios/plan';
import type { Contexto } from '@/servicios/contexto';
import { aEntero, deCaracas } from '@/lib/formato';
import { base, ip, ponerSesion, quitarSesion, requerir, tokenSesion } from '@/lib/sesion';
import type { Respuesta } from '@/lib/tipos';

const s = (f: FormData, k: string) => { const v = f.get(k); return typeof v === 'string' ? v : ''; };
const l = (f: FormData, k: string) => f.getAll(k).filter((v): v is string => typeof v === 'string' && v !== '');
const n = (f: FormData, k: string, campo: string) => (s(f, k).trim() ? aEntero(s(f, k), 0, campo) : 0);

type Fin = { ir?: string; aviso?: string; enlace?: string };
/** Los errores esperados vuelven como texto; los demás quedan en el registro del servidor sin mostrar detalles. */
async function correr(fn: () => Promise<Fin | void>): Promise<Respuesta> {
  let r: Fin | void;
  try { r = await fn(); } catch (e) {
    if (e instanceof ErrorApp) return { error: e.message };
    if ((e as { digest?: string })?.digest?.startsWith('NEXT_')) throw e;
    console.error(e); return { error: 'Algo falló de nuestro lado. Inténtalo otra vez.' };
  }
  revalidatePath('/', 'layout'); if (r?.ir) redirect(r.ir); return { ...r, ok: true };
}
const conSesion = (fn: (c: Contexto) => Promise<Fin | void>) => correr(async () => fn((await requerir()).ctx));

// ---------- Acceso ----------
export const registrarse = async (f: FormData) => correr(async () => { await acceso.limitar(`registro:${await ip()}`, 10); await ponerSesion(await acceso.registrar(Object.fromEntries(['agencia', 'nombre', 'email', 'clave'].map(k => [k, s(f, k)])))); return { ir: '/clientes/nuevo' }; });
export const entrar = async (f: FormData) => correr(async () => { await ponerSesion(await acceso.entrar(s(f, 'email'), s(f, 'clave'), await ip())); return { ir: '/hoy' }; });
export const crearLocal = async (f: FormData) => correr(async () => { await ponerSesion(await acceso.crearLocal({ agencia: s(f, 'agencia'), nombre: s(f, 'nombre') })); return { ir: '/clientes/nuevo' }; });
export async function entrarComo(usuarioId: string, workspaceId: string) { const r = await correr(async () => { await ponerSesion(await acceso.entrarComo(usuarioId, workspaceId)); return { ir: '/hoy' }; }); if (r.error) redirect('/entrar'); }
export const agregarPersona = async (f: FormData) => conSesion(async c => { await acceso.agregarPersona(c, { nombre: s(f, 'nombre'), rol: s(f, 'rol') }); return { aviso: 'Listo. Al abrir el programa verá su nombre.' }; });
export const verEjemplo = async () => correr(async () => { await acceso.limitar(`ejemplo:${await ip()}`, 60); await ponerSesion(await abrirEjemplo()); return { ir: '/hoy?guia=1' }; });
export async function salir() { const k = await tokenSesion(); if (k) await acceso.salir(k); await quitarSesion(); redirect('/entrar'); }
export const aceptarInvitacion = async (token: string, f: FormData) => correr(async () => { await ponerSesion(await acceso.aceptarInvitacion(token, { nombre: s(f, 'nombre'), clave: s(f, 'clave') })); return { ir: '/hoy' }; });
export const invitar = async (f: FormData) => conSesion(async c => ({ enlace: await acceso.invitar(c, { email: s(f, 'email'), rol: s(f, 'rol') }, base()), aviso: 'Invitación lista' }));
export const quitarMiembro = async (id: string) => conSesion(c => acceso.quitarMiembro(c, id));
export const cambiarRol = async (id: string, f: FormData) => conSesion(async c => { await acceso.cambiarRol(c, id, s(f, 'rol') as Rol); return { aviso: 'Rol cambiado' }; });
export const cambiarClave = async (f: FormData) => conSesion(async c => { await acceso.cambiarClave(c, s(f, 'actual'), s(f, 'nueva'), await tokenSesion()); return { aviso: 'Clave cambiada' }; });

// ---------- Clientes ----------
export const guardarCliente = async (id: string | null, f: FormData) => conSesion(async c => {
  const d = { ...Object.fromEntries(['nombre', 'rubro', 'color', 'web', 'contactoNombre', 'contactoEmail', 'contactoTel', 'razonSocial', 'rif', 'direccionFiscal', 'plan', 'tono', 'persona', 'oferta', 'competidores'].map(k => [k, s(f, k)])), pilares: l(f, 'pilares'), prohibidas: l(f, 'prohibidas'), etiquetas: l(f, 'etiquetas').map(x => x.replace(/^#/, '')), redes: l(f, 'redes'), mensualCent: s(f, 'mensual').trim() ? aEntero(s(f, 'mensual'), 2, 'Mensualidad') : 0, diaCobro: Number(s(f, 'diaCobro') || 1), retIva: Number(s(f, 'retIva') || 0), islrCentesimas: s(f, 'islr').trim() ? aEntero(s(f, 'islr'), 2, 'Retención de ISLR') : 0 };
  const x = id ? await clientes.editarCliente(c, id, d, s(f, 'logoId')) : await clientes.crearCliente(c, d, s(f, 'logoId')); return { ir: `/clientes/${x.id}${id ? '' : '?nuevo=1'}` };
});
export const archivarCliente = async (id: string, si: boolean) => conSesion(async c => { await clientes.archivarCliente(c, id, si); return si ? { ir: '/clientes' } : { aviso: 'Cliente reactivado' }; });
export const guardarMetas = async (clienteId: string, periodo: string, f: FormData) => conSesion(async c => { await clientes.guardarMetas(c, { clienteId, periodo, alcance: n(f, 'alcance', 'Personas alcanzadas'), guardados: n(f, 'guardados', 'Veces guardado'), clics: n(f, 'clics', 'Clics') }); return { aviso: 'Metas guardadas' }; });
export const agregarMinuta = async (clienteId: string, f: FormData) => conSesion(async c => { await clientes.agregarMinuta(c, clienteId, s(f, 'texto')); return { aviso: 'Nota guardada' }; });
export const crearEnlace = async (clienteId: string, tipo: 'aprobacion' | 'informe') => conSesion(async c => ({ enlace: await contenido.enlaceParaCliente(c, clienteId, tipo, base()) }));
export const planificar = async (clienteId: string, f: FormData) => conSesion(async c => { const mes = s(f, 'mes'), k = await crearPlan(c, clienteId, mes, Number(s(f, 'cantidad'))); return k ? { ir: `/clientes/${clienteId}/calendario?mes=${mes}` } : { aviso: 'Ninguna idea pasó el filtro de palabras prohibidas. Prueba otra vez.' }; });

// ---------- Contenido ----------
export const guardarPublicacion = async (id: string | null, f: FormData) => conSesion(async c => {
  const redes = l(f, 'redes'), textos = Object.fromEntries(REDES.filter(r => redes.includes(r) && s(f, `texto_${r}`).trim()).map(r => [r, s(f, `texto_${r}`)])), d = deCaracas(s(f, 'fecha'), s(f, 'hora')); if (Number.isNaN(d.getTime())) throw new ErrorApp('VALIDACION', 'Falta el día o la hora.');
  const nuevo = await contenido.guardarPublicacion(c, id, { clienteId: s(f, 'clienteId'), titulo: s(f, 'titulo'), copy: s(f, 'copy'), formato: s(f, 'formato'), pilar: s(f, 'pilar'), redes, textos, primerComentario: s(f, 'primerComentario'), programadaPara: d.toISOString(), archivoId: s(f, 'archivoId') || null });
  const luego = s(f, 'luego');
  if (luego === 'revision' || luego === 'cliente') { const x = await contenido.obtener(c, nuevo); if (x.p.estado === 'borrador') { try { await contenido.cambiarEstado(c, nuevo, luego, base()); } catch (e) { if (!id && e instanceof ErrorApp) { await contenido.eliminarPublicacion(c, nuevo); } throw e; } } }
  return { ir: `/publicacion/${nuevo}` };
});
export const cambiarEstado = async (id: string, a: Estado) => conSesion(async c => contenido.cambiarEstado(c, id, a, base()));
export const anotarCambio = async (id: string, f: FormData) => conSesion(async c => { await contenido.anotarCambio(c, id, s(f, 'nota')); });
export const mover = async (id: string, cuando: string) => conSesion(c => contenido.mover(c, id, new Date(cuando)));
export const reprogramar = async (id: string, f: FormData) => conSesion(async c => { await contenido.mover(c, id, deCaracas(s(f, 'fecha'), s(f, 'hora'))); return { aviso: 'Fecha cambiada' }; });
export const eliminarPublicacion = async (id: string) => conSesion(async c => { const { c: cl } = await contenido.obtener(c, id); await contenido.eliminarPublicacion(c, id); return { ir: `/clientes/${cl.id}` }; });
export const duplicar = async (id: string, o: { formato?: string; veces?: number }) => conSesion(async c => { const xs = await contenido.duplicarPublicacion(c, id, o); if (xs.length === 1) return { ir: `/publicacion/${xs[0]}` }; const { c: cl } = await contenido.obtener(c, id); return { ir: `/clientes/${cl.id}` }; });
export const comentar = async (en: { publicacionId?: string; videoId?: string }, f: FormData) => conSesion(c => contenido.comentar(c, en, s(f, 'texto'), s(f, 'segundo') ? Math.max(0, Math.floor(Number(s(f, 'segundo')))) : null));
export const resolver = async (id: string, si: boolean) => conSesion(async c => { await contenido.resolver(c, id, si); });
export const confirmarEnvio = async (id: string, f: FormData) => conSesion(async c => { await contenido.confirmarEnvio(c, id, s(f, 'url')); return { aviso: 'Confirmada' }; });
export const reintentarEnvio = async (id: string) => conSesion(async c => { await contenido.reintentarEnvio(c, id); return { aviso: 'Lo intentamos de nuevo' }; });
export const guardarConexion = async (red: Red, f: FormData) => conSesion(async c => { await contenido.guardarConexion(c, red, s(f, 'modo'), s(f, 'url')); return { aviso: 'Conexión guardada' }; });
export const aprobarComoCliente = async (token: string, id: string) => correr(async () => { await contenido.responderCliente(token, id, { aprueba: true }); });
export const pedirCambios = async (token: string, id: string, f: FormData) => correr(async () => { await contenido.responderCliente(token, id, { aprueba: false, nota: s(f, 'nota') }); });

// ---------- Resultados, videos y cobros ----------
export const guardarMetricas = async (publicacionId: string, red: Red, f: FormData) => conSesion(async c => { await res.guardarMetricas(c, { publicacionId, red, alcance: n(f, 'alcance', 'Alcance'), guardados: n(f, 'guardados', 'Guardados'), compartidos: n(f, 'compartidos', 'Compartidos'), clics: n(f, 'clics', 'Clics'), retencion: s(f, 'retencion').trim() ? aEntero(s(f, 'retencion'), 0, 'Retención') : null }); return { aviso: 'Resultados guardados' }; });
const opciones = (f: FormData) => { const o = l(f, 'opciones'); return { sincronizar: o.includes('sincronizar'), silencios: o.includes('silencios'), vertical: o.includes('vertical'), subtitulos: o.includes('subtitulos') }; };
export const crearVideo = async (f: FormData) => conSesion(async c => ({ ir: `/videos/${await videos.crearVideo(c, { clienteId: s(f, 'clienteId'), titulo: s(f, 'titulo'), videoArchivoId: s(f, 'video'), audioArchivoId: s(f, 'audio') || null, opciones: opciones(f) })}` }));
export const reprocesar = async (id: string, f: FormData) => conSesion(c => videos.reprocesar(c, id, opciones(f)));
export const guardarTasa = async (f: FormData) => conSesion(async c => { await cobros.guardarTasa(c, aEntero(s(f, 'tasa'), 4, 'Tasa')); return { aviso: 'Tasa guardada' }; });
export const crearProforma = async (f: FormData) => conSesion(async c => ({ ir: `/cobros/${await cobros.crearProforma(c, { clienteId: s(f, 'clienteId'), concepto: s(f, 'concepto'), usdCent: aEntero(s(f, 'usd'), 2, 'Monto'), pctDivisas: Number(s(f, 'pctDivisas') || 0), exento: s(f, 'exento') === 'si', retIva: Number(s(f, 'retIva') || 0), islrCentesimas: s(f, 'islr').trim() ? aEntero(s(f, 'islr'), 2, 'Retención de ISLR') : 0, vence: s(f, 'vence') })}` }));
export const emitirFactura = async (id: string, f: FormData) => conSesion(async c => ({ ir: `/cobros/${await cobros.emitirFactura(c, id, { via: 'libre', control: s(f, 'control') })}` }));
export const notaCredito = async (id: string, f: FormData) => conSesion(async c => ({ ir: `/cobros/${await cobros.notaCredito(c, id, s(f, 'motivo'), { via: 'libre', control: s(f, 'control') })}` }));
export const registrarPago = async (documentoId: string, f: FormData) => conSesion(async c => { await cobros.registrarPago(c, { documentoId, montoCent: aEntero(s(f, 'monto'), 2, 'Monto'), fecha: s(f, 'fecha'), forma: s(f, 'forma'), referencia: s(f, 'referencia') }); return { aviso: 'Pago registrado' }; });
export const anularProforma = async (id: string) => conSesion(async c => { await cobros.anularProforma(c, id); return { aviso: 'Proforma anulada' }; });
export const guardarAgencia = async (f: FormData) => conSesion(async c => { await cobros.guardarAgencia(c, { nombre: s(f, 'nombre'), razonSocial: s(f, 'razonSocial'), rif: s(f, 'rif'), direccionFiscal: s(f, 'direccionFiscal'), especial: f.has('especial') }); return { aviso: 'Datos guardados' }; });
