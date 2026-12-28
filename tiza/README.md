# Tiza

Organizador y creador de clases para tutores de español o inglés.
Es **un solo archivo** (`index.html`): sin servidor, sin cuentas y sin costo.

## Qué hace

- El tutor agrega a sus estudiantes y crea las clases dentro de cada uno.
- Elige la unidad (6 niveles, de A1.1 a B1.2, con 6 unidades cada uno, en español y en inglés) y la clase sale armada: palabras, frases, preguntas y regla. Todo se puede cambiar.
- **Hasta 13 años**: clase con juegos (palabras, memoria, ¿cuál es?, ordena la frase, falta una palabra, hablamos) y diploma. Cada juego se gana hablando.
- **Desde 14 años**: sesión de 10 fases con reloj y una sola regla.
- Modo profe con notas de qué decir, cierre de clase, tareas pendientes, hoja de tarea para imprimir o enviar, resumen para la familia, agenda semanal y progreso.
- Tutorial guiado con un estudiante de ejemplo.

## Dónde se guardan los datos

En el navegador de cada tutor (`localStorage`, clave `tiza_v1`). Nada sale del dispositivo.
Por eso existe **Copia de seguridad**: descarga un archivo con todo y lo recupera en otro dispositivo.

## Cómo compartirlo gratis

Sube esta carpeta a un hosting de páginas estáticas (por ejemplo Cloudflare Pages, opción de subir archivos, sin proceso de build) y comparte el enlace.
Cada tutor ve solo sus propios datos.
