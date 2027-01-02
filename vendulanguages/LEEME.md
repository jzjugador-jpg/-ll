# VenduLanguages

Una sola aplicación con dos lados: **Idiomas** (cuatro, para personas de 16 años en adelante) y **Matemáticas** (doce clases para niños de primaria, en `mate/`). Se usa sin profesor, sobre todo en el teléfono. No hay que instalar nada, no hay servidor y no hay cuentas.

| Curso | Te acompaña | Dónde pasa | Temas |
|---|---|---|---|
| Inglés (`cursos/en`) | Earl, el cocinero | un diner, un motel, un aeropuerto y un consultorio | 13 |
| Español (`cursos/es`) | Mango | una arepera de Caracas, una posada sin mar y un mercado | 13 |
| Francés (`cursos/fr`) | Paloma | una panadería de París | 10 |
| Japonés (`cursos/ja`) | Neko, el gato de la suerte | una estación de tren | 10 |

Los cuatro se pueden hacer explicados en español o en inglés. Si el idioma que se aprende es el mismo que ya hablas, todo va en ese idioma y sin traducción: el significado se ve en el dibujo.

## Cómo empieza

1. **La puerta**: dos mitades, Idiomas y Matemáticas. Si ya empezaste, el botón blanco dice por dónde vas y te lleva ahí. Dentro, arriba, «Idiomas | Matemáticas» pasa de un lado al otro. Lo que sigue es el lado de Idiomas.
2. **Qué hablas** (solo la primera vez): dos bloques, «Hablo español» y «I speak English». Decide en qué idioma se explica todo. Después, tu nombre.
3. **Las materias**: una por pantalla, se pasan con el dedo (en computadora se ven juntas). Cada una dice en qué nivel vas, qué temas llevas y cuál sigue; el botón blanco te lleva ahí.
4. **La película** (30 segundos, se puede saltar, solo la primera vez en cada lugar): llegas, no entiendes nada, pones en tu currículum que sí hablas y te contratan. Llama quien te va a enseñar.
5. **Los temas**: numerados y agrupados por nivel. Pintado con ✓, hecho; el más grande, con «Vas por aquí», el que toca; en blanco, los que faltan. Se abre cualquiera, en el orden que sea.
6. **La ficha del tema**: su número, qué vas a practicar y los tres pasos (miras, juegas, lo usas).
7. **La clase**. Arriba a la izquierda siempre hay un botón que dice a dónde vuelve; el botón de atrás del teléfono hace lo mismo.
8. **Al terminar**: «Listo el 3», cuántos faltan para el nivel siguiente y cuál sigue. Con el nivel completo, la lista de lo que ya sabes.

## Las reglas de una clase

- **Primero se enseña y después se practica.** El orden es: alguien está en un apuro, se abre el teatro, se actúa la idea, sale cada palabra con dibujo, voz y significado, y luego viene la actividad. Ninguna actividad usa una palabra que no se haya presentado en esa misma clase (`revisa.mjs` lo comprueba).
- Todo lo que se dice en el idioma nuevo lleva su significado debajo. Cuando toca escuchar o elegir una frase se esconde, y el botón «¿Qué significa?» lo enseña.
- Quien te acompaña habla con la voz, una frase corta cada vez; escrito solo sale con «Subtítulos». «Repetir» lo dice otra vez.
- Lo nuevo hace falta para arreglar algo de la historia, y se ve qué pasa cuando lo dices. Equivocarse también pasa de verdad, y la pista habla de lo que se vio.
- Una explicación, una comparación: *I'm* es un presentador, *from* una liga, *please* la moneda de la garra. Una pregunta es una bandeja vacía: la mandas y vuelve llena.
- Lo que hay que tocar se ilumina. Con dos errores, o 14 segundos sin tocar, una mano señala la respuesta.
- En japonés, debajo de cada frase está cómo suena.
- El micrófono sale solo al final de la clase, es opcional y no pone nota.
- Cada materia y cada tema tienen su color (`PINTA` y `COLOR` en `cursos/temas.js`); el del tema sigue contigo toda la clase.

## Los archivos

