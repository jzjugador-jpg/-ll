/* ── TABLE 9: la historia entera, como datos ──
   UNIDAD 1. LA REGLA (se enseña en la primera escena y no se rompe nunca):
     1. Lo que dices en inglés se cumple, al pie de la letra. Una metáfora se vuelve real; con LIKE (símil) no, porque solo «se parece».
     2. Decir tu nombre te devuelve a ser tú.
     3. Mientras haya una cuenta abierta, el reloj no pasa de las 3:07 y nadie sale.
   EL CASO: alguien pidió algo rarísimo a las 3:06. El pedido se lee; el NOMBRE está tapado con kétchup.
   EL SECRETO: fue el alumno. Al llegar, Dot le enseña tres fotos; cree que le preguntan cuál le gusta, pero le preguntan qué quiere. No lo cuentes antes de la clase 4.
   QUIÉN ERES (en todos los idiomas): mentiste en tu currículum, «hablo cuatro idiomas», y te dieron el puesto. La jefa solo escribe y nadie la ha visto.
     El trabajo se descubre poco a poco: arreglas lo que alguien dijo mal y se cumplió. Último secreto: tu mentira también se está cumpliendo, clase a clase.
   Una viñeta: [fondo, personaje, cara, inglés, español, extra].  Cara: '' normal, 'w' sorpresa.
   extra: {nar: narrador en español, fig: figura que se señala, fx: sonido, peli: la escena que se cumple (cine.js), y: [dibujos al lado], c: efecto, voz: quién habla, ticket, reloj, m: música} */
