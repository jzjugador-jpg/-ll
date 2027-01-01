/* SEMANA 1, días 2, 3 y 4. Mismo molde que el día 1. Todo pasa por el sofá: {A} lo quiere, el sofá desaparece y vuelve. */
Object.assign(ESTR, {
  ir: { g: 2, c: 1, es: 'va', w: ['va a', 'va'], en: 'goes, is going to', ej: ['a dónde va y qué va a pasar', 'where someone goes, and what will happen'], i: '🏹', con: ['con la flecha', 'with the arrow'], r: ['«Va a» es la flecha: a dónde va o qué va a pasar.', '“Va a” is the arrow: where someone goes, or what is going to happen.'] },
  querer: { g: 2, c: 2, es: 'quiere', w: ['quiere'], en: 'wants', ej: ['lo que tira de ti', 'what pulls you'], i: '🧲', con: ['con el imán', 'with the magnet'], r: ['«Quiere» es el imán: una cosa o una acción que tira de ti.', '“Quiere” is the magnet: a thing or an action that pulls you.'] },
  poder: { g: 2, c: 3, es: 'puede', w: ['puede'], en: 'can', ej: ['con la llave, sí', 'with the key, yes'], i: '🔑', con: ['con la llave', 'with the key'], r: ['«Puede» es la llave: con ella, sí; sin ella, no puede.', '“Puede” is the key: with it, yes; without it, can’t.'] },
  quien: { g: 3, c: 1, es: 'quién', w: ['quién'], en: 'who', ej: ['detrás hay alguien', 'there is someone behind it'], i: '🎭', con: ['con la máscara', 'with the mask'], r: ['«¿Quién?» es la máscara: detrás hay alguien.', '“¿Quién?” is the mask: there is someone behind it.'] },
  donde: { g: 3, c: 2, es: 'dónde', w: ['dónde'], en: 'where', ej: ['busca un lugar', 'looks for a place'], i: '🔦', con: ['con la linterna', 'with the flashlight'], r: ['«¿Dónde?» es la linterna: busca un lugar.', '“¿Dónde?” is the flashlight: it looks for a place.'] },
  porque: { g: 3, c: 3, es: 'por qué', w: ['por qué', 'porque'], en: 'why, because', ej: ['sale en dos, vuelve en uno: porque', 'leaves as two words, comes back as one'], i: '🪃', con: ['con el bumerán', 'with the boomerang'], r: ['El bumerán: preguntas «¿por qué?» y te vuelve «porque».', 'The boomerang: you ask “¿por qué?” and “porque” comes back.'] }
});
Object.assign(PAL, {
  saltar: { es: 'saltar', en: 'to jump', d: 'a,50,22,68,o,salta', c: ['Es volar, pero muy poco rato.', 'It’s flying, but not for long.'], v: 'saltar' },
  romper: { es: 'romper', en: 'to break', d: '🏺,46,2,74,r40 💥,76,44,44', c: ['Un jarrón se convierte en un puzle.', 'A vase turns into a puzzle.'], v: 'romper' },
  esconder: { es: 'esconder', en: 'to hide (something)', d: '📦,64,0,62 🐟,62,52,36 a,24,0,70,n', c: ['Es poner algo donde nadie mira.', 'It’s putting something where nobody looks.'], v: 'esconder' },
  ganar: { es: 'ganar', en: 'to win', d: 'b,34,0,80,h 🏆,76,10,66', c: ['La copa, el sofá y la última pizza: todo tuyo.', 'The cup, the sofa and the last pizza: all yours.'], v: 'ganar' },
  empujar: { es: 'empujar', en: 'to push', d: 'a,24,0,70,s,tiembla 🛋️,72,0,64', c: ['Es una pelea con algo que no se mueve.', 'It’s a fight with something that won’t move.'], v: 'empujar' },
  subir: { es: 'subir', en: 'to go up', d: '🪜,62,0,96 a,38,30,58,o', c: ['Es caerse, pero al revés.', 'It’s falling, but backwards.'], v: 'subir' },
  robar: { es: 'robar', en: 'to steal', d: '🥷,34,0,88 🍕,80,14,46', c: ['Es pedir prestado sin decirlo.', 'It’s borrowing without saying so.'], v: 'robar' },
  ayudar: { es: 'ayudar', en: 'to help', d: 'b,78,0,58,s 🛟,48,14,46 a,18,0,66,o', c: ['Es ser el paraguas de otra persona.', 'It’s being someone else’s umbrella.'], v: 'ayudar' },
  huella: { es: 'la huella', en: 'the paw print', d: '🐾,34,6,54 🐾,70,44,46,r20', c: ['Es la firma de una pata.', 'It’s a paw’s signature.'], v: 'huella' },
  llave: { es: 'la llave', en: 'the key', d: '🔑,50,10,80', c: ['Es pequeña y manda más que la puerta.', 'It’s small, and still the door’s boss.'], v: 'llave' },
  ruido: { es: 'el ruido', en: 'the noise', d: '📢,42,8,74 💥,80,42,40', c: ['Es un elefante con tacones.', 'It’s an elephant in high heels.'], v: 'ruido' },
  ventana: { es: 'la ventana', en: 'the window', d: '🪟,58,8,88 b,24,0,52,o', c: ['Es la tele de los gatos.', 'It’s TV for cats.'], v: 'ventana' },
  puerta: { es: 'la puerta', en: 'the door', d: '🚪,58,0,96 a,24,0,52,s', c: ['Un gato siempre quiere estar al otro lado.', 'A cat always wants to be on the other side.'], v: 'puerta' },
  sombra: { es: 'la sombra', en: 'the shadow', d: 'a,30,0,66,n a,70,0,92,n,sombra', c: ['Te sigue todo el día y no paga nada.', 'It follows you all day and pays nothing.'], v: 'sombra' },
  secreto: { es: 'el secreto', en: 'the secret', d: '🤫,50,8,84', c: ['No se ve y pesa muchísimo.', 'You can’t see it, and it weighs a ton.'], v: 'secreto' },
  mentira: { es: 'la mentira', en: 'the lie', d: '🤥,50,8,84', c: ['Tiene las patas muy cortas: no llega lejos.', 'It has very short legs: it doesn’t get far.'], v: 'mentira' }
});
CLASES[2] = {
  n: 2, sem: 1, dia: 2, t: ['El plan de {A}', '{A}’s plan'], port: ['sala', 'b,50,33,46,d a,15,4,50,h', ''],
  obj: ['Al terminar, dices qué quiere tu gato, qué puede hacer y qué va a pasar.', 'By the end, you can say what your cat wants, what it can do and what is going to happen.'],
  lio: ['{A} tiene un plan para ganar el sofá. El plan es malísimo.', '{A} has a plan to win the sofa. It’s a terrible plan.'],
  e: ['ir', 'querer', 'poder'], pal: [['saltar', 'romper', 'esconder', 'ganar'], ['empujar', 'subir', 'robar', 'ayudar']],
  mira: [
    { e: 'querer', b: [
      [['El sofá', 'The sofa'], ['Quiere el sofá.', '{HA} wants the sofa.'], 'quiere_el_sofa', 'sala', 'b,50,33,46,d a,15,4,50,h', ''],
      [['Y también', 'And also'], ['Quiere comer.', '{HA} wants to eat.'], 'quiere_comer', 'cocina', 'a,40,4,66,h 🍕,74,20,34,flota', ''],
      [['Y más, y más', 'And more, and more'], ['Quiere todo.', '{HA} wants everything.'], 'quiere_todo', 'cocina', 'a,50,2,78,h 🍕,16,10,36 🍗,28,44,32 🏆,82,8,46 🐟,72,56,28', 'lluvia:🍕']],
      r: [['«Quiere» es un imán.', '“Quiere” is a magnet.'], ['Tira de ti: una cosa o una acción.', 'It pulls you: a thing or an action.']] },
    { e: 'poder', b: [
      [['Primer intento', 'First try'], ['No puede subir.', '{HA} can’t get up there.'], 'no_puede_subir', 'sala', 'b,50,33,46,o a,15,4,46,s', ''],
      [['Segundo intento', 'Second try'], ['No puede empujar.', '{HA} can’t push it.'], 'no_puede_empujar', 'sala', 'b,50,33,46,d a,13,4,48,s,tiembla 💥,27,30,24', 'terremoto'],
      [['Con la llave', 'With the key'], ['¡Puede abrir la nevera!', '{HA} can open the fridge!'], 'puede_abrir_la_nevera', 'cocina', 'a,46,4,68,o 🔑,76,38,34,flota', '']],
      r: [['«Puede» es una llave.', '“Puede” is a key.'], ['Con ella, sí. Sin ella, no puede.', 'With it, yes. Without it, no.']] },
    { e: 'ir', b: [
      [['El plan nuevo', 'The new plan'], ['Va a la cocina.', '{HA} is going to the kitchen.'], 'va_a_la_cocina', 'pasillo', 'a,36,4,60,h 🏹,72,34,34', ''],
      [['Tiene una idea', '{HA} has an idea'], ['Va a saltar.', '{HA} is going to jump.'], 'va_a_saltar', 'sala', 'b,50,33,46,d a,15,4,50,o,salta', ''],
      [['Mira el jarrón', 'Look at the vase'], ['Va a romper algo.', '{HA} is going to break something.'], 'va_a_romper_algo', 'sala', 'b,50,33,46,s a,18,44,44,o,salta 🏺,82,8,40,r20', '']],
      r: [['«Va a» es una flecha.', '“Va a” is an arrow.'], ['Ya salió: a un lugar o a algo que va a pasar.', 'It’s already flying: to a place, or to something that is about to happen.']] }
  ],
  orden: 'b_e2 b_e3 b_e1 b_v1 b_h1 b_h2 b_h3 b_v3 b_a3 b_r1 b_r2 b_v2 b_c2 b_c1 b_c3'.split(' '),
  prac: [
    { k: 'escucha', id: 'b_e1', e: 'ir', v: 'va_a_romper_algo', f: ['Va a romper algo.', '{HA} is going to break something.'], o: ['a,28,0,70,o 🏺,76,14,56,r20', 'a,40,0,84,d 💤,84,54,34', 'a,32,0,78,h 🍕,78,20,46'], no: [null, ['Ahí va a dormir.', 'There, {hA} is going to sleep.'], ['Ahí va a comer.', 'There, {hA} is going to eat.']] },
    { k: 'escucha', id: 'b_e2', e: 'querer', v: 'quiere_dormir', f: ['Quiere dormir.', '{HA} wants to sleep.'], o: ['a,32,0,78,h 🍗,78,16,48', 'a,30,0,70,h 🏆,76,8,60', 'a,38,0,82,d 🌙,82,54,40'], no: [['Ahí quiere comer.', 'There, {hA} wants to eat.'], ['Ahí quiere ganar.', 'There, {hA} wants to win.'], null] },
    { k: 'escucha', id: 'b_e3', e: 'poder', v: 'no_puede_subir', f: ['No puede subir.', '{HA} can’t get up there.'], o: ['🛋️,50,0,72 a,50,30,60,h', '🛋️,66,0,70 a,18,0,50,s', 'a,50,24,72,s 📦,50,0,54'], no: [['Ahí ya está arriba: puede.', 'There, {hA} is already up: {hA} can.'], null, ['Ahí está en la caja.', 'There, {hA} is in the box.']] },
    { k: 'hueco', id: 'b_h1', e: 'querer', f: 'sala', d: 'b,50,33,46,d a,15,4,50,h 🧲,30,34,24', q: ['El sofá tira de {A}.', 'The sofa pulls {A}.'], a: '{A}', z: 'dormir en el sofá.', en: '{A} wants to sleep on the sofa.', o: ['va', 'quiere', 'puede'], ok: 'quiere',
      no: { va: ['«Va dormir»: a la flecha le falta la punta, la «a».', '“Va dormir”: the arrow is missing its tip, the “a”.', 'b,50,33,46,d a,15,4,50,s 🏹,30,34,24,r20'], puede: ['¿Puede? {B} está encima. Todavía no hay llave.', 'Can {hA}? {B} is on top of it. No key yet.', 'b,50,33,50,o a,15,4,46,s 🔑,32,34,22'] } },
    { k: 'hueco', id: 'b_h2', e: 'ir', f: 'sala', d: 'b,50,33,46,d a,15,4,50,o,salta', q: ['Tres, dos, uno…', 'Three, two, one…'], a: '{A}', z: 'a saltar.', en: '{A} is going to jump.', o: ['va', 'quiere', 'puede'], ok: 'va',
      no: { quiere: ['El imán no lleva «a»: quiere saltar.', 'The magnet takes no “a”: quiere saltar.', 'b,50,33,46,d a,15,4,50,s 🧲,30,34,24'], puede: ['La llave no lleva «a»: puede saltar.', 'The key takes no “a”: puede saltar.', 'b,50,33,46,d a,15,4,50,s 🔑,30,34,24'] } },
    { k: 'hueco', id: 'b_h3', e: 'poder', f: 'pasillo', d: 'a,34,4,60,s 🚪,74,4,72', q: ['Falta la llave.', 'The key is missing.'], a: '{A} no', z: 'abrir la puerta.', en: '{A} can’t open the door.', o: ['va', 'quiere', 'puede'], ok: 'puede',
      no: { va: ['A la flecha le falta la «a». Y sin llave no hay plan.', 'The arrow is missing its “a”. And with no key, there’s no plan.', 'a,34,4,60,s 🚪,74,4,72 🏹,54,56,24'], quiere: ['Sí quiere. Lo que falta es la llave.', 'Oh, {hA} wants to. What’s missing is the key.', 'a,34,4,60,h 🚪,74,4,72 🧲,54,56,24'] } },
    { k: 'arma', id: 'b_a3', e: 'poder', f: 'sala', d: 'b,50,33,50,d a,13,4,46,s,tiembla', q: ['{B} pesa como tres neveras.', '{B} weighs as much as three fridges.'], s: [['{A}', 'no', 'puede', 'empujar', 'el sofá']], x: ['empuja', 'puedo'], en: '{A} can’t push the sofa.', ve: { poder: 'puede' } },
    { k: 'arregla', id: 'b_r1', e: 'ir', f: 'sala', d: 'a,32,6,58,s 🏹,70,10,44,r40', w: ['{A}', 'va', 'romper', 'el jarrón'], i: 1, ok: 'va a', o: ['quiere a', 'va', 'va a'], fin: 'a,30,6,58,o,salta 🏺,72,6,42,r40 💥,72,46,34', en: '{A} is going to break the vase.', q: ['Así, la flecha no tiene punta.', 'Like this, the arrow has no tip.'], mal: ['Sigue rota. ¿Qué le falta a la flecha?', 'Still broken. What is the arrow missing?'] },
    { k: 'arregla', id: 'b_r2', e: 'querer', f: 'sala', d: 'b,28,4,58,o b,72,4,58,d', w: ['{B}', 'quiere', 'duerme'], i: 2, ok: 'dormir', o: ['duerme', 'duermo', 'dormir'], fin: 'b,50,33,46,d 🧲,78,40,26', en: '{B} wants to sleep.', q: ['Así hay dos {B}: una frase, dos verbos que mandan.', 'Like this there are two {B}s: one sentence, two verbs in charge.'], mal: ['Sigue rota. Detrás del imán, el verbo va entero.', 'Still broken. After the magnet, the verb stays whole.'] },
    { k: 'arma', id: 'b_c1', e: 'ir', f: 'sala', d: 'a,32,4,60,o,salta 🏆,74,6,46', q: ['{A} va a ganar. ¿Y tú?', '{A} is going to win. And you?'], s: [['yo', 'voy', 'a', 'ganar']], x: ['va', 'gano', 'soy'], en: 'I am going to win.', ve: { ir: 'voy' } },
    { k: 'arma', id: 'b_c2', e: 'querer', f: 'cocina', d: 'b,42,2,72,h 🍕,76,20,36', q: ['{B} quiere comer pizza. ¿Y tú?', '{B} wants to eat pizza. And you?'], s: [['yo', 'quiero', 'comer', 'pizza']], x: ['quiere', 'como', 'voy'], en: 'I want to eat pizza.', ve: { querer: 'quiero' } },
    { k: 'arma', id: 'b_c3', e: 'poder', f: 'sala', d: 'b,50,33,46,o a,15,4,46,s', q: ['{A} no puede subir al sofá. ¿Y tú?', '{A} can’t get on the sofa. And you?'], s: [['yo', 'puedo', 'subir', 'al sofá']], x: ['puede', 'subo'], en: 'I can get on the sofa.', ve: { poder: 'puedo' } },
    /* repaso del día 1 */
    { k: 'arregla', id: 'b_v1', e: 'estar', f: 'sala', d: '🧱,50,6,50 👀,50,50,18', w: ['{A}', 'es', 'en', 'el', 'suelo'], i: 1, ok: 'está', o: ['tiene', 'es', 'está'], fin: 'b,50,33,46,d a,15,4,48,s', en: '{A} is on the floor.', q: ['Así, {A} es un trozo de suelo.', 'Like this, {A} is a piece of floor.'] },
    { k: 'arma', id: 'b_v2', e: 'tener', f: 'cocina', d: 'a,42,4,66,s 👻,76,22,46,flota', q: ['¿Qué hay en la mochila de {A}?', 'What’s in {A}’s backpack?'], s: [['{A}', 'tiene', 'mucho', 'miedo']], x: ['es', 'está'], en: '{A} is very scared.', ve: { tener: 'tiene' } },
    { k: 'hueco', id: 'b_v3', e: 'ser', f: 'sala', d: 'b,50,4,86,o', q: ['Lunes, martes, siempre.', 'Monday, Tuesday, always.'], a: '{B}', z: 'más grande que el sofá.', en: '{B} is bigger than the sofa.', o: ['es', 'está', 'tiene'], ok: 'es',
      no: { está: ['¿Solo hoy? No: siempre. Eso es la piedra.', 'Just today? No, always. That’s the rock.', 'b,46,4,80,s ☁️,82,54,34,flota'], tiene: ['«Más grande» no cabe en la mochila. {B}, tampoco.', '“Bigger” doesn’t fit in the backpack. Neither does {B}.', 'b,42,4,80,s 🎒,82,4,36'] } }
  ],
  habla: [
    { id: 'p1', f: 'sala', d: 'b,50,33,46,d a,15,4,50,h', q: ['¿Qué tira de {A}?', 'What pulls {A}?'], s: [['{A}', 'quiere', 'dormir', 'en el sofá', 'de {B}']], x: ['duerme', 'va'], en: '{A} wants to sleep on {B}’s sofa.', ve: { querer: 'quiere' }, pi: '🧲 🛋️',
      l: ['sala', 'b,50,33,50,o a,15,4,44,s', '', ['{B} abre un ojo. La respuesta es no.', '{B} opens one eye. The answer is no.']] },
    { id: 'p2', f: 'sala', d: 'b,50,33,46,d a,13,4,50,o', q: ['El plan número uno. ¿Qué va a pasar?', 'Plan number one. What is going to happen?'], s: [['{A}', 'va a', 'empujar', 'el sofá', 'con la cabeza'], ['{A}', 'va a', 'empujar', 'con la cabeza', 'el sofá']], x: ['va', 'empuja'], en: '{A} is going to push the sofa with {hiA} head.', ve: { ir: 'va a' }, pi: '🏹 🛋️',
      l: ['sala', 'b,50,33,46,d a,13,4,48,s,tiembla 💥,28,26,30', 'terremoto lluvia:💥', ['El sofá no se mueve. La cabeza, sí.', 'The sofa doesn’t move. The head does.']] },
    { id: 'p3', f: 'sala', d: 'b,50,33,54,o a,13,4,46,s', q: ['¿Cuál es el problema?', 'What is the problem?'], s: [['{A}', 'no', 'puede', 'subir', 'porque', '{B}', 'es', 'enorme']], x: ['está', 'sube'], en: '{A} can’t get up because {B} is enormous.', ve: { poder: 'puede', ser: 'es' }, pi: '🔑 🐘',
      l: ['sala', 'b,50,4,112,s,crece a,8,2,30,s', 'terremoto', ['{B} lo oye. Y crece.', '{B} hears it. And grows.']] },
    { id: 'p4', f: 'sala', d: 'b,50,33,46,d a,15,4,48,s 💧,24,36,14', q: ['Todo junto: qué quiere, qué no puede y qué va a pasar.', 'All together: what {hA} wants, what {hA} can’t do and what is going to happen.'], s: [['{A}', 'quiere', 'el sofá,', 'no', 'puede', 'subir', 'y', 'va a', 'llorar']], x: [], en: '{A} wants the sofa, can’t get up and is going to cry.', ve: { querer: 'quiere', poder: 'puede', ir: 'va a' }, pi: '🧲 🔑 🏹',
      l: ['sala', 'b,50,33,46,s,tiembla a,15,4,50,s', 'terremoto lluvia:💧', ['Llora tanto que el sofá empieza a flotar.', '{HA} cries so much that the sofa starts to float.']] },
    { id: 'p5', yo: 1, f: 'sala', d: 'a,30,4,58,o b,70,4,56,o', q: ['Ahora tú. Elige las tuyas: todas valen.', 'Now you. Pick yours: they all work.'], en: '', ve: { ir: 'voy a', querer: 'quiero', poder: 'no puedo' }, pi: '🏹 🧲 🔑',
      yoo: [['voy a', [['dormir', 'sleep'], ['jugar', 'play'], ['comer pizza', 'eat pizza']]], ['quiero', [['ganar', 'win'], ['otro gato', 'another cat'], ['dormir tres días', 'sleep for three days']]], ['no puedo', [['volar', 'fly'], ['cantar', 'sing'], ['robar un sofá', 'steal a sofa']]]],
      l: ['sala', 'a,28,4,62,h,salta b,72,4,60,h,salta', 'lluvia:🏆', ['Es mejor plan que el de {A}.', 'It’s a better plan than {A}’s.']] }
  ],
  dice: ['p1', 'p2', 'p3', 'p4', 'p5'],
  cuenta: [
    { e: 'querer', f: 'cocina', d: 'b,38,2,72,h 🍗,76,20,40,flota', q: ['¿Qué quiere {B}?', 'What does {B} want?'], ini: '{B} quiere…', mod: '{B} quiere comer pollo.', en: '{B} wants to eat chicken.' },
    { e: 'poder', f: 'pasillo', d: 'b,34,4,62,s 🚪,74,4,72', q: ['¿Qué no puede hacer {B}?', 'What can’t {B} do?'], ini: '{B} no puede…', mod: '{B} no puede abrir la puerta.', en: '{B} can’t open the door.' },
    { e: 'ir', f: 'sala', d: 'a,28,6,58,o,salta 🏺,74,8,44,r20', q: ['¿Qué va a pasar?', 'What is going to happen?'], ini: '{A} va a…', mod: '{A} va a romper el jarrón.', en: '{A} is going to break the vase.' }
  ],
  manana: ['¿Dónde está el sofá?', 'Where is the sofa?']
};
CLASES[3] = {
  n: 3, sem: 1, dia: 3, preg: 1, t: ['¿Dónde está el sofá?', 'Where is the sofa?'], port: ['vacia', 'a,30,4,54,s b,66,4,58,s', ''],
  obj: ['Al terminar, haces preguntas tú: quién, dónde y por qué.', 'By the end, you ask the questions: who, where and why.'],
  lio: ['El sofá no está. {B} no puede dormir. Hay que preguntar.', 'The sofa is gone. {B} can’t sleep. Time to ask questions.'],
  e: ['quien', 'donde', 'porque'], pal: [['huella', 'ventana', 'ruido', 'llave'], ['puerta', 'sombra', 'secreto', 'mentira']],
  mira: [
    { e: 'donde', b: [
      [['Lunes, siete de la mañana', 'Monday, seven in the morning'], ['¿Dónde está el sofá?', 'Where is the sofa?'], 'donde_esta_el_sofa', 'vacia', 'b,50,4,62,s ❓,76,48,34,flota', ''],
      [['Hora de comer', 'Lunch time'], ['¿Dónde está la pizza?', 'Where is the pizza?'], 'donde_esta_la_pizza', 'cocina', 'a,44,4,66,s ❓,76,44,34,flota', ''],
      [['De noche', 'At night'], ['¿Dónde estoy?', 'Where am I?'], 'donde_estoy', 'pasillo', 'b,50,4,64,s,tiembla 🔦,24,20,30,r20', '']],
      r: [['«¿Dónde?» es una linterna.', '“¿Dónde?” is a flashlight.'], ['Busca un lugar.', 'It looks for a place.']] },
    { e: 'quien', b: [
      [['Una pista', 'A clue'], ['¿Quién tiene el sofá?', 'Who has the sofa?'], 'quien_tiene_el_sofa', 'vacia', 'a,28,4,54,s b,72,4,56,s 🐾,50,4,24', ''],
      [['Un ruido', 'A noise'], ['¿Quién está ahí?', 'Who is there?'], 'quien_esta_ahi', 'pasillo', 'b,26,4,56,s,tiembla a,66,4,86,n,sombra', 'terremoto'],
      [['Se abre la puerta', 'The door opens'], ['¿Quién eres?', 'Who are you?'], 'quien_eres', 'pasillo', 'b,28,4,56,s a,66,4,66,h 🎭,66,28,30', '']],
      r: [['«¿Quién?» es una máscara.', '“¿Quién?” is a mask.'], ['Detrás siempre hay alguien.', 'There is always someone behind it.']] },
    { e: 'porque', b: [
      [['La pregunta sale', 'The question goes out'], ['¿Por qué lloras?', 'Why are you crying?'], 'por_que_lloras', 'vacia', 'a,28,4,54,o b,68,4,60,s 💧,79,34,16', ''],
      [['La respuesta vuelve', 'The answer comes back'], ['Porque tengo sueño.', 'Because I am sleepy.'], 'porque_tengo_sueno', 'vacia', 'a,28,4,54,n b,68,4,60,d 💤,84,46,26', ''],
      [['Y sale otra', 'And another one goes out'], ['¿Por qué no hay sofá?', 'Why is there no sofa?'], 'por_que_no_hay_sofa', 'vacia', 'a,28,4,54,s b,68,4,60,o 🪃,50,56,30,flota', '']],
      r: [['«¿Por qué?» es un bumerán.', '“¿Por qué?” is a boomerang.'], ['Sale en dos trozos, por qué, y vuelve en uno: porque.', 'It leaves in two pieces, por qué, and comes back in one: porque.']] }
  ],
  orden: 'd_e2 d_e1 d_e3 d_v1 d_h2 d_h1 d_h3 d_v3 d_a1 d_a3 d_v2 d_r3 d_c2 d_c3 d_c1'.split(' '),
  prac: [
    { k: 'escucha', id: 'd_e1', e: 'quien', resp: 1, v: 'quien_tiene_el_sofa', f: ['¿Quién tiene el sofá?', 'Who has the sofa?'], o: ['🏠,50,4,88', 'a,50,0,88,h', '⏰,50,6,84'], no: [['Una casa contesta a «¿dónde?».', 'A house answers “where?”.'], null, ['Un reloj contesta a «¿cuándo?».', 'A clock answers “when?”.']] },
    { k: 'escucha', id: 'd_e2', e: 'donde', resp: 1, v: 'donde_esta_el_sofa', f: ['¿Dónde está el sofá?', 'Where is the sofa?'], o: ['b,50,0,86,o', '📅,50,6,84', '☁️,50,0,62 🛋️,50,38,56'], no: [['{B} contesta a «¿quién?».', '{B} answers “who?”.'], ['Un calendario contesta a «¿cuándo?».', 'A calendar answers “when?”.'], null] },
    { k: 'escucha', id: 'd_e3', e: 'porque', resp: 1, v: 'por_que_lloras', f: ['¿Por qué lloras?', 'Why are you crying?'], o: ['🛋️,50,4,66 🚫,50,10,84', '🏠,50,4,88', 'a,50,0,88,h'], no: [null, ['Una casa contesta a «¿dónde?».', 'A house answers “where?”.'], ['{A} contesta a «¿quién?».', '{A} answers “who?”.']] },
    { k: 'hueco', id: 'd_h1', e: 'quien', f: 'cocina', d: 'a,40,4,66,o 🍕,76,18,36,tiembla', q: ['La respuesta es: «{B}».', 'The answer is: “{B}”.'], a: '', z: 'quiere mi pizza?', en: 'Who wants my pizza?', o: ['¿Quién', '¿Dónde', '¿Por qué'], ok: '¿Quién',
      no: { '¿Dónde': ['La linterna busca un lugar. «{B}» no es un lugar. Casi.', 'The flashlight looks for a place. “{B}” is not a place. Almost.', 'b,42,2,72,o 🔦,80,30,40'], '¿Por qué': ['El bumerán trae un «porque». Aquí solo vuelve un nombre.', 'The boomerang brings back a “porque”. Here only a name comes back.', 'b,42,2,72,s 🪃,80,40,34'] } },
    { k: 'hueco', id: 'd_h2', e: 'donde', f: 'vacia', d: 'b,42,4,62,s ❓,74,46,34,flota', q: ['La respuesta es: «En la luna».', 'The answer is: “On the moon”.'], a: '', z: 'está el sofá?', en: 'Where is the sofa?', o: ['¿Quién', '¿Dónde', '¿Por qué'], ok: '¿Dónde',
      no: { '¿Quién': ['Detrás de la máscara hay alguien. La luna es un lugar.', 'Behind the mask there is someone. The moon is a place.', '🌙,40,12,64 🎭,64,12,40'], '¿Por qué': ['La respuesta no empieza por «porque».', 'The answer doesn’t start with “porque”.', 'b,42,4,62,s 🪃,74,46,34'] } },
    { k: 'hueco', id: 'd_h3', e: 'porque', f: 'vacia', d: 'a,28,4,54,o b,68,4,60,s 💧,79,34,16', q: ['—¿Por qué lloras?', '—Why are you crying?'], a: '—', z: 'no hay sofá.', en: '—Because there is no sofa.', o: ['Por qué', 'Porque', 'Dónde'], ok: 'Porque',
      no: { 'Por qué': ['Dos trozos es la ida. La respuesta vuelve en uno.', 'Two pieces is the way out. The answer comes back in one.', 'a,28,4,54,s b,68,4,60,s 🪃,40,60,24 🪃,58,60,24'], Dónde: ['La linterna pregunta. Aquí toca contestar.', 'The flashlight asks. Here you answer.', 'a,28,4,54,s b,68,4,60,s 🔦,50,56,28'] } },
    { k: 'arma', id: 'd_a1', e: 'donde', f: 'pasillo', d: 'a,34,4,60,s 🚪,74,4,72', q: ['La puerta está cerrada. ¿Qué preguntas?', 'The door is locked. What do you ask?'], s: [['¿Dónde', 'está', 'la llave', 'de la puerta?']], x: ['es', '¿Quién'], en: 'Where is the door key?', ve: { donde: '¿Dónde' } },
    { k: 'arma', id: 'd_a3', e: 'porque', f: 'vacia', d: 'b,48,4,64,s ⏰,82,8,34', q: ['Son las tres de la mañana y {B} canta.', 'It’s three in the morning and {B} is singing.'], s: [['¿Por qué', 'no', 'puede', 'dormir', '{B}?']], x: ['¿Porque', 'duerme'], en: 'Why can’t {B} sleep?', ve: { porque: '¿Por qué' } },
    { k: 'arregla', id: 'd_r3', e: 'quien', f: 'pasillo', d: 'b,28,4,56,s a,68,4,86,n,sombra', w: ['¿Dónde', 'está', 'ahí?'], i: 0, ok: '¿Quién', o: ['¿Dónde', '¿Por qué', '¿Quién'], fin: 'b,28,4,56,o a,68,4,66,h', en: 'Who is there?', q: ['Una voz contesta: «Soy yo».', 'A voice answers: “It’s me”.'] },
    { k: 'arma', id: 'd_c1', e: 'porque', f: 'sala', d: 'a,30,4,58,o b,70,4,56,o', q: ['—¿Por qué estudias español?', '—Why do you study Spanish?'], s: [['porque', 'quiero', 'hablar', 'con mi gato']], x: ['por qué', 'quiere'], en: 'Because I want to talk to my cat.', ve: { porque: 'porque' } },
    { k: 'arma', id: 'd_c2', e: 'donde', f: 'cocina', d: 'a,24,2,60,s 📢,60,10,34 ❓,82,42,30', q: ['{B} no contesta. Pregúntale a {B}.', '{B} isn’t answering. Ask {B}.'], s: [['¿Dónde', 'estás', 'ahora?']], x: ['está', 'eres'], en: 'Where are you now?', ve: { donde: '¿Dónde' } },
    { k: 'arma', id: 'd_c3', e: 'quien', f: 'pasillo', d: 'a,50,4,78,n,sombra 🔦,18,14,34,r20', q: ['La sombra te mira. Pregúntale.', 'The shadow is looking at you. Ask it.'], s: [['¿Quién', 'eres', 'tú?']], x: ['es', 'estás'], en: 'Who are you?', ve: { quien: '¿Quién' } },
    /* repaso de los días 1 y 2 */
    { k: 'arregla', id: 'd_v1', e: 'estar', f: 'vacia', d: '🎉,28,20,40 🎉,74,30,40 🎈,50,14,56,flota', w: ['¿Dónde', 'es', 'el', 'sofá?'], i: 1, ok: 'está', o: ['está', 'es', 'tiene'], fin: 'b,42,4,62,s ❓,74,46,34,flota', en: 'Where is the sofa?', q: ['Así, el sofá es una fiesta.', 'Like this, the sofa is a party.'] },
    { k: 'arma', id: 'd_v2', e: 'ir', f: 'vacia', d: 'a,44,4,62,o 🔦,78,30,34', q: ['{A} tiene una linterna y un plan.', '{A} has a flashlight and a plan.'], s: [['{A}', 'va a', 'buscar', 'el sofá']], x: ['va', 'busca'], en: '{A} is going to look for the sofa.', ve: { ir: 'va a' } },
    { k: 'hueco', id: 'd_v3', e: 'poder', f: 'vacia', d: 'b,46,4,64,s 🔑,80,40,26', q: ['Lo intenta. Nada.', '{HB} tries. Nothing.'], a: '{B} no', z: 'dormir en el suelo.', en: '{B} can’t sleep on the floor.', o: ['va', 'quiere', 'puede'], ok: 'puede',
      no: { va: ['A la flecha le falta la «a»: va a dormir.', 'The arrow is missing its “a”: va a dormir.', 'b,46,4,64,s 🏹,80,40,30'], quiere: ['Lo intenta: sí quiere. No tiene la llave.', '{HB} is trying: {hB} does want to. {HB} doesn’t have the key.', 'b,46,4,64,s 🧲,80,40,30'] } }
  ],
  habla: [
    { id: 'p1', f: 'vacia', d: 'b,50,4,62,s', q: ['Falta algo. Pregunta por el lugar.', 'Something is missing. Ask about the place.'], s: [['¿Dónde', 'está', 'el sofá', 'de {B}?']], x: ['es', '¿Quién'], en: 'Where is {B}’s sofa?', ve: { donde: '¿Dónde', estar: 'está' }, pi: '🔦 🛋️',
      l: ['vacia', 'b,50,4,62,s 🕷️,24,40,16,flota 🕷️,76,54,14,flota', '', ['Contesta una araña: «Yo también quiero saberlo».', 'A spider answers: “I’d like to know too”.']] },
    { id: 'p2', f: 'pasillo', d: 'b,28,4,58,s 🐾,56,4,24 🐾,72,18,24,r20', q: ['Hay huellas. Pregunta por el ladrón.', 'There are paw prints. Ask about the thief.'], s: [['¿Quién', 'tiene', 'la llave', 'de la ventana?']], x: ['tengo', '¿Dónde'], en: 'Who has the key to the window?', ve: { quien: '¿Quién', tener: 'tiene' }, pi: '🎭 🔑',
      l: ['pasillo', 'b,28,4,58,o a,70,4,60,s 🔑,88,44,20,flota', '', ['{A} mira al techo y canta muy bajito.', '{A} looks at the ceiling and sings very quietly.']] },
    { id: 'p3', f: 'vacia', d: 'a,40,4,62,s 🌙,76,44,38', q: ['{A} mira la luna. Pregunta la razón.', '{A} is looking at the moon. Ask the reason.'], s: [['¿Por qué', 'quiere', '{A}', 'ir', 'a la luna?'], ['¿Por qué', '{A}', 'quiere', 'ir', 'a la luna?']], x: ['¿Porque', 'va'], en: 'Why does {A} want to go to the moon?', ve: { porque: '¿Por qué', querer: 'quiere' }, pi: '🪃 🧲 🌙',
      l: ['pasillo', '🌙,50,2,70 🛋️,50,52,40,flota', '', ['Porque el sofá está allí. Los sofás flotan.', 'Because the sofa is up there. Sofas float.']] },
    { id: 'p4', f: 'vacia', d: 'b,50,4,64,s 💧,64,40,16', q: ['Ahora la respuesta: ¿cómo está {B} y por qué?', 'Now the answer: how is {B}, and why?'], s: [['{B}', 'está', 'triste', 'porque', 'no puede', 'dormir', 'en el suelo']], x: ['por qué', 'es'], en: '{B} is sad because {hB} can’t sleep on the floor.', ve: { porque: 'porque', estar: 'está', poder: 'no puede' }, pi: '☁️ 🪃 🔑',
      l: ['sala', 'b,50,33,50,h 💥,20,8,40 💥,82,10,40', 'terremoto lluvia:🎉', ['¡Pum! El sofá vuelve. Como un bumerán.', 'Bang! The sofa comes back. Like a boomerang.']] },
    { id: 'p5', yo: 1, tres: 1, f: 'sala', d: 'a,30,4,58,o b,70,4,56,o', q: ['Preguntas tú. Contesta el profe.', 'You ask. The teacher answers.'], en: '', ve: { quien: '¿Quién', donde: '¿Dónde', porque: '¿Por qué' }, pi: '🎭 🔦 🪃',
      yoo: [['¿Quién', [['cocina en tu casa', 'cooks at your house'], ['duerme más', 'sleeps the most'], ['es tu héroe', 'is your hero']]], ['¿Dónde', [['estás ahora', 'are you now'], ['quieres vivir', 'do you want to live'], ['está tu sofá', 'is your sofa']]], ['¿Por qué', [['eres profe', 'are you a teacher'], ['tienes sueño', 'are you sleepy'], ['no puedes volar', 'can’t you fly']]]],
      l: ['sala', 'a,28,4,62,o b,72,4,60,o ❓,50,56,28,flota', 'lluvia:❓', ['Ahora contesta el profe. Sin mentiras.', 'Now the teacher answers. No lies.']] }
  ],
  dice: ['p1', 'p2', 'p3', 'p4', 'p5'],
  cuenta: [
    { e: 'quien', f: 'pasillo', d: 'b,26,4,56,s,tiembla a,68,4,88,n,sombra', q: ['Hay alguien. ¿Qué preguntas?', 'Someone is there. What do you ask?'], ini: '¿Quién…?', mod: '¿Quién está ahí?', en: 'Who is there?' },
    { e: 'donde', f: 'cocina', d: 'a,40,4,66,s 🔑,74,20,40,sombra ❓,84,62,24,flota', q: ['Falta la llave. ¿Qué preguntas?', 'The key is missing. What do you ask?'], ini: '¿Dónde…?', mod: '¿Dónde está la llave?', en: 'Where is the key?' },
    { e: 'porque', f: 'sala', d: 'a,42,4,60,s 💧,55,36,16 🏺,76,4,36,r40', q: ['{A} llora. ¿Qué le preguntas?', '{A} is crying. What do you ask {hA}?'], ini: '¿Por qué…?', mod: '¿Por qué lloras?', en: 'Why are you crying?' }
  ],
  manana: ['Prueba con reloj', 'Timed test']
};
/* LA PRUEBA DEL DÍA 4: el motor del examen, más corta. Esta sí cuenta. ve y e: qué estructuras mide cada cosa. */
CLASES[4] = {
  n: 4, sem: 1, dia: 4, partes: ['palabras', 'frases', 'texto', 'fotos', 'preg'], pts: { palabras: 1, frases: 4, texto: 4, fotos: 5, preg: 6 },
  t: ['La prueba del sofá', 'The sofa test'], port: ['sala', 'b,50,33,46,s a,81,6,46,s', ''], obj: ['Presentas a tus gatos y preguntas tú. Con reloj y un solo intento.', 'You introduce your cats and ask the questions. Timed, one try only.'],
  palabras: { de: [1, 2, 3], n: 8, seg: 40 },
  frases: [
    { id: 't_f1', seg: 60, f: 'sala', d: 'a,42,4,60,s 🍌,68,4,18 💥,76,34,30', q: ['Cómo es {A} y dónde está', 'What {A} is like and where {hA} is'], ve: { ser: 'es', estar: 'está' }, x: ['tiene', 'son'],
      s: [['{A}', 'es', 'muy torpe', 'y', 'siempre', 'está', 'en el suelo'], ['{A}', 'es', 'muy torpe', 'y', 'está', 'siempre', 'en el suelo'], ['{A}', 'siempre', 'está', 'en el suelo', 'y', 'es', 'muy torpe'], ['{A}', 'está', 'siempre', 'en el suelo', 'y', 'es', 'muy torpe'], ['{A}', 'siempre', 'es', 'muy torpe', 'y', 'está', 'en el suelo']] },
    { id: 't_f2', seg: 60, f: 'vacia', d: 'b,46,4,64,s 🌙,78,44,30', q: ['El problema de {B}', '{B}’s problem'], ve: { tener: 'tiene', poder: 'no puede' }, x: ['está', 'duerme'], s: [['{B}', 'tiene', 'mucho sueño,', 'pero', 'no puede', 'dormir', 'en el suelo']] },
    { id: 't_f3', seg: 60, f: 'sala', d: 'b,50,33,46,d a,15,4,50,s ❄️,28,40,20', q: ['Qué quiere {A} y por qué', 'What {A} wants and why'], ve: { querer: 'quiere', porque: 'porque' }, x: ['por qué', 'duerme'], s: [['{A}', 'quiere', 'dormir', 'en el sofá', 'porque', 'tiene', 'frío']] },
    { id: 't_f4', seg: 60, f: 'pasillo', d: 'b,38,4,62,h 🍕,74,40,30,flota', q: ['Qué va a hacer {B} y por qué', 'What {B} is going to do and why'], ve: { ir: 'va a', tener: 'tiene' }, x: ['va', 'roba'], s: [['{B}', 'va a', 'robar', 'la pizza', 'porque', 'tiene', 'hambre']] },
    { id: 't_f5', seg: 45, f: 'cocina', d: 'a,40,4,66,s ❓,74,46,34', q: ['La respuesta es: «En la mesa». ¿Cuál es la pregunta?', 'The answer is: “On the table”. What is the question?'], ve: { donde: '¿Dónde', estar: 'está' }, x: ['es', '¿Quién'], s: [['¿Dónde', 'está', 'la llave', 'de la cocina?']] },
    { id: 't_f6', seg: 60, f: 'sala', d: 'b,50,33,50,o a,15,4,46,s', q: ['La respuesta es: «Porque {B} no quiere». ¿Cuál es la pregunta?', 'The answer is: “Because {B} doesn’t want that”. What is the question?'], ve: { porque: '¿Por qué', poder: 'no puede' }, x: ['¿Porque', 'sube'], s: [['¿Por qué', 'no puede', 'subir', '{A}', 'al sofá?'], ['¿Por qué', '{A}', 'no puede', 'subir', 'al sofá?'], ['¿Por qué', 'no puede', '{A}', 'subir', 'al sofá?']] }
  ],
  texto: { seg: 150, t: ['Un lunes en casa', 'A Monday at home'], l: [
    { e: 'estar', o: ['Hoy es lunes y {B} está en el sofá.', 'Hoy es lunes y {B} es en el sofá.', 'Hoy está lunes y {B} está en el sofá.'] },
    { e: 'querer', o: ['{A} también quiere dormir allí.', '{A} también quiere duerme allí.', '{A} también quiere a dormir allí.'] },
    { e: 'poder', o: ['Pero no puede subir.', 'Pero no puede sube.', 'Pero no puedo subir.'] },
    { e: 'ir', o: ['Entonces va a empujar el sofá.', 'Entonces va empujar el sofá.', 'Entonces va a empuja el sofá.'] },
    { e: 'porque', o: ['{B} no se mueve porque tiene sueño.', '{B} no se mueve por qué tiene sueño.', '{B} no se mueve qué tiene sueño.'] }] },
  fotos: { seg: 105, mira: 30, t: ['Cuenta la historia con sus dibujos', 'Tell the story with its symbols'], f: [
    ['sala', 'b,50,33,46,d 🕸️,33,52,34 🕸️,67,58,32', '', 'ser'], ['cocina', 'b,40,2,72,h 🍕,78,20,36', '', 'tener'], ['sala', 'a,15,4,50,h', '', 'querer'],
    ['sala', 'a,24,6,56,o,salta 🏺,78,8,40,r20', '', 'ir'], ['sala', 'a,50,20,58,s 📦,50,2,50', '', 'estar'], ['vacia', '📦,50,2,46 b,50,40,52,d 💧,24,10,22', '', 'poder']] },
  preguntas: [
    { e: 'donde', seg: 30, f: 'vacia', d: 'b,48,4,64,s', x: ['Falta el sofá.', 'The sofa is missing.'] },
    { e: 'quien', seg: 30, f: 'sala', d: 'a,26,6,56,s 🍕,56,6,30,tiembla b,80,4,72,n,sombra', x: ['Alguien toca tu pizza.', 'Someone is touching your pizza.'] },
    { e: 'porque', seg: 30, f: 'pasillo', d: 'b,42,4,64,s 💧,56,38,18 🚪,80,4,66', x: ['{B} llora delante de la puerta.', '{B} is crying in front of the door.'] }]
};
