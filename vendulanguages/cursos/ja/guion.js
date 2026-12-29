/* ── EL GUION DEL JAPONÉS: en qué orden se enseña ──
   Cada clase va en partes. s: los pasos; un número es un paso de cursos/ja/historia.js, y lo demás se explica en js/leccion.js.
   Regla: nada sale en un reto ni en una charla sin haber pasado antes por «aprende». Lo comprueba herramientas/audita.js. */
const GUION = (v, x) => ({
  1: [
    { n: 'Decir quién eres', por: 'Nadie sabe quién eres en este andén. Vas a aprender a presentarte.', s: [0,
      { k: 'aprende', w: [['hello', 'hola', 'Se dice «konnichiwa». Sirve durante todo el día.', ['こんにちは、 ハルコ さん。', 'Hola, Haruko.']], ['desu', 0, 'Se dice «des»: la «u» casi no suena. Cierra la frase, como un sello.', ['ハルコ です。', 'Soy Haruko.']], ['watashi', 'yo', '«Watashi» es yo. El «wa» de detrás avisa: voy a hablar de mí.', ['わたし は ポンタ です。', 'Yo soy Ponta.']], ['はじめまして。', 'mucho gusto', 'Solo se dice la primera vez que ves a alguien.']] },
      { k: 'explica', t: 'El verbo va al final', d: 'En español decimos «yo soy Ponta». En japonés se dice «yo, Ponta soy». Primero la persona, luego el nombre, y «desu» siempre de último.', f: [['わたし は', 'yo', 'p'], ['ポンタ', 'Ponta', 'n'], ['です', 'soy', 'v']], e: [['わたし は ポンタ です。', 'Yo soy Ponta.'], ['ポンタ です。', 'Soy Ponta. (sin «yo» también vale)']], ojo: 'Si ya se sabe que hablas de ti, «watashi wa» sobra. Casi nadie lo repite.' },
      { k: 'practica', r: [['q', '¿Dónde va «desu»?', 'Al final', ['Al principio', 'Donde quieras'], 'Es el sello: se pone cuando la frase ya está escrita.'], ['h', 'ハルコ ___ 。', 'Soy Haruko.', 'です', ['わたし は', 'こんにちは'], '«Desu» es «soy» o «es», y cierra la frase.'], ['o', 'わたし は ハルコ です。', 'Yo soy Haruko.', 'Yo, luego el nombre, y el sello al final.']] },
      2] },
    { n: 'Ser otra cosa', por: 'Aquí te conviertes en lo que dices. Para entrar en la oficina del jefe hace falta una llave.', s: [
      { k: 'aprende', w: [['key', 'llave', 'Se dice «kagi». La «g» suena como en «gato», también delante de «i».', ['かぎ です。', 'Es una llave.']], ['coffee', 'café', 'Se dice «kōhī», del inglés «coffee». La rayita ー alarga la vocal.'], ['hat', 'sombrero, gorra', 'Se dice «bōshi». Recuerda esta: hay una gorra importante.'], ['sun', 'sol', 'Se dice «taiyō».', ['たいよう です。', 'Es el sol.']]] },
      { k: 'explica', t: 'Sin «un» ni «una»', d: 'En japonés no existe «un», «una», «el» ni «la». Dices la cosa y «desu». Ya está.', f: [['かぎ', 'llave', 'n'], ['です', 'soy, es', 'v']], e: [['かぎ です。', 'Soy una llave.'], ['コーヒー です。', 'Es un café.']], ojo: '«Desu» no cambia: vale para «soy», «eres» y «es». Un verbo menos que estudiar.' },
      1,
      { k: 'practica', r: [['h', '___ です。', 'Soy una llave.', 'かぎ', ['コーヒー', 'ぼうし'], '«Kagi» es llave. Delante de «desu» va lo que eres.'], ['h', '___ です。', 'Soy el sol.', 'たいよう', ['かぎ', 'こんにちは'], '«Taiyō» es sol.']] },
      4, 5, 7] },
    { n: 'Preguntar', por: `De la máquina salió ${v.es}. Habrá que preguntarle quién es.`, s: [
      { k: 'aprende', w: [['ka', '¿…?', 'Es un signo de interrogación que se oye. Se pega al final.', ['ポンタ です か？', '¿Eres Ponta?']], ['はい。', 'sí', 'Se dice «hai», cortito.'], ['いいえ。', 'no', 'Se dice «iie», con la primera «i» larga.'], ['たぬき', 'tanuki', 'Un animal parecido a un mapache. Ponta es uno.', 0, 'tanuki'], [v.t, v.es, `Esto fue lo que pediste. Se llama ${v.nomE} y te está mirando.`, 0, x]] },
      { k: 'explica', t: 'Preguntar es añadir «ka»', d: 'No se mueve ninguna palabra. Dices la frase igual y le pegas «ka» al final.', f: [['ポンタ', 'Ponta', 'n'], ['です', 'eres', 'v'], ['か', '¿…?', 'x']], e: [['ポンタ です。', 'Eres Ponta.'], ['ポンタ です か？', '¿Eres Ponta?']] },
      8,
      { k: 'aprende', w: [['dare', '¿quién?', 'Pregunta por una persona.', ['だれ です か？', '¿Quién es?']], ['nani', '¿qué?', 'Pregunta por una cosa.'], ['nan', '¿qué?, ¿cuál?', 'Es «nani» acortado. Delante de «desu» pierde la «i», para que suene mejor.'], ['namae', 'su nombre', '«Namae» es nombre. La «o» de delante es respeto: solo para el nombre de otro, nunca para el tuyo.', ['おなまえ は？', '¿Su nombre?']]] },
      9,
      { k: 'explica', t: 'La pregunta es un hueco', d: 'Pones «quién» o «qué» justo donde iría la respuesta. El resto de la frase se queda igual.', f: [['だれ', '¿quién?', 'q'], ['です', 'es', 'v'], ['か', '¿…?', 'x']], e: [['だれ です か？', '¿Quién es?'], ['おなまえ は なん です か？', '¿Cuál es su nombre?']], ojo: 'Para la gente, «dare». Para las cosas, «nani». Preguntarle «nani» a alguien es llamarlo cosa.' },
      { k: 'practica', r: [['h', '___ です か？', '¿Quién es?', 'だれ', ['なに', 'はい'], 'Falta una persona, así que «dare».'], ['h', 'だれ です ___ ？', '¿Quién es?', 'か', ['は', 'です'], 'Sin «ka» no es pregunta.'], ['o', 'おなまえ は なん です か？', '¿Cuál es su nombre?', 'Su nombre, qué, es, ¿? En ese orden.']] },
      10] },
    { n: 'Tu primera conversación', por: 'Sin cartas. Ponta te habla y tú le contestas.', s: [
      { k: 'aprende', w: [['さん', 'señor, señora', 'Va detrás del nombre de los demás. Es cortesía. Contigo no se usa.', ['ハルコ さん。', 'Señora Haruko.']], ['ごばん', 'número cinco', '«Go» es cinco y «ban» es número. Así te llaman a ti, por tu asiento.', 0, '#5'], ['ばんごはん', 'cena', '«Ban» es noche y «gohan» es comida.', ['ばんごはん です か？', '¿Es la cena?']], ['そう です か。', 'ah, ya veo', 'Se dice para mostrar que escuchas. Lleva «ka», pero no espera respuesta.']] },
      { k: 'practica', r: [['e', 'おなまえ は？', '¿Su nombre?', ['¿Su cena?', 'Mucho gusto'], 0], ['e', 'ばんごはん です か？', '¿Es la cena?', ['¿Es el número cinco?', '¿Quién es?'], 0], ['o', 'わたし は {N} です。', 'Yo soy {N}.', 'Tu nombre va antes del sello.']] },
      11, { k: 'repaso' }, 6, 12] }
  ],
  2: [
    { n: 'Decir de dónde vienes', por: 'La puerta del tren se abre en el lugar que digas. Hay que saber decirlo.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['kara', 'desde, de', 'Va detrás del lugar, no delante: «Kioto desde».', ['きょうと から', 'desde Kioto']], ['kimashita', 'vine, viniste, vino', 'Se dice «kimashita», con la segunda «i» casi muda. No cambia según la persona.', ['やま から きました。', 'Vine del monte.']], ['hokkaido', 'Hokkaido', 'La isla del norte. Ahí cae nieve de verdad.'], ['okinawa', 'Okinawa', 'El sur: playa y calor.'], ['kyoto', 'Kioto', 'La ciudad de los templos.']] },
      { k: 'explica', t: 'El lugar primero, «kara» detrás', d: 'En español «de» va delante: «de Kioto». En japonés va detrás, como una liga pegada al lugar. Y el verbo, de último.', f: [['きょうと', 'Kioto', 'n'], ['から', 'de, desde', 'x'], ['きました', 'vine', 'v']], e: [['きょうと から きました。', 'Vine de Kioto.'], ['おきなわ から きました。', 'Vine de Okinawa.']], ojo: 'Aquí no hace falta «desu»: «kimashita» ya es un verbo y cierra la frase.' },
      2,
      { k: 'practica', r: [['h', 'きょうと ___ きました。', 'Vine de Kioto.', 'から', ['は', 'です'], '«Kara» marca de dónde sales, siempre detrás del lugar.'], ['q', '¿Qué lugar tiene nieve?', 'ほっかいどう', ['おきなわ', 'きょうと'], 'Hokkaido es el norte frío. Okinawa es playa.'], ['o', 'ほっかいどう から きました。', 'Vine de Hokkaido.', 'Lugar, desde, vine.']] },
      3] },
    { n: 'Mandar a cada uno a su casa', por: 'Se colaron tres sin boleto. Pregúntales de dónde son.', s: [
      { k: 'aprende', t: 'Frases para preguntar', w: [['きょうと から です か？', '¿De Kioto?', 'La forma corta de preguntar: lugar, «kara» y «desu ka».'], ['おきなわ じゃ ない です。', 'No es Okinawa.', '«Ja nai» delante de «desu» le da la vuelta a la frase: no es.'], ['きょうと から です ね。', 'De Kioto, ¿verdad?', '«Ne» al final busca que el otro diga que sí.'], ['さようなら！', '¡adiós!', 'Es un adiós serio, de los de tren.']] },
      { k: 'explica', t: 'Decir que no: «ja nai»', d: 'Para negar, cambias el final. «Desu» es «es». «Ja nai desu» es «no es».', f: [['おきなわ', 'Okinawa', 'n'], ['じゃ ない', 'no', 'x'], ['です', 'es', 'v']], e: [['おきなわ です。', 'Es Okinawa.'], ['おきなわ じゃ ない です。', 'No es Okinawa.']] },
      { k: 'practica', r: [['e', 'おきなわ じゃ ない です。', 'No es Okinawa.', ['Es Okinawa.', '¿Es Okinawa?'], 0], ['h', 'きょうと から です ___ ？', '¿De Kioto?', 'か', ['ね', 'から'], '«Ka» pregunta de verdad. «Ne» solo busca un sí.']] },
      6] },
    { n: 'Preguntar «¿de dónde?»', por: 'La señora Kiku lo ve todo desde su puesto. Conviene hablar con ella.', s: [
      { k: 'aprende', w: [['doko', '¿dónde?', 'Pregunta por un lugar.', ['どこ です か？', '¿Dónde es?']], ['ここ', 'aquí', 'Donde estás tú.'], ['あそこ', 'allá', 'Lejos de los dos. Fíjate: «koko», «asoko», «doko» riman a propósito.'], ['いらっしゃい！', '¡bienvenido, adelante!', 'Lo gritan en todas las tiendas. No hay que contestar.']] },
      7,
      { k: 'explica', t: '¿De dónde? = «doko kara»', d: 'Otra vez el hueco: quitas el lugar y pones «doko» en su sitio. Lo demás no se mueve.', f: [['どこ', '¿dónde?', 'q'], ['から', 'desde', 'x'], ['きました', 'viniste', 'v'], ['か', '¿…?', 'x']], e: [['どこ から きました か？', '¿De dónde vino?'], ['きょうと から きました。', 'Vine de Kioto.']] },
      { k: 'practica', r: [['h', '___ から きました か？', '¿De dónde vino?', 'どこ', ['だれ', 'なに'], 'Falta un lugar, así que «doko».'], ['o', 'どこ から きました か？', '¿De dónde vino?', 'Es la respuesta con un hueco delante y «ka» detrás.']] },
      5, 8] },
    { n: 'Conversar con Kiku', por: 'Ella fue la última que oyó al jefe. Tómate el té y escucha.', s: [
      { k: 'aprende', w: [['いいえ、 ちがいます。', 'no, se equivoca', '«Chigaimasu» es «es distinto». Suena más amable que un «no» seco.'], ['はい、 そう です。', 'sí, así es', '«Sō» es «así». Es la manera completa de decir que sí.'], ['とうきょう', 'Tokio', 'Se dice «tōkyō», con las dos «o» largas.', 0, 'p_tokyo'], ['みました', 'vi, vio', 'Termina en «-mashita», como «kimashita». Ese final siempre es pasado.', ['ぼうし を みました。', 'Vi la gorra.']], ['うえ', 'encima', 'La parte de arriba de algo.', ['かえる の うえ。', 'Encima de la rana.']]] },
      { k: 'explica', t: 'El final «-mashita» es pasado', d: 'Cuando un verbo termina en «-mashita», ya pasó. Aprendes un final y entiendes muchos verbos.', f: [['き', 'venir', 'n'], ['ました', 'ya pasó', 'v']], e: [['きました。', 'Vine.'], ['みました。', 'Vi.']] },
      { k: 'practica', r: [['e', 'とうきょう から です か？', '¿De Tokio?', ['¿Dónde es Tokio?', 'Vine de Tokio.'], 0], ['e', 'ぼうし を みました。', 'Vi la gorra.', ['Deme la gorra.', '¿Dónde está la gorra?'], 0], ['q', 'Te preguntan si vienes de Tokio y no es verdad. ¿Qué dices?', 'いいえ、 ちがいます。', ['はい、 そう です。', 'はじめまして。'], '«Chigaimasu»: es distinto, se equivoca.']] },
      9, { k: 'repaso' }, 4, 10] }
  ],
  3: [
    { n: 'Pedir con educación', por: 'Haruko no suelta nada sin un «por favor». Es una máquina con principios.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['ocha', 'té', 'Se dice «ocha». La ゃ chiquita se pega a la de antes: «chi» + «ya» = «cha».'], ['dango', 'dango', 'Bolitas de arroz dulce en un palito.'], ['wo', 'marca lo que pides', 'Se escribe を y suena «o». Va detrás de la cosa y no significa nada sola: la señala.', ['おちゃ を…', 'el té, …']], ['kudasai', 'deme, por favor', 'Trae el «por favor» incluido.', ['おちゃ を ください。', 'Un té, por favor.']]] },
      { k: 'explica', t: 'Pedir: cosa + «o» + «kudasai»', d: 'Tres piezas, siempre en el mismo orden. Cambias la cosa y ya puedes pedir en cualquier tienda de Japón.', f: [['おちゃ', 'té', 'n'], ['を', 'eso quiero', 'x'], ['ください', 'deme, por favor', 'v']], e: [['おちゃ を ください。', 'Un té, por favor.'], ['コーヒー を ください。', 'Un café, por favor.']], ojo: 'La を solo aparece aquí, detrás de la cosa. Si oyes una «o» suelta, busca lo que hay delante.' },
      2,
      { k: 'practica', r: [['h', 'だんご ___ ください。', 'Un dango, por favor.', 'を', ['は', 'から'], 'La を agarra lo que pides.'], ['h', 'おちゃ を ___ 。', 'Un té, por favor.', 'ください', ['です', 'きました'], '«Kudasai» es «deme, por favor».'], ['o', 'コーヒー を ください。', 'Un café, por favor.', 'Cosa, gancho y moneda.']] },
      3] },
    { n: 'Preguntar qué prefiere', por: `${v.nomE} no ha comido nada. Pregúntale qué le provoca.`, s: [
      { k: 'aprende', w: [['gaii', 'prefiero, me va bien', '«Ii» es «bueno». Con «ga» delante: de todo lo que hay, esto.', ['だんご が いい です。', 'Prefiero dango.']], ['なに が いい です か？', '¿qué prefiere?', 'La pregunta de Haruko. La vas a oír en cada tienda.'], ['kippu', 'boleto', 'Se dice «kippu». La っ chiquita es un silencio cortito, como un hipo.']] },
      { k: 'explica', t: 'Pedir y preferir', d: 'Con «kudasai» pides. Con «ga ii desu» dices cuál escoges cuando te dan a elegir.', f: [['だんご', 'dango', 'n'], ['が', 'esto', 'x'], ['いい', 'bueno', 'v'], ['です', 'es', 'v']], e: [['だんご が いい です。', 'Prefiero dango.'], ['なに が いい です か？', '¿Qué prefiere?']], ojo: 'La respuesta copia a la pregunta: quitas «nani», pones la cosa y borras «ka».' },
      { k: 'practica', r: [['h', '___ が いい です か？', '¿Qué prefiere?', 'なに', ['だれ', 'どこ'], 'Falta una cosa, así que «nani».'], ['q', 'Te preguntan: なに が いい です か？ ¿Qué contestas?', 'おちゃ が いい です。', ['きょうと から きました。', 'はじめまして。'], 'Misma frase, con la cosa en lugar de «nani».'], ['o', 'なに が いい です か？', '¿Qué prefiere?', 'El hueco va primero.']] },
      5, 6] },
    { n: 'Atender a los clientes', por: 'Kiku necesita manos. Tres clientes, una bandeja y tú.', s: [
      { k: 'aprende', w: [['icecream', 'helado', 'Se dice «aisu», del inglés «ice».'], ['おちゃ か だんご', 'té o dango', 'Entre dos cosas, «ka» es «o». Al final de la frase, pregunta.'], ['はい、 ください。', 'sí, por favor', 'Para aceptar lo que te ofrecen.'], ['いいえ、 けっこう です。', 'no, gracias', 'Literalmente «así estoy bien». Es el «no» educado.']] },
      { k: 'explica', t: 'Las dos vidas de «ka»', d: 'Mira dónde está. En medio de dos cosas es «o». Al final es una pregunta.', f: [['おちゃ', 'té', 'n'], ['か', 'o', 'x'], ['だんご', 'dango', 'n']], e: [['おちゃ か だんご が いい です。', 'Prefiero té o dango.'], ['おちゃ が いい です か？', '¿Prefiere té?']] },
      { k: 'practica', r: [['e', 'アイス か コーヒー が いい です。', 'Helado o café.', ['¿Prefiere helado?', 'Helado no, café.'], 0], ['q', 'Te ofrecen té y no quieres. ¿Qué dices?', 'いいえ、 けっこう です。', ['はい、 ください。', 'おちゃ を ください。'], '«Kekkō desu»: así estoy bien.']] },
      7] },
    { n: 'El interrogatorio', por: 'Haruko junta a los sospechosos. Escucha quién quiere qué.', s: [
      { k: 'aprende', w: [['キク さん は？', '¿y usted, Kiku?', 'Nombre y «wa» con voz de pregunta: devuelve la misma pregunta a otro.'], ['はい、 どうぞ！', 'aquí tiene', '«Dōzo» se dice al dar algo o al ceder el paso.']] },
      { k: 'practica', r: [['e', 'ぼうし が いい です か？', '¿Quiere la gorra?', ['¿Dónde está la gorra?', 'Deme la gorra.'], 0], ['h', 'ポンタ さん ___ ？', '¿Y usted, Ponta?', 'は', ['を', 'から'], '«Wa» le pone el foco a Ponta: ahora le toca a él.']] },
      8, { k: 'repaso' }, 4, 9] }
  ],
  4: [
    { n: 'La cinta del altavoz', por: 'El último anuncio del jefe quedó grabado. Primero, un repaso rápido.', s: [0, { k: 'calienta' }, 1, 2] },
    { n: 'Decir qué hay', por: 'Hay que revisar la oficina y contar qué hay y quién hay.', s: [
      { k: 'aprende', w: [['imasu', 'hay (algo vivo)', 'Para lo que se mueve solo: gente y animales.', ['ねこ が います。', 'Hay un gato.']], ['arimasu', 'hay (una cosa)', 'Para lo que se queda donde lo dejas.', ['かぎ が あります。', 'Hay una llave.']], ['ga', 'señala lo que hay', 'Va detrás de la cosa o del ser vivo.'], ['nekoc', 'gato', 'Se dice «neko».'], ['kaeru', 'rana', 'La armaste con sílabas en la clase 1. También suena igual que «volver a casa».']] },
      { k: 'explica', t: 'Dos maneras de decir «hay»', d: 'El español dice «hay» para todo. El japonés pregunta antes: ¿se mueve solo? Si es que sí, «imasu». Si no, «arimasu».', f: [['ねこ', 'gato', 'n'], ['が', 'esto', 'x'], ['います', 'hay (vivo)', 'v']], e: [['ねこ が います。', 'Hay un gato.'], ['おちゃ が あります。', 'Hay té.']], ojo: 'Un pez en el mar es «imasu». El mismo pez en tu plato ya es «arimasu».' },
      3,
      { k: 'practica', r: [['h', 'かえる が ___ 。', 'Hay una rana.', 'います', ['あります', 'です'], 'Una rana salta sola: «imasu».'], ['h', 'きっぷ が ___ 。', 'Hay un boleto.', 'あります', ['います', 'きました'], 'Un boleto no se mueve solo: «arimasu».']] }] },
    { n: 'Usarlo todo', por: 'Tres problemas seguidos. Ya tienes todas las piezas para resolverlos.', s: [
      { k: 'aprende', w: [['water', 'agua', 'Se dice «mizu».', ['みず を ください。', 'Agua, por favor.']], ['くらい！', '¡está oscuro!', 'Una sola palabra y ya es una frase.'], ['あつい！', '¡qué calor!', 'Lo mismo: la palabra sola basta.'], ['また', 'otra vez', 'Se dice «mata».', ['また くらい！', '¡Oscuro otra vez!']]] },
      { k: 'explica', t: 'Tus tres herramientas', d: 'Con esto ya has resuelto todo hasta ahora. Fíjate en el final: ahí está el trabajo que hace cada una.', f: [['です', 'ser algo', 'v'], ['から きました', 'venir de un lugar', 'x'], ['を ください', 'pedir algo', 'n']], e: [['たいよう です。', 'Soy el sol.'], ['ほっかいどう から きました。', 'Vine de Hokkaido.'], ['みず を ください。', 'Agua, por favor.']] },
      { k: 'practica', r: [['q', 'Está oscuro. ¿Qué frase te sirve?', 'たいよう です。', ['みず を ください。', 'きょうと から きました。'], 'Si eres el sol, hay luz.'], ['q', 'Hace un calor horrible. ¿Qué frase te sirve?', 'ほっかいどう から きました。', ['コーヒー を ください。', 'かぎ です。'], 'La puerta se abre en Hokkaido, y en Hokkaido hay nieve.']] },
      4] },
    { n: 'Decir quién es', por: 'El jefe no puede decir su nombre. Alguien tiene que decirlo por él.', s: [
      { k: 'aprende', w: [['wa', 'el foco: de quién hablo', 'Se escribe は, pero como foco suena «wa».', ['ポンタ は たぬき です。', 'Ponta es un tanuki.']], ['ekicho', 'jefe de estación', '«Eki» es estación. «Chō» es jefe.', ['えきちょう は どこ です か？', '¿Dónde está el jefe de estación?']]] },
      { k: 'explica', t: 'A es B: «A wa B desu»', d: 'Iluminas a alguien con «wa» y luego dices qué es. Es la primera frase que oíste aquí, ahora con otra persona.', f: [['ポンタ', 'Ponta', 'n'], ['は', 'hablo de él', 'x'], ['たぬき', 'un tanuki', 'n'], ['です', 'es', 'v']], e: [['ポンタ は たぬき です。', 'Ponta es un tanuki.'], ['わたし は {N} です。', 'Yo soy {N}.']] },
      [1, 3],
      { k: 'practica', r: [['h', 'ハルコ ___ きかい です。', 'Haruko es una máquina.', 'は', ['を', 'か'], '«Wa» dice de quién hablas.'], ['o', 'ポンタ は たぬき です。', 'Ponta es un tanuki.', 'De quién hablo, el foco, qué es, y el sello.']] },
      5] },
    { n: 'Hablar con el jefe', por: 'Quiere conocerte. Todo lo que te va a preguntar ya lo sabes contestar.', s: [
      { k: 'aprende', w: [['ありがとう！', '¡gracias!', 'Se dice «arigatō», con la «o» larga.'], ['とおい です ね。', 'qué lejos, ¿no?', '«Tōi» es lejos.'], ['でんしゃ', 'tren', 'Se dice «densha».', ['でんしゃ が きました！', '¡Llegó el tren!']]] },
      { k: 'practica', r: [['q', 'どこ から きました か？', '{C} から きました。', ['わたし は {N} です。', 'おちゃ が いい です。'], 'Preguntan de dónde: contestas con tu país y «kara».'], ['q', 'なに が いい です か？', 'でんしゃ が いい です。', ['はじめまして。', 'はい、 そう です。'], 'Preguntan qué prefieres: contestas con «ga ii desu».']] },
      6, { k: 'repaso' }, 7] }
  ]
});
const CLASES = montaClases(HISTORIA, GUION);
if (typeof module !== 'undefined') module.exports = { GUION, CLASES };
