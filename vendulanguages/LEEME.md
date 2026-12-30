# VenduLanguages

Una sola aplicación con cuatro idiomas, para personas de 16 años en adelante. Se usa sin profesor, sobre todo en el teléfono. No hay que instalar nada, no hay servidor y no hay cuentas.

| Curso | Se explica en | Te acompaña | Dónde pasa | Clases |
|---|---|---|---|---|
| Inglés (`cursos/en`) | español | Earl, el cocinero | un diner y un motel | 8 |
| Español (`cursos/es`) | inglés | Mango | una arepera de Caracas y una posada sin mar | 8 |
| Francés (`cursos/fr`) | español | Paloma | una panadería de París | 4 |
| Japonés (`cursos/ja`) | español | Neko, el gato de la suerte | una estación de tren | 4 |

## Cómo empieza

1. **La cartelera**: lo primero es tu nombre. Eres protagonista de la película.
2. **La película** (35 segundos): querías conocer el mundo, no entendías nada, se acabó la plata.
3. **El currículum**: dices que hablas un idioma. La casilla que marcas es el curso que haces.
4. **La llamada**: te dieron el trabajo. Alguien de allá sabe que es mentira y te ayuda.
5. **La clase**. No hay menú aparte: el sitio donde caes tiene un problema en marcha, y se toca a quien lo tiene. Abajo están las personas que ya ayudaste, para repetir, y «Otro idioma».

## Las reglas de una clase

- Se empieza tocando, no leyendo. Quien te acompaña habla con la voz, una frase corta cada vez; escrito no sale nada salvo con el botón «Subtítulos».
- Lo nuevo hace falta para arreglar algo de la historia, y se ve qué pasa cuando lo dices. Equivocarse también pasa de verdad (dices «soy un sombrero» y te vuelves un sombrero) y la pista habla de lo que se vio.
- La explicación se actúa **después** de haberlo usado: se abre un telón y se representa una sola comparación. *I'm* es un presentador, *from* una liga, *please* la moneda de la garra. Una pregunta es una bandeja vacía: la mandas y vuelve llena.
- Lo que hay que tocar se ilumina. Con dos errores, o 14 segundos sin tocar, una mano señala la respuesta. Tocar a quien te acompaña repite la indicación.
- Un globo tocado enseña lo que significa. En japonés, debajo de cada frase está cómo suena.
- El micrófono sale solo al final de la clase, es opcional y no pone nota.

## Los archivos

- `cursos/<curso>/clases.js`: todo lo que pasa, como listas de pasos. Los pasos están explicados arriba de `js/escena.js`, y los atajos en `cursos/pasos.js`.
- `cursos/inicio.js`: la película del comienzo.
- `js/escena.js` representa los pasos; `js/juego.js` lleva la cartelera, el currículum y los sitios; `js/motor.js` tiene las voces, los globos, la luz y los sonidos; `js/kana.js`, el japonés; `js/musica.js`, la música, que se inventa con código.
- `js/dibujos.js` se genera con `python3 herramientas/lista.py`: qué caras y gestos tiene cada dibujo.
- El avance se guarda solo en el teléfono (`vendu-2`).
- `#en3` al final de la dirección abre esa clase si ya diste tu nombre. `?c=es` prepara un idioma; `espanol/` lleva al de español.

## Cambiar algo

1. Edita `cursos/<curso>/clases.js` y revisa con `node herramientas/revisa.mjs`: avisa de dibujos que no existen, gente que habla sin estar, errores sin pista y frases demasiado largas.
2. Voces: `node revisa.mjs lineas lineas.json && python3 voces.py lineas.json CARPETA_KOKORO 0/1 nombres`. Graba solo lo que falta. Las frases con tu nombre se graban para los nombres de `voz/nombres.js`; con otros, las dice la voz del teléfono.
3. Dibujos (`pip install bpy`), desde `herramientas/`: `dibujos.py ../img nombre` (personajes y cosas), `fondos.py ../img nombre` (decorados y puertas), `anima.py ../img 0/1` (gestos). Después, `lista.py`.
4. Prueba: `node herramientas/prueba.mjs CARPETA en 1,2 bien|mal tel|chico|pc` juega sola y toma fotos.
5. Al final, siempre: `python3 empaqueta.py`. Sin este paso, quien ya la abrió seguiría viendo la versión anterior.

## Publicarla

Es una carpeta de archivos estáticos. El micrófono solo funciona con dirección `https`.

## Licencias

Voces hechas con Kokoro (Apache-2.0). Letras Shrikhand, Atkinson Hyperlegible Next y Courier Prime (OFL).
