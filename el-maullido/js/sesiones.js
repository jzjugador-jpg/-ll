/* LAS 16 SESIONES.
   mis: dos misiones, elige el alumno. Cada turno: [lo que oye, inglés, comienzo (primera pista), modelo, inglés, lo que pasa después, inglés, estructuras, dibujo opcional]
   def: la escalera de la exageración. n1 = frase corta; n2 = tres opciones «tan… que»; n3 = dos razones «porque» que se enganchan a la elegida.
        Opción: [icono, decorado, escena, efectos, frase, inglés]
   g: el guion del profe (solo se ve en su mando). */
const SES = [];
const S = o => SES.push(Object.assign({ n: SES.length + 1, sem: Math.floor(SES.length / 4) + 1 }, o));
const SEMANAS = [['El acusado', 'The accused'], ['La noche del crimen', 'The night of the crime'], ['Lo que nadie vio', 'What nobody saw'], ['La leyenda', 'The legend']];
const PERRO = { k: 'fiscal', quien: '🐶', nom: ['El fiscal Perro', 'Prosecutor Dog'], f: 'juzgado', t: ['Defender el caso', 'Defend the case'], s: ['El fiscal acusa. Tú contestas.', 'The prosecutor accuses. You answer.'] };
const TEST = (quien, nom, f) => ({ k: 'testigo', quien, nom, f, t: ['Interrogar a un testigo', 'Question a witness'], s: ['Tú preguntas. El testigo contesta.', 'You ask. The witness answers.'] });

S({ t: ['¿Quién destrozó el sofá?', 'Who destroyed the sofa?'], f: 'sala', port: 'b,50,33,44,n a,80,8,44,s',
  ch: ['¿Quién manda en tu casa: tú o los gatos?', 'Who is the boss at home: you or the cats?'], ch2: ['Dame una prueba.', 'Give me proof.'],
  comp: ['retrato'], mis: [],
  def: { c: ['El sofá está destrozado. Todos miran a {B}.', 'The sofa is destroyed. Everyone looks at {B}.'], e: 'ser',
    n1: { i: '{B} es muy…', o: ['', 'sala', 'b,50,33,42,d', '', '{B} es muy perezos{oB}.', '{B} is very lazy.'] },
    n2: { i: '{B} es tan perezos{oB} que…', o: [
      ['🚿', 'sala', 'b,50,8,70,d,tiembla 🚿,50,74,30', 'lluvia:💧', '{B} es tan perezos{oB} que duerme en la ducha.', '{B} is so lazy that {hB} sleeps in the shower.'],
      ['🕷️', 'sala', 'b,50,33,48,d 🕸️,34,54,34 🕸️,68,60,30 🕷️,30,30,14,flota 🕷️,72,34,12,flota', 'lluvia:🕷️', '{B} es tan perezos{oB} que las arañas viven en su cola.', '{B} is so lazy that spiders live in {hiB} tail.'],
      ['🥱', 'sala', 'b,50,33,46,h 😴,20,40,26,flota 😴,80,40,26,flota', 'noche', '{B} es tan perezos{oB} que no termina los bostezos.', '{B} is so lazy that {hB} doesn’t finish {hiB} yawns.']] },
    n3: { i: '…porque…', o: [
      ['👶', 'sala', 'b,50,6,96,d,crece 🍼,18,8,30 💤,78,62,30', 'terremoto lluvia:💤', 'porque nació cansad{oB}.', 'because {hB} was born tired.'],
      ['🧱', 'pasillo', 'b,50,4,92,s,crece 👀,50,80,14', 'terremoto noche', 'porque trabaja de noche: mira la pared.', 'because {hB} works nights: {hB} stares at the wall.']] } },
  g: { ch: 'Sin prisa y sin gramática. Di: «¿Quién manda en tu casa: tú o los gatos?» y cuenta hasta ocho en silencio. Si contesta con una palabra, di: «Dame una prueba». Si se encoge de hombros: «En mi casa mandaría el gato. ¿Y en la tuya?».',
    nu: 'Son adjetivos para sus gatos. Cuando salga la palabra, di: «¿Cuál de los dos es así?». Vale que mezcle inglés en la razón; no vale en la palabra.',
    co: 'Aquí no hay respuesta mala: opina él. Lo que marcas es si dice la frase entera con «es». Si solo dice «torpe», pregunta: «¿Quién?», y espera.',
    de: 'Primera vez que exagera. Haz tú una mala a propósito: «{B} es tan perezos{oB} que… duerme». Y pon cara de aburrimiento. Que te gane.' } });

S({ t: ['Desaparece una pizza entera', 'A whole pizza disappears'], f: 'cocina', port: 'a,44,8,62,o 🍕,74,20,34',
  ch: ['Ahora mismo, ¿qué tienes: hambre, sueño o frío?', 'Right now, what are you: hungry, sleepy or cold?'], ch2: ['¿Cuánto? Exagera.', 'How much? Exaggerate.'],
  comp: ['set'],
  mis: [Object.assign({ items: [
    ['«{A} está muy nervios{oA}. ¿Por qué?»', '“{A} is very nervous. Why?”', 'Está nervios{oA} porque tiene…', 'Está nervios{oA} porque tiene miedo de usted.', '{HA} is nervous because {hA} is scared of you.', 'El fiscal mueve la cola. No puede evitarlo.', 'The prosecutor wags his tail. He can’t help it.', 'tener estar porque'],
    ['«{B} está dentro de la caja de la pizza.»', '“{B} is inside the pizza box.”', 'Está en la caja porque…', 'Está en la caja porque tiene frío.', '{HB} is in the box because {hB} is cold.', 'El jurado toca la caja. Está calentita.', 'The jury touches the box. It’s warm.', 'tener estar porque'],
    ['«{A} tiene tomate en la nariz.»', '“{A} has tomato on {hiA} nose.”', 'No es tomate. Está roj{oA} porque…', 'No es tomate. Está roj{oA} porque tiene calor.', 'It’s not tomato. {HA} is red because {hA} is hot.', 'El juez prueba la nariz. Es tomate.', 'The judge tastes the nose. It’s tomato.', 'tener estar ser'],
    ['«Entonces, ¿quién tiene la culpa?»', '“So, whose fault is it?”', '… tiene la culpa.', 'El cocinero tiene la culpa: la pizza es demasiado buena.', 'It’s the cook’s fault: the pizza is too good.', 'El cocinero llora. Nadie sabe si de pena o de orgullo.', 'The cook cries. Nobody knows if it’s sadness or pride.', 'tener ser']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber dónde está {A}.', 'You want to know where {A} is.', '¿Dónde…?', '¿Dónde está {A}?', 'Where is {A}?', '«En la nevera. Con la luz encendida.»', '“In the fridge. With the light on.”', 'preg estar'],
    ['Quieres saber cómo está {B}.', 'You want to know how {B} is.', '¿Cómo…?', '¿Cómo está {B}?', 'How is {B}?', '«Está feliz. Eso es muy sospechoso.»', '“Happy. That is very suspicious.”', 'preg estar'],
    ['Quieres saber si {A} tiene hambre.', 'You want to know if {A} is hungry.', '¿Tiene…?', '¿{A} tiene hambre?', 'Is {A} hungry?', '«¿Ahora? Tiene hambre desde 2019.»', '“Now? {HA} has been hungry since 2019.”', 'preg tener'],
    ['Quieres saber qué tiene {B} en la boca.', 'You want to know what {B} has in {hiB} mouth.', '¿Qué…?', '¿Qué tiene {B} en la boca?', 'What does {B} have in {hiB} mouth?', '«Nada. Un trozo de caja.»', '“Nothing. A piece of the box.”', 'preg tener']] }, TEST('🐠', ['Testigo: el pez', 'Witness: the fish'], 'cocina'))],
  def: { c: ['La pizza ya no está. {A} tiene que explicarse.', 'The pizza is gone. {A} has some explaining to do.'], e: 'tener tan',
    n1: { i: '{A} tiene…', o: ['', 'cocina', 'a,50,6,66,h', '', '{A} tiene hambre.', '{A} is hungry.'] },
    n2: { i: '{A} tiene tanta hambre que…', o: [
      ['🪑', 'cocina', 'a,46,4,84,h 🪑,82,2,54,tiembla 🪑,16,2,46,r40', 'lluvia:🪑', '{A} tiene tanta hambre que se come las sillas.', '{A} is so hungry that {hA} eats the chairs.'],
      ['🥩', 'sala', 'a,24,6,66,s 🥩,58,24,60,flota', 'lluvia:🥩', '{A} tiene tanta hambre que mira el sofá y ve un bistec.', '{A} is so hungry that {hA} looks at the sofa and sees a steak.'],
      ['🐕', 'juzgado', 'a,34,4,72,s 🐶,74,8,54,salta', 'terremoto', '{A} tiene tanta hambre que su estómago ladra.', '{A} is so hungry that {hiA} stomach barks.']] },
    n3: { i: '…porque…', o: [
      ['⏱️', 'cocina', 'a,50,0,110,h,crece ⏱️,84,56,30,tiembla', 'terremoto lluvia:🍗', 'porque no come desde hace diez minutos.', 'because {hA} hasn’t eaten for ten minutes.'],
      ['🍽️', 'cocina', 'a,38,2,84,s,tiembla 🍽️,78,6,60,crece', 'terremoto lluvia:🍕', 'porque ve el fondo de su plato y es una emergencia.', 'because {hA} can see the bottom of {hiA} bowl and it’s an emergency.']] } },
  g: { ch: '«Ahora mismo, ¿qué tienes: hambre, sueño o frío?» Si dice «soy hambre» o «estoy hambre», no corrijas todavía: es el tema de hoy. Repite tú bien, como de paso: «Ah, tienes hambre».',
    nu: 'Todas van con «tiene». Después de destapar, que diga «tengo…» y cuándo: «Tengo sueño en matemáticas».',
    co: 'El error de siempre es «es hambre / está hambre». Di: «La mochila. ¿Qué lleva dentro?» y calla. No expliques más de una regla: hoy, tener = mochila.',
    mi: 'Haz tú de fiscal: voz grave, muy ofendido. Si elige interrogar, haz de pez: abre y cierra la boca antes de contestar. Si se bloquea, pista 1 y ocho segundos de silencio.',
    de: 'Si se queda en «tiene mucha hambre», sube la ceja: «¿Cuánta? ¿Se come la silla?».' } });

