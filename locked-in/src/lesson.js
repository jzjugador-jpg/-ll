/* ===== src/lesson.js =====
   LA CLASE COMO DATOS. Cambiando solo este objeto se hace otra clase con el mismo motor.
   Cada turno lleva: who/why (quién lo pide y por qué), source (fuente dentro del mundo, visible ANTES),
   clip (grabación asociada), models por nivel, ladder (escalera de la frase), help (escalera de ayuda),
   wrong (≥ 2 errores con su gag literal) y success (lo que pasa al decirlo).
*/
(function (G) {
  /* MODO LIGERO: en móviles y tabletas (o con ?lite) se quitan los efectos caros para que vaya fluido. ?full lo desactiva. */
  if (typeof location !== 'undefined' && typeof matchMedia !== 'undefined') {
    const q = location.search;
    G.LITE = /[?&]lite/.test(q) || (!/[?&]full/.test(q) && (matchMedia('(pointer:coarse)').matches || Math.min(screen.width, screen.height) < 820));
  }
  const ladder = (a1, a2, a2b, b1) => [a1, a2, a2b, b1];
  G.LESSON = {
    id: 'locked-in', title: 'LOCKED IN', target: 'English · action verbs · A1–A2', ages: '19-20',
    verbs: {
      look:   { label: 'look', es: 'mirar', clip: 'look', model: 'Look behind you!' },
      turnon: { label: 'turn on', es: 'encender', clip: 'turnon', model: 'Turn on the flashlight!' },
      push:   { label: 'push', es: 'empujar', clip: 'push', model: 'Push the door!' },
      take:   { label: 'take', es: 'coger / llevarse', clip: 'take', model: 'Take the key!' },
      open:   { label: 'open', es: 'abrir', clip: 'open', model: 'Open the locker!' },
      hide:   { label: 'hide', es: 'esconderse', clip: 'hide', model: 'Hide under the desk!' },
      run:    { label: 'run', es: 'correr', clip: 'run', model: 'Run!' },
      call:   { label: 'call', es: 'llamar', clip: 'call', model: 'Call 4400!' }
    },
    keywords: ['look', 'looking', 'push', 'take', 'open', 'hide', 'hiding', 'run', 'running', 'call', 'help', 'turn', 'flashlight'],
    cast: {
      jules: { name: 'Jules', g: 'f', color: '#9b8cff', rate: 1, pitch: 1, se: 'Salli', seRate: 1.04, openai: 'nova', style: 'Young American woman, 21, live streaming, scared but funny.' },
      ravi:  { name: 'Ravi', g: 'm', color: '#a9c46c', rate: 1, pitch: 1, se: 'Joey', seRate: 1.03, openai: 'echo', style: 'Nervous 20-year-old student.' },
      guard: { name: 'Security', g: 'm', color: '#7ee0ff', rate: .95, pitch: .9, se: 'Matthew', seRate: .97, openai: 'onyx', style: 'Calm security guard on a phone line.' },
      mia:   { name: 'Mia', g: 'f', color: '#3dff96', rate: 1.05, pitch: 1.05, se: 'Kendra', seRate: 1.08, openai: 'shimmer', style: 'Worried flatmate, shouting.' },
      narr:  { name: 'Narrator', g: 'm', color: '#ffb224', rate: .92, pitch: .9, se: 'Brian', seRate: .95, openai: 'onyx', style: 'Calm documentary narrator.' },
      robot: { name: 'SCRUBBY-3000', g: 'm', color: '#ff3b4a', rate: .9, pitch: .6, se: 'Brian', seRate: .9, openai: 'fable', style: 'Flat robotic announcement.' }
    },
    viewers: ['lil_saturn', 'notyourtutor', 'brokeinbristol', 'deadlinedemon', 'matcha_mami', 'sleepy_gonzalo', 'xXbookwormXx', 'uni_ghost_hunter', 'kev_from_maths', 'luna.mp3', 'cereal_at_3am', 'plantdad_99', 'hydrate_or_die', 'mx.frijol', 'tomodachi_tom', 'noodle_arms', 'zara_zzz', 'pixel_paz', 'its_dami', 'quietcoffee'],
    ambient: {
      calm: ['lofi + rain = elite', 'studying? no. watching jules study? yes', 'what chapter r u on', '{mod} keep the chat clean pls 🙏', 'hydrate check 💧', 'my exam is in 6 hours lol', 'library at night is so aesthetic', 'day 6 W', 'jules ur notes are illegal', 'anyone else procrastinating rn'],
      tense: ['something is off', 'why is it so quiet', 'i have chills', 'not me watching with the lights on', 'ok i\'m scared now', 'who is R. 👀', 'the vibes are ✨wrong✨', 'chat we\'re cooked', 'jules be careful pls'],
      scared: ['NOPE', 'hiding under my blanket', '😭😭😭', 'this is a horror movie', 'JULES', 'i can\'t watch', 'oh no oh no', 'why did i join this stream', 'chat stay calm'],
      chase: ['GO GO GO', 'THE BATTERY 😭', 'hurry!!', 'omg omg', 'faster!!', 'chat stay calm (i am not calm)', '💀💀💀', 'better than netflix', 'MOD DO SOMETHING'],
      hype: ['W', 'LETS GOOO', 'W MOD', 'clip it', 'she\'s alive!!', 'GG', 'best stream ever', 'i\'m crying', 'W JULES'],
      funny: ['💀', 'LMAO', '😭', 'i can\'t breathe', 'clip that'],
      safe: ['so glad ur ok', 'that was insane', 'ravi deserves his own stream', 'stream of the year', 'W chat', 'mod MVP', 'i need to sleep after this', 'mia is so real'],
      quiet: ['...', '👀']
    },
    nudge: ['mod?? 👀', 'MOD DO SOMETHING 😭', '{mod} u there??', 'mod is typing… i hope', 'chat she needs help'],
    again: ['Sorry, chat lagged. What?', 'What? Say it again!', 'I missed that. Again?'],
    unclear: ['What? I don\'t get it!', 'Chat, English, please!', 'Huh? What does that mean?'],
    offTurn: ['mod is vibing', 'true', 'facts', 'mod said what he said', '👀'],
    /* gags genéricos: cualquier verbo que no toca (la animación existe en ACTIONS.GAGS) */
    gagLib: {
      dance: { j: 'Dance? Right now? …Okay.', chat: ['she\'s so real for that 💀', 'the moves 😭'] },
      sleep: { j: 'Honestly? Same.', chat: ['queen of giving up 💀', 'goodnight i guess'] },
      sing: { j: 'La la la… Is this helping?', chat: ['grammy incoming 💀'] },
      cry: { j: 'I AM crying. Inside.', chat: ['same 😭'] },
      jump: { j: 'Jumping! Why am I jumping?', chat: ['cardio stream 💀'] },
      sit: { j: 'Sitting. On the floor. Great plan.', chat: ['she sat 💀'] },
      eat: { j: 'Eat WHAT, chat?', chat: ['snack break 💀'] },
      swim: { j: 'It\'s a library, not a pool!', chat: ['💀💀'] },
      scream: { j: 'AAAAH! Okay. Did that help?', chat: ['my ears 😭'] },
      wait: { j: 'Waiting… Still waiting… Now what?', chat: ['bro we don\'t have time'] },
      walk: { j: 'Walking. Very slowly. Like a ghost.', chat: ['FASTER 😭'] },
      pull: { j: 'Pulling! It\'s not working!', chat: ['so strong but so wrong'] },
      close: { j: 'Closed. Everything is closed. Help.', chat: ['that\'s the problem 💀'] },
      kick: { j: 'OW! My foot!', chat: ['the door won 💀'] },
      laugh: { j: 'Ha… ha. I\'m terrified.', chat: ['nervous laugh 💀'] },
      fly: { j: 'I can\'t fly, chat. I tried.', chat: ['💀'] },
      go: { j: 'Go where? Which way?', chat: ['be specific mod 😭'] },
      look: { j: 'I\'m looking! Now what?', chat: ['she looked 💀'] },
      push: { j: 'Pushed. Nothing happened.', chat: ['wrong push 💀'] },
      take: { j: 'I took a book. Why?', chat: ['library card moment 💀'] },
      open: { j: 'Open… my bag? Okay.', chat: ['open WHAT 😭'] },
      hide: { j: 'Hiding behind my hands. Better?', chat: ['she\'s invisible now 💀'] },
      run: { j: 'Running! Into a wall! Ow!', chat: ['she ran into a wall 😭'] },
      call: { j: 'Call who? There\'s no signal!', chat: ['no service 💀'] },
      turnon: { j: 'Turn on… what? It\'s on!', chat: ['💀'] },
      help: { j: 'I\'m TRYING to help!', chat: ['help how 😭'] }
    },

    /* frases sueltas del motor (aquí para que también tengan voz grabada) */
    lines: { more: ['More! Say the whole thing!', 'The… what? Say more!', 'Full sentence, chat!'], almost: 'Wait… like this? Say it again!', lag: 'Wait, say that again? Chat was lagging.', choice: 'Help him, or run? Chat, PLEASE.' },
    mystery: { q: 'Who is R.?', es: '¿Quién es R.?', total: 4 },
    /* presentación del caso antes del directo (voz del narrador + texto en los dos idiomas) */
    brief: [
      { k: 'CASE FILE · 02:11 A.M.', en: 'A university library. Closed.', es: 'Una biblioteca universitaria. Cerrada.' },
      { k: 'LIVE NOW', en: 'Jules is studying. Live.', es: 'Jules estudia en directo. Tú eres su moderador.' },
      { k: 'BUT…', en: 'Someone else is inside.', es: 'Hay alguien más dentro. Firma sus notas con una «R.»' },
      { k: 'YOUR MISSION', en: 'Help Jules. Find R.', es: 'Ayuda a Jules a salir y descubre quién es R.' }
    ],
    script: [
      /* ---------------- GANCHO ---------------- */
      { loc: { name: 'study', x: 728, cam: { x: 900, z: 1 }, dark: .62 } }, { act: 'introSit' },
      { mood: 'calm' }, { signal: 1 }, { clock: '02:11' },
      /* presentación tranquila: quién es, dónde está, qué hora es. Frases cortas y lentas. */
      { chat: [['lil_saturn', 'hi jules 👋'], ['matcha_mami', 'day 6!! 📚'], ['deadlinedemon', '2am library gang']], gap: .7 },
      { j: 'Hi chat! I\'m Jules.', es: '¡Hola, chat! Soy Jules.', f: 'happy' },
      { j: 'This is the library. It\'s two a.m.', es: 'Esto es la biblioteca. Son las dos de la mañana.', f: 'happy' },
      { j: 'I have an exam tomorrow. Help!', es: 'Tengo un examen mañana. ¡Socorro!', f: 'worried' },
      { j: 'Oh! A new mod! Hi, {mod}!', es: '¡Anda! ¡Un mod nuevo! ¡Hola, {mod}!', f: 'happy' },
      { chat: [['*', 'hi {mod} 👋'], ['notyourtutor', 'welcome mod!!']], gap: .6 },
      { j: 'It\'s dark here. I can\'t read.', es: 'Aquí está oscuro. No puedo leer.', f: 'worried' },

      /* T0 · TURN ON (lámpara): turno de práctica, sin prisa. Enseña la mecánica dentro de la historia. */
      { turn: {
        id: 'T0', verb: 'turnon', ctx: 'desk lamp, calm, before the blackout', who: 'Jules', why: 'Está oscuro y no puede leer. Hay una lámpara en la mesa.',
        source: 'chat: TURN ON THE LAMP + la lámpara apagada sobre la mesa', clip: 'turnon', calm: true,
        pre: [
          { act: 'lampHint' },
          { chat: [['plantdad_99', 'turn on the lamp jules'], ['luna.mp3', 'TURN ON THE LAMP 💡']], gap: .7 }
        ],
        ask: { t: '{mod}, what do I do?', es: '{mod}, ¿qué hago?', f: 'neutral' },
        again: { t: 'The lamp, {mod}? What do I do?', es: '¿La lámpara, {mod}? ¿Qué hago?' },
        models: { A1: 'Turn it on!', A2: 'Turn on the lamp!', B1: 'Turn on the lamp because it\'s dark!' },
        ladder: ladder('Turn it on!', 'Turn on the lamp!', 'Turn on the lamp, please!', 'Turn on the lamp because it\'s dark!'),
        objects: ['lamp', 'light', 'it'],
        help: ['turn o_ the lamp 💡', 'chat is saying it 👀', 'just type TURN ON THE LAMP'],
        wrong: [
          { verb: 'sleep', j: 'Sleep? I have an exam!', es: '¿Dormir? ¡Tengo un examen!', chat: ['mood tho 💀'] },
          { verb: 'dance', j: 'Dance? Okay… One second.', es: '¿Bailar? Vale… Un segundo.', chat: ['study break 💃'] }
        ],
        success: [
          { act: 'lampOn' },
          { j: 'Much better. Thanks, {mod}!', es: 'Mucho mejor. ¡Gracias, {mod}!', f: 'happy' },
          { j: 'You tell me. I do it. Easy!', es: 'Tú me lo dices. Yo lo hago. ¡Fácil!', f: 'laugh' },
          { chat: [['*', 'W MOD'], ['*', 'best mod 💡']], gap: .5 }
        ] } },

      { act: 'typing', on: true },
      { wait: 1.2 },
      { act: 'typing', on: false },
      { j: 'It\'s very quiet tonight… Strange.', es: 'Esta noche hay mucho silencio… Qué raro.', f: 'neutral' },
      { wait: .8 },
      { act: 'lightsOut' }, { mood: 'scared' }, { clock: '02:14' },
      { chat: [['*', 'WAIT'], ['*', '???'], ['brokeinbristol', 'jules?? the lights 😭']], gap: .35 },
      { act: 'laptopDies' },
      { j: 'No no no. My laptop just died.', es: 'No, no, no. Se me acaba de morir el portátil.', f: 'scared' },
      { act: 'grabPhone' },
      { j: 'Chat? Can you see me? I can\'t see anything!', es: '¿Chat? ¿Me veis? ¡No veo nada!', f: 'scared' },

      /* T1 · TURN ON (linterna) */
      { turn: {
        id: 'T1', verb: 'turnon', ctx: 'phone flashlight, total darkness', who: 'Jules', why: 'Se ha ido la luz y no ve nada',
        source: 'chat: TURN ON THE FLASHLIGHT + icono de linterna del móvil', clip: 'turnon',
        pre: [
          { chat: [['uni_ghost_hunter', 'TURN ON THE FLASHLIGHT'], ['kev_from_maths', 'turn on ur flashlight bro'], ['zara_zzz', 'FLASHLIGHT. TURN IT ON.']], gap: .6 },
          { notify: { app: 'Control Centre', icon: '🔦', from: 'Flashlight', text: 'Off · tap to turn on', color: '#ffb224', hold: 3.5 } }
        ],
        ask: { t: 'What do I do? Chat, tell me!', es: '¿Qué hago? ¡Chat, decídmelo!', f: 'scared' },
        again: { t: '{mod}? Please! What do I do?', es: '¿{mod}? ¡Por favor! ¿Qué hago?' },
        models: { A1: 'Turn it on!', A2: 'Turn on the flashlight!', B1: 'Turn on the flashlight because it\'s dark!' },
        ladder: ladder('Turn it on!', 'Turn on the flashlight!', 'Turn on the flashlight, quick!', 'Turn on the flashlight because it\'s dark!'),
        objects: ['flashlight', 'light', 'lights', 'torch', 'phone', 'it'],
        help: ['turn o_ the flashlight 👀', 'everyone in chat is saying it', 'just type TURN ON THE FLASHLIGHT'],
        wrong: [
          { verb: 'dance', j: 'Dance? In the DARK?', es: '¿Bailar? ¿A OSCURAS?', chat: ['she actually did it 💀', 'queen of vibes'] },
          { verb: 'sleep', j: 'Honestly? Tempting. But no.', es: 'Sinceramente, tentador. Pero no.', chat: ['queen of giving up 💀'] },
          { verb: 'run', j: 'Run where? I can\'t see!', es: '¿Correr adónde? ¡No veo!', chat: ['she ran into a chair 😭'] }
        ],
        success: [
          { act: 'flashlightOn' },
          { j: 'Okay. Light. Light is good.', es: 'Vale. Luz. La luz es buena.', f: 'worried' },
          { chat: [['*', 'W MOD'], ['*', 'phew 😮‍💨']], gap: .4 },
          { j: 'I\'ll put you on the shelf. Stay with me.', es: 'Te dejo en la estantería. Quédate conmigo.', f: 'worried' },
          { act: 'propPhone' }
        ] } },

      /* T2 · LOOK (detrás de ti) */
      { turn: {
        id: 'T2', verb: 'look', ctx: 'noise and a shadow behind her', who: 'El chat y Jules', why: 'Un libro se cae y el chat ve una sombra detrás de ella',
        source: 'chat: LOOK BEHIND YOU (los viewers ven la sombra)', clip: 'look',
        pre: [
          { act: 'bookFall' },
          { j: 'What was that?', es: '¿Qué ha sido eso?', f: 'scared' },
          { act: 'shadowPass', bg: true },
          { chat: [['uni_ghost_hunter', 'LOOK BEHIND YOU'], ['luna.mp3', 'LOOK LOOK LOOK 😭'], ['cereal_at_3am', 'someone is BEHIND her']], gap: .4 }
        ],
        ask: { t: 'What? What is it? I can\'t see!', es: '¿Qué? ¿Qué pasa? ¡No veo!', f: 'scared' },
        again: { t: 'Chat, what\'s behind me?!', es: 'Chat, ¿¡qué hay detrás de mí!?' },
        models: { A1: 'Look!', A2: 'Look behind you!', B1: 'Look behind you because someone is there!' },
        ladder: ladder('Look!', 'Look behind you!', 'Look behind you, now!', 'Look behind you because someone is there!'),
        objects: ['behind', 'back', 'there', 'left', 'shelf', 'around'],
        help: ['l___ behind you 👀', 'chat is typing the word in CAPS', 'just type LOOK BEHIND YOU'],
        wrong: [
          { verb: 'run', j: 'Run? I\'m not leaving my laptop!', es: '¿Correr? ¡No dejo mi portátil!' },
          { verb: 'hide', j: 'Hide from WHAT? What is it?', es: '¿Esconderme de QUÉ? ¿Qué es?' },
          { verb: 'scream', j: 'AAAH! Okay. Did that help?', es: '¡AAAH! Vale. ¿Ha servido de algo?', chat: ['my ears 😭'] }
        ],
        success: [
          { act: 'lookBack' },
          { j: 'Nobody. But… there\'s a note.', es: 'Nadie. Pero… hay una nota.', f: 'worried' },
          { chat: [['*', 'A NOTE??'], ['*', 'nope nope nope']], gap: .4 },
          { act: 'walkToNote' },
          { act: 'note', text: 'Doors lock at 2:00.\nTake the key on the front desk.\nDon\'t turn on the big lights.\n— R.' },
          { j: 'Doors lock at two. Take the key.', es: 'Las puertas se cierran a las dos. Coge la llave.', f: 'worried' },
          { j: 'Don\'t turn on the big lights. Who is R.?', es: 'No enciendas las luces grandes. ¿Quién es R.?' },
          { chat: [['*', 'R. 💀'], ['uni_ghost_hunter', 'R. is a ghost 100%']], gap: .5 },
          { act: 'noteAway' },
          { clue: { n: 1, icon: '📝', en: 'A note from “R.”', es: 'Una nota firmada por «R.»' } },
          { j: 'Okay. The front desk. Let\'s go.', es: 'Vale. El mostrador. Vamos.', f: 'determined' },
          { act: 'walk', to: 1500 }
        ] } },

      /* T3 · PUSH (puerta de cristal) */
      { loc: { name: 'lobby', x: 110, dark: .95, flash: true, cam: { x: 380 } } }, { mood: 'tense' },
      { turn: {
        id: 'T3', verb: 'push', ctx: 'glass door to the lobby', who: 'Jules', why: 'Tira de la puerta y no abre',
        source: 'cartel PUSH en la puerta + chat «it says PUSH»', clip: 'push',
        pre: [
          { act: 'doorPullFail', door: 'doorA', times: 2 },
          { j: 'It\'s stuck! I can\'t open it!', es: '¡Está atascada! ¡No puedo abrirla!', f: 'scared' },
          { chat: [['notyourtutor', 'it says PUSH 💀'], ['matcha_mami', 'PUSH. the sign says PUSH'], ['*', 'read the sign queen 😭']], gap: .5 }
        ],
        ask: { t: 'Chat, what do I do? It won\'t open!', es: 'Chat, ¿qué hago? ¡No se abre!', f: 'scared' },
        again: { t: 'Help! The door!', es: '¡Ayuda! ¡La puerta!' },
        models: { A1: 'Push!', A2: 'Push the door!', B1: 'Push the door because it says push!' },
        ladder: ladder('Push!', 'Push the door!', 'Push the door, hard!', 'Push the door because it says push!'),
        objects: ['door', 'it', 'glass'],
        help: ['p___ the door 👀', 'read the sign on the door', 'just type PUSH THE DOOR'],
        wrong: [
          { verb: 'pull', gag: 'pull', j: 'I AM pulling! Look!', es: '¡ESTOY tirando! ¡Mira!', chat: ['she\'s pulling harder 💀', 'so strong but so wrong'] },
          { verb: 'kick', gag: 'kick', j: 'OW. Okay. Kicking is not it.', es: 'AY. Vale. Dar patadas no es.', chat: ['the door won 💀'] },
          { verb: 'open', gag: 'pull', j: 'I\'m TRYING to open it!', es: '¡ESTOY intentando abrirla!', chat: ['HOW tho 👀', 'read. the. sign.'] }
        ],
        success: [
          { act: 'doorPush', door: 'doorA', to: 640 },
          { j: 'Oh. It says push. Okay. Shh.', es: 'Ah. Pone «empujar». Vale. Calla.', f: 'deadpan' },
          { chat: [['*', '💀💀💀'], ['kev_from_maths', 'W mod L reading']], gap: .45 }
        ] } },

      /* T4 · CALL (Mia, sin cobertura) */
      { turn: {
        id: 'T4', verb: 'call', ctx: 'flatmate on the mobile, one bar', who: 'Mia (mensaje) y Jules', why: 'Hay una raya de cobertura y Mia la está buscando',
        source: 'notificación de Mia: «call me» + chat «CALL HER»', clip: 'call',
        pre: [
          { signal: 1 }, { act: 'phoneUp' },
          { notify: { app: 'Messages', from: 'Mia 🏠', text: 'where r u?? it\'s 2am. call me', color: '#3dff96', icon: 'M', hold: 5 } },
          { j: 'One bar! It\'s Mia, my flatmate.', es: '¡Una raya! Es Mia, mi compañera de piso.', f: 'happy' },
          { chat: [['*', 'CALL HER'], ['plantdad_99', 'call mia!!'], ['*', 'CALL MIA NOW']], gap: .45 }
        ],
        ask: { t: 'Should I text her? What do I do?', es: '¿Le escribo? ¿Qué hago?', f: 'worried' },
        again: { t: 'Quick, before the signal goes!', es: '¡Rápido, antes de que se vaya la cobertura!' },
        models: { A1: 'Call!', A2: 'Call Mia!', B1: 'Call Mia because she can help!' },
        ladder: ladder('Call!', 'Call Mia!', 'Call Mia, now!', 'Call Mia because she can help!'),
        objects: ['mia', 'her', 'flatmate', 'friend', 'roommate'],
        help: ['c___ Mia 📞', 'her message says it', 'just type CALL MIA'],
        wrong: [
          { verb: 'wait', j: 'Wait? I have ONE bar!', es: '¿Esperar? ¡Tengo UNA raya!' },
          { verb: 'run', j: 'Run to Mia? She lives in Leeds!', es: '¿Correr a casa de Mia? ¡Vive en Leeds!' },
          { verb: 'dance', j: 'This is NOT a dance moment.', es: 'Esto NO es momento de bailar.' }
        ],
        success: [
          { act: 'callMia', result: 'fail' },
          { j: 'Mia? Mia, I\'m in the libr—', es: '¿Mia? Mia, estoy en la bibli—', f: 'scared' },
          { signal: 0 },
          { j: 'No service. Great. Amazing.', es: 'Sin cobertura. Genial. Increíble.', f: 'deadpan' },
          { act: 'callAway' },
          { chat: [['*', 'NOOO'], ['*', 'the signal 😭']], gap: .4 }
        ] } },

      /* T5 · TAKE (llave) */
      { turn: {
        id: 'T5', verb: 'take', ctx: 'key on the front desk', who: 'La nota de R. y el chat', why: 'La nota dice que las puertas se cierran y que coja la llave',
        source: 'nota de R.: «Take the key» + chat «TAKE THE KEY»', clip: 'take',
        pre: [
          { act: 'keyHesitate' },
          { j: 'There\'s a key. Like the note said.', es: 'Hay una llave. Como decía la nota.', f: 'worried' },
          { chat: [['*', 'take it take it'], ['luna.mp3', 'TAKE THE KEY'], ['*', 'the note said TAKE the key!!']], gap: .45 }
        ],
        ask: { t: 'Is it okay? It\'s not my key…', es: '¿Está bien? No es mi llave…', f: 'worried' },
        again: { t: 'Chat? The key?', es: '¿Chat? ¿La llave?' },
        models: { A1: 'Take it!', A2: 'Take the key!', B1: 'Take the key because the doors lock at two!' },
        ladder: ladder('Take it!', 'Take the key!', 'Take the key, quick!', 'Take the key because the doors lock at two!'),
        objects: ['key', 'it', 'keys'],
        help: ['t___ the key 🔑', 'read the note: «___ the key»', 'just type TAKE THE KEY'],
        wrong: [
          { verb: 'eat', j: 'Eat it? It\'s a KEY.', es: '¿Comérmela? Es una LLAVE.', chat: ['she licked it 💀'] },
          { verb: 'push', j: 'Push the key? Okay… it moved.', es: '¿Empujar la llave? Vale… se ha movido.' },
          { verb: 'look', j: 'I\'m looking. It\'s a key. Now what?', es: 'La estoy mirando. Es una llave. ¿Y ahora?' }
        ],
        success: [
          { act: 'takeKey' },
          { j: 'Got it. The security office is there.', es: 'La tengo. La oficina de seguridad está ahí.', f: 'determined' },
          { chat: [['*', 'W'], ['*', 'she\'s so brave']], gap: .4 },
          { act: 'walk', to: 1440 }, { act: 'camNow', x: 1550, dur: .8 }
        ] } },

      /* T6 · PUSH (reciclaje: puerta de conserjería) */
      { turn: {
        id: 'T6', verb: 'push', ctx: 'security office door (same mistake)', who: 'El chat', why: 'Vuelve a tirar de una puerta que dice PUSH',
        source: 'cartel PUSH + chat «SHE DID IT AGAIN»', clip: 'push',
        pre: [
          { act: 'doorPullFail', door: 'doorB', times: 1 },
          { chat: [['*', 'SHE DID IT AGAIN 😭'], ['notyourtutor', 'PUSH. AGAIN.'], ['*', 'girl the sign 💀']], gap: .4 }
        ],
        ask: { t: 'This one is stuck too! Why?!', es: '¡Esta también está atascada! ¿¡Por qué!?', f: 'scared' },
        again: { t: 'Chat? Same door problem!', es: '¿Chat? ¡Mismo problema de puerta!' },
        models: { A1: 'Push!', A2: 'Push the door!', B1: 'Push the door because it says push again!' },
        ladder: ladder('Push!', 'Push the door!', 'Push the door, again!', 'Push the door because it says push!'),
        objects: ['door', 'it', 'glass', 'again'],
        help: ['p___ 😭', 'same sign. same word.', 'just type PUSH THE DOOR'],
        wrong: [
          { verb: 'pull', gag: 'pull', j: 'Pulling. Still pulling. Not working.', es: 'Tirando. Sigo tirando. No funciona.' },
          { verb: 'kick', gag: 'kick', j: 'My foot. My poor foot.', es: 'Mi pie. Mi pobre pie.' }
        ],
        success: [
          { act: 'doorPush', door: 'doorB', to: 1820 },
          { j: 'I\'m never living this down.', es: 'Esto no me lo vais a perdonar nunca.', f: 'deadpan' },
          { chat: [['*', 'clip it 💀'], ['*', 'PUSH queen']], gap: .4 }
        ] } },

      /* conserjería: las cámaras */
      { loc: { name: 'office', x: 120, dark: .93, flash: true, cam: { x: 600 } } },
      { act: 'walk', to: 620 },
      { j: 'Security cameras! They\'re still on.', es: '¡Cámaras de seguridad! Siguen encendidas.', f: 'scared' },
      { act: 'zoomMonitor', i: 0, z: 3.4 },
      { j: 'That\'s this room. Last night. Who is that?', es: 'Es esta sala. Anoche. ¿Quién es ese?', f: 'scared' },
      { chat: [['uni_ghost_hunter', 'R. 👀'], ['*', 'he OPENED locker 7'], ['*', 'with a KEY']], gap: .5 },
      { act: 'zoomOut', x: 900 },

      /* T7 · OPEN (taquilla) */
      { turn: {
        id: 'T7', verb: 'open', ctx: 'locker 7 from the CCTV', who: 'Jules', why: 'La grabación muestra a R. abriendo la taquilla 7 y ella no sabe abrirla',
        source: 'clip CAM 03: R. abre la taquilla 7', clip: 'open',
        pre: [
          { act: 'lockerShake' },
          { j: 'Locker seven. I can\'t open it!', es: 'Taquilla siete. ¡No puedo abrirla!', f: 'worried' },
          { chat: [['*', 'he OPENED it on the camera'], ['*', 'OPEN IT'], ['*', 'u have the key!!']], gap: .45 }
        ],
        ask: { t: 'What did he do? I don\'t get it.', es: '¿Qué hizo él? No lo pillo.', f: 'worried' },
        again: { t: 'Chat, the locker!', es: '¡Chat, la taquilla!' },
        models: { A1: 'Open it!', A2: 'Open the locker!', B1: 'Open the locker because you have the key!' },
        ladder: ladder('Open it!', 'Open the locker!', 'Open the locker with the key!', 'Open the locker because you have the key!'),
        objects: ['locker', 'it', 'seven', '7', 'door'],
        help: ['o___ the locker 👀', 'watch the camera: he ___s it', 'just type OPEN THE LOCKER'],
        wrong: [
          { verb: 'close', j: 'It\'s already closed. That\'s the problem.', es: 'Ya está cerrada. Ese es el problema.' },
          { verb: 'kick', j: 'Ow. Locker one, Jules zero.', es: 'Ay. Taquilla uno, Jules cero.' },
          { verb: 'pull', j: 'Pulling… nope. Locked.', es: 'Tirando… nada. Cerrada.' }
        ],
        success: [
          { act: 'lockerOpen' },
          { j: 'A power bank! R., I love you.', es: '¡Una batería externa! R., te quiero.', f: 'happy' },
          { chat: [['*', 'R. is a hero'], ['*', 'POWER BANK 🙏']], gap: .4 }
        ] } },

      /* T8 · TAKE (reciclaje: power bank) */
      { turn: {
        id: 'T8', verb: 'take', ctx: 'power bank in the locker, 9% battery', who: 'La batería y el chat', why: 'Le queda el 9 % y el stream se va a cortar',
        source: 'notificación «Low Battery 9%» + chat «TAKE IT»', clip: 'take',
        pre: [
          { batterySet: 9 },
          { notify: { app: 'Battery', icon: '🔋', from: 'Low Battery', text: '9% battery remaining', color: '#ff3b4a' } },
          { chat: [['*', 'TAKE IT'], ['hydrate_or_die', 'take the power bank bestie'], ['*', '9% 😭 TAKE IT']], gap: .45 }
        ],
        ask: { t: 'But it\'s R.\'s… should I?', es: 'Pero es de R.… ¿debería?', f: 'worried' },
        again: { t: 'Nine percent, chat!', es: '¡Nueve por ciento, chat!' },
        models: { A1: 'Take it!', A2: 'Take the power bank!', B1: 'Take the power bank because your battery is low!' },
        ladder: ladder('Take it!', 'Take the power bank!', 'Take the power bank, now!', 'Take the power bank because your battery is low!'),
        objects: ['power', 'bank', 'it', 'charger', 'battery'],
        help: ['t___ it 🔋', 'you did this with the key', 'just type TAKE THE POWER BANK'],
        wrong: [
          { verb: 'open', j: 'It\'s open. It\'s very open.', es: 'Está abierta. Muy abierta.' },
          { verb: 'eat', j: 'I\'m not eating a battery, chat.', es: 'No me voy a comer una batería, chat.' },
          { verb: 'call', j: 'Call who? There\'s no signal!', es: '¿Llamar a quién? ¡No hay cobertura!' }
        ],
        success: [
          { act: 'takePowerbank' },
          { j: 'Charging. We live. Thank you, R.', es: 'Cargando. Sobrevivimos. Gracias, R.', f: 'happy' },
          { chat: [['*', 'WE LIVE'], ['*', 'battery arc complete']], gap: .4 }
        ] } },

      /* T9 · HIDE (pasos) */
      { mood: 'tense' },
      { turn: {
        id: 'T9', verb: 'hide', ctx: 'footsteps outside the office', who: 'El chat', why: 'Se oyen pasos y una linterna se acerca a la puerta',
        source: 'clip CAM 01: R. se esconde bajo la mesa + chat «HIDE»', clip: 'hide', fast: true,
        pre: [
          { act: 'footsteps', n: 6 },
          { j: '…Chat. Do you hear that?', es: '…Chat. ¿Oís eso?', f: 'scared' },
          { act: 'beamOutside', dur: 1.6, bg: true },
          { act: 'zoomMonitor', i: 1, z: 3.4 },
          { j: 'Look. Last night, he hid. Under the desk.', es: 'Mira. Anoche se escondió. Debajo de la mesa.', f: 'scared' },
          { act: 'zoomOut', x: 760 },
          { chat: [['*', 'HIDE HIDE HIDE'], ['luna.mp3', 'HIDE UNDER THE DESK'], ['*', 'someone is COMING']], gap: .35 },
          { act: 'freezeWave' }
        ],
        ask: { t: 'Someone\'s coming! Maybe I say hi?', es: '¡Viene alguien! ¿Y si saludo?', f: 'scared' },
        again: { t: 'Chat! The footsteps!', es: '¡Chat! ¡Los pasos!' },
        models: { A1: 'Hide!', A2: 'Hide under the desk!', B1: 'Hide under the desk because someone is coming!' },
        ladder: ladder('Hide!', 'Hide under the desk!', 'Hide under the desk, quick!', 'Hide under the desk because someone is coming!'),
        objects: ['desk', 'under', 'table', 'there'],
        help: ['h___ under the desk 👀', 'watch the camera again', 'just type HIDE UNDER THE DESK'],
        wrong: [
          { verb: 'run', j: 'Run? The door is right there!', es: '¿Correr? ¡La puerta está justo ahí!' },
          { verb: 'dance', j: 'Is this REALLY the time?', es: '¿De VERDAD es el momento?' },
          { verb: 'call', j: 'Call who?! No signal!', es: '¿¡Llamar a quién!? ¡Sin cobertura!' }
        ],
        success: [
          { act: 'hideUnderDesk' },
          { chat: [['*', 'don\'t breathe'], ['*', '😶'], ['*', 'shhhhh']], gap: .7, bg: true },
          { act: 'shadowGlass' },
          { clue: { n: 2, icon: '👤', en: 'Someone is in the library', es: 'Hay alguien más en la biblioteca' } },
          { wait: .5 },
          { j: '…Gone. I think.', es: '…Se ha ido. Creo.', f: 'scared' },
          { act: 'standUp', x: 700 }
        ] } },

      /* T10 · TURN ON (reciclaje: pantallas) */
      { turn: {
        id: 'T10', verb: 'turnon', ctx: 'CCTV screens in standby', who: 'Jules', why: 'Quiere ver quién era y las pantallas se han apagado',
        source: 'monitores: PRESS POWER ⏻ + chat «turn on the screens»', clip: 'turnon',
        pre: [
          { act: 'monitorsOff' },
          { j: 'The screens! They went off!', es: '¡Las pantallas! ¡Se han apagado!', f: 'worried' },
          { chat: [['*', 'turn on the screens'], ['*', 'TURN THEM ON'], ['*', 'there\'s a power button ⏻']], gap: .45 }
        ],
        ask: { t: 'I can\'t see the cameras now. Help!', es: 'Ahora no veo las cámaras. ¡Ayuda!', f: 'worried' },
        again: { t: 'Chat? The screens?', es: '¿Chat? ¿Las pantallas?' },
        models: { A1: 'Turn them on!', A2: 'Turn on the screens!', B1: 'Turn on the screens so you can see the cameras!' },
        ladder: ladder('Turn them on!', 'Turn on the screens!', 'Turn on the screens, quick!', 'Turn on the screens so you can see the cameras!'),
        objects: ['screens', 'screen', 'monitors', 'monitor', 'them', 'it', 'cameras', 'computer'],
        help: ['turn o_ the screens 👀', 'it\'s what you did with the flashlight', 'just type TURN ON THE SCREENS'],
        wrong: [
          { match: '\\blights?\\b', gag: 'bigLights', j: 'The big lights?! R. said DON\'T!', es: '¿¡Las luces grandes!? ¡R. dijo que NO!', chat: ['R. SAID DON\'T 😭', 'THE ALARM 💀💀'] },
          { verb: 'look', j: 'I\'m looking! They\'re black!', es: '¡Las estoy mirando! ¡Están negras!' },
          { verb: 'sleep', j: 'Not now, chat. NOT now.', es: 'Ahora no, chat. AHORA NO.' }
        ],
        success: [
          { act: 'monitorsOn' },
          { j: 'Okay. Okay. Who was that?', es: 'Vale. Vale. ¿Quién era?', f: 'worried' }
        ] } },

      /* T11 · LOOK (reciclaje: cámara 4) → GIRO */
      { turn: {
        id: 'T11', verb: 'look', ctx: 'camera 4 on the monitor wall', who: 'El chat', why: 'El chat ve a alguien en la cámara 4',
        source: 'chat: LOOK AT CAM 4', clip: 'look',
        pre: [{ chat: [['*', 'CAM 4 BRO'], ['uni_ghost_hunter', 'LOOK AT CAM 4'], ['*', 'camera 4!!! look!!']], gap: .4 }],
        ask: { t: 'Which one? There are six cameras!', es: '¿Cuál? ¡Hay seis cámaras!', f: 'worried' },
        again: { t: 'Which camera, chat?', es: '¿Qué cámara, chat?' },
        models: { A1: 'Look!', A2: 'Look at camera four!', B1: 'Look at camera four because someone is there!' },
        ladder: ladder('Look!', 'Look at camera four!', 'Look at camera four, now!', 'Look at camera four because someone is there!'),
        objects: ['camera', 'cam', 'four', '4', 'screen', 'monitor', 'it'],
        help: ['l___ at cam 4 👀', 'chat is screaming the number', 'just type LOOK AT CAMERA FOUR'],
        wrong: [
          { verb: 'turnon', j: 'They\'re ON. Look at them.', es: 'Están ENCENDIDAS. Míralas.' },
          { verb: 'hide', j: 'Hiding again? From a TV?', es: '¿Esconderme otra vez? ¿De una tele?' },
          { verb: 'run', j: 'Run where? I need to know!', es: '¿Correr adónde? ¡Necesito saberlo!' }
        ],
        success: [
          { act: 'cam4' },
          { j: 'That\'s… a student. With a backpack.', es: 'Es… un estudiante. Con mochila.', f: 'scared' },
          { chat: [['*', 'the ghost has a BACKPACK 💀'], ['*', 'he looks scared'], ['*', 'HELP sign 😭']], gap: .45 },
          { clue: { n: 3, icon: '🎒', en: 'A student with a backpack', es: 'Es un estudiante con mochila' } },
          { j: 'R. isn\'t a ghost. He\'s locked in too!', es: 'R. no es un fantasma. ¡También está encerrado!', f: 'worried' },
          { j: 'Camera four… the archive. Downstairs.', es: 'Cámara cuatro… el archivo. Abajo.', f: 'determined' },
          { act: 'zoomOut', x: 800 }, { viewers: 500 }
        ] } },

      /* GIRO + persiana */
      { act: 'zoomMonitor', i: 2, z: 3.4 },
      { j: 'And last night he ran. Under that.', es: 'Y anoche corrió. Por debajo de eso.', f: 'scared' },
      { act: 'zoomOut', x: 700 },
      { clock: '02:29' },
      { j: 'It\'s two twenty-nine. Doors lock at two thirty!', es: 'Son las dos y veintinueve. ¡Se cierran a las dos y media!', f: 'scared' },
      { loc: { name: 'hall', x: 280, dark: .94, flash: true, cam: { x: 620 } } }, { mood: 'scared' },
      { act: 'shutterStart', id: 'A', dur: 10, bg: true },

      /* T12 · RUN (persiana A) */
      { turn: {
        id: 'T12', verb: 'run', ctx: 'security shutter closing in the hall', who: 'El chat', why: 'La persiana baja y Jules va andando despacio',
        source: 'clip CAM 02: R. corre bajo la persiana + chat «RUN»', clip: 'run', fast: true,
        pre: [
          { act: 'walkSlow', to: 470 },
          { chat: [['*', 'RUN'], ['*', 'RUN RUN RUN'], ['cereal_at_3am', 'RUUUUN 😭']], gap: .3 }
        ],
        ask: { t: 'Okay, okay, I\'m going! Slowly!', es: '¡Vale, vale, ya voy! ¡Despacito!', f: 'worried' },
        again: { t: 'Chat?! Faster?!', es: '¿¡Chat!? ¿¡Más rápido!?' },
        models: { A1: 'Run!', A2: 'Run under the shutter!', B1: 'Run because the shutter is closing!' },
        ladder: ladder('Run!', 'Run under the shutter!', 'Run under it, fast!', 'Run because the shutter is closing!'),
        objects: ['under', 'door', 'shutter', 'fast', 'now', 'quick', 'it'],
        help: ['r__! 🏃‍♀️', 'he did it on camera 2', 'just type RUN'],
        wrong: [
          { verb: 'walk', j: 'I AM walking!', es: '¡ESTOY andando!', chat: ['FASTER 😭'] },
          { verb: 'hide', j: 'Hide where? There\'s nothing here!', es: '¿Esconderme dónde? ¡Aquí no hay nada!' },
          { verb: 'wait', j: 'Wait?! It\'s CLOSING!', es: '¿¡Esperar!? ¡Se está CERRANDO!' }
        ],
        success: [
          { act: 'runUnder', id: 'A', to: 1140 },
          { j: 'I made it! I actually made it!', es: '¡Lo he conseguido! ¡De verdad!', f: 'laugh' },
          { chat: [['*', 'SHE SLID 😭😭'], ['*', 'olympic stream']], gap: .4 }, { viewers: 300 }
        ] } },

      /* ---------------- PERSECUCIÓN ---------------- */
      { mood: 'chase' }, { drain: 12 },
      { act: 'robotIn', from: 2350, to: 1780, dur: 1.8 },
      { act: 'robotSay', text: 'UNAUTHORIZED PERSON DETECTED.' },
      { chat: [['*', 'IS THAT A ROOMBA WITH A SIREN 💀'], ['*', 'HIDE']], gap: .3 },

      /* T13 · HIDE (robot) */
      { turn: {
        id: 'T13', verb: 'hide', ctx: 'cleaning robot in lockdown mode', who: 'El chat', why: 'Un robot con sirena viene hacia ella',
        source: 'chat «HIDE» + el robot visible', clip: 'hide', fast: true,
        ask: { t: 'A robot?! It\'s coming this way!', es: '¿¡Un robot!? ¡Viene hacia aquí!', f: 'scared' },
        again: { t: 'It\'s coming! Chat!', es: '¡Que viene! ¡Chat!' },
        models: { A1: 'Hide!', A2: 'Hide behind the cart!', B1: 'Hide behind the cart so the robot can\'t see you!' },
        ladder: ladder('Hide!', 'Hide behind the cart!', 'Hide behind the cart, now!', 'Hide behind the cart so the robot can\'t see you!'),
        objects: ['cart', 'behind', 'books', 'there', 'trolley'],
        help: ['h___ behind the cart 👀', 'like the desk, but behind the cart', 'just type HIDE BEHIND THE CART'],
        wrong: [
          { verb: 'run', j: 'It\'s faster than me! Look at it!', es: '¡Es más rápido que yo! ¡Míralo!' },
          { verb: 'call', j: 'Call the robot? Hello, robot?', es: '¿Llamar al robot? ¿Hola, robot?' },
          { verb: 'take', j: 'I took a book. For… defence.', es: 'He cogido un libro. Para… defenderme.' }
        ],
        success: [
          { act: 'hideBehind', x: 1540 },
          { act: 'robotOut', to: 300, dur: 3.2 },
          { j: 'It\'s gone. Stairs. Go go go.', es: 'Se ha ido. Escaleras. Vamos, vamos.', f: 'determined' },
          { act: 'standUp', x: 1700 }, { act: 'walk', to: 1820 }, { act: 'camNow', x: 1900, dur: .6 }
        ] } },

      /* T14 · PUSH (reciclaje: escalera) */
      { turn: {
        id: 'T14', verb: 'push', ctx: 'stairwell door during the chase', who: 'Jules', why: 'El robot puede volver y la puerta no se abre',
        source: 'cartel PUSH + chat', clip: 'push', fast: true,
        pre: [{ act: 'doorPullFail', door: 'doorS', times: 1 }, { chat: [['*', 'PUSH 😭'], ['*', 'SHE PULLED AGAIN']], gap: .3 }],
        ask: { t: 'Stuck! Again! Why are ALL doors like this?', es: '¡Atascada! ¡Otra vez! ¿Por qué TODAS las puertas son así?', f: 'scared' },
        again: { t: 'The robot! The door!', es: '¡El robot! ¡La puerta!' },
        models: { A1: 'Push!', A2: 'Push the door!', B1: 'Push the door because the robot is coming!' },
        ladder: ladder('Push!', 'Push the door!', 'Push the door, hard!', 'Push the door because the robot is coming!'),
        objects: ['door', 'it', 'glass'],
        help: ['p___ 🚪', 'it says it on the door. AGAIN.', 'just type PUSH THE DOOR'],
        wrong: [
          { verb: 'pull', gag: 'pull', j: 'Pulling! Why do I always pull?!', es: '¡Tirando! ¿¡Por qué siempre tiro!?' },
          { verb: 'kick', gag: 'kick', j: 'OW. The door hates me.', es: 'AY. La puerta me odia.' }
        ],
        success: [
          { act: 'doorPush', door: 'doorS', to: 2260 },
          { loc: { name: 'stairs', x: 300, dark: .9, flash: true, cam: { x: 600 } } },
          { act: 'walk', to: 640 }
        ] } },

      /* T15 · TURN ON (reciclaje: modo ahorro) */
      { turn: {
        id: 'T15', verb: 'turnon', ctx: 'flashlight off by low power mode, stairs', who: 'Jules', why: 'El modo ahorro le apaga la linterna en la escalera',
        source: 'notificación «Low Power Mode: flashlight off» + chat', clip: 'turnon', fast: true,
        pre: [
          { act: 'lowPower' },
          { notify: { app: 'Settings', icon: '🔋', from: 'Low Power Mode', text: 'Flashlight turned off to save battery.', color: '#ffb224' } },
          { j: 'No! My flashlight turned off!', es: '¡No! ¡Se me ha apagado la linterna!', f: 'scared' },
          { chat: [['*', 'TURN IT ON'], ['*', 'turn on the flashlight AGAIN']], gap: .3 }
        ],
        ask: { t: 'It\'s so dark. I can\'t see the stairs!', es: 'Está muy oscuro. ¡No veo las escaleras!', f: 'scared' },
        again: { t: 'Light! I need light!', es: '¡Luz! ¡Necesito luz!' },
        models: { A1: 'Turn it on!', A2: 'Turn on the flashlight!', B1: 'Turn on the flashlight because you can\'t see!' },
        ladder: ladder('Turn it on!', 'Turn on the flashlight!', 'Turn on the flashlight, again!', 'Turn on the flashlight because you can\'t see!'),
        objects: ['flashlight', 'light', 'torch', 'phone', 'it'],
        help: ['turn o_ the flashlight 🔦', 'like at the start of the stream', 'just type TURN ON THE FLASHLIGHT'],
        wrong: [
          { verb: 'run', j: 'Run down DARK stairs? No thanks.', es: '¿Bajar corriendo a OSCURAS? No, gracias.' },
          { verb: 'look', j: 'I\'m looking! I see nothing!', es: '¡Estoy mirando! ¡No veo nada!' },
          { verb: 'sleep', j: 'On the stairs?! Chat!', es: '¿¡En las escaleras!? ¡Chat!' }
        ],
        success: [
          { act: 'flashOnWide' },
          { j: 'Light! Okay. Basement.', es: '¡Luz! Vale. Sótano.', f: 'determined' },
          { act: 'walk', to: 1200 },
          { loc: { name: 'basement', x: 120, dark: .95, flash: true, cam: { x: 480 } } },
          { act: 'shutterStart', id: 'B', dur: 9, bg: true },
          { chat: [['*', 'ANOTHER ONE 😭'], ['*', 'RUN']], gap: .3 }
        ] } },

      /* T16 · RUN (reciclaje: persiana B) */
      { turn: {
        id: 'T16', verb: 'run', ctx: 'second shutter in the basement', who: 'El chat', why: 'Otra persiana bajando',
        source: 'chat «RUN RUN» + luz ámbar', clip: 'run', fast: true,
        pre: [{ act: 'walk', to: 340 }],
        ask: { t: 'Another one?! It\'s closing!', es: '¿¡Otra!? ¡Se está cerrando!', f: 'scared' },
        again: { t: 'Chat, quick!', es: '¡Chat, rápido!' },
        models: { A1: 'Run!', A2: 'Run under it!', B1: 'Run under it because it\'s closing!' },
        ladder: ladder('Run!', 'Run under it!', 'Run under it, fast!', 'Run under it because it\'s closing!'),
        objects: ['under', 'it', 'shutter', 'door', 'fast', 'now'],
        help: ['r__ 🏃‍♀️', 'you did this upstairs', 'just type RUN'],
        wrong: [
          { verb: 'walk', j: 'Walking! Fast walking!', es: '¡Andando! ¡Andando rápido!' },
          { verb: 'wait', j: 'WAIT? Chat, no!', es: '¿ESPERAR? ¡Chat, no!' }
        ],
        success: [
          { act: 'runUnder', id: 'B', to: 940 },
          { chat: [['*', 'SPEEDRUN'], ['*', 'she\'s getting good at this']], gap: .35 }
        ] } },

      /* T17 · TAKE (reciclaje: carné) */
      { turn: {
        id: 'T17', verb: 'take', ctx: 'student card on the floor', who: 'Jules', why: 'El carné abre el archivo donde está R.',
        source: 'el carné (texto «RAVI · ARCHIVE ACCESS») + chat «TAKE IT»', clip: 'take',
        pre: [
          { j: 'What\'s that? On the floor.', es: '¿Qué es eso? En el suelo.', f: 'worried' },
          { act: 'cam', x: 1100, y: 650, z: 2.2, dur: .7 },
          { act: 'note', text: 'RAVI SINGH\nSTUDENT · YEAR 1\nARCHIVE ACCESS ✓' },
          { chat: [['*', 'RAVI 👀'], ['*', 'ARCHIVE ACCESS'], ['*', 'TAKE IT']], gap: .35 },
          { clue: { n: 4, icon: '🪪', en: 'A student card: RAVI', es: 'Un carné de estudiante: RAVI' } },
          { act: 'noteAway' }, { act: 'cam', x: 1000, y: 450, z: 1, dur: .6 }
        ],
        ask: { t: 'Ravi. R. is Ravi! It\'s his card!', es: 'Ravi. ¡R. es Ravi! ¡Es su carné!', f: 'scared' },
        again: { t: 'The card, chat?', es: '¿El carné, chat?' },
        models: { A1: 'Take it!', A2: 'Take the card!', B1: 'Take the card because it opens the archive!' },
        ladder: ladder('Take it!', 'Take the card!', 'Take the card, quick!', 'Take the card because it opens the archive!'),
        objects: ['card', 'it', 'id'],
        help: ['t___ the card 💳', 'like the key and the power bank', 'just type TAKE THE CARD'],
        wrong: [
          { verb: 'push', j: 'Pushed it. Still on the floor.', es: 'Lo he empujado. Sigue en el suelo.' },
          { verb: 'eat', j: 'Chat, I\'m not eating a card.', es: 'Chat, no me voy a comer un carné.' },
          { verb: 'call', j: 'Call Ravi? I don\'t have his number!', es: '¿Llamar a Ravi? ¡No tengo su número!' }
        ],
        success: [
          { act: 'takeCard' },
          { act: 'camNow', x: 1450, dur: .8 },
          { j: 'The archive. He\'s in there.', es: 'El archivo. Está ahí dentro.', f: 'determined' }
        ] } },

      /* T18 · OPEN (reciclaje: archivo) */
      { turn: {
        id: 'T18', verb: 'open', ctx: 'archive door with card reader', who: 'Jules', why: 'Ravi está dentro y la puerta está cerrada',
        source: 'lector «TAP CARD TO OPEN» + chat', clip: 'open',
        pre: [
          { act: 'cardFail' },
          { j: 'Ravi? Ravi! It\'s locked.', es: '¿Ravi? ¡Ravi! Está cerrada.', f: 'worried' },
          { chat: [['*', 'OPEN IT WITH THE CARD'], ['*', 'it says TAP CARD TO OPEN'], ['*', 'open the door!!']], gap: .4 }
        ],
        ask: { t: 'What do I do with the card?', es: '¿Qué hago con el carné?', f: 'worried' },
        again: { t: 'Chat, the door!', es: '¡Chat, la puerta!' },
        models: { A1: 'Open it!', A2: 'Open the door!', B1: 'Open the door because Ravi is inside!' },
        ladder: ladder('Open it!', 'Open the door!', 'Open the door with the card!', 'Open the door because Ravi is inside!'),
        objects: ['door', 'it', 'archive', 'card'],
        help: ['o___ the door 👀', 'the reader says it', 'just type OPEN THE DOOR'],
        wrong: [
          { verb: 'push', j: 'Pushing… It\'s a card door, chat.', es: 'Empujando… Es una puerta de tarjeta, chat.' },
          { verb: 'kick', j: 'Ow! Okay. Cards. Use cards.', es: '¡Ay! Vale. Tarjetas. Usar tarjetas.' },
          { verb: 'call', j: 'Call him? Through the DOOR?', es: '¿Llamarle? ¿A través de la PUERTA?' }
        ],
        success: [
          { act: 'cardRead' },
          { loc: { name: 'archive', x: 260, dark: .95, flash: true, cam: { x: 640 } } },
          { j: 'Ravi? Hello? I\'m not a ghost.', es: '¿Ravi? ¿Hola? No soy un fantasma.', f: 'worried' }
        ] } },

      /* T19 · HIDE (reciclaje: archivo, encuentro con Ravi) */
      { turn: {
        id: 'T19', verb: 'hide', ctx: 'robot light under the archive door', who: 'El chat', why: 'La luz del robot pasa por debajo de la puerta',
        source: 'luz roja bajo la puerta + robot «SCANNING» + chat', clip: 'hide', fast: true,
        pre: [
          { act: 'robotUnderDoor' },
          { act: 'robotSay', text: 'SCANNING.' },
          { chat: [['*', 'HIDE AGAIN 😭'], ['*', 'THE ROOMBA IS BACK'], ['*', 'HIDE BEHIND THE SHELF']], gap: .3 }
        ],
        ask: { t: 'The robot! It\'s outside!', es: '¡El robot! ¡Está fuera!', f: 'scared' },
        again: { t: 'Where do I go?!', es: '¿¡Adónde voy!?' },
        models: { A1: 'Hide!', A2: 'Hide behind the shelf!', B1: 'Hide behind the shelf because the robot is outside!' },
        ladder: ladder('Hide!', 'Hide behind the shelf!', 'Hide behind the shelf, now!', 'Hide behind the shelf because the robot is outside!'),
        objects: ['shelf', 'behind', 'books', 'bookshelf', 'there', 'shelves'],
        help: ['h___ behind the shelf 👀', 'third time today lol', 'just type HIDE BEHIND THE SHELF'],
        wrong: [
          { verb: 'open', j: 'Open the door? TO THE ROBOT?', es: '¿Abrir la puerta? ¿¡AL ROBOT!?' },
          { verb: 'run', j: 'Where?! It\'s a tiny room!', es: '¿¡Adónde!? ¡Es una sala diminuta!' },
          { verb: 'dance', j: 'Distract it with dance? Hmm. No.', es: '¿Distraerlo bailando? Mmm. No.' }
        ],
        success: [
          { act: 'hideMeetRavi' },
          { s: 'ravi', t: 'AAAH! Please don\'t hurt me!', es: '¡AAAH! ¡Por favor, no me hagas daño!' },
          { j: 'ME?! I thought YOU were the ghost!', es: '¿¡YO!? ¡Pensaba que TÚ eras el fantasma!', f: 'scared' },
          { chat: [['*', 'THEY WERE SCARED OF EACH OTHER 😭😭'], ['*', 'the ghost has GLASSES']], gap: .45 }, { viewers: 600 },
          { s: 'ravi', t: 'I\'m Ravi. I fell asleep here. My phone died.', es: 'Soy Ravi. Me quedé dormido aquí. Se me murió el móvil.' },
          { solve: { en: 'R. is RAVI — a student, not a ghost', es: 'R. es Ravi: un estudiante, no un fantasma' } },
          { j: 'I\'m Jules. Chat says hi.', es: 'Yo soy Jules. El chat te saluda.', f: 'happy' },
          { chat: [['*', 'HI RAVI 👋'], ['*', 'ravi is our son now']], gap: .4 },
          { s: 'ravi', t: 'There\'s an emergency phone. But I can\'t find it.', es: 'Hay un teléfono de emergencia. Pero no lo encuentro.' }
        ] } },

      /* T20 · LOOK (reciclaje: el teléfono por la ventana) */
      { turn: {
        id: 'T20', verb: 'look', ctx: 'red phone through the door window', who: 'Ravi', why: 'Necesitan el teléfono de emergencia y él no lo encuentra',
        source: 'chat «look at the window» + cartel CALL 4400 visto en el vestíbulo', clip: 'look',
        pre: [{ chat: [['*', 'look at the window!!'], ['*', 'LOOK. THE WINDOW.'], ['*', 'there\'s a red phone outside']], gap: .4 }],
        ask: { who: 'ravi', t: 'Where is it? I really can\'t see it.', es: '¿Dónde está? De verdad que no lo veo.' },
        again: { who: 'ravi', t: 'Your chat sees it? Where?', es: '¿Tu chat lo ve? ¿Dónde?' },
        models: { A1: 'Look!', A2: 'Look at the window!', B1: 'Look at the window because the phone is there!' },
        ladder: ladder('Look!', 'Look at the window!', 'Look at the window, there!', 'Look at the window because the phone is there!'),
        objects: ['window', 'wall', 'door', 'there', 'outside', 'glass'],
        help: ['l___ at the window 👀', 'chat can see it through the glass', 'just type LOOK AT THE WINDOW'],
        wrong: [
          { verb: 'call', j: 'Call 4400? With WHAT? No phone!', es: '¿Llamar al 4400? ¿Con QUÉ? ¡No hay teléfono!' },
          { verb: 'open', j: 'Open what? Tell me where!', es: '¿Abrir qué? ¡Dime dónde!' },
          { verb: 'hide', j: 'We\'re done hiding. Where\'s the phone?', es: 'Se acabó esconderse. ¿Dónde está el teléfono?' }
        ],
        success: [
          { act: 'lookWall' },
          { j: 'There! A red phone. Call 4400.', es: '¡Ahí! Un teléfono rojo. Llamar al 4400.', f: 'determined' },
          { clock: '02:44' },
          { j: 'Ravi, come on! The shutters close soon!', es: '¡Ravi, vamos! ¡Las persianas se cierran ya!', f: 'scared' },
          { act: 'ravi', p: 'crouch', expr: 'scared', x: 1250, face: -1 },
          { s: 'ravi', t: 'I can\'t. I can\'t move. Just go.', es: 'No puedo. No puedo moverme. Vete.' },
          { mood: 'tense' }
        ] } },

      /* ---------------- DECISIÓN ---------------- */
      { choice: {
        id: 'decision', who: 'Jules', why: 'Ravi está bloqueado por el pánico y la última persiana va a cerrarse',
        source: 'Ravi en CAM 04 con el cartel HELP',
        ask: { t: 'Chat… do I help him, or do I run?', es: 'Chat… ¿le ayudo o salgo corriendo?' },
        options: [
          { key: 'help', verb: 'help', match: '\\bhelp', say: 'Help him!' },
          { key: 'run', verb: 'run', match: '\\brun|\\bgo\\b|\\bleave', say: 'Run!' }
        ],
        chatter: ['HELP HIM', 'RUN', 'help him 😭', 'bro just run', 'HELP RAVI', 'no man left behind', 'run and call security'],
        unclear: 'Help him, or run? Chat, PLEASE.'
      } },
      { branch: 'decision',
        help: [
          { act: 'helpUp' },
          { s: 'ravi', t: 'Okay. Okay. Together.', es: 'Vale. Vale. Juntos.' },
          { chat: [['*', 'W JULES'], ['*', 'W MOD'], ['*', 'crying rn']], gap: .4 }, { viewers: 800 },
          { act: 'toBasementEnd', together: true }
        ],
        run: [
          { act: 'goAlone' },
          { s: 'ravi', t: 'Go. Call for help. I\'ll be okay.', es: 'Vete. Pide ayuda. Estaré bien.' },
          { chat: [['*', 'L moral 💀'], ['*', 'W survival'], ['*', 'she left him 😭']], gap: .4 },
          { act: 'toBasementEnd', together: false }
        ] },
      { mood: 'chase' }, { act: 'shutterStart', id: 'C', dur: 9, bg: true },

      /* T21 · RUN (la última persiana) */
      { turn: {
        id: 'T21', verb: 'run', ctx: 'last shutter, to the red phone', who: 'Jules', why: 'La última persiana se cierra entre ella y el teléfono',
        source: 'luz ámbar + persiana bajando', clip: 'run', fast: true,
        pre: [{ chat: [['*', 'THE LAST ONE'], ['*', 'RUN']], gap: .3 }],
        ask: { t: 'The last shutter! It\'s closing!', es: '¡La última persiana! ¡Se está cerrando!', f: 'scared' },
        again: { t: 'Chat! Now!', es: '¡Chat! ¡Ya!' },
        models: { A1: 'Run!', A2: 'Run to the phone!', B1: 'Run to the phone because the shutter is closing!' },
        ladder: ladder('Run!', 'Run to the phone!', 'Run to the phone, fast!', 'Run to the phone because the shutter is closing!'),
        objects: ['phone', 'under', 'it', 'shutter', 'fast', 'now', 'together'],
        help: ['r__!!', 'one last time', 'just type RUN'],
        wrong: [
          { verb: 'walk', j: 'Walking?! NOW?!', es: '¿¡Andando!? ¿¡AHORA!?' },
          { verb: 'hide', j: 'Hide? Now? Chat!', es: '¿Esconderme? ¿Ahora? ¡Chat!' }
        ],
        success: [
          { branch: 'decision', help: [{ act: 'runFinal', together: true }, { s: 'ravi', t: 'We did it! We actually did it!', es: '¡Lo hemos conseguido! ¡De verdad!' }], run: [{ act: 'runFinal', together: false }, { s: 'ravi', t: 'Go! I\'m fine! Call them!', es: '¡Ve! ¡Estoy bien! ¡Llámalos!' }] }
        ] } },

      /* T22 · CALL (4400) */
      { turn: {
        id: 'T22', verb: 'call', ctx: 'emergency phone, internal number 4400', who: 'Jules', why: 'Es la única forma de salir',
        source: 'cartel «IN AN EMERGENCY CALL 4400» (vestíbulo y sótano)', clip: 'call',
        pre: [
          { j: 'The phone! It says call 4400.', es: '¡El teléfono! Pone llamar al 4400.', f: 'determined' },
          { chat: [['*', 'CALL 4400'], ['*', 'CALL SECURITY']], gap: .35 }
        ],
        ask: { t: 'I\'m here. Okay. What do I do?', es: 'Ya estoy. Vale. ¿Qué hago?', f: 'scared' },
        again: { t: 'The number, chat!', es: '¡El número, chat!' },
        models: { A1: 'Call!', A2: 'Call 4400!', B1: 'Call 4400 because you are locked in!' },
        ladder: ladder('Call!', 'Call 4400!', 'Call 4400, now!', 'Call 4400 because you are locked in!'),
        objects: ['4400', 'security', 'help', 'them', 'number', 'four'],
        help: ['c___ 4400 📞', 'read the sign above the phone', 'just type CALL 4400'],
        wrong: [
          { verb: 'run', j: 'I\'m done running! What now?', es: '¡Se acabó correr! ¿Y ahora?' },
          { verb: 'open', j: 'Open the phone? It\'s a phone.', es: '¿Abrir el teléfono? Es un teléfono.' },
          { verb: 'look', j: 'I\'m looking at it. It\'s red.', es: 'Lo estoy mirando. Es rojo.' }
        ],
        success: [
          { act: 'phonePick' },
          { s: 'guard', t: 'Security. What\'s your emergency?', es: 'Seguridad. ¿Cuál es su emergencia?' },
          { j: 'We\'re locked in! The library basement!', es: '¡Estamos encerrados! ¡El sótano de la biblioteca!', f: 'scared' },
          { s: 'guard', t: 'Stay there. We\'re coming. Two minutes.', es: 'Quédese ahí. Vamos. Dos minutos.' },
          { act: 'phoneHang' },
          { chat: [['*', 'SECURITY IS COMING'], ['*', 'WE\'RE SAVED']], gap: .35 },
          { act: 'lightsBack' }, { mood: 'hype' },
          { j: 'The lights! Chat, the LIGHTS!', es: '¡Las luces! ¡Chat, las LUCES!', f: 'laugh' }
        ] } },

      /* T23 · OPEN (reciclaje: seguridad) */
      { turn: {
        id: 'T23', verb: 'open', ctx: 'security knocking at the stair door', who: 'Guardia de seguridad', why: 'El guardia necesita entrar y la puerta está cerrada por dentro',
        source: 'el guardia: «Open the door, please!»', clip: 'open',
        pre: [
          { act: 'knock' },
          { s: 'guard', t: 'Security! Open the door, please!', es: '¡Seguridad! ¡Abra la puerta, por favor!' },
          { chat: [['*', 'OPEN THE DOOR'], ['*', 'u have the key!!'], ['*', 'THE KEY FROM THE DESK']], gap: .35 }
        ],
        ask: { t: 'It\'s locked from this side! What do I do?', es: '¡Está cerrada por este lado! ¿Qué hago?', f: 'worried' },
        again: { t: 'He\'s waiting, chat!', es: '¡Está esperando, chat!' },
        models: { A1: 'Open it!', A2: 'Open the door!', B1: 'Open the door because security is here!' },
        ladder: ladder('Open it!', 'Open the door!', 'Open the door with the key!', 'Open the door because security is here!'),
        objects: ['door', 'it', 'key'],
        help: ['o___ the door 🔑', 'the guard said it', 'just type OPEN THE DOOR'],
        wrong: [
          { verb: 'hide', j: 'Hide from security? Why?!', es: '¿Esconderme de seguridad? ¿¡Por qué!?' },
          { verb: 'push', j: 'It\'s locked! Pushing won\'t work!', es: '¡Está cerrada con llave! ¡Empujar no sirve!' }
        ],
        success: [
          { act: 'openForGuard' },
          { branch: 'decision', help: [{ s: 'guard', t: 'You two okay? Let\'s get you out.', es: '¿Estáis bien los dos? Vamos a sacaros.' }], run: [{ s: 'guard', t: 'You okay? We\'ll get the boy in the archive.', es: '¿Está bien? Sacaremos al chico del archivo.' }] },
          { act: 'relief' },
          { chat: [['*', 'WE SURVIVED'], ['*', 'GG'], ['*', 'W stream']], gap: .4 }, { viewers: 400 },
          { signal: 3 },
          { notify: { app: 'Phone', from: 'Mia 🏠', text: '14 missed calls', color: '#3dff96', icon: '📞' } }
        ] } },

      /* T24 · CALL (reciclaje: Mia) */
      { turn: {
        id: 'T24', verb: 'call', ctx: 'calling the flatmate back, signal returns', who: 'Jules', why: 'Mia la ha llamado 14 veces y está preocupada',
        source: 'notificación «Mia · 14 missed calls» + chat', clip: 'call',
        pre: [
          { j: 'Oh no. Fourteen missed calls. Mia.', es: 'Ay, no. Catorce llamadas perdidas. Mia.', f: 'worried' },
          { chat: [['*', 'CALL MIA'], ['*', 'call her back 😭']], gap: .35 }
        ],
        ask: { t: 'She\'s going to kill me. What do I do?', es: 'Me va a matar. ¿Qué hago?', f: 'worried' },
        again: { t: 'Chat? Mia?', es: '¿Chat? ¿Mia?' },
        models: { A1: 'Call!', A2: 'Call Mia!', B1: 'Call Mia because she is worried!' },
        ladder: ladder('Call!', 'Call Mia!', 'Call Mia back, now!', 'Call Mia because she is worried!'),
        objects: ['mia', 'her', 'back', 'friend', 'flatmate'],
        help: ['c___ Mia 📞', 'like before, but now you have signal', 'just type CALL MIA'],
        wrong: [
          { verb: 'hide', j: 'Hide from Mia? Tempting, honestly.', es: '¿Esconderme de Mia? Tentador, la verdad.' },
          { verb: 'run', j: 'Run? I\'ve run enough tonight!', es: '¿Correr? ¡Ya he corrido bastante esta noche!' },
          { verb: 'sleep', j: 'I wish. Not yet.', es: 'Ojalá. Todavía no.' }
        ],
        success: [
          { act: 'callMia', result: 'ok' },
          { s: 'mia', t: 'JULES! WHERE ARE YOU?!', es: '¡JULES! ¿¡DÓNDE ESTÁS!?' },
          { j: 'Long story. I\'m okay. Chat saved me.', es: 'Es largo. Estoy bien. El chat me salvó.', f: 'laugh' },
          { s: 'mia', t: 'Chat?! Who is chat?!', es: '¿¡El chat!? ¿¡Quién es el chat!?' },
          { act: 'callAway' },
          { chat: [['*', 'we are chat 💅'], ['*', 'mia is so real']], gap: .4 }
        ] } },

      /* ---------------- CHARLA (ya a salvo) ---------------- */
      { shot: 'selfie', expr: 'happy', light: 'day', whip: true }, { mood: 'safe' },
      { branch: 'decision', help: [{ s: 'ravi', t: 'Hi chat. Thanks for… everything.', es: 'Hola, chat. Gracias por… todo.' }], run: [{ s: 'ravi', t: 'Thanks for… leaving me. I\'m kidding. Mostly.', es: 'Gracias por… dejarme. Es broma. Casi.' }, { chat: [['*', '💀💀'], ['*', 'L moral W survival']], gap: .4 }] },
      { talk: {
        id: 'C1', who: 'jules', why: 'Charla personal ya a salvo', ask: 'Okay, real question chat. Would YOU hide or run?', es: 'Vale, pregunta seria, chat. ¿Tú te esconderías o correrías?',
        models: { A1: 'Run!', A2: 'I would run.', B1: 'I would hide because I am slow.' }, opts: ['I would hide.', 'I would run.'],
        replies: [{ match: 'hide', j: 'Hide? Smart. Very Ravi.', es: '¿Esconderte? Listo. Muy Ravi.', chat: ['team hide 🫣'] }, { match: 'run', j: 'Run? Same. My legs hurt now.', es: '¿Correr? Igual. Ahora me duelen las piernas.', chat: ['team run 🏃'] }],
        fallback: 'Honestly? Fair.'
      } },
      { talk: {
        id: 'C2', who: 'jules', why: 'Charla personal', ask: 'Have you ever been locked in somewhere?', es: '¿Alguna vez te has quedado encerrado en algún sitio?',
        models: { A1: 'Yes! A lift!', A2: 'Yes, in a lift.', B1: 'Yes, I was locked in a lift because it broke.' },
        replies: [{ match: '\\byes|yeah|once|elevator|lift|bathroom|toilet|car|room', j: 'No way! That\'s so scary.', es: '¡No me digas! Qué miedo.' }, { match: '\\bno\\b|never|nope', j: 'Lucky. Don\'t try it. Zero stars.', es: 'Qué suerte. No lo pruebes. Cero estrellas.' }],
        opts: ['Yes, in a lift!', 'No, never.'],
        fallback: 'Same energy. I get it.'
      } },
      { talk: {
        id: 'C3', who: 'jules', why: 'Charla personal', ask: 'Last one. Can YOU run fast?', es: 'La última. ¿TÚ puedes correr rápido?',
        models: { A1: 'Yes!', A2: 'Yes, I can run fast.', B1: 'No, I can\'t, because I hate running.' },
        replies: [{ match: "can't|cannot|\\bno\\b|\\bnot\\b", j: 'Me neither. Tonight I could, though.', es: 'Yo tampoco. Aunque esta noche sí pude.' }, { match: '\\byes|\\bcan\\b|fast|yeah', j: 'Okay, athlete. Teach me.', es: 'Vale, atleta. Enséñame.' }],
        opts: ['Yes, I can run fast!', 'No, I can\'t.'],
        fallback: 'Respect.'
      } },
      { j: 'Okay chat, I\'m going home. Thanks, {mod}.', es: 'Vale, chat, me voy a casa. Gracias, {mod}.', f: 'happy' },
      { j: 'Best mod ever. Goodnight!', es: 'El mejor mod del mundo. ¡Buenas noches!', f: 'laugh' },
      { chat: [['*', 'GOODNIGHT'], ['*', 'gn jules'], ['*', 'W MOD'], ['*', 'clip of the year']], gap: .4 },
      { end: true }
    ]
  };
})(typeof window !== 'undefined' ? window : globalThis);
