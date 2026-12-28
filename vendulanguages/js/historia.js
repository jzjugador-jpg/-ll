/* ── TABLE 9: la historia entera, como datos ──
   Una viñeta: [fondo, personaje, cara, inglés, español, extra].   Cara: '' normal, 'b' habla sola, 'w' sorpresa.
   extra: {fx: sonido, y: [dibujos al lado], c: efecto en pantalla}.  «X» es lo que pidió el alumno sin saberlo.
   EL SECRETO: la pantalla de registro ERA el pedido. No lo cuentes antes de la clase 4. */
const CLASES = (x, s = {}) => {
  const v = VAR[x], X = x, N = v.t, meQ = v.come;
  return [
  /* ───────────── CLASE 1 ───────────── */
  { id: 1, tit: 'Who are you?', sub: 'Decir quién eres y preguntar un nombre', puede: 'Dices quién eres y preguntas un nombre', pasos: [
    { k: 'escena', b: [
      ['noche', null, '', '3:07 a.m.', 'Tres y siete de la madrugada', { fx: 'grillos' }],
      ['barra', 'dot', '', 'Hello.', 'Hola.', { fx: 'ding' }],
      ['barra', 'dot', '', "I'm Dot.", 'Soy Dot.'],
      ['barra', 'dot', 'w', 'Who are you?', '¿Quién eres tú?', { fx: 'uh' }] ] },
    { k: 'meta', m: 'prensa', items: [{ a: 'I', b: 'am', r: "I'm", miga: 'a', t: "I'm Dot.", q: 'dot', tx: 'La sandwichera junta dos palabras y las aplasta en una.', fin: 'Se cayó la «a». El apóstrofo es la miga que quedó en su lugar.' }] },
    { k: 'meta', m: 'etiqueta', cosas: ['coffee', 'key', 'hat'], tx: "«I'm» es una etiqueta en el pecho. Lo que escribes detrás, eso eres. Aquí, de verdad." },
    { k: 'cartas', f: 'barra', q: 'dot', di: ['Who are you?', '¿Quién eres?'], meta: 'Dile quién eres.', mano: ['hello', 'im', 'name'], ok: ['soy:name'], pista: 'Primero la etiqueta (I’m) y detrás tu nombre.',
      bien: [['barra', 'dot', '', 'Table nine… Hello, Nine!', 'Mesa nueve… ¡Hola, Nueve!'], ['barra', 'dot', '', "You're Nine.", 'Eres Nueve.', { fx: 'sello' }]] },
    { k: 'cartas', f: 'mesa', q: 'walt', di: ['No coffee! No coffee!', '¡No hay café! ¡No hay café!'], cara: 'w', meta: 'Walt quiere café y no hay. En este sitio lo que dices se vuelve real… Arréglalo.', mano: ['im', 'coffee', 'key', 'hat'], ok: ['soy:coffee'], pista: 'Si no hay café, sé tú el café.',
      bien: [['mesa', 'walt', 'w', 'Hello, coffee!', '¡Hola, café!', { y: ['yo_coffee'], fx: 'magia' }], ['mesa', 'walt', '', "I'm Walt.", 'Soy Walt.', { y: ['yo_coffee'] }]] },
    { k: 'random', de: 1 },
    { k: 'meta', m: 'vacio', items: [['who', 'walt', 'pancakes', "I'm Walt."], ['what', 'pancakes', 'dot', 'Pancakes!'], ['who', 'dot', 'coffee', "I'm Dot."]], tx: 'Una pregunta es algo vacío que espera su respuesta. WHO es una silla vacía: falta una persona. WHAT es un plato vacío: falta una cosa.' },
    { k: 'cartas', f: 'puerta', q: 'dot', cara: 'w', di: ['No light! Hello? Hello?', '¡No hay luz! ¿Hola?'], oscuro: 1, meta: 'Se fue la luz. ¿En qué te conviertes?', mano: ['im', 'key', 'sun', 'coffee', 'hello'], ok: ['soy:sun'], pista: '¿Qué cosa de tu mano da luz?',
      bien: [['puerta', 'dot', '', 'Hello, sun.', 'Hola, sol.', { y: ['yo_sun'], fx: 'magia' }], ['mesa', X, '', '…', '…', { fx: 'uh' }], ['mesa', 'walt', 'w', x === 'sandwich' ? 'Who is this?!' : `It's ${N}!`, x === 'sandwich' ? '¡¿Quién es este?!' : `¡Es ${v.es}!`, { fx: 'grito' }]] },
    { k: 'cartas', f: 'mesa', q: X, di: ['Hello.', 'Hola.'], meta: 'Alguien nuevo está sentado en tu mesa. Averigua quién es.', mano: ['who', 'whats', 'areyou', 'yname', 'im', 'coffee'], ok: ['quien', 'nombre'], pista: 'Hay dos caminos: la silla vacía (Who…) o el plato vacío (What’s…).',
      bien: [['mesa', X, '', `I'm ${v.nom}.`, `Soy ${v.nom}.`], ['mesa', 'dot', 'w', `Hello, ${v.nom}…`, `Hola, ${v.nom}…`]] },
    { k: 'charla', f: 'mesa', q: 'walt', tx: 'Ahora sin cartas. Walt te habla y tú le contestas.', turnos: [
      { t: 'Hello!', es: '¡Hola!', r: [['Hello.', 'hello|hi|hey']] },
      { t: "I'm Walt. What's your name?", es: 'Soy Walt. ¿Cómo te llamas?', r: [["I'm {N}.", "^(hello |hi )?(i am|my name)", "I'm"]], luego: ['Hello, Nine!', '¡Hola, Nueve!'] },
      { q: X, t: 'Hello, Nine.', es: 'Hola, Nueve.', tuyo: 'Te toca a ti. Pregúntale su nombre.', r: [["What's your name?", 'what.*name'], ['Who are you?', 'who.*you']], luego: [`I'm ${v.nom}.`, `Soy ${v.nom}.`] } ] },
    { k: 'escena', b: [
      ['mesa', 'dot', '', 'Table nine.', 'Mesa nueve.', { fx: 'ding' }],
      ['mesa', 'dot', 'w', 'Who is this?', '¿Quién es este?', { ticket: 'nombre', fx: 'uh' }],
      ['mesa', 'walt', 'w', 'Not me.', 'Yo no.'], ['mesa', X, '', 'Not me.', 'Yo no.'] ] }
  ], gancho: 'Hay una cuenta en la mesa 9 con tu nombre. Aquí todos te llaman Nine. ¿Quién lo escribió?' },

  /* ───────────── CLASE 2 ───────────── */
  { id: 2, tit: 'Where are you from?', sub: 'Decir de dónde eres y preguntar', puede: 'Dices de dónde eres y lo preguntas', pasos: [
    { k: 'escena', b: [
      ['puerta', 'walt', '', 'Goodbye!', '¡Adiós!', { fx: 'puerta' }],
      ['puerta', null, '', '…', '…', { fx: 'pasos' }],
      ['mesa', 'walt', 'w', 'Hello?', '¿Hola?', { fx: 'puerta' }],
      ['mesa', 'dot', '', 'No exit. Not at 3:07.', 'No hay salida. No a las 3:07.'],
      ['mesa', 'dot', '', 'Walt, where are you from?', 'Walt, ¿de dónde eres?'],
      ['mesa', 'walt', '', "I'm from Texas.", 'Soy de Texas.'] ] },
    { k: 'random', de: 1 },
    { k: 'meta', m: 'hilo', items: [['walt', 'Texas', "I'm from Texas."], [X, v.de, `I'm from ${v.de}.`], ['yo', '{C}', "I'm from {C}."]], tx: 'FROM es una liga. Un extremo está en ti y el otro, en el lugar de donde saliste. Aunque te alejes, te devuelve.' },
    { k: 'meta', m: 'sillas', items: [['You', 'are', 'a cowboy', 'walt'], ['You', 'are', 'from Texas', 'walt']], tx: 'Para afirmar: YOU se sienta primero. Para preguntar, cambian de silla. Las palabras son las mismas.' },
    { k: 'cartas', f: 'puerta', q: 'walt', cartel: 'TEXAS ONLY', di: ["I'm from Texas. Are you?", 'Soy de Texas. ¿Y tú?'], meta: 'La puerta solo se abre para gente de Texas. Lo que dices se vuelve real…', mano: ['im', 'youre', 'from', 'texas', 'alaska', 'coffee'], ok: ['soyde:texas'], pista: 'La etiqueta (I’m), la liga (from) y el lugar.',
      bien: [['puerta', 'yo', '', 'Howdy.', 'Qué tal (a lo vaquero).', { y: ['hat'], fx: 'puerta' }], ['barra', 'dot', '', 'Hello, Nine.', 'Hola, Nueve.', { fx: 'ding' }], ['barra', 'yo', 'w', 'What?!', '¡¿Qué?!']] },
    { k: 'cartas', f: 'mesa', q: 'walt', cara: 'w', calor: 1, di: ['Hot! Hot! Hot!', '¡Calor! ¡Calor! ¡Calor!'], meta: 'Walt se está derritiendo. Cámbialo a él, no a ti. Hay dos soluciones.', mano: ['im', 'youre', 'from', 'alaska', 'florida', 'icecream', 'sun'], ok: ['eresde:alaska', 'eres:icecream'], pista: 'Habla de él: You’re… ¿Qué lugar o qué cosa es fría?',
      bien: r => r.o === 'alaska' ? [['mesa', 'walt', '', "Brrr! I'm from Alaska.", '¡Brrr! Soy de Alaska.', { c: 'nieve', fx: 'magia' }]] : [['mesa', 'icecream', '', "I'm ice cream. Thank you.", 'Soy helado. Gracias.', { fx: 'magia', voz: 'walt', y: ['hat'] }]] },
    { k: 'maletas', tx: 'Se mezclaron las maletas de tres clientes. Pregunta de dónde son y devuélvelas.' },
    { k: 'random', de: 2 },
    { k: 'cartas', f: 'mesa', q: 'june', di: ['Hello, Nine.', 'Hola, Nueve.'], meta: 'Una mujer con gafas de sol. De noche. Averigua de dónde es sin decir ningún lugar.', mano: ['where', 'who', 'areyou', 'from', 'im', 'texas'], ok: ['donde'], pista: 'El lugar está vacío: empieza con WHERE. Y la liga va al final.',
      bien: [['mesa', 'june', '', "I'm from here.", 'Soy de aquí.', { fx: 'uh' }]] },
    { k: 'charla', f: 'mesa', q: 'june', tx: 'June se quita un guante. Quiere hablar contigo.', turnos: [
      { t: "I'm June. Where are you from?", es: 'Soy June. ¿De dónde eres?', r: [["I'm from {C}.", 'from', "I'm from {C}."]], luego: ['I know.', 'Lo sé.'] },
      { t: 'Are you from Texas?', es: '¿Eres de Texas?', r: [["No, I'm not.", '^no'], ['Yes, I am.', '^yes']], luego: ['Hmm.', 'Mmm.'] },
      { t: 'Good.', es: 'Bien.', tuyo: 'Pregúntale tú de dónde es.', r: [['Where are you from?', 'where.*(you|from)']], luego: ["I'm from here. From table four.", 'Soy de aquí. De la mesa cuatro.'] } ] },
    { k: 'escena', b: [
      ['mesa', 'june', '', "You're not Nine.", 'Tú no eres Nueve.', { fx: 'uh' }],
      ['mesa', 'june', '', 'I know you.', 'Yo te conozco.', { ticket: 'foto' }] ] }
  ], gancho: 'June tiene una foto tuya en la mesa 9. A las 3:07. Tú no recuerdas esa foto.' },

  /* ───────────── CLASE 3 ───────────── */
  { id: 3, tit: 'What do you want?', sub: 'Pedir y ofrecer', puede: 'Pides algo con educación y ofreces algo', pasos: [
    { k: 'escena', b: [
      ['barra', 'earl', '', 'What do you want?!', '¡¿Qué quieres?!', { fx: 'ding' }],
      ['barra', 'walt', '', 'I want pancakes.', 'Quiero panquecas.'],
      ['barra', 'earl', '', 'No please, no pancakes!', '¡Sin «por favor» no hay panquecas!', { fx: 'grito' }],
      ['barra', 'walt', '', 'I want pancakes, please.', 'Quiero panquecas, por favor.', { fx: 'ding', y: ['pancakes'] }] ] },
    { k: 'random', de: 2 },
    { k: 'meta', m: 'garra', cosas: ['coffee', 'pancakes', 'hat'], tx: '«I want» es la garra de la máquina: agarra lo que quieres. Pero sin moneda no baja. La moneda es PLEASE.' },
    { k: 'meta', m: 'timbre', items: [['you want', 'coffee', 'june'], ['you want', 'a hat', 'walt']], tx: 'DO no se traduce. Es el timbre del mostrador: suena delante y avisa de que viene una pregunta.' },
    { k: 'cartas', f: 'barra', q: 'earl', di: ['What do you want?!', '¡¿Qué quieres?!'], meta: 'Pide algo. Earl no perdona los malos modales.', mano: ['iwant', 'im', 'please', 'coffee', 'pancakes'], ok: ['quieroP:*'], pista: 'La garra, la cosa y, al final, la moneda.',
      bien: r => [['barra', 'earl', '', 'Good.', 'Bien.', { fx: 'ding', y: [r.o] }]] },
    { k: 'cartas', f: 'mesa', q: X, di: ['…', '…'], meta: `${v.nom} no ha pedido nada en toda la noche. Pregúntale qué quiere.`, mano: ['what', 'where', 'do', 'youwant', 'areyou', 'from', 'yname'], ok: ['quequieres'], pista: 'Plato vacío, timbre y garra: tres cartas.',
      bien: [['mesa', X, '', `I want ${CARTA[meQ].t}, please.`, `Quiero ${CARTA[meQ].es}, por favor.`, { y: [meQ], fx: 'magia' }]] },
    { k: 'reparto', tx: 'Tres clientes y una sola bandeja. Escucha qué quiere cada uno: solo hay una forma de que coman los tres.' },
    { k: 'random', de: 3 },
    { k: 'charla', f: 'mesa', q: 'dot', tx: `Dot busca al culpable. ¿Quién pidió ${v.es}?`, turnos: [
      { q: 'dot', t: `Walt! Do you want ${N}?`, es: `¡Walt! ¿Tú quieres ${v.es}?`, oye: ['walt', 'No! No, no, no!', '¡No! ¡No, no, no!'] },
      { q: 'dot', t: `June. Do you want ${N}?`, es: `June. ¿Tú quieres ${v.es}?`, oye: ['june', 'No, thank you.', 'No, gracias.'] },
      { q: 'dot', t: `Nine… do you want ${N}?`, es: `Nueve… ¿tú quieres ${v.es}?`, r: [['No, thank you.', '^no'], ['Yes, please.', '^yes']], luego: ['Hmm.', 'Mmm.'] },
      { q: 'earl', t: 'What do you want, Nine?!', es: '¡¿Qué quieres, Nueve?!', r: [['I want water, please.', 'i want .*please'], ['I want coffee, please.', 'i want .*please']], luego: ['Good. And this is for you.', 'Bien. Y esto es para ti.'] } ] },
    { k: 'escena', b: [
      ['barra', 'dot', 'w', 'The order!', '¡El pedido!', { ticket: 'tapado', fx: 'uh' }],
      ['barra', 'walt', '', 'Ketchup.', 'Kétchup.', { ticket: 'tapado' }],
      ['mesa', 'june', '', "Nine. It's your order.", 'Nueve. Es tu pedido.', { fx: 'uh' }] ] }
  ], gancho: 'El pedido original existe y June dice que es tuyo. Una mancha de kétchup tapa lo más importante.' },

  /* ───────────── CLASE 4 ───────────── */
  { id: 4, tit: 'The last order', sub: 'Nada nuevo: usarlo todo', puede: 'Mantienes una conversación básica: te presentas, preguntas y pides', pasos: [
    { k: 'escena', b: [
      ['mesa', X, '', "I'm big.", 'Soy grande.', { c: 'grande', fx: 'retumba' }],
      ['mesa', 'walt', 'w', 'Too big!', '¡Demasiado grande!', { fx: 'grito' }],
      ['mesa', 'dot', 'w', 'Nine! Help!', '¡Nueve! ¡Ayuda!', { c: 'tiembla' }] ] },
    { k: 'mano', tx: 'Tres problemas y una sola mano. Cada carta que usas, se gasta. Piensa qué guardar.', mano: ['im', 'im', 'from', 'iwant', 'please', 'sun', 'texas', meQ], retos: [
      { f: 'puerta', q: 'dot', cara: 'w', oscuro: 1, di: ['No light! Again!', '¡No hay luz! ¡Otra vez!'], meta: 'Haz que vuelva la luz.', ok: ['soy:sun', 'quieroP:sun'], pista: 'Hay dos formas de tener sol. Una gasta más cartas que la otra.' },
      { f: 'puerta', q: 'walt', cartel: 'TEXAS ONLY', di: ["The door! I'm not from Texas now!", '¡La puerta! ¡Ahora no soy de Texas!'], meta: 'Abre la puerta para que salga el aire caliente.', ok: ['soyde:texas'], pista: 'Etiqueta, liga y lugar.' },
      { f: 'barra', q: 'earl', di: ['What do you want?!', '¡¿Qué quieres?!'], meta: `Pide lo único que calma a ${v.nom}. ¿Recuerdas qué quería?`, ok: ['quieroP:' + meQ], pista: 'Garra, cosa y moneda.' } ] },
    { k: 'random', de: 3 },
    { k: 'escena', b: [['mesa', X, '', `Mmm. ${CARTA[meQ].t[0].toUpperCase() + CARTA[meQ].t.slice(1)}. Thank you.`, `Mmm. ${CARTA[meQ].es[0].toUpperCase() + CARTA[meQ].es.slice(1)}. Gracias.`, { y: [meQ] }], ['mesa', 'june', '', 'Now. The ketchup.', 'Ahora. El kétchup.', { y: ['ketchup'] }]] },
    { k: 'rasca', tx: 'Limpia la mancha con el dedo.' },
    { k: 'revela' },
    { k: 'charla', f: 'mesa', q: 'dot', final: 1, tx: 'Dot saca la libreta. Es la misma pregunta del principio, pero ahora la entiendes.', turnos: [
      { t: "You're not Nine. Who are you?", es: 'No eres Nueve. ¿Quién eres?', r: [["I'm {N}.", '(i am|my name)', "I'm"]], luego: ['Hello! Nice to meet you.', '¡Hola! Mucho gusto.'] },
      { t: 'Where are you from?', es: '¿De dónde eres?', r: [["I'm from {C}.", 'from', "I'm from {C}."]], luego: ["I'm from New Jersey.", 'Yo soy de Nueva Jersey.'] },
      { t: `Do you want ${N}?`, es: `¿Quieres ${v.es}?`, guarda: 'fin', r: [['No, thank you.', '^no', 0, 'no'], ['Yes, please.', '^yes', 0, 'si']], luego: ['Okay.', 'Está bien.'] },
      { t: 'So. What do you want?', es: 'Entonces. ¿Qué quieres?', r: [['I want coffee, please.', 'i want'], ['I want pancakes, please.', 'i want'], ['I want ice cream, please.', 'i want']], luego: ['Good order.', 'Buen pedido.'] },
      { t: 'Anything else?', es: '¿Algo más?', tuyo: 'Nadie le pregunta nunca a Dot. Pregúntale qué quiere ella.', r: [['What do you want?', 'what.*you want'], ['Do you want coffee?', 'do you want.*']], luego: ['Me? … Coffee. Thank you.', '¿Yo? … Café. Gracias.'] } ] },
    { k: 'escena', final: 1, b: s.fin === 'si'
      ? [['mesa', X, '', "I'm happy here.", 'Soy feliz aquí.', { fx: 'magia' }], ['mesa', 'walt', '', `Okay. Hello, ${v.nom}.`, `Está bien. Hola, ${v.nom}.`], ['dia', null, '', '3:08 a.m.', 'Las tres y ocho', { reloj: 1, fx: 'tic' }], ['puerta', 'dot', '', 'Goodbye, my friend.', 'Adiós, mi amigo.', { fx: 'puerta', ticket: 'pagado' }]]
      : [['mesa', X, '', 'Goodbye, Nine.', 'Adiós, Nueve.', { fx: 'magia' }], ['mesa', 'walt', '', `Goodbye, ${v.nom}…`, `Adiós, ${v.nom}…`], ['dia', null, '', '3:08 a.m.', 'Las tres y ocho', { reloj: 1, fx: 'tic' }], ['puerta', 'dot', '', 'Goodbye, my friend.', 'Adiós, mi amigo.', { fx: 'puerta', ticket: 'pagado' }]] }
  ], gancho: '' }
  ];
};
/* ── LO INESPERADO: salta entre actividades. No se puede adivinar, hay que entender la frase ──
   [quién habla, frase, español, [opción buena, otra, otra]]   una opción: [dibujo, dibujo pequeño, dónde] */