S({ t: ['El ladrón de calcetines', 'The sock thief'], f: 'pasillo', port: 'a,46,10,60,o 🧦,70,20,30',
  ch: ['¿Cuántos calcetines pierdes al año?', 'How many socks do you lose a year?'], ch2: ['¿Adónde van?', 'Where do they go?'],
  comp: ['bandeja', 'flecha'],
  mis: [Object.assign({ items: [
    ['«¿Adónde va {A} con ese calcetín?»', '“Where is {A} going with that sock?”', 'Va a…', 'Va a ayudar a mi abuela: tiene los pies fríos.', '{HA} is going to help my grandma: her feet are cold.', 'La abuela enseña los pies. Tiene cuatro calcetines puestos.', 'Grandma shows her feet. She’s wearing four socks.', 'ir tener'],
    ['«¿Puede {A} decir la verdad?»', '“Can {A} tell the truth?”', 'No puede porque…', 'No puede decir la verdad porque no habla español.', '{HA} can’t tell the truth because {hA} doesn’t speak Spanish.', 'El juez escribe: «Necesita clases».', 'The judge writes: “Needs lessons.”', 'modal porque'],
    ['«¿Por qué esconde calcetines debajo de la cama?»', '“Why does {hA} hide socks under the bed?”', 'Porque quiere…', 'Porque quiere hacer una colección.', 'Because {hA} wants to make a collection.', 'Un museo pide la dirección.', 'A museum asks for the address.', 'modal porque'],
    ['«¿Y qué va a hacer {A} ahora?»', '“And what is {A} going to do now?”', 'Va a…', 'Va a esconder la prueba. Digo… va a dormir.', '{HA} is going to hide the evidence. I mean… sleep.', 'Silencio en la sala. Alguien tose.', 'Silence in the room. Someone coughs.', 'ir']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber el nombre del ladrón.', 'You want the thief’s name.', '¿Quién…?', '¿Quién es el ladrón?', 'Who is the thief?', '«No sé su nombre. Tiene bigotes y mi calcetín.»', '“I don’t know the name. Whiskers, and my sock.”', 'preg ser'],
    ['Quieres saber el lugar de la prueba.', 'You want to know where the evidence is.', '¿Dónde…?', '¿Dónde está la prueba?', 'Where is the evidence?', '«En la lavadora. Dando vueltas.»', '“In the washing machine. Going around.”', 'preg estar'],
    ['Quieres saber qué quiere {A}.', 'You want to know what {A} wants.', '¿Qué…?', '¿Qué quiere {A}?', 'What does {A} want?', '«Los calcetines. Y el poder.»', '“The socks. And power.”', 'preg modal'],
    ['Quieres saber la razón: solo roba uno.', 'You want the reason: {hA} only steals one.', '¿Por qué…?', '¿Por qué roba solo un calcetín?', 'Why does {hA} steal only one sock?', '«Dos son un crimen. Uno es un misterio.»', '“Two is a crime. One is a mystery.”', 'preg']] }, TEST('👵', ['Testigo: la abuela', 'Witness: Grandma'], 'sala'))],
  def: { c: ['Hay 214 calcetines debajo de la cama de {A}.', 'There are 214 socks under {A}’s bed.'], e: 'modal tan',
    n1: { i: '{A} quiere…', o: ['', 'pasillo', 'a,46,8,62,o 🧦,70,20,30', '', '{A} quiere un calcetín.', '{A} wants a sock.'] },
    n2: { i: '{A} quiere tantos calcetines que…', o: [
      ['🏠', 'sala', '🧦,16,4,40 🧦,84,4,40,x a,50,4,72,o 🧦,34,2,30 🧦,68,2,30', 'lluvia:🧦', '{A} quiere tantos calcetines que va a necesitar otra casa.', '{A} wants so many socks that {hA} is going to need another house.'],
      ['🦶', 'pasillo', '🦶,24,6,40,tiembla 🦶,42,6,40,tiembla 🥶,33,48,34 a,76,6,56,o', 'congela', '{A} quiere tantos calcetines que el barrio va descalzo.', '{A} wants so many socks that the whole neighborhood goes barefoot.'],
      ['🏪', 'museo', '🏪,50,20,66 a,22,4,54,o 🧦,80,8,34', 'lluvia:🧦', '{A} quiere tantos calcetines que va a abrir una tienda.', '{A} wants so many socks that {hA} is going to open a store.']] },
    n3: { i: '…porque…', o: [
      ['🥶', 'pasillo', 'a,50,2,100,s,crece 🧦,16,8,44,tiembla 🧦,84,8,44,x,tiembla', 'terremoto congela lluvia:🧦', 'porque tiene los pies fríos, y tiene cuatro.', 'because {hiA} feet are cold, and {hA} has four.'],
      ['🧥', 'museo', 'a,50,16,74,o 🧥,50,14,50 🧦,20,40,30,flota 🧦,80,40,30,flota', 'terremoto lluvia:🧦', 'porque quiere hacer el abrigo más feo del mundo.', 'because {hA} wants to make the ugliest coat in the world.']] } },
  g: { ch: '«¿Cuántos calcetines pierdes al año?» Si dice «no sé»: «Un número. Inventa». Luego: «¿Adónde van?». Cuenta hasta ocho.',
    nu: 'Son las palabras del juicio y se quedan las cuatro semanas. Que las use contigo: tú eres el juez, él el abogado.',
    co: 'Hoy hay dos comparaciones cortas. Si vas justo de tiempo, haz dos fichas de cada una y salta el resto: la web las trae otro día.',
    mi: 'Interrogar es lo que más conviene: preguntar es lo que menos se practica. Si elige defender, en el rescate de mañana saldrá una pregunta. De abuela, contesta como si fuera un secreto de Estado.',
    de: 'Aviso: «quiere tantos… que va a…». Si le sale «quiere tanto calcetines», déjalo pasar; hoy cuenta que la frase no se pare en «que».' } });

S({ t: ['Duerme veinte horas y pide vacaciones', 'Sleeps twenty hours, asks for vacation'], f: 'sala', port: 'b,50,33,46,d 💤,68,66,24',
  ch: ['¿Cuántas horas duermes? ¿Y cuántas quieres dormir?', 'How many hours do you sleep? And how many do you want to?'], ch2: ['¿Qué pierdes más: el teléfono o la paciencia?', 'What do you lose more: your phone or your patience?'],
  comp: ['bota'],
  mis: [Object.assign({ items: [
    ['«¡{B} almuerza cuatro veces al día!»', '“{B} has lunch four times a day!”', 'Almuerza…, pero…', 'Almuerza cuatro veces, pero empieza temprano.', '{HB} has lunch four times, but {hB} starts early.', 'El fiscal mira su reloj. Tiene hambre.', 'The prosecutor looks at his watch. He is hungry.', 'bota'],
    ['«{A} pide comida y luego no la come.»', '“{A} asks for food and then doesn’t eat it.”', 'Pide comida, pero prefiere…', 'Pide comida, pero prefiere mi sándwich.', '{HA} asks for food, but {hA} prefers my sandwich.', 'Todo el jurado esconde su sándwich.', 'The whole jury hides their sandwiches.', 'bota'],
    ['«¿Por qué {A} nunca cierra la nevera?»', '“Why does {A} never close the fridge?”', 'No la cierra porque…', 'No cierra la nevera porque no tiene manos.', '{HA} doesn’t close the fridge because {hA} has no hands.', 'El juez mira sus patas. Es verdad.', 'The judge looks at the paws. It’s true.', 'bota porque tener'],
    ['«¡{B} pierde pelo en mi traje!»', '“{B} is shedding on my suit!”', 'Pierde pelo, pero no pierde…', 'Pierde pelo, pero no pierde la elegancia.', '{HB} loses hair, but never elegance.', 'El traje del fiscal ahora ronronea.', 'The prosecutor’s suit is purring now.', 'bota']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber cuántas horas duerme {B}.', 'You want to know how many hours {B} sleeps.', '¿Cuántas horas…?', '¿Cuántas horas duerme {B}?', 'How many hours does {B} sleep?', '«Veinte. Las otras cuatro, descansa.»', '“Twenty. The other four, {hB} rests.”', 'preg bota'],
    ['Quieres saber a qué hora almuerza.', 'You want to know what time {hB} has lunch.', '¿A qué hora…?', '¿A qué hora almuerza {B}?', 'What time does {B} have lunch?', '«A las doce. Y a la una. Y a las dos…»', '“At twelve. And at one. And at two…”', 'preg bota'],
    ['Quieres saber con quién juega {A}.', 'You want to know who {A} plays with.', '¿Con quién…?', '¿Con quién juega {A}?', 'Who does {A} play with?', '«Con mi cabeza. Yo la escondo.»', '“With my head. I hide it.”', 'preg bota'],
    ['Quieres saber cuándo empieza a correr.', 'You want to know when {hA} starts running.', '¿Cuándo…?', '¿Cuándo empieza a correr {A}?', 'When does {A} start running?', '«A las tres de la mañana. Siempre.»', '“At three in the morning. Always.”', 'preg bota']] }, TEST('🐢', ['Testigo: la tortuga', 'Witness: the turtle'], 'sala'))],
  def: { c: ['{B} pide vacaciones. ¿Vacaciones de qué?', '{B} asks for a vacation. A vacation from what?'], e: 'bota tan',
    n1: { i: '{B} duerme…', o: ['', 'sala', 'b,50,33,46,d', '', '{B} duerme mucho.', '{B} sleeps a lot.'] },
    n2: { i: '{B} duerme tanto que…', o: [
      ['📺', 'sala', 'b,40,33,46,d 📺,76,12,50 🍿,90,8,24', 'noche', '{B} duerme tanto que sus sueños tienen tres temporadas.', '{B} sleeps so much that {hiB} dreams have three seasons.'],
      ['🎆', 'sala', 'b,50,33,46,s 🎆,18,50,44 🎆,82,50,44 🥳,50,74,18', 'lluvia:🎉', '{B} duerme tanto que cierra los ojos en enero y los abre en Navidad.', '{B} sleeps so much that {hB} closes {hiB} eyes in January and opens them at Christmas.'],
      ['🛋️', 'sala', 'b,50,30,56,d,tiembla 🆘,80,56,24,salta', 'terremoto', '{B} duerme tanto que el sofá pide ayuda.', '{B} sleeps so much that the sofa asks for help.']] },
    n3: { i: '…porque…', o: [
      ['⚽', 'sala', 'b,50,4,100,d,crece ⚽,18,40,26,gira ⚽,82,56,20,gira', 'terremoto lluvia:⚽', 'porque en sus sueños juega al fútbol y siempre pierde.', 'because in {hiB} dreams {hB} plays soccer and always loses.'],
      ['📅', 'juzgado', 'b,50,6,88,d,crece 📅,18,14,40 📅,82,14,40', 'terremoto lluvia:📅', 'porque empieza a trabajar mañana. Siempre mañana.', 'because {hB} starts work tomorrow. Always tomorrow.']] } },
  g: { ch: '«¿Cuántas horas duermes?» Si dice «dormo», no pares la charla; contesta: «¿Duermes seis? Yo duermo siete». Va a la bota después.',
    nu: 'Pide siempre la forma con «yo» o con el gato: «yo pierdo», «{A} pierde». El infinitivo solo no basta para marcar un 3.',
    co: 'La pregunta que funciona: «¿Dentro o fuera de la bota?». Si falla en nosotros, señala el pie: «Nosotros va descalzo: no cambia».',
    mi: 'De tortuga, habla despacísimo. Desespéralo un poco: así te corta y habla él.',
    de: 'Cierra la semana 1. Si la frase le sale floja, pídesela otra vez «para la portada»: suele salir mejor.' } });

