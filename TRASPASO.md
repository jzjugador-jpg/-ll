# Traspaso — Biblioteca de clases web ELE

Pega este archivo al empezar un chat nuevo. Contiene todo el contexto necesario.

## Quién soy

José, profesor de español (ELE) online, principalmente en Preply. Doy clase por pantalla compartida a alumnos de 5 a 18 años y a adultos, de A0 a B2. Antes usaba PowerPoint; ahora hago cada clase como **un archivo .html interactivo** que abro y comparto en pantalla.

## El proyecto

Una **biblioteca pública y gratuita** de clases web para profesores de ELE. Sitio estático, publicado en Netlify. Cada clase es un .html autocontenido con Modo profe incluido, y cada una viene con **el prompt que la generó**, para que otros profes creen su propia versión.

Estrategia: el material base siempre gratis. Lo monetizable más adelante es formación a profesores o plantillas premium, nunca el acceso al material.

## Estado actual

- **30 clases** publicadas e indexadas, 16 de ellas con tarea en PDF.
- **Skill `clase-web-infantil`** terminada y validada (3-13 años). Probada con éxito con un alumno de 7 y una alumna de 10.
- **Skill `sesion-web-examen`** ya en uso: con ella se han hecho las sesiones 2 y 3 de la ruta Adultos desde cero (`clase-A0-me-presento`, `clase-A0-donde-esta`), cada una con su guía del profe en `.md` y su tarea en PDF. Nota pendiente original: para adolescentes/adultos con IB, AP o DELE. Referencia: las 3 sesiones de Akshat y el archivo `guia-sesion3.md`. Formato distinto: consola de sesión + guía del profesor en archivo aparte, con bifurcaciones. Sin estrellas ni certificado.
- **Pendiente:** formulario de contribuciones (Netlify Forms). Decidido posponerlo: no hay todavía comunidad que lo justifique.
- **Pendiente:** rescatar de chats antiguos unas 35 clases más (verduras, ropa y animales ya están hechas; falta tener/querer).
- **A1 reforzado:** se han añadido cuatro clases nuevas de A1 — la ropa (*El Armario de Lola*), los animales (*La Selva de Nilo*), el verbo gustar (*El Marcador*) y la hora (*El Reloj de la Semana*). Las cuatro ya están encajadas en rutas y cerraron tres huecos.

## Cómo funciona la carpeta

```
biblioteca/
├── clases/              ← una clase = un archivo .html. Esto ES la biblioteca
├── index.html           ← catálogo. NO editar a mano, se genera
├── plantilla-index.html ← el diseño del catálogo. Aquí sí se edita
└── indexar.py           ← regenera el catálogo y los prompts
```

Cada clase empieza con un bloque de metadatos:

```html
<!--META
titulo: · tema: · nivel: · edad: · duracion:
personaje: · serie: · mecanicas: · tarea_pdf:
-->
```

`indexar.py` lee esos bloques, regenera `index.html` y **construye el prompt de cada clase** a partir de sus metadatos.

Añadir clase = copiarla en `clases/` + ejecutar `python3 indexar.py`.
Borrar clase = borrar el archivo + ejecutar `python3 indexar.py`.

Publicar: app.netlify.com → mi sitio → pestaña Deploys → arrastrar la carpeta **entera**. Reemplaza todo.

## Las reglas de diseño que costó descubrir

Estas salieron de fracasos reales. No las reinventes:

1. **La dificultad va en el juego, nunca en el idioma.** Reloj, memoria, competir: sí. Frases largas, deducir, comparar: no.
2. **Órdenes de tres palabras**, siempre la misma dentro de una actividad.
3. **Menú de actividades autónomas**, no un recorrido lineal obligatorio.
4. **Un solo sistema nuevo por clase.** Estrellas y certificado siempre; un extra como mucho.
5. **El contenido se muestra con su referente real.** Si enseña la familia, en pantalla hay personas, no dragones.
6. **Todo enorme**: emojis hasta 150px, órdenes hasta 48px.
7. **Siete u ocho colores saturados**, cada palabra con el suyo fijo.
8. **Ganar hablando**: al menos un momento donde el profesor pulsa "lo dijo bien". Es lo único que ninguna app puede copiar.
9. **Nunca localStorage.**

## Cerrar las actividades (sistema de estrellas)

Descubierto con la clase de la Fábrica: si una actividad no termina nunca, la estrella no
significa nada y el alumno no sabe cuánto le queda. Regla nueva:

