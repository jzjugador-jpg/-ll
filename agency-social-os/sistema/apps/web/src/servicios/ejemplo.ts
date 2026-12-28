import { randomUUID } from 'node:crypto';
import { eq, sql } from 'drizzle-orm';
import { enSistema, siguienteNumero, tablas as t } from '@aso/db';
import { calcularDocumento, digitoRif, ErrorApp, type Estado, type Red } from '@aso/shared';
import { deCaracas, hoy, sumarDias } from '../lib/formato.ts';
import { abrirSesion, cifrar, nuevoToken } from './acceso.ts';
import { anotar } from './contexto.ts';

/** Agencia inventada para conocer el sistema. Solo existe si EJEMPLO=si, que activa probar.sh; no debe encenderse con clientes reales. */
export const hayEjemplo = () => process.env.EJEMPLO === 'si';
const CORREO = 'ejemplo@agencia.example';
export const esEjemplo = (email: string) => email === CORREO;
const rif = (n: string) => `J-${n}-${digitoRif('J', n)}`;

type Pieza = [dia: number, hora: string, estado: Estado, formato: string, pilar: number, titulo: string, copy: string, medidas?: [alcance: number, guardados: number, compartidos: number, clics: number]];
const CLIENTES: { datos: Omit<typeof t.clientes.$inferInsert, 'workspaceId'>; metas: [number, number, number]; nota: [number, string]; piezas: Pieza[] }[] = [
  {
    datos: { nombre: 'Panadería La Espiga', rubro: 'Panadería', color: '#9a4a12', web: 'https://laespiga.example', contactoNombre: 'Marta', plan: 'Crecimiento', mensualCent: 45_000, diaCobro: 1, retIva: 0, islrCentesimas: 0, redes: ['Instagram', 'Facebook'], razonSocial: 'Panadería La Espiga C.A.', rif: rif('99999991'), direccionFiscal: 'Calle Ejemplo 1, Caracas', tono: 'Cercano y con humor', persona: 'Familias que desayunan en casa', oferta: 'Pan de masa madre, cachitos y tortas por encargo', pilares: ['Recetas', 'Promociones', 'Detrás del mostrador'], prohibidas: ['barato', 'el mejor del mundo'], etiquetas: ['pan', 'masamadre', 'caracas'] },
    metas: [20_000, 500, 200], nota: [-3, 'Reunión con Marta: quiere mover más las tortas por encargo. Quedamos en dos reels por semana.'],
    piezas: [
      [-20, '09:00', 'publicada', 'Reel', 0, 'Cómo hacemos la masa madre', 'Tres ingredientes y mucha paciencia. Mira cómo nace nuestro pan de cada mañana.', [8200, 310, 96, 74]],
      [-14, '12:00', 'publicada', 'Imagen', 1, 'Martes de cachitos', 'Hoy, llevas cuatro y pagas tres. Hasta agotar la bandeja.', [2900, 24, 11, 38]],
      [-9, '18:00', 'publicada', 'Carrusel', 0, '5 rellenos para tus arepas', 'Guárdalo para el desayuno del sábado.', [6100, 402, 120, 41]],
      [-4, '09:00', 'publicada', 'Reel', 2, 'Las 4 de la mañana en la panadería', 'Mientras duermes, José ya encendió el horno.', [9700, 188, 143, 66]],
      [0, '08:00', 'programada', 'Imagen', 1, 'Pan caliente desde las 6', 'Ya salió la primera bandeja. ¿Te guardamos uno?'],
      [1, '09:00', 'programada', 'Reel', 0, 'Un golfeado paso a paso', 'Papelón, queso y una vuelta más. Así los hacemos.'],
      [3, '12:00', 'cliente', 'Carrusel', 1, 'Tortas por encargo: elige la tuya', 'Cuatro sabores, listos en 48 horas. Escríbenos por mensaje.'],
      [5, '18:00', 'revision', 'Imagen', 2, 'Conoce a José, nuestro panadero', 'Doce años amasando y todavía prueba el primer pan de cada día.'],
      [8, '09:00', 'borrador', 'Reel', 0, 'Qué hacer con el pan de ayer', '']
    ]
  },
  {
    datos: { nombre: 'Óptica Mirador', rubro: 'Salud visual', color: '#0e5c78', web: 'https://opticamirador.example', contactoNombre: 'Luis', plan: 'Esencial', mensualCent: 30_000, diaCobro: 1, retIva: 0, islrCentesimas: 0, redes: ['Instagram'], razonSocial: 'Óptica Mirador C.A.', rif: rif('99999992'), direccionFiscal: 'Av. Ejemplo 2, Valencia', tono: 'Claro y tranquilo', persona: 'Adultos que trabajan frente a una pantalla', oferta: 'Exámenes de la vista y monturas', pilares: ['Consejos', 'Monturas', 'Clientes'], prohibidas: ['cura', 'garantizado'], etiquetas: ['optica', 'lentes'] },
    metas: [15_000, 300, 120], nota: [-26, 'Luis pide ver el contenido con más tiempo.'],
    piezas: [
      [-16, '10:00', 'publicada', 'Imagen', 1, 'Tres monturas para caras redondas', 'Pruébatelas sin compromiso en la tienda.', [1800, 35, 9, 14]],
      [-10, '17:00', 'publicada', 'Carrusel', 0, 'La regla 20-20-20', 'Cada 20 minutos, mira algo lejano durante 20 segundos.', [3400, 160, 58, 12]],
      [-5, '10:00', 'publicada', 'Reel', 2, 'La primera vez de Ana con lentes', 'Su reacción lo dice todo.', [5200, 71, 66, 25]],
      [2, '10:00', 'cliente', 'Imagen', 0, '¿Cada cuánto revisar tu vista?', 'Una vez al año es un buen punto de partida.'],
      [6, '17:00', 'borrador', 'Carrusel', 1, 'Guía rápida para elegir montura', 'Mide, prueba y compara con esta guía.']
    ]
  },
  {
    datos: { nombre: 'Gimnasio Norte', rubro: 'Gimnasio', color: '#8f1d4b', web: 'https://gimnasionorte.example', contactoNombre: 'Carla', plan: 'Premium', mensualCent: 60_000, diaCobro: 1, retIva: 0, islrCentesimas: 0, redes: ['Instagram', 'TikTok'], razonSocial: 'Gimnasio Norte C.A.', rif: rif('99999993'), direccionFiscal: 'Calle Ejemplo 3, Maracaibo', tono: 'Directo y motivador', persona: 'Personas que empiezan desde cero', oferta: 'Clases grupales y plan de inicio', pilares: ['Rutinas', 'Historias', 'Clases'], prohibidas: ['milagro'], etiquetas: ['gimnasio', 'rutina'] },
    metas: [25_000, 600, 250], nota: [-6, 'Carla aprobó la campaña de enero para gente que empieza.'],
    piezas: [
      [-18, '06:30', 'publicada', 'Reel', 0, 'Rutina de 10 minutos en casa', 'Sin equipos y sin excusas. Guárdala para mañana.', [12_400, 520, 210, 95]],
      [-11, '19:00', 'publicada', 'Imagen', 2, 'Nuevo horario de spinning', 'Ahora también a las 7 de la noche.', [3100, 41, 17, 52]],
      [-6, '06:30', 'publicada', 'Reel', 1, 'Pedro empezó hace seis meses', 'Hoy corre cinco kilómetros. Esta es su historia.', [8900, 133, 175, 61]],
      [2, '06:30', 'programada', 'Reel', 0, 'Sentadillas: el error más común', 'Rodillas y espalda: mira la diferencia.'],
      [4, '19:00', 'revision', 'Carrusel', 2, '¿Qué clase va contigo?', 'Responde tres preguntas y elige la tuya.']
    ]
  }
];

