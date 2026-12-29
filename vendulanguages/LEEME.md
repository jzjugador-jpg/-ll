# VenduLanguages

Una sola aplicación con cuatro idiomas, para personas de 16 años en adelante. Se usa sin profesor, sobre todo en el teléfono. No hay que instalar nada, no hay servidor y no hay cuentas.

| Curso | Se explica en | Dónde pasa | Clases |
|---|---|---|---|
| Inglés (`cursos/en`) | español | «Table 9», un diner, y «Room 12», un motel | 8 |
| Español (`cursos/es`) | inglés | «El Norte», una arepera de Caracas, y «El mar se fue», una posada en Margarita | 8 |
| Francés (`cursos/fr`) | español | «El croissant», una panadería de París | 4 |
| Japonés (`cursos/ja`) | español | «Kaeru», una estación de pueblo a las 5:55 | 4 |

Al abrir no hay menú ni logo: hay un mundo de plastilina sin pintar y cuatro palabras colgadas. Jalas una, se cumple y pinta el mundo (`js/entrada.js`, dibujos con `herramientas/entrada.py`). Así se elige idioma y se aprende la regla del juego. Se cambia con el botón de arriba (`EN ▾`). Cada idioma guarda su avance aparte. `?c=en`, `?c=es`, `?c=fr` y `?c=ja` abren uno directamente, y `espanol/` sigue llevando al de español.

## Qué es común y qué es de cada curso

El motor (`js/`), los estilos, las letras y los dibujos (`img/`) son los mismos para todos. Cada `cursos/xx/` tiene:

- `lengua.js`: palabras, cartas, frases hechas y ajustes (`CURSO`). En japonés, también `LEE`, que escribe cada frase con nuestras letras.
- `historia.js`: historia, clases, interrupciones, pistas y unidades del menú.
- `propio.js`: lo que solo existe ahí.
- `textos.js`: la interfaz traducida (solo el de español, que se explica en inglés). Si añades un texto al motor, va entre `_('…')` y con su traducción aquí.
- `voz/`: las voces.

La lista de idiomas está en `js/cursos.js`.

## El ritmo

Una clase alterna picos y descansos. `js/ritmo.js` pone los descansos: las piezas nuevas se oyen de a poco antes de usarlas, y luego se comprueban con «¿Cuál es esta?». La historia no avanza hasta que tocas «Seguir». Las prisas (clientes colados, interrupciones) vienen después de haber practicado, nunca encima de algo nuevo. Si añades una clase, respeta ese orden: ver, probar sin prisa, y solo entonces correr.

## Cómo se enseña (nada se pide antes de explicarlo)

Cada clase va en 4 o 5 partes cortas y en todas se sigue el mismo orden: **palabras nuevas** (dibujo, sonido, «Lento», significado, cómo se pronuncia y un ejemplo), **reconocerlas**, **cómo funciona** (una sola idea con la frase desarmada, tres ejemplos y un «Ojo»), **práctica** (completar, ordenar, escuchar; siempre dice por qué) y solo entonces **la escena de la historia** donde hace falta. La clase empieza con un repaso de la anterior y termina con uno propio, que saca primero lo que más costó. Lo que se falla vuelve a salir una vez.

