/* ── EL NORTE: la historia entera, como datos (la interfaz va en inglés; lo que dicen los personajes, en español de Venezuela) ──
   UNIDAD 1. LA REGLA: lo que dices en español se cumple, al pie de la letra. Decir tu nombre te devuelve a ser tú.
   EL CASO: a las doce desapareció El Ávila, la montaña de Caracas. Sin montaña no hay norte y todos los buses vuelven a la arepera.
   EL SECRETO: fue el alumno. En el prólogo dijo la única frase de su librito, «¡Qué linda! Es mía.», y la montaña se le metió en la mochila.
   Pistas honestas: la mochila pesa (prólogo), no pasa por la puerta (clase 2), estornuda (clase 3). No lo cuentes antes de la clase 4.
   Una viñeta: [fondo, personaje, cara, español, inglés, extra]. Extra, como en ../js/historia.js */
const FIG = {
  metafora: ['Metaphor', 'Says one thing IS another.', 'Soy un burro.'], simil: ['Simile', 'Says it only LOOKS like it. In Spanish it needs COMO.', '¡Es como un horno!'],
  onomatopeya: ['Onomatopoeia', 'The word sounds like the thing.', '¡Achís!'], personificacion: ['Personification', 'Treats a thing as if it were a person.', 'El Ávila tiene hambre.'], hiperbole: ['Hyperbole', 'Exaggerates on purpose, so you remember.', '¡Quiero un millón de arepas!']
};
const PROLOGO = [{ k: 'escena', b: [
  ['postal', null, '', '', '', { nar: 'Caracas, Venezuela. The big green thing is a mountain: El Ávila. Everyone here uses it to know which way is north.', fx: 'grillos' }],
  ['postal', 'nelson', '', '¡Hola! ¡Mira! ¡El Ávila!', 'Hello! Look! El Ávila!', { nar: 'You’ve been here eleven minutes. You own a backpack and a phrasebook with one page left.' }]
] },
{ k: 'librito', f: 'postal', q: 'nelson', di: ['¿Te gusta?', 'Do you like it?'], tx: 'He’s pointing at the mountain. You’d like to say something nice.', hz: 'Tap your only phrase to say it.', lib: 'USEFUL PHRASES · page 1', t: '¡Qué linda! Es mía.' },
{ k: 'escena', b: [
  ['postal', 'nelson', 'w', '¿Ah, sí?', 'Oh, really?', { nar: 'He laughs. You feel completely fluent. Your backpack feels heavier; must be the phrasebook.' }],
  ['arepera', 'chela', '', '¡Hola, mi amor!', 'Hello, my love!', { nar: 'You’re hungry, so you walk into the first place you see. She calls everybody “my love”. Don’t get ideas.', fx: 'puerta' }]
] }];
const HISTORIA = (x, s = {}) => {
  const v = VAR[x], X = x, N = v.t, meQ = v.come, el = v.t.startsWith('una') ? 'una' : 'un';
  return [
  /* ───────────── CLASE 1 ───────────── */
  { id: 1, f: 'arepera', amb: 'noche', gente: ['chela', 'wilmer', 'aurora', 'nelson', 'burro', 'yo', X], pelis: ['burro', 'solazo', 'llega'], tit: '¿Quién eres?', sub: 'Saying who you are and asking a name', puede: 'You say who you are and ask someone’s name', figs: ['metafora', 'simil', 'personificacion'],
    pista: ['The hole', 'El Ávila vanished at twelve o’clock. The edge is clean, as if somebody had simply taken it.'], fuera: [], pasos: [
    { k: 'escena', b: [
      ['arepera', 'chela', 'w', '¡Se fue la luz!', 'The power’s out!', { nar: 'The lights die right after she takes your order. Nobody stops chewing. It happens.', fx: 'chispa' }],
      ['arepera', 'chela', '', 'Hola. Soy Chela.', 'Hi. I’m Chela.', { fx: 'ding' }],
      ['letrero', null, '', 'Lo dices, lo tienes.', 'You say it, you get it.', { voz: 'chela', nar: 'The sign on the wall. It looks like advertising.' }],
      ['bus', 'wilmer', 'w', '¡Soy un burro!', 'I’m a donkey!', { nar: 'Wilmer drives a minibus. He just took a wrong turn and called himself an idiot. In Spanish, that’s “a donkey”.', fig: 'metafora', fx: 'golpes' }],
      ['bus', 'burro', '', '¡¿Soy un burro?!', 'I’m a donkey?!', { voz: 'wilmer', nar: 'It wasn’t advertising. Here, whatever you say in Spanish comes true. Word for word.', peli: 'burro' }],
      ['bus', 'burro', '', '¡No, no, no! ¡Soy Wilmer!', 'No, no, no! I’m Wilmer!', { voz: 'wilmer' }],
      ['bus', 'wilmer', '', 'Soy Wilmer.', 'I’m Wilmer.', { nar: 'Saying your name turns you back into you. Remember that.', fx: 'magia' }] ] },
    { k: 'meta', m: 'etiqueta', fig: 'simil', cosas: ['icecream', 'key', 'hat'], tx: '“Soy” is like a name tag: whatever you write on it, you are. Try three.' },
    { k: 'cartas', f: 'arepera', q: 'chela', di: ['¿Quién eres?', 'Who are you?'], meta: 'Answer her: tell her your name.', mano: ['hello', 'soy', 'name'], ok: ['soy:name'], pista: 'First the name tag (soy), then your name.',
      bien: [['arepera', 'chela', '', '¡Mucho gusto, mi amor!', 'Nice to meet you, my love!', { nar: 'You’re table seven now. You don’t get to choose.', fx: 'sello' }]] },
    { k: 'meta', m: 'genero', fig: 'personificacion', cosas: ['hat', 'apple', 'icecream', 'arepita', 'key'], tx: 'In Spanish every thing hangs from one of two hangers, UN or UNA. It was like that before you got here. Don’t argue with the furniture.' },
    { k: 'cartas', f: 'bus', q: 'wilmer', cara: 'w', di: ['¡El bus! ¡No hay llave!', 'The bus! There’s no key!'], meta: 'Wilmer lost the key to his bus. Here you turn into what you say, so say you’re what he needs.', mano: ['soy', 'un', 'una', 'llaveb', 'cafeb', 'sombrerob'], ok: ['soy:llaveb'], pista: 'Name tag, hanger, thing. Which hanger does “llave” hang from?',
      bien: [['bus', 'yo_key', '', 'Clic.', 'Click.', { voz: 'yo', nar: 'You go into the lock. It’s an intimate, slightly odd feeling.', fx: 'cerradura' }], ['bus', 'wilmer', '', '¡Gracias! ¿Dónde está el norte?', 'Thanks! Where’s north?', { nar: 'He looks around for the mountain. Everyone here looks for the mountain.' }]] },
    { k: 'random', de: 1 },
    { k: 'cartas', f: 'arepera', q: 'chela', cara: 'w', di: ['¡No hay luz! ¿Hola? ¿Hola?', 'There’s no light! Hello? Hello?'], oscuro: 1, meta: 'Still no power. Say you’re something that shines.', mano: ['soy', 'key', 'sun', 'coffee', 'hello'], ok: ['soy:sun'], pista: 'Which of your cards gives off light?',
      bien: [['arepera', 'yo_sun', '', 'Soy el sol.', 'I’m the sun.', { voz: 'yo', peli: 'solazo', nar: 'You light up the whole place. Even table seven, which was empty.' }], ['arepera', X, '', 'Hola.', 'Hello.', { nar: 'Was.', peli: 'llega_' + X }], ['arepera', 'wilmer', 'w', `¡Es ${N}!`, `It’s ${v.es}!`, { nar: v.lio, fx: 'grito' }]] },
    { k: 'meta', m: 'vacio', fig: 'metafora', items: [['who', 'wilmer', 'arepita', 'Soy Wilmer.'], ['what', 'arepita', 'chela', '¡Una arepa!']], tx: 'A question is a hole. QUIÉN is an empty seat: a person is missing. QUÉ is an empty plate: a thing is missing.' },
    { k: 'cartas', f: 'arepera', q: X, di: ['Hola.', 'Hello.'], meta: `There’s ${v.es} at your table. Ask its name.`, mano: ['quien', 'como', 'eres', 'tellamas', 'soy', 'coffee'], ok: ['quien', 'nombre'], pista: 'Two roads: “Who are you?” (quién…) or “What do you call yourself?” (cómo…).',
      bien: [['arepera', X, '', `Soy ${v.nom}.`, `I’m ${v.nom}.`]] },
    { k: 'charla', f: 'arepera', q: 'wilmer', tx: 'No cards now. They talk, you answer.', turnos: [
      { t: 'Soy Wilmer. ¿Cómo te llamas?', es: 'I’m Wilmer. What’s your name?', r: [['Soy {N}.', '', 'Soy']], luego: ['¡Mucho gusto!', 'Nice to meet you!'] },
      { q: X, t: 'Hola, mesa siete.', es: 'Hello, table seven.', tuyo: `Ask ${v.nom}’s name. It’s polite, even if you already know.`, r: [['¿Cómo te llamas?'], ['¿Quién eres?']], luego: [`Soy ${v.nom}. Soy tu almuerzo.`, `I’m ${v.nom}. I’m your lunch.`] },
      { t: '¿Es tu almuerzo?', es: 'That’s your lunch?', r: [['¡No!'], ['Sí.']], luego: ['Ajá.', 'Uh-huh.'] } ] },
    { k: 'escena', b: [
      ['calle', 'aurora', 'w', '¡No está! ¡El Ávila no está!', 'It’s gone! El Ávila is gone!', { nar: 'A woman with binoculars runs down the street. She’s looked at that mountain every day for forty years.', fx: 'grito' }],
      ['valle', null, '', '¿Y el norte?', 'And north?', { voz: 'wilmer', nar: 'Where the mountain was, there’s a mountain-shaped hole. Without it, nobody knows which way is north.', fx: 'uh' }],
      ['calle', 'nelson', '', 'Mmm.', 'Mmm.', { nar: 'The ice-cream man looks at you a little too long.' }] ] }
  ], gancho: 'Someone took a mountain. Without it, nobody can find north. Or the way home.' },

  /* ───────────── CLASE 2 ───────────── */
  { id: 2, f: 'bus', amb: 'calor', luz: 'tarde', gente: ['chela', 'wilmer', 'aurora', 'nelson', 'yo', X, 'cactus', 'mango', 'greca'], pelis: ['vuelve', 'merida'], tit: '¿De dónde eres?', sub: 'Saying where you’re from and asking', puede: 'You say where you’re from and ask others', figs: ['simil', 'metafora', 'onomatopeya'],
    pista: ['The witness', 'At twelve o’clock, someone was standing in front of the mountain. With a little book.'], fuera: ['wilmer'], pasos: [
    { k: 'antes', b: [['f_arepera', 'You walked in for lunch.'], ['s_letrero', 'Here, whatever you say in Spanish comes true.'], ['s_valle', 'El Ávila is gone, and nobody knows which way is north.']] },
    { k: 'escena', b: [
      ['bus', 'wilmer', '', '¡Todos al bus!', 'Everybody on the bus!', { nar: 'Wilmer offers to take everyone home. He’s been driving for an hour.', fx: 'golpes' }],
      ['arepera', 'wilmer', 'w', '¡¿La arepera?! ¡¿Otra vez?!', 'The arepera?! Again?!', { peli: 'vuelve', nar: 'No mountain, no north. No north, and every road leads back to Chela.' }],
      ['bus', 'aurora', '', '¡Es como un horno!', 'It’s like an oven!', { nar: 'With COMO it only looks like one. That’s why the bus didn’t turn into an oven. You’re welcome.', fig: 'simil', c: 'calor' }],
      ['bus', 'wilmer', '', 'Soy de Maracaibo.', 'I’m from Maracaibo.', { nar: 'Wilmer sighs. He’s only making conversation.', c: 'calor' }],
      ['p_maracaibo', 'wilmer', 'w', '¡¿Maracaibo?!', 'Maracaibo?!', { nar: 'The bus door was listening. It opens to the place you say you’re from. The bus, sadly, doesn’t fit through its own door.', fx: 'puerta', c: 'calor' }] ] },
    { k: 'meta', m: 'hilo', fig: 'metafora', items: [['wilmer', 'Maracaibo', 'Soy de Maracaibo.', 'p_maracaibo'], [X, v.de, `Soy de ${v.de}.`], ['yo', '{C}', 'Soy de {C}.', 'p_casab']], tx: 'DE is a rubber band. One end is on you, the other on the place you came from. However far you go, it pulls.' },
    { k: 'cartas', f: 'bus', q: 'wilmer', cara: 'w', calor: 1, di: ['¡Calor! ¡Calor! ¡Calor!', 'Hot! Hot! Hot!'], meta: 'The air conditioning died in 1994. The door opens to any place you say: pick the one up in the mountains.', mano: ['soy', 'eres', 'de', 'merida', 'maracaibo', 'margarita'], ok: ['soyde:merida', 'eresde:merida'], pista: 'Person, rubber band, and the place with the snowy peaks.',
      bien: [['p_merida', 'wilmer', 'w', '¡Achís!', 'Achoo!', { nar: 'Snow comes in. ACHÍS is what a sneeze sounds like in Spanish. Noses have accents too.', fig: 'onomatopeya', peli: 'merida' }], ['p_merida', 'aurora', '', '¡Mi casa!', 'My home!', { nar: 'Aurora waves at someone inside. Then the door shuts on her hat.', c: 'nieve', fx: 'puerta' }]] },
    { k: 'random', de: 1 },
    { k: 'meta', m: 'prensa', fig: 'onomatopeya', items: [{ a: 'de', b: 'el', r: 'del', miga: 'e', t: 'Soy del bus.', q: 'wilmer', tx: 'DE + EL, said forty times a day, gets squashed. Squash it and hear what’s left.', fin: 'TSSS: DEL. One of the E’s is still stuck to the grill.' }] },
    { k: 'meta', m: 'subida', fig: 'metafora', items: [['wilmer', 'Eres de Maracaibo', 'Are you from Maracaibo?', '¡Sí!'], ['aurora', 'Eres de Canaima', 'Are you from Canaima?', 'No.']], tx: 'English needs a whole move to ask a question. Spanish just goes uphill: same words, and your voice climbs at the end.' },
    { k: 'maletas', tx: 'Three passengers got on without a ticket. Each one lives somewhere different: ask where they’re from and send them home.' },
    { k: 'meta', m: 'vacio', fig: 'metafora', items: [['where', 'p_merida', 'aurora', '¡Mérida!']], tx: 'Another hole: DÓNDE is a pin without a map. A place is missing.' },
    { k: 'cartas', f: 'calle', q: 'aurora', di: ['Mmm. Hola.', 'Hmm. Hello.'], meta: 'She was looking through her binoculars at noon. Break the ice: ask where she’s from.', mano: ['de', 'donde', 'quien', 'eres', 'soy', 'merida'], ok: ['donde'], pista: 'In Spanish the rubber band goes in front: DE DÓNDE…',
      bien: [['calle', 'aurora', '', 'Soy Aurora. Soy de Mérida.', 'I’m Aurora. I’m from Mérida.', { nar: 'She counts birds. Today she counted forty-one birds and minus one mountain.' }], ['calle', 'aurora', '', 'Una persona. Con un libro.', 'A person. With a book.', { fx: 'uh', nar: 'That’s what she saw in front of El Ávila at twelve o’clock.' }]] },
    { k: 'charla', f: 'calle', q: 'aurora', tx: 'Aurora lowers her binoculars. She wants to talk to you.', turnos: [
      { t: '¿De dónde eres?', es: 'Where are you from?', r: [['Soy de {C}.', '', 'Soy de {C}.']], ve: 'p_casab', luego: ['¡Hola, casa!', 'Hello, home!'], nar: 'There it is, three steps away. It smells like your kitchen. But your backpack doesn’t fit through the door. Strange. It’s a small backpack.' },
      { t: '¿Eres de Caracas?', es: 'Are you from Caracas?', r: [['No, no soy de Caracas.'], ['¡Sí, soy de Caracas!']], luego: ['Ajá.', 'Uh-huh.'] },
      { t: 'Una persona con un libro.', es: 'A person with a book.', tuyo: 'Ask her who it was.', r: [['¿Quién es?'], ['¿De dónde es?']], luego: ['No sé. Una persona nueva.', 'I don’t know. A new person.'] } ] },
    { k: 'escena', b: [
      ['calle', 'wilmer', '', '¡No, no! ¡No soy yo!', 'No, no! It’s not me!', { nar: 'Wilmer was stuck being a donkey at the time. It’s a solid alibi.' }],
      ['calle', 'nelson', '', '¿Un helado?', 'An ice cream?', { fx: 'uh', nar: 'Nelson knows something. He gives you a free ice cream, which is worse than an accusation.' }] ] }
  ], gancho: 'Someone was in front of the mountain at noon. Someone new. With a little book.' },

  /* ───────────── CLASE 3 ───────────── */
  { id: 3, f: 'arepera', amb: 'cocina', luz: 'cocina', gente: ['chela', 'wilmer', 'aurora', 'nelson', 'yo', X], pelis: ['arepas', 'mochila'], tit: '¿Qué quieres?', sub: 'Ordering and offering', puede: 'You order politely and offer things', figs: ['hiperbole', 'metafora', 'onomatopeya'],
    pista: ['The words', 'The thief pointed at the mountain and said: “Es mía.” It means “It’s mine.”'], fuera: ['wilmer', 'aurora', 'chela'], pasos: [
    { k: 'antes', b: [['s_valle', 'Someone took the mountain at twelve o’clock.'], ['f_bus', 'Every bus comes back to Chela’s arepera.'], ['p_merida', 'Aurora saw a new person. With a little book.']] },
    { k: 'escena', b: [
      ['arepera', 'chela', '', '¿Qué quieres, mi amor?', 'What do you want, my love?', { nar: 'Nobody can leave, so everybody’s eating. Chela is having the best day of her life.', fx: 'ding' }],
      ['arepera', 'wilmer', '', '¡Quiero un millón de arepas!', 'I want a million arepas!', { nar: 'Wilmer is hungry, and he exaggerates.', fig: 'hiperbole' }],
      ['arepera', 'wilmer', 'w', '¡No! ¡No! ¡No!', 'No! No! No!', { peli: 'arepas', nar: 'You say it, you get it. Around here, exaggerating is expensive.' }],
      ['arepera', 'chela', '', '¿Y el «por favor»?', 'And the “please”?', { nar: 'She can forgive an avalanche. She can’t forgive the missing “por favor”.', fx: 'grito' }] ] },
    { k: 'meta', m: 'garra', fig: 'metafora', cosas: ['coffee', 'arepita', 'hat'], tx: '“Quiero” is the claw: it grabs what you want. But it won’t come down without a coin, and the coin is POR FAVOR.' },
    { k: 'cartas', f: 'arepera', q: 'chela', di: ['¿Qué quieres?', 'What do you want?'], meta: 'Order something to eat or drink. Politely. It’s Chela.', mano: ['quiero', 'soy', 'porfavor', 'coffee', 'arepita'], ok: ['quieroP:*'], pista: 'The claw, the thing and, last, the coin.',
      bien: r => [['arepera', 'chela', '', '¡Eso! Muy bien, mi amor.', 'That’s it! Very good, my love.', { fx: 'ding', y: [CARTA[r.o].img || r.o], nar: 'For a second she’s proud of you. Then someone wants the bill.' }]] },
    { k: 'random', de: 2 },
    { k: 'meta', m: 'subida', fig: 'metafora', items: [['aurora', 'Quieres un café', 'Do you want a coffee?', 'Sí, por favor.'], ['wilmer', 'Quieres un sombrero', 'Do you want a hat?', 'No, gracias.']], tx: 'The person lives in the last letters: quierO is me, quierES is you. And to offer something? Uphill again.' },
    { k: 'cartas', f: 'arepera', q: X, di: ['…', '…'], meta: `${v.nom} hasn’t eaten a thing since it got here. Ask what it wants.`, mano: ['que', 'donde', 'quieres', 'quiero', 'eres', 'porfavor'], ok: ['quequieres'], pista: 'The empty plate and the claw, with the ending that means YOU.',
      bien: [['arepera', X, '', `Quiero ${CARTA[meQ].t}, por favor.`, `I want ${CARTA[meQ].es}, please.`, { y: [meQ], fx: 'magia', nar: 'It says please. Your lunch has better manners than half the room.' }]] },
    { k: 'reparto', tx: 'Three customers, four things on the tray and only one of each. You’re the waiter now.' },
    { k: 'random', de: 3 },
    { k: 'charla', f: 'arepera', q: 'chela', tx: 'Chela turns off the grill and lines up the suspects. Who wanted a mountain?', turnos: [
      { q: 'chela', t: 'Wilmer. ¿Quieres una montaña?', es: 'Wilmer. Do you want a mountain?', oye: ['wilmer', '¡No, gracias! Quiero un bus nuevo.', 'No, thanks! I want a new bus.'] },
      { q: 'chela', t: 'Aurora. ¿Quieres una montaña?', es: 'Aurora. Do you want a mountain?', oye: ['aurora', 'Quiero mi montaña. ¡Allá!', 'I want my mountain. Over there!'] },
      { q: 'chela', t: '¿Y tú? ¿Quieres una montaña?', es: 'And you? Do you want a mountain?', r: [['No, gracias.'], ['Sí, por favor.']], luego: ['Ajá…', 'Uh-huh…'] },
      { q: 'chela', t: '¿Y qué quieres, mi amor?', es: 'So what do you want, my love?', r: [['Quiero un café, por favor.'], ['Quiero un jugo, por favor.']], luego: ['Muy bien. Con «por favor».', 'Very good. With “please”.'] } ] },
    { k: 'escena', b: [
      ['calle', 'nelson', '', 'Una persona dijo: «Es mía».', 'A person said: “It’s mine.”', { nar: 'Nelson finally talks. Someone pointed at El Ávila and said it was theirs. In Spanish. Out loud.', fx: 'uh' }],
      ['calle', 'nelson', '', '«Es mía».', '“It’s mine.”', { nar: 'Es mía. Where have you heard that before?' }],
      ['arepera', 'yo', 'w', '¡Achís!', 'Achoo!', { voz: 'avila', peli: 'mochila', nar: 'That wasn’t you. That was your backpack.', fig: 'onomatopeya' }] ] }
  ], gancho: 'Someone said “Es mía” in front of the mountain. And your backpack just sneezed.' },

  /* ───────────── CLASE 4 ───────────── */
  { id: 4, f: 'arepera', amb: 'misterio', luz: 'noche', gente: ['chela', 'wilmer', 'aurora', 'nelson', 'avila', 'yo', X], pelis: ['regresa'], tit: 'Es mía', sub: 'Nothing new: use everything', puede: 'You hold a basic conversation: introduce yourself, ask and order', figs: ['personificacion', 'metafora'],
    pista: ['The name', '{N}. And a phrasebook with no page two.'], fuera: ['wilmer', 'aurora', 'chela', 'nelson'], pasos: [
    { k: 'antes', b: [['s_valle', 'El Ávila vanished at twelve o’clock.'], ['f_calle', 'A new person, with a little book, said “Es mía”.'], ['mochila', 'And your backpack sneezed.']] },
    { k: 'escena', b: [
      ['arepera', 'avila', 'w', '¡Por fin!', 'Finally!', { y: ['mochila'], fx: 'magia', nar: 'You open the backpack. El Ávila comes out. All of it: trees, clouds, hotel. The size of a cat, and furious.' }],
      ['arepera', 'chela', 'w', '¡La montaña!', 'The mountain!', { fx: 'grito' }],
      ['arepera', 'avila', '', '¿Es mía? ¡¿Es mía?!', 'It’s mine? It’s mine?!', { nar: 'It’s quoting someone. It’s quoting you.', fig: 'personificacion', fx: 'uh' }] ] },
    { k: 'revela' },
    { k: 'random', de: 3 },
    { k: 'mano', tx: 'Three problems in a row, and only eight cards. A card you use doesn’t come back, so don’t overspend.', mano: ['soy', 'soy', 'de', 'quiero', 'porfavor', 'sun', 'merida', 'coffee'], retos: [
      { f: 'arepera', q: 'chela', cara: 'w', oscuro: 1, di: ['¡Se fue la luz! ¡Otra vez!', 'The power’s out! Again!'], meta: 'El Ávila is sitting on the fuse box. Turn into something that shines, or order one.', ok: ['soy:sun', 'quieroP:sun'], pista: 'There are two ways to get a sun. One costs more cards than the other.' },
      { f: 'bus', q: 'aurora', cara: 'w', di: ['¡El Ávila tiene calor!', 'El Ávila is too hot!'], meta: 'A mountain needs fog, and it’s melting on the counter. Open the bus door to somewhere cold.', ok: ['soyde:merida'], pista: 'The door opens to where you say you’re from: name tag, rubber band, place.' },
      { f: 'arepera', q: 'avila', di: ['¡Quiero un café!', 'I want a coffee!'], meta: 'It won’t go anywhere without its coffee, and Chela only serves people with manners. Order it.', ok: ['quieroP:coffee'], pista: 'Claw, thing and coin.' } ] },
    { k: 'charla', f: 'arepera', q: 'avila', final: 1, tx: 'El Ávila stirs its coffee and looks at you. It has a few questions.', turnos: [
      { t: '¿Quién eres?', es: 'Who are you?', r: [['Soy {N}.', '', 'Soy']], luego: ['Mmm. Soy El Ávila.', 'Hmm. I’m El Ávila.'] },
      { t: '¿De dónde eres?', es: 'Where are you from?', r: [['Soy de {C}.', '', 'Soy de {C}.']], luego: ['Yo soy de aquí. ¡De AQUÍ!', 'I’m from here. From HERE!'] },
      { q: 'chela', t: `¿Quieres ${N}, mi amor?`, es: `Do you want ${v.es}, my love?`, guarda: 'fin', r: [['No, gracias.', '', 0, 'no'], ['Sí, por favor.', '', 0, 'si']], luego: ['Está bien.', 'All right.'] },
      { t: '¿Qué quieres?', es: 'What do you want?', r: [['Quiero el norte, por favor.'], ['Quiero un café, por favor.']], luego: ['Yo quiero mi valle.', 'I want my valley.'] } ] },
    { k: 'cartas', f: 'calle', q: 'avila', di: ['¿De quién es la montaña?', 'Whose mountain is it?'], meta: 'You said “Es mía” and the mountain obeyed. Take it back: say who it really belongs to.', mano: ['es', 'mia', 'de', 'todos', 'soy', 'name'], ok: ['detodos'], pista: 'The rubber band also ties things to their owner: ES DE… and it isn’t only yours.',
      bien: [['postal', 'avila', '', 'Es de todos.', 'It’s everyone’s.', { peli: 'regresa', fx: 'retumba', nar: 'It grows. It grows a lot. It goes back to its place and doesn’t say goodbye, because it isn’t leaving.', m: 'dia' }]] },
    { k: 'escena', final: 1, b: [
      ['postal', 'wilmer', '', '¡El norte! ¡Todos al bus!', 'North! Everybody on the bus!', { fx: 'ding', nar: 'Forty-one buses leave at the same time. This time they don’t come back.' }],
      ...(s.fin === 'si' ? [['arepera', X, '', 'Soy feliz aquí.', 'I’m happy here.', { fx: 'magia', nar: `${v.nom} stays. Chela is already looking for an apron its size.` }]] : [['calle', X, '', 'Adiós, mesa siete.', 'Goodbye, table seven.', { fx: 'magia', nar: `${v.nom} leaves with no hard feelings. Not every lunch is this polite.` }]]),
      ['arepera', 'chela', '', 'Mesa siete. Pagada.', 'Table seven. Paid.', { ticket: 'pagado', fx: 'sello' }],
      ['calle', 'nelson', '', '¿Un helado? Es tuyo.', 'An ice cream? It’s yours.', { y: ['icecream'], nar: 'He knew all along. He wanted to see if you’d learn to say something else.' }],
      ['p_casab', 'chela', '', '¡Adiós, mi amor!', 'Goodbye, my love!', { fx: 'puerta', nar: 'You say where you’re from, and now the backpack fits through the door.' }] ] }
  ], gancho: '' },

  /* ═════════════ UNIDAD 2 · EL MAR SE FUE ═════════════
     LA REGLA sigue: ahora también cambia la hora que dices y lo que dices que hay. SER se queda; ESTAR se pasa.
     EL CASO: en Margarita el mar se fue y dejó una nota: «Vuelvo a las cinco». No dice de qué día.
     EL SECRETO: está en la bañera de la posada (clase 6). Todos le piden cosas y nadie le había preguntado cómo está (clase 8). */
  /* ───────────── CLASE 5 ───────────── */
  { id: 5, f: 'posada', amb: 'playa', gente: ['marisol', 'tito', 'pancho', 'yo'], pelis: ['cinco'], tit: '¿Qué hora es?', sub: 'Numbers and the time', puede: 'You understand numbers up to twelve, ask the time and say it', figs: ['personificacion', 'metafora'],
    pista: ['The note', '“VUELVO A LAS CINCO.” Back at five. No date. The handwriting is wet.'], fuera: [], pasos: [
    { k: 'escena', b: [
      ['playa', 'tito', 'w', '¡El mar no está!', 'The sea is gone!', { nar: 'Captain Tito has a boat, a uniform and four kilometres of wet sand.', fx: 'grito' }],
      ['posada', 'marisol', '', 'Hola, mi cielo. Soy Marisol.', 'Hello, sweetheart. I’m Marisol.', { nar: 'She runs the Posada Siete Lunas. “Mi cielo” means “my sky”. The day’s going badly for big blue things.', fx: 'puerta' }],
      ['posada', 'marisol', '', 'Hay una nota.', 'There’s a note.', { ticket: 'vuelvo', nar: 'It was stuck to the door this morning. It says: BACK AT FIVE. Signed: the sea.', fx: 'uh' }],
      ['posada', 'pancho', '', '¿Qué hora es?', 'What time is it?', { nar: 'Pancho, a pelican. Retired. He asks this every four minutes.' }],
      ['posada', 'marisol', '', 'Son las tres.', 'It’s three o’clock.', { fx: 'tictac', nar: 'It was ten in the morning. But she said it in Spanish, so now it’s three.' }] ] },
    { k: 'meta', m: 'reloj', fig: 'personificacion', horas: [3, 1], tx: 'In Spanish the hours are a gang: SON LAS tres, “they are the three”. They always turn up together.', txs: ['', 'All except one o’clock, which lives alone: ES LA UNA.'] },
    { k: 'llaves', f: 'posada', q: ['pancho', 'tito', 'marisol'], tx: 'With no sea, everyone wants a room. Marisol leaves you at the desk with the keys.' },
    { k: 'cartas', f: 'playa', q: 'tito', di: ['¡El mar! ¿A las cinco? ¡¿Cuándo?!', 'The sea! At five? When?!'], meta: 'It comes back at five, and here the time is whatever you say. You see where this is going: make it five o’clock.', mano: ['son', 'es', 'las', 'la', 'n5', 'n1'], ok: ['hora:n5'], pista: 'The gang: SON LAS and the number. ES LA is only for one o’clock.',
      bien: [['playa', 'tito', '', 'Son las cinco. ¿Y el mar?', 'It’s five. And the sea?', { peli: 'cinco', nar: 'Five o’clock sharp. No sea. The note didn’t say which day.' }]] },
    { k: 'random', de: 5 },
    { k: 'cartas', f: 'posada', q: 'pancho', di: ['¡Tengo hambre!', 'I’m hungry!'], meta: 'Pancho was the last one on the beach. Ask him the time and watch what he answers.', mano: ['que', 'hora', 'es', 'son', 'donde', 'n8'], ok: ['quehora'], pista: 'The empty plate (qué), what you’re asking about (hora) and ES.',
      bien: [['posada', 'pancho', '', 'Es la una. ¡Almuerzo!', 'It’s one o’clock. Lunch!', { fx: 'tictac', nar: 'And now it’s one o’clock again. For Pancho it’s always one: he eats at one.' }]] },
    { k: 'charla', f: 'posada', q: 'marisol', tx: 'Marisol opens the guest book. You’re going to need a room.', turnos: [
      { t: '¿Cómo te llamas?', es: 'What’s your name?', r: [['Soy {N}.', '', 'Soy']], luego: ['Mucho gusto, mi cielo.', 'Nice to meet you, sweetheart.'] },
      { t: '¿La habitación siete o la ocho?', es: 'Room seven or room eight?', r: [['La siete, por favor.'], ['La ocho, por favor.']], luego: ['Muy bien. No hay agua.', 'Very good. There’s no water.'], nar: 'Of course there isn’t. Look out the window.' },
      { q: 'tito', t: '¡Perdón! ¿Qué hora es?', es: 'Sorry! What time is it?', r: [['Son las ocho.'], ['Es la una.']], luego: ['¡Ay, no! ¡Buenas noches!', 'Oh, no! Good night!'] } ] },
    { k: 'escena', b: [
      ['posada', 'marisol', '', 'La habitación cuatro…', 'Room four…', { nar: 'She lowers her voice. Someone checked into room four this morning and paid in seashells.' }],
      ['posada', 'marisol', 'w', 'Hay una persona en el baño.', 'There’s someone in the bathroom.', { fx: 'uh', nar: 'And they’ve been in there for six hours. With the water running.' }] ] }
  ], gancho: 'The sea said “back at five”. It didn’t say which five. And room four has been in the bathroom for six hours.' },

  /* ───────────── CLASE 6 ───────────── */
  { id: 6, f: 'playa', amb: 'playa', luz: 'tarde', gente: ['marisol', 'tito', 'pancho', 'mar', 'yo', X], pelis: ['tina'], tit: '¿Dónde está?', sub: 'What there is and where it is', puede: 'You say what there is and where it is', figs: ['metafora', 'personificacion'],
    pista: ['Room four', 'The sea is in the bathtub. All of it. With sunglasses on.'], fuera: ['pancho'], pasos: [
    { k: 'antes', f: 'posada', b: [['f_playa', 'The sea left and wrote a note: BACK AT FIVE.'], ['c_cinco', 'You made it five o’clock. Nothing.'], ['f_posada', 'Someone in room four won’t come out of the bathroom.']] },
    { k: 'escena', b: [
      ['playa', 'pancho', '', `Hay ${N} en la playa.`, `There’s ${v.es} on the beach.`, { nar: 'Pancho was making small talk.' }],
      ['playa', X, '', 'Hola, mesa siete.', 'Hello, table seven.', { fx: 'magia', nar: `But he made it in Spanish. So now there is ${v.es} on the beach. You two have met.` }],
      ['playa', 'tito', 'w', '¡Hay mucho sol!', 'There’s so much sun!', { c: 'calor', nar: 'Whatever you say there is, there is. Tito should really stop talking.' }] ] },
    { k: 'meta', m: 'telon', fig: 'metafora', cosas: ['coco', 'hamaca', 'gafas'], tx: 'HAY is a curtain: it opens, and whatever you say appears. One thing or a thousand.' },
    { k: 'cartas', f: 'playa', q: 'tito', cara: 'w', calor: 1, di: ['¡Quiero dormir!', 'I want to sleep!'], meta: 'Tito has been standing since dawn, waiting for the tide. Make there be somewhere to lie down.', mano: ['hay', 'un', 'una', 'hamacab', 'cocob', 'es'], ok: ['hay:hamacab'], pista: 'Open the curtain (hay), pick the hanger (un or una) and say the thing.',
      bien: [['playa', 'tito', '', '¡Ay, qué rico!', 'Oh, that’s nice!', { y: ['hamaca'], fx: 'magia', nar: 'He’s asleep before he finishes the sentence. The captain goes down with his hammock.' }]] },
    { k: 'random', de: 6 },
    { k: 'meta', m: 'caja', fig: 'personificacion', cosa: 'coco', mueble: 'cava', tx: 'HAY makes things appear. ESTÁ tells you where they are.' },
    { k: 'busca', de: 'posada', tx: 'The guest in room four left things all over the inn. Pancho saw everything. He’s retired; what else is he going to do?' },
    { k: 'charla', f: 'playa', q: 'tito', tx: 'Tito wakes up. For one second he’d forgotten.', turnos: [
      { t: '¿Dónde está mi bote?', es: 'Where’s my boat?', r: [['Está en la playa.'], ['No sé.']], luego: ['¡Un bote en la playa!', 'A boat on the beach!'], nar: 'He says it the way other people say “a fish in a tree”.' },
      { t: '¿Hay agua?', es: 'Is there any water?', r: [['No, no hay agua.'], ['Hay agua en el baño.']], luego: ['¿En el baño?', 'In the bathroom?'], nar: 'You look at each other. Room four. Six hours with the water running.' } ] },
    { k: 'cartas', f: 'posada', q: 'pancho', di: ['Yo sé todo.', 'I know everything.'], meta: 'Pancho has been hinting all day. Ask him straight: where is the sea?', mano: ['donde', 'esta', 'elmar', 'quien', 'hay', 'es'], ok: ['dondeesta:elmar'], pista: 'The pin (dónde), what points at things (está), and the sea.',
      bien: [['posada', 'pancho', '', 'El mar está en el baño.', 'The sea is in the bathroom.', { fx: 'uh', nar: 'He’s known since breakfast. Nobody asked him properly.' }]] },
    { k: 'escena', b: [
      ['bano', 'mar', '', '¡Ocupado!', 'Occupied!', { peli: 'tina', nar: 'The sea. The whole sea. In a bathtub, with sunglasses on.' }],
      ['bano', 'mar', '', 'No estoy.', 'I’m not here.', { nar: 'It looks like it’s been crying. With the sea, though, how would you know?' }] ] }
  ], gancho: 'The sea is in the bathtub of room four. And it doesn’t want to come out.' },

  /* ───────────── CLASE 7 ───────────── */
  { id: 7, f: 'posada', amb: 'cocina', luz: 'alba', gente: ['marisol', 'tito', 'pancho', 'mar', 'yo', X], pelis: ['frito'], tit: '¿Cómo estás?', sub: 'Two ways to be: ser and estar', puede: 'You say how you feel and ask others how they are', figs: ['metafora', 'personificacion'],
    pista: ['“Nada”', 'You ask the sea what’s wrong and it says “nothing”. Exactly the way people say it when it isn’t nothing.'], fuera: ['pancho', 'tito'], pasos: [
    { k: 'antes', f: 'posada', b: [['f_playa', 'The sea left Margarita.'], ['c_tina', 'It’s in the bathtub of room four.'], ['f_bano', 'It won’t come out, and it won’t say why.']] },
    { k: 'escena', b: [
      ['posada', 'tito', '', '¡Estoy frito!', 'I’m fried!', { nar: 'Tito heard about the bathtub. In Spanish, “I’m fried” means you’re finished.', fig: 'metafora' }],
      ['posada', 'fish', '', '¡¿Estoy frito?!', 'I’m fried?!', { voz: 'tito', peli: 'frito', nar: 'He should know the rule by now.', fx: 'grito' }],
      ['posada', 'tito', '', '¡Uf! Estoy bien.', 'Phew! I’m fine.', { fx: 'magia', nar: 'But this time it wore off by itself. SOY sticks forever. ESTOY only lasts a while.' }] ] },
    { k: 'meta', m: 'tatuaje', fig: 'metafora', q: 'tito', ops: ['Soy', 'Estoy'], tx: 'Spanish has two ways to say “I am”. SOY is a tattoo. ESTOY is a sticker.', items: [['ser', 'Tito.', 'Soy Tito.', 'I’m Tito. He’ll still be Tito tomorrow.'], ['estar', 'triste.', 'Estoy triste.', 'I’m sad. Right now.'], ['ser', 'de Margarita.', 'Soy de Margarita.', 'I’m from Margarita. For good.'], ['estar', 'cansado.', 'Estoy cansado.', 'I’m tired. Until he sleeps.'], ['estar', 'en la posada.', 'Estoy en la posada.', 'I’m at the inn. Until he leaves.']] },
    { k: 'cartas', f: 'posada', q: 'tito', di: ['¿Cómo estás?', 'How are you?'], meta: 'He’s asking about today, not about your whole life. Tell him how you are.', mano: ['soy', 'estoy', 'bien', 'feliz', 'triste', 'de'], ok: ['estoy:*'], pista: 'Feelings peel off. Tattoo or sticker?',
      bien: r => [['posada', 'tito', '', { bien: '¡Qué bien!', feliz: '¡Qué bien!', triste: 'Ay. Yo también.', mal: 'Ay. Yo también.' }[r.o], { bien: 'How nice!', feliz: 'How nice!', triste: 'Oh. Me too.', mal: 'Oh. Me too.' }[r.o], { fx: 'magia', nar: 'Careful with this one. Say it, and for a while it’s true.' }]] },
    { k: 'random', de: 7 },
    { k: 'reparto', de: 2, tx: 'Nobody here is having a good day. Listen to how each one feels and give them what they need.', meta: 'Give each one something that helps.' },
    { k: 'cartas', f: 'posada', q: 'marisol', di: ['¿Más café? ¿Más toallas?', 'More coffee? More towels?'], meta: 'Marisol has looked after everyone since six in the morning. Ask her how SHE is.', mano: ['como', 'que', 'estas', 'eres', 'estoy', 'hora'], ok: ['comoestas'], pista: 'CÓMO and the sticker, with the ending that means YOU.',
      bien: [['posada', 'marisol', 'w', '¿Yo?', 'Me?', { nar: 'She stops. She actually sits down.', fx: 'uh' }], ['posada', 'marisol', '', 'Estoy cansada. Gracias.', 'I’m tired. Thank you.', { nar: 'Nobody had asked her since 1998. It’s a very small question. Remember it.' }]] },
    { k: 'charla', f: 'bano', q: 'mar', tx: 'You knock on the door of room four. The sea says “occupied” and opens anyway.', turnos: [
      { t: '¿Quién eres?', es: 'Who are you?', r: [['Hola. Soy {N}.', '', 'Hola. Soy']], luego: ['Yo soy el mar.', 'I’m the sea.'] },
      { t: 'Todos quieren fotos. Todos quieren pescado.', es: 'Everybody wants photos. Everybody wants fish.', tuyo: 'Ask it what it wants.', r: [['¿Y tú? ¿Qué quieres?'], ['¿Qué quieres tú?']], luego: ['Nada.', 'Nothing.'], nar: 'It says “nothing” exactly the way people say it when it isn’t nothing.' },
      { t: '¿Quieres una foto?', es: 'Do you want a photo?', r: [['No, gracias.'], ['Sí, por favor.']], luego: ['Ajá…', 'Uh-huh…'] } ] },
    { k: 'escena', b: [
      ['bano', 'mar', '', 'Adiós.', 'Goodbye.', { fx: 'uh', nar: 'It puts a hand on the plug. If the sea goes down the drain, it isn’t coming back at five. Or ever.' }],
      ['bano', 'marisol', 'w', '¡El agua! ¡El agua se va!', 'The water! The water’s leaving!', { fx: 'retumba' }] ] }
  ], gancho: 'The sea has pulled the plug. You have until the end of a bathtub.' },

  /* ───────────── CLASE 8 ───────────── */
  { id: 8, f: 'bano', amb: 'misterio', luz: 'noche', gente: ['marisol', 'tito', 'pancho', 'mar', 'yo', X], pelis: ['tapon', 'marea'], tit: 'El mar', sub: 'Nothing new: use everything', puede: 'You chat with someone: time, place, how you both are', figs: ['personificacion', 'metafora'],
    pista: ['The question', 'It didn’t want photos or fish. It wanted somebody to ask.'], fuera: ['pancho', 'tito', 'marisol', X], pasos: [
    { k: 'antes', f: 'posada', b: [['f_playa', 'The sea left Margarita this morning.'], ['f_bano', 'You found it in a bathtub. It said nothing was wrong.'], ['banera', 'And it’s just pulled the plug.']] },
    { k: 'escena', b: [
      ['bano', 'pancho', '', 'Hay un pez en el pasillo.', 'There’s a fish in the hallway.', { y: ['fish'], fx: 'pasos', nar: 'The fish are leaving with their suitcases packed. Bad sign.' }],
      ['bano', 'tito', 'w', '¡El mar se va! ¡Para siempre!', 'The sea’s leaving! Forever!', { fx: 'grito', nar: 'Four kilometres of sea are spinning around a hole the size of a coin.' }] ] },
    { k: 'mano', tx: 'Three problems, eight cards. The ones you use don’t come back: look at the last one before you spend.', mano: ['hay', 'hay', 'soy', 'un', 'una', 'cocob', 'llaveb', 'name'], retos: [
      { f: 'bano', q: 'marisol', cara: 'w', di: ['¡El agua! ¡El agua!', 'The water! The water!'], meta: 'You need something round to plug the hole. There could be one, or you could be one.', ok: ['hay:cocob', 'soy:cocob'], pista: 'Coco works. HAY or SOY? You have two of one and a single one of the other.', ve: { f: 'bano', peli: 'tapon' } },
      { f: 'bano', q: 'tito', cara: 'w', di: ['¡Hay mucha agua! ¡No hay llave!', 'There’s too much water! There’s no tap!'], meta: 'Plugged, great. Now it’s overflowing, and the tap has come off. In Venezuela a tap is also called “llave”. You see where this is going.', ok: ['hay:llaveb', 'soy:llaveb'], pista: 'Same trick. Which hanger does “llave” hang from?', ve: { f: 'bano', y: ['key'] } },
      { f: 'bano', q: 'mar', di: ['¡Ocupado! ¿Quién eres?', 'Occupied! Who are you?'], meta: 'The sea pulls the shower curtain shut. It only talks to people it knows. Tell it who you are.', ok: ['soy:name'], pista: 'Who you are is a tattoo. I hope you saved it.', ve: { f: 'bano' } } ] },
    { k: 'escena', b: [['bano', 'mar', '', 'Una foto, ¿no?', 'A photo, right?', { nar: 'It’s already posing. It’s so used to it that it doesn’t even look at you.' }]] },
    { k: 'cartas', f: 'bano', q: 'mar', di: ['Todos quieren algo. ¿Y tú?', 'Everybody wants something. And you?'], meta: 'There’s one thing nobody has ever asked the sea. Ask it.', mano: ['como', 'que', 'donde', 'estas', 'quieres', 'eres', 'de'], ok: ['comoestas'], pista: 'Not what it wants. Not where it’s from. The little question you asked Marisol.',
      bien: [['bano', 'mar', 'w', '¿Yo?', 'Me?', { fx: 'uh', nar: 'Four billion years. Nobody had ever asked.' }], ['bano', 'mar', '', 'Estoy cansado.', 'I’m tired.', { nar: 'Estoy. The one that peels off. That’s good news.', m: 'dia' }]] },
    { k: 'charla', f: 'bano', q: 'mar', final: 1, tx: 'The sea takes off its sunglasses. This time it’s the one asking.', turnos: [
      { t: '¿Y tú? ¿Cómo estás?', es: 'And you? How are you?', r: [['Estoy bien, gracias.'], ['Estoy triste.'], ['Estoy feliz.']], luego: ['Gracias por preguntar.', 'Thanks for asking.'] },
      { t: '¿De dónde eres?', es: 'Where are you from?', r: [['Soy de {C}.', '', 'Soy de {C}.']], luego: ['¡Ah! ¡Yo también estoy allá!', 'Ah! I’m there too!'], nar: 'It’s the sea. It’s got a bit of itself everywhere.' },
      { t: '¿Hay gente en la playa?', es: 'Are there people on the beach?', r: [['Sí, hay gente.'], ['Hay un capitán triste.']], luego: ['¿Tito? ¿Está triste?', 'Tito? Is he sad?'] },
      { t: '¿Qué hora es?', es: 'What time is it?', tuyo: 'You know what time it has to be.', r: [['Son las cinco.']], luego: ['¡Las cinco! ¡Mi playa!', 'Five o’clock! My beach!'] } ] },
    { k: 'notas', f: 'posada', tx: 'Before it goes, the sea dictates three signs.', items: [['window', 'On the window of room four:', 'El mar no está aquí.', 'The sea isn’t here.'], ['bote', 'On Tito’s boat:', 'Hay agua. ¡Por fin!', 'There’s water. At last!'], ['caracola', 'On the beach, for everybody:', '¿Cómo estás, mar?', 'How are you, sea?']] },
    { k: 'random', de: 6 },
    { k: 'escena', final: 1, b: [
      ['marea', 'mar', '', 'Son las cinco.', 'It’s five o’clock.', { peli: 'marea', fx: 'viento', m: 'dia', nar: 'It comes back on the dot. It just hadn’t said which day.' }],
      ['marea', 'tito', '', '¡Mi mar!', 'My sea!', { fx: 'bien', nar: 'He cries. He says it’s salt water. Technically, it is.' }],
      ['posada', 'marisol', '', 'Habitación cuatro. Pagada.', 'Room four. Paid.', { ticket: 'conchas', fx: 'sello' }],
      ['posada', 'pancho', '', 'Es la una. ¡Almuerzo!', 'It’s one o’clock. Lunch!', { fx: 'tictac', nar: 'Somebody take the clock away from him.' }],
      ['marea', X, '', '¿Y tú, mesa siete? ¿Cómo estás?', 'And you, table seven? How are you?', { fx: 'magia', nar: 'Now you can answer. In Spanish, and it comes true.' }] ] }
  ], gancho: '' }
  ];
};
/* ── LO INESPERADO: salta entre actividades. No se puede adivinar, hay que entender la frase ──
   [quién habla, frase, inglés, [opción buena, otra, otra]]   una opción: [dibujo, dibujo pequeño, dónde, letrero] */
