/* ── EL GUION DEL ESPAÑOL (se explica en inglés): en qué orden se enseña ── (cómo se escribe: cursos/ja/guion.js y js/leccion.js) */
const GUION = (v, x) => ({
  1: [
    { n: 'Say who you are', por: 'Chela doesn’t know you and doesn’t speak English. Introduce yourself.', s: [0,
      { k: 'aprende', w: [['hello', 'hello', 'Say “OH-la”. The H is always silent in Spanish.', ['Hola, Chela.', 'Hello, Chela.']], ['soy', 'I am', 'One word does the job of two: the “I” is already inside.', ['Soy Chela.', 'I’m Chela.']], ['¡Mucho gusto!', 'nice to meet you', 'Literally “much pleasure”. Say it when you meet someone.'], ['¡No!', 'no', 'Same word, shorter O.']] },
      { k: 'explica', t: 'You don’t need “I”', d: 'In English you must say who: “I am Chela”. In Spanish the verb already tells you. “Soy” can only be “I am”.', f: [['Soy', 'I am', 'v'], ['Chela', 'Chela', 'n']], e: [['Soy Chela.', 'I’m Chela.'], ['Soy Wilmer.', 'I’m Wilmer.']], ojo: '“Yo” means “I”. You can add it to insist: “Yo soy Wilmer”. Most of the time, leave it out.' },
      { k: 'practica', r: [['h', '___ Wilmer.', 'I’m Wilmer.', 'Soy', ['Hola', 'Mucho'], '“Soy” is “I am”, in one word.'], ['o', 'Hola, soy Chela.', 'Hi, I’m Chela.', 'Greeting, “soy”, name.']] },
      2] },
    { n: 'Be something else', por: 'Here you turn into whatever you say. Wilmer lost his bus key.', s: [
      { k: 'aprende', w: [['key', 'a key', 'Say “YA-veh”. Double L sounds like the Y in “yes”.', ['Soy una llave.', 'I’m a key.']], ['hat', 'a hat', 'Say “som-BREH-ro”.'], ['icecream', 'an ice cream', 'Say “eh-LAH-do”. Silent H again.'], ['coffee', 'a coffee', 'Say “kah-FEH”.'], ['sun', 'the sun', 'Say “el sol”.']] },
      { k: 'explica', t: 'UN or UNA', d: 'Every noun is masculine or feminine, even the furniture. “A” is UN for one group and UNA for the other. Learn the word together with its UN or UNA.', f: [['un', 'a', 'p'], ['sombrero', 'hat', 'n']], e: [['un sombrero', 'a hat'], ['una llave', 'a key'], ['una manzana', 'an apple']], ojo: 'Words ending in -O usually take UN, and in -A usually UNA. The rest, like “llave”, you just learn.' },
      1, 3,
      { k: 'practica', r: [['h', 'Soy ___ llave.', 'I’m a key.', 'una', ['un', 'el'], '“Llave” is feminine: UNA.'], ['h', 'Soy ___ sombrero.', 'I’m a hat.', 'un', ['una', 'la'], 'Ends in -O: UN.']] },
      { k: 'aprende', t: 'What they’ll shout at you', w: [['¡No hay llave!', 'there’s no key!', '“Hay” sounds like “eye”. “No hay” means there isn’t any.'], ['¡No hay luz!', 'there’s no light!', '“Luz” is light. In Venezuela it also means electricity.']] },
      4, 6] },
    { n: 'Ask who someone is', por: `There’s ${v.es} at your table. Somebody has to ask.`, s: [
      { k: 'aprende', w: [['quien', 'who?', 'Say “kyen”. It asks about a person.'], ['que', 'what?', 'Say “keh”. It asks about a thing.'], ['eres', 'you are', 'Say “EH-res”. Like “soy”, the “you” is inside.', ['Eres Wilmer.', 'You’re Wilmer.']], ['como', 'how?', 'Say “KOH-mo”.'], ['tellamas', 'you call yourself', 'Say “teh YA-mas”.', ['¿Cómo te llamas?', 'What’s your name?']]] },
      7,
      { k: 'explica', t: 'Asking a name', d: 'English asks “what is your name?”. Spanish asks “how do you call yourself?”. Learn it as one chunk.', f: [['¿Cómo', 'how', 'q'], ['te llamas?', 'you call yourself', 'v']], e: [['¿Cómo te llamas?', 'What’s your name?'], ['¿Quién eres?', 'Who are you?']], ojo: 'Spanish opens questions with an upside-down ¿, so you know what’s coming before you start reading.' },
      { k: 'practica', r: [['h', '¿ ___ eres?', 'Who are you?', 'Quién', ['Qué', 'Cómo'], 'You’re asking about a person: QUIÉN.'], ['h', '¿Cómo te ___ ?', 'What’s your name?', 'llamas', ['eres', 'soy'], '“How do you call yourself?”'], ['o', '¿Cómo te llamas?', 'What’s your name?', 'How, yourself, you call.']] },
      8] },
    { n: 'Your first conversation', por: 'No cards now. Wilmer talks and you answer.', s: [
      { k: 'aprende', w: [['mesa siete', 'table seven', 'That’s you. “Mesa” is table.', 0, '#7'], ['tu almuerzo', 'your lunch', '“Tu” is “your”. “Almuerzo” is lunch.', ['Soy tu almuerzo.', 'I’m your lunch.']], ['Sí.', 'yes', 'Say “see”.'], ['es', 'is, it is', 'No “it” needed: “es” is enough.', ['¿Es tu almuerzo?', 'Is it your lunch?']]] },
      { k: 'practica', r: [['e', '¿Cómo te llamas?', 'What’s your name?', ['Who are you?', 'Is it your lunch?'], 0], ['e', 'Soy tu almuerzo.', 'I’m your lunch.', ['Is it your lunch?', 'I’m at your table.'], 0], ['q', 'They ask: ¿Cómo te llamas? What do you say?', 'Soy {N}.', ['Mesa siete.', 'Sí.'], 'They want your name: SOY and your name.']] },
      9, { k: 'repaso' }, 5, 10] }
  ],
  2: [
    { n: 'Say where you’re from', por: 'The bus door opens to whatever place you say. Choose somewhere cool.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['de', 'from, of', 'One small word for both.', ['Soy de Maracaibo.', 'I’m from Maracaibo.']], ['maracaibo', 'Maracaibo', 'The hottest city in the country. Say “ma-ra-KAI-bo”.'], ['merida', 'Mérida', 'Up in the Andes. Bring a coat.'], ['margarita', 'Margarita', 'An island. Also, yes, the drink.'], ['¡Calor!', 'it’s hot!', 'Literally “heat”. Say “ka-LOR”.']] },
      { k: 'explica', t: '“Soy de…”', d: 'Same order as English: I’m, from, place. And again, no “I”.', f: [['Soy', 'I’m', 'v'], ['de', 'from', 'x'], ['Mérida', 'Mérida', 'n']], e: [['Soy de Mérida.', 'I’m from Mérida.'], ['Soy de Margarita.', 'I’m from Margarita.']] },
      2,
      { k: 'practica', r: [['h', 'Soy ___ Maracaibo.', 'I’m from Maracaibo.', 'de', ['un', 'es'], 'DE ties you to your place.'], ['q', 'Which one is cold?', 'Mérida', ['Maracaibo', 'Margarita'], 'Mérida is up in the mountains.'], ['o', 'Soy de Mérida.', 'I’m from Mérida.', 'I’m, from, place.']] },
      3] },
    { n: 'Ask by raising your voice', por: 'Three passengers got on without a ticket. Find out where they’re from.', s: [
      { k: 'aprende', w: [['Eres de Caracas.', 'you’re from Caracas', '“Eres” is “you are”, for friends and family.'], ['No soy de Caracas.', 'I’m not from Caracas', 'Put NO before the verb. That’s all.'], ['canaima', 'Canaima', 'Jungle and the tallest waterfall in the world.'], ['¡Adiós!', 'goodbye!', 'Say “ah-DYOS”.']] },
      { k: 'explica', t: 'Same words, going uphill', d: 'English shuffles words to ask: “you are” becomes “are you”. Spanish moves nothing. Your voice climbs at the end.', f: [['¿Eres', 'are you', 'v'], ['de', 'from', 'x'], ['Caracas?', 'Caracas', 'n']], e: [['Eres de Caracas.', 'You’re from Caracas.'], ['¿Eres de Caracas?', 'Are you from Caracas?']] },
      6,
      { k: 'practica', r: [['h', '___ soy de Mérida.', 'I’m not from Mérida.', 'No', ['Sí', 'De'], 'NO goes right before the verb.'], ['e', '¿Eres de Margarita?', 'Are you from Margarita?', ['I’m from Margarita.', 'You’re not from Margarita.'], 0]] },
      7] },
    { n: 'Ask “where from?”', por: 'Aurora was watching the mountain when it vanished. Talk to her.', s: [5,
      { k: 'aprende', w: [['donde', 'where?', 'Say “DON-deh”.'], ['¿De dónde eres?', 'where are you from?', 'Word by word: “from where are you?”.']] },
      8,
      { k: 'explica', t: 'The “from” goes first', d: 'English leaves “from” hanging at the end. Spanish puts DE at the very front and never leaves it alone.', f: [['¿De', 'from', 'x'], ['dónde', 'where', 'q'], ['eres?', 'are you', 'v']], e: [['¿De dónde eres?', 'Where are you from?'], ['Soy de Mérida.', 'I’m from Mérida.']] },
      { k: 'practica', r: [['h', '¿ ___ dónde eres?', 'Where are you from?', 'De', ['En', 'Un'], '“From” comes first in Spanish.'], ['o', '¿De dónde eres?', 'Where are you from?', 'From, where, are you.']] },
      9] },
    { n: 'Talk to Aurora', por: 'She saw someone. Let’s see how much she tells you.', s: [
      { k: 'aprende', w: [['una persona', 'a person', 'Always feminine, even if it’s a man.', ['una persona nueva', 'a new person']], ['con un libro', 'with a book', '“Con” is with. “Libro” is book.'], ['No sé.', 'I don’t know', 'Say “no seh”. Very useful this week.'], ['¿Quién es?', 'who is it?', '“Es” is he is, she is and it is.']] },
      { k: 'practica', r: [['e', 'Una persona con un libro.', 'A person with a book.', ['A person with a hat.', 'Whose book is it?'], 0], ['q', 'They ask if you’re from Caracas. You’re not. What do you say?', 'No, no soy de Caracas.', ['Sí, soy de Caracas.', '¿Quién es?'], 'Two NOs: one answers, the other goes with the verb.'], ['o', '¿Quién es?', 'Who is it?', 'Who, is.']] },
      10, { k: 'repaso' }, 4, 11] }
  ],
  3: [
    { n: 'Order politely', por: 'Chela calls everyone “my love”, but no “please”, no arepa.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['quiero', 'I want', 'Say “KYEH-ro”. Perfectly polite with “por favor”.', ['Quiero una arepa.', 'I want an arepa.']], ['porfavor', 'please', 'Say “por fa-VOR”.'], ['arepita', 'an arepa', 'A round corn bread, stuffed with anything. Breakfast, lunch and dinner.']] },
      { k: 'explica', t: 'I want + thing + please', d: 'Same order as English. The -O at the end of “quierO” is the “I”. You’ll see that O a lot.', f: [['Quiero', 'I want', 'v'], ['un café', 'a coffee', 'n'], ['por favor', 'please', 'x']], e: [['Quiero un café, por favor.', 'I want a coffee, please.'], ['Una arepa, por favor.', 'An arepa, please. (also fine)']] },
      2,
      { k: 'practica', r: [['h', '___ una arepa, por favor.', 'I want an arepa, please.', 'Quiero', ['Soy', 'Eres'], '“Soy una arepa” would turn you into one.'], ['o', 'Quiero un café, por favor.', 'I want a coffee, please.', 'I want, the thing, please.']] },
      3] },
    { n: 'Ask what they want', por: `${v.nom} hasn’t eaten a thing since arriving.`, s: [
      { k: 'aprende', w: [['quieres', 'you want', 'Say “KYEH-res”. The -ES is the “you”.', ['¿Quieres un café?', 'Do you want a coffee?']], ['¿Qué quieres?', 'what do you want?', 'No “do”. Just “what you want?”.'], ['mango', 'a mango', 'In Venezuela they fall on your car.']] },
      { k: 'explica', t: 'The person lives in the ending', d: 'The verb changes its last letters to say who. That’s why Spanish can drop “I” and “you”.', f: [['quier-o', 'I want', 'p'], ['quier-es', 'you want', 'v']], e: [['Quiero un mango.', 'I want a mango.'], ['¿Quieres un mango?', 'Do you want a mango?']], ojo: 'There is no “do” in Spanish questions. Don’t look for it.' },
      5,
      { k: 'practica', r: [['h', '¿ ___ un café?', 'Do you want a coffee?', 'Quieres', ['Quiero', 'Eres'], 'You’re asking someone else: -ES.'], ['h', '¿ ___ quieres?', 'What do you want?', 'Qué', ['Quién', 'Dónde'], 'A thing is missing: QUÉ.'], ['o', '¿Qué quieres?', 'What do you want?', 'What, you want.']] },
      6] },
    { n: 'Wait the tables', por: 'Chela hands you the apron. Three customers at once.', s: [
      { k: 'aprende', w: [['jugo', 'a juice', 'Say “HOO-go”. The J is a strong H.'], ['un café o una arepa', 'a coffee or an arepa', '“O” is “or”.'], ['Sí, por favor.', 'yes, please', 'To accept.'], ['No, gracias.', 'no, thank you', 'Say “GRAH-syas”.']] },
      { k: 'practica', r: [['e', 'Quiero una arepa o un jugo.', 'I want an arepa or a juice.', ['Do you want an arepa?', 'I want an arepa and a juice.'], 0], ['q', 'They offer you a coffee and you don’t want it. What do you say?', 'No, gracias.', ['Sí, por favor.', 'Quiero un café.'], 'Short and polite.']] },
      7] },
    { n: 'The interrogation', por: 'Chela is asking who wanted a mountain. Your backpack is making noises.', s: [
      { k: 'aprende', w: [['una montaña', 'a mountain', 'Ñ sounds like the “ny” in “canyon”.'], ['¿Y tú?', 'and you?', '“Y” is “and”, and sounds like “ee”.'], ['mi amor', 'my love', 'What Chela calls everyone. Don’t get ideas.'], ['Muy bien.', 'very good', 'Say “mwee byen”.']] },
      { k: 'practica', r: [['e', '¿Quieres una montaña?', 'Do you want a mountain?', ['Where is the mountain?', 'I want a mountain.'], 0], ['o', '¿Y qué quieres, mi amor?', 'So what do you want, my love?', 'And, what, you want, my love.']] },
      9, { k: 'repaso' }, 8, 10] }
  ],
  4: [
    { n: 'The truth', por: 'Something is in your backpack. First, a quick warm-up.', s: [0, { k: 'calienta' }, 1, 2] },
    { n: 'Use everything', por: 'Three problems in a row. You already have the pieces.', s: [
      { k: 'aprende', w: [['¡Otra vez!', 'again!', 'Literally “another time”.'], ['¡Se fue la luz!', 'the power’s out!', 'Literally “the light left”.'], ['El Ávila tiene calor.', 'El Ávila is hot', 'In Spanish you HAVE heat: “tiene calor”.']] },
      { k: 'explica', t: 'Your three tools', d: 'You’ve solved everything so far with these. The only thing that changes is what comes after.', f: [['Soy…', 'be something', 'v'], ['Soy de…', 'be from a place', 'x'], ['Quiero…', 'ask for something', 'n']], e: [['Soy el sol.', 'I’m the sun.'], ['Soy de Mérida.', 'I’m from Mérida.'], ['Quiero un café, por favor.', 'I want a coffee, please.']] },
      { k: 'practica', r: [['q', 'It’s dark. Which one helps?', 'Soy el sol.', ['Soy de Mérida.', 'Soy un café.'], 'If you’re the sun, there’s light.'], ['q', 'It’s boiling hot. Which one helps?', 'Soy de Mérida.', ['Soy de Maracaibo.', 'Quiero un café.'], 'The door opens up in the Andes.']] },
      4] },
    { n: 'Talk to the mountain', por: 'It’s big and a little offended. Answer however you like.', s: [
      { k: 'aprende', w: [[v.t, v.es, `That’s ${v.nom}, the thing you ordered without knowing it.`, 0, x], ['el norte', 'the north', 'In Caracas, north is wherever El Ávila is.'], ['aquí', 'here', 'Say “ah-KEE”.', ['Soy de aquí.', 'I’m from here.']], ['Está bien.', 'it’s fine, okay', 'You’ll hear it all day long.']] },
      { k: 'practica', r: [['q', 'They ask: ¿De dónde eres? What do you say?', 'Soy de {C}.', ['Soy {N}.', 'No, gracias.'], 'They want a place: SOY DE.'], ['e', `¿Quieres ${v.t}?`, `Do you want ${v.es}?`, [`Are you ${v.es}?`, `I want ${v.es}.`], 0]] },
      5, 3] },
    { n: 'Say whose it is', por: 'You said “Es mía” and the mountain obeyed. Take it back.', s: [
      { k: 'aprende', w: [['Es mía.', 'it’s mine', '“Mía” ends in -A because “montaña” is feminine.'], ['¿De quién es?', 'whose is it?', 'Word by word: “of whom is it?”.'], ['todos', 'everyone, all', 'Say “TOH-dos”.', ['Es de todos.', 'It’s everyone’s.']]] },
      { k: 'explica', t: 'DE also says who owns it', d: 'Spanish has no ’s. “Chela’s arepa” becomes “the arepa of Chela”: la arepa de Chela.', f: [['Es', 'it’s', 'v'], ['de', 'of', 'x'], ['Chela', 'Chela', 'n']], e: [['Es de Chela.', 'It’s Chela’s.'], ['¿De quién es?', 'Whose is it?']] },
      { k: 'practica', r: [['h', 'Es ___ Wilmer.', 'It’s Wilmer’s.', 'de', ['un', 'mía'], 'No ’s in Spanish: DE + owner.'], ['o', '¿De quién es la montaña?', 'Whose mountain is it?', 'Of, whom, is, the mountain.']] },
      6, { k: 'repaso' }, 7] }
  ],
  5: [
    { n: 'One to six', por: 'The sea is gone and everyone wants a room. You’ll need numbers.', s: [0, { k: 'calienta' },
      { k: 'aprende', w: [['uno', 'one', 'Say “OO-no”.', 0, '#1'], ['dos', 'two', 'Say “dohs”.', 0, '#2'], ['n3', 'three', 'Say “trehs”.', 0, '#3'], ['cuatro', 'four', 'Say “KWA-tro”.', 0, '#4'], ['n5', 'five', 'Say “SEEN-ko”.', 0, '#5'], ['seis', 'six', 'Say “says”.', 0, '#6']] }] },
    { n: 'Seven to twelve', por: 'Marisol leaves you at the desk with all the keys.', s: [
      { k: 'aprende', w: [['siete', 'seven', 'That was your table.', 0, '#7'], ['n8', 'eight', 'Say “OH-cho”.', 0, '#8'], ['nueve', 'nine', 'Say “NWEH-veh”.', 0, '#9'], ['diez', 'ten', 'Say “dyes”.', 0, '#10'], ['once', 'eleven', 'Say “ON-seh”. Nothing to do with English “once”.', 0, '#11'], ['doce', 'twelve', 'Say “DOH-seh”.', 0, '#12']] },
      { k: 'aprende', t: 'What the guests say', w: [['Habitación tres, por favor.', 'room three, please', 'Say “ah-bee-ta-SYON”. The number goes after, like in English.'], ['¡Perdón!', 'sorry!', 'If you hear “perdón”, the number before it no longer counts. Wait for the end.']] },
      { k: 'practica', r: [['q', 'You hear: Habitación tres. ¡No, perdón! La ocho. Which key?', '8', ['3', '11'], 'They changed their mind: the last number counts.'], ['e', 'Habitación doce, por favor.', 'Room twelve, please.', ['Room two, please.', 'Room ten, please.'], 0]] },
      2] },
    { n: 'Tell the time', por: 'The sea said it would be back at five. So make it five.', s: [
      { k: 'aprende', w: [['Son las tres.', 'it’s three o’clock', 'Word by word: “they are the three”.', 0, '#3:00'], ['Es la una.', 'it’s one o’clock', 'Only one hour, so singular: ES LA.', 0, '#1:00'], ['a las cinco', 'at five', '“A” plus “las” plus the hour.', ['Vuelvo a las cinco.', 'I’ll be back at five.']]] },
      { k: 'explica', t: 'SON LAS… except at one', d: 'Hours are plural, so they use SON LAS. One o’clock is a single hour, so it gets ES LA.', f: [['Son', 'they are', 'v'], ['las', 'the', 'p'], ['cinco', 'five', 'n']], e: [['Son las cinco.', 'It’s five o’clock.'], ['Es la una.', 'It’s one o’clock.']], ojo: 'It’s feminine because the hidden word is “horas”, hours.' },
      1,
      { k: 'practica', r: [['h', '___ ocho.', 'It’s eight o’clock.', 'Son las', ['Es la', 'Soy'], 'Eight hours: plural.'], ['h', '___ una.', 'It’s one o’clock.', 'Es la', ['Son las', 'Hay'], 'Just one hour: singular.'], ['o', 'Son las cinco.', 'It’s five o’clock.', 'They are, the, five.']] },
      3] },
    { n: 'Ask the time', por: 'Pancho was the last one on the beach. Ask him, and watch what he answers.', s: [
      { k: 'aprende', w: [['hora', 'hour, time', 'Say “OH-ra”. Silent H.'], ['¿Qué hora es?', 'what time is it?', 'Word by word: “what hour is?”.'], ['¡Tengo hambre!', 'I’m hungry!', 'You HAVE hunger: “tengo” is “I have”.']] },
      { k: 'explica', t: 'Ask with ES, answer with SON', d: 'The question is always singular, “¿qué hora es?”. The answer is almost always plural. Nobody knows why. Nobody has complained.', f: [['¿Qué', 'what', 'q'], ['hora', 'time', 'n'], ['es?', 'is it', 'v']], e: [['¿Qué hora es?', 'What time is it?'], ['Son las ocho.', 'It’s eight o’clock.']] },
      { k: 'practica', r: [['h', '¿Qué ___ es?', 'What time is it?', 'hora', ['mesa', 'mar'], '“Hora” is the time on the clock.'], ['o', '¿Qué hora es?', 'What time is it?', 'What, hour, is.']] },
      5] },
    { n: 'Checking in', por: 'Marisol gives you a room. There’s a small problem with the water.', s: [
      { k: 'aprende', w: [['la siete o la ocho', 'number seven or number eight', '“La” stands for “la habitación”.'], ['No hay agua.', 'there’s no water', 'At a beach hotel. Without a sea.'], ['¡Buenas noches!', 'good night, good evening', 'For arriving and for leaving.'], ['en el baño', 'in the bathroom', '“Baño” has that Ñ again.', ['Hay una persona en el baño.', 'There’s someone in the bathroom.']]] },
      { k: 'practica', r: [['q', 'They ask: ¿La habitación siete o la ocho? What do you say?', 'La siete, por favor.', ['Son las siete.', 'Soy de aquí.'], '“Son las siete” would be the time.'], ['e', '¡Perdón! ¿Qué hora es?', 'Sorry! What time is it?', ['Sorry! It’s late.', 'Sorry! Which room?'], 0]] },
      6, { k: 'repaso' }, 4, 7] }
  ],
  6: [
    { n: 'Say what there is', por: 'Whatever you name appears. Tito needs somewhere to lie down.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['hay', 'there is, there are', 'Sounds like “eye”.', ['Hay un coco.', 'There’s a coconut.']], ['coco', 'a coconut', 'Say “KOH-ko”.'], ['hamaca', 'a hammock', 'Say “ah-MAH-ka”. Silent H.'], ['gafas', 'sunglasses', 'Plural, like in English.']] },
      { k: 'explica', t: 'HAY never changes', d: 'English has “there is” and “there are”. Spanish has one word for one coconut or a thousand.', f: [['Hay', 'there is / are', 'v'], ['una', 'a', 'p'], ['hamaca', 'hammock', 'n']], e: [['Hay una hamaca.', 'There’s a hammock.'], ['Hay mil cocos.', 'There are a thousand coconuts.'], ['No hay mar.', 'There’s no sea.']] },
      2,
      { k: 'practica', r: [['h', '___ una hamaca.', 'There’s a hammock.', 'Hay', ['Es', 'Son'], '“Es una hamaca” would be “it’s a hammock”.'], ['o', 'No hay mar.', 'There’s no sea.', 'No, there is, sea.']] },
      3] },
    { n: 'Say where it is', por: 'Things keep turning up in odd places. Pancho tells you where.', s: [
      { k: 'aprende', w: [['esta', 'is (somewhere, right now)', 'Say “es-TAH”. Another “is”, for location.', ['El coco está aquí.', 'The coconut is here.']], ['encima de la hamaca', 'on top of the hammock', 'Say “en-SEE-ma deh”.'], ['debajo del bote', 'under the boat', '“Del” is DE + EL, squashed. “Bote” is boat.'], ['en la cava', 'in the cooler', '“En” is in, on and at. One less thing to choose.'], ['en la maleta', 'in the suitcase', '“Maleta” is suitcase.']] },
      { k: 'explica', t: 'HAY or ESTÁ', d: 'HAY says something exists. ESTÁ says where a thing you both know is.', f: [['El coco', 'the coconut', 'n'], ['está', 'is', 'v'], ['en la cava', 'in the cooler', 'x']], e: [['Hay un coco.', 'There’s a coconut.'], ['El coco está en la cava.', 'The coconut is in the cooler.']], ojo: 'Quick trick: after HAY comes UN or UNA. Before ESTÁ comes EL or LA.' },
      5,
      { k: 'practica', r: [['h', 'El coco ___ en la cava.', 'The coconut is in the cooler.', 'está', ['hay', 'es'], 'Location of a known thing: ESTÁ.'], ['h', '___ un coco en la cava.', 'There’s a coconut in the cooler.', 'Hay', ['Está', 'Es'], 'UN coconut, any coconut: HAY.']] },
      6] },
    { n: 'Talk to Tito', por: 'He has a boat, a uniform and no sea.', s: [
      { k: 'aprende', w: [['mi bote', 'my boat', '“Mi” is my.', ['¿Dónde está mi bote?', 'Where’s my boat?']], ['en la playa', 'on the beach', 'Say “PLAH-ya”.'], ['¿Hay agua?', 'is there any water?', 'Same words as “there’s water”, going uphill.']] },
      { k: 'practica', r: [['e', '¿Dónde está mi bote?', 'Where’s my boat?', ['Is there a boat?', 'My boat is here.'], 0], ['q', 'They ask: ¿Hay agua? And there isn’t any. What do you say?', 'No, no hay agua.', ['Sí, hay agua.', 'No sé.'], 'Two NOs, like before.']] },
      7] },
    { n: 'Find the sea', por: 'Pancho knows. He just enjoys being asked.', s: [
      { k: 'aprende', w: [['elmar', 'the sea', 'Say “el mar”.'], ['Yo sé todo.', 'I know everything', '“Todo” is everything. Pancho’s motto.']] },
      { k: 'explica', t: '¿Dónde está…?', d: 'To look for something: DÓNDE, then ESTÁ, then the thing. The answer uses the same ESTÁ.', f: [['¿Dónde', 'where', 'q'], ['está', 'is', 'v'], ['el mar?', 'the sea', 'n']], e: [['¿Dónde está el mar?', 'Where is the sea?'], ['El mar está en el baño.', 'The sea is in the bathroom.']] },
      { k: 'practica', r: [['h', '¿Dónde ___ el mar?', 'Where is the sea?', 'está', ['hay', 'son'], 'You’re looking for something you both know.'], ['o', '¿Dónde está el mar?', 'Where is the sea?', 'Where, is, the sea.']] },
      8, { k: 'repaso' }, 4, 9] }
  ],
  7: [
    { n: 'Two ways to say “I am”', por: 'Tito said he was fried. He used the wrong word, and it came true.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['estoy', 'I am (right now)', 'Say “es-TOY”. For how or where you are today.', ['Estoy aquí.', 'I’m here.']], ['bien', 'fine, well', 'Say “byen”.', ['Estoy bien.', 'I’m fine.']], ['mal', 'bad, unwell', 'Rhymes with “doll”.'], ['feliz', 'happy', 'Say “feh-LEES”.'], ['triste', 'sad', 'Say “TREES-teh”.']] },
      { k: 'explica', t: 'SOY or ESTOY', d: 'SOY is who you are: your name, where you’re from. ESTOY is how or where you are now: mood, health, place.', f: [['Soy Tito', 'who I am', 'n'], ['Estoy triste', 'how I am now', 'v']], e: [['Soy de Margarita.', 'I’m from Margarita.'], ['Estoy triste.', 'I’m sad.'], ['Estoy en la playa.', 'I’m on the beach.']], ojo: 'Place is always ESTAR, even for a mountain that hasn’t moved in a million years.' },
      2,
      { k: 'practica', r: [['h', '___ feliz.', 'I’m happy (today).', 'Estoy', ['Soy', 'Hay'], 'A mood: ESTOY.'], ['h', '___ de Margarita.', 'I’m from Margarita.', 'Soy', ['Estoy', 'Está'], 'Where you’re from doesn’t wash off: SOY.'], ['o', 'Estoy en la playa.', 'I’m on the beach.', 'I am, in, the beach.']] },
      3] },
    { n: 'Look after the guests', por: 'Three guests, three moods. Give each one what they need.', s: [
      { k: 'aprende', w: [['Estoy cansado.', 'I’m tired', 'A man says “cansado”, a woman “cansada”.'], ['Tengo frío.', 'I’m cold', 'You HAVE cold. Same as hunger and heat.'], ['No quiero café.', 'I don’t want coffee', 'No “don’t”: just NO before the verb.'], ['abrigo', 'a coat', 'Say “ah-BREE-go”.']] },
      { k: 'explica', t: 'In Spanish you HAVE cold', d: 'English is cold, hungry and hot. Spanish has cold, has hunger and has heat, all with TENGO.', f: [['Tengo', 'I have', 'v'], ['frío', 'cold', 'n']], e: [['Tengo frío.', 'I’m cold.'], ['Tengo hambre.', 'I’m hungry.'], ['Tengo calor.', 'I’m hot.']], ojo: '“Soy frío” would mean you’re a cold person. In this hotel, literally.' },
      { k: 'practica', r: [['h', '___ frío.', 'I’m cold.', 'Tengo', ['Estoy', 'Soy'], 'Cold is something you have.'], ['q', 'A guest says: Estoy cansado. What do they need?', 'una hamaca', ['un helado', 'un abrigo'], 'They’re tired: somewhere to lie down.']] },
      5] },
    { n: 'Ask how someone is', por: 'Nobody has asked Marisol all day.', s: [
      { k: 'aprende', w: [['estas', 'you are (right now)', 'Say “es-TAHS”.'], ['¿Cómo estás?', 'how are you?', 'The most useful question in the language.'], ['más', 'more', 'With an accent.', ['¿Más café?', 'More coffee?']]] },
      { k: 'explica', t: 'Careful: ¿CÓMO ESTÁS?', d: '“¿Cómo estás?” asks about today. “¿Cómo eres?” asks what you’re like as a person, which is a much longer conversation.', f: [['¿Cómo', 'how', 'q'], ['estás?', 'are you now', 'v']], e: [['¿Cómo estás?', 'How are you?'], ['Estoy bien, gracias.', 'I’m fine, thank you.']] },
      { k: 'practica', r: [['h', '¿Cómo ___ ?', 'How are you?', 'estás', ['eres', 'estoy'], 'You’re asking about today, and about YOU.'], ['o', 'Estoy bien, gracias.', 'I’m fine, thank you.', 'I am, fine, thanks.']] },
      6] },
    { n: 'Talk to the sea', por: 'It’s in the bathtub and it doesn’t want visitors.', s: [
      { k: 'aprende', w: [['Todos quieren…', 'everybody wants…', 'Ending -EN: they. You’ve met -O, -ES and now -EN.', ['Todos quieren fotos.', 'Everybody wants photos.']], ['una foto', 'a photo', 'Ends in -O but takes UNA, because it’s short for “fotografía”.'], ['pescado', 'fish (to eat)', 'A live one is “pez”. The sea takes this personally.'], ['Nada.', 'nothing', 'Say “NAH-da”.']] },
      { k: 'practica', r: [['e', 'Todos quieren pescado.', 'Everybody wants fish.', ['I want fish.', 'Everybody is a fish.'], 0], ['h', 'Todos ___ fotos.', 'Everybody wants photos.', 'quieren', ['quiero', 'quieres'], 'Many people: -EN.']] },
      7, { k: 'repaso' }, 4, 8] }
  ],
  8: [
    { n: 'Use everything', por: 'The sea is leaving down the drain. Three problems, all yours.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['mucha agua', 'a lot of water', '“Mucho” changes with the word: “mucha agua”, “mucho sol”.'], ['¡Ocupado!', 'occupied!', 'What you shout from the bathroom.']] },
      { k: 'explica', t: 'Your new tools', d: 'You’ve solved the whole inn with these.', f: [['Hay…', 'there is', 'v'], ['Está en…', 'it’s in', 'x'], ['Estoy…', 'I am now', 'n']], e: [['Hay un coco.', 'There’s a coconut.'], ['El mar está en el baño.', 'The sea is in the bathroom.'], ['Estoy bien.', 'I’m fine.']] },
      { k: 'practica', r: [['q', 'You need a key and there isn’t one. Which one helps?', 'Hay una llave.', ['No hay llave.', 'Estoy bien.'], 'HAY makes things appear.'], ['q', 'Someone in the bathroom asks who you are. What do you say?', 'Soy {N}.', ['Estoy {N}.', 'Hay {N}.'], 'Your name is a tattoo: SOY.']] },
      2] },
    { n: 'What nobody asked', por: 'Everyone wants something from the sea. Be the first to ask it something else.', s: [3,
      { k: 'aprende', w: [['Todos quieren algo.', 'everybody wants something', '“Algo” is something. “Nada” is nothing.'], ['¿Yo?', 'me?', 'For when nobody ever asks you anything.']] },
      { k: 'practica', r: [['q', 'You want to know how the sea is feeling today. What do you ask?', '¿Cómo estás?', ['¿Quién eres?', '¿Qué quieres?'], 'Today’s mood: ESTÁS.']] },
      4] },
    { n: 'A real conversation', por: 'The sea wants to talk. Everything it asks, you can answer.', s: [
      { k: 'aprende', w: [['Gracias por preguntar.', 'thanks for asking', '“Preguntar” is to ask.'], ['Hay gente.', 'there are people', '“Gente” is people, but singular. Say “HEN-teh”.'], ['un capitán', 'a captain', 'Tito, for example.'], ['también', 'also, too', 'Say “tam-BYEN”.', ['Yo también.', 'Me too.']]] },
      { k: 'practica', r: [['e', '¿Hay gente en la playa?', 'Are there people on the beach?', ['Where is the beach?', 'There’s no one here.'], 0], ['o', 'Son las cinco.', 'It’s five o’clock.', 'They are, the, five.']] },
      5] },
    { n: 'The three notes', por: 'Now you can read what the sea wrote. And what you’d write back.', s: [
      { k: 'aprende', w: [['¡Por fin!', 'at last!', 'El Ávila says it. Now you can too.'], ['El mar no está.', 'the sea isn’t here', '“No está” is how you say someone is out.']] },
      { k: 'practica', r: [['e', 'El mar no está aquí.', 'The sea isn’t here.', ['The sea is here.', 'There is no sea.'], 0], ['e', '¡Por fin!', 'At last!', ['The end.', 'Please!'], 0]] },
      6, { k: 'repaso' }, 7, 8] }
  ]
});
const CLASES = montaClases(HISTORIA, GUION);
if (typeof module !== 'undefined') module.exports = { GUION, CLASES };
