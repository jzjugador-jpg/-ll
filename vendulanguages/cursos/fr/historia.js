/* ── EL CROISSANT: la historia entera del curso de francés, como datos ──
   UNIDAD 1. LA REGLA: lo que dices en francés se cumple, al pie de la letra. Decir tu nombre te devuelve a ser tú.
   EL CASO: desapareció la luna. En la vitrina de la panadería hay un croissant que brilla y que nadie horneó. Le falta un mordisco.
   EL SECRETO: fue el inspector Escargot, y no lo sabe. Llegó con hambre, miró el cielo y dijo «C'est un croissant». Lleva días investigándose a sí mismo.
   Pistas honestas: el hueco del cielo tiene forma de croissant (clase 1) · alguien con sombrero, muy lento (clase 2) · miles de dientes pequeños (clase 3) · la concha del inspector brilla (clase 4).
   Una viñeta: [fondo, personaje, cara, francés, español, extra]. Extra, como en cursos/en/historia.js */
const FIG = {
  metafora: ['Metáfora', 'Dice que una cosa ES otra.', "J'ai un chat dans la gorge."], simil: ['Símil', 'Dice que se PARECE. En francés lleva COMME.', "C'est comme un four."],
  onomatopeya: ['Onomatopeya', 'La palabra suena como lo que pasa.', 'Atchoum !'], personificacion: ['Personificación', 'Trata a una cosa como si fuera gente.', 'La lune a sommeil.'], hiperbole: ['Hipérbole', 'Exagera a propósito para que no se olvide.', 'Il pleut des cordes !']
};
const PROLOGO = [{ k: 'escena', b: [
  ['rue', null, '', '', '', { nar: 'París, 5:06 de la mañana. El metro no ha abierto y tú no has cenado.', fx: 'grillos' }],
  ['toit', null, '', '', '', { nar: 'Algo raro pasa en el cielo. Pero tienes hambre, y el hambre no mira para arriba.' }],
  ['boulangerie', 'colette', '', 'Bonjour !', '¡Buenos días!', { nar: 'Entras donde hay luz. No sabes francés. Ella no sabe otra cosa.', fx: 'puerta' }]
] }];
const HISTORIA = (x, s = {}) => {
  const v = VAR[x], X = x, N = v.t, meQ = v.come;
  return [
  /* ───────────── CLASE 1 ───────────── */
  { id: 1, f: 'boulangerie', amb: 'noche', gente: ['colette', 'marcel', 'escargot', 'gargola', 'yo', X], pelis: ['chat', 'soleil', 'llega'], tit: 'Tu es qui ?', sub: 'Decir quién eres y preguntar un nombre', puede: 'Dices quién eres y preguntas un nombre', figs: ['metafora', 'personificacion', 'simil'],
    pista: ['El hueco', 'Se fue la luna. En el cielo quedó un hueco con forma de croissant.'], fuera: [], pasos: [
    { k: 'escena', b: [
      ['boulangerie', 'colette', 'w', 'La lumière !', '¡La luz!', { nar: 'Se va la luz justo cuando anota tu pedido. Colette ni parpadea: tiene pan en el horno.', fx: 'chispa' }],
      ['boulangerie', 'colette', '', 'Bonjour. Je suis Colette.', 'Hola. Soy Colette.', { fx: 'ding' }],
      ['enseigne', null, '', "C'est dit, c'est fait.", 'Dicho y hecho.', { voz: 'colette', nar: 'El letrero de la pared. Parece publicidad.' }],
      ['boulangerie', 'marcel', '', "J'ai un chat dans la gorge.", 'Tengo un gato en la garganta.', { nar: 'Marcel es mimo y habla muchísimo. Hoy está ronco. En francés, estar ronco se dice así.', fig: 'metafora' }],
      ['boulangerie', 'marcel', 'w', 'Miaou ?!', '¡¿Miau?!', { nar: 'No era publicidad. Aquí, lo que dices en francés se cumple. Al pie de la letra.', peli: 'chat' }],
      ['boulangerie', 'marcel', '', 'Je suis Marcel.', 'Soy Marcel.', { nar: 'Decir tu nombre te devuelve a ser tú. Recuérdalo. El gato salió por la ventana.', fx: 'magia' }] ] },
    { k: 'meta', m: 'etiqueta', fig: 'simil', cosas: ['coffee', 'key', 'hat'], tx: '«Je suis» es como la etiqueta que te pegas en el pecho: lo que escribas detrás, eso eres. Pruébate tres.' },
    { k: 'cartas', f: 'boulangerie', q: 'colette', di: ['Tu es qui ?', '¿Quién eres?'], meta: 'Contéstale: dile tu nombre.', mano: ['hello', 'suis', 'name'], ok: ['soy:name'], pista: 'Primero la etiqueta (je suis) y luego tu nombre.',
      bien: [['boulangerie', 'colette', '', 'Enchantée !', '¡Encantada!', { nar: 'Ya eres la mesa cinco. No se puede escoger.', fx: 'sello' }]] },
    { k: 'meta', m: 'mudas', fig: 'personificacion', items: [['Paris', 4, 'parí', 'París'], ['chat', 3, 'sha', 'gato'], ['croissant', 7, 'cruasán', 'croissant']], tx: 'En francés, muchas letras del final son fantasmas: se ven, pero no suenan. Tócalas y se van.' },
    { k: 'meta', m: 'genero', fig: 'metafora', cosas: ['hat', 'apple', 'coffee', 'key'], tx: 'En francés cada cosa cuelga de una de dos percheros: UN o UNE. Ya venía así cuando llegaste.' },
    { k: 'cartas', f: 'boulangerie', q: 'colette', cara: 'w', di: ['Le four ! Pas de clé !', '¡El horno! ¡No hay llave!'], meta: 'El pan se quema y el horno está con llave. Aquí te conviertes en lo que dices: di que eres lo que hace falta.', mano: ['suis', 'un', 'une', 'cleb', 'cafeb', 'chapeaub'], ok: ['soy:cleb'], pista: 'Etiqueta, percha y cosa. ¿De qué percha cuelga «clé»?',
      bien: [['boulangerie', 'yo_key', '', 'Clic.', 'Clic.', { voz: 'yo', nar: 'Entras en la cerradura. Es una sensación íntima y con olor a mantequilla.', fx: 'cerradura' }], ['boulangerie', 'colette', '', 'Merci !', '¡Gracias!', { nar: 'Salva cuarenta panes. Hay uno que no recuerda haber metido.', y: ['croissant'] }]] },
    { k: 'random', de: 1 },
    { k: 'cartas', f: 'boulangerie', q: 'colette', cara: 'w', di: ['Pas de lumière ! Allô ? Allô ?', '¡No hay luz! ¿Hola? ¿Hola?'], oscuro: 1, meta: 'Sigue sin haber luz. Di que eres algo que alumbre.', mano: ['suis', 'key', 'sun', 'coffee', 'hello'], ok: ['soy:sun'], pista: '¿Cuál de tus cartas da luz?',
      bien: [['boulangerie', 'yo_sun', '', 'Je suis le soleil.', 'Soy el sol.', { voz: 'yo', peli: 'soleil', nar: 'Alumbras todo el local. Hasta la mesa cinco, que estaba vacía.' }], ['boulangerie', X, '', 'Bonjour.', 'Hola.', { nar: 'Estaba.', peli: 'llega_' + X }], ['boulangerie', 'marcel', 'w', `C'est ${N} !`, `¡Es ${v.es}!`, { nar: v.lio, fx: 'grito' }]] },
    { k: 'meta', m: 'vacio', fig: 'metafora', items: [['who', 'marcel', 'croissant', "C'est Marcel !"], ['what', 'croissant', 'colette', 'Un croissant !']], tx: 'Una pregunta es un hueco. QUI es un asiento vacío: falta una persona. QUOI es un plato vacío: falta una cosa.' },
    { k: 'cartas', f: 'boulangerie', q: X, di: ['Bonjour.', 'Hola.'], meta: `En tu mesa hay ${v.es}. Pregúntale quién es o cómo se llama.`, mano: ['tues', 'qui', 'tappelles', 'comment', 'suis', 'coffee'], ok: ['quien', 'nombre'], pista: 'En francés el hueco va al final: «tú eres… ¿quién?» o «tú te llamas… ¿cómo?».',
      bien: [['boulangerie', X, '', `Je suis ${v.nom}.`, `Soy ${v.nom}.`]] },
    { k: 'charla', f: 'boulangerie', q: 'marcel', tx: 'Ahora sin cartas. Ellos hablan y tú contestas.', turnos: [
      { t: "Je m'appelle Marcel. Tu t'appelles comment ?", es: 'Me llamo Marcel. ¿Cómo te llamas?', r: [["Je m'appelle {N}.", '', "Je m'appelle"]], luego: ['Enchanté !', '¡Encantado!'] },
      { q: X, t: 'Bonjour, table cinq.', es: 'Hola, mesa cinco.', tuyo: `Pregúntale el nombre a ${v.nom}. Es de buena educación, aunque ya lo sepas.`, r: [["Tu t'appelles comment ?"], ['Tu es qui ?']], luego: [`Je suis ${v.nom}. Je suis ton petit déjeuner.`, `Soy ${v.nom}. Soy tu desayuno.`] },
      { t: "C'est ton petit déjeuner ?", es: '¿Es tu desayuno?', r: [['Non !'], ['Oui.']], luego: ['Ah bon.', 'Ah, ya.'] } ] },
    { k: 'escena', b: [
      ['toit', 'gargola', 'w', 'La lune ! Où est la lune ?', '¡La luna! ¿Dónde está la luna?', { nar: 'Grita una gárgola desde el techo. Lleva ochocientos años mirando el mismo cielo.', fx: 'grito' }],
      ['toit', null, '', "Il n'y a pas de lune.", 'No hay luna.', { voz: 'gargola', nar: 'Donde estaba la luna hay un hueco. Un hueco con forma de croissant.', fx: 'uh' }],
      ['vitrine', 'escargot', '', 'Un crime…', 'Un crimen…', { nar: 'Llega el inspector Escargot. Salió de su casa el jueves.', fx: 'pasos' }] ] }
  ], gancho: 'No hay luna. Y en la vitrina hay un croissant que brilla en la oscuridad.' },

  /* ───────────── CLASE 2 ───────────── */
  { id: 2, f: 'metro', amb: 'calor', gente: ['colette', 'marcel', 'escargot', 'gargola', 'yo', X, 'pigeon', 'macaron', 'cactus'], pelis: ['cordes', 'neige'], tit: "Tu viens d'où ?", sub: 'Decir de dónde vienes y preguntarlo', puede: 'Dices de dónde vienes y se lo preguntas a otros', figs: ['hiperbole', 'metafora', 'onomatopeya'],
    pista: ['La testigo', 'La gárgola vio a alguien. Con sombrero. Y muy, muy lento.'], fuera: ['marcel'], pasos: [
    { k: 'antes', b: [['f_boulangerie', 'Entraste a una panadería a las 5:06.'], ['s_enseigne', 'Aquí, lo que dices en francés se cumple.'], ['f_toit', 'Y alguien se llevó la luna.']] },
    { k: 'escena', b: [
      ['metro', 'escargot', '', 'Tout le monde dans le métro !', '¡Todos al metro!', { nar: 'El inspector quiere interrogar a París entero. Con el metro va más rápido. Con cualquier cosa va más rápido.', fx: 'timbre' }],
      ['metro', 'escargot', '', 'Je viens de Lyon.', 'Vengo de Lyon.', { nar: 'Lo dice por conversar.' }],
      ['p_lyon', 'escargot', 'w', 'Lyon ?!', '¡¿Lyon?!', { nar: 'La puerta del metro estaba oyendo. Se abre en el lugar del que dices que vienes.', fx: 'puerta' }],
      ['rue', 'colette', 'w', 'Il pleut des cordes !', '¡Está lloviendo a cántaros!', { nar: 'En español llueven cántaros. En francés llueven cuerdas. Y como lo dijo en francés…', fig: 'hiperbole', peli: 'cordes' }] ] },
    { k: 'meta', m: 'hilo', fig: 'metafora', items: [['escargot', 'Lyon', 'Je viens de Lyon.', 'p_lyon'], [X, v.de, `Je viens de ${v.de}.`], ['yo', '{C}', 'Je viens {C}.', 'p_casam']], tx: 'DE es una liga. Una punta la tienes tú y la otra el lugar del que saliste. Por lejos que vayas, tira.' },
    { k: 'cartas', f: 'metro', q: 'marcel', cara: 'w', calor: 1, di: ["J'ai chaud ! J'ai chaud !", '¡Tengo calor! ¡Tengo calor!'], meta: 'El vagón es un horno. La puerta se abre en el lugar que digas: escoge el que tiene nieve.', mano: ['viens', 'tuviens', 'de', 'chamonix', 'nice', 'lyon'], ok: ['soyde:chamonix', 'eresde:chamonix'], pista: 'Persona que viene, la liga (de) y el lugar con montañas nevadas.',
      bien: [['p_chamonix', 'marcel', 'w', 'Atchoum !', '¡Achís!', { nar: 'Entra la nieve. ATCHOUM es como estornuda Francia. Las narices también tienen acento.', fig: 'onomatopeya', peli: 'neige' }], ['metro', 'marcel', '', 'Merci…', 'Gracias…', { nar: 'Ahora es un mimo congelado. Profesionalmente, mejora.' }]] },
    { k: 'random', de: 1 },
    { k: 'meta', m: 'subida', fig: 'metafora', items: [['escargot', 'Tu viens de Lyon', '¿Vienes de Lyon?', 'Oui.'], ['macaron', 'Tu viens de Nice', '¿Vienes de Niza?', 'Non.']], tx: 'Para preguntar no hay que mover nada: las mismas palabras, cuesta arriba. La voz sube al final.' },
    { k: 'maletas', tx: 'Tres pasajeros viajan sin boleto. Cada uno vive en un lugar distinto: pregúntales y mándalos a su casa.' },
    { k: 'meta', m: 'vacio', fig: 'metafora', items: [['where', 'p_nice', 'colette', 'Nice !']], tx: 'Otro hueco: D’OÙ es una chincheta sin mapa. Falta un lugar.' },
    { k: 'cartas', f: 'toit', q: 'gargola', di: ['Hum. Bonjour.', 'Mmm. Hola.'], meta: 'Gigi, la gárgola, lo ve todo desde arriba. Rompe el hielo: pregúntale de dónde viene.', mano: ['de', 'dou', 'qui', 'tuviens', 'suis', 'nice'], ok: ['donde'], pista: 'El hueco al final: «tú vienes… ¿de dónde?».',
      bien: [['toit', 'gargola', '', 'Je viens de Notre-Dame.', 'Vengo de Notre-Dame.', { nar: 'Se bajó en 1831 a estirar el cuello. No le gustó y volvió a subir.' }], ['toit', 'gargola', '', "J'ai vu quelqu'un. Avec un chapeau.", 'Vi a alguien. Con sombrero.', { fx: 'uh', nar: 'Eso vio debajo de la luna, justo antes de que se fuera.' }]] },
    { k: 'charla', f: 'toit', q: 'gargola', tx: 'Gigi gira el cuello. Suena a obra. Quiere hablar contigo.', turnos: [
      { t: "Et toi ? Tu viens d'où ?", es: '¿Y tú? ¿De dónde vienes?', r: [['Je viens {C}.', '', 'Je viens {C}.']], ve: 'p_casam', luego: ['Bonjour, maison !', '¡Hola, casa!'], nar: 'Ahí está, a tres pasos. Huele a tu cocina. Pero falta la luna también ahí. Hay que arreglarlo.' },
      { t: 'Tu viens de Paris ?', es: '¿Vienes de París?', r: [['Non, je ne viens pas de Paris.'], ['Oui, je viens de Paris !']], luego: ['Ah bon.', 'Ah, ya.'] },
      { t: "Quelqu'un avec un chapeau.", es: 'Alguien con sombrero.', tuyo: 'Pregúntale quién era.', r: [["C'est qui ?"], ["Il vient d'où ?"]], luego: ['Je ne sais pas. Il est très lent.', 'No sé. Es muy lento.'] } ] },
    { k: 'escena', b: [
      ['rue', 'marcel', 'w', "Ce n'est pas moi ! C'est un béret !", '¡No soy yo! ¡Es una boina!', { nar: 'Tiene razón. Una boina no es un sombrero. En Francia eso vale como coartada.' }],
      ['vitrine', 'colette', 'w', 'Le croissant !', '¡El croissant!', { fx: 'uh', nar: 'El croissant que nadie horneó brilla más que antes. Y le falta un mordisco.' }] ] }
  ], gancho: 'Alguien con sombrero, muy lento, estuvo debajo de la luna. Y el croissant tiene un mordisco.' },

  /* ───────────── CLASE 3 ───────────── */
  { id: 3, f: 'boulangerie', amb: 'cocina', gente: ['colette', 'marcel', 'escargot', 'macaron', 'yo', X], pelis: ['pommes'], tit: 'Vous désirez ?', sub: 'Pedir y ofrecer con buenos modales', puede: 'Pides con educación y ofreces algo', figs: ['metafora', 'hiperbole'],
    pista: ['El mordisco', 'Tiene miles de marcas pequeñitas. Quien mordió la luna tiene miles de dientes.'], fuera: ['marcel', 'gargola', 'colette'], pasos: [
    { k: 'antes', b: [['f_toit', 'Se fue la luna.'], ['f_vitrine', 'En la vitrina hay un croissant que brilla, mordido.'], ['f_metro', 'La gárgola vio a alguien con sombrero, muy lento.']] },
    { k: 'escena', b: [
      ['boulangerie', 'colette', '', 'Bonjour ! Vous désirez ?', '¡Buenos días! ¿Qué desea?', { nar: 'Esa pregunta la oíste al llegar y no la entendiste. Ahora sí: ¿qué desea?', fx: 'ding' }],
      ['boulangerie', 'marcel', '', 'Un croissant ! Dix croissants ! Mille croissants !', '¡Un croissant! ¡Diez! ¡Mil croissants!', { nar: 'Marcel come por nervios. Es mimo: los nervios los tiene por dentro.', fig: 'hiperbole' }],
      ['boulangerie', 'colette', 'w', 'Je tombe dans les pommes !', '¡Me caigo en las manzanas!', { nar: 'En francés, desmayarse es caerse en las manzanas. Lo dijo en francés.', peli: 'pommes', fig: 'metafora' }],
      ['boulangerie', 'colette', '', "Et « s'il vous plaît » ?", '¿Y el «por favor»?', { nar: 'Sale de entre las manzanas sin despeinarse. Perdona los mil croissants. No perdona que falte el «por favor».' }] ] },
    { k: 'meta', m: 'garra', fig: 'metafora', cosas: ['coffee', 'croissant', 'hat'], tx: '«Je voudrais» es la garra: agarra lo que quisieras. Pero no baja sin moneda, y la moneda es S’IL VOUS PLAÎT.' },
    { k: 'cartas', f: 'boulangerie', q: 'colette', di: ['Vous désirez ?', '¿Qué desea?'], meta: 'Pide algo de comer o de beber. Con educación, que es Colette.', mano: ['voudrais', 'suis', 'porfavor', 'coffee', 'croissant'], ok: ['quieroP:*'], pista: 'La garra, la cosa y, al final, la moneda.',
      bien: r => [['boulangerie', 'colette', '', 'Voilà ! Très bien.', '¡Aquí tiene! Muy bien.', { fx: 'ding', y: [CARTA[r.o].img || r.o], nar: 'VOILÀ sirve para entregar pan, sacar conejos y terminar discusiones.' }]] },
    { k: 'random', de: 2 },
    { k: 'meta', m: 'genero', fig: 'metafora', per: [['tu', 'TU'], ['vous', 'VOUS']], hz: 'Toca cómo le hablarías a cada quien.', cosas: [
      { t: v.nom, img: X, g: 'tu', r: ['Tu veux un café ?', 'Se ha sentado en tu mesa: TU'], avisa: 'Es tu desayuno. Hay confianza.' }, { t: 'el inspector', img: 'escargot', g: 'vous', r: ['Vous voulez un café ?', 'Lleva sombrero: VOUS'], avisa: 'Es policía y lleva sombrero. Corbata.' }, { t: 'una señora de 800 años', img: 'gargola', g: 'vous', r: ['Vous voulez un café ?', 'No la conoces: VOUS'], avisa: 'A una señora de ochocientos años no se la tutea.' }, { t: 'Marcel', img: 'marcel', g: 'tu', r: ['Tu veux un croissant ?', 'Ya es tu amigo: TU'], avisa: 'Tosió un gato delante de ti. Eso ya es amistad.' }],
      tx: 'TU son las pantuflas: amigos, niños, gatos. VOUS es la corbata: desconocidos y gente con sombrero.' },
    { k: 'cartas', f: 'boulangerie', q: X, di: ['…', '…'], meta: `${v.nom} no ha comido nada. Es tu mesa, así que en pantuflas: pregúntale qué quiere.`, mano: ['tuveux', 'quoi', 'dou', 'voudrais', 'tues', 'porfavor'], ok: ['quequieres'], pista: 'La garra de TÚ y el plato vacío, al final.',
      bien: [['boulangerie', X, '', `Je voudrais ${CARTA[meQ].t}, s'il te plaît.`, `Quisiera ${CARTA[meQ].es}, por favor.`, { y: [CARTA[meQ].img], fx: 'magia', nar: 'Dice «s’il te plaît»: el «por favor» en pantuflas. Tu desayuno tiene mejores modales que Marcel.' }]] },
    { k: 'reparto', tx: 'Tres clientes, cuatro cosas en la bandeja y una sola de cada una. Ahora atiendes tú.' },
    { k: 'charla', f: 'boulangerie', q: 'escargot', tx: 'El inspector junta a los sospechosos. Tarda un rato en llegar a cada uno.', turnos: [
      { q: 'escargot', t: 'Marcel. Vous voulez la lune ?', es: 'Marcel. ¿Usted quiere la luna?', oye: ['marcel', 'Non ! Je voudrais un croissant.', '¡No! Quisiera un croissant.'] },
      { q: 'colette', t: 'Et vous, inspecteur ? Un croissant ?', es: '¿Y usted, inspector? ¿Un croissant?', oye: ['escargot', "Non, merci. J'ai très bien mangé.", 'No, gracias. He comido muy bien.'] },
      { q: 'escargot', t: 'Et vous ? Vous voulez la lune ?', es: '¿Y usted? ¿Quiere la luna?', r: [['Non, merci.'], ["Oui, s'il vous plaît."]], luego: ['Hum… Intéressant.', 'Mmm… Interesante.'] },
      { q: 'colette', t: 'Vous désirez ?', es: '¿Qué desea?', r: [["Un café, s'il vous plaît."], ["Un croissant, s'il vous plaît."]], luego: ['Très bien.', 'Muy bien.'] } ] },
    { k: 'escena', b: [
      ['vitrine', 'escargot', '', 'Des dents. Beaucoup de petites dents.', 'Dientes. Muchos dientes pequeños.', { nar: 'El inspector mira el mordisco con lupa. Cuenta mil, dos mil, y pierde la cuenta.', fx: 'uh' }],
      ['vitrine', 'marcel', '', "Qui a mille dents ?", '¿Quién tiene mil dientes?', { nar: 'Buena pregunta. Un cocodrilo, no. Búscalo si quieres: hay un animal muy pequeño que tiene miles.' }],
      ['rue', 'escargot', '', 'Suivez les miettes !', '¡Sigan las migas!', { nar: 'Las migas brillan. Hacen un caminito que sale de la vitrina y dobla la esquina. El inspector lo sigue. El caminito también lo sigue a él.', fx: 'pasos' }] ] }
  ], gancho: 'Quien mordió la luna tiene miles de dientes pequeños, sombrero y ninguna prisa.' },

  /* ───────────── CLASE 4 ───────────── */
  { id: 4, f: 'boulangerie', amb: 'misterio', gente: ['colette', 'marcel', 'escargot', 'gargola', 'lune', 'yo', X], pelis: ['lune'], tit: "C'est la lune", sub: 'Señalar, nombrar y usarlo todo', puede: 'Señalas y nombras cosas, y sostienes una conversación básica', figs: ['personificacion', 'metafora'],
    pista: ['El culpable', 'El inspector Escargot. Se estaba investigando a sí mismo.'], fuera: ['marcel', 'gargola', 'colette', 'escargot'], pasos: [
    { k: 'antes', b: [['f_vitrine', 'Alguien mordió un croissant que brilla.'], ['f_toit', 'Llevaba sombrero y era muy lento.'], ['f_boulangerie', 'Y tenía miles de dientes pequeños.']] },
    { k: 'escena', b: [
      ['boulangerie', 'escargot', '', "J'arrive !", '¡Ya llego!', { nar: 'El inspector siguió las migas toda la noche. Lo trajeron de vuelta a la panadería.', fx: 'pasos' }],
      ['boulangerie', 'colette', 'w', 'Inspecteur… vous brillez.', 'Inspector… usted brilla.', { fx: 'uh', nar: 'Se va la luz. Todo queda negro, menos una cosa: la concha del inspector. Está llena de migas.' }],
      ['boulangerie', 'escargot', 'w', 'Moi ?!', '¡¿Yo?!', { fx: 'grito', nar: 'Nadie está más sorprendido que él.' }] ] },
    { k: 'revela' },
    { k: 'meta', m: 'telon', fig: 'metafora', cosas: ['hat', 'apple', 'key'], tx: '«C’est» es un dedo que señala: señalas algo, lo nombras, y eso es. Por eso hay que tener cuidado con el dedo.' },
    { k: 'mano', tx: 'Tres problemas seguidos y solo ocho cartas. La carta que usas no vuelve, así que no gastes de más.', mano: ['suis', 'viens', 'de', 'voudrais', 'porfavor', 'sun', 'chamonix', 'coffee'], retos: [
      { f: 'boulangerie', q: 'colette', cara: 'w', oscuro: 1, di: ['La lumière ! Encore !', '¡La luz! ¡Otra vez!'], meta: 'A oscuras no se puede curar a nadie. Conviértete en algo que alumbre, o pídelo.', ok: ['soy:sun', 'quieroP:sun'], pista: 'Hay dos maneras de conseguir un sol. Una gasta más cartas que la otra.' },
      { f: 'metro', q: 'lune', cara: 'w', di: ["J'ai chaud ! Je fonds !", '¡Tengo calor! ¡Me derrito!'], meta: 'El croissant habla, y es de mantequilla. Abre la puerta del metro en un lugar frío.', ok: ['soyde:chamonix'], pista: 'La puerta se abre en el lugar del que dices que vienes: je viens, la liga y el lugar.' },
      { f: 'vitrine', q: 'escargot', di: ['Un café ! Vite !', '¡Un café! ¡Rápido!'], meta: 'El inspector confesó y le bajó la tensión. Pídele un café. Con modales: sigue siendo policía.', ok: ['quieroP:coffee'], pista: 'Garra, cosa y moneda.' } ] },
    { k: 'charla', f: 'toit', q: 'lune', final: 1, tx: 'Suben al techo. El croissant se sienta a tu lado, con frío y con dudas.', turnos: [
      { t: 'Tu es qui ?', es: '¿Quién eres?', r: [['Je suis {N}.', '', 'Je suis']], luego: ['Moi, je ne sais pas.', 'Yo no sé.'] },
      { t: "Tu viens d'où ?", es: '¿De dónde vienes?', r: [['Je viens {C}.', '', 'Je viens {C}.']], luego: ['Je connais. Je passe le soir.', 'Lo conozco. Paso de noche.'] },
      { q: 'colette', t: `Tu veux ${N} ?`, es: `¿Quieres ${v.es}?`, guarda: 'fin', r: [['Non, merci.', '', 0, 'no'], ["Oui, s'il te plaît.", '', 0, 'si']], luego: ['Très bien.', 'Muy bien.'] },
      { t: 'Tu veux quoi ?', es: '¿Qué quieres?', r: [["Je voudrais la lune, s'il te plaît."], ["Je voudrais un café, s'il te plaît."]], luego: ['Moi, je voudrais le ciel.', 'Yo quisiera el cielo.'] } ] },
    { k: 'cartas', f: 'toit', q: 'lune', di: ['Je suis un croissant ?', '¿Soy un croissant?'], meta: 'Alguien la llamó croissant y ella se lo creyó. Señálala y dile lo que es de verdad.', mano: ['cest', 'un', 'croissantb', 'lalune', 'suis', 'viens'], ok: ['esuno:lalune'], pista: 'El dedo que señala (c’est) y su nombre de verdad.',
      bien: [['toitluna', 'lune', '', "C'est la lune.", 'Es la luna.', { voz: 'yo', peli: 'lune', fx: 'magia', nar: 'Sube despacio y se acomoda en su hueco. Le falta un pedacito. Por eso hay noches en que no está entera.', m: 'dia' }]] },
    { k: 'escena', final: 1, b: [
      ['toitluna', 'gargola', '', 'Enfin !', '¡Por fin!', { nar: 'Ochocientos años mirando lo mismo, y la primera noche que falta se da cuenta de que le gustaba.' }],
      ['vitrine', 'escargot', '', 'Je suis désolé…', 'Lo siento…', { nar: 'El inspector se puso a sí mismo una multa. La pagará cuando llegue al banco. En marzo.' }],
      ...(s.fin === 'si' ? [['boulangerie', X, '', 'Je suis bien ici.', 'Aquí estoy bien.', { fx: 'magia', nar: `${v.nom} se queda. Colette ya le está buscando un delantal.` }]] : [['rue', X, '', 'Au revoir, table cinq.', 'Adiós, mesa cinco.', { fx: 'magia', nar: `${v.nom} se va sin rencor. No todos los desayunos son tan educados.` }]]),
      ['boulangerie', 'marcel', '', '…', '…', { nar: 'Marcel, por fin, no dice nada. Es el mejor número de su carrera.' }],
      ['boulangerie', 'colette', '', "Table cinq. C'est payé.", 'Mesa cinco. Está pagado.', { ticket: 'pagado', fx: 'sello' }],
      ['p_casam', 'colette', '', 'Au revoir ! À bientôt !', '¡Adiós! ¡Hasta pronto!', { fx: 'puerta', nar: 'Dices de dónde vienes y la puerta se abre. Afuera hay luna.' }] ] }
  ], gancho: '' }
  ];
};
/* ── LO INESPERADO: frases absurdas que solo se resuelven si entiendes todas las palabras ── */
const RAROS = {
  1: [['phone', 'Bonjour. Je suis un chapeau.', 'Hola. Soy un sombrero.', [['yo_hat'], ['yo_icecream'], ['yo_key']]], ['phone', 'Je ne suis pas le soleil. Je suis une pomme.', 'No soy el sol. Soy una manzana.', [['yo_apple'], ['yo_sun'], ['yo_coffee']]],
      ['fish', 'Bonjour, glace. Je suis un poisson.', 'Hola, helado. Soy un pez.', [['fish', 'icecream', 'mano'], ['fish', 'hat', 'cabeza'], ['egg', 'icecream', 'mano']]], ['macaron', "Tu t'appelles comment, clé ?", '¿Cómo te llamas, llave?', [['macaron', 'key', 'mano'], ['macaron', 'apple', 'mano'], ['egg', 'key', 'mano']]]],
  2: [['macaron', 'Je voudrais un croissant.', 'Quisiera un croissant.', [['macaron', 'croissant', 'mano'], ['macaron', 'coffee', 'mano'], ['cactus', 'croissant', 'mano']]], ['pigeon', 'Tu es un café, pomme ?', '¿Eres un café, manzana?', [['apple', 'coffee', 'mano'], ['apple', 'key', 'mano'], ['macaron', 'coffee', 'mano']]],
      ['fish', 'Je viens du café.', 'Vengo del café.', [['coffee', 'fish', 'cabeza'], ['croissant', 'fish', 'cabeza'], ['coffee', 'apple', 'cabeza']]], ['cactus', 'Tu veux une glace, cactus ?', '¿Quieres un helado, cactus?', [['cactus', 'icecream', 'mano'], ['cactus', 'water', 'mano'], ['macaron', 'coffee', 'mano']]]],
  3: [['cactus', 'Je voudrais un croissant. Et un autre croissant !', 'Quisiera un croissant. ¡Y otro croissant!', [['cactus', 'croissant', 'mano'], ['cactus', 'coffee', 'mano'], ['macaron', 'croissant', 'mano']]], ['hat', "Je voudrais un chapeau, s'il vous plaît.", 'Quisiera un sombrero, por favor.', [['hat', 'hat', 'cabeza'], ['hat', 'apple', 'cabeza'], ['coffee', 'hat', 'cabeza']]],
      ['fish', "Je ne veux pas d'eau. Je voudrais un café.", 'No quiero agua. Quisiera un café.', [['fish', 'coffee', 'mano'], ['fish', 'water', 'mano'], ['macaron', 'coffee', 'mano']]]]
};
/* ── OBJETOS PERDIDOS: sale uno al azar al terminar cada clase ── */
const PERDIDOS = {
  beret: ['Je ne suis pas un chapeau.', 'No soy un sombrero.'], croissant: ["Ce n'est pas la lune. Je suis un vrai croissant.", 'No es la luna. Soy un croissant de verdad.'], fish: ["Tu t'appelles comment ? Je suis monsieur Poisson.", '¿Cómo te llamas? Soy el señor Pez.'], egg: ['Je suis un œuf de Lyon.', 'Soy un huevo de Lyon.'],
  banana: ['Allô ? Oui, je suis une banane.', '¿Aló? Sí, soy una banana.'], lamp: ['Bonjour. Je voudrais dormir.', 'Hola. Quisiera dormir.'], mug: ['Un café ? Encore ?', '¿Un café? ¿Otra vez?'], hat: ["Je suis le chapeau. L'inspecteur vient sans moi.", 'Soy el sombrero. El inspector viene sin mí.']
};
/* después del final: la puerta a lo que sigue */
const SECRETO = [['metro', 'marcel', 'w', 'Le métro ! Il parle !', '¡El metro! ¡Habla!', { fx: 'timbre', nar: 'Primer metro del día. Por el altavoz anuncian una estación que no está en el mapa. Se llama PERSONNE. En francés quiere decir «nadie». Y también «persona».' }]];
const UNIDADES = [
  { id: 1, ids: [1, 2, 3, 4], pal: 'fr1', img: 'd_fr1', n: 'El croissant', lugar: 'Una panadería de París', d: 'Presentarte, decir de dónde vienes, pedir y señalar', entrar: 'Entrar a la panadería', intro: 'Una noche sin luna. Un croissant que brilla. Un inspector que nunca llega.', cerrado: 'Caso cerrado. Hay luna.', gancho: 'Alguien se comió la luna.',
    caso: () => '¿Quién se comió la luna?', papel: () => 'DISPARUE<br>La lune<br>Récompense : un café', sello: 'RETROUVÉE', sosp: [['marcel', 'Marcel', 6, 5, -4], ['gargola', 'Gigi', 68, 4, 3], ['colette', 'Colette', 5, 58, 3], ['escargot', 'Escargot', 69, 58, -3]],
    reglas: [['Lo que dices en francés se cumple.', 'Al pie de la letra.'], ['Decir tu nombre', 'te devuelve a ser tú.'], ['Señalar algo y nombrarlo', 'lo convierte en eso.']],
    final: 'La trajiste tú, {N}', finalTx: 'Llegaste sin saber ni «hola» y le recordaste a la luna quién era. En francés.', secreto: SECRETO },
  { id: 2, img: 'd_fr2', n: 'Personne', lugar: 'Una estación que no está en el mapa', d: 'La hora, los números y dónde están las cosas', gancho: 'La estación se llama Nadie. Y Nadie te espera.', clases: ['Il est quelle heure ?', 'Il y a…', "C'est où ?", 'Ça va ?'] },
  { id: 3, img: 'd_fr3', n: 'El vestido', lugar: 'Una boutique que te prueba a ti', d: 'Comprar, los precios y los gustos', gancho: 'La ropa se prueba a los clientes.', clases: ["C'est combien ?", "J'aime, je n'aime pas", 'Trop grand', 'La facture'] }
];
/* ── las escenas que se cumplen: [título, sonidos [segundo, cuál]]. Las de VARIAS tienen una versión por pedido ── */
const PELIS = { chat: ["J'ai un chat dans la gorge.", [[.4, 'golpes'], [.9, 'magia'], [1.1, 'grito']]], soleil: ['Je suis le soleil.', [[.1, 'chispa'], [.9, 'magia'], [.95, 'bien']]], llega: ['Bonjour, petit déjeuner.', [[.3, 'grito'], [.75, 'retumba']]], cordes: ['Il pleut des cordes !', [[.3, 'viento'], [.9, 'golpes'], [1.5, 'golpes']]], neige: ['Je viens de Chamonix.', [[.4, 'puerta'], [.5, 'viento'], [1.2, 'viento']]], pommes: ['Je tombe dans les pommes !', [[.5, 'golpes'], [1, 'retumba'], [1.7, 'ding']]], lune: ["C'est la lune.", [[.2, 'magia'], [.8, 'magia'], [1.8, 'bien']]] };
const VARIAS = ['llega'];
const BUSCA = {}, DUENOS = {};
/* los tres colados del metro y los clientes de la bandeja */
const MAL = { f: 'metro', q: ['pigeon', 'macaron', 'cactus'], l: ['nice', 'chamonix', 'lyon'], n: { pigeon: 'la paloma', macaron: 'el macaron', cactus: 'el cactus' } };
const REP = { 1: { f: 'boulangerie', q: ['escargot', 'marcel', 'macaron'], n: ['coffee', 'croissant', 'apple', 'icecream'], es: { escargot: 'el inspector', marcel: 'Marcel', macaron: 'el macaron' }, pide([a, b, c]) { const o = (x, y) => { const L = [x, y].sort((i, j) => this.n.indexOf(i) - this.n.indexOf(j)); return [...FR.o(...L), L]; }; return { escargot: [...FR.quiero(a), [a]], marcel: o(a, b), macaron: o(b, c) }; } } };
/* las palabras de cada clase, para repasarlas */
const VOCAB = { 1: ['suis', 'mappelle', 'un', 'une', 'qui', 'key', 'sun', 'hat', 'apple'], 2: ['viens', 'de', 'dou', 'paris', 'lyon', 'nice', 'chamonix'], 3: ['voudrais', 'tuveux', 'porfavor', 'quoi', 'coffee', 'croissant', 'icecream'], 4: ['cest', 'lalune'] };
/* palabra → español, al tocarla en un globo */
const DIC = { 'nice': 'Niza', 'chamonix': 'Chamonix', 'ah': 'ah', bonjour: 'hola, buenos días', "au": 'al / a la (au revoir: adiós)', revoir: 'volver a ver (au revoir: adiós)', bientôt: 'pronto (à bientôt: hasta pronto)', à: 'a', je: 'yo', "j'ai": 'yo tengo', "j'arrive": 'ya llego', tu: 'tú (en pantuflas)', vous: 'usted, ustedes (con corbata)', il: 'él / (en «il pleut»: no es nadie)', suis: 'soy, estoy', es: 'eres', est: 'es, está', "c'est": 'es, esto es', ce: 'esto', "n'est": 'es (con «pas»: no es)', "n'y": 'ahí (il n’y a pas: no hay)', a: 'tiene / hay', ne: 'no (la primera mitad)', pas: 'no (la segunda mitad)', non: 'no', oui: 'sí', qui: 'quién', quoi: 'qué', comment: 'cómo', où: 'dónde', "d'où": 'de dónde', et: 'y', ou: 'o', "m'appelle": 'me llamo', "t'appelles": 'te llamas', viens: 'vengo / vienes', vient: 'viene', de: 'de', du: 'del', des: 'de los / unos', "d'eau": 'de agua', dans: 'en, dentro de', avec: 'con', un: 'un', une: 'una', le: 'el', la: 'la', les: 'los, las', "l'inspecteur": 'el inspector', inspecteur: 'inspector', moi: 'yo, a mí', toi: 'tú, a ti', ton: 'tu', tout: 'todo', monde: 'mundo (tout le monde: todos)', autre: 'otro', encore: 'otra vez', enfin: 'por fin', ici: 'aquí', bien: 'bien', très: 'muy', bon: 'bueno (ah bon: ah, ya)', merci: 'gracias', "s'il": 'si a él (s’il vous plaît: por favor)', plaît: 'gusta (s’il vous plaît: por favor)', te: 'te', voilà: 'aquí tiene, ahí está', enchanté: 'encantado', enchantée: 'encantada', désirez: 'desea', voudrais: 'quisiera', veux: 'quiero / quieres', voulez: 'quiere (usted)', dit: 'dicho', fait: 'hecho', payé: 'pagado', lumière: 'luz', four: 'horno', clé: 'llave', soleil: 'sol', lune: 'luna', ciel: 'cielo', croissant: 'croissant / creciente (la luna también es «croissant»)', croissants: 'croissants', café: 'café', pomme: 'manzana', pommes: 'manzanas', glace: 'helado', chapeau: 'sombrero', béret: 'boina', baguette: 'barra de pan', fromage: 'queso', caniche: 'caniche', livre: 'libro', poisson: 'pez', œuf: 'huevo', banane: 'banana', chat: 'gato', gorge: 'garganta', cactus: 'cactus', petit: 'pequeño', petites: 'pequeñas', déjeuner: 'almuerzo (petit déjeuner: desayuno)', table: 'mesa', cinq: 'cinco', dix: 'diez', mille: 'mil', maison: 'casa', métro: 'metro', crime: 'crimen', dents: 'dientes', beaucoup: 'muchos', miettes: 'migas', suivez: 'sigan', vu: 'visto', "quelqu'un": 'alguien', chaud: 'calor', fonds: 'me derrito', pleut: 'llueve', cordes: 'cuerdas', tombe: 'caigo', vite: 'rápido', lent: 'lento', sais: 'sé', connais: 'conozco', passe: 'paso', soir: 'noche, al caer el sol', désolé: 'lo siento', brillez: 'brilla (usted)', intéressant: 'interesante', mangé: 'comido', vrai: 'de verdad', monsieur: 'señor', dormir: 'dormir', parle: 'habla', sans: 'sin', allô: 'aló', atchoum: 'achís', miaou: 'miau', clic: 'clic', hum: 'mmm' };
if (typeof module !== 'undefined') module.exports = { HISTORIA, RAROS, PERDIDOS, SECRETO, PROLOGO, VOCAB, DIC, FIG, UNIDADES, BUSCA, DUENOS, MAL, REP, PELIS, VARIAS };
