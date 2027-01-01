/* EL CAMINO: 4 semanas × 4 días. Tres días traen una cosa nueva; el cuarto es una prueba con reloj. El último es el examen. */
const CAMINO = [
  { t: ['Describir y preguntar', 'Describe and ask'], d: [['Es, está, tiene', 'Is, is, has'], ['Va, quiere, puede', 'Goes, wants, can'], ['Preguntas', 'Questions'], ['Prueba: presenta a tus gatos', 'Test: introduce your cats']] },
  { t: ['Contar tu día', 'Tell your day'], d: [['La bota: duerme, pide', 'The boot: stem changes'], ['El espejo: me, te, se', 'The mirror: reflexives'], ['Lo, la, le', 'Him, her, it'], ['Prueba: cuenta su día', 'Test: tell their day']] },
  { t: ['Contar qué pasó', 'Tell what happened'], d: [['Saltó, comió', 'Regular past'], ['Hizo, fue, tuvo', 'Irregular past'], ['Dormía, llovía', 'Imperfect'], ['Prueba: cuenta qué pasó', 'Test: tell what happened']] },
  { t: ['Contar una historia entera', 'Tell a whole story'], d: [['Los dos pasados', 'Both past tenses'], ['Saber y conocer', 'Two ways to know'], ['Vidas', 'Life stories'], ['Examen: la historia entera', 'Exam: the whole story']] }
];
const ESTR = {
  /* g: día en que aparece · c: color · w: sus palabras · con: cómo se nombra al contar · r: la regla en una línea */
  ser: { g: 1, c: 1, w: ['es'], con: ['con la piedra', 'with the rock'], r: ['«Es» es la piedra: cómo es siempre.', '“Es” is the rock: what someone is always like.'], es: 'es', en: 'is (what someone is like)', ej: ['cómo es siempre', 'what someone is like'], i: '🪨' },
  estar: { g: 1, c: 2, w: ['está'], con: ['con la nube', 'with the cloud'], r: ['«Está» es la nube: cómo está ahora o dónde.', '“Está” is the cloud: how someone is now, or where.'], es: 'está', en: 'is (how or where, now)', ej: ['cómo está ahora y dónde', 'how someone is now, and where'], i: '☁️' },
  tener: { g: 1, c: 3, w: ['tiene'], con: ['con la mochila', 'with the backpack'], r: ['«Tiene» es la mochila: lo que lleva encima.', '“Tiene” is the backpack: what someone carries.'], es: 'tiene', en: 'has', ej: ['lo que lleva encima', 'what someone carries'], i: '🎒' }
};
/* lo que dice la web cuando una pieza no encaja. Una línea por día. */
const GR = {
  1: { q: ['¿Piedra, nube o mochila?', 'Rock, cloud or backpack?'], p: ['Mira el verbo. ¿Piedra, nube o mochila?', 'Look at the verb. Rock, cloud or backpack?'] },
  2: { q: ['¿Flecha, imán o llave?', 'Arrow, magnet or key?'], p: ['Una pieza no va ahí. Detrás del imán y de la llave, el verbo va entero.', 'One piece doesn’t belong. After the magnet and the key, the verb stays whole.'] },
  3: { q: ['¿Máscara, linterna o bumerán?', 'Mask, flashlight or boomerang?'], p: ['Una pieza no va ahí. Mira cómo empieza la frase.', 'One piece doesn’t belong. Look at how the sentence starts.'] }
};
const PAL = {
  perezoso: { es: 'perezos{oB}', en: 'lazy', d: 'b,46,0,88,d 💤,86,58,34', c: ['Es un teléfono al 1 % de batería.', 'A phone at 1% battery.'], v: 'perezoso_{oB}' },
  torpe: { es: 'torpe', en: 'clumsy', d: 'a,38,0,84,s 🍌,80,2,24 💥,78,34,44', c: ['Se cae hasta cuando está sentad{oA}.', 'Falls down even when sitting.'], v: 'torpe' },
  tranquilo: { es: 'tranquil{oB}', en: 'calm', d: '🌋,72,8,88 b,34,0,72,o', c: ['Explota un volcán y pide otro café.', 'A volcano erupts and {hB} orders another coffee.'], v: 'tranquilo_{oB}' },
  sueno: { es: 'sueño', en: 'sleepiness', d: 'b,40,0,84,d 🌙,84,54,40', c: ['Los ojos pesan como dos sofás.', 'Your eyes weigh as much as two sofas.'], v: 'sueno' },
  hambre: { es: 'hambre', en: 'hunger', d: 'a,32,0,84,h 🍕,76,44,34 🍗,72,6,34', c: ['Te comerías la mesa. Y las sillas.', 'You would eat the table. And the chairs.'], v: 'hambre' },
  sed: { es: 'sed', en: 'thirst', d: '🏜️,50,0,100 b,34,0,66,h 🥤,80,8,46', c: ['Es un desierto en la boca.', 'A desert in your mouth.'], v: 'sed' },
  frio: { es: 'frío', en: 'cold', d: 'a,36,0,82,s 🧊,80,4,38 ❄️,78,52,38', c: ['Eres un pingüino que perdió el abrigo.', 'A penguin that lost its coat.'], v: 'frio' },
  miedo: { es: 'miedo', en: 'fear', d: 'a,32,0,78,s 👻,78,18,62', c: ['Tu corazón quiere salir por la puerta.', 'Your heart wants to leave through the door.'], v: 'miedo' }
};
const CLASES = {
  1: {
    n: 1, sem: 1, dia: 1, t: ['Tres días en el sofá', 'Three days on the sofa'], port: ['sala', 'b,50,33,46,d a,81,6,46,s', ''],
    obj: ['Al terminar, dices cómo es, cómo está y qué tiene tu gato.', 'By the end, you can say what your cat is like, how it is and what it has.'],
    lio: ['{B} no se mueve del sofá desde el lunes. {A} lo quiere.', '{B} hasn’t left the sofa since Monday. {A} wants it.'],
    e: ['ser', 'estar', 'tener'], pal: [['perezoso', 'hambre', 'torpe', 'frio'], ['sueno', 'tranquilo', 'miedo', 'sed']],
    /* MIRA: tres momentos y la comparación. [antetítulo, frase, voz, decorado, escena, efectos] */
    mira: [
      { e: 'ser', b: [
        [['Lunes', 'Monday'], ['Es perezos{oB}.', '{HB} is lazy.'], 'es_perezoso_{oB}', 'sala', 'b,50,33,46,o', ''],
        [['Miércoles', 'Wednesday'], ['Es perezos{oB}.', '{HB} is lazy.'], 'es_perezoso_{oB}', 'sala', 'b,50,33,46,d 🕸️,33,52,30', ''],
        [['Domingo', 'Sunday'], ['Es perezos{oB}.', '{HB} is lazy.'], 'es_perezoso_{oB}', 'sala', 'b,50,33,46,d 🕸️,33,52,34 🕸️,67,58,32 🕷️,72,30,12,flota 🕷️,28,24,14,flota', 'lluvia:🕷️']],
        r: [['«Es» es una piedra.', '“Es” is a rock.'], ['Hoy, mañana y el domingo: igual.', 'Today, tomorrow and Sunday: the same.']] },
      { e: 'estar', b: [
        [['Ahora', 'Now'], ['Está tranquil{oA}.', '{HA} is calm.'], 'esta_tranquilo_{oA}', 'sala', 'a,50,33,44,o', ''],
        [['¡Pum!', 'Bang!'], ['Está nervios{oA}.', '{HA} is nervous.'], 'esta_nervioso_{oA}', 'sala', 'a,50,33,44,s,tiembla 💥,84,46,44', 'terremoto'],
        [['Un segundo después', 'One second later'], ['Está en la caja.', '{HA} is in the box.'], 'esta_en_la_caja', 'sala', 'a,50,20,58,s 📦,50,2,48', '']],
        r: [['«Está» es una nube.', '“Está” is a cloud.'], ['Cambia: cómo estás y dónde estás.', 'It changes: how you are and where you are.']] },
      { e: 'tener', b: [
        [['En la mochila', 'In the backpack'], ['Tiene hambre.', '{HB} is hungry.'], 'tiene_hambre', 'cocina', '🎒,60,4,70 b,42,2,72,h 🍗,74,46,30', ''],
        [['Pesa más', 'It gets heavier'], ['Tiene sueño.', '{HB} is sleepy.'], 'tiene_sueno', 'cocina', '🎒,62,4,84 b,40,2,72,d 🍗,76,40,26 🌙,72,64,28', ''],
        [['Pesa muchísimo', 'It weighs a ton'], ['Tiene miedo.', '{HB} is scared.'], 'tiene_miedo', 'cocina', '🎒,64,4,98,tiembla b,38,2,72,s 🍗,80,34,24 🌙,76,60,26 👻,62,70,26,flota', 'terremoto']],
        r: [['«Tiene» es una mochila.', '“Tiene” is a backpack.'], ['El hambre, el sueño y el miedo se llevan encima.', 'In Spanish you don’t ARE hungry: you CARRY hunger.']] }
    ],
    orden: 'e1 e2 e3 h2 h3 h1 a3 a1 a2 r1 r3 r2 c2 c1 c3'.split(' '),
    /* PRACTICA, de fácil a difícil. e: qué estructura mide. */
    prac: [
      { k: 'escucha', id: 'e1', e: 'tener', v: 'tiene_sueno', f: ['Tiene sueño.', '{HB} is sleepy.'], o: ['b,40,0,84,d 🌙,84,54,40', 'b,34,0,78,h 🍕,80,30,44', 'b,50,0,84,o 🪨,86,0,30'], no: [null, ['Ahí tiene hambre.', 'There, {hB} is hungry.'], ['Ahí no tiene nada.', 'There, {hB} has nothing.']] },
      { k: 'escucha', id: 'e2', e: 'estar', v: 'esta_en_la_caja', f: ['Está en la caja.', '{HA} is in the box.'], o: ['a,30,0,80,n 📦,78,0,44', 'a,50,24,72,s 📦,50,0,54', '🛋️,50,0,72 a,50,30,60,d'], no: [['Ahí tiene una caja. No está dentro.', 'There, {hA} has a box. {HA} isn’t in it.'], null, ['Ahí está en el sofá.', 'There, {hA} is on the sofa.']] },
      { k: 'escucha', id: 'e3', e: 'ser', v: 'es_torpe', f: ['Es torpe.', '{HA} is clumsy.'], o: ['a,36,0,82,s 🧊,80,4,38 ❄️,78,52,38', '🛋️,50,0,72 a,50,30,60,o', 'a,38,0,84,s 🍌,80,2,24 💥,78,34,44'], no: [['Ahí tiene frío.', 'There, {hA} is cold.'], ['Ahí está en el sofá.', 'There, {hA} is on the sofa.'], null] },
      { k: 'hueco', id: 'h1', e: 'tener', f: 'sala', d: 'b,50,33,46,d 🌙,80,62,26', a: '{B}', z: 'sueño.', en: '{B} is sleepy.', o: ['es', 'está', 'tiene'], ok: 'tiene',
        no: { es: ['«Es sueño»: ya no es un gato, es un bostezo.', '“Is sleepiness”: not a cat anymore, just a yawn.', '🥱,50,14,70,crece'], está: ['«Está» dice dónde o cómo. El sueño se lleva en la mochila.', '“Está” says where or how. Sleepiness goes in the backpack.', 'b,40,4,60,d ❓,74,30,50'] } },
      { k: 'hueco', id: 'h2', e: 'estar', f: 'sala', d: 'a,50,20,58,s 📦,50,2,48', a: '{A}', z: 'en la caja.', en: '{A} is in the box.', o: ['es', 'está', 'tiene'], ok: 'está',
        no: { es: ['«Es» dice cómo es, no dónde. El lugar es la nube.', '“Es” says what someone is like, not where.', 'a,30,4,60,s 📦,72,4,40 🪨,72,44,24'], tiene: ['«Tiene en la caja»… ¿qué tiene? Falta algo.', '“Has in the box”… has what?', 'a,30,4,60,s 📦,70,4,46 ❓,70,46,30,flota'] } },
      { k: 'hueco', id: 'h3', e: 'ser', f: 'sala', d: 'a,40,6,60,s 🍌,64,4,16 🏺,80,6,30,r40 💥,80,36,26', q: ['Se cae todos los días.', '{HA} falls down every day.'], a: '{A}', z: 'muy torpe.', en: '{A} is very clumsy.', o: ['es', 'está', 'tiene'], ok: 'es',
        no: { está: ['¿Solo hoy? No: todos los días. Eso es la piedra.', 'Just today? No, every day. That’s the rock.', 'a,40,6,60,s ☁️,74,44,40,flota'], tiene: ['«Torpe» no cabe en la mochila: es cómo eres.', '“Clumsy” doesn’t fit in the backpack: it’s what you’re like.', 'a,34,6,60,s 🎒,72,6,56 ❓,72,60,24'] } },
      { k: 'arma', id: 'a1', e: 'tener', f: 'cocina', d: 'a,46,4,70,h 🍕,78,20,34', q: ['Mira la pizza.', 'Look at the pizza.'], s: [['{A}', 'tiene', 'mucha', 'hambre']], x: ['es', 'está'], en: '{A} is very hungry.', ve: { tener: 'tiene' } },
      { k: 'arma', id: 'a2', e: 'estar', f: 'sala', d: 'b,50,33,46,d', q: ['¿Dónde? ¿Otra vez?', 'Where? Again?'], s: [['{B}', 'está', 'en', 'el', 'sofá']], x: ['es', 'tiene'], en: '{B} is on the sofa.', ve: { estar: 'está' } },
      { k: 'arma', id: 'a3', e: 'ser', f: 'sala', d: 'b,50,33,46,d 🕸️,33,52,34 🕸️,67,58,32', q: ['Lunes, miércoles y domingo.', 'Monday, Wednesday and Sunday.'], s: [['{B}', 'es', 'muy', 'perezos{oB}']], x: ['está', 'tiene'], en: '{B} is very lazy.', ve: { ser: 'es' } },
      { k: 'arregla', id: 'r1', e: 'tener', f: 'cocina', d: '🍗,50,8,70 👀,50,48,18', w: ['{A}', 'es', 'hambre'], i: 1, ok: 'tiene', o: ['está', 'es', 'tiene'], fin: 'a,46,4,70,h 🍗,78,20,34', en: '{A} is hungry.', q: ['Así, {A} es un muslo de pollo.', 'Like this, {A} is a drumstick.'] },
      { k: 'arregla', id: 'r2', e: 'estar', f: 'sala', d: 'b,34,4,60,s 🎒,72,2,70 🛋️,72,58,34', w: ['{B}', 'tiene', 'en', 'el', 'sofá'], i: 1, ok: 'está', o: ['tiene', 'está', 'es'], fin: 'b,50,33,46,d', en: '{B} is on the sofa.', q: ['Así, {B} lleva el sofá en la mochila.', 'Like this, {B} carries the sofa in a backpack.'] },
      { k: 'arregla', id: 'r3', e: 'ser', f: 'sala', d: 'a,34,6,56,s 🎒,70,2,60 🍌,70,52,22', w: ['{A}', 'tiene', 'torpe'], i: 1, ok: 'es', o: ['es', 'tiene', 'está'], fin: 'a,40,6,60,s 🍌,66,4,16 💥,80,30,34', en: '{A} is clumsy.', q: ['Así, {A} guarda «torpe» en la mochila.', 'Like this, {A} keeps “clumsy” in a backpack.'] },
      { k: 'arma', id: 'c1', e: 'tener', f: 'cocina', d: 'b,46,2,72,d 🌙,78,54,30', q: ['{B} tiene sueño. ¿Y tú?', '{B} is sleepy. And you?'], s: [['yo', 'tengo', 'sueño']], x: ['tiene', 'soy', 'estoy'], en: 'I am sleepy.', ve: { tener: 'tengo' } },
      { k: 'arma', id: 'c2', e: 'estar', f: 'sala', d: 'b,50,33,46,o', q: ['{B} está en el sofá. ¿Y tú?', '{B} is on the sofa. And you?'], s: [['yo', 'estoy', 'en', 'clase']], x: ['está', 'soy', 'tengo'], en: 'I am in class.', ve: { estar: 'estoy' } },
      { k: 'arma', id: 'c3', e: 'ser', f: 'sala', d: 'a,40,6,60,s 🍌,66,4,16 💥,80,30,34', q: ['{A} es torpe. ¿Y tú?', '{A} is clumsy. And you?'], s: [['yo', 'no', 'soy', 'torpe']], x: ['es', 'estoy', 'tengo'], en: 'I am not clumsy.', ve: { ser: 'soy' } }
    ],
    /* HABLA: la arma, se tapa, la dice de memoria. luego: [decorado, escena, efectos, qué pasa] */
    habla: [
      { id: 'p1', f: 'sala', d: 'b,50,33,46,o', q: ['¿Dónde está? ¿Desde cuándo?', 'Where? Since when?'], s: [['{B}', 'está', 'en el sofá', 'desde el lunes'], ['desde el lunes', '{B}', 'está', 'en el sofá']], x: ['es', 'tiene'], en: '{B} has been on the sofa since Monday.', ve: { estar: 'está' }, pi: '🛋️ 📅',
        l: ['sala', 'b,50,33,46,d 🕸️,33,52,34 🕸️,67,58,32 🕷️,72,30,12,flota', 'lluvia:🕷️', ['Las arañas pagan alquiler.', 'The spiders pay rent.']] },
      { id: 'p2', f: 'sala', d: 'b,50,33,46,d 🕸️,33,52,34 🕸️,67,58,32', q: ['Exagera: ¿cómo es?', 'Exaggerate: what is {hB} like?'], s: [['{B}', 'es', '{artB} gat{oB}', 'más perezos{oB}', 'del mundo']], x: ['está', 'tiene'], en: '{B} is the laziest cat in the world.', ve: { ser: 'es' }, pi: '🌍 💤',
        l: ['sala', 'b,50,33,46,d 🏆,20,6,44,salta 🏆,80,6,44,salta', 'lluvia:🏆', ['Le dan un premio. No se levanta a recogerlo.', '{HB} wins an award. {HB} doesn’t get up to collect it.']] },
      { id: 'p3', f: 'sala', d: 'b,50,33,46,d a,17,4,44,s ❄️,30,40,18', q: ['¿Y {A}? ¿Dónde? ¿Qué tiene?', 'And {A}? Where? What does {hA} have?'], s: [['{A}', 'está', 'en el suelo', 'y', 'tiene', 'frío']], x: ['es'], en: '{A} is on the floor and is cold.', ve: { estar: 'está', tener: 'tiene' }, pi: '⬇️ ❄️',
        l: ['sala', 'b,50,33,46,d a,17,4,50,s,tiembla 🧊,32,2,30 🧊,82,2,34', 'congela lluvia:❄️', ['{B} abre un ojo. Lo cierra.', '{B} opens one eye. Closes it.']] },
      { id: 'p4', f: 'sala', d: 'b,50,33,46,h 🍗,78,56,24', q: ['Hay un problema.', 'There is a problem.'], s: [['{B}', 'tiene', 'hambre,', 'pero', 'no', 'está', 'en la cocina']], x: ['es'], en: '{B} is hungry, but {hB} is not in the kitchen.', ve: { tener: 'tiene', estar: 'está' }, pi: '🍗 🚫',
        l: ['sala', 'b,50,33,50,h 🍕,18,14,34,salta 🍕,84,18,36,salta', 'terremoto lluvia:🍕', ['No pasa nada: la cocina viene al sofá.', 'No problem: the kitchen comes to the sofa.']] },
      { id: 'p5', f: 'sala', d: 'b,50,33,50,d 🍕,18,6,24 🕸️,67,62,30', q: ['Todo junto: cómo es, dónde está y qué tiene.', 'All together: what {hB} is like, where {hB} is and what {hB} has.'], s: [['{B}', 'es', 'perezos{oB},', 'está', 'en el sofá', 'y', 'tiene', 'sueño']], x: [], en: '{B} is lazy, is on the sofa and is sleepy.', ve: { ser: 'es', estar: 'está', tener: 'tiene' }, pi: '🪨 ☁️ 🎒',
        l: ['sala', 'b,50,4,112,d,crece', 'terremoto lluvia:💤', ['Ya no hay sofá. Ahora {B} es el sofá.', 'There is no sofa anymore. Now {B} is the sofa.']] },
      { id: 'p6', yo: 1, f: 'sala', d: 'a,30,4,58,o b,70,4,56,o', q: ['Ahora tú. Elige las tuyas: todas valen.', 'Now you. Pick yours: they all work.'], en: '', ve: { ser: 'soy', estar: 'estoy', tener: 'tengo' }, pi: '🪨 ☁️ 🎒',
        yoo: [['soy', [['tranquilo', 'calm'], ['perezoso', 'lazy'], ['torpe', 'clumsy'], ['valiente', 'brave']]], ['estoy', [['en casa', 'at home'], ['cansado', 'tired'], ['en clase', 'in class']]], ['tengo', [['hambre', 'hungry'], ['sueño', 'sleepy'], ['sed', 'thirsty'], ['frío', 'cold']]]],
        l: ['sala', 'a,28,4,62,h,salta b,72,4,60,h,salta', 'lluvia:🎉', ['Los gatos te aceptan. Eres de los suyos.', 'The cats accept you. You are one of them.']] }
    ],
    /* guion de Habla. p4 se conserva para abrir avances guardados con la primera versión. */
    dice: ['p1', 'p2', 'p3', 'p5', 'p6'],
    /* CUÉNTALO: tres fotos sin una sola palabra. e: qué tiene que aparecer; ini y mod: las dos ayudas. */
    cuenta: [
      { e: 'ser', f: 'sala', d: 'a,42,6,60,s 🏺,70,5,36,r40 💥,70,40,30 🍌,20,4,18', q: ['¿Cómo es {A}?', 'What is {A} like?'], ini: '{A} es…', mod: '{A} es muy torpe.', en: '{A} is very clumsy.' },
      { e: 'estar', f: 'sala', d: 'b,50,20,58,s 📦,50,2,52', q: ['¿Dónde está {B}?', 'Where is {B}?'], ini: '{B} está…', mod: '{B} está en la caja.', en: '{B} is in the box.' },
      { e: 'tener', f: 'cocina', d: 'b,38,2,72,s,tiembla 👻,74,24,58,flota', q: ['¿Qué tiene {B}?', 'What is wrong with {B}?'], ini: '{B} tiene…', mod: '{B} tiene mucho miedo.', en: '{B} is very scared.' }
    ],
    manana: ['Va, quiere, puede', 'Goes, wants, can']
  }
};