S({ t: ['Tres horas en el baño', 'Three hours in the bathroom'], f: 'pasillo', port: 'a,40,8,62,o 🪞,68,8,60',
  ch: ['¿Cuánto tiempo estás en la ducha? La verdad.', 'How long are you in the shower? The truth.'], ch2: ['¿Qué haces justo después de despertarte?', 'What do you do right after waking up?'],
  comp: ['espejo'],
  mis: [Object.assign({ items: [
    ['«¡Tres horas en el baño! ¿Qué hace {A}?»', '“Three hours in the bathroom! What is {A} doing?”', 'Se ducha, se…', 'Se ducha, se viste y se mira en el espejo.', '{HA} showers, gets dressed and looks in the mirror.', 'El fiscal se mira también. No está contento.', 'The prosecutor looks at himself too. He isn’t happy.', 'refl'],
    ['«¿{B} se levanta alguna vez?»', '“Does {B} ever get up?”', 'Se levanta cuando…', 'Se levanta cuando oye la nevera.', '{HB} gets up when {hB} hears the fridge.', 'Alguien abre una nevera. {B} ya está allí.', 'Someone opens a fridge. {B} is already there.', 'refl'],
    ['«{B} se sienta en mi ordenador.»', '“{B} sits on my computer.”', 'Se sienta ahí porque…', 'Se sienta ahí porque está caliente.', '{HB} sits there because it’s warm.', '{B} compra sin querer un barco.', '{B} accidentally buys a boat.', 'refl porque estar'],
    ['«¿Y usted, abogado? ¿Cómo empieza su día?»', '“And you? How does your day start?”', 'Yo me…', 'Yo me despierto tarde y me visto rápido.', 'I wake up late and get dressed fast.', 'El juez mira tu camiseta. Está al revés.', 'The judge looks at your T-shirt. It’s inside out.', 'refl']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber a qué hora se despierta {A}.', 'You want to know when {A} wakes up.', '¿A qué hora se…?', '¿A qué hora se despierta {A}?', 'What time does {A} wake up?', '«A las cinco. Y despierta a toda la familia.»', '“At five. And wakes up the whole family.”', 'preg refl'],
    ['Quieres saber si {A} se ducha.', 'You want to know if {A} showers.', '¿{A} se…?', '¿{A} se ducha?', 'Does {A} shower?', '«Se lava con la lengua. Yo no hago comentarios.»', '“With {hiA} tongue. No comment.”', 'preg refl'],
    ['Quieres saber por qué se mira tanto en el espejo.', 'You want to know why {hA} looks in the mirror so much.', '¿Por qué se…?', '¿Por qué se mira tanto en el espejo?', 'Why does {hA} look in the mirror so much?', '«Cree que el otro gato es muy guapo.»', '“{HA} thinks the other cat is gorgeous.”', 'preg refl'],
    ['Quieres saber cuándo se acuesta {B}.', 'You want to know when {B} goes to bed.', '¿Cuándo se…?', '¿Cuándo se acuesta {B}?', 'When does {B} go to bed?', '«{B} no se acuesta. {B} nunca se levanta.»', '“{B} doesn’t go to bed. {B} never gets up.”', 'preg refl']] }, TEST('🦆', ['Testigo: el pato de la bañera', 'Witness: the bathtub duck'], 'pasillo'))],
  def: { c: ['{A} se encierra en el baño. La familia espera fuera.', '{A} locks {hmA}self in the bathroom. The family waits outside.'], e: 'refl tan',
    n1: { i: '{A} se…', o: ['', 'pasillo', 'a,50,8,64,o 🧼,72,10,24', '', '{A} se ducha.', '{A} takes a shower.'] },
    n2: { i: '{A} se ducha tanto que…', o: [
      ['🐟', 'pasillo', 'a,50,8,62,s 🐟,20,30,24,flota 🐠,80,44,24,flota 🐡,28,60,20,flota', 'lluvia:💧', '{A} se ducha tanto que hay peces en el pasillo.', '{A} showers so much that there are fish in the hallway.'],
      ['🏜️', 'pasillo', '🏜️,50,0,84 a,50,10,56,o 🌵,16,8,40', 'fuego', '{A} se ducha tanto que la ciudad es un desierto.', '{A} showers so much that the city is a desert.'],
      ['🔬', 'pasillo', 'a,50,10,16,s 🔬,74,8,56', 'flash', '{A} se ducha tanto que ahora mide dos centímetros.', '{A} showers so much that {hA} is now two centimeters tall.']] },
    n3: { i: '…porque…', o: [
      ['🐟', 'pasillo', 'b,64,2,92,d,crece a,22,6,54,s 🤢,22,66,22', 'terremoto lluvia:🐟', 'porque se acuesta con {B}, y {B} huele a sardina.', 'because {hA} sleeps next to {B}, and {B} smells like sardines.'],
      ['🤵', 'museo', 'a,50,17,72,o 🎩,50,78,22 🕶️,50,56,14', 'terremoto lluvia:🥩', 'porque se viste elegante para robar.', 'because {hA} dresses up to steal.']] } },
  g: { ch: '«La verdad: ¿cuánto tiempo estás en la ducha?» Exagera tú primero: «Yo, dos horas». Que se ría y luego conteste.',
    nu: 'Pide la frase con «me»: «me despierto a las…». El infinitivo con -se es solo el nombre del verbo.',
    co: 'La pregunta clave: «¿La acción vuelve a su cara?». Si dice «me ducho {A}», haz el gesto de enjabonar a otro y espera.',
    mi: 'Si elige defender, la última pregunta es sobre él: ahí sale el «me». Dale tiempo, es la más valiosa.',
    de: 'Empieza la semana 2. Antes de empezar, enséñale su primera portada: es suya.' } });

S({ t: ['El peor regalo del mundo', 'The worst gift in the world'], f: 'cocina', port: 'a,42,8,62,o 🎁,68,8,34 🐟,68,34,26',
  ch: ['¿Qué regalo no quieres recibir nunca?', 'What gift do you never want to get?'], ch2: ['¿A quién le regalas un calcetín usado?', 'Who would you give a used sock to?'],
  comp: ['apodo'],
  mis: [Object.assign({ items: [
    ['«{A} me regaló un pez muerto. ¿Por qué?»', '“{A} gave me a dead fish. Why?”', 'Le regala un pez porque…', 'Le regala un pez porque le cae bien.', '{HA} gives you a fish because {hA} likes you.', 'El fiscal guarda el pez. Para luego.', 'The prosecutor keeps the fish. For later.', 'le porque'],
    ['«¿Quién tiene mi almohada?»', '“Who has my pillow?”', '{B} la…', '{B} la tiene. La necesita para la espalda.', '{B} has it. {HB} needs it for {hiB} back.', 'La almohada tiene ahora forma de {B}.', 'The pillow is now shaped like {B}.', 'lo'],
    ['«¡Su gato me molesta!»', '“Your cat bothers me!”', '¿Le molesta? Solo le…', '¿Le molesta? Solo le presta sus pulgas.', 'Does it bother you? {HA} is only lending you {hiA} fleas.', 'El fiscal se rasca. Se rasca mucho.', 'The prosecutor scratches. A lot.', 'le'],
    ['«¿Y el jarrón de la abuela?»', '“And Grandma’s vase?”', '{A} no lo quiere…, lo quiere…', '{A} no lo quiere romper, lo quiere mover.', '{A} doesn’t want to break it, just to move it.', 'Un metro. Hacia abajo.', 'One meter. Downwards.', 'lo modal']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber qué le regala {A}.', 'You want to know what {A} gives her.', '¿Qué le…?', '¿Qué le regala {A}?', 'What does {A} give you?', '«Un ratón. Con un lazo.»', '“A mouse. With a bow.”', 'preg le'],
    ['El ratón: quieres saber dónde lo esconde. Usa el apodo.', 'The mouse: you want to know where {hA} hides it. Use the nickname.', '¿Dónde lo…?', '¿Dónde lo esconde?', 'Where does {hA} hide it?', '«En mi almohada.»', '“In my pillow.”', 'preg lo'],
    ['Quieres saber si le duele algo.', 'You want to know if something hurts.', '¿Le duele…?', '¿Le duele algo?', 'Does anything hurt?', '«Me duele el corazón. Y la nariz.»', '“My heart hurts. And my nose.”', 'preg le'],
    ['Quieres saber si {B} le molesta.', 'You want to know if {B} bothers her.', '¿Le molesta…?', '¿Le molesta {B}?', 'Does {B} bother you?', '«No. {B} duerme en mi cama y yo en el suelo.»', '“No. {B} sleeps in my bed and I sleep on the floor.”', 'preg le']] }, TEST('👩‍🦱', ['Testigo: la vecina', 'Witness: the neighbor'], 'cocina'))],
  def: { c: ['{A} le regala un pez al juez. El pez es del año pasado.', '{A} gives the judge a fish. The fish is from last year.'], e: 'le tan',
    n1: { i: '{A} le regala…', o: ['', 'cocina', 'a,42,8,62,o 🐟,68,14,34', '', '{A} le regala un pez.', '{A} gives him a fish.'] },
    n2: { i: 'Le regala un pez tan feo que…', o: [
      ['🧊', 'cocina', '#nevera,66,4,84,tiembla 🐟,36,40,30,salta a,16,6,50,s', 'terremoto', 'Le regala un pez tan feo que la nevera lo tira al suelo.', '{HA} gives him a fish so ugly that the fridge throws it on the floor.'],
      ['🛍️', 'juzgado', '🧑‍⚖️,50,24,60 🛍️,50,58,28 🐟,20,10,30', 'flash', 'Le regala un pez tan feo que el juez le presta una bolsa para la cabeza.', '{HA} gives him a fish so ugly that the judge lends it a bag for its head.'],
      ['🪰', 'cocina', '🐟,50,8,50 🪰,24,54,18,flota 🪰,76,58,18,flota 🤢,24,22,24 🤢,78,22,24', 'lluvia:🪰', 'Le regala un pez tan feo que a las moscas les duele la barriga.', '{HA} gives him a fish so ugly that the flies get a stomachache.']] },
    n3: { i: '…porque…', o: [
      ['🎄', 'cocina', '🐟,50,4,96,crece 🎄,14,4,60 a,86,4,50,o', 'terremoto lluvia:🐟', 'porque lo guarda desde Navidad.', 'because {hA} has been keeping it since Christmas.'],
      ['🎉', 'juzgado', 'a,50,34,62,o 🐟,18,20,44,gira 🐟,82,20,44,gira', 'terremoto lluvia:🎁', 'porque le gusta dar sorpresas.', 'because {hA} likes giving surprises.']] } },
  g: { ch: '«¿Qué regalo no quieres recibir nunca?» Si se ríe y dice algo raro, tira de ahí: es material para la portada.',
    nu: 'Con regalar, prestar y mandar pregunta siempre «¿a quién?». Todavía no pidas «le»; llega solo en la comparación.',
    co: 'Una regla y nada más: la cosa tiene apodo (lo, la); la persona, buzón (le). Si pregunta por «se lo», di: «Eso existe y lo vemos otro día».',
    mi: 'Que use el apodo sin repetir el nombre. Si dice «esconde el ratón», repite tú: «El ratón…», y haz el gesto de esconder para que salga «lo».',
    de: 'El «le» cuesta porque en inglés no se ve. Si lo olvida, no lo marques como fallo de la frase: anota 2 y sigue.' } });

