# VenduLanguages

Una sola aplicación con cuatro idiomas, para personas de 16 años en adelante. Se usa sin profesor, sobre todo en el teléfono. No hay que instalar nada, no hay servidor y no hay cuentas.

| Curso | Te acompaña | Dónde pasa | Temas |
|---|---|---|---|
| Inglés (`cursos/en`) | Earl, el cocinero | un diner, un motel, un aeropuerto y un consultorio | 12 |
| Español (`cursos/es`) | Mango | una arepera de Caracas, una posada sin mar y un mercado | 12 |
| Francés (`cursos/fr`) | Paloma | una panadería de París | 4 |
| Japonés (`cursos/ja`) | Neko, el gato de la suerte | una estación de tren | 4 |

Los cuatro se pueden hacer explicados en español o en inglés. Si el idioma que se aprende es el mismo del pasaporte, todo va en ese idioma y sin traducción: el significado se ve en el dibujo.

## Cómo empieza

1. **El pasaporte**: rojo si hablas español, azul si hablas inglés. Se abre, pones tu nombre y se sella. Decide en qué idioma se explica todo.
2. **Los boletos**: cada idioma es un viaje. Se ven los cuatro.
3. **La película** (30 segundos, se puede saltar, solo la primera vez en cada lugar): llegas, no entiendes nada, pones en tu currículum que sí hablas y te contratan. Llama quien te va a enseñar.
4. **Los temas**: una lista donde cada tema es una ventana a su clase. Se ven todos y se abre cualquiera, en el orden que sea. Los terminados llevan un sello.
5. **La clase**. Arriba a la izquierda siempre hay un botón que dice a dónde vuelve («Temas», «Idiomas»); el botón de atrás del teléfono hace lo mismo.

## Las reglas de una clase

- **Primero se enseña y después se practica.** El orden es: alguien está en un apuro, se abre el teatro, se actúa la idea, sale cada palabra con dibujo, voz y significado, y luego viene la actividad. Ninguna actividad usa una palabra que no se haya presentado en esa misma clase (`revisa.mjs` lo comprueba).
- Todo lo que se dice en el idioma nuevo lleva su significado debajo. Cuando toca escuchar o elegir una frase se esconde, y el botón «¿Qué significa?» lo enseña.
- Quien te acompaña habla con la voz, una frase corta cada vez; escrito solo sale con «Subtítulos». «Repetir» lo dice otra vez.
- Lo nuevo hace falta para arreglar algo de la historia, y se ve qué pasa cuando lo dices. Equivocarse también pasa de verdad, y la pista habla de lo que se vio.
- Una explicación, una comparación: *I'm* es un presentador, *from* una liga, *please* la moneda de la garra. Una pregunta es una bandeja vacía: la mandas y vuelve llena.
- Lo que hay que tocar se ilumina. Con dos errores, o 14 segundos sin tocar, una mano señala la respuesta.
- En japonés, debajo de cada frase está cómo suena.
- El micrófono sale solo al final de la clase, es opcional y no pone nota.
- Cada lugar tiene sus colores (`data-c` en `css/estilo.css`), y el piso de quien te acompaña es la misma escena que sigue hacia abajo.

## Los archivos

- `cursos/<curso>/clases.js`: todo lo que pasa, como listas de pasos. Los pasos están explicados arriba de `js/escena.js`, y los atajos en `cursos/pasos.js`.
- `cursos/<curso>/otro.js`: el mismo curso explicado en el otro idioma, frase por frase. Inglés, francés y japonés están escritos en español y se traducen al inglés; el español, al revés. Si cambias una frase en `clases.js`, cámbiala aquí también (`revisa.mjs` avisa).
- `cursos/temas.js`: los boletos, la lista de temas y qué significa cada pieza de los letreros del teatro.
- `cursos/inicio.js`: la película de cada lugar.
- `js/escena.js` representa los pasos; `js/juego.js` lleva las cuatro pantallas y el paso de una a otra; `js/motor.js` tiene las voces, los globos, la luz y los sonidos; `js/kana.js`, el japonés; `js/musica.js`, la música, que se inventa con código.
- `js/dibujos.js` se genera con `python3 herramientas/lista.py`: qué caras y gestos tiene cada dibujo.
- El avance se guarda solo en el teléfono (`vendu-2`).
- `#idiomas`, `#en` y `#en3` al final de la dirección abren los boletos, los temas y una clase, si ya diste tu nombre. `?c=es` prepara un idioma; `espanol/` lleva al de español.

## Cambiar algo

1. Edita `cursos/<curso>/clases.js` y revisa con `node herramientas/revisa.mjs`: avisa de palabras usadas sin presentar, dibujos que no existen, gente que habla sin estar, errores sin pista y frases demasiado largas.
2. Voces: `node revisa.mjs lineas lineas.json && python3 voces.py lineas.json CARPETA_KOKORO 0/1 nombres`. Graba solo lo que falta. Las frases con tu nombre se graban para los nombres de `voz/nombres.js`; con otros, las dice la voz del teléfono.
3. Dibujos (`pip install bpy`), desde `herramientas/`: `dibujos.py ../img nombre` (personajes y cosas), `fondos.py ../img nombre` (decorados y puertas), `anima.py ../img 0/1` (gestos). Después, `lista.py`.
4. Prueba: `node herramientas/prueba.mjs CARPETA en 1,2 bien|mal tel|chico|pc` juega sola y toma fotos.
5. Al final, siempre: `python3 empaqueta.py`. Sin este paso, quien ya la abrió seguiría viendo la versión anterior.

## Publicarla

Es una carpeta de archivos estáticos. El micrófono solo funciona con dirección `https`.

## Licencias

Voces hechas con Kokoro (Apache-2.0). Letras Shrikhand, Atkinson Hyperlegible Next y Courier Prime (OFL).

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
