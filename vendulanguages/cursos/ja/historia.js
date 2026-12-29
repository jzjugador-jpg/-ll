/* ── KAERU: la historia entera del curso de japonés, como datos ──
   UNIDAD 1. LA REGLA: ことだま, el alma de las palabras. Lo que dices en japonés se cumple tal como suena. Decir tu nombre te devuelve a ser tú.
   EL CASO: desapareció el jefe de estación. Sin él nadie da la señal: el tren no sale y el reloj no pasa de las 5:55.
   EL SECRETO: el jefe, cansado, dijo por el altavoz «わたし は かえる», «me voy a casa». かえる también significa «rana». Lleva todo el curso en su silla, con su gorra puesta.
   Pistas honestas: la rana con gorra sale desde la clase 1 · «lo último que dijo fue かえる» (2) · su boleto de vuelta sigue sin usar (3) · la grabación (4). Y el alumno arma かえる = rana con sus manos en la clase 1.
   Una viñeta: [fondo, personaje, cara, japonés, español, extra]. Extra, como en cursos/en/historia.js */
const FIG = {
  dajare: ['Dajare', 'Chiste de dos palabras que suenan igual. En Japón es un deporte.', 'あめ: lluvia y caramelo'], metafora: ['Metáfora', 'Dice que una cosa ES otra.', 'くび を ながく する'], hiperbole: ['Hipérbole', 'Exagera a propósito para que no se olvide.', 'ねこ の て も かりたい'],
  onomatopeya: ['Onomatopeya', 'La palabra suena como lo que pasa.', 'ハクション！'], personificacion: ['Personificación', 'Trata a una cosa como si fuera gente.', 'ごばん さん']
};
const PROLOGO = [{ k: 'escena', b: [
  ['michi', null, '', '', '', { nar: 'Japón, un pueblo entre montañas. Tu tren sale a las 5:56.', fx: 'grillos' }],
  ['eki', null, '', '', '', { nar: 'Son las 5:55. Llevas un buen rato en el andén. Siguen siendo las 5:55.' }],
  ['eki', 'haruko', '', 'こんにちは。', 'Hola.', { nar: 'Te saluda una máquina expendedora. No sabes japonés. Ella no sabe otra cosa.', fx: 'ding' }]
] }];
const HISTORIA = (x, s = {}) => {
  const v = VAR[x], X = x, N = v.t, C = CARTA[v.come];
  return [
  /* ───────────── CLASE 1 ───────────── */
  { id: 1, f: 'eki', amb: 'noche', gente: ['haruko', 'tanuki', 'kiku', 'rana', 'yo', X], pelis: ['ame', 'taiyo', 'llega'], tit: 'だれ です か', sub: 'Decir quién eres y preguntar un nombre', puede: 'Dices quién eres y preguntas un nombre', figs: ['dajare', 'metafora'],
    pista: ['El reloj', 'Son las 5:55 y no avanza. Falta el jefe de estación: nadie da la señal.'], fuera: [], pasos: [
    { k: 'escena', b: [
      ['eki', 'haruko', '', 'ハルコ です。', 'Soy Haruko.', { fx: 'ding', nar: 'Vende té, café y opiniones. Lleva treinta años en este andén.' }],
      ['kanban', null, '', 'いった とおり に なる。', 'Se cumple tal como lo digas.', { voz: 'haruko', nar: 'El letrero de la estación. En Japón dicen que las palabras tienen alma: kotodama.' }],
      ['eki', 'tanuki', '', 'あめ です ね。', 'Lluvia, ¿no?', { nar: 'Ponta es un tanuki, mitad mapache, mitad excusa. Mira el cielo y dice «ame», lluvia.' }],
      ['eki', 'tanuki', 'w', 'ええっ！', '¡¿Eh?!', { nar: '«Ame» también es caramelo. La estación entendió caramelo. Aquí las palabras se cumplen como suenan.', fig: 'dajare', peli: 'ame' }],
      ['eki', 'tanuki', '', 'ポンタ です。', 'Soy Ponta.', { nar: 'Del susto se había vuelto tetera. Decir tu nombre te devuelve a ser tú. Recuérdalo.', fx: 'magia' }] ] },
    { k: 'meta', m: 'etiqueta', cosas: ['coffee', 'key', 'hat'], tx: '«Desu» es el sello del final: pones una cosa delante, sellas, y eso eres. Pruébate tres.' },
    { k: 'cartas', f: 'eki', q: 'haruko', di: ['おなまえ は？', '¿Su nombre?'], meta: 'Contéstale: dile tu nombre.', mano: ['hello', 'watashi', 'name', 'desu'], ok: ['soy:name'], pista: 'Tu nombre y el sello del final. «Yo» se puede decir o no.',
      bien: [['eki', 'haruko', '', 'はじめまして！', '¡Mucho gusto!', { nar: 'Ya eres el pasajero número cinco. Hay cinco asientos. No se puede escoger.', fx: 'sello' }]] },
    { k: 'meta', m: 'foco', items: [['tanuki', 'ポンタ は たぬき です。', 'Ponta es un tanuki.', 'haruko'], ['haruko', 'ハルコ は きかい です。', 'Haruko es una máquina.', 'haruko'], ['kiku', 'キク は ひと です。', 'Kiku es una persona. La única, de momento.', 'haruko']], tx: '«Wa» es un foco de teatro: ilumina de quién vas a hablar. Lo que sigue lo cuenta.' },
    { k: 'meta', m: 'kana', items: [['かぎ', 'key', 'llave'], ['かえる', 'rana', 'rana']], tx: 'En japonés cada dibujito es una sílaba entera. Son piezas: se arman en orden.' },
    { k: 'cartas', f: 'baiten', q: 'kiku', cara: 'w', di: ['かぎ！ かぎ が ない！', '¡La llave! ¡No está la llave!'], meta: 'La oficina del jefe está cerrada con llave. Aquí te conviertes en lo que dices: di que eres lo que hace falta.', mano: ['watashi', 'key', 'coffee', 'hat', 'desu'], ok: ['soy:key'], pista: 'La cosa que abre puertas, y el sello del final.',
      bien: [['jimusho', 'yo_key', '', 'カチッ。', 'Clic.', { voz: 'yo', nar: 'Entras en la cerradura. Es una sensación íntima y con olor a té.', fx: 'cerradura' }], ['jimusho', 'rana', '', 'ケロ。', 'Croac.', { nar: 'La oficina está vacía. Solo hay una rana en la silla, con gorra. Nadie le da importancia.' }]] },
    { k: 'random', de: 1 },
    { k: 'cartas', f: 'eki', q: 'haruko', cara: 'w', di: ['くらい！ くらい です！', '¡Está oscuro! ¡Muy oscuro!'], oscuro: 1, meta: 'Se fue la luz del andén. Di que eres algo que alumbre.', mano: ['watashi', 'key', 'sun', 'desu', 'hello'], ok: ['soy:sun'], pista: '¿Cuál de tus cartas da luz?',
      bien: [['eki', 'yo_sun', '', 'たいよう です。', 'Soy el sol.', { voz: 'yo', peli: 'taiyo', nar: 'Alumbras todo el andén. Haruko, del susto, suelta un pedido que nadie recuerda haber hecho.' }], ['eki', X, '', 'こんにちは。', 'Hola.', { nar: 'Clonc.', peli: 'llega_' + X }], ['eki', 'tanuki', 'w', `${N} です！`, `¡Es ${v.es}!`, { nar: v.lio, fx: 'grito' }]] },
    { k: 'meta', m: 'subida', bt: 'Pegar «ka» al final', hz: 'Toca el botón y mira qué aparece.', items: [['haruko', 'ハルコ です', '¿Eres Haruko?', 'はい。'], ['tanuki', 'たぬき です', '¿Eres un tanuki?', 'いいえ。']], tx: 'Para preguntar no se mueve nada: se pega «ka» al final. Es un signo de interrogación que se oye.' },
    { k: 'meta', m: 'vacio', items: [['who', 'tanuki', 'dango', 'ポンタ です！'], ['what', 'dango', 'tanuki', 'だんご です！']], tx: 'Una pregunta es un hueco. DARE es un asiento vacío: falta una persona. NANI es un plato vacío: falta una cosa.' },
    { k: 'cartas', f: 'eki', q: X, di: ['こんにちは。', 'Hola.'], meta: `De la máquina salió ${v.es}. Pregúntale quién es o cómo se llama.`, mano: ['dare', 'namae', 'nan', 'desu', 'ka', 'coffee'], ok: ['quien', 'nombre'], pista: 'El hueco va donde iría la respuesta: «¿quién? + desu + ka».',
      bien: [['eki', X, '', `${v.nom} です。`, `Soy ${v.nomE}.`]] },
    { k: 'charla', f: 'eki', q: 'tanuki', tx: 'Ahora sin cartas. Ellos hablan y tú contestas.', turnos: [
      { t: 'ポンタ です。 おなまえ は？', es: 'Soy Ponta. ¿Y tu nombre?', r: [['わたし は {N} です。', '', 'わたし は…']], luego: ['はじめまして！', '¡Mucho gusto!'] },
      { q: X, t: 'こんにちは、 ごばん さん。', es: 'Hola, número cinco.', tuyo: `Pregúntale el nombre a ${v.nomE}. Es de buena educación, aunque ya lo sepas.`, r: [['おなまえ は なん です か？'], ['だれ です か？']], luego: [`${v.nom} です。 ばんごはん です。`, `Soy ${v.nomE}. Soy tu cena.`] },
      { t: 'ばんごはん です か？', es: '¿Es tu cena?', r: [['いいえ！'], ['はい。']], luego: ['そう です か。', 'Ah, ya.'] } ] },
    { k: 'escena', b: [
      ['eki', 'haruko', 'w', 'えきちょう は どこ？', '¿Dónde está el jefe de estación?', { nar: 'Sin el jefe nadie da la señal. Sin señal el tren no sale. Y sin tren, el reloj no pasa de las 5:55.', fx: 'uh' }],
      ['baiten', 'kiku', '', 'えきちょう が いません。', 'El jefe no está.', { nar: 'Kiku vende almuerzos en el andén. Le guardó uno al jefe. Lleva tres días guardándoselo.' }],
      ['jimusho', 'rana', '', 'ケロ。', 'Croac.', { nar: 'Solo quedó su gorra. En la cabeza de una rana.' }] ] }
  ], gancho: 'El jefe de estación desapareció y son las 5:55 para siempre.' },

  /* ───────────── CLASE 2 ───────────── */
  { id: 2, f: 'densha', amb: 'calor', gente: ['haruko', 'tanuki', 'kiku', 'rana', 'yo', X, 'kasa', 'tako', 'cactus'], pelis: ['kubi', 'yuki'], tit: 'どこ から', sub: 'Decir de dónde vienes y preguntarlo', puede: 'Dices de dónde vienes y se lo preguntas a otros', figs: ['metafora', 'onomatopeya'],
    pista: ['Lo último que dijo', '«Kaeru»: me voy a casa. Pero nadie lo vio subir al tren.'], fuera: ['haruko'], pasos: [
    { k: 'antes', b: [['f_eki', 'Son las 5:55 y el tren no sale.'], ['s_kanban', 'Aquí las palabras se cumplen como suenan.'], ['f_jimusho', 'Y el jefe de estación desapareció.']] },
    { k: 'escena', b: [
      ['eki', 'kiku', '', 'くび を ながく して まって います。', 'Lo espero con el cuello largo.', { nar: 'En japonés, esperar a alguien con muchas ganas es alargar el cuello. Lo dijo en japonés.', fig: 'metafora', peli: 'kubi' }],
      ['densha', 'tanuki', '', 'でんしゃ が きました！', '¡Llegó el tren!', { nar: 'El tren de las 5:55. Lleva toda la tarde llegando.', fx: 'timbre' }],
      ['densha', 'tanuki', '', 'やま から きました。', 'Vengo del monte.', { nar: 'Lo dice por conversar.' }],
      ['michi', 'tanuki', 'w', 'ええっ！', '¡¿Eh?!', { nar: 'La puerta del tren estaba oyendo. Se abre en el lugar del que dices que vienes.', fx: 'puerta' }] ] },
    { k: 'meta', m: 'hilo', items: [['tanuki', 'やま', 'やま から きました。', 'f_michi'], [X, v.de, `${v.de} から きました。`], ['yo', '{C}', '{C} から きました。', 'p_casad']], tx: 'KARA es una liga pegada detrás del lugar del que saliste. Por lejos que vayas, tira.' },
    { k: 'cartas', f: 'densha', q: 'tanuki', cara: 'w', calor: 1, di: ['あつい！ あつい です！', '¡Calor! ¡Qué calor!'], meta: 'El vagón es un horno. La puerta se abre en el lugar que digas: escoge el que tiene nieve.', mano: ['hokkaido', 'okinawa', 'kyoto', 'kara', 'kimashita', 'desu'], ok: ['soyde:hokkaido', 'eresde:hokkaido'], pista: 'El lugar con nieve, la liga (kara) y «vine» (kimashita).',
      bien: [['p_hokkaido', 'tanuki', 'w', 'ハクション！', '¡Achís!', { nar: 'Entra la nieve. HAKUSHON es como estornuda Japón. Las narices también tienen acento.', fig: 'onomatopeya', peli: 'yuki' }], ['densha', 'tanuki', '', 'ありがとう…', 'Gracias…', { nar: 'Ponta se convierte en bufanda y se abriga con él mismo.' }]] },
    { k: 'random', de: 1 },
    { k: 'meta', m: 'kana', items: [['みず', 'water', 'agua'], ['さかな', 'fish', 'pez']], tx: 'Más piezas. Dos palabras que te van a hacer falta.' },
    { k: 'maletas', tx: 'Tres pasajeros viajan sin boleto. Cada uno vive en un lugar distinto: pregúntales y mándalos a su casa.' },
    { k: 'meta', m: 'vacio', items: [['where', 'p_kyoto', 'haruko', 'きょうと です！']], tx: 'Otro hueco: DOKO es una chincheta sin mapa. Falta un lugar.' },
    { k: 'cartas', f: 'baiten', q: 'kiku', di: ['いらっしゃい！', '¡Adelante!'], meta: 'La señora Kiku lo ve todo desde su puesto. Rompe el hielo: pregúntale de dónde viene.', mano: ['doko', 'dare', 'kara', 'kimashita', 'ka', 'okinawa'], ok: ['donde'], pista: 'El lugar es el hueco: «¿dónde? + kara + kimashita + ka».',
      bien: [['baiten', 'kiku', '', 'ここ です。', 'De aquí.', { nar: 'Nació en este andén, entre dos trenes. Ninguno de los dos se detuvo.' }], ['baiten', 'kiku', '', 'えきちょう は 「かえる」 と いいました。', 'El jefe dijo: «Me voy a casa».', { fx: 'uh', nar: 'Eso fue lo último que oyó. Por el altavoz: «kaeru». Llevaba veinte años sin vacaciones.' }]] },
    { k: 'charla', f: 'baiten', q: 'kiku', tx: 'Kiku te sirve té sin preguntar. Quiere conversar.', turnos: [
      { t: 'どこ から きました か？', es: '¿De dónde viene?', r: [['{C} から きました。', '', '{C} から きました。']], ve: 'p_casad', luego: ['おかえり！', '¡Bienvenido a casa!'], nar: 'Ahí está, a tres pasos. Huele a tu cocina. Pero allá también son las 5:55. Hay que arreglarlo.' },
      { t: 'とうきょう から です か？', es: '¿De Tokio?', r: [['いいえ、 ちがいます。'], ['はい、 そう です。']], luego: ['そう です か。', 'Ah, ya.'] },
      { t: 'ぼうし を みました。', es: 'Vi la gorra del jefe.', tuyo: 'Pregúntale dónde está.', r: [['どこ です か？']], luego: ['あそこ です。 かえる の うえ。', 'Allá. Encima de la rana.'] } ] },
    { k: 'escena', b: [
      ['eki', 'tanuki', 'w', 'わたし じゃ ない です！', '¡Yo no fui!', { nar: 'Un tanuki puede convertirse en cualquier cosa, incluso en jefe de estación. Todos lo miran a él.' }],
      ['jimusho', 'rana', 'w', 'ケロ！ ケロ！', '¡Croac! ¡Croac!', { fx: 'uh', nar: 'En la oficina, la rana intenta alcanzar el silbato. Le quedan cortas las patas.' }] ] }
  ], gancho: 'El jefe dijo que se iba a casa. Pero no tomó ningún tren.' },

  /* ───────────── CLASE 3 ───────────── */
  { id: 3, f: 'baiten', amb: 'cocina', gente: ['haruko', 'tanuki', 'kiku', 'rana', 'yo', X, 'tako', 'kasa'], pelis: ['nekote'], tit: 'なに が いい', sub: 'Pedir y ofrecer con buenos modales', puede: 'Pides con educación y ofreces algo', figs: ['hiperbole', 'personificacion'],
    pista: ['El boleto', 'Su boleto de vuelta sigue sin usar. El jefe nunca salió de la estación.'], fuera: ['haruko', 'kiku'], pasos: [
    { k: 'antes', b: [['f_eki', 'El jefe de estación desapareció.'], ['f_baiten', 'Lo último que dijo fue «kaeru»: me voy a casa.'], ['f_densha', 'Pero nadie lo vio subir al tren.']] },
    { k: 'escena', b: [
      ['eki', 'haruko', '', 'なに が いい です か？', '¿Qué prefiere?', { nar: 'Esa pregunta la hace treinta veces al día. A veces a una bicicleta.', fx: 'ding' }],
      ['baiten', 'tanuki', '', 'だんご！ だんご！ だんご！', '¡Dango! ¡Dango! ¡Dango!', { nar: 'Bolitas de arroz dulce en un palito. Ponta come cuando es sospechoso.' }],
      ['baiten', 'kiku', 'w', 'ねこ の て も かりたい！', '¡Aceptaría hasta la mano de un gato!', { nar: 'En japonés, estar hasta el cuello de trabajo es querer prestada hasta la mano de un gato. Llegan.', fig: 'hiperbole', peli: 'nekote' }],
      ['eki', 'haruko', '', '「ください」 は？', '¿Y el «por favor»?', { nar: 'Tres dango y ningún «por favor». Haruko no traga monedas sin modales.' }] ] },
    { k: 'meta', m: 'garra', cosas: ['ocha', 'dango', 'coffee'], tx: 'La «o» chiquita (を) es el gancho que agarra la cosa. Pero no baja sin moneda, y la moneda es KUDASAI.' },
    { k: 'cartas', f: 'eki', q: 'haruko', di: ['なに が いい です か？', '¿Qué prefiere?'], meta: 'Pide algo de comer o de beber. Con educación, que es una máquina sensible.', mano: ['ocha', 'dango', 'wo', 'kudasai', 'kara', 'desu'], ok: ['quieroP:*'], pista: 'La cosa, el gancho (o) y la moneda (kudasai).',
      bien: r => [['eki', 'haruko', '', 'はい、 どうぞ！', '¡Aquí tiene!', { fx: 'ding', y: [CARTA[r.o].img || r.o], nar: 'DOUZO sirve para dar cosas, ceder el asiento y dejar pasar primero.' }]] },
    { k: 'random', de: 2 },
    { k: 'meta', m: 'kana', items: [['おちゃ', 'ocha', 'té'], ['きっぷ', 'kippu', 'boleto']], tx: 'Hay piezas chiquitas. La ゃ se pega a la anterior: «chi» y «ya» hacen «cha». La っ es un hipo: un silencio cortito.' },
    { k: 'cartas', f: 'baiten', q: X, di: ['…', '…'], meta: `${v.nomE} no ha comido nada. Pregúntale qué prefiere.`, mano: ['nani', 'gaii', 'desu', 'ka', 'doko', 'kudasai'], ok: ['quequieres'], pista: 'Es la pregunta de Haruko: «¿qué? + ga ii + desu + ka».',
      bien: [['baiten', X, '', `${C.t} が いい です。`, `Prefiero ${sinPar(C.es)}.`, { y: [C.img], fx: 'magia', nar: 'Tu cena tiene mejores modales que Ponta.' }]] },
    { k: 'reparto', tx: 'Tres clientes, cuatro cosas en la bandeja y una sola de cada una. Ahora atiendes tú.' },
    { k: 'charla', f: 'eki', q: 'haruko', tx: 'Haruko junta a los sospechosos. Es una máquina: no se puede ir, así que vienen ellos.', turnos: [
      { q: 'haruko', t: 'ポンタ さん、 ぼうし が いい です か？', es: 'Ponta, ¿quieres la gorra?', oye: ['tanuki', 'いいえ！ だんご が いい です。', '¡No! Prefiero dango.'] },
      { q: 'tanuki', t: 'キク さん は？', es: '¿Y usted, Kiku?', oye: ['kiku', 'おちゃ が いい です。', 'Yo prefiero té.'] },
      { q: 'haruko', t: 'ごばん さん、 ぼうし が いい です か？', es: 'Número cinco, ¿quiere la gorra?', r: [['いいえ、 けっこう です。'], ['はい、 ください。']], luego: ['そう です か…', 'Ya veo…'] },
      { q: 'kiku', t: 'なに が いい です か？', es: '¿Qué prefiere?', r: [['コーヒー を ください。'], ['おちゃ を ください。']], luego: ['はい、 どうぞ！', '¡Aquí tiene!'] } ] },
    { k: 'escena', b: [
      ['jimusho', 'haruko', '', 'きっぷ が あります！', '¡Hay un boleto!', { voz: 'haruko', nar: 'Lo grita desde el andén; ve por la ventana. Sobre el escritorio está el boleto de vuelta del jefe. Sin usar.', fx: 'uh', y: ['kippu'] }],
      ['jimusho', 'tanuki', '', 'えきちょう は ここ…？', '¿El jefe está aquí…?', { nar: 'Dijo que se iba a casa. Pero nunca salió de la estación.' }],
      ['jimusho', 'rana', 'w', 'ケロ！ ケロ！ ケロ！', '¡Croac! ¡Croac! ¡Croac!', { nar: 'La rana salta encima del boleto y se señala. Qué raras son las ranas.' }] ] }
  ], gancho: 'Su boleto sigue aquí. El jefe nunca salió de la estación.' },

  /* ───────────── CLASE 4 ───────────── */
  { id: 4, f: 'jimusho', amb: 'misterio', gente: ['haruko', 'tanuki', 'kiku', 'rana', 'jefe', 'yo', X], pelis: ['ekicho'], tit: 'えきちょう は どこ', sub: 'Decir qué hay, dónde está, y usarlo todo', puede: 'Dices qué hay y dónde, y sostienes una conversación básica', figs: ['dajare', 'metafora'],
    pista: ['El caso', 'La rana de la gorra. Estuvo delante de todos desde el primer minuto.'], fuera: ['haruko', 'tanuki', 'kiku', 'rana'], pasos: [
    { k: 'antes', b: [['f_baiten', 'Lo último que dijo el jefe fue «kaeru».'], ['f_jimusho', 'Su boleto sigue sin usar: no salió de aquí.'], ['f_eki', 'Y siguen siendo las 5:55.']] },
    { k: 'escena', b: [
      ['eki', 'haruko', '', 'みなさん、 きいて ください。', 'Escuchen todos, por favor.', { fx: 'timbre', nar: 'Haruko se acuerda de algo. Las máquinas se acuerdan de todo; lo malo es que hay que preguntarles.' }],
      ['jimusho', 'tanuki', '', 'テープ が あります。', 'Hay una cinta.', { nar: 'El altavoz graba todos los anuncios. También el último.', fx: 'uh' }] ] },
    { k: 'revela' },
    { k: 'meta', m: 'genero', per: [['imasu', 'います'], ['arimasu', 'あります']], hz: 'Toca la repisa de cada cosa.', cosas: [
      { t: 'un gato', img: 'neko', g: 'imasu', r: ['ねこ が います。', 'Hay un gato: se mueve solo'], avisa: 'Los gatos se mueven solos. Cuando quieren.' }, { t: 'té', img: 'ocha', g: 'arimasu', r: ['おちゃ が あります。', 'Hay té: no se mueve solo'], avisa: 'El té se queda donde lo dejas.' }, { t: 'una rana', img: 'rana', g: 'imasu', r: ['かえる が います。', 'Hay una rana: se mueve sola'], avisa: 'Las ranas saltan solas.' }, { t: 'una gorra', img: 'gorra', g: 'arimasu', r: ['ぼうし が あります。', 'Hay una gorra: no se mueve sola'], avisa: 'La gorra no se mueve sola. Salvo que alguien esté debajo.' }],
      tx: 'Para decir «hay», dos repisas: IMASU para lo que se mueve solo, ARIMASU para lo que se queda quieto.' },
    { k: 'mano', tx: 'Tres problemas seguidos y solo ocho cartas. La carta que usas no vuelve, así que no gastes de más.', mano: ['desu', 'sun', 'hokkaido', 'kara', 'kimashita', 'wo', 'kudasai', 'water'], retos: [
      { f: 'jimusho', q: 'haruko', cara: 'w', oscuro: 1, di: ['くらい！ また くらい！', '¡Oscuro! ¡Otra vez!'], meta: 'A oscuras no se puede mirar bien a esa rana. Conviértete en algo que alumbre, o pídelo.', ok: ['soy:sun', 'quieroP:sun'], pista: 'Hay dos maneras de conseguir un sol. Una gasta más cartas que la otra.' },
      { f: 'densha', q: 'tanuki', cara: 'w', di: ['あつい！', '¡Qué calor!'], meta: 'El tren quieto se calienta. Abre la puerta en un lugar frío.', ok: ['soyde:hokkaido'], pista: 'La puerta se abre en el lugar del que dices que vienes: el lugar, kara y kimashita.' },
      { f: 'jimusho', q: 'rana', di: ['ケロ…', 'Croac…'], meta: 'La rana se está secando. Pide agua para ella.', ok: ['quieroP:water'], pista: 'La cosa, el gancho y la moneda.' } ] },
    { k: 'cartas', f: 'jimusho', q: 'rana', di: ['ケロ？', '¿Croac?'], meta: 'Se llamó rana sin querer, y no puede decir su nombre. Dilo tú: ponle el foco a la rana y di quién es.', mano: ['kaeru', 'wa', 'ekicho', 'desu', 'kara', 'nekoc'], ok: ['esel:ekicho'], pista: 'La rana, el foco (wa), quién es de verdad y el sello (desu).',
      bien: [['ekinoche', 'jefe', '', 'かえる は えきちょう です。', 'La rana es el jefe de estación.', { voz: 'yo', peli: 'ekicho', fx: 'magia', nar: 'Se estira, se acomoda la gorra y sopla el silbato. 5:56. Por fin anochece.', m: 'dia' }]] },
    { k: 'charla', f: 'ekinoche', q: 'jefe', final: 1, tx: 'El jefe quiere conocer a quien lo encontró. Contesta como tú quieras.', turnos: [
      { t: 'ありがとう！ おなまえ は？', es: '¡Gracias! ¿Su nombre?', r: [['わたし は {N} です。', '', 'わたし は…']], luego: ['はじめまして。', 'Mucho gusto.'] },
      { t: 'どこ から きました か？', es: '¿De dónde viene?', r: [['{C} から きました。', '', '{C} から きました。']], luego: ['とおい です ね。', 'Qué lejos.'] },
      { q: 'haruko', t: `${N} が いい です か？`, es: `¿Se lleva ${v.es}?`, guarda: 'fin', r: [['いいえ、 けっこう です。', '', 0, 'no'], ['はい、 ください。', '', 0, 'si']], luego: ['はい。', 'Muy bien.'] },
      { t: 'なに が いい です か？', es: 'Le debo una. ¿Qué prefiere?', r: [['でんしゃ が いい です。'], ['だんご が いい です。']], luego: ['はい、 どうぞ！', '¡Aquí tiene!'] } ] },
    { k: 'escena', final: 1, b: [
      ['ekinoche', 'jefe', '', 'しゅっぱつ！', '¡Salida!', { nar: 'El tren de las 5:56 sale a las 5:56. El jefe llora un poco. En Japón la puntualidad es un sentimiento.', fx: 'timbre' }],
      ['baiten', 'kiku', '', 'おかえり。', 'Bienvenido a casa.', { nar: 'Le da el almuerzo de hace tres días. Él se lo come sin decir nada. Es un hombre educado.' }],
      ...(s.fin === 'si' ? [['densha', X, '', 'わたし も… かえる！', '¡Yo también… me voy a casa!', { nar: `${v.nomE} se va contigo. O se iba.` }], ['densha', 'rana', 'w', 'ケロ！', '¡Croac!', { fx: 'magia', nar: 'Había que decir «kaerimasu», con educación. Con modales no hay rana. Alguien va a tener que volver.' }]] : [['eki', X, '', 'ここ が いい です。', 'Prefiero aquí.', { fx: 'magia', nar: `${v.nomE} se queda a vivir dentro de Haruko. Dice que está fresquito.` }]]),
      ['eki', 'haruko', '', 'ごばん さん、 きっぷ です。', 'Número cinco, su boleto.', { ticket: 'pagado', fx: 'sello' }],
      ['p_casad', 'jefe', '', 'また ね！', '¡Hasta pronto!', { fx: 'puerta', nar: 'Dices de dónde vienes y la puerta se abre. Afuera ya es de noche. Por fin.' }] ] }
  ], gancho: '' }
  ];
};
/* ── LO INESPERADO: frases absurdas que solo se resuelven si entiendes todas las palabras ── */
const RAROS = {
  1: [['phone', 'こんにちは。 ぼうし です。', 'Hola. Soy un sombrero.', [['yo_hat'], ['yo_icecream'], ['yo_key']]], ['phone', 'たいよう じゃ ない です。 りんご です。', 'No soy el sol. Soy una manzana.', [['yo_apple'], ['yo_sun'], ['yo_coffee']]],
      ['fish', 'こんにちは、 アイス さん。 さかな です。', 'Hola, señor helado. Soy un pez.', [['fish', 'icecream', 'mano'], ['fish', 'hat', 'cabeza'], ['egg', 'icecream', 'mano']]], ['tako', 'かぎ さん、 おなまえ は？', 'Señora llave, ¿su nombre?', [['tako', 'key', 'mano'], ['tako', 'apple', 'mano'], ['egg', 'key', 'mano']]]],
  2: [['tako', 'だんご が いい です。', 'Prefiero dango.', [['tako', 'dango', 'mano'], ['tako', 'coffee', 'mano'], ['cactus', 'dango', 'mano']]], ['fish', 'コーヒー から きました。', 'Vengo del café.', [['coffee', 'fish', 'cabeza'], ['dango', 'fish', 'cabeza'], ['coffee', 'apple', 'cabeza']]],
      ['cactus', 'サボテン です。 アイス が いい です。', 'Soy un cactus. Prefiero helado.', [['cactus', 'icecream', 'mano'], ['cactus', 'water', 'mano'], ['tako', 'coffee', 'mano']]]],
  3: [['cactus', 'おちゃ を ください。 サボテン です。', 'Un té, por favor. Soy un cactus.', [['cactus', 'ocha', 'mano'], ['cactus', 'coffee', 'mano'], ['tako', 'ocha', 'mano']]], ['hat', 'ぼうし です。 ぼうし を ください。', 'Soy un sombrero. Deme un sombrero.', [['hat', 'hat', 'cabeza'], ['hat', 'apple', 'cabeza'], ['coffee', 'hat', 'cabeza']]],
      ['fish', 'みず じゃ ない です。 コーヒー を ください。', 'Agua no. Un café, por favor.', [['fish', 'coffee', 'mano'], ['fish', 'water', 'mano'], ['tako', 'coffee', 'mano']]]]
};
/* ── OBJETOS PERDIDOS: sale uno al azar al terminar cada clase ── */
const PERDIDOS = {
  kasa: ['かさ です。 あめ は どこ です か？', 'Soy un paraguas. ¿Dónde está la lluvia?'], dango: ['だんご です。 たぬき は こわい です。', 'Soy un dango. Los tanukis me dan miedo.'], fish: ['さかな です。 みず を ください。', 'Soy un pez. Agua, por favor.'], egg: ['たまご です。 とり じゃ ない です。', 'Soy un huevo. No soy un pájaro.'],
  banana: ['もしもし？ バナナ です。', '¿Aló? Soy una banana.'], lamp: ['ランプ です。 ねむい です。', 'Soy una lámpara. Tengo sueño.'], mug: ['コーヒー？ また？', '¿Café? ¿Otra vez?'], hat: ['ぼうし です。 あたま は どこ です か？', 'Soy un sombrero. ¿Dónde está la cabeza?']
};
/* después del final: la puerta a lo que sigue */
const SECRETO = [['ekinoche', 'haruko', 'w', 'もしもし？', '¿Aló?', { fx: 'timbre', nar: 'Suena un teléfono dentro de Haruko. Ella no sabía que tenía teléfono. «Le hablamos de las aguas termales. ¿Cuántas personas son… y cuántas tienen sombra?».' }]];
const UNIDADES = [
  { id: 1, ids: [1, 2, 3, 4], pal: 'ja1', img: 'd_ja1', n: 'Kaeru', lugar: 'Una estación rural de Japón', d: 'Presentarte, decir de dónde vienes, pedir y decir qué hay', entrar: 'Bajar al andén', intro: 'Un reloj parado en las 5:55. Un tren que no sale. Un jefe que no aparece.', cerrado: 'Caso cerrado. Ya es de noche.', gancho: 'El jefe de estación desapareció. Dejó la gorra.',
    caso: () => '¿Dónde está el jefe de estación?', papel: () => 'さがして います<br>えきちょう<br>Se busca: jefe de estación', sello: '5:56', sosp: [['tanuki', 'Ponta', 6, 5, -4], ['haruko', 'Haruko', 68, 4, 3], ['kiku', 'Kiku', 5, 58, 3], ['rana', 'Una rana', 69, 58, -3]],
    reglas: [['Lo que dices en japonés se cumple.', 'Tal como suena.'], ['Decir tu nombre', 'te devuelve a ser tú.'], ['Si dos palabras suenan igual', 'la estación escoge la peor.']],
    final: 'El tren sale por ti, {N}', finalTx: 'Llegaste sin saber ni «hola» y encontraste a un hombre que nadie veía. En japonés.', secreto: SECRETO },
  { id: 2, img: 'd_ja2', n: 'La casa del vapor', lugar: 'Unas aguas termales con una huésped de más', d: 'La hora, los números y dónde están las cosas', gancho: 'Hay doce huéspedes y trece pares de sandalias.', clases: ['なんじ です か', 'いくつ', 'どこ です か', 'げんき？'] },
  { id: 3, img: 'd_ja3', n: 'Tokio, piso 0', lugar: 'Una tienda abierta 25 horas', d: 'Comprar, los precios y los gustos', gancho: 'La tienda abre 25 horas. La que sobra es la tuya.', clases: ['いくら です か', 'すき です', 'おおきい、ちいさい', 'おつり'] }
];
/* ── las escenas que se cumplen: [título, sonidos [segundo, cuál]]. Las de VARIAS tienen una versión por pedido ── */
const PELIS = { ame: ['あめ！', [[.4, 'golpes'], [.9, 'golpes'], [1.4, 'ding']]], taiyo: ['たいよう です。', [[.1, 'chispa'], [.9, 'magia'], [.95, 'bien']]], llega: ['こんにちは、 ばんごはん。', [[.3, 'golpes'], [.75, 'retumba']]], kubi: ['くび を ながく して…', [[.3, 'magia'], [1.2, 'grito']]], yuki: ['ほっかいどう から きました。', [[.4, 'puerta'], [.5, 'viento'], [1.2, 'viento']]], nekote: ['ねこ の て も かりたい！', [[.4, 'golpes'], [1, 'magia'], [1.5, 'ding']]], ekicho: ['かえる は えきちょう です。', [[.2, 'magia'], [.8, 'magia'], [1.6, 'timbre'], [1.8, 'bien']]] };
const VARIAS = ['llega'];
const BUSCA = {}, DUENOS = {};
/* los tres colados del tren y los clientes de la bandeja */
const MAL = { f: 'densha', q: ['kasa', 'tako', 'cactus'], l: ['kyoto', 'okinawa', 'hokkaido'], n: { kasa: 'el paraguas', tako: 'el pulpo', cactus: 'el cactus' } };
const REP = { 1: { f: 'baiten', q: ['kasa', 'tanuki', 'tako'], n: ['ocha', 'dango', 'coffee', 'icecream'], es: { kasa: 'el paraguas', tanuki: 'Ponta', tako: 'el pulpo' }, pide([a, b, c]) { const o = (x, y) => { const L = [x, y].sort((i, j) => this.n.indexOf(i) - this.n.indexOf(j)); return [...FR.o(...L), L]; }; return { kasa: [...FR.quiero(a), [a]], tanuki: o(a, b), tako: o(b, c) }; } } };
/* las palabras de cada clase, para repasarlas */
const VOCAB = { 1: ['desu', 'watashi', 'dare', 'ka', 'key', 'sun', 'hat', 'kaeru'], 2: ['kara', 'kimashita', 'doko', 'kyoto', 'hokkaido', 'okinawa', 'water', 'sakana'], 3: ['kudasai', 'nani', 'ocha', 'dango', 'coffee', 'kippu', 'ringo'], 4: ['imasu', 'arimasu', 'ekicho'] };
/* palabra → español, al tocarla en un globo */
const DIC = { 'こんにちは': 'hola', 'は': '«wa»: el foco, de qué se habla', 'が': 'marca quién o qué', 'を': '«o»: el gancho que agarra la cosa', 'に': 'a, en', 'の': 'de (Kiku の = de Kiku)', 'も': 'también, hasta', 'と': 'y; o cierra lo que alguien dijo', 'か': 'hace la pregunta (o «o», entre dos cosas)', 'から': 'desde', 'ね': '¿no?, ¿verdad?', 'です': 'soy, es (con educación)', 'じゃ': 'con «nai»: no es', 'ない': 'no (hay), no es', 'わたし': 'yo', 'おなまえ': 'su nombre', 'だれ': 'quién', 'なに': 'qué', 'なん': 'qué, cuál', 'どこ': 'dónde', 'ここ': 'aquí', 'あそこ': 'allá', 'うえ': 'encima', 'さん': 'señor, señora (por cortesía)', 'みなさん': 'todos ustedes', 'はい': 'sí', 'いいえ': 'no', 'いい': 'bien (が いい: prefiero)', 'そう': 'así', 'ちがいます': 'no es así', 'わかりません': 'no sé', 'けっこう': 'estoy bien así', 'ください': 'por favor, deme', 'どうぞ': 'aquí tiene, adelante', 'ありがとう': 'gracias', 'はじめまして': 'mucho gusto', 'いらっしゃい': 'bienvenido, adelante', 'おかえり': 'bienvenido a casa', 'また': 'otra vez', 'いま': 'ahora', 'ちょっと': 'un poquito (es un «no» educado)', 'います': 'hay (se mueve solo)', 'いません': 'no está', 'あります': 'hay (no se mueve solo)', 'きました': 'vine, llegó', 'みました': 'vi', 'きいて': 'escuchen', 'いった': 'dicho', 'いいました': 'dijo', 'とおり': 'tal como', 'なる': 'se vuelve, se cumple', 'まって': 'esperando', 'して': 'haciendo', 'ながく': 'largo', 'くび': 'cuello', 'かりたい': 'quiero prestado', 'て': 'mano', 'ねこ': 'gato', 'かえる': 'volver a casa. Pero ya armaste esta palabra con sílabas…', 'えきちょう': 'jefe de estación', 'たぬき': 'tanuki, perro mapache', 'きかい': 'máquina', 'ひと': 'persona', 'さかな': 'pez', 'とり': 'pájaro', 'サボテン': 'cactus', 'ぼうし': 'sombrero, gorra', 'かぎ': 'llave', 'かさ': 'paraguas', 'あめ': 'lluvia… o caramelo', 'たいよう': 'sol', 'りんご': 'manzana', 'たまご': 'huevo', 'バナナ': 'banana', 'ランプ': 'lámpara', 'アイス': 'helado', 'コーヒー': 'café', 'コイン': 'moneda', 'おちゃ': 'té', 'みず': 'agua', 'だんご': 'dango, bolitas dulces de arroz', 'おにぎり': 'bola de arroz', 'だるま': 'daruma, el muñeco que siempre se levanta', 'ばんごはん': 'cena', 'きっぷ': 'boleto', 'でんしゃ': 'tren', 'テープ': 'cinta', 'やま': 'monte', 'きょうと': 'Kioto', 'とうきょう': 'Tokio', 'おおさか': 'Osaka', 'おきなわ': 'Okinawa', 'ほっかいどう': 'Hokkaido', 'ごばん': 'número cinco', 'くらい': 'oscuro', 'あつい': 'calor', 'とおい': 'lejos', 'こわい': 'da miedo', 'ねむい': 'tengo sueño', 'あたま': 'cabeza', 'しゅっぱつ': 'salida', 'もしもし': 'aló', 'ハクション': 'achís', 'ケロ': 'croac', 'ケロケロ': 'croac, croac', 'カチッ': 'clic', 'ええっ': '¡¿eh?!', 'え': '¿eh?', 'ハルコ': 'Haruko', 'ポンタ': 'Ponta', 'キク': 'Kiku', 'タマ': 'Tama', 'オム': 'Omu', 'ダル': 'Daru' };
if (typeof module !== 'undefined') module.exports = { HISTORIA, RAROS, PERDIDOS, SECRETO, PROLOGO, VOCAB, DIC, FIG, UNIDADES, BUSCA, DUENOS, MAL, REP, PELIS, VARIAS };
