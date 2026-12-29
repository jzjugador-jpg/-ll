/* ── EL GUION DEL FRANCÉS: en qué orden se enseña ── (cómo se escribe: cursos/ja/guion.js y js/leccion.js) */
const GUION = (v, x) => ({
  1: [
    { n: 'Decir quién eres', por: 'Colette no te conoce. Preséntate.', s: [0,
      { k: 'aprende', w: [['hello', 'hola, buenos días', 'Se dice «bonyúr». En Francia se saluda siempre antes de pedir nada.', ['Bonjour, Colette.', 'Hola, Colette.']], ['suis', 'yo soy', 'Se dice «ye suí». La «s» del final no suena.', ['Je suis Marcel.', 'Soy Marcel.']], ['Enchanté !', 'mucho gusto', 'Literalmente «encantado». Si lo escribe una mujer lleva otra «e», pero suena igual.']] },
      { k: 'explica', t: '«Je» no se puede quitar', d: 'En español basta con «soy». En francés hay que decir siempre quién: «je». Sin «je», la frase está coja.', f: [['Je', 'yo', 'p'], ['suis', 'soy', 'v'], ['Colette', 'Colette', 'n']], e: [['Je suis Colette.', 'Soy Colette.'], ['Je suis Marcel.', 'Soy Marcel.']], ojo: '«Suis» a secas no existe en una frase. Siempre va pegado a «je».' },
      { k: 'practica', r: [['h', '___ suis Marcel.', 'Soy Marcel.', 'Je', ['Tu', 'Bonjour'], 'Hablas de ti: «je».'], ['o', 'Je suis Colette.', 'Soy Colette.', 'Yo, soy, y el nombre.']] },
      2] },
    { n: 'Ser otra cosa', por: 'Aquí te conviertes en lo que dices. El horno está cerrado y falta una llave.', s: [
      { k: 'aprende', w: [['key', 'una llave', 'Se dice «iun clé».', ['Je suis une clé.', 'Soy una llave.']], ['coffee', 'un café', 'Igual que en español.'], ['hat', 'un sombrero', 'Se dice «an shapó». «Eau» siempre suena «o».'], ['apple', 'una manzana', 'Se dice «iun pom».'], ['sun', 'el sol', 'Se dice «le soléi».']] },
      { k: 'explica', t: '«Un» o «une»', d: 'Cada cosa es masculina o femenina, como en español. Lo malo es que no siempre coinciden. Por eso se aprende la palabra con su «un» o su «une» delante.', f: [['un', 'un', 'p'], ['chapeau', 'sombrero', 'n']], e: [['un café', 'un café'], ['une pomme', 'una manzana'], ['une clé', 'una llave']], ojo: '«Un» suena con la nariz: «an». «Une» suena «iun», con labios de beso.' },
      1, 4,
      { k: 'practica', r: [['h', 'Je suis ___ clé.', 'Soy una llave.', 'une', ['un', 'le'], '«Clé» es femenina, igual que «llave».'], ['h', 'Je suis ___ chapeau.', 'Soy un sombrero.', 'un', ['une', 'la'], '«Chapeau» es masculino, igual que «sombrero».']] },
      5, 7] },
    { n: 'Letras fantasma', por: 'Lo que lees y lo que oyes no se parecen. Vale la pena entender por qué.', s: [
      { k: 'explica', t: 'Muchas letras finales no suenan', d: 'En francés, la última consonante casi siempre se queda callada. Está escrita, pero nadie la dice.', f: [['Pari', 'suena', 'n'], ['s', 'muda', 'v']], e: [['Paris', 'París (se dice «parí»)'], ['un chat', 'un gato (se dice «an sha»)']], ojo: 'Por eso aquí conviene oír primero y leer después.' },
      3] },
    { n: 'Preguntar quién es', por: `En tu mesa hay ${v.es}. Pregúntale quién es.`, s: [
      { k: 'aprende', w: [['qui', '¿quién?', 'Se dice «ki». Pregunta por una persona.'], ['quoi', '¿qué?', 'Se dice «kuá». Pregunta por una cosa.'], ['tues', 'tú eres', 'Se dice «tiu e». Para hablarle a alguien de confianza.', ['Tu es Marcel ?', '¿Eres Marcel?']], ['tappelles', 'te llamas', 'Se dice «tiu tapél».'], ['comment', '¿cómo?', 'Se dice «comán».', ["Tu t'appelles comment ?", '¿Cómo te llamas?']]] },
      8,
      { k: 'explica', t: 'La pregunta puede ir al final', d: 'En español preguntas «¿quién eres?». En francés de la calle se dice «¿tú eres quién?». El hueco se queda donde iría la respuesta.', f: [['Tu es', 'tú eres', 'p'], ['qui', '¿quién?', 'q']], e: [['Tu es qui ?', '¿Quién eres?'], ["Tu t'appelles comment ?", '¿Cómo te llamas?']], ojo: 'Es lo que se dice hablando con confianza. Con desconocidos hay otra forma, que verás en la clase 3.' },
      { k: 'practica', r: [['h', 'Tu es ___ ?', '¿Quién eres?', 'qui', ['quoi', 'comment'], 'Preguntas por una persona: «qui».'], ['h', "Tu t'appelles ___ ?", '¿Cómo te llamas?', 'comment', ['qui', 'quoi'], 'Igual que en español: ¿cómo te llamas?'], ['o', "Tu t'appelles comment ?", '¿Cómo te llamas?', 'Te llamas… y el hueco al final.']] },
      9] },
    { n: 'Tu primera conversación', por: 'Sin cartas. Marcel te habla y tú le contestas.', s: [
      { k: 'aprende', w: [['mappelle', 'me llamo', 'Se dice «ye mapél».', ["Je m'appelle {N}.", 'Me llamo {N}.']], ['oui', 'sí', 'Se dice «uí».'], ['non', 'no', 'Se dice «no» con la nariz tapada.'], ['table cinq', 'mesa cinco', 'Así te llaman a ti. «Cinq» se dice «sank».', 0, '#5'], ['ton petit déjeuner', 'tu desayuno', '«Ton» es tu. «Petit déjeuner» es el almuerzo chiquito, o sea, el desayuno.']] },
      { k: 'explica', t: '«C’est»: esto es', d: 'Con «c’est» señalas algo y dices qué es. Sirve para casi todo, y si subes la voz al final ya es pregunta.', f: [["C'est", 'esto es', 'v'], ['ton', 'tu', 'p'], ['petit déjeuner', 'desayuno', 'n']], e: [["C'est un café.", 'Es un café.'], ["C'est ton petit déjeuner ?", '¿Es tu desayuno?']] },
      { k: 'practica', r: [['e', "Tu t'appelles comment ?", '¿Cómo te llamas?', ['¿Quién eres?', 'Me llamo Marcel.'], 0], ['q', "Te preguntan: Tu t'appelles comment ? ¿Qué contestas?", "Je m'appelle {N}.", ['Oui.', 'Un café.'], 'Te piden el nombre: «je m’appelle» y el tuyo.']] },
      10, { k: 'repaso' }, 6, 11] }
  ],
  2: [
    { n: 'Decir de dónde vienes', por: 'Todos al metro. La puerta se abre en el lugar que digas.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['viens', 'yo vengo', 'Se dice «ye vián».', ['Je viens de Lyon.', 'Vengo de Lyon.']], ['de', 'de', 'Igual que en español. Va delante del lugar.'], ['chamonix', 'Chamonix', 'En los Alpes: nieve. Se dice «shamoní», la «x» no suena.'], ['nice', 'Niza', 'Playa. Se dice «nis».'], ["J'ai chaud !", '¡tengo calor!', 'Como en español, el calor se tiene. «J’ai» es «yo tengo».']] },
      { k: 'explica', t: '«Je viens de…»', d: 'Es casi igual que en español: vengo de un lugar. Solo recuerda que «je» no se quita.', f: [['Je viens', 'yo vengo', 'v'], ['de', 'de', 'x'], ['Lyon', 'Lyon', 'n']], e: [['Je viens de Nice.', 'Vengo de Niza.'], ['Je viens de Chamonix.', 'Vengo de Chamonix.']], ojo: 'Con los países cambia un poco: «du Pérou», «de Colombie». El tuyo te lo damos ya hecho.' },
      2,
      { k: 'practica', r: [['h', 'Je viens ___ Lyon.', 'Vengo de Lyon.', 'de', ['un', 'qui'], '«De» une a la persona con su lugar.'], ['q', '¿Dónde hay nieve?', 'Chamonix', ['Nice', 'Lyon'], 'Chamonix está en los Alpes. Niza es playa.'], ['o', 'Je viens de Chamonix.', 'Vengo de Chamonix.', 'Yo vengo, de, el lugar.']] },
      3] },
    { n: 'Preguntar subiendo la voz', por: 'Tres pasajeros sin boleto. Averigua de dónde viene cada uno.', s: [
      { k: 'aprende', w: [['tuviens', 'tú vienes', 'Suena igual que «viens»: solo cambia quién.', ['Tu viens de Nice.', 'Vienes de Niza.']], ['Je ne viens pas de Paris.', 'no vengo de París', 'El «no» viene en dos trozos: «ne» delante y «pas» detrás.'], ['Au revoir !', '¡adiós!', 'Se dice «o revuár». Es «hasta volver a verte».']] },
      { k: 'explica', t: 'La misma frase, cuesta arriba', d: 'Para preguntar no mueves nada. Dices la frase igual y subes la voz al final.', f: [['Tu viens', 'tú vienes', 'v'], ['de Lyon', 'de Lyon', 'n'], ['?', 'sube la voz', 'q']], e: [['Tu viens de Lyon.', 'Vienes de Lyon.'], ['Tu viens de Lyon ?', '¿Vienes de Lyon?']] },
      5,
      { k: 'explica', t: 'El «no» es un sándwich', d: 'En francés, «no» son dos rebanadas: «ne» y «pas». El verbo va en medio.', f: [['ne', 'no', 'x'], ['viens', 'vengo', 'v'], ['pas', 'no', 'x']], e: [['Je viens de Paris.', 'Vengo de París.'], ['Je ne viens pas de Paris.', 'No vengo de París.']], ojo: 'Hablando rápido, mucha gente se come el «ne». El «pas» no se lo come nadie.' },
      { k: 'practica', r: [['h', 'Je ne viens ___ de Lyon.', 'No vengo de Lyon.', 'pas', ['non', 'de'], 'Falta la segunda rebanada: «pas».'], ['e', 'Tu viens de Nice ?', '¿Vienes de Niza?', ['Vengo de Niza.', 'No vengo de Niza.'], 0]] },
      6] },
    { n: 'Preguntar «¿de dónde?»', por: 'Gigi, la gárgola, lo ve todo desde arriba. Háblale.', s: [
      { k: 'aprende', w: [['dou', '¿de dónde?', 'Se dice «du». Es «de» + «où» (dónde), aplastados.', ["Tu viens d'où ?", '¿De dónde vienes?']], ['Où ?', '¿dónde?', 'Se dice «u». El acento lo separa de «ou», que es «o».']] },
      7,
      { k: 'explica', t: '«Tu viens d’où ?»', d: 'Otra vez el hueco al final: «¿tú vienes de dónde?». La respuesta entra justo ahí.', f: [['Tu viens', 'tú vienes', 'v'], ["d'où", '¿de dónde?', 'q']], e: [["Tu viens d'où ?", '¿De dónde vienes?'], ['Je viens de Lyon.', 'Vengo de Lyon.']] },
      { k: 'practica', r: [['h', 'Tu viens ___ ?', '¿De dónde vienes?', "d'où", ['qui', 'quoi'], 'Falta un lugar, y ya trae el «de» dentro.'], ['o', "Tu viens d'où ?", '¿De dónde vienes?', 'Tú vienes… y el hueco.']] },
      8] },
    { n: 'Conversar con la gárgola', por: 'Vio a alguien debajo de la luna. A ver si te lo cuenta.', s: [
      { k: 'aprende', w: [['Et toi ?', '¿y tú?', 'Devuelve la pregunta. Muy útil cuando no sabes qué más decir.'], ["quelqu'un", 'alguien', 'Se dice «kelcán».'], ['avec un chapeau', 'con un sombrero', '«Avec» es «con».', ["quelqu'un avec un chapeau", 'alguien con sombrero']], ["C'est qui ?", '¿quién es?', '«Esto es quién». El hueco, al final.'], ['Il vient', 'él viene', '«Il» es él. Con «il», «viens» pasa a «vient», pero suenan igual.', ["Il vient d'où ?", '¿De dónde viene?']]] },
      { k: 'practica', r: [['e', "Quelqu'un avec un chapeau.", 'Alguien con sombrero.', ['¿Quién es?', 'Un sombrero nuevo.'], 0], ['h', "C'est ___ ?", '¿Quién es?', 'qui', ["d'où", 'quoi'], 'Preguntas por una persona.'], ['o', 'Je ne viens pas de Paris.', 'No vengo de París.', 'El verbo va en medio del «ne… pas».']] },
      9, { k: 'repaso' }, 4, 10] }
  ],
  3: [
    { n: 'Pedir con educación', por: 'Colette se desmaya si le piden sin «por favor». Aprende a pedir bien.', s: [0, { k: 'calienta' }, 1,
      { k: 'aprende', w: [['voudrais', 'yo quisiera', 'Se dice «ye vudré». Más amable que «quiero».', ['Je voudrais un café.', 'Quisiera un café.']], ['porfavor', 'por favor', 'Se dice «sil vu plé». Literalmente «si a usted le place».'], ['croissant', 'un croissant', 'Se dice «an cruasán», con la «n» en la nariz.'], ['Vous désirez ?', '¿qué desea?', 'Lo dice quien atiende. Te toca pedir.']] },
      { k: 'explica', t: 'Pedir: quisiera + cosa + por favor', d: 'Tres piezas y ya puedes entrar en cualquier panadería de Francia.', f: [['Je voudrais', 'yo quisiera', 'v'], ['un café', 'un café', 'n'], ["s'il vous plaît", 'por favor', 'x']], e: [["Je voudrais un café, s'il vous plaît.", 'Quisiera un café, por favor.'], ["Un croissant, s'il vous plaît.", 'Un croissant, por favor. (también vale)']] },
      2,
      { k: 'practica', r: [['h', "Je ___ un croissant, s'il vous plaît.", 'Quisiera un croissant, por favor.', 'voudrais', ['suis', 'viens'], '«Suis» es soy y «viens» es vengo. Para pedir, «voudrais».'], ['o', "Je voudrais un café, s'il vous plaît.", 'Quisiera un café, por favor.', 'Primero pides y al final suavizas.']] },
      3] },
    { n: 'Tú o usted', por: 'Con unos se habla en pantuflas y con otros en corbata. Aquí importa.', s: [
      { k: 'aprende', w: [['tu', 'tú', 'Amigos, niños y animales.'], ['vous', 'usted, ustedes', 'Desconocidos, jefes y gente con sombrero.'], ["s'il te plaît", 'por favor (de tú)', 'El mismo «por favor», pero para alguien de confianza.', ["Un café, s'il te plaît.", 'Un café, por favor.']]] },
      { k: 'explica', t: 'Cambia el «quién» y cambia el verbo', d: 'Como en español: «tú quieres», «usted quiere». En la duda, «vous». Nadie se ofende por demasiado respeto.', f: [['Tu veux', 'tú quieres', 'p'], ['Vous voulez', 'usted quiere', 'v']], e: [['Tu veux un café ?', '¿Quieres un café?'], ['Vous voulez un café ?', '¿Quiere un café?']] },
      5,
      { k: 'practica', r: [['q', 'Hablas con un policía. ¿Cuál usas?', 'Vous voulez un café ?', ['Tu veux un café ?'], 'No es tu amigo: corbata, «vous».'], ['q', 'Hablas con un gato. ¿Cuál usas?', 'Tu veux un café ?', ['Vous voulez un café ?'], 'Con los animales, pantuflas: «tu».']] }] },
    { n: 'Preguntar qué quiere', por: `${v.nomE} no ha comido nada desde que llegó.`, s: [
      { k: 'aprende', w: [['tuveux', 'tú quieres', 'Se dice «tiu ve», con la «e» de labios redondos.', ['Tu veux une glace ?', '¿Quieres un helado?']], ['icecream', 'un helado', 'Se dice «iun glas». En francés es femenino.'], ['Tu veux quoi ?', '¿qué quieres?', 'El hueco al final, como siempre: «¿tú quieres qué?».']] },
      { k: 'practica', r: [['h', 'Tu veux ___ ?', '¿Qué quieres?', 'quoi', ['qui', "d'où"], 'Falta una cosa: «quoi».'], ['o', 'Tu veux une glace ?', '¿Quieres un helado?', 'Mismo orden que una afirmación, con la voz hacia arriba.']] },
      6,
      { k: 'aprende', w: [['ou', 'o', 'Sin acento es «o». Con acento, «où», es «dónde».', ['un café ou un croissant', 'un café o un croissant']], ['Non, merci.', 'no, gracias', '«Merci» es gracias.'], ["Oui, s'il te plaît.", 'sí, por favor', 'Para aceptar algo de alguien de confianza.']] },
      7] },
    { n: 'El interrogatorio', por: 'El inspector pregunta quién quiere la luna. Ojo con lo que contestas.', s: [
      { k: 'aprende', w: [['la lune', 'la luna', 'Se dice «la liun».', 0, 'lalune'], ['inspecteur', 'inspector', 'Lleva sombrero, así que con él siempre «vous».', 0, 'escargot'], ['Et vous ?', '¿y usted?', 'Como «et toi ?», pero en corbata.'], ['Très bien.', 'muy bien', 'Se dice «tre bián».'], ["J'ai mangé.", 'he comido, comí', '«J’ai» más «mangé»: ya pasó.', ["J'ai très bien mangé.", 'Comí muy bien.']]] },
      { k: 'practica', r: [['e', 'Vous voulez la lune ?', '¿Quiere la luna?', ['Quisiera la luna.', '¿Dónde está la luna?'], 0], ['q', 'El inspector te ofrece la luna. No la quieres. ¿Qué dices?', 'Non, merci.', ["Oui, s'il vous plaît.", 'Et vous ?'], '«Non, merci» y nadie sospecha.'], ['e', "J'ai très bien mangé.", 'Comí muy bien.', ['Quiero comer.', 'Está muy bien.'], 0]] },
      8, { k: 'repaso' }, 4, 9] }
  ],
  4: [
    { n: 'La verdad', por: 'Las migas llevan hasta alguien que brilla. Primero, un repaso rápido.', s: [0, { k: 'calienta' }, 1, 2] },
    { n: 'Usarlo todo', por: 'Tres problemas seguidos. Ya tienes las piezas para los tres.', s: [
      { k: 'aprende', w: [['La lumière !', '¡la luz!', 'Se dice «la liumiér».'], ['Encore !', '¡otra vez!', 'Se dice «ancór». En un concierto significa «¡otra!».'], ['Vite !', '¡rápido!', 'Se dice «vit».']] },
      { k: 'explica', t: 'Tus tres herramientas', d: 'Con estas tres has resuelto todo hasta ahora. Lo único que cambia es lo que pones detrás.', f: [['Je suis…', 'ser algo', 'v'], ['Je viens de…', 'venir de un lugar', 'x'], ['Je voudrais…', 'pedir algo', 'n']], e: [['Je suis le soleil.', 'Soy el sol.'], ['Je viens de Chamonix.', 'Vengo de Chamonix.'], ["Je voudrais un café, s'il vous plaît.", 'Quisiera un café, por favor.']] },
      { k: 'practica', r: [['q', 'No hay luz. ¿Qué frase te sirve?', 'Je suis le soleil.', ['Je viens de Nice.', 'Je suis un café.'], 'Si eres el sol, hay luz.'], ['q', 'Hace un calor horrible. ¿Qué frase te sirve?', 'Je viens de Chamonix.', ['Je viens de Nice.', 'Je suis le soleil.'], 'En Chamonix hay nieve. En Niza hay más calor.']] },
      4] },
    { n: 'Hablar con la luna', por: 'Está confundida y es muy grande. Contéstale como tú quieras.', s: [
      { k: 'aprende', w: [['Moi, …', 'yo, …', 'Se pone delante para insistir: «yo, por mi parte…».', ['Moi, je suis Marcel.', 'Yo soy Marcel.']], ['Je ne sais pas.', 'no sé', 'Se dice «ye ne se pa». La vas a usar mucho.'], ['Je connais.', 'lo conozco', 'Para lugares y personas que conoces.'], ['le ciel', 'el cielo', 'Se dice «le siél».'], [v.t, v.es, `O sea, ${v.nom}. Te van a preguntar si te lo quedas.`, 0, x]] },
      { k: 'practica', r: [['e', 'Je ne sais pas.', 'No sé.', ['No soy yo.', 'No vengo.'], 0], ['q', "Te preguntan: Tu viens d'où ? ¿Qué contestas?", 'Je viens {C}.', ['Je suis {N}.', 'Non, merci.'], 'Preguntan de dónde: «je viens» y tu país.']] },
      5] },
    { n: 'Llamar a las cosas por su nombre', por: 'Alguien la llamó croissant y se lo creyó. Dile lo que es.', s: [
      { k: 'aprende', w: [['cest', 'es, esto es', 'Se dice «se». Señalas y nombras.', ["C'est un chapeau.", 'Es un sombrero.']], ['lalune', 'la luna', 'Con «la», porque solo hay una.', ["C'est la lune.", 'Es la luna.']]] },
      { k: 'explica', t: '«C’est un…» y «c’est la…»', d: 'Si hay muchas iguales, «un» o «une». Si es una sola y todos saben cuál, «le» o «la». Igual que en español.', f: [["C'est", 'es', 'v'], ['la', 'la', 'p'], ['lune', 'luna', 'n']], e: [["C'est un croissant.", 'Es un croissant.'], ["C'est la lune.", 'Es la luna.'], ["C'est le soleil.", 'Es el sol.']] },
      3,
      { k: 'practica', r: [['h', "C'est ___ lune.", 'Es la luna.', 'la', ['une', 'le'], 'Luna solo hay una, y es femenina: «la».'], ['h', '___ un croissant.', 'Es un croissant.', "C'est", ['Je suis', 'Je viens'], 'Señalas otra cosa, no a ti.']] },
      6, { k: 'repaso' }, 7] }
  ]
});
const CLASES = montaClases(HISTORIA, GUION);
if (typeof module !== 'undefined') module.exports = { GUION, CLASES };
