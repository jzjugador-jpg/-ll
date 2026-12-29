# VenduLanguages

Dos juegos con un solo motor, para personas de 16 años en adelante. Se usan solos, sobre todo en el teléfono. No hay que instalar nada, no hay servidor y no hay cuentas.

- `index.html`: **inglés** desde cero (A1) para quien habla español. Unidad 1, «Table 9» (un diner); unidad 2, «Room 12» (un motel).
- `espanol/index.html`: **español** desde cero (A1) para quien habla inglés, en Venezuela. Unidad 1, «El Norte» (una arepera de Caracas); unidad 2, «El mar se fue» (una posada en Margarita).

Cada uno tiene ocho clases cortas y guarda su avance por separado.

## Qué es común y qué es de cada curso

| | Inglés | Español |
|---|---|---|
| Palabras, cartas y frases hechas | `js/lengua.js` | `espanol/js/lengua.js` |
| Historia, clases, interrupciones | `js/historia.js` | `espanol/js/historia.js` |
| Textos de la interfaz | escritos en el motor, en español | `espanol/js/textos.js` (la traducción) |
| Lo que solo existe ahí | `js/propio.js` | `espanol/js/propio.js` |
| Voces | `voz/` | `espanol/voz/` |

El motor (`gramatica`, `motor`, `cine`, `musica`, `juegos`, `metaforas`, `juegos2`, `app`), los estilos, las letras y los dibujos (`img/`) son los mismos. Si añades un texto al motor, va entre `_('…')` y con su traducción en `textos.js`.

## Las cuatro historias (con el final)

- **Table 9**: abajo, completa.
- **Room 12**: alguien se registró ayer en el motel con tu nombre y tu letra. Eres tú: *there's* hace aparecer lo que dices y tú dijiste «yesterday». La unidad se cierra en círculo.
- **El Norte**: a las doce desaparece El Ávila y sin montaña no hay norte. Te la llevaste tú: la única frase de tu librito, «¡Qué linda! Es mía.», se cumplió. Está en tu mochila. Se devuelve con «Es de todos».
- **El mar se fue**: el mar dejó una nota, «Vuelvo a las cinco», y no dijo de qué día. Está escondido en la bañera de la posada. Nadie le había preguntado nunca «¿Cómo estás?».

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

- **Menú** (`js/app.js`): Ruta, El caso, Repaso y Mi avance. Las unidades 3 a 5 (`UNIDADES` en `js/historia.js`) están puestas como «Próximamente».
- **La historia corre sola** (`vineta` en `js/juegos.js`): a pantalla completa, dura lo que la voz más lo que se tarda en leer al narrador. Tocar adelanta; mantener el dedo, o el botón, la detiene.
- **Película** (`js/cine.js`): los personajes actúan al hablar, alegrarse o asustarse (`anima`); la frase que sirve explota en grande (`golpe`) y provoca una escena animada (`peli`, y en la historia `peli: 'nombre'`). Una frase correcta que no sirve es una **toma falsa**: también se cumple y también se cuenta.
- **El estreno**: al terminar cada clase se proyecta la película hecha con las frases que dijo el alumno, y puede compartir un cartel con ellas (`cartel`). Las escenas provocadas se guardan en «Mi avance».
- **Cartas** (`js/lengua.js`): cualquier frase bien formada se cumple en la historia, aunque no sea la que hacía falta.
- **Lo random** (`RAROS` en `js/historia.js`): interrupciones que no se pueden adivinar. También cambian el orden de las cartas, los clientes colados, los pedidos y el objeto perdido.
- **Hablar** (`decir` en `js/juegos.js`): se escucha, se repite y se sigue. **No se califica la pronunciación.** El micrófono es opcional y solo da ánimo.
- **Música** (`js/musica.js`): se inventa con código mientras se juega, baja cuando alguien habla y se quita con la nota de arriba. Hay cinco ambientes (`AMB`).
- **Avance**: se guarda en el teléfono. «Guardar mi avance» da un enlace (o un código) que lo lleva todo dentro.
- **Modo prueba**: abajo en «Mi avance». Abre las ocho clases.

## Cambiar algo

1. La historia está entera en `js/historia.js`, como datos.
2. Si cambias una frase: `cd herramientas && node lineas.js > lineas.json && python3 voces.py lineas.json CARPETA_KOKORO`. En el de español, `node lineas.js es` y al final de la otra orden `0/1 es`.
3. Dibujos (`pip install bpy`, Python 3.13), siempre desde `herramientas/`: `dibujos.py ../img nombre` (personajes y cosas), `fondos.py ../img nombre` (decorados y puertas), `escenas.py ../img nombre` (viñetas de cine y maquetas del menú).
4. Animaciones: `python3 escenas.py /tmp/cine v_camino 0/1` y luego
   `ffmpeg -framerate 15 -i /tmp/cine/v_camino/%03d.png -vf "minterpolate=fps=30" -c:v libx264 -crf 25 -pix_fmt yuv420p -movflags +faststart -an ../img/v_camino.mp4`.
5. Gestos de los personajes: `python3 anima.py ../img 0/1` hace `a_personaje_gesto.webp` (hojas de 5 columnas, 12 poses por segundo; `h` hablar, `j` alegría, `s` susto, `n` decir que no).
6. Escenas que se cumplen: `python3 cine.py /tmp/cine nombre 0/1` y luego `bash monta.sh /tmp/cine nombre`. Con `--rapido --solo 3,10` sale una prueba en segundos. El cartel de la portada: `python3 cartel.py SALIDA.webp` (y `cartel_es.py`). `monta.sh` ya aplica el revelado de color: no lo pases dos veces.
7. Al final, siempre: `python3 empaqueta.py`. Sin este paso, quien ya la abrió seguiría viendo la versión anterior.
8. Pruebas: `node gramatica_prueba.js [es]` comprueba que todos los retos de cartas se pueden resolver; `node prueba.mjs CARPETA horse telefono 1,2,3,4 no` juega sola (con `CURSO=es` delante y `chiguire`, la de español); `node prueba_micro.mjs` prueba micrófono, música, guardado y uso sin internet.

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
