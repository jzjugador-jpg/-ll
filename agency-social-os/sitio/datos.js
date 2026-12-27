// Datos inventados de la demo. Las fechas se calculan desde hoy para que siempre se vea viva.
const MODULOS = [
  ['estrategia', 'Estrategia', 'Planifica'], ['produccion', 'Producción', 'Edita'], ['difusion', 'Difusión', 'Publica'],
  ['analitica', 'Analítica', 'Mide'], ['clientes', 'Clientes y facturas', 'Cobra']];
const ESTADOS = [['borrador', 'Borrador'], ['revision', 'Revisión'], ['cliente', 'Aprobación del cliente'], ['programado', 'Programado'], ['publicado', 'Publicado']];
const FORMATOS = ['Reel', 'Carrusel', 'Imagen', 'Historia'];
const REDES = ['Instagram', 'Facebook', 'TikTok', 'LinkedIn', 'YouTube'];
const DIA = 864e5;
const hoy0 = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d; };
const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const enDias = n => { const d = hoy0(); d.setDate(d.getDate() + n); return iso(d); };

function datosIniciales() {
  const clientes = [
    { id: 'guayoyo', nombre: 'Guayoyo Lab', rubro: 'Café de especialidad', color: '#7a3b1d', claro: '#f6dcb8', dibujo: 'taza', web: 'ejemplo.com/guayoyo',
      rif: 'J-00000001-X', plan: 'Crecimiento', usd: 850, desde: 14, reten: 75, islr: 2, diasAprobacion: 1, contacto: 4, vencidas: 0,
      tono: 'Cercano y curioso. Tutea. Explica el café sin presumir.', persona: 'Mariana, 29 años. Trabaja remoto y busca un café bueno cerca de casa.',
      pilares: ['Origen', 'Preparación', 'Comunidad'], prohibidas: ['barato', 'el mejor', 'gratis'], competidores: 'Cafeterías de cadena y tostadores locales',
      oferta: 'Café en grano, talleres de barra y suscripción mensual', tags: ['CafeVenezolano', 'Guayoyo', 'CafeDeEspecialidad', 'Barismo', 'Caracas'],
      base: 5200, metas: { alcance: 90000, guardados: 1900, clics: 1500 },
      ideas: { Origen: ['De la finca a tu taza', 'Qué significa «altura» en un café', 'Conoce a quien cultiva este lote', 'Lavado o natural: cómo cambia el sabor'], 'Preparación': ['El guayoyo perfecto en 4 pasos', 'Tres errores al moler', 'Cuánta agua lleva cada taza', 'Colador de tela o papel'], Comunidad: ['La mesa de los lunes', 'Tu receta con café', 'Un taller en 30 segundos', 'La pregunta del barista'] } },
    { id: 'nacar', nombre: 'Nácar Dental', rubro: 'Clínica odontológica', color: '#0b5c74', claro: '#c9ecf2', dibujo: 'diente', web: 'ejemplo.com/nacar',
      rif: 'J-00000002-X', plan: 'Esencial', usd: 520, desde: 5, reten: 0, islr: 2, diasAprobacion: 6, contacto: 26, vencidas: 1,
      tono: 'Sereno y claro. Habla de usted. Nunca asusta.', persona: 'Luis, 41 años. Aplaza la consulta por miedo y por falta de tiempo.',
      pilares: ['Prevención', 'Confianza', 'Casos'], prohibidas: ['sin dolor', 'garantizado', '100%'], competidores: 'Consultorios de la zona',
      oferta: 'Limpieza, ortodoncia y primera consulta de evaluación', tags: ['SaludBucal', 'Odontologia', 'Ortodoncia', 'Prevencion', 'Sonrisa'],
      base: 2600, metas: { alcance: 60000, guardados: 1200, clics: 900 },
      ideas: { 'Prevención': ['Cada cuánto cambiar el cepillo', 'Hilo dental: antes o después', 'Qué mira el odontólogo primero', 'Encías que sangran: qué significa'], Confianza: ['Su primera consulta, paso a paso', 'Conozca al equipo', 'Así esterilizamos el material', 'Preguntas que todos hacen'], Casos: ['Ortodoncia en adultos', 'Volver después de años', 'Cuando duele al frío', 'Cuidados tras una limpieza'] } },
    { id: 'cayena', nombre: 'Cayena Studio', rubro: 'Moda hecha en Venezuela', color: '#b3123f', claro: '#ffd3cf', dibujo: 'vestido', web: 'ejemplo.com/cayena',
      rif: 'J-00000003-X', plan: 'Premium', usd: 1400, desde: 22, reten: 100, islr: 2, diasAprobacion: 2, contacto: 9, vencidas: 0,
      tono: 'Seguro y luminoso. Frases cortas. Celebra el oficio.', persona: 'Andrea, 34 años. Compra menos prendas y las quiere duraderas.',
      pilares: ['Oficio', 'Estilo', 'Colección'], prohibidas: ['liquidación', 'imitación', 'low cost'], competidores: 'Marcas de moda rápida',
      oferta: 'Vestidos de lino, colección cápsula y piezas a medida', tags: ['ModaVenezolana', 'HechoEnVenezuela', 'Lino', 'SlowFashion', 'Cayena'],
      base: 8600, metas: { alcance: 130000, guardados: 3300, clics: 2300 },
      ideas: { Oficio: ['Doce horas en un vestido', 'La costura que no se ve', 'Por qué trabajamos con lino', 'Manos del taller'], Estilo: ['Un vestido, tres ocasiones', 'Cómo combinar el rojo', 'Lino sin arrugas de más', 'Maleta de fin de semana'], 'Colección': ['Los colores de la cápsula', 'La pieza que abre la colección', 'Del boceto a la percha', 'Tallas pensadas para ti'] } }
  ];
  const guion = {
    guayoyo: [[.6, 3.1, 'El guayoyo no se apura'], [4.4, 7.4, 'Agua caliente, nunca hirviendo'], [8.2, 11.2, 'Quince gramos por cada taza'], [12.9, 15.9, 'Vierte en círculos y espera'], [16.7, 19.8, 'Y ahora sí, buenos días']],
    nacar: [[.5, 3.3, 'Su cepillo también caduca'], [4.8, 7.6, 'Cámbielo cada tres meses'], [8.5, 11.4, 'O antes, si se abren las cerdas'], [12.7, 15.6, 'Dos minutos, dos veces al día'], [17.0, 19.7, 'Le esperamos en consulta']],
    cayena: [[.4, 3.0, 'Este vestido tiene doce horas'], [4.0, 7.1, 'Doce horas de manos y lino'], [8.6, 11.3, 'Primero el corte, sin prisa'], [12.2, 15.4, 'Después, la costura invisible'], [16.9, 19.9, 'Lo demás lo pones tú']]
  };
  const posts = [], seed = [
    ['guayoyo', -13, 'Reel', 'Preparación', 'El secreto está en la molienda', 'publicado'], ['guayoyo', -10, 'Carrusel', 'Origen', 'Tres regiones, tres tazas', 'publicado'],
    ['guayoyo', -8, 'Imagen', 'Comunidad', 'Foto del domingo en la barra', 'publicado'], ['guayoyo', -5, 'Reel', 'Origen', 'Así huele un tostado recién hecho', 'publicado'], ['guayoyo', -3, 'Carrusel', 'Preparación', 'Guía rápida de proporciones', 'publicado'],
    ['guayoyo', 1, 'Reel', 'Preparación', 'Guayoyo en un minuto', 'programado'], ['guayoyo', 3, 'Carrusel', 'Origen', 'Cómo leer la etiqueta del café', 'cliente'], ['guayoyo', 5, 'Imagen', 'Comunidad', 'Nueva fecha del taller de barra', 'revision'], ['guayoyo', 8, 'Reel', 'Origen', 'Visita a la finca', 'borrador'], ['guayoyo', 10, 'Historia', 'Comunidad', 'El mejor café, elegido por ustedes', 'borrador'],
    ['nacar', -12, 'Carrusel', 'Prevención', 'Cinco señales para consultar', 'publicado'], ['nacar', -7, 'Imagen', 'Confianza', 'Horario de la clínica', 'publicado'], ['nacar', -4, 'Reel', 'Prevención', 'Cepillarse bien en dos minutos', 'publicado'],
    ['nacar', 2, 'Carrusel', 'Confianza', 'Qué llevar a su primera cita', 'cliente'], ['nacar', 4, 'Reel', 'Casos', 'Alineadores: dudas frecuentes', 'cliente'], ['nacar', 9, 'Imagen', 'Prevención', 'Recordatorio de limpieza', 'borrador'],
    ['cayena', -13, 'Reel', 'Oficio', 'Del rollo de lino al maniquí', 'publicado'], ['cayena', -9, 'Carrusel', 'Estilo', 'Cinco maneras de llevar el vestido', 'publicado'], ['cayena', -6, 'Imagen', 'Colección', 'Primer vistazo a la cápsula', 'publicado'], ['cayena', -2, 'Reel', 'Estilo', 'De la oficina a la cena', 'publicado'],
    ['cayena', 1, 'Carrusel', 'Colección', 'Los cuatro tonos de la cápsula', 'programado'], ['cayena', 2, 'Reel', 'Oficio', 'Un día en el taller', 'programado'], ['cayena', 6, 'Imagen', 'Estilo', 'El rojo de siempre', 'revision'], ['cayena', 11, 'Reel', 'Colección', 'La cápsula en movimiento', 'borrador']];
  const copys = {
    guayoyo: 'Hoy te contamos algo que cambia tu taza. Pruébalo mañana en casa y dinos cómo quedó. Si te gusta, guárdalo para la próxima cafetera.',
    nacar: 'Un hábito pequeño evita visitas largas. Revise estos puntos con calma y escríbanos si tiene dudas. Guarde esta publicación para recordarlo.',
    cayena: 'Hecho aquí, puntada a puntada. Míralo de cerca y encuentra tu manera de llevarlo. Guárdalo para tu próximo plan.' };
  seed.forEach(([c, d, formato, pilar, titulo, estado], i) => posts.push({ id: 'p' + (i + 1), c, fecha: enDias(d), hora: ['18:00', '12:00', '20:00'][i % 3], formato, pilar, titulo, estado, copy: copys[c],
    redes: formato === 'Reel' ? ['Instagram', 'TikTok', 'YouTube'] : c === 'nacar' ? ['Instagram', 'Facebook'] : ['Instagram', 'Facebook', 'LinkedIn'], primer: '', envios: {}, nota: '', m: estado === 'publicado' ? metricas(clientes.find(x => x.id === c), formato, i + 7) : null }));
  const semanas = {};
  clientes.forEach((c, k) => { const r = Logica.azar(k + 5), t = c.id === 'nacar' ? -.02 : .045; semanas[c.id] = Array.from({ length: 12 }, (_, i) => Math.round(c.base * 4 * (.62 + r() * .22) * (1 + t * i))); });
  return {
    v: 1, cliente: 'guayoyo', clientes, posts, semanas, guion, copys,
    video: Object.fromEntries(clientes.map((c, i) => [c.id, { desfase: [1840, -730, 1260][i], ruido: .25, semilla: 11 + i, sync: null, corte: false, subs: false, vertical: false, version: 1, coment: [{ t: [14, 9, 6][i], txt: ['Subir un poco el volumen aquí', 'Mostrar el cepillo más cerca', 'Este plano va más lento'][i], ok: false }] }])),
    adaptadores: { Instagram: 'agregadora', Facebook: 'agregadora', TikTok: 'nativa', LinkedIn: 'webhook', YouTube: 'agregadora' },
    correos: [], imprenta: 'digital', tasa: 400, esSPE: true,
    docs: [
      { id: 'd1', tipo: 'Factura', num: 'F-0001', control: '00-000101', via: 'Forma libre', c: 'cayena', concepto: 'Plan Premium, mes anterior', fecha: enDias(-24), vence: enDias(-9), usd: 1400, tasa: 392.5, exento: false, estado: 'cobrada', calc: Logica.calcularDocumento({ usdCent: 140000, tasa: 392.5, exento: false, pctDivisas: 40, esSPE: true, retIva: 100, islr: 2 }) },
      { id: 'd2', tipo: 'Factura', num: 'F-0002', control: '00-000102', via: 'Forma libre', c: 'nacar', concepto: 'Plan Esencial, mes anterior', fecha: enDias(-23), vence: enDias(-8), usd: 520, tasa: 393.1, exento: false, estado: 'pendiente', calc: Logica.calcularDocumento({ usdCent: 52000, tasa: 393.1, exento: false, pctDivisas: 0, esSPE: true, retIva: 0, islr: 2 }) }
    ],
    minutas: { guayoyo: [[enDias(-4), 'Quieren un taller al mes. Piden más video corto.']], nacar: [[enDias(-26), 'La administración cambió de correo. Falta confirmar el nuevo.']], cayena: [[enDias(-9), 'Aprobada la sesión de fotos de la cápsula.']] },
    eventos: [
      { h: Date.now() - 36e5, de: 'difusion', a: 'analitica', txt: 'Guía rápida de proporciones ya tiene métricas', c: 'guayoyo' },
      { h: Date.now() - 2 * 36e5, de: 'estrategia', a: 'clientes', txt: 'Correo a Nácar Dental: dos piezas esperan su aprobación', c: 'nacar' },
      { h: Date.now() - 26 * 36e5, de: 'clientes', a: 'estrategia', txt: 'Factura F-0002 vencida; baja la salud de Nácar Dental', c: 'nacar' }],
    hechos: {}
  };
}
function metricas(c, formato, semilla) {
  const r = Logica.azar(semilla * 97 + c.base), k = { Reel: 1.75, Carrusel: 1.1, Imagen: .6, Historia: .45 }[formato];
  const alcance = Math.round(c.base * k * (.8 + r() * .4));
  return { alcance, guardados: Math.round(alcance * ({ Carrusel: .034, Reel: .019 }[formato] || .01) * (.85 + r() * .3)), clics: Math.round(alcance * (.011 + r() * .008)), compartidos: Math.round(alcance * (formato === 'Reel' ? .021 : .009)), retencion: formato === 'Reel' ? Math.round(38 + r() * 22) : null };
}