S({ t: ['El jarrón de la abuela', 'Grandma’s vase'], f: 'sala', port: 'a,36,8,62,o 🏺,66,8,34,r30 💥,78,14,30',
  ch: ['¿Qué rompiste tú cuando eras pequeño?', 'What did you break when you were little?'], ch2: ['¿Quién lo limpió?', 'Who cleaned it up?'],
  comp: ['camara', 'orden'],
  mis: [Object.assign({ items: [
    ['«¡{A} saltó a la mesa!»', '“{A} jumped on the table!”', 'Saltó a la mesa, pero…', 'Saltó a la mesa, pero el jarrón saltó primero.', '{HA} jumped on the table, but the vase jumped first.', 'El jurado mira el jarrón con desconfianza.', 'The jury looks at the vase with suspicion.', 'pret'],
    ['«¡El jarrón se rompió en cien trozos!»', '“The vase broke into a hundred pieces!”', 'Se rompió porque…', 'Se rompió porque la abuela abrió la ventana.', 'It broke because Grandma opened the window.', 'La abuela se levanta. Todos se sientan.', 'Grandma stands up. Everyone sits down.', 'pret porque'],
    ['«¿Quién robó el pollo?»', '“Who stole the chicken?”', '{A} no robó…', '{A} no robó el pollo. El pollo se escapó.', '{A} didn’t steal the chicken. The chicken escaped.', 'La policía busca un pollo asado.', 'The police are looking for a roast chicken.', 'pret'],
    ['«Cuéntemelo todo. En orden.»', '“Tell me everything. In order.”', 'Primero… después… por fin…', 'Primero saltó, después empujó el jarrón y por fin limpió la prueba.', 'First {hA} jumped, then pushed the vase and finally cleaned up the evidence.', '«¿Limpió la prueba?», pregunta el juez. Ups.', '“Cleaned up the evidence?” asks the judge. Oops.', 'orden pret']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber quién rompió el jarrón.', 'You want to know who broke the vase.', '¿Quién…?', '¿Quién rompió el jarrón?', 'Who broke the vase?', '«¡Miau! ¡Miau! No digo más.»', '“Meow! Meow! I’ll say no more.”', 'preg pret'],
    ['Quieres saber qué empujó primero.', 'You want to know what {hA} pushed first.', '¿Qué…?', '¿Qué empujó primero?', 'What did {hA} push first?', '«Primero, un vaso. Para practicar.»', '“First, a glass. For practice.”', 'preg pret orden'],
    ['Quieres saber si gritó la abuela.', 'You want to know if Grandma shouted.', '¿Gritó…?', '¿Gritó la abuela?', 'Did Grandma shout?', '«Sí. Aprendí tres palabras nuevas.»', '“Yes. I learned three new words.”', 'preg pret'],
    ['Quieres saber quién limpió.', 'You want to know who cleaned up.', '¿Quién…?', '¿Quién limpió la sala?', 'Who cleaned the living room?', '«Nadie. {B} se sentó encima.»', '“Nobody. {B} sat on it.”', 'preg pret']] }, TEST('🦜', ['Testigo: el loro', 'Witness: the parrot'], 'sala'))],
  def: { c: ['El jarrón de la abuela está en el suelo. En cien trozos.', 'Grandma’s vase is on the floor. In a hundred pieces.'], e: 'pret tan',
    n1: { i: '{A} empujó…', o: ['', 'sala', 'a,38,8,62,n 🏺,66,10,36,tiembla', '', '{A} empujó el jarrón.', '{A} pushed the vase.'] },
    n2: { i: '{A} empujó el jarrón tan fuerte que…', o: [
      ['🌙', 'cocina', 'a,20,6,54,s 🏺,64,66,26,gira 🌙,82,58,38', 'espacio', '{A} empujó el jarrón tan fuerte que llegó a la luna.', '{A} pushed the vase so hard that it reached the moon.'],
      ['📺', 'sala', 'a,18,6,54,s 📺,50,6,44,r20 💥,50,20,60 🪑,82,4,44,r50', 'terremoto', '{A} empujó el jarrón tan fuerte que rompió la tele, la mesa y el suelo.', '{A} pushed the vase so hard that it broke the TV, the table and the floor.'],
      ['🦖', 'sala', '🦖,66,2,88,tiembla a,20,6,48,s 🏺,40,4,24,r60', 'terremoto', '{A} empujó el jarrón tan fuerte que despertó a los dinosaurios.', '{A} pushed the vase so hard that it woke up the dinosaurs.']] },
    n3: { i: '…porque…', o: [
      ['👁️', 'sala', '🏺,64,4,90,crece 👀,64,46,24 a,24,6,56,s', 'terremoto noche lluvia:🏺', 'porque el jarrón l{oA} miró mal.', 'because the vase gave {hmA} a dirty look.'],
      ['🪰', 'sala', 'a,50,20,80,o 🪰,78,62,22,flota 🦸,18,10,60', 'terremoto lluvia:🏺', 'porque saltó para salvar una mosca.', 'because {hA} jumped to save a fly.']] } },
  g: { ch: '«¿Qué rompiste tú cuando eras pequeño?» Cuenta tú uno de verdad si no arranca. Luego: «¿Quién lo limpió?».',
    nu: 'Destapa y pide pasado: «{A} rompió…». Si sale en presente, no digas «mal»: di «¿Ayer?» y espera.',
    co: 'La cola del verbo dice quién: -é yo, -ó otro. En «orden», deja que se equivoque: la web le devuelve la ficha sin regañar.',
    mi: 'De loro, repite la última palabra de su pregunta antes de contestar. Se ríe, y de paso la oye otra vez.',
    de: 'Aquí ya hay historia: si une dos verbos en pasado sin ayuda, márcale «pasado» como estructura espontánea.' } });

S({ t: ['La coartada', 'The alibi'], f: 'pasillo', port: 'a,46,8,64,n 🕶️,46,52,14 📍,74,14,34',
  ch: ['¿Qué hiciste ayer por la tarde?', 'What did you do yesterday afternoon?'], ch2: ['¿Tienes testigos?', 'Do you have witnesses?'],
  comp: ['familias'],
  mis: [Object.assign({ items: [
    ['«¿Dónde estuvo {A} anoche?»', '“Where was {A} last night?”', 'Estuvo en…', 'Estuvo en casa y no hizo nada.', '{HA} was at home and did nothing.', 'El juez lo cree. Así son los gatos.', 'The judge believes it. Cats are like that.', 'irreg'],
    ['«¿Y por qué tuvo que correr?»', '“And why did {hA} have to run?”', 'Tuvo que correr porque…', 'Tuvo que correr porque vio la ducha.', '{HA} had to run because {hA} saw the shower.', 'Todos los gatos de la sala se van.', 'Every cat in the room leaves.', 'irreg porque'],
    ['«¿Quién puso un pez en mi zapato?»', '“Who put a fish in my shoe?”', '{A} lo puso…', '{A} lo puso ahí, pero fue un regalo.', '{A} put it there, but it was a gift.', 'El zapato pide un abogado.', 'The shoe asks for a lawyer.', 'irreg lo'],
    ['«¿Y usted? ¿Qué hizo anoche?»', '“And you? What did you do last night?”', 'Yo fui a…', 'Fui a la cocina, tuve miedo y volví a la cama.', 'I went to the kitchen, got scared and went back to bed.', 'El fiscal también tuvo miedo. No lo dice.', 'The prosecutor got scared too. He won’t say.', 'irreg']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber dónde estuvo el vecino anoche.', 'You want to know where the neighbor was last night.', '¿Dónde…?', '¿Dónde estuvo usted anoche?', 'Where were you last night?', '«En el pasillo. Escuchando.»', '“In the hallway. Listening.”', 'preg irreg'],
    ['Quieres saber qué hizo {A}.', 'You want to know what {A} did.', '¿Qué…?', '¿Qué hizo {A}?', 'What did {A} do?', '«Hizo una llamada. A un ratón.»', '“{HA} made a call. To a mouse.”', 'preg irreg'],
    ['Quieres saber quién vino a la casa.', 'You want to know who came to the house.', '¿Quién…?', '¿Quién vino a la casa?', 'Who came to the house?', '«Vino un gato con gafas de sol. Muy normal.»', '“A cat in sunglasses. Very normal.”', 'preg irreg'],
    ['Quieres saber qué dijo {B}.', 'You want to know what {B} said.', '¿Qué…?', '¿Qué dijo {B}?', 'What did {B} say?', '«Dijo “miau”, pero con acento francés.»', '“Meow, but with a French accent.”', 'preg irreg']] }, TEST('🧔', ['Testigo: el vecino', 'Witness: the neighbor'], 'pasillo'))],
  def: { c: ['El juez quiere saber qué hizo {A} anoche.', 'The judge wants to know what {A} did last night.'], e: 'irreg tan',
    n1: { i: '{A} no…', o: ['', 'pasillo', 'a,50,8,64,n', '', '{A} no hizo nada.', '{A} did nothing.'] },
    n2: { i: '{A} hizo tan poco que…', o: [
      ['🕷️', 'pasillo', 'a,50,8,70,d 🕸️,68,56,30 🕷️,78,40,16,flota 🏠,72,60,18', 'noche', '{A} hizo tan poco que una araña puso su casa en su oreja.', '{A} did so little that a spider set up home in {hiA} ear.'],
      ['🏛️', 'museo', 'a,50,17,70,n,oro', 'flash', '{A} hizo tan poco que un museo vino a buscarl{oA}.', '{A} did so little that a museum came to pick {hmA} up.'],
      ['👮', 'pasillo', 'a,30,8,60,d 👮,72,6,72', 'noche', '{A} hizo tan poco que la policía dijo «buenas noches» y se fue.', '{A} did so little that the police said “good night” and left.']] },
    n3: { i: '…porque…', o: [
      ['🥵', 'cocina', 'a,50,4,92,d,crece 🥵,18,50,28 🥵,82,50,28', 'terremoto fuego', 'porque tuvo un día terrible: fue a la cocina dos veces.', 'because {hA} had a terrible day: {hA} went to the kitchen twice.'],
      ['🧲', 'sala', 'a,50,33,60,d,tiembla 🧲,50,8,40 🛋️,16,6,36,r180', 'terremoto', 'porque no pudo levantarse: el sofá dijo que no.', 'because {hA} couldn’t get up: the sofa said no.']] } },
  g: { ch: '«¿Qué hiciste ayer por la tarde?» Cuando conteste, entrecierra los ojos: «¿Tienes testigos?». Ya estáis en el juego.',
    nu: 'Aquí el dibujo da el presente y él da el pasado. Lee tú la pista: «Hoy tengo. Ayer…» y calla.',
    co: 'No enseñes la tabla. Familia U, familia I y uno que vive solo. Si inventa «poní», sonríe: tiene lógica, solo que el verbo es rebelde.',
    mi: 'La cuarta del fiscal es sobre él. Si contesta con tres verbos en pasado, es el mejor momento de la semana: díselo así.',
    de: 'Fin de la semana 2, mitad del camino. Al cerrar, enséñale el avance dos minutos: que vea qué subió y qué hay que rescatar.' } });

