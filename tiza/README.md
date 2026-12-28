# Tiza

Organizador y creador de clases para tutores de español o inglés.
Es **un solo archivo** (`index.html`): sin servidor, sin cuentas y sin costo.

## Qué hace

- **Toda la aplicación está en español y en inglés**: menús, avisos, tutorial y notas para el profesor. Se cambia en la bienvenida, en el menú (ES / EN) o en Ajustes, sin tocar los datos. No depende de lo que se enseña ni de la lengua del estudiante. Quien entra por primera vez la ve en el idioma de su navegador.
- **Al entrar pregunta qué enseñas**: español, inglés o los dos. Se cambia en Ajustes.
- El tutor agrega a sus estudiantes y crea las clases dentro de cada uno.
- Elige un tema (6 niveles, de A1.1 a B1.2, con 6 temas de 4 clases cada uno, en los dos idiomas) y la clase sale armada. Cada tarjeta dice qué **gramática** y qué **vocabulario** trae.
- **Un color por estado**: amarillo, sin preparar; azul, lista para dar; verde, ya dada. Siempre con icono y nombre.

### La clase de 50 minutos

Cuatro paradas, siempre en el mismo orden. Los minutos se reparten solos según la duración elegida:

1. **Calienta**: ruleta para hablar y repaso de lo que falló antes.
2. **Aprende**: palabras con dibujo y voz, historia «En este pueblo…» y explicación.
3. **Practica**: memoria, ¿cuál es?, escucha, falta una palabra, ordena la frase, caza el error, traduce.
4. **Habla**: misión con un vecino del pueblo, preguntas con ayuda, crea tu escena, escribe y diploma.

- Un botón grande lleva siempre a lo que sigue. Después de cada juego hay un momento para hablar.
- **ES→EN / EN→ES** muestra u oculta la traducción. En «Traduce» cada dirección se enciende o se apaga por separado.
- «Profe» muestra qué hacer y qué decir si el estudiante se traba.
- Dos estilos: *Juego* (hasta 13 años) y *Sobrio* (desde 14).

### Explicaciones

Van en el idioma del estudiante: quien aprende español las recibe en inglés, y al revés. Cada una trae una imagen (metáfora, símil, exageración, personaje o contraste), la receta con piezas de colores, la regla, ejemplos, la comparación, los errores típicos y un truco para recordarla.

### Historias «En este pueblo…»

Cada tema trae una historia corta y absurda con su gramática. Se puede cambiar, inventar otra con botones (lugar, vecinos, qué pasa, con qué) y descargar como video vertical. La animación se dibuja en el navegador; no usa inteligencia artificial.

### Tarea

- Tres días cortos: recuerda, practica y úsalo. Se explica en el idioma del estudiante y se corrige sola.
- Se envía un enlace, el estudiante la hace en su teléfono y devuelve un mensaje con sus respuestas. Al terminar cada día gana una parte de un código secreto.
- Versión en papel con un día por página y respuestas aparte. También se puede subir el PDF o la foto de lo que hizo y marcar cómo le fue.

### Progreso y familia

- El perfil se llena solo con lo que pasa en clase y en la tarea: camino del nivel, palabras, gramática, comprensión y habla. Lo que falla vuelve en el repaso de la próxima clase.
- Dos PDF con dibujos, en español o en inglés: **resumen de la clase** e **informe de progreso**.

### Google Calendar

- **Traer**: se sube el archivo que exporta Google Calendar (`.zip` o `.ics`), donde también están las clases de Preply si el tutor conectó las dos cuentas. Se dice una vez de quién es cada clase. Al repetirlo se actualizan las horas y no se duplica nada.
- **Enviar**: botón en cada clase y archivo con todas las clases por dar.
- **Conexión directa (opcional)**: con un ID de cliente de Google se traen con un botón. Está hecha según la documentación de Google, pero **no se ha probado con una cuenta real**. Mientras Google no verifique la aplicación, admite hasta 100 personas y muestra un aviso.

## Límites que conviene saber

- La tarea en línea necesita que Tiza esté en una dirección de internet (ver abajo). Abierta como archivo suelto, solo se puede ver como estudiante o imprimir la hoja.
- Tiza **no lee sola** un PDF o una foto: eso necesitaría un servicio de pago.
- La voz es la del dispositivo: suena distinta en cada uno y en algunos puede faltar un idioma.
- Los archivos subidos se guardan solo en ese dispositivo y **no** entran en la copia de seguridad.
- El video se graba en tiempo real (unos 30 segundos) y el formato depende del navegador.

## Dónde se guardan los datos

En el navegador de cada tutor (`localStorage`, clave `tiza_v1`; archivos subidos en IndexedDB `tiza_archivos`). Nada sale del dispositivo.
Por eso existe **Copia de seguridad**: descarga un archivo con todo y lo recupera en otro dispositivo. Los datos de versiones anteriores se abren sin hacer nada.

## Cómo compartirlo gratis

Sube `index.html` a un hosting de páginas estáticas (por ejemplo Cloudflare Pages, opción de subir archivos, sin proceso de build) y comparte el enlace.
Cada tutor ve solo sus propios datos.

## Para cambiarlo

`index.html` se arma a partir de `src/`:

```
python3 armar.py
```

- `src/base.html`, `src/estilo.css`, `src/js/*.js`: la página. Los archivos de `js` se unen en orden alfabético; `6-acciones.js` va al final.
- `src/interfaz_en.txt`: el inglés de los menús, una línea por texto (`español => inglés`). En el código, los textos van en español dentro de `ui('…')`; si falta la traducción, sale en español.
- `src/es.txt`, `src/en.txt`: los temas (título, gramática, vocabulario, palabras, frases, preguntas).
- `src/es_exp.txt`, `src/en_exp.txt`: ejemplos, errores típicos y comparación.
- `src/temas/*.txt`: explicaciones, historias, misiones y ayudas para hablar. `python3 src/temas.py` revisa que no falte nada.
- `src/arte/*.webp`: los dibujos, hechos con Blender (`src/blender/`). En total pesan unos 370 KB dentro del archivo.
- `GOOGLE_ID=... python3 armar.py`: deja el ID de cliente de Google listo para todos los tutores (vacío por defecto).
