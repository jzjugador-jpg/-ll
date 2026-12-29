/* ── EL LUGAR DEL INGLÉS: el diner entero, quién está dónde y quién te escribe ──
   Lo usa js/lugar.js. El dibujo sale de herramientas/lugares.py, que también imprime dónde cae cada punto (x, y en %).
   La jefa: solo escribe, nunca aparece, y sabe lo que vas a decir antes de que lo digas. Su foto son unos zapatos cerrados.
   LO QUE SE VA SABIENDO DEL TRABAJO, en este orden: 1. no hay reuniones que traducir  2. arreglas lo que alguien dijo mal y se cumplió
   3. nadie ha visto a la jefa  4. tu mentira del currículum también se está cumpliendo, clase a clase. No adelantes la 4. */
const LUGAR = {
  antes: ['f_escritorio', 'f_escritorio_w', 'celu', 'jefa'],   // lo que hace falta nada más entrar
  img: 'l_diner', ancho: 4328 / 1240, ventanas: [[42.7, 14.2], [58.1, 14.2], [73.1, 14.2]],
  /* q: quién ('X' es tu pedido) · x: centro · y: hasta dónde baja · h: alto · desde: clase que hay que haber hecho para que aparezca */
  gente: [{ q: 'dot', x: 28.6, y: 66.5, h: 34, va: 'limpia' }, { q: 'earl', x: 38.05, y: 62.8, h: 26.5 }, { q: 'walt', x: 52.6, y: 73, h: 33, va: 'tiembla' }, { q: 'X', x: 67.4, y: 73, h: 31, desde: 1 }, { q: 'june', x: 82.1, y: 73, h: 32, desde: 1 }],
  /* la cuenta de cada clase, pegada donde ocurre: OPEN o PAID */
  sitios: { 1: { x: 28.6, y: 31.5, q: 'dot' }, 2: { x: 9.4, y: 46, q: '' }, 3: { x: 38.05, y: 30.5, q: 'earl' }, 4: { x: 67.4, y: 36, q: 'X' } }
};
const CONTACTO = { jefa: 'Jefa', dot: 'Dot', walt: 'Walt', june: 'June', earl: 'Earl', vera: 'Vera', kevin: 'Kevin', otis: 'Otis' };
/* chats: [quién, texto, traducción] · {foto} · {yo: [respuestas para tocar]} */
const CHATS = {
  puesto: { b: 'Salir para Table 9', m: [['jefa', 'El puesto es tuyo.'], ['jefa', 'Empiezas hoy.'], { yo: ['¿Hoy? Son las 12 de la noche.', '¿No me van a entrevistar?'] }, ['jefa', 'Ya vi tus zapatos. Están bien.'], ['jefa', 'Ve a Table 9, en la carretera del desierto. Ahí nadie habla español.'], ['jefa', 'Una sola regla: no digas nada que no quieras que pase.'], { yo: ['¿Cómo que «que pase»?', 'Entendido.'] }, ['jefa', 'Te esperan a las 3:05. Yo no voy a estar.']] },
  1: { b: 'Hablar con Dot', m: [['jefa', 'Ya llegaste. Lo sé.'], ['jefa', 'La del pelo rojo es Dot. No habla español.'], ['jefa', 'Preséntate antes de que Walt abra la boca.']] },
  2: { b: 'Ir a la puerta', m: [['walt', 'Hot! Hot! Hot!', '¡Calor! ¡Calor! ¡Calor!'], { foto: 'c_sol', de: 'walt' }, ['jefa', 'Encendiste el sol adentro. Nadie sabe dónde se apaga.'], ['jefa', 'Ve a la puerta. Se abre en el lugar que digas.']] },
  3: { b: 'Ir a la cocina', m: [['earl', 'No please? No pancakes!', '¿Sin «por favor»? ¡Sin panquecas!'], ['jefa', 'Earl cocina para todos, menos para los maleducados.'], ['jefa', 'Tu pedido no ha comido desde que llegó. Yo me apuraría.']] },
  4: { b: 'Ir a la mesa 9', m: [['jefa', 'Dot encontró la cuenta de la mesa 9.'], ['jefa', 'Hay que limpiarla y leer el nombre.'], ['jefa', 'Tú ya sabes de quién es. Todavía no sabes que lo sabes.']] },
  5: { b: 'Ir al motel', m: [['jefa', 'Otro encargo. Motel, cuarto 12.'], ['jefa', 'Dicen que dormiste ahí ayer.'], ['jefa', 'Ayer yo todavía no te había contratado.']] },
  6: { b: 'Subir al cuarto 12', m: [['kevin', 'Boo? Sorry. Hello.', '¿Bu? Perdón. Hola.'], ['jefa', 'Kevin es el fantasma. Es su primera semana.'], ['jefa', 'En la 12 aparece lo que nombras. No nombres tiburones.']] },
  7: { b: 'Abrir la maleta', m: [['jefa', 'Hay una maleta con tu nombre debajo de la cama.'], ['jefa', 'Devuelve cada cosa a su dueño. Alguna es tuya.']] },
  8: { b: 'Bajar a la recepción', m: [['vera', 'You again?!', '¡¿Tú otra vez?!'], ['jefa', 'Vera dice que hoy te registras por primera vez. Otra vez.'], ['jefa', 'Escribe con buena letra. Ya la vi.']] },
  /* al terminar */
  fin1: ['Walt ya no pone huevos. Bien hecho.', 'No le digas a nadie que mentiste en el currículum. Cada vez es menos mentira.'],
  fin2: ['La puerta quedó en Alaska. Traje un abrigo, pero no a mí.'], fin3: ['Dijiste «please». Earl lloró en la cocina.'], fin4: ['Ya son las 3:08. Llevaba décadas esperando eso.'],
  fin5: ['Contaste hasta doce sin ayuda. No figuraba en tu currículum.'], fin6: ['El cuarto está seco. Kevin durmió ocho horas.'], fin7: ['Cada cosa con su dueño. Menos tú.'], fin8: ['Bien. Nos vemos ayer.'],
  nada: ['Aquí ya no queda nada que arreglar.', 'En tu currículum decía que hablas más idiomas. Vamos a ver.']
};
if (typeof module !== 'undefined') module.exports = { LUGAR, CONTACTO, CHATS };
