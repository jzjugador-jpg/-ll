/* ── EL GUION DEL INGLÉS: en qué orden se enseña ── (cómo se escribe: cursos/ja/guion.js y js/leccion.js) */
const GUION = (v, x) => ({
  1: [
    { n: 'Decir quién eres', por: 'Dot no te conoce y no habla español. Preséntate.', s: [0,
      { k: 'aprende', q: 'dot', f: 'barra', w: [
        ['hello', 'hola', 'Suena «jelóu».', ['Hello, Dot.', 'Hola, Dot.'], 0, { pien: 'Mueve la mano y dice una palabra. Creo que me saluda.', g0: 'j', r: { ges: 'j', di: ['Hello!', '¡Hola!'] } }, 'x'],
        ['im', 'yo soy', 'Suena «aim».', ["I'm Dot.", 'Soy Dot.'], 0, { pien: 'Se señala con el dedo y dice su nombre. Eso es «yo soy».', dice: ["I'm Dot.", 'Soy Dot.'], r: { ges: 'h' } }, 'v'] ] },
      1, 2, 3, 4] },
    { n: 'Ser algo con «I’m»', por: 'Walt es una gallina. Hay que devolverlo.', s: [
      { k: 'explica', q: 'gallina', m: 'pila', f: 'mesa', t: '«I» no se puede quitar', d: 'En español basta con «soy Dot». En inglés hay que decir siempre quién: «I». «I am» se junta y queda «I’m».', e: [["I'm Dot.", 'Soy Dot.'], ["I'm Walt.", 'Soy Walt.']], pila: {
        de: 'gallina', a: 'walt', voz: 'walt', b: [['I', 'p'], ["'m", 'v'], ['Walt', 'n']], mal: ['Am Walt! Am Walt!', '«Soy Walt», pero sin «yo»'], bien: ["I'm Walt.", 'Soy Walt.'],
        pien: 'Quiere decir «soy Walt» y no pasa nada.', pien2: 'En español «soy Walt» se para solo. En inglés le falta una pata: «I», que es «yo».', fin: [['I', 'es «yo» y nunca se quita', 'p'], ["I'm", 'es «I am» dicho con prisa', 'v']] } },
      5,
      { k: 'aprende', q: 'walt', f: 'puerta', w: [
        ['The door!', '¡la puerta!', 'Suena «de dor».', 0, 0, { pien: 'La empuja, la patea, le habla con cariño.', cara: 'w', fx0: 'golpes', r: { fx: 'golpes', ges: 's' } }, 'n'],
        ['No key!', '¡no hay llave!', '«Key» es llave. Suena «ki».', 0, 0, { pien: 'Se busca en todos los bolsillos. Nada.', cara: 'w', r: { ges: 'n', y: ['key'] } }, 'n'] ] },
      6,
      { k: 'aprende', q: 'dot', m: 'molde', f: 'barra', pien: 'Dot suspira y pone cuatro cosas en la barra.', fin: [['a', 'si lo puedes contar: uno, dos, tres', 'x'], ['nada', 'si se derrama', 'n'], ['the', 'si hay uno solo y todos saben cuál', 'q']], w: [
        ['key', 'una llave', 'Suena «a ki».', ["I'm a key.", 'Soy una llave.'], 0, { i: 'key', ef: 'cuenta', nota: 'Se cuenta. Lleva «a»: un, una.' }], ['hat', 'un sombrero', 'Suena «a jat».', 0, 0, { i: 'hat', ef: 'cuenta', nota: 'También se cuenta: «a».' }],
        ['coffee', 'café', 'Suena «cófi».', 0, 0, { i: 'coffee', ef: 'derrama', nota: 'Intenta contar eso. No lleva nada.' }], ['sun', 'el sol', 'Suena «de san».', 0, 0, { i: 'sun', ef: 'unico', nota: 'Hay uno solo: «the».' }] ] },
      { k: 'explica', callada: 1, t: '«A», «the» o nada', d: '«A» es «un» y «una» a la vez: en inglés las cosas no son masculinas ni femeninas. «The» es «el, la, los, las», todo en uno.', e: [['a key', 'una llave'], ['a hat', 'un sombrero'], ['the sun', 'el sol']] },
      7] },
    { n: 'Preguntar quién es alguien', por: 'Se fue la luz y hay alguien en la mesa 9.', s: [8,
      { k: 'aprende', q: 'dot', f: 'mesa', oscuro: 1, w: [['No light!', '¡no hay luz!', 'Suena «nóu láit».', 0, 0, { pien: 'Señala las lámparas. Como «No key», pero con la luz.', cara: 'w', r: { fx: 'chispa', ges: 's' } }, 'n']] },
      9, 10,
      { k: 'aprende', m: 'modales', q: 'dot', con: x, f: 'mesa', pien: 'La misma pregunta tiene dos modos: el de Walt y el de Dot.', w: [['who', '¿quién?', ''], ['areyou', '¿eres…?', ''], ['whats', '¿cuál es?', ''], ['yname', 'tu nombre', '']], dos: [
        { q: 'walt', modo: 'El modo de Walt', t: 'Who are you?', es: '¿Quién eres?', fx: 'golpes', mal: 1, p: [['Who', '¿quién?', 'q'], ['are you?', 'eres', 'v']], nota: 'Es como tumbar la puerta. Sirve, pero asusta.' },
        { q: 'dot', modo: 'El modo de Dot', t: "What's your name?", es: '¿Cómo te llamas?', fx: 'ding', p: [["What's", '¿cuál es?', 'q'], ['your', 'tu', 'p'], ['name?', 'nombre', 'n']], nota: 'Es como tocar el timbre. Este se usa casi siempre.' }] },
      { k: 'explica', callada: 1, t: 'Dos maneras de preguntar un nombre', d: 'El español pregunta «¿cómo te llamas?». El inglés pregunta «¿cuál es tu nombre?». La palabra del hueco va siempre de primera.', e: [["What's your name?", '¿Cómo te llamas?'], ['Who are you?', '¿Quién eres?']] },
      11] },
    { n: 'Tu primera conversación', por: 'Todos quieren saber quién eres.', s: [12, 13,
      { k: 'aprende', q: 'dot', f: 'mesa', w: [
        ['Nine', 'nueve', 'Tu mesa y, por lo visto, tu nombre. Suena «náin».', 0, '#9', { pien: 'Dot grita mi número y me enseña un papel.', dice: ['Nine!', '¡Nueve!'], r: { ges: 'h' } }, 'n'],
        ['your order', 'tu pedido', 'Lo que pides en un restaurante. Suena «iór órder».', ["I'm your order.", 'Soy tu pedido.'], 0, { pien: 'Señala el papel, me señala a mí y otra vez el papel.', dice: ['Your order!', '¡Tu pedido!'], antes: ['bell'], r: { ges: 'h' } }, 'n'],
        ['Not me.', 'yo no', 'Para lavarte las manos. Suena «not mi».', 0, 0, { q: 'walt', pien: 'Walt mira al techo. Esa cara la conozco: él no fue.', r: { ges: 'n' } }, 'x'] ] },
      14, 15, 16] }
  ],
  2: [
    { n: 'Decir de dónde eres', por: 'La puerta se abre en el lugar que digas. Hace un calor horrible: escoge bien.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['from', 'de (un lugar)', 'Se dice «fram». Es el «de» del origen.', ["I'm from Florida.", 'Soy de Florida.']], ['Hot!', '¡calor!, caliente', 'Se dice «jat», con la boca abierta.'], ['texas', 'Texas', 'Calor y vaqueros.'], ['alaska', 'Alaska', 'Nieve casi todo el año.'], ['youre', 'eres, tú eres', 'Se dice «yur». Es «you are», juntos.', ["You're from Texas.", 'Eres de Texas.']]] },
      { k: 'explica', t: '«I’m from…»', d: 'Igual que en español, en el mismo orden: soy, de, lugar. Solo cambia el sonido.', f: [["I'm", 'soy', 'v'], ['from', 'de', 'x'], ['Texas', 'Texas', 'n']], e: [["I'm from Texas.", 'Soy de Texas.'], ["I'm from Alaska.", 'Soy de Alaska.']], ojo: 'El español usa «de» para todo. En inglés, para el origen siempre es «from».' },
      2,
      { k: 'practica', r: [['h', "I'm ___ Florida.", 'Soy de Florida.', 'from', ['a', 'your'], '«From» une a la persona con su lugar.'], ['q', '¿Dónde hace frío?', 'Alaska', ['Texas', 'Florida'], 'Alaska: nieve. Los otros dos, calor.'], ['o', "I'm from Alaska.", 'Soy de Alaska.', 'Soy, de, lugar.']] },
      3] },
    { n: 'Preguntar «¿eres de…?»', por: 'Se colaron tres por la puerta. Pregunta de dónde son y mándalos a casa.', s: [
      { k: 'aprende', w: [['Yes, I am.', 'sí (lo soy)', '«Yes» solo también vale. Con «I am» suena completo.'], ["No, I'm not.", 'no (no lo soy)', '«Not» es el «no» que va dentro de la frase.', ["I'm not from Texas.", 'No soy de Texas.']], ['Goodbye!', '¡adiós!', 'Se dice «gudbái».']] },
      { k: 'explica', t: 'Preguntar es cambiar el orden', d: 'En español solo cambia el tono. En inglés «are» salta y se pone delante de «you».', f: [['Are', 'eres', 'v'], ['you', 'tú', 'p'], ['from Texas', 'de Texas', 'n']], e: [["You're from Texas.", 'Eres de Texas.'], ['Are you from Texas?', '¿Eres de Texas?']], ojo: '«You» primero, afirmas. «Are» primero, preguntas.' },
      5,
      { k: 'practica', r: [['h', '___ from Texas?', '¿Eres de Texas?', 'Are you', ["You're", "I'm"], 'Es pregunta: «are» va delante.'], ['e', "I'm not from Florida.", 'No soy de Florida.', ['Soy de Florida.', '¿Eres de Florida?'], 0], ['o', 'Are you from Alaska?', '¿Eres de Alaska?', '«Are», «you», y lo demás igual.']] },
      6] },
    { n: 'Preguntar «¿de dónde?»', por: 'June lo ve todo detrás de sus gafas. Rompe el hielo.', s: [7,
      { k: 'aprende', w: [['where', '¿dónde?', 'Se dice «uér». Pregunta por un lugar.', ['Where are you from?', '¿De dónde eres?']], ['home', 'casa, hogar', 'Se dice «jóum». Es tu casa, la de verdad.']] },
      8,
      { k: 'explica', t: 'El «from» se queda al final', d: 'En español el «de» va primero: «¿de dónde eres?». En inglés va de último: «¿dónde eres de?». Suena raro, y es así.', f: [['Where', '¿dónde?', 'q'], ['are you', 'eres', 'v'], ['from', 'de', 'x']], e: [['Where are you from?', '¿De dónde eres?'], ["I'm from Ohio.", 'Soy de Ohio.']] },
      { k: 'practica', r: [['h', '___ are you from?', '¿De dónde eres?', 'Where', ['Who', 'What'], 'Falta un lugar: «where».'], ['h', 'Where are you ___ ?', '¿De dónde eres?', 'from', ['name', 'is'], 'El «de» va al final.'], ['o', 'Where are you from?', '¿De dónde eres?', 'Dónde, eres, de.']] },
      9] },
    { n: 'Conversar con June', por: 'Sabe quién entró por la puerta. A ver cuánto quiere contar.', s: [
      { k: 'aprende', w: [['I know.', 'yo sé', 'Se dice «ai nóu». La «k» no suena.'], ['Who is it?', '¿quién es?', 'Cuando no sabes quién, usas «it», aunque sea una persona.'], ['one person', 'una persona', '«One» se dice «uán».', 0, '#1'], ['new', 'nuevo, nueva', 'Se dice «niú». Va delante: «a new person».', ['one new person', 'una persona nueva']]] },
      { k: 'practica', r: [['e', 'I know who.', 'Yo sé quién.', ['No sé quién.', '¿Quién es?'], 0], ['q', 'Te preguntan si eres de Texas y no lo eres. ¿Qué dices?', "No, I'm not.", ['Yes, I am.', 'Who is it?'], '«I’m not»: no lo soy.'], ['o', 'Who is it?', '¿Quién es?', 'El hueco primero.']] },
      10, { k: 'repaso' }, 4, 11] }
  ],
  3: [
    { n: 'Pedir con educación', por: 'Earl cocina bien y tiene poca paciencia. Sin «please» no hay comida.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['iwant', 'yo quiero', 'Se dice «ai uánt».', ['I want pancakes.', 'Quiero panquecas.']], ['please', 'por favor', 'Se dice «plis». Va casi siempre al final.', ['Coffee, please.', 'Un café, por favor.']], ['water', 'agua', 'Se dice «uáter».'], ['apple', 'una manzana', '«An» en vez de «a», porque «apple» empieza por vocal.']] },
      { k: 'explica', t: 'Pedir: quiero + cosa + por favor', d: 'El mismo orden que en español. La diferencia es que aquí el «please» no es opcional: sin él suena a orden.', f: [['I want', 'yo quiero', 'v'], ['coffee', 'café', 'n'], ['please', 'por favor', 'x']], e: [['I want coffee, please.', 'Quiero café, por favor.'], ['I want an apple, please.', 'Quiero una manzana, por favor.']], ojo: 'A veces oirás «I’d like…» (quisiera). Significa lo mismo, con más corbata.' },
      2,
      { k: 'practica', r: [['h', '___ water, please.', 'Quiero agua, por favor.', 'I want', ["I'm", "I'm from"], '«I’m water» sería «soy agua». Aquí, cuidado con eso.'], ['h', 'I want ___ apple.', 'Quiero una manzana.', 'an', ['a', 'the'], 'Delante de vocal, «a» se vuelve «an».'], ['o', 'I want pancakes, please.', 'Quiero panquecas, por favor.', 'Quiero, la cosa, por favor.']] },
      3] },
    { n: 'Preguntar qué quiere', por: `${v.nom} no ha comido nada desde que llegó.`, s: [
      { k: 'aprende', w: [['youwant', 'tú quieres', 'El verbo no cambia: «I want», «you want».'], ['do', '(abre la pregunta)', 'Se dice «du». No significa nada: avisa que viene una pregunta.', ['Do you want coffee?', '¿Quieres café?']], ['what', '¿qué?', 'Pregunta por una cosa.', ['What do you want?', '¿Qué quieres?']], ['icecream', 'helado', 'Se dice «áis crim».', ['Do you want ice cream?', '¿Quieres helado?']]] },
      { k: 'explica', t: 'El «do» de las preguntas', d: 'Con «are» bastaba con cambiar el orden. Con los demás verbos, como «want», nadie se mueve: se pone «do» delante.', f: [['Do', '¿…?', 'x'], ['you want', 'tú quieres', 'v'], ['coffee', 'café', 'n']], e: [['You want coffee.', 'Quieres café.'], ['Do you want coffee?', '¿Quieres café?'], ['What do you want?', '¿Qué quieres?']], ojo: 'No lo traduzcas. «Do» no tiene pareja en español.' },
      5,
      { k: 'practica', r: [['h', '___ you want water?', '¿Quieres agua?', 'Do', ['Are', 'What'], '«Are» es para ser y estar. Con «want», «do».'], ['h', 'What ___ you want?', '¿Qué quieres?', 'do', ['are', 'is'], 'El hueco primero, y detrás «do».'], ['o', 'What do you want?', '¿Qué quieres?', 'Qué, «do», tú quieres.']] },
      6] },
    { n: 'Atender las mesas', por: 'Dot te pone el delantal. Tres clientes a la vez.', s: [
      { k: 'aprende', w: [['coffee or water', 'café o agua', '«Or» es «o».'], ['Yes, please.', 'sí, por favor', 'Para aceptar. «Yes» solo suena seco.'], ['No, thank you.', 'no, gracias', '«Thank» se dice con la lengua entre los dientes.']] },
      { k: 'practica', r: [['e', 'I want pancakes or water.', 'Quiero panquecas o agua.', ['Quiero panquecas y agua.', '¿Quieres panquecas?'], 0], ['q', 'Te ofrecen un café y no lo quieres. ¿Qué dices?', 'No, thank you.', ['Yes, please.', 'I want coffee.'], 'El «no» nunca va solo: «no, thank you».']] },
      7] },
    { n: 'El interrogatorio', por: 'Dot pregunta quién hizo ese pedido tan raro. Alguien miente.', s: [
      { k: 'aprende', w: [[v.t, v.es, `O sea, ${v.nom}. Lo que pediste sin saber.`, 0, x], ['And you?', '¿y tú?', '«And» es «y». Devuelve la pregunta.'], ['Good.', 'bien, bueno', 'Se dice «gud».']] },
      { k: 'practica', r: [['e', `Do you want ${v.t}?`, `¿Quieres ${v.es}?`, [`Quiero ${v.es}.`, `¿Eres ${v.es}?`], 0], ['o', 'I want water, please.', 'Quiero agua, por favor.', 'Quiero, la cosa, por favor.']] },
      9, { k: 'repaso' }, 8, 10] }
  ],
  4: [
    { n: 'Usarlo todo', por: 'Tres problemas seguidos. Ya tienes las piezas para los tres.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['Again!', '¡otra vez!', 'Se dice «aguén».'], ['Help!', '¡ayuda!', 'Se dice «jelp».'], ['Open the door!', '¡abre la puerta!', '«Open» es abre.'], ['big', 'grande', 'Se dice «big», cortito.', ["You're big!", '¡Qué grande eres!']]] },
      { k: 'explica', t: 'Tus tres herramientas', d: 'Con estas tres has resuelto todo hasta ahora. Lo único que cambia es lo que pones detrás.', f: [["I'm…", 'ser algo', 'v'], ["I'm from…", 'ser de un lugar', 'x'], ['I want…', 'pedir algo', 'n']], e: [["I'm the sun.", 'Soy el sol.'], ["I'm from Texas.", 'Soy de Texas.'], ['I want an apple, please.', 'Quiero una manzana, por favor.']] },
      { k: 'practica', r: [['q', 'No hay luz. ¿Qué frase te sirve?', "I'm the sun.", ["I'm from Alaska.", "I'm coffee."], 'Si eres el sol, hay luz.'], ['q', 'Quieres comer algo. ¿Qué frase te sirve?', 'I want an apple, please.', ["I'm an apple.", "I'm from Texas."], 'Con «I’m» te volverías manzana.']] },
      2, 3] },
    { n: 'El nombre tapado', por: 'Debajo del kétchup hay un nombre. Es hora de limpiarlo.', s: [
      { k: 'aprende', w: [['the name', 'el nombre', 'El del pedido. «The», porque todos saben cuál.'], ['Clean it.', 'límpialo', '«It» es la cosa de la que hablamos.']] },
      5, 6, 7] },
    { n: 'Empezar de nuevo', por: 'Dot quiere conocerte a ti, no a la mesa nueve.', s: [
      { k: 'aprende', w: [['Nice to meet you.', 'mucho gusto', 'Se dice de un tirón: «naistumíchu».'], ['Anything else?', '¿algo más?', 'Lo pregunta todo el que atiende.'], ['Okay.', 'está bien', 'Este ya lo sabías.']] },
      { k: 'practica', r: [['q', 'Te preguntan: Where are you from? ¿Qué contestas?', "I'm from {C}.", ["I'm {N}.", 'No, thank you.'], 'Preguntan de dónde: «I’m from» y tu país.'], ['q', 'Te preguntan: Anything else? Y quieres helado.', 'I want ice cream, please.', ['Nice to meet you.', 'Yes, I am.'], '¿Algo más? Pues pides.']] },
      8, 4] },
    { n: 'La última orden', por: 'June lleva aquí desde 1987. Solo falta que alguien le pregunte.', s: [9,
      { k: 'aprende', w: [['Help me.', 'ayúdame', '«Me» es «a mí».'], ['more time', 'más tiempo', '«More» es más. «Time» se dice «táim».'], ['my friend', 'mi amigo, mi amiga', '«Friend» vale para los dos.']] },
      { k: 'practica', r: [['e', 'I want more time.', 'Quiero más tiempo.', ['¿Quieres más tiempo?', 'Quiero más café.'], 0], ['o', 'What do you want?', '¿Qué quieres?', 'Qué, «do», tú quieres.']] },
      10, { k: 'repaso' }, 11] }
  ],
  5: [
    { n: 'Del uno al seis', por: 'En este motel todo va por números: las llaves, las habitaciones y la hora.', s: [0, { k: 'calienta' },
      { k: 'aprende', w: [['one', 'uno', 'Se dice «uán».', 0, '#1'], ['two', 'dos', 'Se dice «tu». La «w» no suena.', 0, '#2'], ['n3', 'tres', 'Se dice «zri», con la lengua entre los dientes.', 0, '#3'], ['four', 'cuatro', 'Se dice «for».', 0, '#4'], ['five', 'cinco', 'Se dice «fáiv».', 0, '#5'], ['six', 'seis', 'Igual que suena.', 0, '#6']] }] },
    { n: 'Del siete al doce', por: 'Vera te deja el mostrador. Todos quieren su llave a la vez.', s: [
      { k: 'aprende', w: [['n7', 'siete', 'Se dice «séven».', 0, '#7'], ['eight', 'ocho', 'Se dice «éit». La «gh» no suena.', 0, '#8'], ['n9', 'nueve', 'Ese eres tú: la mesa nueve.', 0, '#9'], ['ten', 'diez', 'Igual que suena.', 0, '#10'], ['eleven', 'once', 'Se dice «iléven».', 0, '#11'], ['n12', 'doce', 'Se dice «tuélv».', 0, '#12']] },
      { k: 'aprende', t: 'Lo que dicen los clientes', w: [['Room three, please.', 'habitación tres, por favor', '«Room» es habitación. El número va detrás, como en español.'], ['Sorry!', '¡perdón!', 'Si alguien dice «sorry», lo que dijo antes ya no vale. Espera al final.']] },
      { k: 'practica', r: [['q', 'Oyes: Room three. No, sorry! Room eight. ¿Qué llave es?', '8', ['3', '11'], 'Cambió de idea: vale el último número.'], ['e', 'Room twelve, please.', 'Habitación doce, por favor.', ['Habitación dos, por favor.', 'Habitación once, por favor.'], 0]] },
      2] },
    { n: 'Decir la hora', por: 'Kevin le tiene miedo a la oscuridad. Dile una hora con sol.', s: [
      { k: 'aprende', w: [['its', 'es, son (la hora)', 'Es «it is», juntos. Vale para «es la una» y «son las tres».', ["It's three o'clock.", 'Son las tres.']], ['oclock', 'en punto', 'Se dice «o clóc». Solo con las horas exactas.']] },
      { k: 'explica', t: '«It’s» + número + «o’clock»', d: 'En español «son las tres» no dice quién es. El inglés no soporta el vacío: pone «it», que aquí no es nadie.', f: [["It's", 'son', 'v'], ['three', 'tres', 'n'], ["o'clock", 'en punto', 'x']], e: [["It's three o'clock.", 'Son las tres.'], ["It's one o'clock.", 'Es la una.']], ojo: 'Ni «las» ni plural. Siempre «it’s», aunque sean las doce.' },
      1,
      { k: 'practica', r: [['h', "___ seven o'clock.", 'Son las siete.', "It's", ["I'm", "You're"], '«I’m seven» sería «tengo siete años». La hora va con «it’s».'], ['o', "It's nine o'clock.", 'Son las nueve.', '«It’s», número, «o’clock».'], ['q', '¿A qué hora ya hay sol?', "It's seven o'clock.", ["It's twelve o'clock. (de la noche)", "It's three o'clock. (de la madrugada)"], 'A las siete de la mañana.']] },
      3] },
    { n: 'Preguntar la hora', por: 'Otis tiene el único reloj que nadie ha tocado. Pregúntale.', s: [
      { k: 'aprende', w: [['time', 'hora, tiempo', 'Se dice «táim». Las dos cosas son la misma palabra.'], ['What time is it?', '¿qué hora es?', '«¿Qué hora es eso?». El «it» otra vez.'], ["It's late.", 'es tarde', 'Se dice «its léit».']] },
      { k: 'explica', t: 'De la respuesta a la pregunta', d: '«It is» se da la vuelta y queda «is it». El mismo truco de «you are» y «are you».', f: [['What time', '¿qué hora?', 'q'], ['is it', 'es', 'v']], e: [["It's late.", 'Es tarde.'], ['What time is it?', '¿Qué hora es?']] },
      { k: 'practica', r: [['h', 'What ___ is it?', '¿Qué hora es?', 'time', ['name', 'room'], '«What name» sería «qué nombre».'], ['o', 'What time is it?', '¿Qué hora es?', 'Qué, hora, es.']] },
      5] },
    { n: 'De guardia en recepción', por: 'Vera dice que ya te registraste. Ayer.', s: [
      { k: 'aprende', w: [['yesterday', 'ayer', 'Se dice «yésterdei».'], ['Good night!', '¡buenas noches!', 'Para despedirse o irse a dormir.'], ['your room', 'tu habitación', '«Your» es «tu».'], ['too', 'también', 'Se dice «tu», igual que «two». Va al final.', ['Yesterday, too.', 'Ayer también.']]] },
      { k: 'practica', r: [['e', 'Sorry! What time is it?', '¡Perdón! ¿Qué hora es?', ['¡Perdón! Es tarde.', '¡Perdón! ¿Qué habitación?'], 0], ['q', 'Vera te da la llave 10 y tú estás en la 12. ¿Qué dices?', 'No. Room twelve, please.', ['Yes, room ten, please.', "It's ten o'clock."], '«Twelve» es doce.']] },
      6, { k: 'repaso' }, 4, 7] }
  ],
  6: [
    { n: 'Decir qué hay', por: 'En la 12 aparece lo que nombras. Úsalo bien.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['theresa', 'hay un, hay una', 'Se dice «zers a». Es «there is a», juntos.', ["There's a lamp.", 'Hay una lámpara.']], ['window', 'ventana', 'Se dice «uíndou».'], ['lampc', 'lámpara', 'Se dice «lamp».'], ['fishc', 'pez, pescado', 'Vivo o en el plato, la misma palabra.'], ['bed', 'cama', 'Se dice «bed».']] },
      { k: 'explica', t: '«There’s a…» = hay', d: 'El «hay» del español son tres palabras en inglés. Apréndelas de un tirón, como si fueran una sola.', f: [["There's", 'hay', 'v'], ['a', 'un, una', 'x'], ['window', 'ventana', 'n']], e: [["There's a window.", 'Hay una ventana.'], ["There's a fish.", 'Hay un pez.']], ojo: '«There» solo significa «ahí». Con «is» delante o detrás cambia: ya es «hay».' },
      2,
      { k: 'practica', r: [['h', '___ window.', 'Hay una ventana.', "There's a", ["It's", "I'm a"], '«It’s a window» es «es una ventana». Hay: «there’s».'], ['o', "There's a lamp.", 'Hay una lámpara.', 'Hay, una, cosa.']] },
      3] },
    { n: 'Decir que no hay', por: `${v.nom} dejó la llave abierta. El cuarto se inunda.`, s: [
      { k: 'aprende', w: [['theresno', 'no hay', 'Se dice «zers nóu». El «no» sustituye al «a».', ["There's no water.", 'No hay agua.']], ['agua', 'agua', 'Ya la conoces, de la mesa de Earl.'], ['maleta', 'maleta', 'Se dice «sútkeis».']] },
      { k: 'explica', t: 'Cambias «a» por «no»', d: 'Nada más. «There’s a» abre el telón. «There’s no» lo cierra.', f: [["There's", 'hay', 'v'], ['no', 'ningún, nada de', 'x'], ['water', 'agua', 'n']], e: [["There's a bed.", 'Hay una cama.'], ["There's no bed.", 'No hay cama.']] },
      { k: 'practica', r: [['h', "There's ___ water.", 'No hay agua.', 'no', ['a', 'not'], '«Not» va con verbos. Delante de una cosa, «no».'], ['e', "There's no lamp.", 'No hay lámpara.', ['Hay una lámpara.', 'No es una lámpara.'], 0]] },
      7] },
    { n: 'Dentro, encima, debajo', por: 'Las cosas se mueven solas. Otis te dice dónde están.', s: [
      { k: 'aprende', w: [['in the bathtub', 'en la bañera', '«In» es dentro.', ["There's a horse in the bathtub.", 'Hay un caballo en la bañera.']], ['on the bed', 'encima de la cama', '«On» es encima, tocando.'], ['under the bed', 'debajo de la cama', 'Se dice «ánder».'], ['in the suitcase', 'en la maleta', '«In» otra vez: dentro.']] },
      { k: 'explica', t: 'El español dice «en» para todo', d: 'La ropa en la maleta, el gato en la cama. En inglés hay que decidir: si está dentro, «in». Si está encima, «on».', f: [['in', 'dentro', 'x'], ['on', 'encima', 'v'], ['under', 'debajo', 'n']], e: [['in the suitcase', 'en la maleta (dentro)'], ['on the bed', 'en la cama (encima)'], ['under the bed', 'debajo de la cama']] },
      5,
      { k: 'practica', r: [['h', 'The hat is ___ the suitcase.', 'El sombrero está en la maleta.', 'in', ['on', 'under'], 'Está dentro: «in».'], ['h', 'The key is ___ the bed.', 'La llave está encima de la cama.', 'on', ['in', 'under'], 'Encima y tocando: «on».']] },
      6] },
    { n: 'Kevin vio a alguien', por: 'Está asustado y habla rápido. Tú ya entiendes casi todo.', s: [
      { k: 'aprende', w: [['Is there a key?', '¿hay una llave?', '«There is» se da la vuelta: «is there». El truco de siempre.'], ["No, there's no key.", 'no, no hay llave', 'Un «no» para contestar y otro para la cosa.'], ['a yellow coat', 'un abrigo amarillo', 'El color va delante: «amarillo abrigo».', 0, 'abrigo'], ['Look under the bed.', 'mira debajo de la cama', '«Look» es mira.']] },
      { k: 'explica', t: 'El color va delante', d: 'En español primero la cosa y luego cómo es. En inglés, al revés, y no cambia nunca.', f: [['a', 'un', 'x'], ['yellow', 'amarillo', 'v'], ['coat', 'abrigo', 'n']], e: [['a yellow coat', 'un abrigo amarillo'], ['a new person', 'una persona nueva']] },
      { k: 'practica', r: [['h', '___ a person under the bed?', '¿Hay una persona debajo de la cama?', 'Is there', ["There's", 'Are you'], 'Es pregunta: «is» va delante.'], ['e', 'A person in room twelve!', '¡Una persona en la habitación doce!', ['¡Doce personas en la habitación!', '¡Una persona debajo de la cama!'], 0]] },
      8, { k: 'repaso' }, 4, 9] }
  ],
  7: [
    { n: 'Mío y tuyo', por: 'En la maleta hay cosas de todos. Empieza por lo tuyo.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['my', 'mi, mis', 'Se dice «mai».', ["It's my hat.", 'Es mi sombrero.']], ['your', 'tu, tus', 'Se dice «yor».', ["It's your key.", 'Es tu llave.']], ['his', 'su (de él)', 'Se dice «jis».'], ['her', 'su (de ella)', 'Se dice «jer».'], ['abrigo', 'abrigo', 'Se dice «cóut».']] },
      { k: 'explica', t: 'El «su» se parte en dos', d: 'En español «su abrigo» puede ser de él o de ella. En inglés hay que decirlo: «his» de él, «her» de ella.', f: [["It's", 'es', 'v'], ['her', 'su, de ella', 'p'], ['coat', 'abrigo', 'n']], e: [["It's my coat.", 'Es mi abrigo.'], ["It's his coat.", 'Es su abrigo, de él.'], ["It's her coat.", 'Es su abrigo, de ella.']], ojo: 'Importa quién es el dueño, no la cosa. Y no hay plural: «my hat», «my hats».' },
      2,
      { k: 'practica', r: [['h', "It's ___ key.", 'Es mi llave.', 'my', ['your', 'his'], 'Es tuya, de quien habla: «my».'], ['q', 'El sombrero es de Kevin. ¿Qué dices?', "It's his hat.", ["It's her hat.", "It's my hat."], 'Kevin es él: «his».']] },
      3] },
    { n: 'De él y de ella', por: 'Cada cosa a su dueño, antes de que alguien llore.', s: [
      { k: 'aprende', w: [['Where is my hat?', '¿dónde está mi sombrero?', '«Where is» para una cosa que buscas.'], ['Not all!', '¡todas no!', '«All» es todo, todas.']] },
      { k: 'practica', r: [['e', "It's her lamp.", 'Es su lámpara, de ella.', ['Es su lámpara, de él.', 'Es mi lámpara.'], 0], ['e', "It's your coat.", 'Es tu abrigo.', ['Es mi abrigo.', '¿Es tu abrigo?'], 0], ['o', "It's your hat.", 'Es tu sombrero.', 'Es, tu, cosa.']] },
      4, 6] },
    { n: 'Preguntar de quién es', por: 'Queda una maleta. Vera sabe de quién es y se hace la loca.', s: [
      { k: 'aprende', w: [['whose', '¿de quién?', 'Se dice «jus». Suena casi como «who».', ['Whose is this?', '¿De quién es esto?']], ['isthis', '¿es esto?', '«This is» dado la vuelta.', ['Is this your coat?', '¿Este es tu abrigo?']]] },
      { k: 'explica', t: '«Whose» ya trae el «de»', d: 'En español son dos palabras: «de quién». En inglés cabe todo en «whose».', f: [['Whose', '¿de quién?', 'q'], ['is', 'es', 'v'], ['this', 'esto', 'n']], e: [['Whose is this?', '¿De quién es esto?'], ["It's my suitcase.", 'Es mi maleta.']], ojo: '«Who’s» suena igual y significa «quién es». Se distinguen por lo que viene detrás.' },
      { k: 'practica', r: [['h', '___ is this?', '¿De quién es esto?', 'Whose', ['Who', 'Where'], 'Preguntas por el dueño: «whose».'], ['o', 'Whose is this?', '¿De quién es esto?', 'De quién, es, esto.']] },
      7] },
    { n: 'La maleta', por: 'Otis va sacando cosas una por una. Todas te suenan.', s: [
      { k: 'aprende', w: [['your book', 'tu libro', 'Se dice «buc».'], ["It's wet.", 'está mojado', '«Wet» es mojado. «It’s» también vale para «está».'], ['here', 'aquí', 'Se dice «jíer».', ['Your name is here.', 'Tu nombre está aquí.']], ["It's me.", 'soy yo', 'Literalmente «es mí». Lo dirás por teléfono toda la vida.'], ['See you!', '¡nos vemos!', '«See» es ver.']] },
      { k: 'practica', r: [['e', 'Is this your book?', '¿Este es tu libro?', ['Este es tu libro.', '¿Dónde está tu libro?'], 0], ['h', "It's ___ my book.", 'No es mi libro.', 'not', ['no', "don't"], 'Dentro de la frase, el «no» es «not».']] },
      8, { k: 'repaso' }, 5, 9] }
  ],
  8: [
    { n: 'Usarlo todo', por: 'Llega ayer. Tres problemas seguidos, con lo que ya sabes.', s: [0, { k: 'calienta' }, 1,
      { k: 'explica', t: 'Tus herramientas nuevas', d: 'Con estas tres has resuelto el motel entero.', f: [["It's…", 'la hora, qué es', 'v'], ["There's a…", 'hay', 'x'], ["It's my…", 'de quién es', 'n']], e: [["It's nine o'clock.", 'Son las nueve.'], ["There's a key.", 'Hay una llave.'], ["It's your hat.", 'Es tu sombrero.']] },
      { k: 'practica', r: [['q', 'No hay llave por ninguna parte. ¿Qué frase te sirve?', "There's a key.", ["It's nine o'clock.", "There's no key."], '«There’s a» hace aparecer lo que digas.'], ['q', 'Tienes el sombrero de Kevin y se lo devuelves. ¿Qué dices?', "It's your hat.", ["It's my hat.", "It's her hat."], 'Se lo dices a él: «your».'], ['h', "It's nine o'clock ___ .", 'Son las nueve de ayer.', 'yesterday', ['here', 'too'], 'El «ayer» va al final.']] },
      2] },
    { n: 'La primera vez', por: 'Vera todavía no te conoce. Esta vez lo haces tú.', s: [
      { k: 'aprende', w: [['Good evening.', 'buenas noches (al llegar)', '«Good evening» para llegar. «Good night» para irse.'], ['this suitcase', 'esta maleta', '«This» delante de la cosa: este, esta.', ['Whose is this suitcase?', '¿De quién es esta maleta?']], ['a photo', 'una foto', 'Se dice «fóutou».']] },
      { k: 'practica', r: [['q', 'Llegas a un hotel de noche. ¿Qué dices?', 'Good evening.', ['Good night.', 'Goodbye.'], '«Good night» es para despedirse.'], ['q', 'Te preguntan: Room ten or room twelve? ¿Qué contestas?', 'Room twelve, please.', ["It's twelve o'clock.", 'Yes, I am.'], 'Escoges una: «room» y el número.']] },
      3] },
    { n: 'Las tres notas', por: 'La letra de las notas era tuya. Ahora las entiendes.', s: [
      { k: 'practica', r: [['e', "Hello. It's me.", 'Hola. Soy yo.', ['Hola. Es él.', 'Hola. ¿Quién es?'], 0], ['e', 'Look under the bed.', 'Mira debajo de la cama.', ['Mira en la cama.', 'Hay una cama.'], 0], ['e', 'See you yesterday.', 'Nos vemos ayer.', ['Nos vemos aquí.', 'Te vi ayer.'], 0]] },
      4, { k: 'repaso' }, 5, 6] }
  ]
});
const CLASES = montaClases(HISTORIA, GUION);
if (typeof module !== 'undefined') module.exports = { GUION, CLASES };
