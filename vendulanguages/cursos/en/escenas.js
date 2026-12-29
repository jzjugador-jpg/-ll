/* Las explicaciones del inglés, para mover con el dedo (mecánicas en js/teatro.js). La llave es el título de la explicación en guion.js.
   Cada una es UNA comparación; lo que se mueve es la comparación misma. */
const ESCENAS = {
  '«I» no se puede quitar': { m: 'puente', q: 'dot', c: 'Una frase es <em>un puente de tablas</em>. A ver si aguanta sin la primera.', fin: 'En inglés no se saca ninguna tabla.', r: [
    { w: [['Yo', 'p'], ['soy', 'v'], ['Dot', 'n']], quita: 0, n: 'En español, «yo» sobra. El puente se junta solo.' },
    { w: [['I', 'p'], ["'m", 'v'], ['Dot', 'n']], quita: 0, cae: 1, n: 'Sin «I», al agua.', d: oral("I'm Dot.", 'Soy Dot.', 'dot'), fin: 'Con «I», Dot pasa.' }] },
  '«A», «the» o nada': { m: 'toca', c: '¿Lleva «a»? <em>Cuéntalo con los dedos.</em>', fin: 'Se cuenta: «a». Se derrama: nada. Hay uno solo: «the».', it: [
    { i: 'key', ef: 'cuenta', et: 'a key', d: oral('a key', 'una llave'), n: 'Una, dos, tres llaves. Se cuenta: lleva «a».' },
    { i: 'coffee', ef: 'derrama', et: 'coffee', d: oral('coffee', 'café'), n: 'Intenta contar eso. No lleva nada.' },
    { i: 'sun', ef: 'unico', et: 'the sun', d: oral('the sun', 'el sol'), n: 'Hay uno solo y todos saben cuál: «the».' }] },
  'Dos maneras de preguntar un nombre': { m: 'prueba', q: 'dot', c: 'Una pregunta puede <em>tocar el timbre</em> o <em>tumbar la puerta</em>.', b: [
    { d: oral('Who are you?', '¿Quién eres?'), ef: 'susto', n: 'Sonaste a policía. Dot ya esconde las propinas.' },
    { d: oral("What's your name?", '¿Cómo te llamas?'), ef: 'bien', r: oral("I'm Dot.", 'Soy Dot.', 'dot'), n: 'Literal: «¿cuál es tu nombre?». Este es el timbre.' }] },
  '«I’m from…»': { m: 'suelta', c: '<em>Donde caes, de ahí eres.</em>', hz: 'Déjate caer en cada lugar.', o: { i: 'yo' }, fin: 'Cambia el lugar. «I’m from» no se mueve.', z: [
    { i: 'p_texas', et: 'Texas', d: oral("I'm from Texas.", 'Soy de Texas.') }, { i: 'p_alaska', et: 'Alaska', d: oral("I'm from Alaska.", 'Soy de Alaska.') }] },
  'Preguntar es cambiar el orden': { m: 'tren', q: 'walt', c: 'Afirmar y preguntar son <em>el mismo carro con otro chofer</em>.', r: [
    { w: [['You', 'p'], ['from Texas', 'n']], s: ['are', 'v'], de: 1, antes: oral("You're from Texas.", 'Eres de Texas.'), hz: 'Pasa «are» al volante: delante de todo.', mal: 'Ahí va de pasajero. El volante está delante.',
      si: { 0: { w: [['Are', 'v'], ['you', 'p'], ['from Texas?', 'n']], d: oral('Are you from Texas?', '¿Eres de Texas?'), n: 'Si maneja «you», afirmas. Si maneja «are», preguntas.' } } }] },
  'El «from» se queda al final': { m: 'tren', q: 'dot', c: 'En español «de» es la locomotora. En inglés «from» es <em>el último vagón</em>.', r: [
    { w: [['Where', 'q'], ['are you', 'v']], s: ['from?', 'x'], mal: 'Eso es español con sombrero. «From» va de último.', si: { 2: { d: oral('Where are you from?', '¿De dónde eres?'), n: 'Literal: «¿dónde eres de?». Suena raro, y es así.' } } }] },
  'Pedir: quiero + cosa + por favor': { m: 'prueba', q: 'dot', c: 'El «please» es <em>la moneda de la máquina</em>. Sin moneda, no baja el café.', b: [
    { d: oral('I want coffee.', 'Quiero café.'), ef: 'bravo', n: 'Sin «please» sonó a orden. No baja nada.' }, { d: oral('I want coffee, please.', 'Quiero café, por favor.'), ef: 'bien:coffee', n: 'Moneda adentro, café afuera.' }] },
  'El «do» de las preguntas': { m: 'tren', q: 'june', con: 'bell', c: '«Do» es <em>el timbre</em>: no dice nada, solo avisa que viene una pregunta.', r: [
    { w: [['you', 'p'], ['want', 'v'], ['coffee?', 'n']], s: ['Do', 'x'], antes: oral('You want coffee.', 'Quieres café.'), mal: 'El timbre se toca antes de entrar. Va delante.', si: { 0: { d: oral('Do you want coffee?', '¿Quieres café?'), n: 'No lo traduzcas. ¿Tú traduces los timbres?' } } }] },
  'Tus tres herramientas': { m: 'mando', c: 'Ya tienes <em>un control remoto con tres botones</em>. Úsalo.', fin: 'Tres botones. Lo demás es cambiar la cosa.', h: [
    { t: "I'm…", co: 'v', cosas: [{ i: 'sun', ve: 'yo_sun', lu: 'f_dia', d: oral("I'm the sun.", 'Soy el sol.') }, { i: 'key', ve: 'yo_key', d: oral("I'm a key.", 'Soy una llave.') }] },
    { t: "I'm from…", co: 'x', cosas: [{ i: 'p_texas', lu: 'p_texas', d: oral("I'm from Texas.", 'Soy de Texas.') }, { i: 'p_alaska', lu: 'p_alaska', d: oral("I'm from Alaska.", 'Soy de Alaska.') }] },
    { t: 'I want…', co: 'n', cosas: [{ i: 'apple', tr: 'apple', d: oral('I want an apple, please.', 'Quiero una manzana, por favor.') }, { i: 'coffee', tr: 'coffee', d: oral('I want coffee, please.', 'Quiero café, por favor.') }] }] },
  '«It’s» + número + «o’clock»': { m: 'puente', q: 'otis', c: '«It» es <em>un maniquí de vitrina</em>: no es nadie, pero llena el puesto.', r: [
    { w: [['It', 'p'], ["'s", 'v'], ['three', 'n'], ["o'clock", 'x']], falta: 0, n0: '¿Quién «son las tres»? Nadie. Pero falta una tabla.', d: oral("It's three o'clock.", 'Son las tres.'), fin: 'El maniquí no dice nada. Solo tapa el hueco.' }] },
  'De la respuesta a la pregunta': { m: 'tren', q: 'otis', c: 'Otra vez el <em>cambio de chofer</em>: ahora «is» le quita el volante a «it».', r: [
    { w: [['What time', 'q'], ['it?', 'p']], s: ['is', 'v'], de: 2, mal: 'Ahí no. Siéntalo delante de «it».', si: { 1: { d: oral('What time is it?', '¿Qué hora es?'), n: '«It is» contesta. «Is it» pregunta.' } } }] },
  '«There’s a…» = hay': { m: 'linterna', c: '«There’s a…» es <em>una linterna</em>: lo que alumbras, lo hay.', fin: 'Tres palabras que se dicen como una: «there’s a».', it: [
    { i: 'window', x: 24, y: 30, d: oral("There's a window.", 'Hay una ventana.') }, { i: 'fish', x: 72, y: 42, d: oral("There's a fish.", 'Hay un pez.'), n: 'Con maletín. Mejor no preguntar.' }, { i: 'lampara', x: 36, y: 76, d: oral("There's a lamp.", 'Hay una lámpara.') }] },
  'Cambias «a» por «no»': { m: 'palanca', i: 'bed', c: '«A» y «no» son <em>las dos posiciones de una palanca</em>.', fin: '«A» la pone. «No» la quita. Lo demás no se toca.', a: { d: oral("There's a bed.", 'Hay una cama.') }, b: { d: oral("There's no bed.", 'No hay cama.'), n_: 'Se fue por el piso.' } },
  'El español dice «en» para todo': { m: 'suelta', sitio: 'cuarto', mueble: ['bed', 'suitcase'], c: '«En» es el barrio. <em>«In», «on» y «under» son la dirección exacta.</em>', hz: 'Lleva el sombrero a los tres sitios.', o: { i: 'hat' }, z: [
    { x: 81, y: 73, et: 'in', d: oral('in the suitcase', 'en la maleta'), n: 'Está dentro: «in».' }, { x: 34, y: 43, et: 'on', d: oral('on the bed', 'en la cama'), n: 'Está encima, tocando: «on».' }, { x: 34, y: 84, et: 'under', d: oral('under the bed', 'debajo de la cama'), n: 'Con las pelusas: «under».' }] },
  'El color va delante': { m: 'tren', ver: { i: 'abrigo', ef: 'gris' }, c: 'En inglés <em>primero se abre la pintura</em> y después se nombra la cosa.', r: [
    { w: [['a', 'x'], ['coat', 'n']], s: ['yellow', 'v'], mal: 'La pintura cayó al piso. Va delante de «coat».', si: { 1: { d: oral('a yellow coat', 'un abrigo amarillo'), n: 'Primero «amarillo» y luego «abrigo». Siempre.' } } }] },
  'El «su» se parte en dos': { m: 'suelta', c: 'El abrigo es el mismo. <em>Lo que cambia es quién tiene frío.</em>', hz: 'Dáselo a cada uno.', o: { i: 'abrigo' }, fin: 'Mira al dueño, no a la cosa.', z: [
    { i: 'otis', et: 'his', d: oral("It's his coat.", 'Es su abrigo, de él.') }, { i: 'vera', et: 'her', d: oral("It's her coat.", 'Es su abrigo, de ella.') }, { i: 'yo', et: 'my', d: oral("It's my coat.", 'Es mi abrigo.') }] },
  '«Whose» ya trae el «de»': { m: 'tren', ver: { i: 'caniche' }, con: 'suitcase', c: '«Whose» es <em>el perro sabueso</em>: va delante, buscando al dueño.', r: [
    { w: [['is', 'v'], ['this?', 'n']], s: ['Whose', 'q'], mal: 'El sabueso no va de último. Ponlo delante.', si: { 0: { d: oral('Whose is this?', '¿De quién es esto?'), n: '«De quién», todo en una palabra.' } } }] },
  'Tus herramientas nuevas': { m: 'mando', c: '<em>Tres botones nuevos</em> para el control remoto.', fin: 'Con estos tres resolviste el motel entero.', h: [
    { t: "It's…", co: 'v', cosas: [{ i: 'moon', lu: 'f_noche', d: oral("It's nine o'clock.", 'Son las nueve.') }, { i: 'sun', lu: 'f_dia', d: oral("It's twelve o'clock.", 'Son las doce.') }] },
    { t: "There's a…", co: 'x', cosas: [{ i: 'key', tr: 'key', d: oral("There's a key.", 'Hay una llave.') }, { i: 'fish', tr: 'fish', d: oral("There's a fish.", 'Hay un pez.') }] },
    { t: "It's my…", co: 'n', cosas: [{ i: 'hat', ve: 'yo_hat', d: oral("It's my hat.", 'Es mi sombrero.') }, { i: 'suitcase', tr: 'suitcase', d: oral("It's my suitcase.", 'Es mi maleta.') }] }] }
};
if (typeof module !== 'undefined') module.exports = { ESCENAS };