- `cursos/<curso>/historia.js` tiene lo que pasa; `cursos/<curso>/guion.js`, en qué orden se enseña. Un número en el guion es un paso de la historia. `montaClases` (js/gramatica.js) los une.
- **Se explica moviendo cosas, no leyendo.** Cada explicación del guion tiene su escena en `cursos/<curso>/escenas.js` (la llave es el título) y `js/teatro.js` tiene las mecánicas: puente, tren, hueco, palanca, linterna… Una sola comparación por escena, y lo que se mueve es la comparación. El texto largo queda en el cuaderno.
- `js/leccion.js` lleva el telón entre partes, las palabras que cuelgan y la práctica. Todo se arrastra o se toca. Lo que no tiene dibujo se actúa: `js/mimica.js` busca el gesto por el significado. Estilos en `css/teatro.css` y `css/cuerdas.css`.
- `[CURSO=fr] node herramientas/escenas_ver.mjs CARPETA [ancho] [alto] [cuáles]` juega y fotografía las escenas. `FOTOS=no` acelera `prueba.mjs`, `DESDE=n` empieza en ese paso y `URL_=` prueba una copia.
- `python3 herramientas/vista.py CARPETA [en]` hace una copia de prueba de un idioma en cinco archivos, para enseñarla sin publicarla.
- El botón «?» de arriba abre el cuaderno (explicaciones y palabras de la clase). El de cada globo desarma la frase palabra por palabra. En verde, lo ya aprendido.
- `node herramientas/audita.js en|es|fr|ja [todo]` recorre el curso y avisa de cualquier palabra o carta que se pida sin haberla enseñado. Tiene que decir «todo se enseña antes de pedirse». Antes de este cambio había 84 avisos.

El orden sale de cómo describen las reseñas a Busuu (vocabulario con ejemplo, diálogo corto, gramática, práctica, repaso de lo débil), y de lo que Duolingo cuenta en su blog: pocas palabras por lección y reconocer antes que producir.

## Las seis historias (con el final)

- **Table 9**: abajo, completa.
- **Room 12**: alguien se registró ayer en el motel con tu nombre y tu letra. Eres tú: *there's* hace aparecer lo que dices y tú dijiste «yesterday». La unidad se cierra en círculo.
- **El Norte**: a las doce desaparece El Ávila y sin montaña no hay norte. Te la llevaste tú: la única frase de tu librito, «¡Qué linda! Es mía.», se cumplió. Está en tu mochila. Se devuelve con «Es de todos».
- **El mar se fue**: el mar dejó una nota, «Vuelvo a las cinco», y no dijo de qué día. Está escondido en la bañera de la posada. Nadie le había preguntado nunca «¿Cómo estás?».
- **El croissant**: una noche sin luna en París. Alguien la llamó *croissant* (en francés, el pan y la luna creciente se dicen igual) y se volvió pan. Fue el inspector Escargot, que lleva la investigación. Se arregla nombrándola: «C'est la lune».
- **Kaeru**: el jefe de estación dijo por el altavoz «わたし は かえる», «me voy a casa». かえる también es «rana». Lleva todo el curso en su silla, con la gorra puesta. Se arregla con «かえる は えきちょう です».

## La historia de «Table 9»

Tu carro muere de madrugada y entras en un diner. Dot te pregunta algo que no entiendes, tocas una respuesta cualquiera y el reloj se para en las 3:07.

**Las tres reglas del sitio.** Todo lo raro sale de aquí; si escribes una escena nueva, no las rompas:

1. Lo que dices en inglés se cumple, al pie de la letra. Una metáfora se vuelve real; con *like* no, porque solo se parece.
2. Decir tu nombre te devuelve a ser tú.
3. Con una cuenta abierta, el reloj no avanza y nadie sale.

**El caso:** alguien pidió un caballo (o la luna, o un sándwich) y el nombre está tapado con kétchup. Cada clase da una pista: la cuenta,
alguien que entró a las 3:06, alguien que no dijo «please». **El secreto:** fue el alumno; la pantalla de registro *era* el pedido.

## Las clases de «Table 9»

| Clase | Sale pudiendo | Cómo se explica |
|---|---|---|
| 1 · Who are you? | Decir quién es y preguntar un nombre | Onomatopeya: I am → I’m, aplastado (TSSS) · Símil: «I’m» es como una etiqueta en el pecho · Metáfora: WHO es un asiento vacío y WHAT, un plato vacío |
| 2 · Where are you from? | Decir de dónde es y preguntarlo | Metáfora: FROM es una liga; WHERE, una chincheta sin mapa · Personificación: ARE es un entrometido que se sienta de primero |
| 3 · What do you want? | Pedir con educación y ofrecer | Hipérbole: sin PLEASE la garra no baja ni en mil años · Personificación: DO es el portero que abre las preguntas |
| 4 · The last order | Mantener una conversación básica | Nada nuevo: usa todo |