- `cursos/<curso>/clases.js`: todo lo que pasa, como listas de pasos. Los pasos están explicados arriba de `js/escena.js`, y los atajos en `cursos/pasos.js`.
- `cursos/<curso>/otro.js`: el mismo curso explicado en el otro idioma, frase por frase. Inglés, francés y japonés están escritos en español y se traducen al inglés; el español, al revés. Si cambias una frase en `clases.js`, cámbiala aquí también (`revisa.mjs` avisa).
- `cursos/temas.js`: las materias, la lista de temas, en qué tema acaba cada nivel (`NIVELES`), los colores, la frase que enseña cada ficha con su significado (`MUESTRA`) y qué significa cada pieza de los letreros del teatro.
- `cursos/inicio.js`: la película de cada lugar.
- `js/escena.js` representa los pasos; `js/juego.js` lleva los menús y el paso de uno a otro, y ahí está el nombre de la aplicación (`MARCA`); `js/motor.js` tiene las voces, los globos, la luz y los sonidos; `js/kana.js`, el japonés; `js/musica.js`, la música, que se inventa con código.
- `css/menus.css` son los menús; `css/estilo.css`, la clase, y `css/clase.css`, su estilo plano (va después de `estilo.css` y manda sobre él).
- El lugar se pinta de un solo color al abrir la clase: `tinta` y `tine` en `js/motor.js` repintan el dibujo original con el color del tema, así que los fondos nuevos se dibujan normales, a todo color. Calor y noche cambian el color de toda la pantalla (`CLIMAS`).
- `js/dibujos.js` se genera con `python3 herramientas/lista.py`: qué caras y gestos tiene cada dibujo.
- El avance se guarda solo en el teléfono (`vendu-2`).
- `#idiomas`, `#en` y `#en3` al final de la dirección abren las materias, los temas y la ficha de una clase, si ya diste tu nombre; sin nada, la puerta. `?c=es` prepara un idioma; `espanol/` lleva al de español.

## Cambiar algo

1. Edita `cursos/<curso>/clases.js` y revisa con `node herramientas/revisa.mjs`: avisa de palabras usadas sin presentar, dibujos que no existen, gente que habla sin estar, errores sin pista y frases demasiado largas.
2. Voces: `node revisa.mjs lineas lineas.json && python3 voces.py lineas.json CARPETA_KOKORO 0/1 nombres`. Graba solo lo que falta. Las frases con tu nombre se graban para los nombres de `voz/nombres.js`; con otros, las dice la voz del teléfono.
3. Dibujos (`pip install bpy`), desde `herramientas/`: `dibujos.py ../img nombre` (personajes y cosas), `fondos.py ../img nombre` (decorados y puertas), `anima.py ../img 0/1` (gestos). Después, `lista.py`.
4. Prueba: `node herramientas/prueba.mjs CARPETA en 1,2 bien|mal tel|chico|pc` juega sola y toma fotos.
5. Al final, siempre: `python3 empaqueta.py`. Pone en `index.html` la huella de cada archivo (`?v=…`) y rehace `sw.js`. Con internet se abre siempre la última versión publicada; lo guardado es solo para jugar sin internet. Sin este paso, quien ya la abrió seguiría viendo la versión anterior.

## Matemáticas (`mate/`)

Para primaria, solo en español. No pide nombre y se puede abrir directo (`…/vendulanguages/mate/`). Es un espacio aparte: sin el humor de adultos de los idiomas, y nada se cae, se rompe ni tiembla.

| Tema | Clases |
|---|---|
| Sumar y restar (1.º y 2.º, y grandes para 3.º) | Sumar llevando · Restar abriendo una caja · Sumas grandes · Problemas del puesto |
| Multiplicar y dividir (3.º y 4.º) | Veces · Las tablas · Repartir · Lo que sobra |
| Fracciones (4.º a 6.º) | Partes iguales · Medios y cuartos · Cuál es más · Juntar partes |

- Las cosas significan siempre lo mismo: un mango suelto es uno (blanco), una caja es diez (amarillo) y una lancha llena es cien (celeste). A Buche, el pelícano, le caben diez en el pico.
- Primero se mueve con el dedo, después se ve el número y al final la cuenta escrita. Un error no se castiga: se ve qué pasó y se vuelve a probar.
- La voz lo explica todo, con frases cortas; con «Aa» también salen escritas. Al repetir una clase cambian los números.
- «Para la maestra» trae cómo usarla en el salón y, de cada clase, qué se aprende, qué preguntar antes y qué conversar después.
- `frases.js`: todo lo que se dice (los números se escriben `{a}`; `node frases.js lista` da las frases que hay que grabar). `motor.js`: voces, sonidos y arrastrar. `piezas.js`: lo que usan todas las clases. `clases/`: una por archivo. `inicio.js`: la entrada, el orden y la hoja de la maestra.
- Voces: `python3 herramientas/mate_voces.py CARPETA_KOKORO 0/1` (graba lo que falta). Dibujos: `herramientas/mate_dibujos.py`.
- El avance se guarda en el teléfono (`vendu-mate`).

