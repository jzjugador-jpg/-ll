/* EL BANCO DE PALABRAS: 116, de la semana 1 a la 7 del curso.
   Cada palabra: [id, español, inglés, dibujo, pista (una comparación, nunca la traducción), pista en inglés, cómo reconocerla escrita]
   Dibujo: figuras separadas por espacios, «qué,x,y,alto,extra» en % de la viñeta. a y b son los dos gatos; la cara es n normal, h habla, s sorpresa, d dormido, o orgulloso.
   En los textos: {A} y {B} son los nombres; {oA} pone o/a según sea gato o gata; {elA} el/la; {unA} un/una. */
const PALABRAS = {}, ORDEN = [];
const PREG = {
  es: ['¿Cómo es?', 'What is he like?'], tiene: ['¿Qué tiene?', 'What does he have?'], que: ['¿Qué es?', 'What is it?'], quien: ['¿Quién es?', 'Who is it?'],
  hace: ['¿Qué hace?', 'What is he doing?'], paso: ['¿Qué hizo?', 'What did he do?'], cuando: ['¿Cuándo? ¿Cada cuánto?', 'When? How often?'], esta: ['¿Cómo está?', 'What state is it in?'], como: ['¿Cómo pasó?', 'How did it happen?']
};
const banco = (ses, preg, lista) => lista.forEach(([id, es, en, d, p, pe, re, q]) => { PALABRAS[id] = { id, es, en, d, pista: [p, pe], re: new RegExp('(^|[^a-zñ])(' + re + ')', 'i'), ses, preg: PREG[q || preg] || q }; ORDEN.push(id); });

