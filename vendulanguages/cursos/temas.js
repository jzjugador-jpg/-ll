/* ── LO QUE SE VE ANTES DE ENTRAR ── los boletos (un idioma, un lugar) y la lista de temas de cada uno.
   Un tema: [lo que aprendes, lo que está pasando, quién sale, fondo, cómo se ve en el idioma] */
const VIAJES = {
  en: { len: 'Inglés', lu: 'Nueva York', con: 'Earl', cara: 'earls', fo: 'p_newyork', temas: [
    ['Decir quién eres', 'Dot te confunde con un perchero', 'dotx', 'f_mesa', "I'm…"],
    ['Decir de dónde eres', 'Walt se está derritiendo', 'waltd', 'p_texas', "I'm from…"],
    ['Pedir comida', 'Un caballo con hambre', 'horse', 'f_barra', 'I want…'],
    ['Conocer a alguien', 'La señora de la telaraña', 'june', 'f_puerta', 'Hello, June'],
    ['Números y la hora', 'Un fantasma con miedo a la oscuridad', 'kevin', 'f_pasillo', "It's nine o'clock"],
    ['Decir qué hay y dónde está', 'La habitación que se inunda', 'fish', 'f_cuarto', "There's a…"],
    ['Decir de quién es algo', 'Se abrieron todas las maletas', 'vera', 'f_recepcion', 'my, his, her'],
    ['Usarlo todo junto', 'Llegó alguien igualito a ti', 'yo', 'l_diner', 'Room twelve']] },
  fr: { len: 'Francés', lu: 'París', con: 'Paloma', cara: 'pigeon', fo: 'f_rue', temas: [
    ['Decir quién eres', 'Un pan encerrado y un queso con monóculo', 'fromage', 'f_boulangerie', 'Je suis…'],
    ['Decir de dónde vienes', 'Un caracol congelado en el metro', 'escargot', 'p_chamonix', 'Je viens de…'],
    ['Pedir comida', 'Un mimo muerto de hambre', 'marcel', 'f_rue', 'Je voudrais…'],
    ['Decir qué es', 'Alguien mordió la luna', 'lune', 'f_toit', 'C’est la lune']] },
  ja: { len: 'Japonés', lu: 'Tokio', con: 'Neko', cara: 'neko', fo: 'f_eki', temas: [
    ['Decir quién eres', 'Una máquina con tu boleto trabado', 'haruko', 'f_eki', '…です'],
    ['Decir de dónde vienes', 'Un pulpo con frío en las ocho patas', 'tako', 'p_hokkaido', '…から きました'],
    ['Pedir comida', 'Una barriga que habla sola', 'tanuki', 'f_baiten', '…を ください'],
    ['Decir qué hay', 'El jefe de estación es una rana', 'rana', 'f_jimusho', '…が います']] },
  es: { len: 'Español', lu: 'Caracas', con: 'Mango', cara: 'mango', fo: 's_postal', temas: [
    ['Say who you are', 'A bus that needs you to be a key', 'wilmer', 'f_bus', 'Soy…'],
    ['Say where you’re from', 'A capybara far from home', 'chiguire', 'p_canaima', 'Soy de…'],
    ['Order food', 'The arepa nobody will serve', 'nelson', 'f_arepera', 'Quiero…'],
    ['Meet someone', 'A mountain inside your backpack', 'avila', 's_valle', 'La montaña'],
    ['Numbers and time', 'The sea left. It’s back at five', 'pancho', 'f_marea', 'Son las cinco'],
    ['Say where things are', 'A captain with no boat', 'tito', 'f_playa', '¿Dónde está?'],
    ['Say how you feel', 'A mood that turns the lights off', 'marisol', 'f_posada', 'Estoy…'],
    ['Put it all together', 'The sea won’t leave the bathtub', 'mar', 'f_bano', '¿Cómo estás?']] }
};
/* qué significa cada pieza de los letreros del teatro */
const GLOSA = {
  en: { "I'm": 'soy', from: 'de', 'What\'s your': 'cuál es tu', 'name?': 'nombre', Where: 'dónde', 'are you': 'eres', 'from?': 'de', 'are you from?': 'eres de', 'I want': 'quiero', pancakes: 'panquecas', 'pancakes,': 'panquecas', please: 'por favor', 'You want': 'tú quieres', 'you want': 'quieres', coffee: 'café', 'coffee?': 'café', Do: '(abre pregunta)', What: 'qué', 'do you want?': 'quieres', "It's": 'es', "o'clock": 'en punto', three: 'tres', five: 'cinco', eight: 'ocho', eleven: 'once', one: 'uno', two: 'dos', four: 'cuatro', six: 'seis', "There's a": 'hay un', "There's": 'hay', no: 'nada de', chicken: 'gallina', suitcase: 'maleta', 'a hat': 'un sombrero', 'a chicken': 'una gallina', hat: 'sombrero', in: 'dentro', under: 'debajo', on: 'encima', 'the box': 'la caja', his: 'de él', her: 'de ella', my: 'mi' },
  es: { soy: 'I am', Soy: 'I am', de: 'from / of', '¿Cómo': 'how', 'te llamas?': 'do you call yourself', Eres: 'you are', '¿Eres': 'are you', 'de Caracas': 'from Caracas', 'de Caracas?': 'from Caracas', quier: 'want', o: 'I', es: 'you', Es: 'it is', 'Es la': 'it’s', 'Son las': 'it’s', una: 'one', tres: 'three', cinco: 'five', 'Hay un': 'there’s a', coco: 'coconut', 'El coco': 'the coconut', está: 'is', aquí: 'here', Estoy: 'I am (now)', Tengo: 'I have', frío: 'cold', 'estás?': 'are you', 'encima de': 'on top of', 'debajo de': 'under', en: 'in', 'la cava': 'the cooler' },
  fr: { Je: 'yo', suis: 'soy', un: 'un', une: 'una', 'Tu t’appelles': 'te llamas', 'comment ?': 'cómo', 'Je viens': 'vengo', de: 'de', viens: 'vengo', ne: 'no', pas: 'no', tu: 'tú', vous: 'usted', 'Je voudrais': 'yo quisiera', 'un croissant': 'un cruasán', 'C’est': 'es', 'un fromage': 'un queso' },
  ja: { 'ねこ': 'gato', 'かさ': 'paraguas', 'たこ': 'pulpo', 'です': 'soy, es', 'か': '¿?', 'おなまえ': 'nombre', 'は？': '¿y…?', 'きょうと': 'Kioto', 'おきなわ': 'Okinawa', 'から': 'desde', 'きました': 'vine', 'どこ': 'dónde', 'おちゃ': 'té', 'を': '(lo que pides)', 'ください': 'deme', 'います': 'hay (vivo)', 'あります': 'hay (cosa)' }
};
if (typeof module !== 'undefined') module.exports = { VIAJES, GLOSA };