1. Cada actividad tiene un **número fijo de ítems** visible arriba (`3 / 6` y barra).
2. Al llegar al último, **se cierra sola**, da la estrella y vuelve al menú.
3. La tarjeta del menú se queda con ✓ y en gris. No vuelve a dar estrella.
4. El contador de arriba es **`⭐ 4 / 9`**, no `⭐ 4`. El final se ve desde el minuto uno.
5. El certificado va **con candado** hasta tener todas.

Para niños de 9 en adelante: mejor **9 o 10 actividades cortas** que 6 largas. Cierra cada
4-5 minutos y gana diez veces por clase.

## El parche de las fotos (cómo llevarlo a una clase antigua)

Convierte los emojis en fotos reales sin romper nada. Son tres pasos, unos 20 minutos por clase.

**1. Al principio del `<script>`:**

```js
const CARPETA = "fotos/nombre-de-la-clase/";
const SUBIDAS = {};
function fig(clave, emoji, extra){
  const src = SUBIDAS[clave] || (CARPETA + clave + ".jpg");
  return '<span class="fig '+(extra||'')+'"><span class="emo">'+emoji+'</span>'+
         '<img src="'+src+'" alt="" onerror="this.remove()"></span>';
}
```

**2. En el CSS:**

```css
.fig{position:relative;display:grid;place-items:center;width:100%;aspect-ratio:1;
     border-radius:20px;overflow:hidden}
.fig img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
```

**3. Donde hoy pinta el emoji suelto**, por ejemplo `<span class="emo">${f.e}</span>`,
poner `${fig(f.clave, f.e)}`. Hay que añadir una `clave` (en minúsculas, sin tildes y sin
espacios) a cada elemento del array de vocabulario.

Reglas del sistema:

- Si la foto no está, sale el emoji. **Nunca se rompe.**
- `object-fit:cover` recorta y centra: da igual el tamaño y la orientación del archivo.
- Las fotos van en `clases/fotos/<nombre-de-la-clase>/` y viajan con la carpeta a Netlify.
- Meter también un `LEEME.txt` en esa carpeta con la lista de nombres aceptados.
- Añadir la tarjeta **📷 Mis fotos** dentro de Modo profe: enseña qué nombres acepta y
  permite arrastrar imágenes para probar (en memoria, se pierden al cerrar).

**No usar base64 dentro del HTML**: multiplica el peso del archivo y encarece cada vez que se
sube la biblioteca a un chat.

## Dos formatos de tarea en PDF

**Formato normal (a partir de 9 años):** 5 páginas. Chuleta, las trampas, seis ejercicios en
dificultad creciente, código secreto autocorregible, reto de voz, autoevaluación y clave para
el profe. Plantilla en cualquiera de las tareas ya hechas.

**Formato infantil (6-9 años):** 4 páginas y **siempre con escritura**. La estructura fija es:

1. Colorear o dibujar + **repasar la palabra en gris** + escribirla en una raya.
2. Unir con líneas, o marcar casilla.
3. **Escribir las letras que faltan** (con la pista al lado y permiso explícito de copiar de la página 1).
4. **Copiar la frase modelo dos veces.**
5. Dibujo libre + escribir sus propias frases.

Después, una página **Para la familia**: qué ha aprendido, un juego de cinco minutos en casa, dos
avisos y el reto de voz, con una línea en inglés debajo de cada bloque porque quien lee esa página
no es el niño. Y al final, la nota para el profe.

Regla de corrección, escrita en todas: **se corrige el punto de lengua de la clase y nada más.**
Ni caligrafía, ni tildes, ni artículos. La escritura a esta edad sirve para fijar la palabra en la
memoria, no para evaluar ortografía.

El generador está montado por bloques reutilizables, así que una tarea infantil nueva es
configuración, no código.

## Rutas (`rutas.json` → `rutas.html`)

`rutas.json` define itinerarios de 3 a 5 sesiones. `indexar.py` genera `rutas.html` solo,
comprueba que cada clase citada existe y avisa si falta.

Cada ruta lleva: objetivo en forma de *can-do*, por dónde se entra, cuándo está terminada,
y por cada sesión un **porqué va ahí** y un **criterio de paso observable**. Los **huecos**
(sesiones que aún no existen) se pintan en gris a propósito: son el mapa de lo que falta
por crear y ya llevan nivel, edad y tema decididos.

Regla: una ruta sin criterios de paso es una lista, no una ruta.

## Qué pedir en el chat nuevo

Adjunta la carpeta `biblioteca` y di qué toca: escribir la skill de adultos, crear clases nuevas de una serie, o montar el formulario.
