# VenduLanguages · demo «Table 9»

Inglés desde cero (A1) para hispanohablantes de 16 años en adelante. Se usa solo, sobre todo en el teléfono.
Abre `index.html`. No hay que instalar nada, no hay servidor y no hay cuentas.

**El secreto (tiene el final):** la pantalla de registro *es* el pedido. El alumno toca una frase que no entiende, y todo lo absurdo
de la historia sale de ahí. En la clase 4 vuelve la misma pantalla y ya la entiende.

## Las 4 clases

| Clase | Sale pudiendo | Metáforas |
|---|---|---|
| 1 · Who are you? | Decir quién es y preguntar un nombre | La sandwichera aplasta I + am → I’m, y el apóstrofo es la miga · «I’m» es una etiqueta en el pecho · WHO es una silla vacía y WHAT, un plato vacío |
| 2 · Where are you from? | Decir de dónde es y preguntarlo | FROM es una liga que te une a tu lugar · Para preguntar, YOU y ARE cambian de silla |
| 3 · What do you want? | Pedir con educación y ofrecer | I WANT es la garra de la máquina y PLEASE, la moneda · DO es el timbre que avisa de una pregunta |
| 4 · The last order | Mantener una conversación básica | Nada nuevo: usa todo |

Cada clase: escena → metáfora → cartas → algo inesperado → conversación hablada → pista final.

## Cómo funciona

- **Cartas** (`js/lengua.js`): cualquier frase bien formada se cumple en la historia, aunque no sea la que hacía falta.
- **Lo random** (`RAROS` en `js/historia.js`): interrupciones con frases que no se pueden adivinar. También cambian el orden de las cartas,
  las maletas, los pedidos y el objeto perdido. La historia no cambia.
- **Lo que pidió el alumno** (`VAR` en `js/lengua.js`): caballo, luna o sándwich. Cambia un personaje entero.
- **Hablar** (`js/motor.js`): usa el reconocimiento de Chrome o Safari. El audio lo procesa Google o Apple y suele necesitar internet.
  Comprueba si se entendió la frase; no califica la pronunciación. Si no se puede, graba y compara; y si no hay micrófono, deja seguir.
- **Avance**: se guarda en el teléfono. «Guardar mi avance» da un enlace (o un código) que lo lleva todo dentro. No hay servidor.
- **Modo prueba**: abajo en la portada. Abre las cuatro clases.

## Cambiar algo

1. La historia está entera en `js/historia.js`, como datos.
2. Si cambias una frase en inglés: `cd herramientas && node lineas.js > lineas.json && python3 voces.py lineas.json CARPETA_KOKORO`.
3. Dibujos: `python3 herramientas/dibujos.py img nombre` y `python3 herramientas/fondos.py img nombre` (`pip install bpy`, Python 3.13).
4. Al final, siempre: `python3 herramientas/empaqueta.py`. Sin este paso, quien ya la abrió seguiría viendo la versión anterior.
5. Prueba automática: `node herramientas/prueba.mjs CARPETA horse telefono 1,2,3,4 no`.

## Publicarla

Es una carpeta de archivos estáticos: sirve Cloudflare Pages, Netlify o GitHub Pages. El micrófono solo funciona con dirección `https`.

## Licencias

Voces hechas con Kokoro (Apache-2.0); no quites la línea que dice que son generadas. Letras Shrikhand, Atkinson Hyperlegible Next y Courier Prime (OFL).
