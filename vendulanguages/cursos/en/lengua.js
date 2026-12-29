/* ── EL INGLÉS: las cartas, las frases que se pueden formar y lo que contesta la gente ──
   Este archivo lo usa también herramientas/lineas.js para saber qué voces hay que grabar. */
const CURSO = {
  id: 'en', ui: 'es', voz: 'en-US', llave: 'vendulanguages-1', hola: 'Hello', saludo: 'Hello!', pregunta: 'What do you want?', profes: ['dot', 'vera'], guia: 'dot', base: 'barra', modales: 'earl', poster: 'poster', prensa: 'press', rueda: 'pancakes',
  lema: 'Inglés desde cero, dentro de un misterio absurdo.', camino: 'La carretera sigue', primeros: ['dot', 'walt'], caja: 'Dot saca la caja de objetos perdidos. Algo se mueve dentro.',
  cuenta: ['GUEST CHECK', 'TABLE', 'TIME', 'NAME'], mesa: 9, antes: '3:06 AM', hora: '3:07 AM', etiqueta: ['HELLO', "I'm"], liga: 'from', garra: ['I want', 'please'], hay: "There's a", preps: [['in', 'in'], ['on', 'on'], ['under', 'under']],
  norma: t => t.replace(/\bwhat's\b/g, 'what is').replace(/\bi'm\b/g, 'i am').replace(/\byou're\b/g, 'you are').replace(/\bit's\b/g, 'it is').replace(/\bthere's\b/g, 'there is').replace(/\bpancake\b/g, 'pancakes').replace(/\bdon't\b/g, 'do not').replace(/\b(\d+)(:00)?\b/g, (m, n) => NUMS[+n] || m)
};
const NUMS = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'], NUMES = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve', 'diez', 'once', 'doce'];
const VAR = {
  horse:    { t: 'a horse', es: 'un caballo', nom: 'Gary', de: 'Kentucky', pide: 'I want a horse.', pideEs: 'Quiero un caballo.', come: 'apple', lio: 'Alguien pidió un caballo. Y el caballo vino.' },
  moon:     { t: 'the moon', es: 'la luna', nom: 'Bob', de: 'the sky', deEs: 'el cielo', pide: 'I want the moon.', pideEs: 'Quiero la luna.', come: 'icecream', lio: 'Alguien pidió la luna. Y la luna bajó.' },
  sandwich: { t: 'a sandwich', es: 'un sándwich', nom: 'Steve', de: 'the kitchen', deEs: 'la cocina', pide: 'I want a sandwich.', pideEs: 'Quiero un sándwich.', come: 'hat', lio: 'Alguien pidió un sándwich. No dijo de qué tamaño, ni que no estuviera vivo.' }
};
/* tipo: p = persona (mostaza) · v = verbo (rojo) · q = pregunta (azul) · n = cosa o lugar (verde) · x = cortesía */
const CARTA = {
  hello: { t: 'Hello', k: 'HOLA', c: 'x', es: 'hola' }, please: { t: 'please', k: 'PLEASE', c: 'x', es: 'por favor', img: 'coin' },
  im: { t: "I'm", k: 'IM', c: 'p', es: 'yo soy / estoy' }, youre: { t: "You're", k: 'YOURE', c: 'p', es: 'tú eres / estás' }, areyou: { t: 'are you', k: 'AREYOU', c: 'p', es: '¿eres…?' },
  iwant: { t: 'I want', k: 'IWANT', c: 'v', es: 'yo quiero', img: 'claw' }, youwant: { t: 'you want', k: 'YOUWANT', c: 'v', es: 'tú quieres', img: 'claw' }, do: { t: 'do', k: 'DO', c: 'q', es: 'el portero: abre la pregunta', img: 'portero' },
  who: { t: 'Who', k: 'WHO', c: 'q', es: '¿quién?', img: 'stool' }, what: { t: 'What', k: 'WHAT', c: 'q', es: '¿qué?', img: 'plate' }, whats: { t: "What's", k: 'WHATS', c: 'q', es: '¿cuál es?', img: 'plate' }, where: { t: 'Where', k: 'WHERE', c: 'q', es: '¿dónde?', img: 'pin' },
  yname: { t: 'your name', k: 'YNAME', c: 'n', es: 'tu nombre' }, from: { t: 'from', k: 'FROM', c: 'v', es: 'de (origen)' }, name: { t: '{N}', k: 'NAME', c: 'n', es: 'tu nombre de verdad' },
  coffee: { t: 'coffee', k: 'N', c: 'n', es: 'café', img: 'coffee' }, key: { t: 'a key', k: 'N', c: 'n', es: 'una llave', img: 'key' }, sun: { t: 'the sun', k: 'N', c: 'n', es: 'el sol', img: 'sun' }, hat: { t: 'a hat', k: 'N', c: 'n', es: 'un sombrero', img: 'hat' },
  pancakes: { t: 'pancakes', k: 'N', c: 'n', es: 'panquecas', img: 'pancakes' }, water: { t: 'water', k: 'N', c: 'n', es: 'agua', img: 'water' }, icecream: { t: 'ice cream', k: 'N', c: 'n', es: 'helado', img: 'icecream' }, apple: { t: 'an apple', k: 'N', c: 'n', es: 'una manzana', img: 'apple' },
  texas: { t: 'Texas', k: 'P', c: 'n', es: 'Texas', img: 'p_texas' }, alaska: { t: 'Alaska', k: 'P', c: 'n', es: 'Alaska', img: 'p_alaska' }, florida: { t: 'Florida', k: 'P', c: 'n', es: 'Florida', img: 'p_florida' }, newyork: { t: 'New York', k: 'P', c: 'n', es: 'Nueva York', img: 'p_newyork' },
  /* unidad 2 */
  its: { t: "It's", k: 'ITS', c: 'p', es: 'es / son (la hora, una cosa)' }, time: { t: 'time', k: 'TIME', c: 'n', es: 'hora, tiempo' }, isit: { t: 'is it', k: 'ISIT', c: 'v', es: '¿es?' }, oclock: { t: "o'clock", k: 'OCLOCK', c: 'x', es: 'en punto' }, yesterday: { t: 'yesterday', k: 'AYER', c: 'x', es: 'ayer' },
  n3: { t: 'three', k: 'NUM', c: 'n', es: 'tres' }, n7: { t: 'seven', k: 'NUM', c: 'n', es: 'siete' }, n9: { t: 'nine', k: 'NUM', c: 'n', es: 'nueve' }, n12: { t: 'twelve', k: 'NUM', c: 'n', es: 'doce' },
  theresa: { t: "There's a", k: 'HAY', c: 'v', es: 'hay un / una' }, theresno: { t: "There's no", k: 'NOHAY', c: 'v', es: 'no hay' }, window: { t: 'window', k: 'COSA', c: 'n', es: 'ventana', img: 'window' }, bed: { t: 'bed', k: 'COSA', c: 'n', es: 'cama', img: 'bed' }, fishc: { t: 'fish', k: 'COSA', c: 'n', es: 'pez', img: 'fish' }, lampc: { t: 'lamp', k: 'COSA', c: 'n', es: 'lámpara', img: 'lampara' }, agua: { t: 'water', k: 'MASA', c: 'n', es: 'agua', img: 'water' },
  my: { t: 'my', k: 'POS', c: 'p', es: 'mi' }, your: { t: 'your', k: 'POS', c: 'p', es: 'tu' }, his: { t: 'his', k: 'POS', c: 'p', es: 'su (de él)' }, her: { t: 'her', k: 'POS', c: 'p', es: 'su (de ella)' }, whose: { t: 'Whose', k: 'WHOSE', c: 'q', es: '¿de quién?' }, isthis: { t: 'is this', k: 'ISTHIS', c: 'v', es: '¿es esto?' },
  llave: { t: 'key', k: 'COSA', c: 'n', es: 'llave', img: 'key' }, gorra: { t: 'hat', k: 'COSA', c: 'n', es: 'sombrero', img: 'hat' }, maleta: { t: 'suitcase', k: 'COSA', c: 'n', es: 'maleta', img: 'suitcase' }, abrigo: { t: 'coat', k: 'COSA', c: 'n', es: 'abrigo', img: 'abrigo' }
};
const FORMAS = [
  ['soy', /^IM (N|NAME)$/, 1], ['soyde', /^IM FROM P$/, 2], ['eres', /^YOURE (N|NAME)$/, 1], ['eresde', /^YOURE FROM P$/, 2],
  ['quien', /^WHO AREYOU$/], ['nombre', /^WHATS YNAME$/], ['donde', /^WHERE AREYOU FROM$/], ['eresq', /^AREYOU (N|NAME)$/, 1], ['eresdeq', /^AREYOU FROM P$/, 2],
  ['quequieres', /^WHAT DO YOUWANT$/], ['quieresq', /^DO YOUWANT N$/, 2], ['quiero', /^IWANT N$/, 1], ['quieroP', /^IWANT N PLEASE$/, 1], ['tuquieres', /^YOUWANT N$/, 1],
  ['hora', /^ITS NUM( OCLOCK)?$/, 1], ['ayer', /^ITS NUM OCLOCK AYER$/, 1], ['soloayer', /^ITS AYER$/], ['quehora', /^WHAT TIME ISIT$/], ['hay', /^HAY COSA$/, 1], ['nohay', /^NOHAY (COSA|MASA)$/, 1], [r => 'es_' + r[1], /^ITS POS COSA$/, 2], ['dequien', /^WHOSE (COSA )?ISTHIS$/]
];
const PREG = ['quien', 'nombre', 'donde', 'eresq', 'eresdeq', 'quequieres', 'quieresq', 'quehora', 'dequien'];
const ESCRIBE = (t, q) => { t = t.replace(' please', ', please').replace("o'clock yesterday", "o'clock. Yesterday"); return t[0].toUpperCase() + t.slice(1) + (q ? '?' : '.'); };
/* un aviso a medida para los tropiezos más comunes (o nada) */
const AVISO = ids => { const k = ids.map(i => CARTA[i].k).join(' '); return /HAY MASA/.test(k) && !/NOHAY/.test(k) ? 'El agua no se cuenta: «a water» no existe.' : /^ITS COSA/.test(k) ? 'Falta decir de quién es: my, your, his o her.' : ''; };
const PAISES = [['Venezuela', 'Venezuela'], ['Colombia', 'Colombia'], ['Mexico', 'México'], ['Peru', 'Perú'], ['Ecuador', 'Ecuador'], ['Chile', 'Chile'], ['Argentina', 'Argentina'], ['Bolivia', 'Bolivia'], ['Panama', 'Panamá'], ['Costa Rica', 'Costa Rica'], ['Cuba', 'Cuba'], ['the Dominican Republic', 'Rep. Dominicana'], ['Guatemala', 'Guatemala'], ['Honduras', 'Honduras'], ['El Salvador', 'El Salvador'], ['Nicaragua', 'Nicaragua'], ['Paraguay', 'Paraguay'], ['Uruguay', 'Uruguay'], ['Puerto Rico', 'Puerto Rico'], ['Spain', 'España']];
/* cada personaje contesta con lo suyo a cualquier pregunta que se pueda formar */
const GENTE = {
  dot: { quien: "I'm Dot.", donde: "I'm from New Jersey.", quequieres: 'I want quiet, please.' }, walt: { quien: "I'm Walt.", donde: "I'm from Texas.", quequieres: 'I want pancakes, please.' }, june: { quien: "I'm June.", donde: "I'm from Ohio.", quequieres: 'I want coffee.' }, earl: { quien: "I'm Earl.", donde: "I'm from the kitchen.", quequieres: 'I want quiet!' },
  vera: { quien: "I'm Vera." }, otis: { quien: "I'm Otis." }, kevin: { quien: "I'm Kevin.", hora: "It's twelve o'clock." }
};
const NOMB = {};
const COMUN = { hola: 'Hello.', no: "No, I'm not.", si: 'Yes, I am.', gracias: 'No, thank you.', que: 'What?', eh: 'Huh?', ahora: 'Not now!', ay: 'Oh, no.', nose: "I don't know." };
/* frases hechas con una pieza: siempre [inglés, español] */
const sinArt = t => t.replace(/^(an?|the) /, ''), T_ = k => CARTA[k].t, E_ = k => CARTA[k].es, LUGARES = { in: ['in', 'dentro de'], on: ['on', 'encima de'], under: ['under', 'debajo de'] }, CX = { egg: ['The egg', 'El huevo'], suitcase: ['suitcase', 'la maleta'] };
const FR = {
  soy: k => [`I'm ${T_(k)}.`, `Soy ${E_(k)}.`], soyde: l => [`I'm from ${T_(l)}.`, `Soy de ${E_(l)}.`], nosoyde: l => [`I'm not from ${T_(l)}.`, `No soy de ${E_(l)}.`], eresde: l => [`You're from ${T_(l)}.`, `Eres de ${E_(l)}.`], eresdeq: l => [`Are you from ${T_(l)}?`, `¿Eres de ${E_(l)}?`],
  no: [COMUN.no, 'No.'], adios: ['Goodbye!', '¡Adiós!'], gracias: ['Thank you!', '¡Gracias!'], sip: ['Yes, please.', 'Sí, por favor.'], nog: [COMUN.gracias, 'No, gracias.'], quiero: k => [`I want ${T_(k)}.`, `Quiero ${E_(k)}.`], quieroP: k => [`I want ${T_(k)}, please.`, `Quiero ${E_(k)}, por favor.`], quieresq: k => [`Do you want ${T_(k)}?`, `¿Quieres ${E_(k)}?`], o: (a, b) => [`${T_(a)[0].toUpperCase() + T_(a).slice(1)} or ${T_(b)}.`, `${E_(a)} o ${E_(b)}.`], sinp: k => [`No please, no ${sinArt(T_(k))}!`, 'Sin «por favor» no hay nada.'],
  num: n => [NUMS[n][0].toUpperCase() + NUMS[n].slice(1) + '.', NUMES[n]], hora: n => [`It's ${NUMS[n]} o'clock.`, n === 1 ? 'Es la una.' : `Son las ${NUMES[n]}.`], cuarto: n => [`Room ${NUMS[n]}, please.`, `Habitación ${NUMES[n]}, por favor.`], cambia: (a, b) => [`Room ${NUMS[a]}. No, sorry! Room ${NUMS[b]}.`, `Habitación ${NUMES[a]}. ¡No, perdón! La ${NUMES[b]}.`],
  hay: k => [`There's a ${T_(k)}.`, `Hay ${/a$/.test(E_(k)) ? 'una' : 'un'} ${E_(k)}.`], dequien: (p, k) => [`It's ${T_(p)} ${T_(k)}.`, `Es ${E_(p).split(' ')[0]} ${E_(k)}.`], donde: (p, c, m) => [`${CX[c][0]} is ${LUGARES[p][0]} the ${CX[m][0]}.`, `${CX[c][1]} está ${LUGARES[p][1]} ${CX[m][1]}.`], hayen: (c, s) => [`There's a ${T_(c)} ${BUSCA.motel.sitios[s][2]}.`, `Hay ${/a$|llave/.test(E_(c)) ? 'una' : 'un'} ${E_(c)} ${BUSCA.motel.sitios[s][3]}.`], nohayen: (c, s) => [`There's no ${T_(c)} ${BUSCA.motel.sitios[s][2]}.`, `No hay ${/a$|llave/.test(E_(c)) ? 'ninguna' : 'ningún'} ${E_(c)} ${BUSCA.motel.sitios[s][3]}.`]
};
/* los huecos: WHO, WHAT, WHERE */
const VAC = { who: ['stool', 'Who?', 'falta una persona', 'Toca a quien puede sentarse ahí.'], what: ['plate', 'What?', 'falta una cosa', 'Toca lo que puede ir en el plato.'], where: ['pin', 'Where?', 'falta un lugar', 'Toca el lugar.'] };
const AES = { 'I want quiet, please.': 'Quiero silencio, por favor.', 'I want pancakes, please.': 'Quiero panquecas, por favor.', 'I want coffee.': 'Quiero café.', 'I want quiet!': '¡Quiero silencio!', 'No, thank you.': 'No, gracias.' };
/* toda frase correcta se cumple. Devuelve [quién contesta, qué dice, traducción, {lo que se ve}] */
function responde(l, p) {
  const q = p.q, c = l.o && CARTA[l.o], g = GENTE[q] || { quien: `I'm ${VAR[S.x].nom}.`, donde: `I'm from ${VAR[S.x].de}.`, quequieres: COMUN.gracias }, o = l.o && (c.img || l.o);
  switch (l.f) {
    case 'hola': return [q, COMUN.hola, 'Hola.'];
    case 'soy': return l.o === 'name' ? [q, COMUN.que, '¿Qué?'] : [q, `Hello, ${c.t}.`, `Hola, ${c.es}.`, { fx: 'magia', y: ['yo_' + l.o], luz: l.o === 'sun' }];
    case 'eres': return [q, COMUN.que, '¿Qué?', { fx: 'magia', como: l.o === 'name' ? q : l.o }];
    case 'soyde': return [q, COMUN.que, '¿Qué?', { fx: 'puerta', f: 'p_' + l.o, c: l.o === 'alaska' ? 'nieve' : 'calor' }]; case 'eresde': return [q, `I'm from ${c.t}?`, `¿Soy de ${c.es}?`, { fx: 'puerta', f: 'p_' + l.o, c: l.o === 'alaska' ? 'nieve' : 'calor' }];
    case 'quiero': return ['earl', ...FR.sinp(l.o)]; case 'quieroP': return [q, COMUN.que, '¿Qué?', { fx: 'ding', y: [l.o] }]; case 'quieresq': return [q, COMUN.gracias, 'No, gracias.', { y: [l.o] }]; case 'tuquieres': return [q, COMUN.que, '¿Qué?', { y: [l.o] }];
    case 'eresq': case 'eresdeq': { const si = q === 'walt' && l.o === 'texas'; return [q, si ? COMUN.si : COMUN.no, si ? 'Sí.' : 'No.']; }
    case 'hora': return [q, COMUN.ahora, '¡Ahora no!', { fx: 'tictac' }]; case 'ayer': case 'soloayer': return [q, COMUN.que, '¿Qué?', { fx: 'tictac' }]; case 'quehora': return [q, g.hora || "It's late.", g.hora ? 'Son las doce.' : 'Es tarde.'];
    case 'hay': return [q, COMUN.ay, 'Ay, no.', { fx: 'magia', y: [o] }]; case 'nohay': return [q, COMUN.eh, '¿Eh?', { fx: 'magia' }]; case 'dequien': return [q, COMUN.nose, 'No sé.'];
  }
  if (l.f.startsWith('es_')) return [q, COMUN.que, '¿Qué?', { fx: 'sello', y: [o] }];
  const k = l.f === 'nombre' ? 'quien' : l.f; return [q, g[k] || COMUN.que, AES[g[k]] || (g[k] || '¿Qué?').replace("I'm from the", 'Soy de').replace("I'm from", 'Soy de').replace("I'm", 'Soy').replace('kitchen', 'la cocina').replace('sky', 'el cielo').replace('New Jersey', 'Nueva Jersey')];
}
/* lo que acaba de decir el alumno, en español: se usa cuando la frase es correcta pero no era la que hacía falta */
const TRAD = l => {
  const e = l.o === 'name' ? S.n : l.o ? CARTA[l.o].es.replace(/ \(.*/, '') : '', una = /a$|llave/.test(e); if (l.f.startsWith('es_')) return `Es ${CARTA[l.f.slice(3)].es.split(' ')[0]} ${e}.`;
  return { hola: 'Hola.', soy: `Soy ${e}.`, soyde: `Soy de ${e}.`, eres: `Eres ${e}.`, eresde: `Eres de ${e}.`, quien: '¿Quién eres?', nombre: '¿Cómo te llamas?', donde: '¿De dónde eres?', eresq: `¿Eres ${e}?`, eresdeq: `¿Eres de ${e}?`, quequieres: '¿Qué quieres?', quieresq: `¿Quieres ${e}?`, quiero: `Quiero ${e}.`, quieroP: `Quiero ${e}, por favor.`, tuquieres: `Quieres ${e}.`, hora: `Son las ${e}.`, ayer: `Son las ${e}. Ayer.`, soloayer: 'Es ayer.', quehora: '¿Qué hora es?', hay: `Hay ${una ? 'una' : 'un'} ${e}.`, nohay: `No hay ${e}.`, dequien: '¿De quién es esto?' }[l.f] || '';
};
/* las respuestas de las charlas, con su traducción debajo */
const DICE = {
  "I'm {N}.": 'Soy {N}.', "What's your name?": '¿Cómo te llamas?', 'Who are you?': '¿Quién eres?', 'No! Not me.': '¡No! Yo no.', "I'm coffee.": 'Soy un café.', "I'm from {C}.": 'Soy de {C}.', "No, I'm not.": 'No, no soy.', 'Yes, I am.': 'Sí, sí soy.', 'Who?': '¿Quién?', 'Who is it?': '¿Quién es?', 'No, thank you.': 'No, gracias.', 'Yes, please.': 'Sí, por favor.',
  'I want water, please.': 'Quiero agua, por favor.', 'I want coffee, please.': 'Quiero café, por favor.', 'I want pancakes, please.': 'Quiero panquecas, por favor.', 'I want ice cream, please.': 'Quiero helado, por favor.', 'What do you want?': '¿Qué quieres?', 'Do you want coffee?': '¿Quieres café?', 'Where are you from?': '¿De dónde eres?',
  'No. Room twelve, please.': 'No. La habitación doce, por favor.', 'Yes, room ten, please.': 'Sí, la habitación diez, por favor.', "It's nine o'clock.": 'Son las nueve.', "It's late.": 'Es tarde.', 'Where?': '¿Dónde?', "What's the name?": '¿Cuál es el nombre?', "No, there's no key.": 'No, no hay llave.', "Yes, there's a key.": 'Sí, hay una llave.',
  "Yes, it's my coat.": 'Sí, es mi abrigo.', "No, it's her coat.": 'No, es el abrigo de ella.', "Yes, it's my book.": 'Sí, es mi libro.', "It's not my book.": 'No es mi libro.', "It's me.": 'Soy yo.', "It's you.": 'Eres tú.', 'Room twelve, please.': 'La habitación doce, por favor.', 'Room ten, please.': 'La habitación diez, por favor.', "It's my suitcase.": 'Es mi maleta.', "It's your suitcase.": 'Es tu maleta.'
};
if (typeof module !== 'undefined') module.exports = { CURSO, NUMS, VAR, CARTA, FORMAS, PREG, ESCRIBE, PAISES, GENTE, COMUN, FR, VAC, sinArt, TRAD, DICE, responde };