banco(1, 'es', [
  ['perezoso', 'perezoso', 'lazy', 'b,46,0,88,d 💤,86,58,34', 'Es un teléfono al 1 % de batería.', 'He is a phone at 1% battery.', 'perezos'],
  ['orgulloso', 'orgulloso', 'proud', 'a,50,0,80,o 👑,46,72,26', 'Se mira en una cuchara y se aplaude.', 'He sees himself in a spoon and applauds.', 'orgullos'],
  ['valiente', 'valiente', 'brave', 'a,26,0,66,o 🦁,76,4,74', 'Ve un león y le dice: «Siéntate».', 'He sees a lion and says: “Sit.”', 'valiente'],
  ['torpe', 'torpe', 'clumsy', 'a,38,0,84,s 🍌,80,2,24 💥,78,34,44', 'Se cae hasta cuando está sentado.', 'He falls down even when he is sitting.', 'torpe'],
  ['tranquilo', 'tranquilo', 'calm', '🌋,72,8,88 b,34,0,72,d', 'Explota un volcán y él pide otro café.', 'A volcano erupts and he orders another coffee.', 'tranquil'],
  ['celoso', 'celoso', 'jealous', 'b,74,0,62,o ❤️,74,68,24 a,26,0,78,s', 'Cuenta los segundos que miras al otro gato.', 'He counts the seconds you look at the other cat.', 'celos'],
  ['culpable', 'culpable', 'guilty', 'a,46,0,86,n 🪶,72,24,26 🪶,18,50,22,r60 🪶,82,62,20,r120', 'Tiene plumas en la boca y dice: «¿Qué pájaro?».', 'Feathers in his mouth, and he says: “What bird?”', 'culpable'],
  ['inocente', 'inocente', 'innocent', 'b,42,0,84,n 😇,84,52,38', 'No fue él. Esta vez.', 'It wasn’t him. This time.', 'inocente'],
]);
banco(2, 'tiene', [
  ['hambre', 'hambre', 'hunger', 'a,32,0,84,h 🍕,76,44,34 🍗,72,6,34', 'Se comería la mesa. Y las sillas.', 'He would eat the table. And the chairs.', 'hambre'],
  ['sed', 'sed', 'thirst', '🏜️,50,0,100 b,34,0,66,h 🥤,80,8,46', 'Es un desierto en la boca.', 'It’s a desert in your mouth.', 'sed([^aeiou]|$)'],
  ['sueno', 'sueño', 'sleepiness', 'b,40,0,84,d 🌙,84,54,40', 'Los ojos pesan como dos sofás.', 'Your eyes weigh as much as two sofas.', 'sue(ñ|n)o'],
  ['prisa', 'prisa', 'a hurry', 'a,36,0,84,s ⏰,80,40,44 💨,80,4,30', 'El reloj corre detrás de ti.', 'The clock is running after you.', 'prisa'],
  ['calor', 'calor', 'heat', '☀️,76,38,60 b,36,0,78,h 🫠,82,2,30', 'Eres un helado en agosto.', 'You are an ice cream in August.', 'calor([^i]|$)'],
  ['frio', 'frío', 'cold', 'a,36,0,82,s 🧊,80,4,38 ❄️,78,52,38', 'Eres un pingüino que perdió el abrigo.', 'You are a penguin that lost its coat.', 'frio([^s]|$)'],
  ['miedo', 'miedo', 'fear', 'a,32,0,78,s 👻,78,18,62', 'Tu corazón quiere salir por la puerta.', 'Your heart wants to leave through the door.', 'miedo'],
  ['culpa', 'la culpa', 'the blame', 'a,50,0,82,s 👉,12,40,28 👈,88,40,28', 'Todos los dedos te señalan a ti.', 'Every finger points at you.', 'culpa([^b]|$)'],
]);
banco(3, 'que', [
  ['juez', 'el juez', 'the judge', '🧑‍⚖️,50,4,92', 'Tiene un martillo y no construye nada.', 'He has a hammer and builds nothing.', '(juez|jueces)', 'quien'],
  ['testigo', 'el testigo', 'the witness', 'b,46,0,80,s 👀,84,54,40', 'Lo vio todo. Y preferiría no verlo.', 'He saw everything. He would rather not have.', 'testigo', 'quien'],
  ['prueba', 'la prueba', 'the evidence', '🐾,28,14,40 🐾,52,40,36,r20 🔍,72,14,74', 'Es una huella que habla.', 'It’s a footprint that talks.', 'prueba'],
  ['verdad', 'la verdad', 'the truth', '⚖️,46,6,82 ✅,84,54,34', 'Siempre sale, como un gato de una bolsa.', 'It always gets out, like a cat out of a bag.', 'verdad'],
  ['mentira', 'la mentira', 'the lie', '🤥,50,10,80', 'Tiene las patas muy cortas: no llega lejos.', 'It has very short legs: it doesn’t get far.', 'mentira'],
  ['ladron', 'el ladrón', 'the thief', '🥷,40,2,86 💰,80,4,42', 'Entra sin llamar y sale con tu tele.', 'He comes in without knocking and leaves with your TV.', 'ladron', 'quien'],
  ['ayudar', 'ayudar', 'to help', 'b,76,0,58,s 🛟,48,10,46 a,20,0,72,o', 'Es ser el paraguas de otra persona.', 'It’s being someone else’s umbrella.', 'ayud', 'hace'],
  ['esconder', 'esconder', 'to hide (something)', 'a,28,0,78,n 📦,72,0,56 🐟,72,46,28', 'Es poner algo donde nadie mira.', 'It’s putting something where nobody looks.', 'escond', 'hace'],
]);
banco(4, 'hace', [
  ['dormir', 'dormir', 'to sleep', 'b,50,16,66,d 🛋️,50,0,40', 'Es el deporte favorito de los gatos.', 'It’s cats’ favorite sport.', '(duerm|dorm|durm)'],
  ['almorzar', 'almorzar', 'to have lunch', 'b,34,0,80,h 🍽️,78,8,48 🕐,80,60,32', 'Es comer, pero a la una de la tarde.', 'It’s eating, but at one in the afternoon.', '(almuerz|almorz|almorc)'],
  ['volver', 'volver', 'to come back', '🪃,28,44,46 🏠,74,4,62 ↩️,30,4,30', 'Un bumerán siempre lo hace.', 'A boomerang always does it.', '(vuelv|volv)'],
  ['empezar', 'empezar', 'to start', 'a,30,0,76,o ▶️,76,24,52', 'Es apretar el botón verde.', 'It’s pressing the green button.', '(empiez|empez|empec)'],
  ['cerrar', 'cerrar', 'to close', '🚪,42,2,92 🔒,80,20,40', 'Nadie lo hace nunca con la nevera.', 'Nobody ever does it with the fridge.', '(cierr|cerr)'],
  ['perder', 'perder', 'to lose', '🧦,36,8,62 ❓,76,30,56', 'Lo haces cada semana con un calcetín.', 'You do it every week with one sock.', '(pierd|perd)'],
  ['pedir', 'pedir', 'to ask for', 'a,30,0,82,h 🥺,74,50,38 🐟,74,8,34', 'Es querer algo y poner cara de pena.', 'It’s wanting something and making a sad face.', '(pid|ped)(o|e|i)'],
  ['jugar', 'jugar', 'to play', 'a,32,0,80,o 🧶,76,4,48', 'Es lo contrario de trabajar, con una bola de lana.', 'It’s the opposite of working, with a ball of yarn.', '(jueg|jug)(o|a|u)'],
]);
banco(5, 'hace', [
  ['despertarse', 'despertarse', 'to wake up', 'b,34,0,78,s ⏰,78,34,50 ☀️,78,2,28', 'Es volver del mundo de los sueños.', 'It’s coming back from dreamland.', '(despiert|despert)'],
  ['levantarse', 'levantarse', 'to get up', '🛏️,38,0,46 b,38,36,60,n ⬆️,84,26,46', 'La cama te abraza y tú le dices adiós.', 'The bed hugs you and you say goodbye.', 'levant'],
  ['ducharse', 'ducharse', 'to take a shower', 'a,40,0,72,s 🚿,58,48,52', 'Es lluvia, pero en casa y con jabón.', 'It’s rain, but at home and with soap.', 'duch'],
  ['vestirse', 'vestirse', 'to get dressed', 'a,28,0,80,o 👔,68,28,52 👖,88,2,46', 'Es pasar de pijama a persona.', 'It’s going from pajamas to person.', '(vist|vest)(o|e|i)'],
  ['sentarse', 'sentarse', 'to sit down', '🪑,50,0,64 b,50,34,60,o', 'Tus piernas se van de vacaciones.', 'Your legs go on vacation.', '(sient|sent)(o|a|e|é)'],
  ['divertirse', 'divertirse', 'to have fun', 'a,32,0,78,h 🎉,74,40,54 😂,80,4,34', 'El tiempo vuela, y tú con él.', 'Time flies, and you with it.', '(diviert|divert|divirt)'],
  ['acostarse', 'acostarse', 'to go to bed', '🛏️,44,0,60 🌙,84,56,38 b,24,30,46,n', 'Es ponerse horizontal y quedarse así.', 'It’s going horizontal and staying that way.', '(acuest|acost)'],
  ['dormirse', 'dormirse', 'to fall asleep', '🐑,72,4,40 🐑,88,34,34 🐑,68,58,28 b,30,0,72,d', 'Cuentas tres ovejas y desapareces.', 'You count three sheep and disappear.', '(me|te|se|nos) (duerm|dorm|durm)|dormirse'],
]);
banco(6, 'hace', [
  ['regalar', 'regalar', 'to give as a gift', 'a,28,0,80,o 🎁,74,4,62', 'Es dar algo con un lazo encima.', 'It’s giving something with a bow on top.', 'regal'],
  ['prestar', 'prestar', 'to lend', '📚,24,26,46 🔄,50,34,36 b,80,0,64,n', 'Es dar algo con una cuerda, para que vuelva.', 'It’s giving something on a string, so it comes back.', 'prest'],
  ['mandar', 'mandar', 'to send', '✉️,34,20,54 💨,68,24,36 📱,86,8,50', 'Es lanzar un mensaje al otro lado del mundo.', 'It’s throwing a message to the other side of the world.', 'mand(o|a|é|e)'],
  ['molestar', 'molestar', 'to bother', 'b,72,0,72,s 🎺,30,30,54 🦟,54,68,24', 'Es ser un mosquito a las tres de la mañana.', 'It’s being a mosquito at three in the morning.', 'molest'],
  ['doler', 'doler', 'to hurt', '🤕,42,10,76 ⚡,82,46,46', 'Una parte de tu cuerpo grita.', 'A part of your body is screaming.', '(duel|dol(i|e))'],
  ['nevera', 'la nevera', 'the fridge', '#nevera,50,2,94', 'Es una casa pequeña donde siempre es invierno.', 'It’s a little house where it’s always winter.', 'nevera', 'que'],
  ['almohada', 'la almohada', 'the pillow', '#almohada,50,12,70', 'Es una nube para la cabeza.', 'It’s a cloud for your head.', 'almohada', 'que'],
  ['jarron', 'el jarrón', 'the vase', '🏺,50,4,88', 'Es una botella con traje de fiesta.', 'It’s a bottle in a party suit.', 'jarron', 'que'],
]);
banco(7, 'hace', [
  ['romper', 'romper', 'to break', '🏺,34,4,60,r30 💥,64,14,72', 'Es convertir una cosa en muchas cosas.', 'It’s turning one thing into many things.', '(romp|rot[oa])'],
  ['saltar', 'saltar', 'to jump', '🦘,34,18,72 a,78,26,60,s', 'El suelo te molesta un segundo.', 'The floor bothers you for a second.', 'salt'],
  ['empujar', 'empujar', 'to push', 'a,26,0,78,n 👉,52,34,28 📦,78,0,52', 'Es decirle a una mesa: «Más allá».', 'It’s telling a table: “Over there.”', 'empuj'],
  ['robar', 'robar', 'to steal', 'a,34,0,80,o 🥩,72,8,40 💨,88,44,26 🚨,72,64,26', 'Es comprar, pero sin pagar.', 'It’s shopping, but without paying.', 'rob(o|a|é|e|ó)'],
  ['gritar', 'gritar', 'to shout', 'a,30,0,82,h 📢,74,28,58', 'Es hablar en mayúsculas.', 'It’s talking in capital letters.', 'grit'],
  ['limpiar', 'limpiar', 'to clean', '🧹,34,6,82 🧽,72,8,38 ✨,76,52,38', 'Es borrar la escena del crimen.', 'It’s erasing the crime scene.', 'limpi'],
  ['ventana', 'la ventana', 'the window', '🪟,50,6,88', 'Es una tele que solo pone la calle.', 'It’s a TV that only shows the street.', 'ventana', 'que'],
  ['basura', 'la basura', 'the trash', '🗑️,44,2,84 🪰,82,58,24', 'Es el restaurante favorito de las moscas.', 'It’s the flies’ favorite restaurant.', 'basura', 'que'],
]);
const ayer = (h, e, i) => [`Hoy ${h}. Ayer…`, `Today ${e}. Yesterday…`];
banco(8, 'hace', [
  ['tuve', 'tuve', 'I had', '🎒,40,6,80 📸,82,48,36', 'Familia de la U. Empieza por t.', 'The U family. Starts with t.', '(tuv)', ayer('tengo', 'I have')],
  ['estuve', 'estuve', 'I was (somewhere)', '📍,40,6,84 📸,82,48,36', 'Es «tuve» con sombrero: es + …', 'It’s “tuve” with a hat on: es + …', '(estuv)', ayer('estoy', 'I am')],
  ['pude', 'pude', 'I was able to', '💪,40,8,80 📸,82,48,36', 'Familia de la U. Del verbo poder.', 'The U family. From poder.', '(pud)', ayer('puedo', 'I can')],
  ['puse', 'puse', 'I put', '🐟,30,40,38 🛏️,40,0,46 📸,84,50,34', 'Familia de la U. Rima con «blusa», más o menos.', 'The U family. Almost rhymes with “blusa”.', '(pus(e|i|o))', ayer('pongo', 'I put')],
  ['hice', 'hice', 'I did, I made', '🛠️,40,8,78 📸,82,48,36', 'Familia de la I. La h no suena: es fantasma.', 'The I family. The h is a ghost: silent.', '(hic(e|i)|hizo)', ayer('hago', 'I do')],
  ['vine', 'vine', 'I came', '🚶,36,4,84 🏠,78,4,52 📸,80,62,28', 'Familia de la I. Suena como «vino» de beber.', 'The I family. Sounds like “vino”, the drink.', '(vin(e|i|o))', ayer('vengo', 'I come')],
  ['dije', 'dije', 'I said', '🗣️,40,10,78 📸,82,48,36', 'Familia de la I. La j raspa como un gato.', 'The I family. The j scratches like a cat.', '(dij)', ayer('digo', 'I say')],
  ['fui', 'fui', 'I went / I was', '🏃,38,6,82 📸,82,48,36', 'Vive sola. Tres letras y vale por dos verbos.', 'It lives alone. Three letters, two verbs.', '(fui|fue)', ayer('voy', 'I go')],
]);
banco(9, 'que', [
  ['cocina', 'la cocina', 'the kitchen', '@cocina', 'Es el lugar donde la nevera es el jefe.', 'It’s the place where the fridge is the boss.', 'cocina([^nr]|$)'],
  ['pasillo', 'el pasillo', 'the hallway', '@pasillo', 'Es una calle dentro de casa.', 'It’s a street inside the house.', 'pasillo'],
  ['lluvia', 'la lluvia', 'the rain', '🌧️,50,8,84', 'Es el cielo cuando se ducha.', 'It’s the sky taking a shower.', '(lluvia|llov|lluev)'],
  ['luz', 'la luz', 'the light', '💡,50,6,88', 'Es la enemiga de los monstruos.', 'It’s the enemy of monsters.', '(luz|luces)'],
  ['sombra', 'la sombra', 'the shadow', '🔦,16,8,36,x a,64,0,96,n,sombra', 'Te copia todo el día y nunca habla.', 'It copies you all day and never talks.', 'sombra'],
  ['ruido', 'el ruido', 'the noise', '🐘,40,4,70 🔊,82,46,42', 'Es un elefante con zapatos en el piso de arriba.', 'It’s an elephant in shoes on the floor above.', 'ruido'],
  ['oscuro', 'oscuro', 'dark', '!noche 👀,50,34,36', 'Está como dentro de una bota.', 'It’s like being inside a boot.', 'oscur', 'esta'],
  ['vacio', 'vacío', 'empty', 'b,30,0,76,s 🍽️,76,6,52', 'Así está siempre su plato, según el gato.', 'That’s always the state of his plate, according to the cat.', '(vacio|vacia)', 'esta'],
]);
banco(10, 'que', [
  ['barrio', 'el barrio', 'the neighborhood', '🏘️,50,4,88', 'Es tu país, pero en cinco calles.', 'It’s your country, in five streets.', 'barrio'],
  ['vecino', 'el vecino', 'the neighbor', '🧔,30,6,72 🧱,56,4,60 👂,82,34,44', 'Vive al otro lado de la pared y lo oye todo.', 'He lives on the other side of the wall and hears everything.', 'vecin', 'quien'],
  ['cuarto', 'el cuarto', 'the bedroom', '🚪,24,2,84 🛏️,66,2,52 🧸,86,40,28', 'Es tu reino de cuatro paredes.', 'It’s your four-walled kingdom.', 'cuarto'],
  ['juguete', 'el juguete', 'the toy', '🪀,32,10,70 🧸,70,4,68', 'Solo trabaja cuando un niño lo mira.', 'It only works when a kid is looking.', 'juguete'],
  ['antes', 'antes', 'before', '⏪,50,16,68', 'Es lo que está detrás de «ahora».', 'It’s what’s behind “now”.', 'antes', 'cuando'],
  ['siempre', 'siempre', 'always', '♾️,50,18,64', 'Es el cien por cien de las veces.', 'It’s one hundred percent of the time.', 'siempre', 'cuando'],
  ['aveces', 'a veces', 'sometimes', '🎲,34,14,56 🌗,74,20,54', 'Sí, no, sí, no, no, sí.', 'Yes, no, yes, no, no, yes.', 'a veces', 'cuando'],
  ['todoslosdias', 'todos los días', 'every day', '📅,36,10,72 🪥,80,18,48', 'Como cepillarse los dientes. En teoría.', 'Like brushing your teeth. In theory.', 'todos los dias', 'cuando'],
]);
banco(11, 'paso', [
  ['derepente', 'de repente', 'suddenly', '⚡,50,6,88', '¡Pum! Sin avisar.', 'Bam! No warning.', 'de repente', 'como'],
  ['mientras', 'mientras', 'while', '📺,28,12,58 📺,72,12,58', 'Son dos pantallas encendidas a la vez.', 'It’s two screens on at the same time.', 'mientras', 'cuando'],
  ['sonar', 'sonar', 'to ring', '☎️,42,8,70 🔔,82,46,42', 'Lo hace el teléfono, siempre en el cine.', 'Phones do it, always at the movies.', '(suen|son(o|ó|ar|aba|ab)([^s]|$))', 'hace'],
  ['llamar', 'llamar', 'to call', '📞,34,20,62 👂,78,22,50', 'Es entrar por la oreja de otra persona.', 'It’s going in through someone else’s ear.', 'llam', 'hace'],
  ['caerse', 'caerse', 'to fall down', 'a,40,10,76,s,r100 🍌,82,2,28', 'La gravedad te da un abrazo.', 'Gravity gives you a hug.', '(cae|cai|cay)', 'hace'],
  ['escaparse', 'escaparse', 'to escape', '🚪,22,2,84 a,60,0,64,o 💨,88,16,32', 'Es irse sin decir adiós.', 'It’s leaving without saying goodbye.', 'escap', 'hace'],
  ['encender', 'encender', 'to turn on', '👆,28,4,42 💡,62,20,76', 'Es despertar una lámpara.', 'It’s waking up a lamp.', '(enciend|encend)', 'hace'],
  ['apagar', 'apagar', 'to turn off', '!noche 👆,28,4,42 💡,62,20,76,g', 'Es acostar una lámpara.', 'It’s putting a lamp to bed.', '(apag)', 'hace'],
]);
banco(13, 'que', [
  ['respuesta', 'la respuesta', 'the answer', '❓,28,20,58 ✅,72,20,58', 'Es la otra mitad de una pregunta.', 'It’s the other half of a question.', 'respuesta'],
  ['fecha', 'la fecha', 'the date', '🗓️,46,8,80 📌,72,62,28', 'Es el nombre y el apellido de un día.', 'It’s the first and last name of a day.', 'fecha'],
  ['contrasena', 'la contraseña', 'the password', '🔐,50,10,80', 'Es una llave hecha de letras.', 'It’s a key made of letters.', 'contrase(ñ|n)a'],
  ['secreto', 'el secreto', 'the secret', '🤫,50,10,80', 'Pesa mucho y no se puede enseñar.', 'It weighs a lot and you can’t show it.', 'secreto'],
  ['nadar', 'nadar', 'to swim', '🏊,50,16,72', 'Es volar, pero mojado.', 'It’s flying, but wet.', 'nad(o|as|amos|an|ar|é|ó|aste|aron|aba|ando)', 'hace'],
  ['cocinar', 'cocinar', 'to cook', '🧑‍🍳,34,4,78 🍳,76,12,50', 'Es química que se come.', 'It’s chemistry you can eat.', 'cocin(o|ar|as|an|é|ó|aba|e|amos)', 'hace'],
  ['ciudad', 'la ciudad', 'the city', '🏙️,50,2,94', 'Es un bosque de edificios.', 'It’s a forest of buildings.', 'ciudad'],
  ['desconocido', 'el desconocido', 'the stranger', '👤,42,6,80 ❔,80,48,40', 'Es una cara sin nombre.', 'It’s a face with no name.', 'desconocid', 'quien'],
]);
banco(14, 'que', [
  ['influencia', 'la influencia', 'the influence', '🧲,50,22,60 🧍,16,6,50 🧍‍♀️,84,6,50', 'Es un imán invisible.', 'It’s an invisible magnet.', 'influ'],
  ['logro', 'el logro', 'the achievement', '🏔️,50,0,84 🚩,50,66,32', 'Es tu bandera en lo alto de la montaña.', 'It’s your flag on top of the mountain.', 'logro(s|[^a-z]|$)'],
  ['contribuir', 'contribuir', 'to contribute', '🧩,62,14,66 🫴,28,8,46', 'Es poner tu pieza en el puzle de todos.', 'It’s putting your piece in everyone’s puzzle.', 'contribu', 'hace'],
  ['destacarse', 'destacarse', 'to stand out', '🐧,18,4,46 🐧,40,4,46 🦩,64,4,84 🐧,88,4,46', 'Es ser un flamenco entre pingüinos.', 'It’s being a flamingo among penguins.', 'destac', 'hace'],
  ['comunidad', 'la comunidad', 'the community', 'a,18,0,54,o b,46,0,54,n a,74,0,54,h 🏠,88,44,40', 'Son muchos gatos y un solo tejado.', 'It’s many cats and one roof.', 'comunidad'],
  ['herencia', 'la herencia', 'the heritage', '👵,22,8,60 💍,50,30,34 🧒,78,8,54', 'Es una mochila que llenaron tus abuelos.', 'It’s a backpack your grandparents filled.', 'herencia'],
  ['origen', 'el origen', 'the origin', '🥚,34,8,58 🐣,74,8,62', 'Es el kilómetro cero de tu historia.', 'It’s kilometer zero of your story.', 'orig'],
  ['cultura', 'la cultura', 'the culture', '💃,26,4,76 🎸,56,10,60 🌮,82,8,44', 'Es el sabor de un pueblo.', 'It’s the flavor of a people.', 'cultura'],
  ['inmigrar', 'inmigrar', 'to immigrate (come in)', '🛬,30,40,54 🧳,48,4,36 🏠,80,4,56', 'Es entrar en un país con tu vida en una maleta.', 'It’s entering a country with your life in a suitcase.', 'inmigr', 'hace'],
  ['emigrar', 'emigrar', 'to emigrate (go out)', '🏠,20,4,50 🧳,50,4,36 🛫,74,42,56', 'Es salir de tu país con tu vida en una maleta.', 'It’s leaving your country with your life in a suitcase.', 'emigr', 'hace'],
]);
banco(15, 'paso', [
  ['nacio', 'nació', 'was born', '👶,44,6,74 🎂,82,4,40', 'Es la primera página del libro.', 'It’s the first page of the book.', 'naci'],
  ['crecio', 'creció', 'grew up', '🌱,22,4,40 🌳,68,4,90', 'Un día, sus pantalones ya no servían.', 'One day, his pants didn’t fit anymore.', 'crec'],
  ['estudio', 'estudió', 'studied', 'b,30,0,74,n 📚,74,4,64', 'Se comió los libros con los ojos.', 'He ate the books with his eyes.', 'estudi'],
  ['graduo', 'se graduó', 'graduated', '🎓,50,12,76', 'Lanzó al aire un sombrero cuadrado.', 'He threw a square hat in the air.', 'gradu'],
  ['trabajo', 'trabajó', 'worked', 'a,28,0,78,s 💻,72,6,54 ☕,86,56,30', 'Cambió horas por dinero.', 'He traded hours for money.', 'trabaj'],
  ['logro_', 'logró', 'achieved, managed to', 'a,34,0,78,o 🏆,76,6,72', 'Llegó arriba, y sin ascensor.', 'He got to the top, with no elevator.', 'logr(ó|o |é|a|ar)'],
  ['creo', 'creó', 'created', '🎨,36,10,66 ✨,76,28,56', 'Antes no existía. Después, sí.', 'Before, it didn’t exist. After, it did.', 'cre(ó|é|ar|aste|aron)'],
  ['fundo', 'fundó', 'founded', '🏛️,44,4,82 🧱,86,4,32', 'Puso la primera piedra.', 'He laid the first stone.', 'fund'],
  ['contribuyo', 'contribuyó', 'contributed', '🤲,40,8,62 ❤️,42,58,34 👥,82,8,44', 'Dio algo suyo para todos.', 'He gave something of his own to everyone.', 'contribuy'],
  ['murio', 'murió', 'died', '🥀,50,6,86', 'Es la última página del libro.', 'It’s the last page of the book.', '(muri|muer)'],
]);
/* las que se parecen demasiado: nunca salen juntas cuando hay que elegir */
const PARECIDAS = [['dormir', 'dormirse', 'acostarse', 'sueno', 'perezoso', 'levantarse', 'despertarse', 'cuarto', 'tranquilo'], ['ladron', 'robar', 'culpable'], ['contribuir', 'contribuyo'], ['logro', 'logro_', 'orgulloso'], ['inmigrar', 'emigrar'], ['encender', 'apagar', 'luz', 'oscuro'], ['almorzar', 'hambre', 'vacio', 'pedir'], ['romper', 'jarron', 'torpe'], ['fecha', 'todoslosdias'], ['prueba', 'verdad', 'respuesta', 'testigo'], ['origen', 'nacio', 'crecio'], ['cocinar', 'cocina', 'nevera'], ['sonar', 'llamar', 'ruido', 'gritar', 'molestar'], ['barrio', 'ciudad', 'comunidad'], ['jugar', 'juguete', 'divertirse'], ['escaparse', 'cerrar', 'prisa'], ['tuve', 'estuve', 'pude', 'puse', 'hice', 'vine', 'dije', 'fui'], ['miedo', 'oscuro'], ['frio', 'lluvia', 'ducharse'], ['inocente', 'culpa', 'culpable']];
/* las 40 que se miden el primer día y el último */
const MEDIDA = 'hambre nevera dormir romper lluvia | juez miedo saltar cocina ducharse | perezoso basura regalar ciudad sonar | mentira prisa almohada vecino nacio | celoso perder ventana nadar siempre | prueba sentarse doler caerse barrio | culpable despertarse hice secreto estudio | fui ruido encender comunidad logro'.split('|').map(t => t.trim().split(/\s+/));
