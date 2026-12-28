# Tiza

Organizador y creador de clases para tutores de español o inglés.
Es **un solo archivo** (`index.html`): sin servidor, sin cuentas y sin costo.

## Qué hace

- El tutor agrega a sus estudiantes y crea las clases dentro de cada uno.
- Elige la unidad (6 niveles, de A1.1 a B1.2, con 6 unidades cada uno, en español y en inglés) o busca un tema, y la clase sale armada: palabras, explicación, frases y preguntas.
- **Editor con botones**: toca para quitar o poner palabras, frases, preguntas y actividades; cambia la regla por otra del nivel o escribe lo suyo.
- **Explicaciones**: cada unidad trae la idea en simple, una tabla, los errores típicos y la comparación con el idioma del estudiante.
- **Dos formatos**, los dos con explicación, práctica y conversación:
  - *Juegos* (ideal hasta 13 años): menú de juegos con estrellas y diploma.
  - *Sesión* (ideal desde 14): paso a paso con reloj y escritura.
- **Después de cada actividad hay un momento de conversación.**
- Tiza anota sola qué acertó y qué falló el estudiante en los juegos.
- **Resumen para la familia en PDF**, de una página, con dibujos, en español o inglés.
- **Tarea en línea**: se envía un enlace, el estudiante la hace en su teléfono y devuelve un mensaje con sus respuestas. También se puede subir el PDF o la foto de una tarea en papel y marcar cómo le fue con dos toques.
- **Perfil automático**: qué domina, qué necesita repasar y qué sigue. Lo que falla vuelve solo en el repaso de la próxima clase.
- Agenda semanal, hoja de tarea para imprimir, modo profe, tutorial guiado con dos estudiantes de ejemplo.

## Límites que conviene saber

- La tarea en línea necesita que Tiza esté en una dirección de internet (ver abajo). Abierta como archivo suelto, solo se puede ver como estudiante o imprimir la hoja.
- Tiza **no lee sola** un PDF o una foto: eso necesitaría un servicio de pago. Por eso el archivo se guarda junto a la tarea y el tutor marca el resultado con dos toques.
- Los archivos subidos se guardan solo en ese dispositivo y **no** entran en la copia de seguridad.

## Dónde se guardan los datos

En el navegador de cada tutor (`localStorage`, clave `tiza_v1`; archivos subidos en IndexedDB `tiza_archivos`). Nada sale del dispositivo.
Por eso existe **Copia de seguridad**: descarga un archivo con todo y lo recupera en otro dispositivo.

## Cómo compartirlo gratis

Sube `index.html` a un hosting de páginas estáticas (por ejemplo Cloudflare Pages, opción de subir archivos, sin proceso de build) y comparte el enlace.
Cada tutor ve solo sus propios datos.

## Para cambiarlo

`index.html` se arma a partir de `src/`:

```
python3 armar.py
```

- `src/base.html`, `src/estilo.css`, `src/js/*.js`: la página.
- `src/es.txt`, `src/en.txt`: las unidades (título, regla, vocabulario, palabras, frases, preguntas).
- `src/es_exp.txt`, `src/en_exp.txt`: las explicaciones (idea, tabla, errores típicos, comparación).
- `src/arte/*.webp`: los dibujos. Se hicieron con Blender (`src/blender/arte.py` los dibuja y `src/blender/a_webp.py` los deja livianos; en total pesan unos 120 KB).
