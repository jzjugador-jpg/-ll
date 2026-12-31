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
    ['Usarlo todo junto', 'Llegó alguien igualito a ti', 'yo', 'l_diner', 'Room twelve'],
    ['Decir qué te gusta', 'Un sándwich que teme por su vida', 'sandwich', 'f_barra', 'I like…'],
    ['Contar tu día', 'La luna no se quiere levantar', 'moon', 's_motel', 'I wake up at eight'],
    ['Pasar el aeropuerto', 'Un pez que tiene que volar', 'fish', 'f_aeropuerto', 'Can I…?'],
    ['Ir al médico', 'El doctor es un cactus', 'cactus', 'f_consultorio', 'My head hurts'],
    ['Comprar algo', 'Una paloma que infla los precios', 'pigeon', 'p_newyork', 'How much is it?']] },
  fr: { len: 'Francés', lu: 'París', con: 'Paloma', cara: 'pigeon', fo: 'f_rue', temas: [
    ['Decir quién eres', 'Un pan encerrado y un queso con monóculo', 'fromage', 'f_boulangerie', 'Je suis…'],
    ['Decir de dónde vienes', 'Un caracol congelado en el metro', 'escargot', 'p_chamonix', 'Je viens de…'],
    ['Pedir comida', 'Un mimo muerto de hambre', 'marcel', 'f_rue', 'Je voudrais…'],
    ['Decir qué es', 'Alguien mordió la luna', 'lune', 'f_toit', 'C’est la lune'],
    ['Decir qué te gusta', 'Un queso en una cita a ciegas', 'gargola', 'f_metro', 'J’aime…'],
    ['Contar cosas', 'Cien cruasanes y un piso que no aguanta', 'caniche', 'f_boulangerie', 'Un, deux, trois'],
    ['Decir qué te duele', 'Una cabeza que crece y crece', 'cactus', 'f_consultorio', 'J’ai mal…'],
    ['Decir dónde está', 'Una maleta con un universo adentro', 'marcel', 'f_metro', 'Il est où ?'],
    ['Decir de quién es', 'Un caniche que le pone sello a todo', 'colette', 'f_rue', 'C’est à moi !'],
    ['Comprar algo', 'Un queso que infla los precios', 'fromage', 'f_vitrine', 'C’est combien ?']] },
  ja: { len: 'Japonés', lu: 'Tokio', con: 'Neko', cara: 'neko', fo: 'f_eki', temas: [
    ['Decir quién eres', 'Una máquina con tu boleto trabado', 'haruko', 'f_eki', '…です'],
    ['Decir de dónde vienes', 'Un pulpo con frío en las ocho patas', 'tako', 'p_hokkaido', '…から きました'],
    ['Pedir comida', 'Una barriga que habla sola', 'tanuki', 'f_baiten', '…を ください'],
    ['Decir qué hay', 'El jefe de estación es una rana', 'rana', 'f_jimusho', '…が います'],
    ['Decir qué te gusta', 'Una máquina que regala pescado', 'kiku', 'p_kyoto', '…が すき'],
    ['Contar cosas', 'Cien dangos y un piso que no aguanta', 'daruma', 'f_baiten', 'ひとつ、 ふたつ'],
    ['Decir qué te duele', 'Un pulpo con dolor de pie', 'tako', 'f_consultorio', '…が いたい'],
    ['Decir dónde está', 'Un tren que se pone de cabeza', 'haruko', 'f_densha', '…は どこ？'],
    ['Decir de quién es', 'Un mapache que se adueña de todo', 'tanuki', 'f_michi', 'わたし の です'],
    ['Comprar algo', 'Una máquina que infla los precios', 'haruko', 'f_ekinoche', 'いくら です か']] },
  es: { len: 'Español', lu: 'Caracas', con: 'Mango', cara: 'mango', fo: 's_postal', temas: [
    ['Say who you are', 'A bus that needs you to be a key', 'wilmer', 'f_bus', 'Soy…'],
    ['Say where you’re from', 'A capybara far from home', 'chiguire', 'p_canaima', 'Soy de…'],
    ['Order food', 'The arepa nobody will serve', 'nelson', 'f_arepera', 'Quiero…'],
    ['Meet someone', 'A mountain inside your backpack', 'avila', 's_valle', 'La montaña'],
    ['Numbers and time', 'The sea left. It’s back at five', 'pancho', 'f_marea', 'Son las cinco'],
    ['Say where things are', 'A captain with no boat', 'tito', 'f_playa', '¿Dónde está?'],
    ['Say how you feel', 'A mood that turns the lights off', 'marisol', 'f_posada', 'Estoy…'],
    ['Put it all together', 'The sea won’t leave the bathtub', 'mar', 'f_bano', '¿Cómo estás?'],
    ['Introduce your family', 'An arepa with a coffee pot for a grandma', 'arepa', 'f_arepera', 'Esta es mi mamá'],
    ['Say what you like', 'A birthday capybara who hates presents', 'chiguire', 'f_playa', 'Me gusta…'],
    ['Go shopping', 'A macaw who raises the price', 'guacamaya', 'f_mercado', '¿Cuánto cuesta?'],
    ['Ask for directions', 'A donkey lost since Tuesday', 'burro', 'f_calle', 'A la izquierda'],
    ['Say whose it is', 'A macaw who owns everything', 'guacamaya', 'f_mercado', '¡Es mío!']] }
};
/* los mismos temas, explicados en el otro idioma */
const TEMAS_O = {
  en: [["Say who you are", "Dot thinks you’re a coat rack"], ["Say where you’re from", "Walt is melting"], ["Order food", "A hungry horse"], ["Meet someone", "The lady with the cobweb"], ["Numbers and time", "A ghost who’s afraid of the dark"], ["Say what there is and where", "The room that floods"], ["Say whose it is", "All the suitcases opened"], ["Put it all together", "Somebody just like you showed up"], ["Say what you like", "A sandwich who fears for his life"], ["Talk about your day", "The moon won’t get up"], ["Get through the airport", "A fish who has to fly"], ["See the doctor", "The doctor is a cactus"], ["Buy something", "A pigeon who inflates her prices"]],
  es: [["Decir quién eres", "Un autobús que necesita que seas llave"], ["Decir de dónde eres", "Un chigüire lejos de casa"], ["Pedir comida", "La arepa que nadie quiere servir"], ["Conocer a alguien", "Una montaña dentro de tu mochila"], ["Números y la hora", "El mar se fue. Vuelve a las cinco"], ["Decir dónde están las cosas", "Un capitán sin barco"], ["Decir cómo estás", "Un ánimo que apaga las luces"], ["Usarlo todo junto", "El mar no se quiere ir de la bañera"], ["Presentar a tu familia", "Una arepa con abuela cafetera"], ["Decir qué te gusta", "Un chigüire que odia sus regalos"], ["Ir de compras", "Una guacamaya que sube los precios"], ["Pedir direcciones", "Un burro perdido desde el martes"], ["Decir de quién es", "Una guacamaya dueña de todo"]],
  fr: [["Say who you are", "A locked-up loaf and a cheese with a monocle"], ["Say where you’re from", "A snail freezing in the metro"], ["Order food", "A mime who’s starving"], ["Say what it is", "Somebody bit the moon"], ["Say what you like", "A cheese on a blind date"], ["Count things", "A hundred croissants and a weak floor"], ["Say what hurts", "A head that grows and grows"], ["Say where it is", "A suitcase with a universe inside"], ["Say whose it is", "A poodle who stamps everything"], ["Buy something", "A cheese who inflates his prices"]],
  ja: [["Say who you are", "A machine with your ticket stuck in it"], ["Say where you’re from", "An octopus with eight cold legs"], ["Order food", "A belly that talks on its own"], ["Say what there is", "The station master is a frog"], ["Say what you like", "A machine that gives you fish"], ["Count things", "A hundred dango and a weak floor"], ["Say what hurts", "An octopus with a sore foot"], ["Say where it is", "A train that turns upside down"], ["Say whose it is", "A raccoon dog who owns everything"], ["Buy something", "A machine that inflates its prices"]]
};
/* ── LOS NIVELES ── hasta qué tema llega cada uno y cómo se llama. Es el mismo orden de la lista de arriba: se puede abrir cualquiera, el número solo orienta */
const NIVELES = (() => {
  const A = ['Primeros encuentros', 'First encounters'], B = ['Moverte sin ayuda', 'Getting around'], C = ['La vida real', 'Real life'], D = ['Hablar de ti', 'Talking about you'], F = ['Resolver problemas', 'Solving problems'];
  return { en: [[4, ...A], [8, ...B], [13, ...C]], es: [[4, ...A], [8, ...B], [13, ...C]], fr: [[4, ...A], [7, ...D], [10, ...F]], ja: [[4, ...A], [7, ...D], [10, ...F]] };
})();
/* el color de cada materia y el de cada tema: [fondo, letra, el número cuando el cuadro está en blanco] */
const PINTA = { en: ['#EB3A1B', '#FFF4EC'], fr: ['#2F5BFF', '#FFFFFF'], ja: ['#FF8CC3', '#17151F'], es: ['#00B5A6', '#17151F'] };
const COLOR = [['#FFCE1F', '#17151F', '#E39A00'], ['#8ED8FF', '#17151F', '#2193DB'], ['#EB3A1B', '#FFF4EC'], ['#7F4DFF', '#FFFFFF'], ['#0E8F62', '#FFFFFF'], ['#FF8CC3', '#17151F', '#E84C93'], ['#2F5BFF', '#FFFFFF']];
/* lo que vas a practicar en cada tema, en tu idioma. Quien aprende el mismo idioma que habla no lo necesita */
const MUESTRA = {
  en: { es: ['soy…', 'soy de…', 'quiero…', 'hola, June', 'son las nueve', 'hay un…', 'mi, su (de él), su (de ella)', 'habitación doce', 'me gusta…', 'me despierto a las ocho', '¿puedo…?', 'me duele la cabeza', '¿cuánto cuesta?'] },
  es: { en: ['I’m…', 'I’m from…', 'I want…', 'the mountain', 'it’s five o’clock', 'where is it?', 'I feel…', 'how are you?', 'this is my mom', 'I like…', 'how much is it?', 'to the left', 'it’s mine!'] },
  fr: { es: ['soy…', 'vengo de…', 'quisiera…', 'es la luna', 'me gusta…', 'uno, dos, tres', 'me duele…', '¿dónde está?', '¡es mío!', '¿cuánto cuesta?'], en: ['I’m…', 'I come from…', 'I’d like…', 'it’s the moon', 'I like…', 'one, two, three', 'my… hurts', 'where is it?', 'it’s mine!', 'how much is it?'] },
  ja: { es: ['soy…', 'vengo de…', '…, por favor', 'hay… (alguien)', 'me gusta…', 'uno, dos', 'me duele…', '¿dónde está…?', 'es mío', '¿cuánto cuesta?'], en: ['I’m…', 'I come from…', '…, please', 'there is… (someone)', 'I like…', 'one, two', 'my… hurts', 'where is…?', 'it’s mine', 'how much is it?'] }
};
/* qué significa cada pieza de los letreros del teatro */
const GLOSA = {
  en: { "I'm": 'soy', from: 'de', 'What\'s your': 'cuál es tu', 'name?': 'nombre', Where: 'dónde', 'are you': 'eres', 'from?': 'de', 'are you from?': 'eres de', 'I want': 'quiero', pancakes: 'panquecas', 'pancakes,': 'panquecas', please: 'por favor', 'You want': 'tú quieres', 'you want': 'quieres', coffee: 'café', 'coffee?': 'café', Do: '(abre pregunta)', What: 'qué', 'do you want?': 'quieres', "It's": 'es', "o'clock": 'en punto', three: 'tres', five: 'cinco', eight: 'ocho', eleven: 'once', one: 'uno', two: 'dos', four: 'cuatro', six: 'seis', "There's a": 'hay un', "There's": 'hay', no: 'nada de', chicken: 'gallina', suitcase: 'maleta', 'a hat': 'un sombrero', 'a chicken': 'una gallina', hat: 'sombrero', in: 'dentro', under: 'debajo', on: 'encima', 'the box': 'la caja', his: 'de él', her: 'de ella', my: 'mi', 'I like': 'me gusta', She: 'ella', likes: 'le gusta', "doesn't": 'no', apples: 'manzanas', I: 'yo', "don't": 'no', like: 'gusta', 'I wake up': 'me despierto', at: 'a las', ten: 'diez', 'I sleep': 'duermo', 'Can I': 'puedo', 'see your passport?': 'ver su pasaporte', "Here's": 'aquí está', 'my passport': 'mi pasaporte', 'My head': 'mi cabeza', 'My foot': 'mi pie', hurts: 'duele', 'How much': 'cuánto', 'is it?': 'cuesta', 'ten dollars': 'diez dólares' },
  es: { soy: 'I am', Soy: 'I am', de: 'from / of', '¿Cómo': 'how', 'te llamas?': 'do you call yourself', Eres: 'you are', '¿Eres': 'are you', 'de Caracas': 'from Caracas', 'de Caracas?': 'from Caracas', quier: 'want', o: 'I', es: 'you', Es: 'it is', 'Es la': 'it’s', 'Son las': 'it’s', una: 'one', tres: 'three', cinco: 'five', 'Hay un': 'there’s a', coco: 'coconut', 'El coco': 'the coconut', está: 'is', aquí: 'here', Estoy: 'I am (now)', Tengo: 'I have', frío: 'cold', 'estás?': 'are you', 'encima de': 'on top of', 'debajo de': 'under', en: 'in', 'la cava': 'the cooler', Este: 'this (he)', Esta: 'this (she)', 'Este es': 'this is', 'Esta es': 'this is', 'Me gusta': 'it pleases me', 'el helado': 'ice cream', 'Me gustan': 'they please me', 'los cocos': 'coconuts', 'A ella': 'to her', 'le gusta': 'it pleases', 'el sol': 'the sun', '¿Cuánto': 'how much', 'cuesta?': 'does it cost', Cuesta: 'it costs', diez: 'ten', 'a la': 'to the', izquierda: 'left', derecha: 'right', 'Me duele': 'it hurts me', 'la cabeza': 'the head', 'el pie': 'the foot', 'el coco': 'the coconut', es: 'is', 'mío': 'mine', 'la maleta': 'the suitcase', 'mía': 'mine' },
  fr: { Je: 'yo', suis: 'soy', un: 'un', une: 'una', 'Tu t’appelles': 'te llamas', 'comment ?': 'cómo', 'Je viens': 'vengo', de: 'de', viens: 'vengo', ne: 'no', pas: 'no', tu: 'tú', vous: 'usted', 'Je voudrais': 'yo quisiera', 'un croissant': 'un cruasán', 'C’est': 'es', 'un fromage': 'un queso', 'J’aime': 'me gusta', 'le café': 'el café', 'n’aime': 'no gusta', 'la glace': 'el helado', 'Elle aime': 'a ella le gusta', deux: 'dos', trois: 'tres', 'J’ai mal': 'tengo dolor', 'à la tête': 'en la cabeza', 'au ventre': 'en la barriga', sur: 'encima de', dans: 'dentro de', sous: 'debajo de', 'la valise': 'la maleta', 'à moi': 'mío', 'à toi': 'tuyo', 'combien ?': 'cuánto', 'dix euros': 'diez euros' },
  ja: { 'ねこ': 'gato', 'かさ': 'paraguas', 'たこ': 'pulpo', 'です': 'soy, es', 'か': '¿?', 'おなまえ': 'nombre', 'は？': '¿y…?', 'きょうと': 'Kioto', 'おきなわ': 'Okinawa', 'から': 'desde', 'きました': 'vine', 'どこ': 'dónde', 'おちゃ': 'té', 'を': '(lo que pides)', 'ください': 'deme', 'います': 'hay (vivo)', 'あります': 'hay (cosa)', 'コーヒー': 'café', 'が': '(eso)', 'すき': 'gusta', 'じゃない': 'no', 'きく': 'Kiku', 'さん': 'señora', 'は': '(de ella)', 'だんご': 'dango', 'みっつ': 'tres', 'あたま': 'cabeza', 'おなか': 'barriga', 'いたい': 'duele', 'かばん': 'maleta', 'の': 'de', 'うえ': 'arriba', 'なか': 'adentro', 'した': 'abajo', 'わたし': 'yo', 'あなた': 'tú', 'いくら': 'cuánto', 'ひゃく': 'cien', 'えん': 'yenes' }
};
const GLOSA_EN = {
  fr: { Je: 'I', suis: 'am', un: 'a (he)', une: 'a (she)', 'Tu t’appelles': 'you call yourself', 'comment ?': 'how', 'Je viens': 'I come', de: 'from', viens: 'come', ne: 'not', pas: 'not', tu: 'you', vous: 'you, sir', 'Je voudrais': 'I would like', 'un croissant': 'a croissant', 'C’est': 'it is', 'un fromage': 'a cheese', 'J’aime': 'I like', 'le café': 'coffee', 'n’aime': 'not like', 'la glace': 'ice cream', 'Elle aime': 'she likes', deux: 'two', trois: 'three', 'J’ai mal': 'I have pain', 'à la tête': 'in the head', 'au ventre': 'in the belly', sur: 'on', dans: 'in', sous: 'under', 'la valise': 'the suitcase', 'à moi': 'mine', 'à toi': 'yours', 'combien ?': 'how much', 'dix euros': 'ten euros' },
  ja: { 'ねこ': 'cat', 'かさ': 'umbrella', 'たこ': 'octopus', 'です': 'am, is', 'か': '?', 'おなまえ': 'name', 'は？': 'and…?', 'きょうと': 'Kyoto', 'おきなわ': 'Okinawa', 'から': 'from', 'きました': 'came', 'どこ': 'where', 'おちゃ': 'tea', 'を': '(what you want)', 'ください': 'give me', 'います': 'there is (alive)', 'あります': 'there is (thing)', 'コーヒー': 'coffee', 'が': '(that)', 'すき': 'like', 'じゃない': 'not', 'きく': 'Kiku', 'さん': 'Mrs.', 'は': '(about her)', 'だんご': 'dango', 'みっつ': 'three', 'あたま': 'head', 'おなか': 'belly', 'いたい': 'hurts', 'かばん': 'suitcase', 'の': '’s', 'うえ': 'top', 'なか': 'inside', 'した': 'underneath', 'わたし': 'me', 'あなた': 'you', 'いくら': 'how much', 'ひゃく': 'a hundred', 'えん': 'yen' }
};
if (typeof module !== 'undefined') module.exports = { VIAJES, GLOSA, TEMAS_O, GLOSA_EN };