S({ t: ['Se va la luz', 'The lights go out'], f: 'pasillo', port: 'b,50,8,70,s,sombra 👀,50,40,18',
  ch: ['¿Qué ruidos hace tu casa por la noche?', 'What noises does your house make at night?'], ch2: ['¿Y tú qué haces: miras o te escondes?', 'And what do you do: look or hide?'],
  comp: ['decorado'],
  mis: [Object.assign({ items: [
    ['«¿Por qué nadie vio nada?»', '“Why did nobody see anything?”', 'Nadie vio nada porque…', 'Nadie vio nada porque la cocina estaba oscura.', 'Nobody saw anything because the kitchen was dark.', 'El fiscal apaga la luz para comprobarlo. Se cae.', 'The prosecutor turns off the light to check. He falls.', 'imp porque'],
    ['«¡Había una sombra enorme en la pared!»', '“There was a huge shadow on the wall!”', 'Era {B}. Buscaba…', 'Era {B}. Buscaba el baño.', 'It was {B}. {HB} was looking for the bathroom.', '{B} saluda desde la pared.', '{B} waves from the wall.', 'imp era'],
    ['«¡Y había un ruido horrible!»', '“And there was a horrible noise!”', 'El ruido era… Tenía…', 'Era la barriga de {B}. Tenía hambre.', 'It was {B}’s belly. {HB} was hungry.', 'La barriga contesta: «Grrrr».', 'The belly answers: “Grrrr.”', 'imp era'],
    ['«¿Y la nevera? ¡Vacía!»', '“And the fridge? Empty!”', 'La nevera ya estaba…', 'La nevera ya estaba vacía. {A} solo la miraba.', 'The fridge was already empty. {A} was just looking at it.', 'Un trozo de jamón cae del bigote de {A}.', 'A piece of ham falls from {A}’s whiskers.', 'imp']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber cómo estaba la cocina.', 'You want to know what the kitchen was like.', '¿Cómo…?', '¿Cómo estaba la cocina?', 'What was the kitchen like?', '«Oscura. Y olía a pollo.»', '“Dark. And it smelled like chicken.”', 'preg imp'],
    ['Quieres saber si llovía.', 'You want to know if it was raining.', '¿…?', '¿Llovía?', 'Was it raining?', '«Tanto que los patos pedían un taxi.»', '“So much that the ducks were calling a taxi.”', 'preg imp'],
    ['Quieres saber qué ruido había.', 'You want to know what noise there was.', '¿Qué ruido…?', '¿Qué ruido había?', 'What noise was there?', '«Ñam, ñam, ñam.»', '“Nom, nom, nom.”', 'preg imp'],
    ['Quieres saber dónde dormía {B}.', 'You want to know where {B} was sleeping.', '¿Dónde…?', '¿Dónde dormía {B}?', 'Where was {B} sleeping?', '«Encima de mí. Y yo soy transparente.»', '“On top of me. And I’m transparent.”', 'preg imp']] }, TEST('👻', ['Testigo: el fantasma del pasillo', 'Witness: the hallway ghost'], 'pasillo'))],
  def: { c: ['Se fue la luz. Cuando volvió, la nevera estaba vacía.', 'The lights went out. When they came back, the fridge was empty.'], e: 'imp tan',
    n1: { i: 'La casa estaba…', o: ['', 'pasillo', 'a,50,8,62,s', 'noche', 'La casa estaba oscura.', 'The house was dark.'] },
    n2: { i: 'La casa estaba tan oscura que…', o: [
      ['👤', 'pasillo', 'a,30,6,60,s a,66,6,90,s,sombra,tiembla', 'noche', 'La casa estaba tan oscura que la sombra de {A} tenía miedo.', 'The house was so dark that {A}’s shadow was scared.'],
      ['🍗', 'sala', 'b,36,8,66,h 🍗,72,40,44,flota', 'noche', 'La casa estaba tan oscura que {B} se comía la lámpara.', 'The house was so dark that {B} was eating the lamp.'],
      ['🔦', 'pasillo', '👻,28,20,50,flota 👻,72,30,44,flota 🔦,50,6,30', 'noche', 'La casa estaba tan oscura que los fantasmas pedían una linterna.', 'The house was so dark that the ghosts were asking for a flashlight.']] },
    n3: { i: '…porque…', o: [
      ['🏖️', 'pasillo', '🌛,60,40,50,flota 🏖️,60,4,50 🕶️,60,60,16', 'terremoto noche', 'porque la luna estaba de vacaciones.', 'because the moon was on vacation.'],
      ['⚫', 'pasillo', 'b,50,0,130,d,sombra,crece 👀,50,60,16', 'terremoto noche', 'porque {B} dormía delante de la ventana.', 'because {B} was sleeping in front of the window.']] } },
  g: { ch: 'Baja la voz: «¿Qué ruidos hace tu casa por la noche?». Silencio largo; aquí funciona solo.',
    nu: 'Son cosas del decorado. Pide la frase con «había» o «estaba»: «Había un ruido». Si no sale, dilo tú y que lo repita con otra palabra.',
    co: 'La pregunta: «¿Está pasando o ya estaba ahí?». Nada de terminaciones hasta que las oiga cinco veces.',
    mi: 'De fantasma, susurra. Él también susurrará, y así habla sin vergüenza.',
    de: 'Semana 3: ya no contamos qué pasó, pintamos cómo era todo. Si mete un «-ó», no cortes: apunta y sigue.' } });

S({ t: ['La infancia del acusado', 'The childhood of the accused'], f: 'sala', port: 'b,40,8,34,n 🧸,58,8,34 🍼,72,8,24',
  ch: ['¿Cómo eras con cinco años?', 'What were you like at five?'], ch2: ['¿Qué juguete era intocable?', 'Which toy was untouchable?'],
  comp: ['tresreb'],
  mis: [Object.assign({ items: [
    ['«De pequeñ{oA}, {A} ya era culpable.»', '“As a kitten, {A} was already guilty.”', 'No. Antes era…', 'No. Antes era inocente y dormía en un zapato.', 'No. Before, {hA} was innocent and slept in a shoe.', 'Alguien del jurado dice: «Ohhh».', 'Someone in the jury says: “Awww.”', 'era imp'],
    ['«¡Siempre molestaba al vecino!»', '“{HA} always bothered the neighbor!”', 'A veces iba…', 'A veces iba a su casa, pero llevaba regalos.', 'Sometimes {hA} went to his house, but {hA} brought gifts.', 'Los regalos eran del vecino.', 'The gifts belonged to the neighbor.', 'era imp'],
    ['«¿Qué hacía todos los días?»', '“What did {hA} do every day?”', 'Todos los días veía…', 'Todos los días veía los pájaros y quería volar.', 'Every day {hA} watched the birds and wanted to fly.', 'Lo intentó una vez. Hay un vídeo.', '{HA} tried once. There’s a video.', 'era imp'],
    ['«¿Y usted, cómo era de pequeño?»', '“And what were you like as a kid?”', 'Yo era…, iba a…', 'Yo era bajo, iba al parque y siempre perdía los juguetes.', 'I was short, went to the park and always lost my toys.', 'El juez también. Se dan la mano.', 'So did the judge. They shake hands.', 'era imp']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber cómo era {A} de pequeñ{oA}.', 'You want to know what {A} was like as a kitten.', '¿Cómo…?', '¿Cómo era {A} de pequeñ{oA}?', 'What was {A} like as a kitten?', '«Como un limón: pequeño y ácido.»', '“Like a lemon: small and sour.”', 'preg era'],
    ['Quieres saber adónde iba todos los días.', 'You want to know where {hA} went every day.', '¿Adónde…?', '¿Adónde iba todos los días?', 'Where did {hA} go every day?', '«A mi cuarto. A robar mi ojo.»', '“To my room. To steal my eye.”', 'preg era'],
    ['Quieres saber qué veía en la tele.', 'You want to know what {hA} watched on TV.', '¿Qué…?', '¿Qué veía en la tele?', 'What did {hA} watch on TV?', '«Documentales de pájaros. Tomaba notas.»', '“Bird documentaries. {HA} took notes.”', 'preg era'],
    ['Quieres saber con quién jugaba siempre.', 'You want to know who {hA} always played with.', '¿Con quién…?', '¿Con quién jugaba siempre?', 'Who did {hA} always play with?', '«Conmigo. Antes yo tenía dos orejas.»', '“With me. I used to have two ears.”', 'preg imp']] }, TEST('🧸', ['Testigo: el oso de peluche', 'Witness: the teddy bear'], 'sala'))],
  def: { c: ['Aparece una foto antigua. Nadie cree que es {B}.', 'An old photo turns up. Nobody believes it’s {B}.'], e: 'era tan',
    n1: { i: 'Antes, {B} era…', o: ['', 'sala', 'b,50,8,28,n', '', 'Antes, {B} era pequeñ{oB}.', '{B} used to be small.'] },
    n2: { i: 'Era tan pequeñ{oB} que…', o: [
      ['🥄', 'cocina', '🥄,50,6,70 b,40,46,20,d', '', 'Era tan pequeñ{oB} que dormía en una cuchara.', '{HB} was so small that {hB} slept in a spoon.'],
      ['🐜', 'sala', '🐜,34,8,50 b,66,8,16,s', '', 'Era tan pequeñ{oB} que una hormiga l{oB} paseaba por el barrio.', '{HB} was so small that an ant walked {hmB} around the neighborhood.'],
      ['✉️', 'pasillo', '✉️,50,20,54,flota b,50,46,18,s', '', 'Era tan pequeñ{oB} que iba a la escuela en un sobre.', '{HB} was so small that {hB} went to school in an envelope.']] },
    n3: { i: '…porque…', o: [
      ['🍗', 'cocina', 'a,34,2,96,o,crece 🍗,62,10,40 b,86,6,16,s', 'terremoto lluvia:🍗', 'porque {A} siempre se comía su comida.', 'because {A} always ate {hiB} food.'],
      ['🌬️', 'sala', 'b,50,40,14,s,flota 🌬️,18,24,44', 'terremoto lluvia:🍃', 'porque los lunes solo comía aire.', 'because on Mondays {hB} only ate air.']] } },
  g: { ch: '«¿Cómo eras con cinco años?» Si se le va al pasado de foto («fui»), repite tú: «Ah, eras…». Es normal, aún no lo corrijas.',
    nu: 'Las cuatro de tiempo (antes, siempre, a veces, todos los días) son el timbre del imperfecto: que las diga al principio de la frase.',
    co: 'Solo tres verbos rebeldes. Si sabe era, iba y veía, sabe todo el imperfecto irregular del español. Díselo: es verdad y anima.',
    mi: 'Cuida la última del fiscal: es su infancia. Si no quiere contarla, que invente la de {B}.',
    de: 'Aquí la gracia va hacia lo pequeño. Exagerar hacia abajo también vale.' } });