## Historia de Venezuela (`historia/`)

Ocho clases en una línea del tiempo, para cuarto a sexto grado. Usa el motor de `mate/`. **Todavía no está enlazada desde la entrada ni en `empaqueta.py`**: falta que la revise una maestra.

- `historia/inicio.js`: la línea del tiempo (`LINEA`: cuándo, clase, dibujo, color) y la hoja para la maestra.
- `historia/comun.js`: lo que comparten las clases. `lienzo` y `q_` ponen cada cosa en su sitio (en por ciento, una medida para pantalla parada y otra para acostada); `toca`, `ponle`, `camino` y `aguanta` son los gestos.
- `historia/clases/`: una por archivo. Arriba de cada una están los datos en que se apoya; en `profe`, lo que la maestra debe saber, incluido lo que es inventado o no está confirmado.
- Dibujos: `python3 herramientas/historia_dibujos.py` y `historia_dibujos2.py` (`../historia/img [nombres]`). Voces: `python3 herramientas/mate_voces.py CARPETA_KOKORO 0/1 historia`.
- Reglas: nada de política actual; la violencia no se muestra, se dice con cuidado; nada que se caiga, tiemble o inunde.
- Por confirmar: el orden de las franjas de la bandera de 1797.

## Publicarla

Es una carpeta de archivos estáticos. El micrófono solo funciona con dirección `https`.

## Licencias

Voces hechas con Kokoro (Apache-2.0). Letra Bricolage Grotesque (OFL). Shrikhand (OFL) queda solo para los videos y las imágenes de `redes/`.

## Gestos (js/gestos.js)

Arrastrar, la mano que enseña, lo que tiembla o resbala y el momento «Me gusta / No me gusta» (`gus`). Arriba del archivo está cómo se escribe cada uno en una clase. Estrenados en español 1 y 10 e inglés 9 (ahí también se dice lo que le gusta a otra persona); los otros temas ya usan la mano y las tarjetas que se arrastran.

Para grabar videos hay una broma escondida: `#broma` (inglés) y `#broma-es` (español), en `js/broma.js`. No sale en ningún menú.

## Momentos exagerados (js/epico.js, js/locura.js, js/caos.js y js/colmo.js)

La misma frase, la misma acción y tres niveles cada vez peores, iguales en los cuatro idiomas:

- `gus` · me gusta / no me gusta: telenovela o lanzamiento. Inglés 9, español 10, francés 5 y japonés 5.
- `vuela` · de dónde eres: arrastras a alguien a su lugar y sale disparado; al tercero, el lugar cae del cielo. Tema 2 de los cuatro.
- `quie` y `traga` · pedir comida: se la traga y se infla, o la comida se ofende. Tema 3 de los cuatro. `come(...)` ya usa `traga` en todos los temas.
- `cuen` · pedir una cantidad: arrastras el número y cae esa cantidad, contada en voz alta; la segunda vez la torre aplasta, y con cien se rompe el piso. Inglés 5, español 5, francés 6 y japonés 6. Cada curso declara sus números en `cuenta`.
- `duele` · me duele: arrastras la curita a la parte; se infla, se los lleva volando y a la tercera llena la pantalla. Inglés 12, español 7, francés 7 y japonés 7. Los puntos de cada personaje están en `PUNTO`.
- `hiela` · tengo frío: se congela todo, hasta el guía. En los mismos temas que `duele`.
- `halla` · dónde está: metes al que busca encima, dentro o debajo; sale de todo, hay un universo adentro y a la tercera la casa se pone al revés. Inglés 6, español 6, francés 8 y japonés 8.
- `tira` · de quién es: le llevas la cosa a su dueño; se estira como chicle, todas las del mundo se le pegan y a la tercera un sello lo marca todo. Inglés 7, español 13, francés 9 y japonés 9.
- `compra` · me lo llevo / es muy caro: oyes el precio, miras tu plata (`hay`) y agarras la cosa o la devuelves; el precio se infla hasta explotar, quien vende se encoge con cada rebaja y al comprar te llevas todo, hasta la calle. Inglés 13, español 11, francés 10 y japonés 10. `revisa` comprueba que la cuenta dé.
- `soy` · quién eres: te pones tu credencial; tu nombre cae en letras gigantes, todos se vuelven tú y a la tercera hay un planeta con tu nombre. Tema 1 de los cuatro.
