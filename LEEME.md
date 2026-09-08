# Biblioteca de clases web · ELE

## Qué hay aquí

- `clases/` — cada clase es UN archivo .html. Se abre en el navegador y ya.
- `tareas/` — las tareas en PDF, una por clase, para imprimir.
- `index.html` — el catálogo con buscador y filtros. **No lo edites a mano**: se genera solo.
- `plantilla-index.html` — el diseño del catálogo. Aquí sí se edita.
- `indexar.py` — regenera el catálogo leyendo los metadatos de cada clase.

## Añadir una clase nueva

1. Copia el .html dentro de `clases/`.
2. Comprueba que empieza con su bloque de metadatos:

```html
<!--META
titulo: El Espejo Mágico
tema: los verbos reflexivos
objetivo: Cuenta su rutina diaria colocando bien me, te, se y nos delante del verbo.
nivel: A1
edad: 9-11
duracion: 50
personaje: ninguno
serie: ninguna
mecanicas: espejo interactivo, mazo de cartas
tarea_pdf: si
-->
```

3. Ejecuta `python3 indexar.py`. Listo.

**El campo `objetivo` es obligatorio.** Se escribe como un *can-do*: lo que el alumno **sabe hacer**
al terminar, observable desde fuera. No «los verbos reflexivos», sino «cuenta su rutina colocando
bien me, te y se». Sale pintado en cada tarjeta del catálogo y el buscador también lo lee.

## Añadir la tarea en PDF de una clase

Guarda el PDF en `tareas/` **con el mismo nombre que el .html**:

```
clases/mision3-fabrica-de-frases.html
tareas/mision3-fabrica-de-frases.pdf
```

`indexar.py` lo detecta solo y añade en la tarjeta el botón «Descargar la tarea en PDF»,
sin que tengas que tocar nada más. Si una clase dice `tarea_pdf: si` pero el PDF no está
en `tareas/`, el indexador te avisa por consola y no pinta el botón (así nunca hay enlaces rotos).

En el catálogo hay además un filtro **«Con tarea PDF»** y un contador de tareas en la cabecera.

Las clases nuevas hechas con la skill `clase-web-infantil` ya salen con ese bloque puesto.

## Fotos propias dentro de una clase

Algunas clases aceptan fotos de verdad en lugar de emojis. Llevan al lado una carpeta
`clases/fotos/nombre-de-la-clase/` con un `LEEME.txt` dentro que dice qué nombres acepta.

Reglas:

- Mete el archivo con **el nombre exacto** que pide la lista (`bici.jpg`, `perro.jpg`…).
- Si la foto no está, la clase muestra el emoji. **Nunca se rompe.**
- Da igual el tamaño o la orientación: se recorta sola y centrada.
- Unos 600 px de ancho es suficiente (~50 KB por foto).
- Otro tutor puede copiar la carpeta y poner **sus** fotos con los mismos nombres.

Para probar sin guardar nada: en la clase, `Modo profe` → tarjeta `Mis fotos` → arrastra imágenes.
Se ven al instante y se pierden al cerrar la página.

Al subir a Netlify no hay que hacer nada: las rutas son relativas y la carpeta viaja con la clase.

## Rutas de aprendizaje

`rutas.json` define itinerarios de 3 a 5 clases con un objetivo común. `indexar.py` genera
`rutas.html` a partir de ese archivo, y el catálogo enlaza a esa página desde la cabecera.

Para añadir o cambiar una ruta se edita **solo `rutas.json`** y se vuelve a ejecutar
`python3 indexar.py`. Cada sesión necesita:

- `archivo`: la ruta al .html de la clase (el indexador avisa si no existe).
- `porque`: por qué esa clase va justo en ese punto.
- `salida`: el criterio observable para pasar a la siguiente.

Las sesiones que todavía no existen van en `huecos` y salen en gris: son el mapa de lo que
falta por crear.


## Rutas con certificado

Una **ruta** son varias clases en orden que llevan a un objetivo, y puede
cerrarse con evaluación y certificado. El contrato completo está en
`RUTAS.md`: cómo se nombra, la estructura 3+1+1, los pesos de la
evaluación y los metadatos.

La primera es **«Mi día y mis razones»** (A1 alto → A2, 11-13 años):
cinco clases, 230 minutos, certificado al final.

Para que una clase pertenezca a una ruta, su bloque META lleva:

```
ruta: Mi día y mis razones
ruta_objetivo: contar mi rutina y explicar mis razones
orden: 2 de 5
tipo: clase            # o «evaluacion» en la última
requisitos: conjuga el presente irregular (clase 1 de la ruta)
salida: encadena su rutina colocando bien el pronombre
```

Y en `rutas.json`, la ruta lleva además:

```json
"certifica": true,
"umbral": "70 puntos y 11 de 18 criterios hablados.",
"puede": ["Cuenta su rutina diaria completa…"]
```

`indexar.py` hace el resto: agrupa, pinta el sello de certificado y
separa la sesión de evaluación de las clases.

## Publicarlo gratis

Arrastra esta carpeta entera a [app.netlify.com/drop](https://app.netlify.com/drop). Te da una URL pública al instante, sin cuenta y sin coste. Para cambiar algo, vuelves a arrastrar la carpeta.

Si prefieres GitHub Pages: sube la carpeta a un repo público y activa Pages en Settings.

## Pendiente

- Tareas en PDF que faltan: 14 clases (las ves con el filtro «Con tarea PDF» al revés).
- Las cuatro clases nuevas de A1 (ropa, animales, gustar, la hora) todavía no tienen tarea en PDF.
- Retrofit de fotos en el resto de clases infantiles (ver TRASPASO.md).
- Formulario de contribuciones (Netlify Forms, gratis hasta 100 al mes).
- Rescatar de los chats las clases que faltan: tener/querer, la casa por dentro, el cuerpo.
- Hacer fotos reales para `clases/fotos/la-fabrica/` (12 palabras).
- Página de cada serie (Momo, Misiones de Ryan, Tomate, Akshat IB).
- Quedan 8 huecos en las rutas, sobre todo en la ruta de IB. En «Adultos desde cero» solo falta «De compras» (sesión 4).