export async function abrirEjemplo() {
  if (!hayEjemplo()) throw new ErrorApp('NO_ENCONTRADO', 'La agencia de ejemplo no está disponible aquí.');
  const clave = await cifrar(randomUUID() + randomUUID()); // nadie la conoce: solo se entra con el botón
  return enSistema(async tx => {
    await tx.execute(sql`select pg_advisory_xact_lock(724002)`);
    const [ya] = await tx.select({ u: t.usuarios.id, w: t.miembros.workspaceId }).from(t.usuarios).innerJoin(t.miembros, eq(t.miembros.usuarioId, t.usuarios.id)).where(eq(t.usuarios.email, CORREO));
    if (ya) return abrirSesion(tx, ya.u, ya.w);
    const [a] = await tx.insert(t.agencias).values({ nombre: 'Agencia de ejemplo', razonSocial: 'Agencia de Ejemplo C.A.', rif: rif('99999990'), direccionFiscal: 'Calle Ejemplo 0, Caracas', calendarioToken: nuevoToken() }).returning();
    const [u] = await tx.insert(t.usuarios).values({ email: CORREO, nombre: 'Visitante', clave }).returning(), workspaceId = a!.id, h = hoy(), tasa = 4_000_000;
    await tx.insert(t.miembros).values({ workspaceId, usuarioId: u!.id, rol: 'dueno' });
    await tx.insert(t.tasas).values({ workspaceId, fecha: h, valor: tasa });
    for (const [n, c] of CLIENTES.entries()) {
      const [cl] = await tx.insert(t.clientes).values({ ...c.datos, workspaceId }).returning(), clienteId = cl!.id, redes = c.datos.redes as Red[];
      for (const periodo of new Set([h.slice(0, 7), sumarDias(h, -20).slice(0, 7)])) await tx.insert(t.metas).values({ workspaceId, clienteId, periodo, alcance: c.metas[0], guardados: c.metas[1], clics: c.metas[2] });
      await tx.insert(t.minutas).values({ workspaceId, clienteId, texto: c.nota[1], autor: 'Visitante', creado: deCaracas(sumarDias(h, c.nota[0]), '10:00') });
      for (const [d, hora, estado, formato, pilar, titulo, copy, m] of c.piezas) {
        // La de hoy ya salió a la cola: muestra cómo se confirma una publicación hecha a mano.
        const para = d === 0 ? new Date(Date.now() - 3600_000) : deCaracas(sumarDias(h, d), hora), visto = ['cliente', 'programada', 'publicada'].includes(estado), dias = (x: number) => new Date(Math.min(para.getTime(), Date.now()) - x * 864e5);
        const [p] = await tx.insert(t.publicaciones).values({ workspaceId, clienteId, titulo, copy, formato, pilar: c.datos.pilares![pilar]!, redes, programadaPara: para, estado, enviadaCliente: visto ? dias(n === 1 ? 7 : 3) : null, aprobada: visto && estado !== 'cliente' ? dias(2) : null, publicada: estado === 'publicada' ? para : null, creado: dias(8) }).returning();
        if (estado === 'publicada' || d === 0) await tx.insert(t.envios).values(redes.map(red => ({ workspaceId, publicacionId: p!.id, red, estado: d === 0 ? 'por_confirmar' as const : 'enviado' as const, actualizado: para })));
        if (m) await tx.insert(t.metricas).values({ workspaceId, publicacionId: p!.id, red: redes[0]!, alcance: m[0], guardados: m[1], compartidos: m[2], clics: m[3], retencion: formato === 'Reel' ? 46 : null });
        if (titulo.startsWith('Conoce a José')) await tx.insert(t.comentarios).values({ workspaceId, publicacionId: p!.id, de: 'equipo', autor: 'Visitante', texto: '¿Usamos la foto con el horno de fondo?' });
      }
      // Una pagada, una por vencer y una vencida, para ver los tres casos.
      const emitida = sumarDias(h, n === 1 ? -20 : -4), vence = sumarDias(h, n === 1 ? -5 : 6), usdCent = c.datos.mensualCent;
      const totales = calcularDocumento({ usdCent, tasa, exento: false, pctDivisas: 0, agenciaEspecial: false, retIva: 0, islrCentesimas: 0 });
      const [doc] = await tx.insert(t.documentos).values({ workspaceId, clienteId, tipo: 'proforma', numero: await siguienteNumero(tx, workspaceId, 'PF'), receptor: { nombre: cl!.razonSocial, rif: cl!.rif, direccion: cl!.direccionFiscal }, concepto: `Manejo de redes, plan ${cl!.plan}`, usdCent, tasa, exento: false, pctDivisas: 0, totales, fecha: emitida, vence, estado: n === 0 ? 'pagado' : 'pendiente' }).returning();
      if (n === 0) await tx.insert(t.pagos).values({ workspaceId, documentoId: doc!.id, montoCent: totales.neto, forma: 'bolivares', fecha: sumarDias(h, -2), referencia: 'Ejemplo 0001' });
    }
    await anotar(tx, { workspaceId, usuarioId: u!.id, nombre: 'Visitante' }, 'Creó la agencia de ejemplo', 'agencia', workspaceId);
    return abrirSesion(tx, u!.id, workspaceId);
  });
}