const RAROS = {
  1: [['phone', 'Hola. Soy un sombrero.', 'Hello. I’m a hat.', [['yo_hat'], ['yo_icecream'], ['yo_key']]], ['phone', 'No soy el sol. Soy una manzana.', 'I’m not the sun. I’m an apple.', [['yo_apple'], ['yo_sun'], ['yo_coffee']]],
      ['fish', 'Hola, helado. Soy un pez.', 'Hello, ice cream. I’m a fish.', [['fish', 'icecream', 'mano'], ['fish', 'hat', 'cabeza'], ['egg', 'icecream', 'mano']]], ['mango', '¿Cómo te llamas, llave?', 'What’s your name, key?', [['mango', 'key', 'mano'], ['mango', 'apple', 'mano'], ['egg', 'key', 'mano']]]],
  2: [['mango', 'Soy un mango de Maracaibo.', 'I’m a mango from Maracaibo.', [['mango'], ['greca'], ['coco']]], ['greca', '¿Eres un café, manzana?', 'Are you a coffee, apple?', [['apple', 'coffee', 'mano'], ['apple', 'key', 'mano'], ['mango', 'coffee', 'mano']]],
      ['fish', 'Soy del café.', 'I’m from the coffee.', [['coffee', 'fish', 'cabeza'], ['arepita', 'fish', 'cabeza'], ['coffee', 'apple', 'cabeza']]], ['cactus', 'Eres el sol. ¡Qué calor!', 'You’re the sun. So hot!', [['cactus', 'sun', 'cabeza'], ['cactus', 'water', 'mano'], ['mango', 'sun', 'cabeza']]]],
  3: [['coco', 'Quiero una arepa. ¡Quiero otra arepa!', 'I want an arepa. I want another arepa!', [['coco', 'arepita', 'mano'], ['coco', 'coffee', 'mano'], ['cactus', 'arepita', 'mano']]], ['hat', 'Quiero un sombrero, por favor.', 'I want a hat, please.', [['hat', 'hat', 'cabeza'], ['hat', 'apple', 'cabeza'], ['coffee', 'hat', 'cabeza']]],
      ['greca', '¿Quieres un helado, cactus?', 'Do you want an ice cream, cactus?', [['cactus', 'icecream', 'mano'], ['cactus', 'water', 'mano'], ['greca', 'coffee', 'mano']]], ['fish', 'No quiero agua. Quiero un café.', 'I don’t want water. I want a coffee.', [['fish', 'coffee', 'mano'], ['fish', 'water', 'mano'], ['mango', 'coffee', 'mano']]]],
  5: [['phone', 'Habitación siete. Quiero un café.', 'Room seven. I want a coffee.', [['coffee', 0, 0, 7], ['coffee', 0, 0, 11], ['hat', 0, 0, 7]]], ['maraca', 'Es la una. ¿Dónde está mi mango?', 'It’s one o’clock. Where’s my mango?', [['mango', 0, 0, '1:00'], ['mango', 0, 0, '11:00'], ['key', 0, 0, '1:00']]], ['phone', 'Son las nueve. Soy un huevo.', 'It’s nine o’clock. I’m an egg.', [['egg', 0, 0, '9:00'], ['egg', 0, 0, '5:00'], ['mango', 0, 0, '9:00']]],
      ['fish', 'Habitación doce. ¡No, perdón! La dos.', 'Room twelve. No, sorry! Number two.', [['key', 0, 0, 2], ['key', 0, 0, 12], ['key', 0, 0, 10]]]],
  6: [['coco', 'Hay un pez en mi sombrero.', 'There’s a fish on my hat.', [['hat', 'fish', 'cabeza'], ['fish', 'hat', 'cabeza'], ['hat', 'egg', 'cabeza']]], ['greca', 'No hay café. Hay un cactus.', 'There’s no coffee. There’s a cactus.', [['cactus'], ['coffee'], ['cactus', 'coffee', 'mano']]], ['mango', 'El coco está debajo de la manzana.', 'The coconut is under the apple.', [['coco', 'apple', 'cabeza'], ['apple', 'coco', 'cabeza'], ['cactus', 'apple', 'cabeza']]],
      ['banana', 'El teléfono está debajo del pez.', 'The phone is under the fish.', [['phone', 'fish', 'cabeza'], ['fish', 'phone', 'cabeza'], ['phone', 'hat', 'cabeza']]]],
  7: [['cuatro', 'Soy un cuatro. Estoy en el café.', 'I’m a cuatro. I’m in the coffee.', [['coffee', 'cuatro', 'cabeza'], ['cuatro', 'coffee', 'mano'], ['coffee', 'coco', 'cabeza']]], ['egg', 'Estoy feliz. ¡Soy un sombrero!', 'I’m happy. I’m a hat!', [['yo_hat'], ['egg', 'hat', 'cabeza'], ['yo_key']]], ['banana', 'Estoy triste. Quiero un helado.', 'I’m sad. I want an ice cream.', [['banana', 'icecream', 'mano'], ['banana', 'apple', 'mano'], ['coco', 'icecream', 'mano']]],
      ['phone', 'Estoy en Canaima. Soy una llave.', 'I’m in Canaima. I’m a key.', [['yo_key'], ['yo_apple'], ['yo_coffee']]]]
};
/* ── OBJETOS PERDIDOS: sale uno al azar al terminar cada clase ── */
const PERDIDOS = {
  mango: ['Soy un mango. No soy una pelota.', 'I’m a mango. I’m not a ball.'], greca: ['Hola. Soy el café de tu mamá.', 'Hello. I’m your mum’s coffee.'], coco: ['¿Hola? No hay nadie en casa.', 'Hello? Nobody’s home.'], maraca: ['Quiero silencio. Soy una maraca.', 'I want silence. I’m a maraca.'],
  cuatro: ['Soy el cuatro. ¿Dónde está el cinco?', 'I’m the four. Where’s the five?'], banana: ['Aquí soy un cambur.', 'Around here I’m a “cambur”.'], fish: ['¿Cómo te llamas? Soy el señor Pez.', 'What’s your name? I’m Mr. Fish.'], egg: ['Soy un huevo de Maracaibo.', 'I’m an egg from Maracaibo.']
};
/* después del final: la puerta a la unidad 2 */
const SECRETO = [['bus', null, '', '¡El mar se fue! ¡No es un chiste!', 'The sea left! It’s not a joke!', { voz: 'tito', fx: 'timbre', nar: 'The phone on the bus rings. It’s a captain, on an island, standing on dry sand. And he’s asking for you.' }]];
const UNIDADES = [
  { id: 1, ids: [1, 2, 3, 4], pal: 'es1', img: 'e1', n: 'El Norte', lugar: 'An arepa place in Caracas', d: 'Introducing yourself, saying where you’re from and ordering', entrar: 'Walk into the arepera', intro: 'A city with no mountain. Buses that always come back. A thief nobody recognises.', cerrado: 'Case closed. North is back.', gancho: 'Someone took the mountain. The whole mountain.',
    caso: () => 'Who took El Ávila?', papel: () => 'MISSING<br>El Ávila, 2.765 m<br>«Es mía»', sello: 'DEVUELTO', sosp: [['wilmer', 'Wilmer', 6, 5, -4], ['aurora', 'Aurora', 68, 4, 3], ['nelson', 'Nelson', 5, 58, 3], ['chela', 'Chela', 69, 58, -3]],
    reglas: [['Whatever you say in Spanish comes true.', 'Word for word.'], ['Saying your name', 'turns you back into you.'], ['Without the mountain,', 'nobody finds north and every bus comes back.']],
    final: 'It was you, {N}', finalTx: 'You arrived with one phrase and stole a mountain. You leave with a conversation, and gave it back.', secreto: SECRETO },
  { id: 2, ids: [5, 6, 7, 8], pal: 'es2', amb: 'playa', base: 'posada', guia: 'marisol', img: 'e2', n: 'El mar se fue', lugar: 'An inn on Margarita Island', d: 'The time, what there is, where it is and how you feel', entrar: 'Walk into the inn', intro: 'The sea left a note on the door: BACK AT FIVE. It didn’t say which day.', cerrado: 'Case closed. The tide’s in.', gancho: 'The sea left. It wrote a note.',
    caso: () => 'Why did the sea leave?', papel: () => 'VUELVO<br>A LAS CINCO<br>— El mar', sello: 'PAGADO', caja: 'Marisol brings out the lost and found. Something in there is humming.', centro: 'mar', quien: 'El mar', sosp: [['marisol', 'Marisol', 6, 5, -4], ['tito', 'Tito', 68, 4, 3], ['pancho', 'Pancho', 5, 58, 3], ['X', '', 69, 58, -3]],
    reglas: [['The time you say', 'is the time it is.'], ['What you say there is,', 'there is.'], ['SOY stays forever.', 'ESTOY wears off.']],
    final: 'It was tired, {N}', finalTx: 'It didn’t want photos or fish. It wanted “¿Cómo estás?”. And you knew how to say it.',
    secreto: [['bus', 'wilmer', '', '¡Todos al bus! ¿Adónde? No sé.', 'Everybody on the bus! Where to? No idea.', { fx: 'timbre', nar: 'Wilmer has found a road that isn’t on the map. It only goes up. And it’s cold.', m: 'dia' }]] },
  { id: 3, img: 'e3', n: 'El páramo', lugar: 'A foggy village in the Andes', d: 'Directions, transport and what you can do', gancho: 'The fog comes in every night and asks for soup.', clases: ['¿Adónde vas?', '¿Puedes…?', 'A la izquierda', 'La niebla'] },
  { id: 4, img: 'e4', n: 'El puente', lugar: 'The bridge in Maracaibo', d: 'Shopping, prices and quantities', gancho: 'The bridge charges a toll. In secrets.', clases: ['¿Cuánto cuesta?', 'Mucho, poco, nada', 'Necesito…', 'El vuelto'] },
  { id: 5, img: 'e5', n: 'El salto', lugar: 'The tallest waterfall in the world', d: 'Likes, routines and describing what you see', gancho: 'The waterfall is falling up.', clases: ['¿Te gusta?', 'Todos los días', '¿Qué está pasando?', 'Hacia arriba'] }
];
/* ── las escenas que se cumplen: [título, sonidos [segundo, cuál]]. Las de VARIAS tienen una versión por pedido ── */
const PELIS = { burro: ['¡Soy un burro!', [[0, 'golpes'], [.8, 'magia'], [1.1, 'grito']]], solazo: ['Soy el sol.', [[.1, 'chispa'], [.9, 'magia'], [.95, 'bien']]], llega: ['Hola, almuerzo.', [[.3, 'grito'], [.75, 'retumba']]], vuelve: ['¡¿Otra vez?!', [[0, 'golpes'], [.9, 'viento'], [1.6, 'ding']]], merida: ['Soy de Mérida.', [[.4, 'puerta'], [.5, 'viento'], [1.2, 'viento']]], arepas: ['¡Un millón de arepas!', [[.6, 'golpes'], [1, 'retumba'], [1.6, 'golpes'], [2.3, 'ding']]], mochila: ['¡Achís!', [[.3, 'golpes'], [1.1, 'viento'], [1.2, 'grito']]], regresa: ['Es de todos.', [[.2, 'magia'], [.7, 'retumba'], [1.8, 'bien']]],
  cinco: ['Son las cinco.', [[.2, 'tictac'], [.9, 'magia'], [1.5, 'uh']]], tina: ['¡Ocupado!', [[.4, 'carta'], [.9, 'viento'], [1.3, 'uh']]], frito: ['¡Estoy frito!', [[.3, 'prensa'], [1, 'magia'], [1.3, 'grito']]], tapon: ['¡Hay un coco!', [[.1, 'viento'], [1.0, 'sello'], [1.4, 'bien']]], marea: ['El mar volvió.', [[.2, 'viento'], [.9, 'viento'], [1.6, 'bien']]] };