S({ t: ['La gran fuga', 'The great escape'], f: 'pasillo', port: 'a,62,8,60,s 💨,36,14,40',
  ch: ['¿Qué hacías anoche a las nueve?', 'What were you doing last night at nine?'], ch2: ['¿Y qué pasó de repente?', 'And what happened suddenly?'],
  comp: ['dosgatos'],
  mis: [Object.assign({ items: [
    ['«¡{A} se escapó!»', '“{A} escaped!”', 'Se escapó porque la puerta…', 'Se escapó porque la puerta estaba abierta.', '{HA} escaped because the door was open.', 'La puerta baja la mirada.', 'The door looks down.', 'dos porque refl'],
    ['«¿Qué hacía {B} mientras {A} corría?»', '“What was {B} doing while {A} was running?”', '{B} … mientras…', '{B} dormía mientras {A} corría.', '{B} was sleeping while {A} was running.', '{B} todavía duerme. Está aquí mismo.', '{B} is still sleeping. Right here.', 'imp'],
    ['«Y de repente sonó la alarma…»', '“And suddenly the alarm rang…”', 'La alarma sonó mientras…', 'La alarma sonó mientras {B} comía. No paró.', 'The alarm rang while {B} was eating. {HB} didn’t stop.', 'El fiscal admira a {B} en secreto.', 'The prosecutor secretly admires {B}.', 'dos'],
    ['«¿Y quién se cayó en la sopa?»', '“And who fell in the soup?”', '{A} se cayó cuando…', '{A} se cayó en la sopa cuando buscaba la salida.', '{A} fell in the soup when {hA} was looking for the exit.', 'La sopa ahora es de gato.', 'It’s cat soup now.', 'dos refl']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber qué hacía la familia cuando sonó.', 'You want to know what the family was doing when it rang.', '¿Qué hacía… cuando…?', '¿Qué hacía la familia cuando usted sonó?', 'What was the family doing when you rang?', '«Dormía. Ahora me odia.»', '“Sleeping. Now they hate me.”', 'preg dos'],
    ['Quieres saber quién llamó.', 'You want to know who called.', '¿Quién…?', '¿Quién llamó?', 'Who called?', '«Un ratón. Preguntó por {A}.»', '“A mouse. It asked for {A}.”', 'preg pret'],
    ['Quieres saber qué hacía {A} mientras todos dormían.', 'You want to know what {A} was doing while everyone slept.', '¿Qué hacía… mientras…?', '¿Qué hacía {A} mientras todos dormían?', 'What was {A} doing while everyone was sleeping?', '«Caminaba por el techo. Como siempre.»', '“Walking on the ceiling. As always.”', 'preg imp'],
    ['Quieres saber quién apagó la luz.', 'You want to know who turned off the light.', '¿Quién…?', '¿Quién apagó la luz?', 'Who turned off the light?', '«{B}. Se cayó encima del botón.»', '“{B}. {HB} fell on the switch.”', 'preg pret']] }, TEST('☎️', ['Testigo: el teléfono', 'Witness: the telephone'], 'pasillo'))],
  def: { c: ['La puerta estaba abierta y {A} ya no estaba.', 'The door was open and {A} was gone.'], e: 'dos tan',
    n1: { i: '{A} se escapó mientras…', o: ['', 'pasillo', 'a,72,8,56,s 💨,50,10,36', '', '{A} se escapó mientras yo dormía.', '{A} escaped while I was sleeping.'] },
    n2: { i: 'Corría tan rápido que…', o: [
      ['⏪', 'pasillo', 'a,24,8,56,s a,74,8,56,o ⏪,50,40,34', 'flash', 'Corría tan rápido que llegó antes de salir.', '{HA} was running so fast that {hA} arrived before leaving.'],
      ['👤', 'pasillo', 'a,76,8,56,s a,34,2,60,s,sombra,r80 💫,34,50,24,gira', 'terremoto', 'Corría tan rápido que su sombra se cayó.', '{HA} was running so fast that {hiA} shadow fell down.'],
      ['🌃', 'pasillo', '🌃,34,20,64 a,76,8,54,s 💨,60,10,30', 'noche', 'Corría tan rápido que apagó las luces de la ciudad.', '{HA} was running so fast that {hA} turned off the city lights.']] },
    n3: { i: '…porque…', o: [
      ['💉', 'pasillo', 'a,34,2,96,s,crece 🧑‍⚕️,80,6,66 💉,60,50,26,tiembla', 'terremoto lluvia:💉', 'porque de repente oyó la palabra «veterinario».', 'because suddenly {hA} heard the word “vet”.'],
      ['🐶', 'pasillo', 'a,76,6,60,s 🐶,36,4,92,crece 🎾,56,40,18,gira', 'terremoto lluvia:🎾', 'porque el fiscal corría detrás y quería jugar.', 'because the prosecutor was running behind and wanted to play.']] } },
  g: { ch: '«¿Qué hacías anoche a las nueve?», espera; y entonces, dando un golpe en la mesa: «¿Y qué pasó de repente?».',
    nu: 'Usa las manos: palma quieta para «mientras», chasquido para «de repente».',
    co: 'Es el corazón de las cuatro semanas: {B} = decorado, {A} = acción. Si duda, pregunta solo: «¿Qué gato es?».',
    mi: 'Pide las dos mitades. Si da solo una («dormía»), abre la mano: «¿…cuando…?», y ocho segundos.',
    de: 'Si junta los dos pasados sin ayuda, márcalo como espontáneo («los dos pasados»): es lo más difícil del plan.' } });

S({ t: ['La noche, minuto a minuto', 'The night, minute by minute'], f: 'cocina', port: 'a,34,8,56,o b,64,8,60,d 🏺,84,8,28,r40',
  ch: ['¿Cuál fue la noche más larga de tu vida?', 'What was the longest night of your life?'], ch2: ['¿Por qué no dormías?', 'Why weren’t you sleeping?'],
  comp: ['tren'],
  mis: [{ k: 'cuenta', quien: 'a', nom: ['La versión de {A}', '{A}’s version'], f: 'cocina', t: ['La versión de {A}', '{A}’s version'], s: ['Seis fotos. Cuenta la noche entera.', 'Six photos. Tell the whole night.'], items: [
    ['02:59. ¿Cómo estaba la casa?', '02:59. What was the house like?', 'Eran las tres y todos…', 'Eran casi las tres y toda la familia dormía.', 'It was almost three and the whole family was sleeping.', 'Todo estaba demasiado tranquilo.', 'Everything was too quiet.', 'imp era', '!noche 🌙,80,56,36 b,40,4,66,d 💤,64,50,24'],
    ['03:00. De repente…', '03:00. Suddenly…', 'De repente, {A}…', 'De repente, {A} se despertó porque tenía hambre.', 'Suddenly {A} woke up because {hA} was hungry.', 'El estómago de {A} tiene su propio despertador.', '{A}’s stomach has its own alarm clock.', 'dos refl porque', 'a,40,4,76,s ⏰,78,40,40'],
    ['03:01. ¿Qué hizo primero? ¿Y después?', '03:01. What did {hA} do first? And then?', 'Primero… y después…', 'Primero saltó a la mesa y después abrió la nevera.', 'First {hA} jumped on the table and then opened the fridge.', 'La nevera no gritó. Es cómplice.', 'The fridge didn’t scream. It’s an accomplice.', 'orden pret', '#nevera,70,2,92 a,30,10,60,o'],
    ['03:02. ¿Qué pasó con el jarrón?', '03:02. What happened to the vase?', 'Lo…', 'Lo empujó con la cola y lo rompió.', '{HA} pushed it with {hiA} tail and broke it.', 'Descanse en paz, jarrón.', 'Rest in peace, vase.', 'lo pret', '🏺,34,4,56,r30 💥,66,14,70'],
    ['03:03. ¿Y {B}? ¿Qué hacía?', '03:03. And {B}? What was {hB} doing?', 'Mientras tanto, {B}…', 'Mientras tanto, {B} dormía encima del pollo.', 'Meanwhile, {B} was sleeping on top of the chicken.', 'Por eso nadie encontró el pollo.', 'That’s why nobody found the chicken.', 'imp', '🍗,50,0,44 b,50,28,62,d'],
    ['03:04. ¿Cómo terminó?', '03:04. How did it end?', 'Por fin…', 'Por fin, mi madre encendió la luz y {A} se escapó.', 'Finally, my mom turned on the light and {A} escaped.', 'Y tú dijiste: «Yo no sé nada».', 'And you said: “I know nothing.”', 'orden pret refl', '💡,24,30,60 a,66,4,64,s 💨,90,8,30']] },
  { k: 'cuenta', quien: '🏺', nom: ['La versión del jarrón', 'The vase’s version'], f: 'sala', t: ['La versión del jarrón', 'The vase’s version'], s: ['Hoy tú eres el jarrón. Cuenta tu tragedia.', 'Today you are the vase. Tell your tragedy.'], items: [
    ['Antes. ¿Cómo era tu vida?', 'Before. What was your life like?', 'Yo era… y vivía…', 'Yo era un jarrón feliz y vivía encima de la mesa.', 'I was a happy vase and I lived on the table.', 'Suena una música triste.', 'Sad music plays.', 'era imp', '🏺,50,10,70 🌸,50,66,30'],
    ['Todos los días…', 'Every day…', 'Todos los días veía…', 'Todos los días veía la tele con la abuela.', 'Every day I watched TV with Grandma.', 'Telenovelas. Las ocho mejores.', 'Soap operas. The eight best ones.', 'era', '🏺,30,6,60 📺,72,10,60'],
    ['03:01. De repente…', '03:01. Suddenly…', 'De repente, {A}…', 'De repente, {A} saltó y me miró.', 'Suddenly {A} jumped and looked at me.', 'No era una mirada de amor.', 'It was not a look of love.', 'pret', '🏺,72,6,60,tiembla a,30,4,70,o'],
    ['03:02. ¿Qué te hizo?', '03:02. What did {hA} do to you?', 'Me… y me…', 'Me empujó y me caí al suelo.', '{HA} pushed me and I fell to the floor.', 'Despacio. Mirándote a los ojos.', 'Slowly. Looking into your eyes.', 'pret refl', 'a,26,30,56,o 🏺,72,6,50,r60'],
    ['03:03. ¿Vino alguien?', '03:03. Did anyone come?', 'Grité, pero nadie…', 'Grité, pero nadie vino porque todos dormían.', 'I screamed, but nobody came because everyone was sleeping.', 'Los jarrones gritan muy bajito.', 'Vases scream very quietly.', 'dos irreg porque', '💥,40,8,70 b,76,4,56,d'],
    ['Hoy. ¿Dónde estás? ¿Qué quieres?', 'Today. Where are you? What do you want?', 'Ahora estoy en… y quiero…', 'Ahora estoy en la basura y quiero la verdad.', 'Now I’m in the trash and I want the truth.', 'El juez se seca una lágrima.', 'The judge wipes away a tear.', 'estar modal', '🗑️,50,4,80 🏺,50,58,32,r20']] }],
  def: { c: ['Fue una noche que nadie quiere recordar.', 'It was a night nobody wants to remember.'], e: 'irreg tan',
    n1: { i: 'La noche fue…', o: ['', 'cocina', 'a,40,6,60,s b,70,6,64,d', 'noche', 'La noche fue muy larga.', 'The night was very long.'] },
    n2: { i: 'La noche fue tan larga que…', o: [
      ['🐓', 'cocina', '🐓,50,8,66 💤,76,56,30 a,20,6,46,s', 'noche', 'La noche fue tan larga que el gallo se durmió.', 'The night was so long that the rooster fell asleep.'],
      ['🍽️', 'cocina', 'b,50,4,80,h 🍽️,18,8,34 🍽️,82,8,34 🍗,20,46,26 🍕,80,46,26', 'lluvia:🍗', 'La noche fue tan larga que {B} cenó cinco veces.', 'The night was so long that {B} had dinner five times.'],
      ['☕', 'cocina', '🌝,50,30,64,flota ☕,76,12,40', 'espacio', 'La noche fue tan larga que la luna pidió un café.', 'The night was so long that the moon ordered a coffee.']] },
    n3: { i: '…porque…', o: [
      ['⏰', 'cocina', 'a,34,4,80,o ⏰,74,10,72,tiembla', 'terremoto lluvia:⏰', 'porque {A} apagaba el reloj cada cinco minutos.', 'because {A} kept turning off the clock every five minutes.'],
      ['🤐', 'juzgado', 'a,24,6,60,n b,76,6,66,n 🤐,50,40,44', 'terremoto noche', 'porque nadie quería decir la verdad.', 'because nobody wanted to tell the truth.']] } },
  g: { ch: '«¿Cuál fue la noche más larga de tu vida?» Una frase suya basta. Hoy no hay palabras nuevas: todo es contar.',
    co: 'El tren es la receta de cualquier historia. Déjalo a la vista en el Tablero de pruebas durante la misión.',
    mi: 'Seis fotos, seis frases. No cortes entre foto y foto. Si va bien, al final pídele las seis seguidas sin parar, y cronométralo: es el rato más largo que va a hablar seguido.',
    de: 'Mitad larga del curso superada. Si hoy cuenta seis frases seguidas, díselo con el número: «Seis seguidas. El primer día fue una».' } });

