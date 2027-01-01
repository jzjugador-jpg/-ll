/* Todo lo que se dice. Cada frase: quién la dice y qué dice. {a} {b} {n}… se cambian por números en letras.
   Después de tocar este archivo: python3 ../herramientas/mate_voces.py CARPETA_KOKORO */
const LETRAS = (() => { const u = 'cero uno dos tres cuatro cinco seis siete ocho nueve diez once doce trece catorce quince dieciséis diecisiete dieciocho diecinueve veinte veintiuno veintidós veintitrés veinticuatro veinticinco veintiséis veintisiete veintiocho veintinueve'.split(' '), d = ' . . treinta cuarenta cincuenta sesenta setenta ochenta noventa'.split(' '); return n => n === 100 ? 'cien' : n < 30 ? u[n] : d[n / 10 | 0] + (n % 10 ? ' y ' + u[n % 10] : ''); })();
/* los números con que se juega: la primera vez, el primero de cada lista; después, al azar */
const NUMEROS = {
  junta: [[8, 5], [8, 4], [8, 6], [8, 7]],
  falta: [[7, 6], [9, 4], [8, 5], [6, 7], [7, 5]],
  pide: [['iguana', [14, 12, 17]], ['tortuga', [32, 23, 25]], ['cangreja', [20, 30, 40]]],
  lleva: [[18, 15], [17, 16], [19, 14], [16, 18]],
  solo: [[27, 16], [28, 14], [25, 17], [36, 18], [29, 13]]
};
const FRASES = {
  hambre: ['buche', '¡Qué hambre! Tengo el pico vacío.'],
  dale: ['yuli', 'Dale mangos con el dedo. Vamos a contarlos.'],
  lleno: ['yuli', '¡Diez! Ya no le cabe ni uno más.'],
  caja: ['buche', 'Diez mangos hacen una caja.'],
  diez: ['yuli', 'Una caja y cero sueltos: así se escribe diez.'],
  junta: ['yuli', 'Buche ya tiene {a}. Llegan {b} más.'],
  otra: ['buche', '¡Me llené! Sale otra caja.'],
  sobran: ['yuli', 'Una caja, y quedan {n} sueltos.'],
  falta: ['yuli', 'Tiene {a}. ¿Cuántos faltan para llenarle el pico?'],
  hueco: ['yuli', 'Todavía quedan huecos. Mira cuáles.'],
  nocabe: ['yuli', 'No caben todos. Mira los que sobran.'],
  total: ['yuli', 'Mira: una caja y los sueltos. ¿Cuántos mangos hay?'],
  cuenta: ['yuli', 'Vamos a contarlos: la caja tiene diez.'],
  vende: ['yuli', 'Llegó gente al puesto. Arma lo que piden.'],
  toma: ['yuli', 'Cajas de este lado, sueltos del otro.'],
  hizocaja: ['yuli', 'Diez sueltos: se vuelven una caja.'],
  gracias_iguana: ['iguana', '¡Eso mismo! Para mí y para mi sombrero.'],
  gracias_tortuga: ['tortuga', 'Gracias. Llego a mi casa el martes.'],
  gracias_cangreja: ['cangreja', '¡Perfecto! Me los llevo de ladito.'],
  grande: ['yuli', 'Este es grande: {a} más {b}. Primero, los sueltos.'],
  llevo: ['yuli', 'La caja nueva se va con las cajas. Eso es llevar una.'],
  quedan: ['yuli', 'Los sueltos que quedan se escriben aquí.'],
  cajas: ['yuli', '¿Cuántas cajas hay ahora?'],
  cuentacajas: ['yuli', 'Cuenta también la que llevamos.'],
  solo: ['yuli', 'Ahora tú: {a} más {b}. ¿Por dónde empiezas?'],
  primero: ['yuli', 'Primero los sueltos, por si sale una caja nueva.'],
  donde: ['yuli', 'Salió una caja. ¿En qué lado va?'],
  aquino: ['yuli', 'Ahí van los sueltos. Esto es una caja.'],
  cuantos: ['yuli', '¿Cuántos sueltos quedaron?'],
  misma: ['yuli', '¡Lo hiciste! {n}.'],
  ycajas: ['buche', '¿Y si me como las cajas?'],
  cadauna: ['yuli', 'Cada caja es diez. ¡Cuenta!'],
  cien: ['buche', '¡Cien! Ahora sí me llené.'],
  fin: ['yuli', 'Diez sueltos, una caja. Ya sabes llevar.']
};
const PIDE = n => `Dame ${LETRAS(n)} mangos.`, PEDI = n => `Yo pedí ${LETRAS(n)}.`, mayus = t => t[0].toUpperCase() + t.slice(1);
/* cómo se cuenta en voz alta: «uno» solo se entiende mal en la grabación */
const NUMERO = n => n === 1 ? 'Y uno.' : mayus(LETRAS(n)) + '.';
/* la lista completa, para grabarla */
const TODAS = () => {
  const L = [], f = (k, o = {}) => { const [q, t] = FRASES[k]; L.push([q, t.replace(/\{(\w)\}/g, (_, x) => o[x])]); };
  for (let i = 0; i <= 100; i++) L.push(['yuli', NUMERO(i)]); L.push(['yuli', 'Y una.']);
  Object.keys(FRASES).filter(k => !/\{/.test(FRASES[k][1])).forEach(k => f(k));
  NUMEROS.junta.forEach(([a, b]) => { f('junta', { a: LETRAS(a), b: LETRAS(b) }); }); for (let n = 2; n < 10; n++) f('sobran', { n: LETRAS(n) });
  NUMEROS.falta.forEach(([a, b]) => { f('falta', { a: LETRAS(a) }); });
  NUMEROS.pide.forEach(([q, N]) => N.forEach(n => L.push([q, PIDE(n)], [q, PEDI(n)])));
  NUMEROS.lleva.forEach(([a, b]) => f('grande', { a: LETRAS(a), b: LETRAS(b) })); NUMEROS.solo.forEach(([a, b]) => { f('solo', { a: LETRAS(a), b: LETRAS(b) }); f('misma', { n: mayus(LETRAS(a + b)) }); });
  return [...new Map(L.map(x => [x.join('|'), x])).values()];
};
if (typeof process !== 'undefined' && process.argv?.[2] === 'lista') console.log(JSON.stringify(TODAS()));