const VARIAS = ['llega'];
/* ── dónde están las cosas ── */
const BUSCA = { posada: { f: 'posada', q: 'pancho', cosas: ['key', 'hat', 'maraca'], ultima: 'caracola', sitios: { ham: ['hamaca', 'on', 'encima de la hamaca', 'on top of the hammock'], bote: ['bote', 'under', 'debajo del bote', 'under the boat'], cava: ['cava', 'in', 'en la cava', 'in the cooler'], mal: ['suitcase', 'in', 'en la maleta', 'in the suitcase'] } } };
const DUENOS = {};
/* los tres colados del bus y los clientes de la bandeja */
const MAL = { f: 'bus', q: ['cactus', 'mango', 'greca'], l: ['merida', 'maracaibo', 'canaima'], n: { cactus: 'the cactus', mango: 'the mango', greca: 'the coffee pot' } };
const REP = {
  1: { f: 'arepera', q: ['aurora', 'wilmer', 'mango'], n: ['coffee', 'arepita', 'jugo', 'icecream'], es: { aurora: 'Aurora', wilmer: 'Wilmer', mango: 'the mango' }, pide([a, b, c]) { const o = (x, y) => { const L = [x, y].sort((i, j) => this.n.indexOf(i) - this.n.indexOf(j)); return [...FR.o(...L), L]; }; return { aurora: [...FR.quiero(a), [a]], wilmer: o(a, b), mango: o(b, c) }; } },
  /* aquí no piden nada: dicen cómo están y hay que entender qué les ayuda */
  2: { f: 'posada', q: ['tito', 'marisol', 'pancho'], n: ['hamaca', 'icecream', 'coffee', 'abrigo'], es: { tito: 'Tito', marisol: 'Marisol', pancho: 'Pancho' }, pide(n) {
    const o = q => q === 'marisol' ? 'a' : 'o', A = [q => [`Estoy cansad${o(q)}. No quiero café.`, 'I’m tired. I don’t want coffee.', ['hamaca']], () => ['Estoy triste.', 'I’m sad.', ['icecream', 'coffee']], () => ['Tengo frío. Estoy mal.', 'I’m cold. I feel bad.', ['abrigo', 'coffee']]], i = this.n.indexOf(n[0]) % 3; return Object.fromEntries(this.q.map((q, j) => [q, A[(i + j) % 3](q)])); } }
};
/* las palabras de cada clase, para repasarlas */
const VOCAB = { 1: ['soy', 'un', 'una', 'quien', 'como', 'key', 'sun', 'hat', 'icecream', 'apple'], 2: ['eres', 'de', 'donde', 'merida', 'maracaibo', 'margarita', 'canaima'], 3: ['quiero', 'quieres', 'porfavor', 'que', 'coffee', 'arepita', 'jugo'], 4: ['mia', 'todos'], 5: ['son', 'es', 'hora', 'n1', 'n3', 'n5'], 6: ['hay', 'esta', 'elmar', 'coco', 'hamaca', 'gafas'], 7: ['estoy', 'estas', 'bien', 'feliz', 'triste'], 8: ['caracola', 'water'] };
/* palabra → inglés, al tocarla en un globo */
const DIC = { 'mérida': 'Mérida', 'margarita': 'Margarita', 'mil': 'a thousand', 'cocos': 'coconuts', 'al': 'to the / at the', 'pagada': 'paid', 'uf': 'phew', 'ah': 'oh', 'mmm': 'mmm', 'cactus': 'cactus', hola: 'hello', adiós: 'goodbye', soy: 'I am (for good)', eres: 'you are', es: 'is', somos: 'we are', son: 'they are', está: 'is (right now)', estoy: 'I am (right now)', estás: 'you are (right now)', quién: 'who', qué: 'what / how…!', cómo: 'how', dónde: 'where', cuándo: 'when', adónde: 'where to', de: 'from / of', del: 'from the / of the', el: 'the', la: 'the', los: 'the', las: 'the', un: 'a', una: 'a / one', y: 'and', o: 'or', en: 'in / on / at', con: 'with', para: 'for', por: 'for (por favor: please)', favor: 'favour (por favor: please)', gracias: 'thank you', perdón: 'sorry', sí: 'yes', no: 'no / not', ajá: 'uh-huh', mi: 'my', tu: 'your', tú: 'you', yo: 'I', te: 'yourself', llamas: 'you call (te llamas: your name is)', mía: 'mine', tuyo: 'yours', todos: 'everyone / all', algo: 'something', nada: 'nothing', nadie: 'nobody', otra: 'another (otra vez: again)', vez: 'time (otra vez: again)', como: 'like (it only resembles)', aquí: 'here', allá: 'over there', también: 'too', más: 'more', mucho: 'much, a lot', muy: 'very', bien: 'fine, well', mal: 'bad', nuevo: 'new', nueva: 'new', feliz: 'happy', triste: 'sad', cansado: 'tired', cansada: 'tired', frito: 'fried', ocupado: 'occupied', linda: 'pretty', rico: 'nice, tasty', quiero: 'I want', quieres: 'you want', quieren: 'they want', quiere: 'wants', hay: 'there is / there are', tengo: 'I have (tengo hambre: I’m hungry)', tiene: 'has (tiene calor: is hot)', dices: 'you say', tienes: 'you have, you get', dijo: 'said', lo: 'it', sé: 'I know', dormir: 'to sleep', mira: 'look', gusta: 'pleases (¿te gusta?: do you like it?)', fue: 'went (se fue: is gone)', se: '(goes with the verb)', va: 'goes', preguntar: 'to ask', amor: 'love', cielo: 'sky (mi cielo: sweetheart)', gusto: 'pleasure (mucho gusto: nice to meet you)', luz: 'light', llave: 'key', café: 'coffee', sol: 'sun', sombrero: 'hat', helado: 'ice cream', manzana: 'apple', arepa: 'corn bun, the answer to everything', arepas: 'arepas', arepera: 'arepa place', jugo: 'juice', queso: 'cheese', cambur: 'banana', mango: 'mango', coco: 'coconut', agua: 'water', pescado: 'fish (to eat)', pez: 'fish (alive)', huevo: 'egg', burro: 'donkey / idiot', chigüire: 'capybara', guacamaya: 'macaw', montaña: 'mountain', norte: 'north', valle: 'valley', bus: 'bus', libro: 'book', casa: 'home', calor: 'heat', frío: 'cold', horno: 'oven', persona: 'person', gente: 'people', señor: 'Mr.', capitán: 'captain', mamá: 'mum', mesa: 'table', almuerzo: 'lunch', millón: 'million', silencio: 'silence', pelota: 'ball', mar: 'sea', playa: 'beach', bote: 'boat', baño: 'bathroom', habitación: 'room', posada: 'inn', nota: 'note', foto: 'photo', fotos: 'photos', toallas: 'towels', hamaca: 'hammock', cava: 'cooler', caracola: 'seashell', maleta: 'suitcase', maraca: 'maraca', gafas: 'sunglasses', abrigo: 'coat', teléfono: 'phone', pasillo: 'hallway', puerta: 'door', hambre: 'hunger', hora: 'hour, time', noches: 'nights (buenas noches: good night)', buenas: 'good', uno: 'one', dos: 'two', tres: 'three', cuatro: 'four (and a small guitar)', cinco: 'five', seis: 'six', siete: 'seven', ocho: 'eight', nueve: 'nine', diez: 'ten', once: 'eleven', doce: 'twelve', encima: 'on top', debajo: 'under', pagado: 'paid', fin: 'end (por fin: finally)', siempre: 'always (para siempre: forever)', chiste: 'joke', ay: 'oh!', achís: 'achoo!', clic: 'click', silla: 'chair' };
if (typeof module !== 'undefined') module.exports = { HISTORIA, RAROS, PERDIDOS, SECRETO, PROLOGO, VOCAB, DIC, FIG, UNIDADES, BUSCA, DUENOS, MAL, REP, PELIS, VARIAS };