Las mismas cinco figuras pasan también en la historia (Walt dice «I’m a chicken» y se vuelve gallina) y se coleccionan en «Repaso».

## Cómo funciona

- **El lugar y el celular** (`js/lugar.js`, `css/lugar.css`, datos en `cursos/<curso>/lugar.js`; por ahora solo inglés, ver `CONLUGAR` en `js/cursos.js`): el menú es el mismo sitio donde pasan las clases. Se recorre con el dedo, cada quien está en lo suyo y la cuenta de cada clase cuelga donde ocurre (OPEN o PAID). El celular vibra con un encargo: abrirlo es empezar la clase. Dentro están los **Mensajes** (una conversación por clase, y ahí se dice qué se va a practicar), las **Palabras** (contestar notas de voz), **El caso** y tu **Currículum** (el avance es cuánto de la mentira ya es verdad). El restaurante, la mano con el celular y el escritorio se dibujan con `herramientas/lugares.py`.
- **Quién eres**: mentiste en el currículum («hablo cuatro idiomas») y te contrataron de intérprete sin entrevista. La jefa solo escribe, nadie la ha visto y sabe lo que vas a decir. El comienzo son tres pasos de `PROLOGO`: `cv`, `chat` y `fotos`. Lo que se va descubriendo del trabajo, y en qué orden, está escrito arriba de `cursos/en/lugar.js`.
- **Clases vivas** (`js/vivo.js`, `css/vivo.css`; en la historia, `viva: 1`; por ahora solo la clase 1 de inglés): no hay telón ni pantalla de lección. La escena ocupa todo y no se quita, enseña quien está ahí con gestos, y tú piensas en español lo que vas entendiendo (`nar` en primera persona). Nunca van dos explicaciones seguidas sin que pase algo en la historia. Pasos propios: `mensaje` (te escribe la jefa) y `dime` (conversación donde contestar mal también se cumple). En el guion, `q` dice quién enseña y `m` cómo: `pila` (la frase es el piso del personaje), `molde` (cosas en la barra) o `modales` (dos maneras de preguntar).
- **Menú de siempre** (los idiomas que aún no tienen lugar) (`js/menu.js` y `css/menu.css`): cuatro sitios, cada uno con su color. **Ruta** es un mapa con una parada por clase: la cosa que está encima es lo que se practica, lo cerrado va tapado con una sábana y tu muñeco salta a la siguiente al terminar. **El caso** es el corcho (tocas a alguien y habla), **Palabras** es una máquina de bolas que pregunta lo que ya viste, y **Yo** es tu vitrina. Los mapas, los iconos y la máquina se dibujan con `herramientas/mapas.py`. Las unidades 3 a 5 (`UNIDADES` en `historia.js`) están como «Próximamente» en el botón del nombre del mundo.
- **Siempre se dice qué se va a practicar**: al elegir idioma, en la hoja de cada clase, en el telón y antes de cada práctica (`anuncia` en `js/leccion.js`).
- **Los cafés** son los días seguidos (`vendu-cafe`, solo en el dispositivo): se gana uno al terminar una clase o con cinco aciertos en la máquina. Si faltas un día empiezas de nuevo y nadie te regaña.
- **La historia corre sola** (`vineta` en `js/juegos.js`): a pantalla completa, dura lo que la voz más lo que se tarda en leer al narrador. Tocar adelanta; mantener el dedo, o el botón, la detiene.
- **Película** (`js/cine.js`): los personajes actúan al hablar, alegrarse o asustarse (`anima`); la frase que sirve explota en grande (`golpe`) y provoca una escena animada (`peli`, y en la historia `peli: 'nombre'`). Una frase correcta que no sirve es una **toma falsa**: también se cumple y también se cuenta.
- **El estreno**: al terminar cada clase se proyecta la película hecha con las frases que dijo el alumno, y puede compartir un cartel con ellas (`cartel`). Las escenas provocadas se guardan en «Mi avance».
- **Cartas** (`lengua.js`): cualquier frase bien formada se cumple en la historia, aunque no sea la que hacía falta.
- **Lo random** (`RAROS` en `historia.js`): interrupciones que no se pueden adivinar. También cambian el orden de las cartas, los clientes colados, los pedidos y el objeto perdido.
- **Hablar** (`decir` en `js/juegos.js`): se escucha, se repite y se sigue. **No se califica la pronunciación.** El micrófono es opcional y solo da ánimo.
- **Música** (`js/musica.js`): se inventa con código mientras se juega, baja cuando alguien habla y se quita con la nota de arriba. Hay cinco ambientes (`AMB`).
- **Avance**: se guarda en el teléfono. «Guardar mi avance» da un enlace (o un código) que lo lleva todo dentro.
- **Modo prueba**: abajo en «Mi avance». Abre todas las clases.

