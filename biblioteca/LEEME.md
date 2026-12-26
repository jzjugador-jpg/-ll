# Biblioteca de español · A0 a B1

Abre `index.html`. Todo funciona sin instalar nada y no guarda datos de nadie.

## Cómo está ordenada
6 niveles → 6 unidades por nivel → 4 clases por unidad (3 nuevas y 1 misión sin gramática nueva).
Son 144 clases, más una evaluación con certificado por nivel (pendientes). Adultos e IB van aparte.

- `mapa.json`: el programa completo. Es el único sitio donde se decide qué clase va en cada hueco.
- `clases/`: las clases. `tareas/` y `material/`: los PDF.
- `assets/motor.js` y `motor.css`: los 17 juegos que comparten las clases nuevas. Un arreglo aquí mejora todas.
- `assets/img/`: dibujos hechos en Blender y exportados a 2D.
- `plantilla.html`: el diseño de la portada. `index.html` se genera, no se edita a mano.
- `blender/`, `_fuente/`, `voces.py` y `voces_lineas.js`: herramientas. No hace falta publicarlas.

## Añadir una clase
1. Copia `clases/salud-1-me-duele.html` con otro nombre y cambia el contenido de `CLASE({...})`.
   Cada actividad lleva una versión `peque` y otra `teen`. En los textos, `{así}` sale en rojo y `[así]` en azul.
2. En `mapa.json`, cambia el título del hueco por el nombre del archivo sin `.html`.
3. Ejecuta `python3 construir.py`.

## Voces
Están grabadas dentro de `assets/voz/`, una por frase, así que suenan igual en cualquier navegador y sin internet.
Si cambias una frase de una clase nueva, hay que volver a grabarla:
`node voces_lineas.js lineas.json` y después `python voces.py` (las instrucciones están al principio del archivo).

## Certificados
Cada clase tiene el suyo. Al terminar la unidad se abre `certificado.html`: el alumno demuestra cuatro cosas hablando
y tú le pones cuatro sellos. Se imprime en A4 horizontal o se guarda en PDF.

## Dibujos nuevos
`python blender/iconos.py assets/img nombre` (necesita `pip install bpy` con Python 3.13).

## Publicar en Cloudflare Pages
Workers & Pages → Create → Pages → Upload assets → arrastra la carpeta.

## Los Absurdones (sorpresas, caja misteriosa, jefe y laboratorio)

Todo está en `assets/absurdo.js` y `assets/absurdo.css`. Las clases que lo cargan lo tienen; las demás no cambian.

- **Sorpresas**: saltan solas cada 2–4 aciertos. El juego espera y sigue donde estaba. Botón **¡CAOS!** o tecla **C**: una sorpresa cuando tú quieras; con la barra llena, la grande.
- **Apagarlas**: Modo profe → «Sorpresas». Útil con un alumno que se distrae o se asusta.
- **Caja misteriosa**: al acabar cada juego sale un bicho. Para quedárselo, el alumno repite la frase del bicho, que siempre usa la gramática de la clase (`abs` en cada clase). La colección no se guarda.
- **Frases nuevas**: están en `LINEAS` y `ABS`. Después de cambiarlas hay que volver a grabar (`voces_lineas.js` y `voces.py`).
- **Añadir a otra clase**: cargar los dos archivos después del motor, escribir `abs` y, si se quiere, los juegos `jefe` y `fusion`.
- Los dibujos salen de `blender/absurdones.py`. Son personajes propios, no copias de los de internet.

## Historia, charla y metáforas

Está en `assets/historia.js` y `assets/historia.css`. Cada clase es una aventura de ocho capítulos y cada capítulo tiene tres partes:

1. **Escena** (`h`): un personaje cuenta qué pasa. `[dibujo, frase]`.
2. **Juego**.
3. **Charla** (`ch`): a mitad del juego un personaje se para y habla con el alumno. Tiene tres pasos: contesta sobre su vida, cuenta más y le hace la misma pregunta a su profe. `[quién, pregunta, [[dibujo, respuesta, reacción] ×3], para seguir, pregunta para el profe]`. Las respuestas son una ayuda: también se puede escribir la suya. Sale en el certificado y no se guarda.

La gramática se explica con el juego `metafora`, que tiene tres escenarios:

- `puerta`: el dolor es una visita. La puerta dice de quién es la casa (me, te, le); si llama uno, duele; si llaman muchos, duelen.
- `mochila`: en la mochila llevas cosas (tengo); la nube es el tiempo que hace hoy en ti (estoy).
- `puente`: entre quien cruza (tengo, tienes) y el verbo (dormir) solo hay un puente, QUE.

Al final el alumno se lo explica al profe. Los dibujos salen de `blender/metaforas.py`.

## Voz

Las voces de las clases con motor están hechas por ordenador con **Supertonic 3** (Supertone Inc., licencia OpenRAIL-M). Se puede usar en proyectos comerciales, pero hay que decir que la voz es generada: no quites la línea del pie de `index.html`.