const RAROS = {
  1: [['phone', "Hello. I'm a hat.", 'Hola. Soy un sombrero.', [['yo_hat'], ['yo_coffee'], ['yo_key']]], ['phone', "I'm pancakes. Who are you?", 'Soy panquecas. ¿Quién eres tú?', [['yo_pancakes'], ['yo_apple'], ['yo_sun']]],
      ['fish', "Hello, ice cream. I'm a fish.", 'Hola, helado. Soy un pez.', [['fish', 'icecream', 'mano'], ['fish', 'hat', 'cabeza'], ['egg', 'icecream', 'mano']]], ['mug', "I'm coffee. I'm not water.", 'Soy café. No soy agua.', [['mug'], ['yo_water'], ['lamp']]],
      ['egg', "What's your name, apple?", '¿Cómo te llamas, manzana?', [['egg', 'apple', 'mano'], ['egg', 'key', 'mano'], ['lamp', 'apple', 'mano']]]],
  2: [['pigeon', "I'm a cowboy from New York.", 'Soy un vaquero de Nueva York.', [['pigeon', 'hat', 'cabeza'], ['pigeon', 'icecream', 'mano'], ['fish', 'hat', 'cabeza']]], ['cactus', 'Are you a key, apple?', '¿Eres una llave, manzana?', [['apple', 'key', 'mano'], ['apple', 'hat', 'cabeza'], ['coffee', 'key', 'mano']]],
      ['fish', "I'm from the coffee.", 'Soy del café.', [['coffee', 'fish', 'cabeza'], ['pancakes', 'fish', 'cabeza'], ['coffee', 'apple', 'cabeza']]], ['breakfast', "You're the sun. I'm hot!", 'Eres el sol. ¡Tengo calor!', [['breakfast', 'sun', 'cabeza'], ['breakfast', 'water', 'mano'], ['mug', 'sun', 'cabeza']]]],
  3: [['pigeon', 'I want pancakes. I want a key. I want pancakes!', 'Quiero panquecas. Quiero una llave. ¡Quiero panquecas!', [['pigeon', 'pancakes', 'mano'], ['pigeon', 'coffee', 'mano'], ['cactus', 'pancakes', 'mano']]], ['hat', 'I want a hat, please.', 'Quiero un sombrero, por favor.', [['hat', 'hat', 'cabeza'], ['hat', 'apple', 'cabeza'], ['coffee', 'hat', 'cabeza']]],
      ['egg', 'Do you want ice cream, cactus?', '¿Quieres helado, cactus?', [['cactus', 'icecream', 'mano'], ['cactus', 'water', 'mano'], ['egg', 'coffee', 'mano']]], ['fish', "I don't want water. I want coffee.", 'No quiero agua. Quiero café.', [['fish', 'coffee', 'mano'], ['fish', 'water', 'mano'], ['banana', 'coffee', 'mano']]]]
};
/* ── OBJETOS PERDIDOS: sale uno al azar al terminar cada clase; se queda contigo si dices su frase ── */
const PERDIDOS = {
  breakfast: ["I'm breakfast.", 'Soy el desayuno.'], banana: ["Hello? I'm not a phone.", '¿Hola? No soy un teléfono.'], pigeon: ["I'm from New York.", 'Soy de Nueva York.'], mug: ["I'm coffee and I want coffee.", 'Soy café y quiero café.'],
  fish: ["What's your name? I'm Mr. Fish.", '¿Cómo te llamas? Soy el señor Pez.'], egg: ["I'm an egg from Florida.", 'Soy un huevo de Florida.'], lamp: ['Who are you? No light for you.', '¿Quién eres? No hay luz para ti.'], cactus: ['Do you want a hug?', '¿Quieres un abrazo?']
};
const SECRETO = [['mesa', null, '', 'Table four.', 'Mesa cuatro.', { fx: 'uh' }], ['mesa', null, '', 'I want more time. June, 1987.', 'Quiero más tiempo. June, 1987.', { ticket: 'june', voz: 'june' }]];
/* palabra → español, al tocarla en un globo */
const DIC = { hello: 'hola', goodbye: 'adiós', howdy: 'qué tal (vaquero)', "i'm": 'soy / estoy', i: 'yo', am: 'soy / estoy', "you're": 'eres / estás', you: 'tú', are: 'eres / estás', who: 'quién', what: 'qué', "what's": 'cuál es', where: 'dónde', from: 'de (origen)', your: 'tu', name: 'nombre', is: 'es', this: 'este / esto', "it's": 'es', not: 'no', me: 'yo / a mí', no: 'no', yes: 'sí', please: 'por favor', thank: 'gracias (thank you)', want: 'querer', do: 'avisa: viene una pregunta', "don't": 'no', table: 'mesa', nine: 'nueve', four: 'cuatro', coffee: 'café', light: 'luz', pancakes: 'panquecas', water: 'agua', hat: 'sombrero', key: 'llave', sun: 'sol', the: 'el / la', a: 'un / una', an: 'un / una', apple: 'manzana', ice: 'hielo (ice cream: helado)', cream: 'crema (ice cream: helado)', horse: 'caballo', moon: 'luna', sandwich: 'sándwich', exit: 'salida', at: 'a / en', hot: 'caliente / calor', here: 'aquí', know: 'saber / conocer', good: 'bueno / bien', and: 'y', or: 'o', for: 'para', order: 'pedido', big: 'grande', too: 'demasiado', help: 'ayuda', again: 'otra vez', door: 'puerta', now: 'ahora', okay: 'está bien', nice: 'agradable', meet: 'conocer', to: 'a', so: 'entonces', anything: 'algo', else: 'más', happy: 'feliz', my: 'mi', friend: 'amigo', more: 'más', time: 'tiempo', cowboy: 'vaquero', fish: 'pez', egg: 'huevo', breakfast: 'desayuno', phone: 'teléfono', hug: 'abrazo', kitchen: 'cocina', sky: 'cielo', quiet: 'silencio', ketchup: 'kétchup', huh: '¿eh?' };
if (typeof module !== 'undefined') module.exports = { CLASES, RAROS, PERDIDOS, SECRETO, DIC };