S({ t: ['El gato que sabía demasiado', 'The cat who knew too much'], f: 'museo', port: 'a,50,17,64,n 🕶️,50,58,14 💻,78,8,34',
  ch: ['¿Qué sabe tu gato de ti que nadie más sabe?', 'What does your cat know about you that nobody else knows?'], ch2: ['¿Qué sabes hacer muy mal?', 'What can you do really badly?'],
  comp: ['saber'],
  mis: [Object.assign({ items: [
    ['«¿{A} conoce esta ciudad?»', '“Does {A} know this city?”', 'La conoce, pero…', 'Conoce la ciudad, pero solo de noche.', '{HA} knows the city, but only at night.', 'Los restaurantes también conocen a {A}.', 'The restaurants know {A} too.', 'conocer'],
    ['«¡{A} sabe un secreto!»', '“{A} knows a secret!”', 'Sabe un secreto, pero no sabe…', 'Sabe un secreto, pero no sabe hablar.', '{HA} knows a secret, but can’t talk.', '{A} sonríe. No es una buena señal.', '{A} smiles. That’s not a good sign.', 'saber'],
    ['«¿Conoce usted a este desconocido?»', '“Do you know this stranger?”', 'No lo conozco. Si…', 'No lo conozco. Es un desconocido.', 'I don’t know him. He’s a stranger.', 'El juez piensa. Tiene lógica.', 'The judge thinks. It makes sense.', 'conocer lo'],
    ['«¿{B} sabe cocinar?»', '“Can {B} cook?”', 'No sabe…, pero conoce…', 'No sabe cocinar, pero conoce todas las cocinas.', '{HB} can’t cook, but {hB} knows every kitchen.', 'Tres cocineros salen corriendo.', 'Three cooks run away.', 'saber conocer']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber si conoce a {A}.', 'You want to know if he knows {A}.', '¿Conoce…?', '¿Conoce usted a {A}?', 'Do you know {A}?', '«Por desgracia, sí.»', '“Unfortunately, yes.”', 'preg conocer'],
    ['Quieres saber si {A} sabe la contraseña.', 'You want to know if {A} knows the password.', '¿{A} sabe…?', '¿{A} sabe la contraseña?', 'Does {A} know the password?', '«La contraseña, la fecha y dónde vive usted.»', '“The password, the date and where you live.”', 'preg saber'],
    ['Quieres saber si {B} sabe nadar.', 'You want to know if {B} can swim.', '¿{B} sabe…?', '¿{B} sabe nadar?', 'Can {B} swim?', '«No. Pero flota.»', '“No. But {hB} floats.”', 'preg saber'],
    ['Quieres saber quién es el desconocido de la foto.', 'You want to know who the stranger in the photo is.', '¿Quién…?', '¿Quién es el desconocido de la foto?', 'Who is the stranger in the photo?', '«Es {A} con un bigote falso. Encima de su bigote.»', '“It’s {A} with a fake mustache. On top of {hiA} mustache.”', 'preg ser']] }, TEST('🕵️', ['Testigo: el detective', 'Witness: the detective'], 'museo'))],
  def: { c: ['{A} sabe cosas. Demasiadas cosas.', '{A} knows things. Too many things.'], e: 'saber tan',
    n1: { i: '{A} sabe…', o: ['', 'museo', 'a,50,17,64,o 🤫,76,30,30', '', '{A} sabe un secreto.', '{A} knows a secret.'] },
    n2: { i: '{A} sabe tantos secretos que…', o: [
      ['💻', 'museo', 'a,34,6,66,o 💻,72,10,54,tiembla ❓,72,56,28,flota', '', '{A} sabe tantos secretos que el ordenador le pregunta a {A}.', '{A} knows so many secrets that the computer asks {A}.'],
      ['💐', 'museo', 'a,50,17,62,o 🕵️,16,6,54 🕵️‍♀️,84,6,54 💐,30,10,26 💐,70,10,26', 'lluvia:💐', '{A} sabe tantos secretos que los espías le mandan flores.', '{A} knows so many secrets that spies send {hmA} flowers.'],
      ['🔐', 'museo', 'a,50,6,84,n 🔐,50,62,30', 'flash', '{A} sabe tantos secretos que su cabeza necesita una contraseña.', '{A} knows so many secrets that {hiA} head needs a password.']] },
    n3: { i: '…porque…', o: [
      ['🐭', 'museo', 'a,50,17,80,o,crece 🐭,14,8,34,salta 🐭,32,8,28,salta 🐭,70,8,28,salta 🐭,86,8,34,salta', 'terremoto lluvia:🧀', 'porque conoce a todos los ratones de la ciudad.', 'because {hA} knows all the mice in the city.'],
      ['😴', 'sala', 'a,50,33,56,d 👂,20,30,50,tiembla 👂,80,30,50,x,tiembla', 'terremoto noche', 'porque nadie sospecha de un gato dormido.', 'because nobody suspects a sleeping cat.']] } },
  g: { ch: '«¿Qué sabe tu gato de ti que nadie más sabe?» Si no quiere decirlo, perfecto: «Un secreto». Ya tienes la palabra.',
    nu: 'Con nadar y cocinar, «sabe». Con la ciudad y el desconocido, «conoce». No lo expliques aún: que lo oiga.',
    co: 'Ordenador o pasaporte. Pregunta: «¿Lo guardas en la cabeza o le has puesto un sello?».',
    mi: 'De detective, contesta mirando a los lados. Si dice «conoce nadar», enseña el ordenador y espera.',
    de: 'Semana 4. Las palabras viejas tienen que salir solas: si usa una de las primeras semanas, márcala en la frase.' } });

S({ t: ['El día que lo supe', 'The day I found out'], f: 'museo', port: 'b,50,17,66,o 💡,76,40,30',
  ch: ['¿Qué tradición de tu casa no entiende nadie?', 'What tradition in your home does nobody understand?'], ch2: ['¿Quién la empezó?', 'Who started it?'],
  comp: ['flash'],
  mis: [Object.assign({ items: [
    ['«¿Cuándo supo usted que {A} robaba?»', '“When did you find out {A} was stealing?”', 'Lo supe…', 'Lo supe ayer: vi mi sándwich en su cama.', 'I found out yesterday: I saw my sandwich in {hiA} bed.', 'El sándwich declara mañana.', 'The sandwich testifies tomorrow.', 'supe lo'],
    ['«¿Qué hizo {A} por la comunidad?»', '“What did {A} do for the community?”', 'Contribuyó con…', 'Contribuyó con veinte ratones. Vivos.', '{HA} contributed twenty mice. Live ones.', 'La comunidad se subió a una silla.', 'The community climbed onto a chair.', 'pret'],
    ['«¿Es verdad que {A} emigró?»', '“Is it true that {A} emigrated?”', 'Emigró de… a… porque…', 'Emigró del sofá a la cama porque buscaba una vida mejor.', '{HA} emigrated from the sofa to the bed because {hA} was looking for a better life.', 'Un viaje de tres metros. Muy duro.', 'A three-meter journey. Very hard.', 'dos porque'],
    ['«¿Y qué herencia nos deja?»', '“And what heritage does {hA} leave us?”', 'Su herencia es…', 'Su herencia es el pelo: está en toda la ropa.', '{HiA} heritage is hair: it’s on all our clothes.', 'El juez se sacude la toga. Inútil.', 'The judge brushes his robe. Useless.', 'ser estar']] }, PERRO),
  Object.assign({ items: [
    ['Quieres saber cuándo conoció a {A}.', 'You want to know when he met {A}.', '¿Cuándo…?', '¿Cuándo conoció a {A}?', 'When did you meet {A}?', '«En 2021. Yo corría.»', '“In 2021. I was running.”', 'preg supe'],
    ['Quieres saber cómo supo la verdad.', 'You want to know how he found out the truth.', '¿Cómo…?', '¿Cómo supo la verdad?', 'How did you find out the truth?', '«La leí en un queso.»', '“I read it in a cheese.”', 'preg supe'],
    ['Quieres saber cuál es el origen de {A}.', 'You want to know {A}’s origin.', '¿Cuál es…?', '¿Cuál es el origen de {A}?', 'What is {A}’s origin?', '«Una caja de cartón. Muy elegante.»', '“A cardboard box. Very elegant.”', 'preg ser'],
    ['Quieres saber cuál fue su mayor logro.', 'You want to know {hiA} greatest achievement.', '¿Cuál fue…?', '¿Cuál fue su mayor logro?', 'What was {hiA} greatest achievement?', '«Abrió una lata sin manos. Una leyenda.»', '“{HA} opened a can without hands. A legend.”', 'preg irreg']] }, TEST('🐭', ['Testigo: el ratón historiador', 'Witness: the mouse historian'], 'museo'))],
  def: { c: ['El museo quiere un héroe. Tú tienes un gato.', 'The museum wants a hero. You have a cat.'], e: 'refl tan',
    n1: { i: '{A} se destacó…', o: ['', 'museo', 'a,50,17,64,o', '', '{A} se destacó en la comunidad.', '{A} stood out in the community.'] },
    n2: { i: 'Tuvo tanta influencia que…', o: [
      ['🐶', 'museo', 'a,50,17,60,o 🐶,16,6,44,salta 🐶,84,6,44,salta', '', 'Tuvo tanta influencia que los perros dijeron «miau».', '{HA} had so much influence that the dogs said “meow”.'],
      ['🛣️', 'sala', '🏙️,50,20,70 a,24,4,60,o 🪧,74,6,50', 'flash', 'Tuvo tanta influencia que la ciudad le puso su nombre a una calle.', '{HA} had so much influence that the city named a street after {hmA}.'],
      ['😴', 'museo', '😴,16,8,34 😴,34,8,34 😴,66,8,34 😴,84,8,34 a,50,17,60,d', 'noche', 'Tuvo tanta influencia que toda la comunidad durmió la siesta.', '{HA} had so much influence that the whole community took a nap.']] },
    n3: { i: '…porque…', o: [
      ['🏆', 'museo', 'a,50,17,80,d,oro,crece 🏆,16,8,50 🏆,84,8,50', 'terremoto lluvia:🏆', 'porque su mayor logro fue no hacer nada.', 'because {hiA} greatest achievement was doing nothing.'],
      ['🪑', 'juzgado', 'a,50,38,64,o,crece 👑,50,86,16 🪑,18,6,44,gira', 'terremoto lluvia:👑', 'porque conoció al presidente y le robó la silla.', 'because {hA} met the president and stole his chair.']] } },
  g: { ch: '«¿Qué tradición de tu casa no entiende nadie?» Puede ser una tontería: la noche de los tacos, un grito antes de comer. Si sale algo de la familia, escucha más y corrige menos.',
    nu: 'Hay diez y dos parejas: inmigrar entra, emigrar sale. Usa la puerta de tu cuarto: entra y sale delante de la cámara.',
    co: 'Haz el flash con los dedos cada vez que diga «supe» o «conocí». El gesto se le queda antes que la regla.',
    mi: 'Con las palabras grandes (influencia, herencia) el humor es ponérselas a un gato. No busques definiciones: busca frases.',
    de: 'Prepárale el de mañana: «La próxima, una leyenda de verdad».' } });