## Cambiar algo

1. La historia está entera en `cursos/xx/historia.js`, como datos.
2. Si cambias una frase: `cd herramientas && node lineas.js fr > lineas.json && python3 voces.py lineas.json CARPETA_KOKORO 0/1 fr` (o `en`, `es`, `ja`).
3. Dibujos (`pip install bpy`, Python 3.13), siempre desde `herramientas/`: `dibujos.py ../img nombre` (personajes y cosas), `fondos.py ../img nombre` (decorados y puertas), `escenas.py ../img nombre` (viñetas de cine y maquetas del menú), `mapas.py ../img nombre` (mapas, iconos y máquina del menú).
4. Animaciones: `python3 escenas.py /tmp/cine v_camino 0/1` y luego
   `ffmpeg -framerate 15 -i /tmp/cine/v_camino/%03d.png -vf "minterpolate=fps=30" -c:v libx264 -crf 25 -pix_fmt yuv420p -movflags +faststart -an ../img/v_camino.mp4`.
5. Gestos de los personajes: `python3 anima.py ../img 0/1` hace `a_personaje_gesto.webp` (hojas de 5 columnas, 12 poses por segundo; `h` hablar, `j` alegría, `s` susto, `n` decir que no).
6. Escenas que se cumplen: `python3 cine.py /tmp/cine nombre 0/1` y luego `bash monta.sh /tmp/cine nombre`. Con `--rapido --solo 3,10` sale una prueba en segundos. El cartel de la portada: `python3 cartel.py SALIDA.webp` (`cartel_es.py`, y `cartel3.py fr` o `ja`). `monta.sh` ya aplica el revelado de color: no lo pases dos veces.
7. Al final, siempre: `python3 empaqueta.py`. Sin este paso, quien ya la abrió seguiría viendo la versión anterior.
8. Pruebas: `node gramatica_prueba.js en|es|fr|ja` comprueba que todos los retos de cartas se pueden resolver; `CURSO=fr node prueba.mjs CARPETA fromage telefono 1,2 no` juega sola; `CURSO=fr node prueba_micro.mjs` prueba micrófono, música, guardado y uso sin internet.

## Publicarla

Es una carpeta de archivos estáticos: sirve Cloudflare Pages, Netlify o GitHub Pages. El micrófono solo funciona con dirección `https`.

## Licencias

Voces hechas con Kokoro (Apache-2.0); no quites la línea que dice que son generadas. Letras Shrikhand, Atkinson Hyperlegible Next y Courier Prime (OFL).

## Regla para cualquier actividad nueva: que se sepa qué tocar

El reto puede ser difícil; la instrucción, nunca. Cada pantalla donde haya que elegir lleva:

- `haz('…')`: la línea con la mano. Dice el siguiente paso en una frase («Toca un lugar para preguntárselo»). Se cambia con `pideHaz('…')` cuando cambia el paso o cuando la persona falla, y entonces explica por qué.
- `guia('id', nueva => elemento)`: el dedo que señala. La primera vez que alguien ve una mecánica la enseña paso a paso; después solo aparece tras 9 segundos sin tocar nada.
- Una sola pregunta por pantalla. Si hay que decidir tres cosas, son tres pantallas.

`prueba.mjs` avisa con «SIN DECIR QUÉ HACER» si una pantalla con opciones no lleva instrucción.
