/* ── EL ESPAÑOL: las cartas, las frases que se pueden formar y lo que contesta la gente ──
   La interfaz está en inglés: aquí el campo «es» guarda el significado en inglés. Cada nombre lleva su artículo (g: un / una).
   Este archivo lo usa también herramientas/lineas.js para saber qué voces hay que grabar. */
const CURSO = {
  id: 'es', ui: 'en', voz: 'es-419', llave: 'vendulanguages-es-1', hola: 'Hola', saludo: '¡Hola, mi amor!', pregunta: '¿Qué quieres?', profes: ['chela', 'marisol'], guia: 'chela', base: 'arepera', modales: 'chela', poster: 'cartel', prensa: 'press', rueda: 'arepita',
  lema: 'Spanish from zero, inside an absurd Venezuelan mystery.', camino: 'The road goes on', primeros: ['nelson', 'chela'], caja: 'Chela pulls out the lost and found. Something in there is moving.',
  cuenta: ['LA CUENTA', 'MESA', 'HORA', 'NOMBRE'], mesa: 7, antes: '11:59 AM', hora: '12:00 PM', etiqueta: ['HOLA', 'Soy'], liga: 'de', garra: ['Quiero', 'por favor'], hay: 'Hay', preps: [['in', 'en'], ['on', 'encima de'], ['under', 'debajo de']],
  norma: t => t.replace(/\b(\d+)(:00)?\b/g, (m, n) => NUMS[+n] || m).replace(/\bchigüire\b/g, 'chiguire')
};
const NUMS = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'], NUMES = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const VAR = {
  chiguire:  { t: 'un chigüire', es: 'a capybara', la: 'el chigüire', nom: 'Simón', de: 'los Llanos', deEs: 'the plains', pide: 'Quiero un chigüire.', pideEs: 'I want a capybara.', come: 'mango', lio: 'You ordered a capybara. A capybara came.' },
  arepa:     { t: 'una arepa', es: 'an arepa', la: 'la arepa', nom: 'Reina', de: 'la arepera', deEs: 'the arepa place', pide: 'Quiero una arepa.', pideEs: 'I want an arepa.', come: 'queso', lio: 'You ordered an arepa. You didn’t say what size, or that it shouldn’t be alive.' },
  guacamaya: { t: 'una guacamaya', es: 'a macaw', la: 'la guacamaya', nom: 'Pepa', de: 'Caracas', deEs: 'Caracas', pide: 'Quiero una guacamaya.', pideEs: 'I want a macaw.', come: 'banana', lio: 'You ordered a macaw. A macaw came, with opinions.' }
};
/* tipo de color: p = persona (mostaza) · v = verbo (rojo) · q = pregunta (azul) · n = cosa o lugar (verde) · x = cortesía */
const CARTA = {
  hello: { t: 'Hola', k: 'HOLA', c: 'x', es: 'hello' }, porfavor: { t: 'por favor', k: 'PF', c: 'x', es: 'please', img: 'coin' },
  soy: { t: 'soy', k: 'SOY', c: 'p', es: 'I am (for good)' }, eres: { t: 'eres', k: 'ERES', c: 'p', es: 'you are' }, un: { t: 'un', k: 'ART', c: 'x', g: 'un', es: 'a / an (hanger 1)' }, una: { t: 'una', k: 'ART', c: 'x', g: 'una', es: 'a / an (hanger 2)' },
  quien: { t: 'quién', k: 'QUIEN', c: 'q', es: 'who?', img: 'stool' }, que: { t: 'qué', k: 'QUE', c: 'q', es: 'what?', img: 'plate' }, como: { t: 'cómo', k: 'COMO', c: 'q', es: 'how?' }, donde: { t: 'dónde', k: 'DONDE', c: 'q', es: 'where?', img: 'pin' },
  tellamas: { t: 'te llamas', k: 'TELLAMAS', c: 'v', es: 'you call yourself (your name is)' }, de: { t: 'de', k: 'DE', c: 'v', es: 'from / of' }, name: { t: '{N}', k: 'NAME', c: 'n', es: 'your actual name' },
  quiero: { t: 'quiero', k: 'QUIERO', c: 'v', es: 'I want', img: 'claw' }, quieres: { t: 'quieres', k: 'QUIERES', c: 'v', es: 'you want', img: 'claw' },
  coffee: { t: 'un café', k: 'N', c: 'n', g: 'un', la: 'el café', es: 'a coffee', img: 'coffee' }, key: { t: 'una llave', k: 'N', c: 'n', g: 'una', la: 'la llave', es: 'a key', img: 'key', avisa: 'Llave ends in -e, so it won’t tell you anything. It hangs from UNA. Just because.' }, sun: { t: 'el sol', k: 'N', c: 'n', g: 'un', la: 'el sol', es: 'the sun', img: 'sun' },
  hat: { t: 'un sombrero', k: 'N', c: 'n', g: 'un', la: 'el sombrero', es: 'a hat', img: 'hat' }, icecream: { t: 'un helado', k: 'N', c: 'n', g: 'un', la: 'el helado', es: 'an ice cream', img: 'icecream' }, apple: { t: 'una manzana', k: 'N', c: 'n', g: 'una', la: 'la manzana', es: 'an apple', img: 'apple' },
  arepita: { t: 'una arepa', k: 'N', c: 'n', g: 'una', la: 'la arepa', es: 'an arepa', img: 'arepita' }, jugo: { t: 'un jugo', k: 'N', c: 'n', g: 'un', la: 'el jugo', es: 'a juice', img: 'jugo' }, mango: { t: 'un mango', k: 'N', c: 'n', g: 'un', la: 'el mango', es: 'a mango', img: 'mango' }, queso: { t: 'queso', k: 'N', c: 'n', g: 'un', la: 'el queso', es: 'cheese', img: 'queso' }, banana: { t: 'un cambur', k: 'N', c: 'n', g: 'un', la: 'el cambur', es: 'a banana', img: 'banana' },
  merida: { t: 'Mérida', k: 'P', c: 'n', es: 'Mérida (the Andes)', img: 'p_merida', frio: 1 }, maracaibo: { t: 'Maracaibo', k: 'P', c: 'n', es: 'Maracaibo (hot)', img: 'p_maracaibo' }, margarita: { t: 'Margarita', k: 'P', c: 'n', es: 'Margarita (an island)', img: 'p_margarita' }, canaima: { t: 'Canaima', k: 'P', c: 'n', es: 'Canaima (the jungle)', img: 'p_canaima' },
  es: { t: 'es', k: 'ES', c: 'v', es: 'is' }, mia: { t: 'mía', k: 'MIA', c: 'p', es: 'mine' }, todos: { t: 'todos', k: 'TODOS', c: 'p', es: 'everyone' },
  /* los nombres sin artículo: hay que ponerles la percha */
  llaveb: { t: 'llave', k: 'NB', c: 'n', g: 'una', es: 'key', img: 'key', yo: 'key' }, cafeb: { t: 'café', k: 'NB', c: 'n', g: 'un', es: 'coffee', img: 'coffee', yo: 'coffee' }, sombrerob: { t: 'sombrero', k: 'NB', c: 'n', g: 'un', es: 'hat', img: 'hat', yo: 'hat' },
  /* unidad 2 */
  son: { t: 'son', k: 'SON', c: 'v', es: 'they are' }, la: { t: 'la', k: 'LA', c: 'x', es: 'the (one)' }, las: { t: 'las', k: 'LAS', c: 'x', es: 'the (several)' }, hora: { t: 'hora', k: 'HORA', c: 'n', es: 'hour, time' },
  n1: { t: 'una', k: 'UNA', c: 'n', es: 'one (o’clock)' }, n3: { t: 'tres', k: 'NUM', c: 'n', es: 'three' }, n5: { t: 'cinco', k: 'NUM', c: 'n', es: 'five' }, n8: { t: 'ocho', k: 'NUM', c: 'n', es: 'eight' },
  hay: { t: 'hay', k: 'HAY', c: 'v', es: 'there is / there are' }, esta: { t: 'está', k: 'ESTA', c: 'v', es: 'is (right now)' }, elmar: { t: 'el mar', k: 'EL', c: 'n', es: 'the sea' }, elbote: { t: 'el bote', k: 'EL', c: 'n', es: 'the boat', img: 'bote' },
  coco: { t: 'un coco', k: 'N', c: 'n', g: 'un', la: 'el coco', es: 'a coconut', img: 'coco' }, hamaca: { t: 'una hamaca', k: 'N', c: 'n', g: 'una', la: 'la hamaca', es: 'a hammock', img: 'hamaca' }, gafas: { t: 'unas gafas', k: 'N', c: 'n', g: 'una', la: 'las gafas', es: 'some sunglasses', img: 'gafas' }, caracola: { t: 'una caracola', k: 'N', c: 'n', g: 'una', la: 'la caracola', es: 'a seashell', img: 'caracola' }, abrigo: { t: 'un abrigo', k: 'N', c: 'n', g: 'un', la: 'el abrigo', es: 'a coat', img: 'abrigo' }, water: { t: 'agua', k: 'N', c: 'n', la: 'el agua', es: 'water', img: 'water' }, cava: { t: 'una cava', k: 'N', c: 'n', g: 'una', la: 'la cava', es: 'a cooler', img: 'cava' }, maraca: { t: 'una maraca', k: 'N', c: 'n', g: 'una', la: 'la maraca', es: 'a maraca', img: 'maraca' },
  hamacab: { t: 'hamaca', k: 'NB', c: 'n', g: 'una', es: 'hammock', img: 'hamaca' }, cocob: { t: 'coco', k: 'NB', c: 'n', g: 'un', es: 'coconut', img: 'coco' }, boteb: { t: 'bote', k: 'NB', c: 'n', g: 'un', es: 'boat', img: 'bote' },
  estoy: { t: 'estoy', k: 'ESTOY', c: 'p', es: 'I am (right now)' }, estas: { t: 'estás', k: 'ESTAS', c: 'p', es: 'you are (right now)' }, bien: { t: 'bien', k: 'ANIMO', c: 'n', es: 'fine, well' }, mal: { t: 'mal', k: 'ANIMO', c: 'n', es: 'bad' }, feliz: { t: 'feliz', k: 'ANIMO', c: 'n', es: 'happy' }, triste: { t: 'triste', k: 'ANIMO', c: 'n', es: 'sad' }
};
const casa_ = f => r => CARTA[r[1]].g === CARTA[r[2]].g ? f : null;                       // UN con UN y UNA con UNA; si no, no es una frase
const FORMAS = [
  ['soy', /^SOY (N|NAME)$/, 1], [casa_('soy'), /^SOY ART NB$/, 2], ['soyde', /^SOY DE P$/, 2], ['eres', /^ERES (N|NAME)$/, 1], [casa_('eres'), /^ERES ART NB$/, 2], ['eresde', /^ERES DE P$/, 2],
  ['quien', /^QUIEN ERES$/], ['nombre', /^COMO TELLAMAS$/], ['donde', /^DE DONDE ERES$/], ['quequieres', /^QUE QUIERES$/], ['quiero', /^QUIERO N$/, 1], [casa_('quiero'), /^QUIERO ART NB$/, 2], ['quieroP', /^QUIERO N PF$/, 1], [casa_('quieroP'), /^QUIERO ART NB PF$/, 2], ['tuquieres', /^QUIERES N$/, 1],
  ['esmia', /^ES MIA$/], ['detodos', /^ES DE TODOS$/], ['hora', /^SON LAS NUM$/, 2], ['hora', /^ES LA UNA$/, 2], ['quehora', /^QUE HORA ES$/], [casa_('hay'), /^HAY ART NB$/, 2], ['hay', /^HAY N$/, 1], ['dondeesta', /^DONDE ESTA EL$/, 2], ['estoy', /^ESTOY ANIMO$/, 1], ['estas', /^ESTAS ANIMO$/, 1], ['comoestas', /^COMO ESTAS$/]
];
const PREG = ['quien', 'nombre', 'donde', 'quequieres', 'tuquieres', 'quehora', 'dondeesta', 'comoestas'];
const ESCRIBE = (t, q) => { t = t.replace(' por favor', ', por favor'); t = t[0].toUpperCase() + t.slice(1); return q ? `¿${t}?` : t + '.'; };
/* un aviso a medida para los tropiezos más comunes (o nada) */
const AVISO = ids => {
  const C = ids.map(i => CARTA[i]), k = C.map(c => c.k).join(' '), i = C.findIndex((c, j) => c.k === 'ART' && C[j + 1]?.k === 'NB');
  if (i >= 0 && C[i].g !== C[i + 1].g) return `“${C[i + 1].t}” hangs from ${C[i + 1].g.toUpperCase()}, not ${C[i].g.toUpperCase()}.`; if (/(SOY|ERES|QUIERO|HAY) NB/.test(k)) return 'Something’s missing in the middle: UN or UNA.';
  if (/SON LAS UNA|SON LA|ES LA NUM|ES LAS/.test(k)) return 'One o’clock lives alone: ES LA UNA. All the others go in a group: SON LAS…'; if (/(SOY|ERES) ANIMO/.test(k)) return 'Feelings peel off like stickers: ESTOY, not SOY.'; if (/ESTOY (NAME|DE|N)/.test(k)) return 'Who you are is a tattoo: SOY.';
  if (/DONDE ERES|DONDE DE/.test(k)) return 'The rubber band goes in front: DE DÓNDE…'; if (/COMO ERES/.test(k)) return 'Close. For a name, ask how they call themselves.'; return '';
};
const PAISES = [['Estados Unidos', 'United States'], ['Canadá', 'Canada'], ['Inglaterra', 'England'], ['Escocia', 'Scotland'], ['Irlanda', 'Ireland'], ['Australia', 'Australia'], ['Nueva Zelanda', 'New Zealand'], ['Sudáfrica', 'South Africa'], ['Nigeria', 'Nigeria'], ['la India', 'India'], ['Filipinas', 'Philippines'], ['Jamaica', 'Jamaica'], ['Trinidad y Tobago', 'Trinidad & Tobago'], ['Brasil', 'Brazil'], ['Francia', 'France'], ['Alemania', 'Germany'], ['Italia', 'Italy'], ['China', 'China'], ['Japón', 'Japan'], ['Corea del Sur', 'South Korea']];
/* cada personaje contesta con lo suyo a cualquier pregunta que se pueda formar: [frase, inglés] */
const GENTE = {
  chela: { quien: ['Soy Chela.', 'I’m Chela.'], donde: ['Soy de Caracas.', 'I’m from Caracas.'], quequieres: ['Quiero silencio, mi amor.', 'I want silence, my love.'] }, wilmer: { quien: ['Soy Wilmer.', 'I’m Wilmer.'], donde: ['Soy de Maracaibo.', 'I’m from Maracaibo.'], quequieres: ['Quiero un café.', 'I want a coffee.'] },
  aurora: { quien: ['Soy Aurora.', 'I’m Aurora.'], donde: ['Soy de Mérida.', 'I’m from Mérida.'], quequieres: ['Quiero mi montaña.', 'I want my mountain.'] }, nelson: { quien: ['Soy Nelson.', 'I’m Nelson.'], donde: ['Soy de Caracas.', 'I’m from Caracas.'], quequieres: ['¿Un helado?', 'An ice cream?'] },
  avila: { quien: ['Soy El Ávila.', 'I’m El Ávila.'], donde: ['Soy de Caracas.', 'I’m from Caracas.'], quequieres: ['Quiero mi valle.', 'I want my valley.'] },
  marisol: { quien: ['Soy Marisol.', 'I’m Marisol.'], donde: ['Soy de Margarita.', 'I’m from Margarita.'], quequieres: ['Quiero una hamaca.', 'I want a hammock.'], comoestas: ['Estoy cansada.', 'I’m tired.'] }, tito: { quien: ['Soy el capitán Tito.', 'I’m Captain Tito.'], donde: ['Soy de Margarita.', 'I’m from Margarita.'], quequieres: ['¡Quiero agua!', 'I want water!'], comoestas: ['Estoy triste.', 'I’m sad.'] },
  pancho: { quien: ['Soy Pancho.', 'I’m Pancho.'], donde: ['Soy de la playa.', 'I’m from the beach.'], quequieres: ['Quiero pescado.', 'I want fish.'], comoestas: ['Estoy bien.', 'I’m fine.'], hora: ['Es la una.', 'It’s one o’clock.'], elmar: ['El mar está en el baño.', 'The sea is in the bathroom.'] }, mar: { quien: ['Soy el mar.', 'I’m the sea.'], donde: ['Soy de aquí.', 'I’m from here.'], quequieres: ['Nada.', 'Nothing.'], comoestas: ['¿Yo?', 'Me?'] }
};
const NOMB = { avila: 'El Ávila', mar: 'El Mar', tito: 'Tito', mango: 'The mango', greca: 'The coffee pot', cactus: 'The cactus' };
const COMUN = { hola: 'Hola.', no: 'No.', si: 'Sí.', gracias: 'No, gracias.', que: '¿Qué?', eh: '¿Ah?', ahora: '¡Ahora no!', ay: '¡Ay, no!', nose: 'No sé.', aja: 'Ajá.' };
/* frases hechas con una pieza: siempre [español, inglés] */
const T_ = k => CARTA[k].t, E_ = k => CARTA[k].es, sinPar = t => t.replace(/ \(.*/, ''), Y_ = t => t[0].toUpperCase() + t.slice(1), DEF = { on: 'encima de', under: 'debajo de', in: 'en' }, DEFE = { on: 'on top of', under: 'under', in: 'in' }, thE = k => E_(k).replace(/^(an?|some) /, 'the ');
const FR = {
  soy: k => [`Soy ${T_(k)}.`, `I’m ${E_(k)}.`], soyde: l => [`Soy de ${T_(l)}.`, `I’m from ${sinPar(E_(l))}.`], nosoyde: l => [`No soy de ${T_(l)}.`, `I’m not from ${sinPar(E_(l))}.`], eresde: l => [`Eres de ${T_(l)}.`, `You’re from ${sinPar(E_(l))}.`], eresdeq: l => [`¿Eres de ${T_(l)}?`, `Are you from ${sinPar(E_(l))}?`],
  no: [COMUN.no, 'No.'], adios: ['¡Adiós!', 'Goodbye!'], gracias: ['¡Gracias!', 'Thank you!'], sip: ['Sí, por favor.', 'Yes, please.'], nog: [COMUN.gracias, 'No, thank you.'], quiero: k => [`Quiero ${T_(k)}.`, `I want ${E_(k)}.`], quieroP: k => [`Quiero ${T_(k)}, por favor.`, `I want ${E_(k)}, please.`], quieresq: k => [`¿Quieres ${T_(k)}?`, `Do you want ${E_(k)}?`], o: (a, b) => [`${Y_(T_(a))} o ${T_(b)}.`, `${Y_(E_(a))} or ${E_(b)}.`], sinp: k => ['¿Y el «por favor»?', 'And the “please”?'],
  un: k => [T_(k), E_(k)], num: n => [Y_(NUMS[n]) + '.', NUMES[n]], hora: n => n === 1 ? ['Es la una.', 'It’s one o’clock.'] : [`Son las ${NUMS[n]}.`, `It’s ${NUMES[n]} o’clock.`], cuarto: n => [`Habitación ${NUMS[n]}, por favor.`, `Room ${NUMES[n]}, please.`], cambia: (a, b) => [`Habitación ${NUMS[a]}. ¡No, perdón! La ${NUMS[b]}.`, `Room ${NUMES[a]}. No, sorry! Number ${NUMES[b]}.`],
  hay: k => [`Hay ${T_(k)}.`, k === 'gafas' ? 'There are some sunglasses.' : `There’s ${E_(k)}.`], dequien: () => ['Es mía.', 'It’s mine.'], donde: (p, c, m) => [`${Y_(CARTA[c].la)} está ${DEF[p]} ${CARTA[m].la}.`, `${Y_(thE(c))} is ${DEFE[p]} ${thE(m)}.`],
  hayen: (c, s) => [`${Y_(CARTA[c].la)} está ${BUSCA.posada.sitios[s][2]}.`, `${Y_(thE(c))} is ${BUSCA.posada.sitios[s][3]}.`], nohayen: (c, s) => [`${Y_(CARTA[c].la)} no está ${BUSCA.posada.sitios[s][2]}.`, `${Y_(thE(c))} isn’t ${BUSCA.posada.sitios[s][3]}.`]
};
/* los huecos: QUIÉN, QUÉ, DÓNDE */
const VAC = { who: ['stool', '¿Quién?', 'a person is missing', 'Tap whoever can sit there.'], what: ['plate', '¿Qué?', 'a thing is missing', 'Tap what could go on the plate.'], where: ['pin', '¿Dónde?', 'a place is missing', 'Tap the place.'] };
const YO = ['coffee', 'key', 'sun', 'hat', 'icecream', 'apple'];
/* toda frase correcta se cumple. Devuelve [quién contesta, qué dice, traducción, {lo que se ve}] */
function responde(l, p) {
  const q = p.q, c = l.o && CARTA[l.o], v = VAR[S.x], g = GENTE[q] || { quien: [`Soy ${v.nom}.`, `I’m ${v.nom}.`], donde: [`Soy de ${v.de}.`, `I’m from ${v.deEs}.`], quequieres: [COMUN.gracias, 'No, thank you.'], comoestas: ['Estoy bien.', 'I’m fine.'] }, o = l.o && (c.img || l.o), que = [q, COMUN.que, 'What?'], yo = c && (YO.includes(c.yo || l.o) ? 'yo_' + (c.yo || l.o) : o);
  switch (l.f) {
    case 'hola': return [q, COMUN.hola, 'Hello.']; case 'soy': return l.o === 'name' ? [q, COMUN.aja, 'Uh-huh.'] : [...que, { fx: 'magia', y: [yo], luz: l.o === 'sun' }]; case 'eres': return [...que, { fx: 'magia', como: l.o === 'name' ? q : o }];
    case 'soyde': case 'eresde': return [...que, { fx: 'puerta', f: 'p_' + l.o, c: c.frio ? 'nieve' : 'calor' }];
    case 'quiero': return ['chela', ...FR.sinp(l.o)]; case 'quieroP': return [...que, { fx: 'ding', y: [o], luz: l.o === 'sun' }]; case 'tuquieres': return [q, COMUN.gracias, 'No, thank you.', { y: [o] }];
    case 'esmia': return [q, COMUN.ay, 'Oh, no!', { fx: 'retumba', c: 'tiembla' }]; case 'detodos': return [q, COMUN.aja, 'Uh-huh.', { fx: 'magia' }]; case 'hora': return [q, COMUN.ahora, 'Not now!', { fx: 'tictac' }];
    case 'hay': return [q, COMUN.ay, 'Oh, no!', { fx: 'magia', y: [o] }]; case 'quehora': return [q, ...(g.hora || ['Es tarde.', 'It’s late.'])]; case 'dondeesta': return l.o === 'elmar' && g.elmar ? [q, ...g.elmar] : [q, COMUN.nose, 'I don’t know.'];
    case 'estoy': return [q, COMUN.aja, 'Uh-huh.']; case 'estas': return [...que, { fx: 'magia' }];
  }
  const k = l.f === 'nombre' ? 'quien' : l.f; return [q, ...(g[k] || [COMUN.que, 'What?'])];
}
/* what the learner just said, in English */
const TRAD = l => {
  const e = l.o === 'name' ? S.n : l.o ? CARTA[l.o].es.replace(/ \(.*/, '') : '';
  return { hola: 'Hello.', soy: `I’m ${e}.`, soyde: `I’m from ${e}.`, eres: `You’re ${e}.`, eresde: `You’re from ${e}.`, quien: 'Who are you?', nombre: 'What’s your name?', donde: 'Where are you from?', quequieres: 'What do you want?', quiero: `I want ${e}.`, quieroP: `I want ${e}, please.`, tuquieres: `Do you want ${e}?`, esmia: 'It’s mine.', detodos: 'It’s everyone’s.', hora: `It’s ${e.replace(/ .*/, '')} o’clock.`, quehora: 'What time is it?', hay: `There’s ${e}.`, dondeesta: `Where’s ${e}?`, estoy: `I’m ${e} (right now).`, estas: `Are you ${e}?`, comoestas: 'How are you?' }[l.f] || '';
};
/* the replies in the conversations, with their meaning underneath */
const DICE = {
  'Soy {N}.': 'I’m {N}.', '¿Cómo te llamas?': 'What’s your name?', '¿Quién eres?': 'Who are you?', '¡No!': 'No!', 'Sí.': 'Yes.', 'Soy de {C}.': 'I’m from {C}.', 'No, no soy de Caracas.': 'No, I’m not from Caracas.', '¡Sí, soy de Caracas!': 'Yes, I’m from Caracas!', '¿Quién es?': 'Who is it?', '¿De dónde es?': 'Where is it from?', 'No, gracias.': 'No, thank you.', 'Sí, por favor.': 'Yes, please.', 'Quiero un café, por favor.': 'I want a coffee, please.', 'Quiero un jugo, por favor.': 'I want a juice, please.', 'Quiero el norte, por favor.': 'I want the north, please.',
  'La siete, por favor.': 'Number seven, please.', 'La ocho, por favor.': 'Number eight, please.', 'Son las ocho.': 'It’s eight o’clock.', 'Es la una.': 'It’s one o’clock.', 'Está en la playa.': 'It’s at the beach.', 'No sé.': 'I don’t know.', 'No, no hay agua.': 'No, there’s no water.', 'Hay agua en el baño.': 'There’s water in the bathroom.', 'Hola. Soy {N}.': 'Hello. I’m {N}.', '¿Y tú? ¿Qué quieres?': 'And you? What do you want?', '¿Qué quieres tú?': 'What do YOU want?', 'Estoy bien, gracias.': 'I’m fine, thanks.', 'Estoy triste.': 'I’m sad.', 'Estoy feliz.': 'I’m happy.', 'Sí, hay gente.': 'Yes, there are people.', 'Hay un capitán triste.': 'There’s a sad captain.', 'Son las cinco.': 'It’s five o’clock.'
};
if (typeof module !== 'undefined') module.exports = { CURSO, NUMS, VAR, CARTA, FORMAS, PREG, ESCRIBE, AVISO, PAISES, GENTE, COMUN, FR, VAC, TRAD, DICE, responde };