const FIG = {
  metafora: ['Metáfora', 'Dice que una cosa ES otra.', "I'm a chicken."], simil: ['Símil', 'Dice que se PARECE. En inglés lleva LIKE.', "It's like an oven!"],
  onomatopeya: ['Onomatopeya', 'La palabra suena como lo que pasa.', 'Brrr!'], personificacion: ['Personificación', 'Trata a una cosa como si fuera gente.', 'The clock is asleep.'], hiperbole: ['Hipérbole', 'Exagera a propósito para que no se olvide.', 'I want a million pancakes!']
};
/* el comienzo: mientes en el currículum, la jefa te escribe, llegas y señalas una foto (los pasos cv, chat y fotos están en js/lugar.js) */
const PROLOGO = [{ k: 'cv' }, { k: 'chat', de: 'puesto', hora: '12:07' }, { k: 'escena', viva: 1, b: [
  ['camino', null, '', '', '', { nar: 'Tres horas de carretera. Mi carro murió justo en la puerta.', fx: 'grillos' }],
  ['noche', null, '', '', '', { nar: 'Son las 3:05. Zapatos cerrados: sí. Inglés: no.' }],
  ['barra', 'dot', '', 'Hello!', '¡Hola!', { nar: 'No habla español. Yo no hablo otra cosa.', fx: 'puerta' }]
] }, { k: 'fotos' }];
const HISTORIA = (x, s = {}) => {
  const v = VAR[x], X = x, N = v.t, meQ = v.come, May = t => t[0].toUpperCase() + t.slice(1);
  return [
  /* ───────────── CLASE 1 ───────────── */
  /* Es una clase VIVA (js/vivo.js): quien enseña es la gente del local y tu personaje piensa en español (nar y pien van en primera persona) */
  { id: 1, viva: 1, f: 'barra', amb: 'noche', gente: ['dot', 'walt', 'june', 'yo', X], pelis: ['gallina', 'llave', 'sol', 'cae'], tit: 'Who are you?', sub: 'Decir quién eres y preguntar un nombre', puede: 'Dices quién eres y preguntas un nombre', figs: ['simil', 'metafora'],
    pista: ['La cuenta', `Mesa 9: «${v.pide}» El nombre está tapado con kétchup.`], fuera: [], pasos: [
    /* 0 */ { k: 'escena', b: [
      ['barra', 'dot', '', "Hello. I'm Dot.", 'Hola. Soy Dot.', { fx: 'ding', nar: 'Ahora mueve la mano y se señala. Parece importante.' }] ] },
    /* 1 */ { k: 'cartas', f: 'barra', q: 'dot', di: ['Who are you?', '¿Quién eres?'], meta: 'Ahora te señala a ti. Dile tu nombre.', mano: ['hello', 'im', 'name'], ok: ['soy:name'], pista: 'Igual que ella: primero «I’m» y detrás tu nombre.',
      bien: [['barra', 'dot', '', "You're table nine. Hello, Nine!", 'Eres la mesa nueve. ¡Hola, Nueve!', { nar: 'Entendió mi nombre y decidió no usarlo. Aquí soy Nueve, como mi mesa.', fx: 'sello' }]] },
    /* 2 */ { k: 'escena', b: [
      ['mesa', 'walt', 'w', "I'm a chicken!", '¡Soy una gallina!', { nar: 'Un ruido afuera. El vaquero se asusta y se llama gallina: cobarde. Es solo una forma de hablar.', fig: 'metafora', fx: 'golpes' }],
      ['mesa', 'gallina', '', "I'm a chicken?!", '¡¿Soy una gallina?!', { voz: 'walt', nar: 'No era una forma de hablar.', peli: 'gallina' }] ] },
    /* 3 */ { k: 'mensaje', m: ['¿Viste la gallina?', 'Ese es el trabajo.', 'Allá, lo que se dice en inglés se cumple. Al pie de la letra.', 'Walt dijo mal una frase. Ayúdalo a decir la correcta.'], b: 'Voy a intentarlo' },
    /* 4 */ { k: 'escena', b: [['regla', null, '', 'You say it. You get it.', 'Lo dices, lo tienes.', { voz: 'dot', nar: 'Lo dice hasta el letrero. Yo pensaba que era publicidad.' }]] },
    /* 5 */ { k: 'escena', b: [
      ['mesa', 'walt', '', "I'm Walt.", 'Soy Walt.', { nar: 'Volvió. Me lo apunto: decir tu nombre te devuelve a ser tú.', fx: 'magia' }],
      ['puerta', 'walt', 'w', 'No, no, no!', '¡No, no, no!', { nar: 'Walt decide irse a su casa. La puerta decide otra cosa.', fx: 'golpes' }] ] },
    /* 6 */ { k: 'escena', b: [
      ['puerta', 'yo_key', '', "I'm key!", 'Soy llave…', { voz: 'yo', c: 'derrite', fx: 'magia', nar: 'Quise ser la llave y dije «I’m key». Me salió puré de llave. Algo le falta.' }] ] },
    /* 7 */ { k: 'cartas', f: 'puerta', q: 'walt', cara: 'w', di: ['The door! No key!', '¡La puerta! ¡No hay llave!'], meta: 'Aquí te conviertes en lo que dices. Sé la llave, pero entera.', mano: ['im', 'coffee', 'key', 'hat'], ok: ['soy:key'], pista: 'Si no hay llave, sé una llave.',
      bien: [['puerta', 'yo_key', '', 'Click.', 'Clic.', { voz: 'yo', nar: 'Entro en la cerradura. Es una sensación íntima y rara.', peli: 'llave' }], ['puerta', 'dot', '', 'No exit. Not at 3:07.', 'No hay salida. No a las 3:07.', { nar: 'Giré, pero la puerta no abre. Mientras sean las 3:07, nadie sale. Y siempre son las 3:07.' }]] },
    /* 8 */ { k: 'escena', b: [['mesa', 'dot', 'w', 'Hello? Hello?', '¿Hola? ¿Hola?', { oscuro: 1, fx: 'chispa', nar: 'Se fue la luz. Perfecto.' }]] },
    /* 9 */ { k: 'cartas', f: 'mesa', q: 'dot', cara: 'w', di: ['No light! Hello? Hello?', '¡No hay luz! ¿Hola? ¿Hola?'], oscuro: 1, meta: 'Di que eres algo que alumbre.', mano: ['im', 'key', 'sun', 'coffee', 'hello'], ok: ['soy:sun'], pista: '¿Qué cosa de tu mano da luz?',
      bien: [['mesa', 'yo_sun', '', "I'm the sun.", 'Soy el sol.', { voz: 'yo', peli: 'sol', nar: 'Alumbro todo el local. Hasta la mesa del fondo, que estaba vacía.' }], ['mesa', X, '', 'Hello.', 'Hola.', { nar: 'Estaba.', peli: 'cae_' + X }], ['mesa', 'walt', 'w', x === 'sandwich' ? "It's a sandwich!" : `It's ${N}!`, `¡Es ${v.es}!`, { fx: 'grito' }]] },
    /* 10 */ { k: 'escena', b: [
      ['mesa', 'walt', 'w', 'Who are you?!', '¡¿Quién eres?!', { nar: 'Walt interroga como en las películas de policías.', fx: 'golpes' }],
      ['mesa', X, '', 'Hmm.', 'Mmm.', { nar: `${v.es[0].toUpperCase() + v.es.slice(1)} se ofende y no contesta. Hay que preguntarle de otra manera.`, fx: 'uh' }] ] },
    /* 11 */ { k: 'cartas', f: 'mesa', q: X, di: ['Hello.', 'Hola.'], meta: 'Pregúntale quién es. Tú eliges el modo.', mano: ['who', 'whats', 'areyou', 'yname', 'im', 'coffee'], ok: ['quien', 'nombre'], pista: 'Al modo de Dot (What’s…) o al modo de Walt (Who…).',
      bien: [['mesa', X, '', `I'm ${v.nom}.`, `Soy ${v.nom}.`, { nar: `Se llama ${v.nom}. Esperaba otra cosa.` }]] },
    /* 12 */ { k: 'dime', f: 'mesa', t: [
      { q: X, di: ["What's your name?", '¿Cómo te llamas?'], pien: 'Ahora me pregunta a mí.', ops: [
        ["I'm {N}.", 1, { ges: 'j', di: ['Hello, Nine.', 'Hola, Nueve.'] }],
        ["What's your name?", 0, { di: [`I'm ${v.nom}.`, `Soy ${v.nom}.`], nota: 'Le devolví la pregunta. Ya me lo había dicho.' }],
        ["I'm a hat.", 0, { como: 'yo_hat', fx: 'magia', di: ['Hello, a hat.', 'Hola, un sombrero.', X], nota: 'Ahora soy un sombrero. Decir mi nombre me devuelve.' }] ] },
      { q: 'dot', f: 'barra', di: ['Hello, Nine!', '¡Hola, Nueve!'], pien: 'Dot me saluda.', ops: [
        ['Hello, Dot.', 1, { ges: 'j', di: ['Hello!', '¡Hola!'] }],
        ["I'm Dot.", 0, { como: 'dot', cara: 'w', c: 'tiembla', fx: 'magia', di: ["No, no, no! I'm Dot!", '¡No, no, no! ¡Yo soy Dot!', 'dot'], nota: 'Dije que soy Dot. Ahora hay dos, y la de verdad está furiosa.' }] ] },
      { q: 'walt', di: ['Who are you?!', '¡¿Quién eres?!'], pien: 'Walt ya se olvidó de mí.', ops: [
        ["I'm {N}.", 1, { ges: 'j', di: ['Hello, Nine!', '¡Hola, Nueve!'] }],
        ["I'm the sun.", 0, { como: 'yo_sun', c: 'brillo', fx: 'magia', di: ['No, no, no!', '¡No, no, no!', 'walt'], nota: 'Walt ya no ve nada. Le pregunto si está bien, pero no sé cómo.' }],
        ["What's your name?", 0, { di: ["I'm Walt!", '¡Soy Walt!'], nota: 'Eso ya lo sé. Me preguntó a mí.' }] ] } ] },
    /* 13 */ { k: 'escena', b: [['cuentas', null, '', 'Table nine is open.', 'La mesa nueve está abierta.', { voz: 'dot', nar: 'Dot revisa las cuentas. Todas están pagadas menos una: la de mi mesa.', fx: 'uh' }]] },
    /* 14 */ { k: 'charla', f: 'mesa', q: 'walt', tx: 'Walt quiere hablar contigo. Sin cartas: contéstale.', turnos: [
      { t: "I'm Walt. What's your name?", es: 'Soy Walt. ¿Cómo te llamas?', r: [["I'm {N}.", '', "I'm"]], luego: ['Hello, Nine!', '¡Hola, Nueve!'] },
      { q: X, t: 'Hello, Nine.', es: 'Hola, Nueve.', tuyo: `Pregúntale su nombre a ${v.nom}, para que Walt lo oiga.`, r: [["What's your name?"], ['Who are you?']], luego: [`I'm ${v.nom}. I'm your order.`, `Soy ${v.nom}. Soy tu pedido.`] },
      { t: 'Your order?!', es: '¡¿Tu pedido?!', r: [['No! Not me.'], ["I'm coffee."]], luego: ['Hmm.', 'Mmm.'] } ] },
    /* 15 */ { k: 'random', de: 1 },
    /* 16 */ { k: 'escena', b: [
      ['mesa', 'dot', '', v.pide, `${v.pideEs}`, { ticket: 'sinnombre', nar: `${v.lio} El nombre está tapado con kétchup.` }],
      ['mesa', 'walt', 'w', 'Not me!', '¡Yo no fui!'], ['mesa', 'june', '', 'Not me.', 'Yo no fui.', { nar: 'Y esa mujer, ¿desde cuándo está ahí?', fx: 'uh' }] ] }
  ], gancho: `Alguien pidió ${v.es} y no pagó. Si no aparece, serán las 3:07 para siempre.` },

  /* ───────────── CLASE 2 ───────────── */
  { id: 2, f: 'puerta', amb: 'calor', luz: 'tarde', gente: ['dot', 'walt', 'june', 'yo', X, 'cactus', 'pigeon', 'breakfast'], pelis: ['alaska'], tit: 'Where are you from?', sub: 'Decir de dónde eres y preguntar', puede: 'Dices de dónde eres y lo preguntas', figs: ['simil', 'metafora', 'onomatopeya', 'personificacion'],
    pista: ['La puerta', 'A las 3:06 entró una sola persona. Walt ya estaba aquí. June, también.'], fuera: ['walt'], pasos: [
    { k: 'antes', b: [['f_noche', 'Tu carro murió. Entraste a comer algo.'], ['s_regla', 'Aquí lo que dices en inglés se cumple.'], ['s_cuentas', `Alguien pidió ${v.es}, no firmó y el reloj se paró en las 3:07.`]] },
    { k: 'escena', b: [
      ['sol', null, '', 'Hot! Hot! Hot!', '¡Calor! ¡Calor! ¡Calor!', { voz: 'walt', nar: 'Volviste a ser tú, pero el sol se quedó. Nadie sabe dónde se apaga.', c: 'calor' }],
      ['barra', 'dot', 'w', "It's like an oven!", '¡Es como un horno!', { nar: 'Con LIKE solo se parece. Por eso el local no se convirtió en un horno. De nada.', fig: 'simil', c: 'calor' }],
      ['puerta', 'walt', '', "I'm from Texas.", 'Soy de Texas.', { nar: 'Walt intenta conversar para distraerse.', c: 'calor' }],
      ['p_texas', 'walt', 'w', 'Texas?!', '¡¿Texas?!', { nar: 'La puerta estaba escuchando. Se abre al lugar de donde dices que eres.', fx: 'puerta', c: 'calor' }] ] },
    { k: 'meta', m: 'hilo', fig: 'metafora', items: [['walt', 'Texas', "I'm from Texas.", 'p_texas'], [X, v.de, `I'm from ${v.de}.`], ['yo', '{C}', "I'm from {C}.", 'p_casa']], tx: 'FROM es una liga. Una punta está en ti y la otra, en el lugar de donde saliste. Por lejos que vayas, tira.' },
    { k: 'cartas', f: 'puerta', q: 'walt', cara: 'w', calor: 1, di: ['Hot! Hot! Hot!', '¡Calor! ¡Calor! ¡Calor!'], meta: 'La puerta se abre al lugar que digas. Di uno donde haga mucho frío.', mano: ['im', 'youre', 'from', 'texas', 'alaska', 'florida'], ok: ['soyde:alaska', 'eresde:alaska'], pista: 'Persona, liga y un lugar donde haga mucho frío.',
      bien: [['p_alaska', 'walt', 'w', 'Brrr!', '¡Brrr!', { nar: 'BRRR no se traduce: suena a lo que pasa. El sol estornuda y se apaga.', fig: 'onomatopeya', peli: 'alaska' }], ['p_alaska', 'walt', '', 'Goodbye!', '¡Adiós!', { nar: 'Walt ve su oportunidad y sale corriendo por Alaska.', c: 'nieve', fx: 'pasos' }], ['mesa', 'walt', 'w', 'Hello?', '¿Hola?', { nar: 'Y entra por la cocina. La puerta te deja mirar, pero no te deja salir.', fx: 'puerta' }]] },
    { k: 'random', de: 1 },
    { k: 'meta', m: 'sillas', fig: 'personificacion', items: [['You', 'are', 'from Texas', 'walt']], tx: 'ARE es un entrometido. Cuando hay algo que averiguar, no aguanta y se sienta de primero.' },
    { k: 'maletas', tx: 'Se colaron tres por la puerta. Cada uno vive en un lugar distinto: pregúntales de dónde son y mándalos a su casa.' },
    { k: 'escena', b: [['mesa4', null, '', 'Table four.', 'Mesa cuatro.', { voz: 'dot', nar: 'Queda una mesa por revisar. El café tiene telarañas. El periódico es de 1987.', fx: 'uh' }]] },
    { k: 'meta', m: 'vacio', fig: 'metafora', items: [['where', 'p_texas', 'walt', 'Texas!']], tx: 'Otro hueco: WHERE es una chincheta sin mapa. Falta un lugar.' },
    { k: 'cartas', f: 'mesa', q: 'june', di: ['Hello, Nine.', 'Hola, Nueve.'], meta: 'Gafas de sol, de noche, desde 1987. Pregúntale de dónde es.', mano: ['where', 'who', 'areyou', 'from', 'im', 'texas'], ok: ['donde'], pista: 'Falta un lugar: empieza con WHERE. Y la liga (from) va al final.',
      bien: [['mesa', 'june', '', "I'm June. I'm from Ohio.", 'Soy June. Soy de Ohio.'], ['p_ohio', 'june', '', 'Home.', 'Casa.', { nar: 'La puerta se abre. June la mira mucho rato y no se levanta.', fx: 'puerta' }]] },
    { k: 'charla', f: 'mesa', q: 'june', tx: 'June baja la taza. Quiere hablar contigo.', turnos: [
      { t: 'Where are you from?', es: '¿De dónde eres?', r: [["I'm from {C}.", '', "I'm from {C}."]], ve: 'p_casa', luego: ['Hello, home.', 'Hola, casa.'], nar: 'Ahí está, a tres pasos. Huele a tu cocina. Y no puedes pasar: hay una cuenta abierta.' },
      { t: 'Are you from Texas?', es: '¿Eres de Texas?', r: [["No, I'm not."], ['Yes, I am.']], luego: ['Hmm.', 'Mmm.'] },
      { t: 'I know who.', es: 'Yo sé quién fue.', tuyo: 'Pregúntale.', r: [['Who?'], ['Who is it?']], luego: ['3:06. Ding! The door. One person.', 'Las 3:06. ¡Ding! La puerta. Una persona.'] } ] },
    { k: 'escena', b: [
      ['mesa', 'dot', 'w', 'Walt?', '¿Walt?'], ['mesa', 'walt', '', "No! I'm from 2:15!", '¡No! ¡Yo soy de las 2:15!', { ticket: 'walt', nar: 'Tiene la cuenta para probarlo. Walt queda fuera de sospecha.' }],
      ['mesa', 'june', '', 'One new person, Nine.', 'Una persona nueva, Nueve.', { nar: 'Y te mira a ti. Será por educación.', fx: 'uh' }] ] }
  ], gancho: 'Alguien entró a las 3:06. Una sola persona. June la vio y no quiere decir su nombre.' },

  /* ───────────── CLASE 3 ───────────── */
  { id: 3, f: 'barra', amb: 'cocina', luz: 'cocina', gente: ['dot', 'walt', 'june', 'yo', X, 'earl', 'cactus'], pelis: ['panquecas'], tit: 'What do you want?', sub: 'Pedir y ofrecer', puede: 'Pides algo con educación y ofreces algo', figs: ['hiperbole', 'personificacion'],
    pista: ['El please', 'El pedido no lleva «please». Walt y June lo dicen siempre. Quien pidió no sabía inglés.'], fuera: ['walt', 'june', 'earl', 'dot'], pasos: [
    { k: 'antes', b: [['p_casa', 'La puerta se abre a tu casa, pero no te deja pasar.'], ['s_mesa4', 'June lleva en la mesa 4 desde 1987.'], ['s_cuentas', 'Quien pidió entró a las 3:06. Falta un testigo: el cocinero.']] },
    { k: 'escena', b: [
      ['barra', 'earl', '', 'What do you want?!', '¡¿Qué quieres?!', { nar: 'Earl. Cocinero. Se sabe de memoria todos los pedidos de la noche.', fx: 'ding' }],
      ['barra', 'walt', '', 'I want a million pancakes!', '¡Quiero un millón de panquecas!', { nar: 'Walt tiene hambre y exagera.', fig: 'hiperbole' }],
      ['mesa', 'walt', 'w', 'No! No! No!', '¡No! ¡No! ¡No!', { nar: 'Lo que dices, se cumple. Exagerar aquí sale caro.', peli: 'panquecas' }],
      ['barra', 'earl', '', 'No please? No pancakes!', '¿Sin «por favor»? ¡Sin panquecas!', { nar: 'Earl perdona el desastre. Lo que no perdona es que no dijo «please».', fx: 'grito' }] ] },
    { k: 'meta', m: 'garra', fig: 'hiperbole', cosas: ['coffee', 'pancakes', 'hat'], tx: '«I want» es la garra: agarra lo que quieres. Pero sin moneda no baja ni en mil años. La moneda es PLEASE.' },
    { k: 'cartas', f: 'barra', q: 'earl', di: ['What do you want?!', '¡¿Qué quieres?!'], meta: 'Pídele algo de comer o de beber. Con buenos modales, que es Earl.', mano: ['iwant', 'im', 'please', 'coffee', 'pancakes'], ok: ['quieroP:*'], pista: 'La garra, la cosa y, al final, la moneda.',
      bien: r => [['barra', 'earl', '', 'Good. Please is good.', 'Bien. «Please» está bien.', { fx: 'ding', y: [r.o], nar: 'Casi sonríe. Se le pasa enseguida.' }]] },
    { k: 'random', de: 2 },
    { k: 'meta', m: 'portero', fig: 'personificacion', items: [['coffee', 'june'], ['a hat', 'walt']], tx: 'Este es DO. No significa nada: es el portero de las preguntas. Se para delante y abre.' },
    { k: 'cartas', f: 'mesa', q: X, di: ['…', '…'], meta: `${v.nom} no ha comido nada desde que llegó. Pregúntale qué quiere.`, mano: ['what', 'where', 'do', 'youwant', 'areyou', 'from', 'yname'], ok: ['quequieres'], pista: 'Plato vacío, portero y garra: tres cartas.',
      bien: [['mesa', X, '', `I want ${CARTA[meQ].t}, please.`, `Quiero ${CARTA[meQ].es}, por favor.`, { y: [meQ], fx: 'magia', nar: `${v.nom} dice «please». ${May(v.es)} tiene mejores modales que quien lo pidió.` }]] },
    { k: 'reparto', tx: 'Nadie declara con hambre. Hay tres clientes, cuatro platos y uno solo de cada cosa.' },
    { k: 'random', de: 3 },
    { k: 'charla', f: 'mesa', q: 'dot', tx: `Dot junta a los sospechosos. ¿Quién pidió ${v.es}?`, turnos: [
      { q: 'dot', t: `Walt! Do you want ${N}?`, es: `¡Walt! ¿Tú quieres ${v.es}?`, oye: ['walt', 'No, thank you!', '¡No, gracias!'] },
      { q: 'dot', t: `June. Do you want ${N}?`, es: `June. ¿Tú quieres ${v.es}?`, oye: ['june', 'No, thank you.', 'No, gracias.'] },
      { q: 'dot', t: `Nine… do you want ${N}?`, es: `Nueve… ¿tú quieres ${v.es}?`, r: [['No, thank you.'], ['Yes, please.']], luego: ['Hmm.', 'Mmm.'] },
      { q: 'earl', t: 'And you, Nine? What do you want?', es: '¿Y tú, Nueve? ¿Qué quieres?', r: [['I want water, please.'], ['I want coffee, please.']], luego: ['Please. Good.', '«Please». Bien.'] } ] },
    { k: 'escena', b: [
      ['barra', 'earl', '', v.pide + ' No please!', `«${v.pideEs}» ¡Sin «por favor»!`, { ticket: 'sinnombre', nar: 'Earl vuelve a leer la cuenta y encuentra lo que nadie había visto.', fx: 'ding' }],
      ['barra', 'earl', '', 'Not Walt. Not June.', 'Ni Walt ni June.', { nar: 'Los dos dicen «please» hasta dormidos. Esto lo pidió alguien que no sabía inglés.' }],
      ['mesa', X, '', 'Hello, Nine.', 'Hola, Nueve.', { nar: '¿Por qué te mira tanto?', fx: 'uh' }] ] }
  ], gancho: 'Entró a las 3:06. No sabía inglés. No dijo «please». Solo falta leer el nombre bajo el kétchup.' },

  /* ───────────── CLASE 4 ───────────── */
  { id: 4, f: 'mesa', amb: 'misterio', luz: 'noche', gente: ['dot', 'walt', 'june', 'yo', X, 'earl'], pelis: ['ohio', 'despierta'], tit: 'The last order', sub: 'Nada nuevo: usarlo todo', puede: 'Mantienes una conversación básica: te presentas, preguntas y pides', figs: ['onomatopeya', 'personificacion'],
    pista: ['El nombre', '{N}.'], fuera: ['walt', 'june', 'earl', 'dot'], pasos: [
    { k: 'antes', b: [['s_cuentas', `Alguien pidió ${v.es} a las 3:06.`], ['f_puerta', 'Era una persona nueva. No sabía inglés.'], ['s_reloj', 'Si aparece y paga, serán las 3:08.']] },
    { k: 'escena', b: [
      ['mesa', 'walt', '', `${v.nom}! You're big!`, `¡${v.nom}! ¡Qué grande eres!`, { nar: 'Walt quiso ser amable. A estas alturas ya debería saber cómo funciona esto.' }],
      ['mesa', X, '', "I'm big.", 'Soy grande.', { c: 'grande', fx: 'retumba', nar: `${v.nom} crece hasta el techo.` }],
      ['mesa', 'dot', 'w', 'Nine! Help!', '¡Nueve! ¡Ayuda!', { c: 'tiembla', nar: 'Tapa las lámparas, no cabe y sigue con hambre.' }] ] },
    { k: 'mano', tx: 'Vienen tres problemas seguidos y solo tienes ocho cartas. La que uses no vuelve: no gastes de más.', mano: ['im', 'im', 'from', 'iwant', 'please', 'sun', 'texas', meQ], retos: [
      { f: 'mesa', q: 'dot', cara: 'w', oscuro: 1, di: ['No light! Again!', '¡No hay luz! ¡Otra vez!'], meta: `${v.nom} tapa las lámparas. Conviértete en algo que alumbre, o pídelo.`, ok: ['soy:sun', 'quieroP:sun'], pista: 'Hay dos formas de tener sol. Una gasta más cartas que la otra.' },
      { f: 'puerta', q: 'walt', cara: 'w', di: ['The door! Open the door!', '¡La puerta! ¡Abre la puerta!'], meta: `${v.nom} no cabe. Abre la puerta a un sitio enorme: di que eres de ahí.`, ok: ['soyde:texas'], pista: 'La puerta se abre al lugar de donde dices que eres: etiqueta, liga y lugar.' },
      { f: 'barra', q: 'earl', di: ['What do you want?!', '¡¿Qué quieres?!'], meta: `Con hambre, ${v.nom} no puede ni decir su nombre. Pide por él: ${CARTA[meQ].t}.`, ok: ['quieroP:' + meQ], pista: 'Garra, cosa y moneda.' } ] },
    { k: 'escena', b: [['mesa', X, '', `Thank you. I'm ${v.nom}.`, `Gracias. Soy ${v.nom}.`, { y: [meQ], fx: 'magia', nar: 'Come, dice su nombre y vuelve a su tamaño. La regla de siempre.' }]] },
    { k: 'random', de: 3 },
    { k: 'escena', b: [['mesa', 'june', '', 'The name, Nine. Clean it.', 'El nombre, Nueve. Límpialo.', { ticket: 'sinnombre', nar: 'June te pasa una servilleta de 1987.' }]] },
    { k: 'rasca', tx: 'Limpia el kétchup con el dedo.' },
    { k: 'revela' },
    { k: 'charla', f: 'mesa', q: 'dot', final: 1, tx: 'Dot saca la libreta. Es la misma pregunta del principio, pero ahora la entiendes.', turnos: [
      { t: "You're not Nine. Who are you?", es: 'No eres Nueve. ¿Quién eres?', r: [["I'm {N}.", '', "I'm"]], luego: ['Hello! Nice to meet you.', '¡Hola! Mucho gusto.'] },
      { t: 'Where are you from?', es: '¿De dónde eres?', r: [["I'm from {C}.", '', "I'm from {C}."]], luego: ["I'm from New Jersey.", 'Yo soy de Nueva Jersey.'] },
      { t: `Do you want ${N}?`, es: `¿Quieres ${v.es}?`, guarda: 'fin', r: [['No, thank you.', '', 0, 'no'], ['Yes, please.', '', 0, 'si']], luego: ['Okay.', 'Está bien.'] },
      { t: 'What do you want?', es: '¿Qué quieres?', r: [['I want coffee, please.'], ['I want pancakes, please.'], ['I want ice cream, please.']], luego: ['Good order.', 'Buen pedido.'] },
      { t: 'Anything else?', es: '¿Algo más?', tuyo: 'Nadie le pregunta nunca a Dot. Pregúntale qué quiere ella.', r: [['What do you want?'], ['Do you want coffee?']], luego: ['Me? Coffee. Thank you.', '¿Yo? Café. Gracias.'] } ] },
    { k: 'escena', b: [
      ...(s.fin === 'si' ? [['mesa', X, '', "I'm happy here.", 'Soy feliz aquí.', { fx: 'magia', nar: `${v.nom} se queda. Dot ya le está buscando un delantal.` }]] : [['mesa', X, '', 'Goodbye, Nine.', 'Adiós, Nueve.', { fx: 'magia', nar: `${v.nom} se va sin rencor. No todos los pedidos salen tan educados.` }]]),
      ['mesa', 'dot', '', 'Table nine. Paid.', 'Mesa nueve. Pagada.', { ticket: 'pagado', fx: 'sello' }],
      ['reloj', null, '', '…', '', { reloj: '3:07', nar: 'Y el reloj, nada. Falta una cuenta: la que nunca estuvo en el riel. La mesa 4.', fx: 'uh' }],
      ['mesa', 'june', '', 'I want more time. June, 1987.', 'Quiero más tiempo. June, 1987.', { ticket: 'june', nar: 'Pidió más tiempo. Y aquí lo que dices, se cumple: lleva 3:07 desde entonces.' }] ] },
    { k: 'charla', f: 'mesa', q: 'june', tx: 'Ayúdala tú. Con la pregunta que abrió todo esto.', turnos: [
      { t: 'Help me, Nine.', es: 'Ayúdame, Nueve.', tuyo: 'Pregúntale a June.', r: [['What do you want?'], ['Where are you from?']], luego: ["I'm June. I want my home, please.", 'Soy June. Quiero mi casa, por favor.'] } ] },
    { k: 'escena', final: 1, b: [
      ['p_ohio', 'june', '', 'Goodbye. Thank you.', 'Adiós. Gracias.', { peli: 'ohio', nar: 'Esta vez se levanta. Y la puerta la deja pasar.', m: 'dia' }],
      ['reloj', null, '', 'Tick.', 'Tic.', { voz: 'dot', reloj: '3:07', fx: 'tictac', nar: 'TICK, TOCK. Suena como lo que es.', fig: 'onomatopeya' }],
      ['reloj', null, '', 'Tock!', '¡Tac!', { voz: 'walt', reloj: '3:08', peli: 'despierta', nar: 'Las 3:08. El reloj se despereza, como si nada.', fig: 'personificacion' }],
      ['dia', null, '', '', '', { nar: 'Amanece por primera vez en mucho tiempo.', m: 'dia' }],
      ['p_casa', 'dot', '', 'Goodbye, my friend.', 'Hasta la vista.', { fx: 'puerta', nar: 'Dices de dónde eres y la puerta hace el resto.' }] ] }
  ], gancho: '' },

  /* ═════════════ UNIDAD 2 · ROOM 12 ═════════════
     LA REGLA sigue: lo que dices se cumple. Aquí además cambia la hora (It's…), lo que hay (There's…) y de quién es (my, your…).
     EL CASO: alguien se registró ayer en la habitación 12 con tu nombre y tu letra, y te va dejando notas.
     EL SECRETO: eres tú. En la clase 8 vuelves a ayer, te registras y te dejas las notas que te trajeron hasta aquí. */
  /* ───────────── CLASE 5 ───────────── */
  { id: 5, f: 'recepcion', amb: 'motel', gente: ['vera', 'otis', 'kevin', 'yo'], pelis: ['doce', 'siete'], tit: 'What time is it?', sub: 'Los números y la hora', puede: 'Entiendes los números hasta doce, preguntas la hora y la dices', figs: ['personificacion', 'onomatopeya'],
    pista: ['El registro', 'Habitación 12, a tu nombre y con tu letra. Fecha: ayer.'], fuera: [], pasos: [
    { k: 'escena', b: [
      ['recepcion', 'vera', 'w', 'You again?!', '¡¿Tú otra vez?!', { nar: 'Es la primera vez que la ves en tu vida.', fx: 'ding' }],
      ['recepcion', 'vera', '', 'Your name. Room twelve. Yesterday.', 'Tu nombre. Habitación doce. Ayer.', { ticket: 'registro', nar: 'Ahí está: tu nombre, con tu letra. Tú ayer no estabas aquí.' }],
      ['recepcion', 'otis', '', 'What time is it?', '¿Qué hora es?', { nar: 'Otis, el botones. Duerme de pie desde que inauguraron el motel.' }],
      ['recepcion', 'vera', '', "It's twelve o'clock.", 'Son las doce.', { nar: 'Eran las diez y cuarto. Pero lo dijo en inglés.', peli: 'doce' }],
      ['pasillo', 'kevin', 'w', 'Boo? Sorry. Hello.', '¿Bu? Perdón. Hola.', { fx: 'uh', nar: 'A las doce sale el fantasma. Se llama Kevin y le da miedo la gente.' }],
      ['pasillo', 'kevin', '', "I'm Kevin. Room eleven.", 'Soy Kevin. Habitación once.', { nar: 'Aquí, si dices una hora, es esa hora. Conviene pensarlo antes de hablar.' }] ] },
    { k: 'meta', m: 'reloj', fig: 'personificacion', horas: [3, 8], tx: '«Son las tres» va sola en español. En inglés mandan a IT de suplente: no significa nada, pero alguien tiene que ir delante.', txs: ['', 'O’CLOCK es el portazo del reloj: solo suena cuando la hora está en punto.'] },
    { k: 'llaves', f: 'recepcion', q: ['kevin', 'otis', 'vera'], tx: 'Vera se fue por un café y te dejó el mostrador. Todos quieren su llave a la vez.' },
    { k: 'cartas', f: 'pasillo', q: 'kevin', cara: 'w', di: ['No light! I want the sun!', '¡No hay luz! ¡Quiero el sol!'], meta: 'A Kevin le da miedo la oscuridad. Di una hora en la que ya haya sol.', mano: ['its', 'time', 'n12', 'n7', 'oclock', 'what'], ok: ['hora:n7'], pista: 'El suplente (It’s), el número y el portazo (o’clock). ¿A cuál de las dos horas ya amaneció?',
      bien: [['cuarto', 'kevin', '', 'Good morning!', '¡Buenos días!', { peli: 'siete', nar: 'Son las siete. El sol subió corriendo y el desayuno llegó antes que tú.' }]] },
    { k: 'random', de: 5 },
    { k: 'cartas', f: 'recepcion', q: 'otis', di: ['Zzz… Hello?', 'Zzz… ¿Hola?'], meta: 'Otis lleva el único reloj del motel que nadie ha tocado. Pregúntale la hora.', mano: ['what', 'its', 'time', 'n9', 'isit', 'who'], ok: ['quehora'], pista: 'Empieza por el plato vacío: WHAT. Luego lo que preguntas: TIME.',
      bien: [['recepcion', 'otis', '', "It's late, Nine.", 'Es tarde, Nueve.', { nar: 'Aquí nadie te había dicho Nueve. Así te llamaban en el diner.', fx: 'uh' }]] },
    { k: 'charla', f: 'recepcion', q: 'vera', tx: 'Vera vuelve con su café. Quiere entender qué haces aquí otra vez.', turnos: [
      { t: "What's your name?", es: '¿Cómo te llamas?', r: [["I'm {N}.", '', "I'm"]], luego: ['Yes. Yesterday, too.', 'Sí. Ayer también.'] },
      { t: 'Room ten?', es: '¿Habitación diez?', r: [['No. Room twelve, please.'], ['Yes, room ten, please.']], luego: ["No, no. You're room twelve.", 'No, no. Tú eres la doce.'] },
      { q: 'kevin', f: 'recepcion', t: 'Sorry! What time is it?', es: '¡Perdón! ¿Qué hora es?', r: [["It's nine o'clock."], ["It's late."]], luego: ['Oh, no. Good night!', '¡Ay, no! ¡Buenas noches!'] } ] },
    { k: 'escena', b: [
      ['pasillo', 'otis', '', 'Room twelve.', 'Habitación doce.', { fx: 'pasos', nar: 'Otis te acompaña sin abrir los ojos.' }],
      ['pasillo', 'otis', 'w', "Hello. It's me.", 'Hola. Soy yo.', { voz: 'yo', ticket: 'nota1', nar: 'Debajo de la puerta hay una nota. Y esa es tu letra.', fx: 'uh' }],
      ['pasillo', 'kevin', 'w', "There's a person in room twelve!", '¡Hay una persona en la habitación doce!', { nar: 'Adentro se oyen pasos.', fx: 'pasos' }] ] }
  ], gancho: 'Hay alguien en la 12. Se registró ayer, con tu nombre y con tu letra.' },

  /* ───────────── CLASE 6 ───────────── */
  { id: 6, f: 'pasillo', amb: 'misterio', luz: 'noche', gente: ['vera', 'otis', 'kevin', 'yo', X], pelis: ['banera', 'ventana'], tit: "There's a…", sub: 'Decir qué hay y dónde está', puede: 'Dices qué hay, qué no hay y dónde está', figs: ['metafora', 'personificacion'],
    pista: ['El abrigo amarillo', 'Kevin vio salir a quien durmió en la 12. Llevaba un impermeable amarillo.'], fuera: ['vera'], pasos: [
    { k: 'antes', f: 'recepcion', b: [['s_motel', 'Tu carro murió y dormiste en el motel de al lado.'], ['c_doce', 'Aquí, si dices una hora, es esa hora.'], ['f_pasillo', 'En la 12 hay alguien. Se registró ayer, con tu nombre.']] },
    { k: 'escena', b: [
      ['cuarto', null, '', 'Hello?', '¿Hola?', { voz: 'yo', fx: 'puerta', nar: 'Nadie. Una cama sin hacer, una lámpara y una bañera que no debería estar ahí.' }],
      ['cuarto', 'otis', '', x === 'moon' ? "There's a moon in the bathtub." : `There's ${N} in the bathtub.`, `Hay ${x === 'moon' ? 'una luna' : v.es} en la bañera.`, { nar: 'Otis hablaba dormido.', fx: 'uh' }],
      ['cuarto', X, '', 'Hello, Nine.', 'Hola, Nueve.', { peli: 'banera', nar: `Pero lo dijo en inglés. Y ahora ${v.nom} está en tu bañera.` }],
      ['cuarto', 'vera', 'w', "There's no horse in my motel!".replace('horse', sinArt(N)), `¡No hay ${v.es.replace('un ', 'ningún ').replace('la luna', 'ninguna luna')} en mi motel!`, { nar: `Demasiado tarde. ${v.nom} ya pidió toallas.` }] ] },
    { k: 'meta', m: 'telon', fig: 'metafora', cosas: ['lampc', 'fishc', 'maleta'], tx: '«There’s a…» es un telón. Se abre, y lo que digas detrás aparece en el escenario.' },
    { k: 'cartas', f: 'cuarto', q: 'vera', cara: 'w', di: ['Hot! Hot! Open the window!', '¡Qué calor! ¡Abre la ventana!'], meta: 'La habitación no tiene ventana. Haz que haya una.', mano: ['theresa', 'theresno', 'window', 'bed', 'fishc', 'its'], ok: ['hay:window'], pista: 'Abre el telón (There’s a) y di lo que quieres que aparezca.',
      bien: [['cuarto', 'vera', '', 'Nice window.', 'Bonita ventana.', { peli: 'ventana', nar: 'Es la primera reforma del motel desde 1987.' }]] },
    { k: 'random', de: 6 },
    { k: 'meta', m: 'caja', fig: 'personificacion', cosa: 'egg', mueble: 'suitcase', tx: 'IN, ON y UNDER son tres amigos en una mudanza: uno se mete, otro se sienta encima y el otro se esconde debajo.' },
    { k: 'busca', de: 'motel', tx: 'Quien durmió aquí escondió cosas por todo el cuarto. Otis sabe dónde, porque habla dormido.' },
    { k: 'cartas', f: 'cuarto', q: X, di: ['Water! Water! Water!', '¡Agua! ¡Agua! ¡Agua!'], meta: `${v.nom} dejó la llave abierta y el cuarto se está inundando. Haz que no haya agua.`, mano: ['theresa', 'theresno', 'agua', 'window', 'fishc', 'its'], ok: ['nohay:agua'], pista: 'Ahora el telón se cierra: There’s no…',
      bien: [['cuarto', X, '', 'No water. No fun.', 'Sin agua no tiene gracia.', { fx: 'magia', nar: `${v.nom} se queda sentado en la bañera seca, por orgullo.` }]] },
    { k: 'charla', f: 'pasillo', q: 'kevin', tx: 'Kevin asoma la cabeza. Tiene algo que contarte y muchísimo miedo.', turnos: [
      { t: "There's a person under my bed!", es: '¡Hay una persona debajo de mi cama!', r: [['Who is it?'], ['Where?']], luego: ["It's a hat. Sorry.", 'Es un sombrero. Perdón.'] },
      { t: 'Yesterday, in room twelve, a person!', es: '¡Ayer, en la habitación doce, una persona!', r: [["What's the name?"], ['Who?']], luego: ['A yellow coat.', 'Un abrigo amarillo.'], nar: 'Miras tu impermeable. Es amarillo.' },
      { t: 'Is there a key on your bed?', es: '¿Hay una llave en tu cama?', r: [["No, there's no key."], ["Yes, there's a key."]], luego: ['Look under the bed.', 'Mira debajo de la cama.'] } ] },
    { k: 'escena', b: [
      ['cuarto', 'yo', 'w', 'Look under the bed.', 'Mira debajo de la cama.', { ticket: 'nota2', nar: 'Otra nota, pegada en la lámpara. La misma letra: la tuya.', fx: 'uh' }],
      ['cuarto', 'otis', 'w', "There's a suitcase under the bed.", 'Hay una maleta debajo de la cama.', { y: ['suitcase'], fx: 'retumba', nar: 'Pesa. Y tiene una etiqueta con tu nombre.' }] ] }
  ], gancho: 'Debajo de la cama hay una maleta con tu nombre. Tú no trajiste ninguna.' },

  /* ───────────── CLASE 7 ───────────── */
  { id: 7, f: 'cuarto', amb: 'cocina', luz: 'alba', gente: ['vera', 'otis', 'kevin', 'yo', X], pelis: ['maletas'], tit: 'Whose is this?', sub: 'Decir de quién es algo', puede: 'Dices de quién es cada cosa y lo preguntas', figs: ['metafora'],
    pista: ['La maleta', 'Todo lo de adentro es tuyo. Hasta una foto tuya aquí, con fecha de ayer.'], fuera: ['vera', 'otis', X], pasos: [
    { k: 'antes', f: 'recepcion', b: [['f_cuarto', 'En la 12 durmió alguien con tu nombre.'], ['f_pasillo', 'Kevin vio salir un abrigo amarillo.'], ['suitcase', 'Debajo de la cama había una maleta con tu nombre.']] },
    { k: 'escena', b: [
      ['recepcion', 'kevin', '', "It's my suitcase!", '¡Es mi maleta!', { nar: 'Kevin quería ayudar. Lo dijo en inglés y en plena recepción.', fx: 'grito' }],
      ['recepcion', 'kevin', 'w', 'No! No! Not all!', '¡No! ¡No! ¡Todas no!', { peli: 'maletas', nar: 'Lo que dices que es tuyo, viene contigo. Todas las maletas del motel lo creyeron.' }],
      ['recepcion', 'vera', '', "It's your problem.", 'Es problema tuyo.', { y: ['suitcase'], nar: 'Y ahora, técnicamente, también es dueño de un problema.' }] ] },
    { k: 'meta', m: 'iman', fig: 'metafora', items: [['llave', 'otis', ['my', 'your']], ['gorra', 'kevin', ['my', 'his']], ['abrigo', 'vera', ['my', 'her']]], tx: 'MY es un imán en tu pecho. YOUR, un imán en el pecho de quien tienes delante.', tx2: 'Si hablas de otra persona, el imán cambia: HIS si es de él, HER si es de ella.' },
    { k: 'cartas', f: 'pasillo', q: 'otis', di: ['The door! The key!', '¡La puerta! ¡La llave!'], meta: 'La llave de la 12 está en lo alto y nadie la alcanza. Di que es tuya y vendrá sola.', mano: ['its', 'my', 'your', 'llave', 'gorra', 'his'], ok: ['es_my:llave'], pista: 'It’s, el imán de tu pecho y la cosa.',
      bien: [['pasillo', 'otis', '', 'Good catch.', 'Buena atrapada.', { y: ['key'], fx: 'moneda', nar: 'Te da en la frente, pero viene.' }]] },
    { k: 'duenos', de: 'motel', tx: 'La recepción está llena de cosas perdidas. Dicen de quién es cada una, pero no siempre lo dice el dueño.' },
    { k: 'random', de: 7 },
    { k: 'cartas', f: 'pasillo', q: 'kevin', cara: 'w', di: ['My hat! Where is my hat?', '¡Mi sombrero! ¿Dónde está mi sombrero?'], meta: 'Lo tienes puesto tú. Devuélveselo antes de que llore.', mano: ['its', 'my', 'your', 'her', 'gorra', 'llave'], ok: ['es_your:gorra'], pista: 'Hablas con Kevin: el imán tiene que estar en SU pecho.',
      bien: [['pasillo', 'kevin', '', 'Thank you! My hat!', '¡Gracias! ¡Mi sombrero!', { y: ['hat'], fx: 'magia', nar: 'Un fantasma con sombrero da el doble de miedo. A él, por lo menos.' }]] },
    { k: 'cartas', f: 'cuarto', q: 'vera', di: ["There's a suitcase here.", 'Aquí hay una maleta.'], meta: 'La maleta de debajo de la cama. Pregúntale de quién es.', mano: ['whose', 'who', 'isthis', 'its', 'my', 'maleta'], ok: ['dequien'], pista: 'WHOSE pregunta por el dueño: ¿de quién es esto?',
      bien: [['cuarto', 'vera', '', "It's your suitcase. Yesterday!", 'Es tu maleta. ¡Ayer!', { y: ['suitcase'], nar: 'Dice que la subiste tú. Que no quisiste ayuda. Que fuiste bastante amable.' }]] },
    { k: 'charla', f: 'cuarto', q: 'otis', tx: 'Otis abre la maleta. Ve sacando cosas.', turnos: [
      { t: 'Is this your coat?', es: '¿Este es tu abrigo?', r: [["Yes, it's my coat."], ["No, it's her coat."]], luego: ["It's wet.", 'Está mojado.'], nar: 'Un impermeable amarillo, idéntico al que llevas puesto. Mojado.' },
      { t: 'Is this your book?', es: '¿Este es tu libro?', r: [["Yes, it's my book."], ["It's not my book."]], luego: ['Your name is here.', 'Aquí está tu nombre.'] },
      { t: 'And this? Who is this?', es: '¿Y esto? ¿Quién es?', r: [["It's me."], ["It's you."]], luego: ["It's you and me. Yesterday.", 'Somos tú y yo. Ayer.'], nar: 'Una foto. Otis, dormido. Y a su lado tú, saludando a la cámara.' } ] },
    { k: 'escena', b: [
      ['cuarto', 'yo', 'w', 'See you yesterday.', 'Nos vemos ayer.', { ticket: 'nota3', nar: 'La última nota estaba en el fondo. No tiene sentido. Todavía.', fx: 'uh' }],
      ['recepcion', 'vera', 'w', 'Your name… Where is it?', 'Tu nombre… ¿Dónde está?', { ticket: 'registro2', nar: 'En el registro, tu nombre se está borrando.', fx: 'chispa' }] ] }
  ], gancho: 'La maleta es tuya. La trajiste ayer. Lo único raro es que todavía no lo has hecho.' },

  /* ───────────── CLASE 8 ───────────── */
  { id: 8, f: 'recepcion', amb: 'misterio', luz: 'noche', gente: ['vera', 'otis', 'kevin', 'yo', X], pelis: ['ayer', 'dobles'], tit: 'Check out', sub: 'Nada nuevo: usarlo todo', puede: 'Te registras en un hotel: nombre, habitación, hora y lo que necesitas', figs: ['personificacion', 'metafora'],
    pista: ['Quien duerme en la 12', '{N}. Ayer. A las nueve.'], fuera: ['vera', 'otis', 'kevin', X], pasos: [
    { k: 'antes', f: 'recepcion', b: [['f_recepcion', 'Alguien se registró ayer con tu nombre y tu letra.'], ['suitcase', 'Dejó tu maleta, tu abrigo y una foto contigo.'], ['f_pasillo', 'Y tu nombre se está borrando del libro.']] },
    { k: 'escena', b: [
      ['recepcion', 'vera', '', 'No name, no room.', 'Sin nombre no hay habitación.', { ticket: 'registro2', nar: 'Si nadie se registró ayer, hoy no hay cama. Ni motel, ni tú aquí.' }],
      ['pasillo', 'otis', 'w', 'My hand! Where is my hand?', '¡Mi mano! ¿Dónde está mi mano?', { c: 'tiembla', nar: 'Otis abre los ojos por primera vez. Se le está borrando una mano.', fx: 'grito' }],
      ['pasillo', 'kevin', '', "It's you. In room twelve. It's you!", 'Eres tú. En la doce. ¡Eres tú!', { fx: 'uh', nar: 'El fantasma lo entiende primero. Alguien tiene que ir a ayer y registrarse con tu nombre.' }] ] },
    { k: 'mano', tx: 'Tres problemas y diez cartas. La que uses no vuelve: piensa en el último antes de gastar en el segundo.', mano: ['its', 'its', 'n9', 'oclock', 'yesterday', 'theresa', 'my', 'your', 'llave', 'gorra'], retos: [
      { f: 'recepcion', q: 'vera', cara: 'w', di: ["Your name! It's not here!", '¡Tu nombre! ¡No está aquí!'], meta: 'Hay que registrarse ayer. Di que son las nueve. Y después di qué día.', ok: ['ayer:n9'], pista: 'La hora de siempre (It’s nine o’clock) y al final, YESTERDAY.', ve: { f: 'recepcion', peli: 'ayer' } },
      { f: 'pasillo', q: 'otis', di: ['No key! Room twelve, no key!', '¡No hay llave! ¡La doce no tiene llave!'], meta: 'Estás en ayer y la 12 está cerrada. Consigue una llave.', ok: ['hay:llave', 'es_my:llave'], pista: 'Puedes hacer que haya una o decir que es tuya. Una de las dos te va a hacer falta después.' },
      { f: 'cuarto', q: 'kevin', cara: 'w', di: ['My hat! My hat!', '¡Mi sombrero! ¡Mi sombrero!'], meta: 'Ayer también lo había perdido. Si no se lo devuelves, no te va a ayudar.', ok: ['es_your:gorra'], pista: 'Hablas con él: IT’S, el imán en su pecho y la cosa.' } ] },
    { k: 'charla', f: 'recepcion', q: 'vera', tx: 'Son las nueve de ayer. Vera te mira por primera vez en su vida.', turnos: [
      { t: "Good evening. What's your name?", es: 'Buenas noches. ¿Cómo te llamas?', r: [["I'm {N}.", '', "I'm"]], luego: ['Nice to meet you.', 'Mucho gusto.'] },
      { t: 'Where are you from?', es: '¿De dónde eres?', r: [["I'm from {C}.", '', "I'm from {C}."]], luego: ['Oh, nice!', '¡Ay, qué bien!'] },
      { t: 'Room ten or room twelve?', es: '¿La diez o la doce?', r: [['Room twelve, please.'], ['Room ten, please.']], luego: ["Room twelve. There's a bathtub.", 'La doce. Tiene bañera.'] },
      { t: 'What time is it, please?', es: '¿Qué hora es, por favor?', r: [["It's nine o'clock."], ["It's late."]], luego: ['Thank you. Good night.', 'Gracias. Buenas noches.'] },
      { q: 'otis', t: 'Whose is this suitcase?', es: '¿De quién es esta maleta?', r: [["It's my suitcase."], ["It's your suitcase."]], luego: ['Okay. A photo?', 'Está bien. ¿Una foto?'], nar: 'Otis saca una cámara. Tú saludas. Ya sabes cómo queda la foto.' } ] },
    { k: 'notas', f: 'cuarto', tx: 'Deja las tres notas para que mañana las encuentres tú.', items: [['key', 'Debajo de la puerta de la 12, para saludar:', "Hello. It's me.", 'Hola. Soy yo.'], ['lampara', 'En la lámpara, para que encuentres la maleta:', 'Look under the bed.', 'Mira debajo de la cama.'], ['suitcase', 'En el fondo de la maleta, para despedirte:', 'See you yesterday.', 'Nos vemos ayer.']] },
    { k: 'random', de: 6 },
    { k: 'escena', final: 1, b: [
      ['pasillo', 'yo', 'w', 'Hello?', '¿Hola?', { fx: 'pasos', nar: 'Alguien viene por el pasillo. Impermeable amarillo, cara de no entender nada.' }],
      ['pasillo', 'yo', '', "It's you.", 'Eres tú.', { peli: 'dobles', nar: 'Te cruzas contigo. Se dan la mano. Uno de los dos ya sabe inglés.' }],
      ['recepcion', 'vera', '', 'Room twelve. Paid. Check out!', 'Habitación doce. Pagada. ¡Salida!', { ticket: 'registro3', fx: 'sello', nar: 'Tu nombre vuelve al libro, firme, como si siempre hubiera estado ahí.', m: 'dia' }],
      ['cuarto', 'otis', '', 'Good night, Kevin.', 'Buenas noches, Kevin.', { nar: 'Otis tiene otra vez dos manos. Las usa para arroparlo.' }],
      ['cuarto', 'kevin', '', "It's my bed. Good night.", 'Es mi cama. Buenas noches.', { fx: 'magia', nar: 'Kevin llevaba desde 1962 sin pegar ojo. Solo quería que alguien le dijera la hora.' }] ] }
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
      ['egg', 'Do you want ice cream, cactus?', '¿Quieres helado, cactus?', [['cactus', 'icecream', 'mano'], ['cactus', 'water', 'mano'], ['egg', 'coffee', 'mano']]], ['fish', "I don't want water. I want coffee.", 'No quiero agua. Quiero café.', [['fish', 'coffee', 'mano'], ['fish', 'water', 'mano'], ['banana', 'coffee', 'mano']]]],
  5: [['phone', 'Room seven. I want coffee.', 'Habitación siete. Quiero café.', [['coffee', 0, 0, 7], ['coffee', 0, 0, 11], ['hat', 0, 0, 7]]], ['lamp', "It's late. I'm an egg.", 'Es tarde. Soy un huevo.', [['egg'], ['lamp'], ['mug']]], ['phone', "It's nine o'clock. Where is my apple?", 'Son las nueve. ¿Dónde está mi manzana?', [['apple', 0, 0, '9:00'], ['apple', 0, 0, '5:00'], ['key', 0, 0, '9:00']]],
      ['fish', 'Room twelve. No, sorry! Room two.', 'Habitación doce. ¡No, perdón! La dos.', [['key', 0, 0, 2], ['key', 0, 0, 12], ['key', 0, 0, 10]]]],
  6: [['pigeon', "There's a fish on my hat.", 'Hay un pez encima de mi sombrero.', [['hat', 'fish', 'cabeza'], ['fish', 'hat', 'cabeza'], ['hat', 'egg', 'cabeza']]], ['mug', "There's no coffee. There's a cactus.", 'No hay café. Hay un cactus.', [['cactus'], ['coffee'], ['cactus', 'coffee', 'mano']]], ['egg', "There's a pigeon under the apple.", 'Hay una paloma debajo de la manzana.', [['pigeon', 'apple', 'cabeza'], ['apple', 'pigeon', 'cabeza'], ['cactus', 'apple', 'cabeza']]],
      ['banana', "There's a phone under the fish.", 'Hay un teléfono debajo del pez.', [['phone', 'fish', 'cabeza'], ['fish', 'phone', 'cabeza'], ['phone', 'hat', 'cabeza']]]],
  7: [['banana', "It's my apple. It's not your apple, cactus.", 'Es mi manzana. No es tu manzana, cactus.', [['banana', 'apple', 'mano'], ['cactus', 'apple', 'mano'], ['banana', 'cactus', 'mano']]], ['egg', "It's not my key. It's your key, fish.", 'No es mi llave. Es tu llave, pez.', [['fish', 'key', 'mano'], ['egg', 'key', 'mano'], ['fish', 'apple', 'mano']]],
      ['phone', "I'm the lamp. It's my hat.", 'Soy la lámpara. Es mi sombrero.', [['lamp', 'hat', 'cabeza'], ['egg', 'hat', 'cabeza'], ['lamp', 'apple', 'cabeza']]], ['mug', "It's your ice cream, pigeon.", 'Es tu helado, paloma.', [['pigeon', 'icecream', 'mano'], ['mug', 'icecream', 'mano'], ['pigeon', 'coffee', 'mano']]]]
};
/* ── OBJETOS PERDIDOS: sale uno al azar al terminar cada clase ── */
const PERDIDOS = {
  breakfast: ["I'm breakfast.", 'Soy el desayuno.'], banana: ["Hello? I'm not a phone.", '¿Hola? No soy un teléfono.'], pigeon: ["I'm from New York.", 'Soy de Nueva York.'], mug: ["I'm coffee and I want coffee.", 'Soy café y quiero café.'],
  fish: ["What's your name? I'm Mr. Fish.", '¿Cómo te llamas? Soy el señor Pez.'], egg: ["I'm an egg from Florida.", 'Soy un huevo de Florida.'], lamp: ['Who are you? No light for you.', '¿Quién eres? No hay luz para ti.'], cactus: ['Do you want a hug?', '¿Quieres un abrazo?']
};
/* después del final: la puerta a la unidad 2 */
const SECRETO = [['motel', null, '', 'Room twelve? You’re late.'.replace('’', "'"), '¿Habitación doce? Llegas tarde.', { voz: 'phone', fx: 'timbre', nar: 'Tu carro sigue muerto. Pero en el motel de al lado te están esperando. Y tú no reservaste nada.' }]];
/* ── LA RUTA. Una unidad con «ids» ya se puede jugar; las demás tienen su sitio y se abrirán después ──
   pal: paleta en css/app.css · base: decorado por defecto · sosp: sospechosos del tablero [dibujo, nombre, x, y, giro] ('X' es lo que pidió el alumno) */
const UNIDADES = [
  { id: 1, ids: [1, 2, 3, 4], pal: '1', img: 'u1', n: 'Table 9', lugar: 'Un diner de carretera', d: 'Presentarte, decir de dónde eres y pedir', entrar: 'Entrar al diner', intro: 'Un diner de carretera. Un pedido imposible. Un reloj que no pasa de las 3:07.', cerrado: 'Caso cerrado. Son las 3:08.', gancho: 'Alguien hizo un pedido imposible y no lo pagó.',
    caso: x => `¿Quién pidió ${VAR[x].es}?`, papel: x => `No. 9 · 3:06 AM<br>«${VAR[x].pide}»`, sello: 'PAID', sosp: [['walt', 'Walt', 6, 5, -4], ['june', 'June', 68, 4, 3], ['earl', 'Earl', 5, 58, 3], ['dot', 'Dot', 69, 58, -3]],
    reglas: [['Lo que dices en inglés se cumple.', 'Al pie de la letra.'], ['Decir tu nombre', 'te devuelve a ser tú.'], ['Con una cuenta abierta,', 'el reloj no avanza y nadie sale.']],
    final: 'Fuiste tú, {N}', finalTx: 'Empezaste sin entender una pregunta y terminaste contestándola. Son las 3:08.', secreto: SECRETO },
  { id: 2, ids: [5, 6, 7, 8], pal: '2', amb: 'motel', base: 'recepcion', guia: 'vera', img: 'u2', n: 'Room 12', lugar: 'Un motel de carretera', d: 'Los números, la hora, lo que hay y de quién es', entrar: 'Entrar al motel', intro: 'Alguien se registró ayer con tu nombre. Y con tu letra.', cerrado: 'Caso cerrado. Nos vemos ayer.', gancho: 'Alguien se registró con tu nombre. Ayer.',
    caso: () => '¿Quién duerme en la 12?', papel: () => 'Room 12<br>Tu nombre<br>AYER', sello: 'PAID', caja: 'Vera saca la caja de objetos perdidos. Algo ronca dentro.', sosp: [['vera', 'Vera', 6, 5, -4], ['kevin', 'Kevin', 68, 4, 3], ['otis', 'Otis', 5, 58, 3], ['X', '', 69, 58, -3]],
    reglas: [['La hora que dices', 'es la hora que es.'], ['Lo que dices que hay,', 'lo hay.'], ['Lo que dices que es tuyo,', 'viene volando.']],
    final: 'Eras tú, {N}. Ayer.', finalTx: 'Fuiste a ayer, te registraste y te dejaste las pistas. En inglés.',
    secreto: [['dia', null, '', 'Last call. Gate three.', 'Última llamada. Puerta tres.', { voz: 'phone', fx: 'timbre', nar: 'Tu carro arranca a la primera. Entonces suena el teléfono: tu vuelo sale en una hora. No compraste ningún vuelo.', m: 'dia' }]] },
  { id: 3, img: 'u3', n: 'Gate 3', lugar: 'Un aeropuerto sin aviones', d: 'Direcciones, transporte y lo que puedes hacer', gancho: 'El vuelo está retrasado desde hace once años.', clases: ['Where is it?', 'Can you…?', 'Left or right?', 'Now boarding'] },
  { id: 4, img: 'u4', n: 'Aisle 5', lugar: 'Un supermercado de 24 horas', d: 'Comprar, cantidades y precios', gancho: 'El pasillo 5 no sale en el plano.', clases: ['How much?', 'Some, any, none', 'I need…', 'Cash or card?'] },
  { id: 5, img: 'u5', n: 'Screen 2', lugar: 'Un autocine', d: 'Gustos, rutinas y describir lo que ves', gancho: 'La película de esta noche eres tú.', clases: ['Do you like it?', 'Every day', 'What is happening?', 'The end'] }
];
/* ── las escenas que se cumplen: [título, sonidos [segundo, cuál]]. Las de VARIAS tienen una versión por pedido ── */
const PELIS = { gallina: ['I’m a chicken!', [[0, 'golpes'], [.8, 'magia'], [1.1, 'grito']]], llave: ['I’m a key.', [[.6, 'magia'], [1.3, 'carta'], [1.5, 'cerradura']]], sol: ['I’m the sun.', [[.1, 'chispa'], [.9, 'magia'], [.95, 'bien']]], cae: ['Hello, order.', [[.3, 'grito'], [.75, 'retumba']]], alaska: ['I’m from Alaska.', [[.4, 'puerta'], [.5, 'viento'], [1.2, 'viento']]], panquecas: ['A million pancakes!', [[.6, 'golpes'], [1, 'retumba'], [1.6, 'golpes'], [2.3, 'ding']]], ohio: ['Goodbye, June.', [[.1, 'puerta'], [.8, 'pasos'], [1.7, 'pasos']]], despierta: ['Tick, tock!', [[0, 'tictac'], [1.4, 'ding'], [1.45, 'bien']]],
  doce: ['It’s twelve o’clock.', [[.2, 'tictac'], [1, 'chispa'], [1.3, 'uh']]], siete: ['It’s seven o’clock.', [[.2, 'tictac'], [.9, 'magia'], [1.4, 'bien'], [1.6, 'golpes']]], banera: ['In the bathtub.', [[.4, 'retumba'], [.8, 'magia'], [1.3, 'grito']]], ventana: ['There’s a window.', [[.4, 'golpes'], [.8, 'magia'], [1.1, 'bien']]], maletas: ['It’s my suitcase!', [[.4, 'pasos'], [.9, 'golpes'], [1.5, 'retumba']]], ayer: ['Nine o’clock. Yesterday.', [[0, 'tictac'], [.6, 'viento'], [1.5, 'magia']]], dobles: ['It’s you.', [[.1, 'pasos'], [1.1, 'ding'], [1.4, 'bien']]] };
const VARIAS = ['cae', 'banera'];
/* ── dónde están las cosas y de quién son ── */
const BUSCA = { motel: { f: 'cuarto', q: 'otis', cosas: ['llave', 'gorra', 'lampc'], ultima: 'fishc', sitios: { sobre: ['bed', 'on', 'on the bed', 'encima de la cama'], bajo: ['bed', 'under', 'under the bed', 'debajo de la cama'], ban: ['banera', 'in', 'in the bathtub', 'en la bañera'], mal: ['suitcase', 'in', 'in the suitcase', 'en la maleta'] } } };
const DUENOS = { motel: { f: 'recepcion', g: ['yo', 'otis', 'vera', 'kevin'], r: [
  ['vera', "It's my coffee.", 'Es mi café.', 'vera', 'coffee', 'Lo dice Vera y dice MY: el imán está en su pecho.'], ['vera', "It's your coat.", 'Es tu abrigo.', 'yo', 'abrigo', 'Vera habla contigo y dice YOUR: el imán está en tu pecho.'],
  ['kevin', "It's his key.", 'Es la llave de él.', 'otis', 'llave', 'Si fuera de Kevin, diría MY. Habla de otro hombre: HIS.'], ['otis', "It's his hat.", 'Es el sombrero de él.', 'kevin', 'gorra', 'Si fuera de Otis, diría MY. Habla de otro: HIS.'],
  ['otis', "It's her lamp.", 'Es la lámpara de ella.', 'vera', 'lampc', 'HER es de ella. ¿Quién es «ella» aquí?'], ['kevin', "It's my suitcase.", 'Es mi maleta.', 'kevin', 'maleta', 'Lo dice Kevin y dice MY: es suya.']] } };
/* los tres colados de la puerta y los clientes de la bandeja */
const MAL = { f: 'puerta', q: ['cactus', 'pigeon', 'breakfast'], l: ['texas', 'alaska', 'newyork'], n: { cactus: 'el cactus', pigeon: 'la paloma', breakfast: 'el desayuno' } };
const REP = { 1: { f: 'mesa', q: ['june', 'walt', 'cactus'], n: ['coffee', 'pancakes', 'water', 'icecream'], es: { june: 'June', walt: 'Walt', cactus: 'el cactus' }, pide([a, b, c]) { const o = (x, y) => { const L = [x, y].sort((i, j) => this.n.indexOf(i) - this.n.indexOf(j)); return [...FR.o(...L), L]; }; return { june: [...FR.quiero(a), [a]], walt: o(a, b), cactus: o(b, c) }; } } };
/* las palabras de cada clase, para repasarlas */
const VOCAB = { 1: ['im', 'who', 'whats', 'coffee', 'key', 'sun', 'hat', 'pancakes'], 2: ['youre', 'areyou', 'from', 'where', 'texas', 'alaska', 'florida', 'newyork'], 3: ['iwant', 'please', 'do', 'what', 'water', 'icecream', 'apple'], 4: [], 5: ['its', 'time', 'oclock', 'n3', 'n7', 'n9', 'n12'], 6: ['theresa', 'theresno', 'window', 'bed', 'agua', 'lampc'], 7: ['my', 'your', 'his', 'her', 'whose', 'maleta', 'abrigo'], 8: ['yesterday'] };
/* palabra → español, al tocarla en un globo */
const DIC = { 'alaska': 'Alaska', 'hmm': 'mmm', 'ding': 'ding: suena el timbre', 'oh': 'oh', 'motel': 'motel', 'york': 'York', 'cactus': 'cactus', 'pigeon': 'paloma', "o'clock": 'en punto', "there's": 'hay', there: 'hay (there is)', yesterday: 'ayer', window: 'ventana', bed: 'cama', bathtub: 'bañera', suitcase: 'maleta', coat: 'abrigo', yellow: 'amarillo', whose: 'de quién', his: 'su (de él)', her: 'su (de ella)', in: 'en, dentro de', on: 'encima de', under: 'debajo de', seven: 'siete', ten: 'diez', eleven: 'once', three: 'tres', two: 'dos', look: 'mirar', see: 'ver', morning: 'mañana', evening: 'noche (al llegar)', night: 'noche', sorry: 'perdón', photo: 'foto', book: 'libro', hand: 'mano', lamp: 'lámpara', all: 'todas', too: 'también', problem: 'problema', wet: 'mojado', call: 'llamada', last: 'última', gate: 'puerta de embarque', check: 'cuenta (check out: dejar el hotel)', out: 'fuera', catch: 'atrapada', boo: 'bu',  hello: 'hola', goodbye: 'adiós', "i'm": 'soy / estoy', i: 'yo', am: 'soy / estoy', "you're": 'eres / estás', you: 'tú', are: 'eres / estás', who: 'quién', what: 'qué', "what's": 'cuál es', where: 'dónde', from: 'de (origen)', your: 'tu', name: 'nombre', is: 'es / está', this: 'este / esto', "it's": 'es', it: 'lo / eso', not: 'no', me: 'yo / a mí', no: 'no', yes: 'sí', please: 'por favor', thank: 'gracias (thank you)', want: 'querer', do: 'abre la pregunta', "don't": 'no', table: 'mesa', nine: 'nueve', four: 'cuatro', twelve: 'doce', room: 'habitación', late: 'tarde', coffee: 'café', light: 'luz', pancakes: 'panquecas', water: 'agua', hat: 'sombrero', key: 'llave', sun: 'sol', the: 'el / la', a: 'un / una', an: 'un / una', apple: 'manzana', ice: 'hielo (ice cream: helado)', cream: 'crema (ice cream: helado)', horse: 'caballo', moon: 'luna', sandwich: 'sándwich', chicken: 'gallina / cobarde', like: 'como (se parece)', oven: 'horno', say: 'decir', get: 'conseguir', million: 'millón', open: 'abierta / abre', paid: 'pagada', home: 'casa', one: 'una', new: 'nueva', person: 'persona', clean: 'limpiar', exit: 'salida', at: 'a / en', hot: 'caliente / calor', here: 'aquí', know: 'saber / conocer', good: 'bueno / bien', and: 'y', or: 'o', for: 'para', order: 'pedido', big: 'grande', help: 'ayuda', again: 'otra vez', door: 'puerta', okay: 'está bien', nice: 'agradable', meet: 'conocer', to: 'a', anything: 'algo', else: 'más', happy: 'feliz', my: 'mi', friend: 'amigo / amiga', more: 'más', time: 'tiempo', cowboy: 'vaquero', fish: 'pez', egg: 'huevo', breakfast: 'desayuno', phone: 'teléfono', hug: 'abrazo', kitchen: 'cocina', sky: 'cielo', quiet: 'silencio', huh: '¿eh?', tick: 'tic', tock: 'tac', click: 'clic', brrr: '(suena a frío)' };
if (typeof module !== 'undefined') module.exports = { HISTORIA, RAROS, PERDIDOS, SECRETO, PROLOGO, VOCAB, DIC, FIG, UNIDADES, BUSCA, DUENOS, MAL, REP, PELIS, VARIAS };