S({ t: ['Las siete vidas', 'The seven lives'], f: 'museo', port: 'a,50,17,64,o,oro',
  ch: ['¿Quién es una leyenda para ti?', 'Who is a legend for you?'], ch2: ['¿Qué hizo?', 'What did they do?'],
  comp: ['vidas'],
  mis: [{ k: 'cuenta', quien: '⚾', nom: ['Roberto Clemente', 'Roberto Clemente'], f: 'museo', t: ['Roberto Clemente', 'Roberto Clemente'], s: ['Béisbol y tres mil razones.', 'Baseball and three thousand reasons.'], items: [
    ['1934 · Puerto Rico', '1934 · Puerto Rico', 'Nació en…', 'Nació en Puerto Rico en 1934.', 'He was born in Puerto Rico in 1934.', 'De pequeño ya era rápido. No como {B}.', 'As a kid he was already fast. Unlike {B}.', 'pret', '🇵🇷,34,30,50 👶,72,8,60'],
    ['1955 · Pittsburgh', '1955 · Pittsburgh', 'Se fue a… y trabajó…', 'Se fue a Pittsburgh y trabajó como jugador de béisbol.', 'He went to Pittsburgh and worked as a baseball player.', 'Jugó dieciocho temporadas con el mismo equipo.', 'He played eighteen seasons with the same team.', 'pret irreg', '🧳,24,6,44 ⚾,50,34,40 🏙️,78,6,56'],
    ['3.000', '3,000', 'Logró…', 'Logró tres mil hits.', 'He got three thousand hits.', 'Exactos. Ni uno más.', 'Exactly. Not one more.', 'pret', '⚾,32,14,60,gira 💥,70,14,66'],
    ['1960 y 1971', '1960 and 1971', 'Ganó…', 'Ganó dos campeonatos con su equipo.', 'He won two championships with his team.', '{B} tiene cero, pero muy buena actitud.', '{B} has zero, but a great attitude.', 'pret', '🏆,32,8,72 🏆,68,8,72'],
    ['31 de diciembre de 1972 · Nicaragua', 'December 31, 1972 · Nicaragua', 'Murió cuando…', 'Murió cuando llevaba ayuda a Nicaragua.', 'He died when he was taking help to Nicaragua.', 'Allí hubo un terremoto, y él quería ayudar en persona.', 'There had been an earthquake, and he wanted to help in person.', 'dos', '✈️,34,40,50 📦,64,10,40 ❤️,82,40,30'],
    ['Hoy', 'Today', 'Contribuyó a… y todavía…', 'Contribuyó a su comunidad y todavía es una leyenda.', 'He contributed to his community and he is still a legend.', 'Por eso está en el museo. El gato está en la tienda.', 'That’s why he’s in the museum. The cat is in the gift shop.', 'pret ser', '🏛️,40,6,76 ⭐,78,40,40']] },
  { k: 'cuenta', quien: '👩‍🚀', nom: ['Ellen Ochoa', 'Ellen Ochoa'], f: 'museo', t: ['Ellen Ochoa', 'Ellen Ochoa'], s: ['Una flauta en el espacio.', 'A flute in space.'], items: [
    ['1958 · Los Ángeles', '1958 · Los Angeles', 'Nació en… y creció en…', 'Nació en Los Ángeles y creció en California.', 'She was born in Los Angeles and grew up in California.', 'De pequeña no había astronautas como ella.', 'When she was little there were no astronauts like her.', 'pret', '👶,32,8,62 🌴,72,4,84'],
    ['Física · Stanford', 'Physics · Stanford', 'Estudió… y se graduó…', 'Estudió física y se graduó en Stanford.', 'She studied physics and graduated from Stanford.', 'Y tocaba la flauta. Muy bien.', 'And she played the flute. Very well.', 'pret refl', '📚,32,6,60 🎓,70,20,60'],
    ['1993 · el espacio', '1993 · space', 'En 1993 fue…', 'En 1993 fue al espacio.', 'In 1993 she went to space.', 'Fue la primera mujer hispana en el espacio. Se llevó la flauta.', 'She was the first Hispanic woman in space. She took the flute.', 'irreg', '!noche 🚀,44,10,80 🌍,82,56,34'],
    ['× 4', '× 4', 'Fue al espacio…', 'Fue al espacio cuatro veces.', 'She went to space four times.', '{B} se cansa en la escalera.', '{B} gets tired on the stairs.', 'irreg', '!noche 🚀,16,14,50 🚀,38,24,50 🚀,60,14,50 🚀,82,24,50'],
    ['2013 · Houston', '2013 · Houston', 'Trabajó como…', 'Trabajó como directora del centro espacial de Houston.', 'She worked as the director of the space center in Houston.', 'Mandaba sobre los astronautas. Y ellos obedecían.', 'She was in charge of the astronauts. And they obeyed.', 'pret', '👩‍💼,34,6,70 🛰️,72,40,46'],
    ['Hoy', 'Today', 'Se destacó en… y…', 'Se destacó en la ciencia y abrió la puerta a otros.', 'She stood out in science and opened the door for others.', 'La puerta sigue abierta. {A} no la cierra nunca.', 'The door is still open. {A} never closes it.', 'pret refl', '👩‍🔬,34,6,70 🚪,74,4,78']] }],
  def: { c: ['Ahora te toca a ti: la biografía de {A}.', 'Now it’s your turn: {A}’s biography.'], e: 'pret tan',
    n1: { i: '{A} nació…', o: ['', 'museo', '📦,50,16,36 a,50,34,46,o', '', '{A} nació en una caja.', '{A} was born in a box.'] },
    n2: { i: 'Fue tan famos{oA} que…', o: [
      ['🏴', 'museo', 'a,50,17,64,o 🏰,18,6,56 🚩,82,8,56', 'flash', 'Fue tan famos{oA} que fundó su propio país.', '{HA} was so famous that {hA} founded {hiA} own country.'],
      ['⏱️', 'museo', 'a,50,17,60,n ⏱️,18,30,40 ⏱️,82,30,40', 'congela', 'Fue tan famos{oA} que los relojes se pararon cuando murió… la primera vez.', '{HA} was so famous that the clocks stopped when {hA} died… the first time.'],
      ['📚', 'museo', 'a,50,17,62,o 📚,18,8,50 📚,82,8,50', 'lluvia:📚', 'Fue tan famos{oA} que los niños lo estudiaron en la escuela.', '{HA} was so famous that kids studied it at school.']] },
    n3: { i: '…porque…', o: [
      ['🚪', 'cocina', '#nevera,66,2,96,crece a,26,6,60,o', 'terremoto lluvia:🏆', 'porque logró lo imposible: cerró la nevera.', 'because {hA} achieved the impossible: {hA} closed the fridge.'],
      ['🛠️', 'museo', 'a,50,17,84,o,oro,crece ⛑️,50,88,14 🛠️,16,8,44 🛠️,84,8,44', 'terremoto lluvia:⭐', 'porque trabajó un día entero. Uno.', 'because {hA} worked one whole day. One.']] } },
  g: { ch: '«¿Quién es una leyenda para ti?» Vale un jugador, un youtuber o su abuelo. «¿Qué hizo?», y espera un verbo en pasado.',
    nu: 'Son diez verbos de biografía, todos con cola -ó. Haz que los encadene sobre alguien que admire.',
    co: 'La vida de {A} es el molde: después, la misma escalera con una persona real.',
    mi: 'Lee tú la fecha y calla. La muerte de Clemente se cuenta en serio: es una historia buena, no la pases con prisa ni con chiste.',
    de: 'Recuérdale que mañana es el final: defensa completa y las 40 palabras del primer día.' } });

S({ t: ['El juicio final', 'The final verdict'], f: 'juzgado', port: 'a,34,34,46,n b,66,34,50,n',
  ch: ['Abogado, ¿está listo?', 'Counselor, are you ready?'], ch2: ['Una frase: ¿por qué es inocente {A}?', 'One sentence: why is {A} innocent?'],
  comp: [], final: true,
  mis: [Object.assign({ items: [
    ['«¿Cómo es su cliente?»', '“What is your client like?”', 'Es…, pero…', 'Es orgullos{oA} y un poco torpe, pero es inocente.', '{HA} is proud and a bit clumsy, but {hA} is innocent.', 'El jurado mira a {A}. {A} tira un vaso.', 'The jury looks at {A}. {A} knocks over a glass.', 'ser'],
    ['«¿Qué pasó la noche del crimen?»', '“What happened the night of the crime?”', 'Primero… después… por fin…', 'Primero entró en la cocina, después saltó y por fin se durmió.', 'First {hA} went into the kitchen, then jumped and finally fell asleep.', 'El fiscal toma notas. Con los dientes.', 'The prosecutor takes notes. With his teeth.', 'orden pret'],
    ['«¿Y qué hacía {B} cuando se rompió el jarrón?»', '“And what was {B} doing when the vase broke?”', '{B} … cuando…', '{B} dormía cuando se rompió el jarrón.', '{B} was sleeping when the vase broke.', '{B} ronca para confirmarlo.', '{B} snores to confirm it.', 'dos'],
    ['«Última pregunta. ¿Cuándo supo usted la verdad?»', '“Last question. When did you find out the truth?”', 'Supe la verdad cuando…', 'Supe la verdad cuando vi el pollo debajo de la cama.', 'I found out the truth when I saw the chicken under the bed.', 'Silencio. El pollo entra en la sala.', 'Silence. The chicken enters the room.', 'supe']] }, PERRO, { s: ['Las cuatro últimas preguntas del fiscal.', 'The prosecutor’s last four questions.'] })],
  def: { c: ['El juez levanta el martillo. Es tu última defensa.', 'The judge lifts the gavel. It’s your last defense.'], e: 'ser tan',
    n1: { i: '{A} es…', o: ['', 'juzgado', 'a,50,34,50,n', '', '{A} es inocente.', '{A} is innocent.'] },
    n2: { i: 'Es tan inocente que…', o: [
      ['🧑‍⚖️', 'juzgado', 'a,50,34,54,o 🧑‍⚖️,16,6,58 🔨,30,20,26,gira', 'flash', 'Es tan inocente que el juez le regala su martillo.', '{HA} is so innocent that the judge gives {hmA} his gavel.'],
      ['🛋️', 'juzgado', '🛋️,50,4,60,tiembla a,82,6,50,s 🙋,50,60,30', 'flash', 'Es tan inocente que el sofá dice: «Fui yo».', '{HA} is so innocent that the sofa says: “It was me.”'],
      ['🐶', 'juzgado', 'a,34,34,46,o 🐶,74,6,60 😭,74,60,26', 'lluvia:💧', 'Es tan inocente que el fiscal llora y pide perdón.', '{HA} is so innocent that the prosecutor cries and apologizes.']] },
    n3: { i: '…porque…', o: [
      ['💤', 'juzgado', 'a,34,34,56,o b,66,34,60,d 🎉,14,10,40 🎉,86,10,40,x', 'terremoto lluvia:🎉', 'porque aquella noche dormía, soñaba y no hizo nada.', 'because that night {hA} was sleeping, dreaming and did nothing.'],
      ['👜', 'juzgado', 'a,50,34,64,o,crece ⚖️,18,8,50 ⚖️,82,8,50', 'terremoto lluvia:⭐', 'porque la verdad siempre sale, como un gato de una bolsa.', 'because the truth always gets out, like a cat out of a bag.']] } },
  g: { ch: 'Ponte serio: «Abogado, ¿está listo?». Una sola frase y a trabajar: hoy hay medida.',
    mi: 'Cuatro preguntas, cuatro tiempos distintos. No des pista hasta pasados ocho segundos: es la prueba de todo el mes.',
    de: 'La defensa de hoy, dos veces. La segunda, de pie si quiere. Es la última portada.',
    fin: 'Abre el avance y enséñale las mismas 40 palabras, primer día y hoy, una junto a otra. No digas si está bien o mal: pregúntale qué ve él.' } });
