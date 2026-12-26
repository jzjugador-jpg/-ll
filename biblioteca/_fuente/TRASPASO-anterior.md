# Traspaso — Biblioteca de clases web ELE

Pega este archivo al empezar un chat nuevo. Contiene todo el contexto necesario.

## Quién soy

José, profesor de español (ELE) online, principalmente en Preply. Doy clase por pantalla compartida a alumnos de 5 a 18 años y a adultos, de A0 a B2. Antes usaba PowerPoint; ahora hago cada clase como **un archivo .html interactivo** que abro y comparto en pantalla.

## El proyecto

Una **biblioteca pública y gratuita** de clases web para profesores de ELE. Sitio estático, publicado en Netlify. Cada clase es un .html autocontenido con Modo profe incluido, y cada una viene con **el prompt que la generó**, para que otros profes creen su propia versión.

Estrategia: el material base siempre gratis. Lo monetizable más adelante es formación a profesores o plantillas premium, nunca el acceso al material.

## Estado actual

- **Skill `clase-web-adolescente` (nueva):** para 14-17 años que NO preparan un examen oficial (si preparan IB/AP/DELE, sigue siendo `sesion-web-examen`). Es un tercer formato, a medio camino: menú de **retos** (no "actividades"), **XP y racha** en vez de estrellas, contrarreloj y duelo contra el profe para meter tensión sin tocar el idioma, e **insignia final** (rango + can-do) en vez de diploma de colegio. Estética oscura tipo videojuego/HUD: fondo casi negro con degradados de color, Space Grotesk + Inter + Space Mono, sin thick borders infantiles. Cero personaje-mascota. Primera clase construida con esta skill: `clases/quedamos-a-jugar-1-a-que-juegas.html`.
- **Ruta nueva `¡Quedamos a jugar!`** (A1 alto → A2, 14-17 años, deporte y tiempo libre): 5 sesiones con certificado. Hecha la sesión 1 (jugar/hacer + poder/querer). Quedan 4 huecos: hay/estar + instalaciones (2), proponer y aceptar planes (3), integración organizando un plan de finde (4), evaluación (5).
- **75 clases** publicadas (las últimas, el cierre de «Cuento lo que pasó») e indexadas, 35 de ellas con tarea en PDF.
- **Skill `clase-web-infantil`** terminada y validada (3-13 años). Probada con éxito con un alumno de 7 y una alumna de 10.
- **Skill `sesion-web-examen`** ya en uso: con ella se han hecho las sesiones 2 y 3 de la ruta Adultos desde cero (`clase-A0-me-presento`, `clase-A0-donde-esta`), cada una con su guía del profe en `.md` y su tarea en PDF. Nota pendiente original: para adolescentes/adultos con IB, AP o DELE. Referencia: las 3 sesiones de Akshat y el archivo `guia-sesion3.md`. Formato distinto: consola de sesión + guía del profesor en archivo aparte, con bifurcaciones. Sin estrellas ni certificado.
- **Pendiente:** formulario de contribuciones (Netlify Forms). Decidido posponerlo: no hay todavía comunidad que lo justifique.
- **Pendiente:** rescatar de chats antiguos unas 35 clases más (verduras, ropa y animales ya están hechas; falta tener/querer).
- **A2 infantil (nuevo):** dos clases para 9-11 años con su tarea en PDF — *La Cápsula del Sábado* (pretérito indefinido regular, A2 básico) y *El Álbum de Ulo* (imperfecto antes/ahora, A2 intermedio). Abren la ruta **Cuento lo que pasó**; la ruta ya está terminada: 5 clases + evaluación con certificado (ver «Última entrega»). Las tareas salen de `tareas/_generador-tareas-A2-ninos.py`.
- **A1 reforzado:** se han añadido cuatro clases nuevas de A1 — la ropa (*El Armario de Lola*), los animales (*La Selva de Nilo*), el verbo gustar (*El Marcador*) y la hora (*El Reloj de la Semana*). Las cuatro ya están encajadas en rutas y cerraron tres huecos.

- **Las preguntas (nuevo):** dos versiones del mismo tema, una por skill. *La Agencia · las siete preguntas* (A1-A2, 9-11) para niños, y *Preguntar sin ayudante* (A1, adultos) con su guía en `.md`, que entra como sesión 4 de «Adultos desde cero». La infantil abre la ruta larga **Ya puedo hablar**.
- **Ruta larga (nuevo):** «Ya puedo hablar» (A1, 9-12) son 12 clases + evaluación, los diez verbos que sostienen el A1. Rompe a propósito el techo de cinco sesiones de `RUTAS.md`: está montada como tres bloques de 3+1 y una evaluación final. Tiene tres sesiones hechas (2, 10 y 11) y diez por crear. Para que los huecos salgan intercalados y no al final, `rutas.json` admite ahora una clave `pos` por sesión y por hueco.

- **Tareas A1 (nuevo):** *El Marcador* (gustar) y *El Reloj de la Semana* (la hora) en formato normal, y *La Selva de Nilo* (animales) en formato infantil. Salen de `tareas/_generador-tareas-A1.py`, que incluye un reloj con agujas dibujado (`Reloj`) y las piezas del formato infantil (círculos para dibujar, unir con líneas, recuadro de dibujo) listas para reutilizar.
- **Nuevo aspecto (nuevo):** el sitio ya no es gris. Papel picado bajo la cabecera, franjas de azulejo de talavera como puente con España, colores de mercado latinoamericano, Alfa Slab One + Nunito. Cada nivel y cada ruta tienen su color. Todo vive en `indexar.py` (`CSS_SITIO` y los dos SVG), así que sobrevive a cada regeneración.
- **Monta tu propia biblioteca (nuevo):** sección al final del catálogo con el prompt completo para que otro profe replique la biblioteca. Enlazada desde la cabecera como «Haz la tuya».

- **IB ab initio (nuevo):** ruta larga **«IB Spanish ab initio · del cero al oral»**, 15 sesiones
  en 6 módulos, ordenada por calendario de examen: diagnóstico → oral parte 1 → oral partes 2 y 3 →
  simulacros → Paper 1 y Paper 2 → examen. Tiene hechas la sesión 0 (diagnóstico de 20 minutos con
  resumen copiable, sirve para cualquier alumno IB) y la sesión 1 (parte 1 del oral con contadores
  en vivo de palabras en inglés y verbos). Trece huecos por crear, todos con su tema decidido.
  Es la primera ruta con **módulos** (`bloques` en `rutas.json`) y con **material de ruta**.
- **IB ab initio · sesión 2 (nuevo):** `clases/ib-abinitio-2-hay-esta.html` («Lo que veo y dónde está»),
  con su guía `clases/guia-ib-abinitio-2.md` y su tarea `tareas/ib-abinitio-2-hay-esta.pdf`. Una regla:
  «hay presenta, está coloca», más siete palabras de sitio y el recorrido izquierda-centro-derecha-fondo.
  Estrena el **cronómetro de habla** (segundos hablando, slide 1 frente al simulacro). Las tareas en PDF de
  esta ruta salen de `tareas/_generador-tareas-ib-abinitio.py`: las siguientes sesiones se añaden ahí.
- **Material de ruta (nuevo):** carpeta `material/` con cinco PDF de la ruta IB (chuleta de los
  cinco pasos, verbos -a/-an, los cinco temas y 100 palabras, registro de progreso para el profe y
  la hoja de ruta para la familia) y su generador `_generador-material-ib.py`. Sale en una sección
  propia al final de la ruta en `rutas.html`. El contrato está en `RUTAS.md`, reglas 7 y 8.
- **Zachary (nuevo):** su carpeta tiene ahora `material/` con tres hojas (los 90 verbos del Repaso A,
  la Lista de Reparación y los dos pasados en una hoja) y una sección bilingüe «Material para
  imprimir» debajo de la rejilla de semanas. Se añaden editando `MATERIAL` en `curso.js`.

## Cómo funciona la carpeta

```
biblioteca/
├── clases/              ← una clase = un archivo .html. Esto ES la biblioteca
├── material/            ← material de ruta (PDF que se usan durante semanas) + su generador
├── index.html           ← catálogo. NO editar a mano, se genera
├── plantilla-index.html ← el diseño del catálogo y el prompt de la biblioteca. Aquí sí se edita
├── rutas.json           ← los itinerarios, cada uno con su color
└── indexar.py           ← regenera catálogo, rutas, estilo.css y los prompts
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

## Ruta nueva: «Te lo describo · del cero al A1»

Para niños de 9 a 11 años que empiezan de cero (pensada para un alumno de 10). 12 clases + evaluación en 4 módulos
(por fuera · por dentro · así soy yo · evaluación), con la regla 3 + 1 repetida tres veces. Personaje de toda la ruta: **Plim**,
un extraterrestre que cambia de forma. Hechas: el módulo «Por fuera» entero (1 *Plim cambia de forma*, 2 *Ojos azules, pelo verde*,
3 *Es alto, tiene el pelo rizado* y 4 *¿Quién es?*) y tres que ya existían y encajan
(*El Marcador* como 7, *La Fábrica de Monstruos* como 10, *El misterio del pastel* como 11). Quedan 6 huecos (5, 6, 8, 9, 12 y la evaluación).
**La guía para crear las demás está en `RUTA-te-lo-describo.md`**: mapa, colores fijos, reglas de movimiento,
mecánicas ya usadas, ficha de cada clase y el prompt para pedir la siguiente.

## Última entrega: «Cuento lo que pasó» terminada (4, 5 y evaluación)

La ruta pasa de 4 a **6 sesiones** y ya **da certificado**. Al revisarla faltaba un punto: las clases 1-3 enseñan cada pasado
por separado (indefinido regular, imperfecto de «antes», irregulares) pero nunca los dos **dentro de la misma historia**.
Sin eso la integración pedía algo no enseñado, así que se metió una clase más antes de cerrar (rompe la regla 3+1+1 a propósito: 4+1+1).

- 4 · `clase-fondo-y-accion-era-de-noche.html` · *Era de noche y… ¡PUM!* (60 min, 10 actividades). Boli dibuja en dos capas:
  🎨 el **decorado** (era, había, hacía, estaba, tenía; fichas discontinuas con -aba / -ía en blanco) y 💥 el **¡PUM!** (de repente + indefinido).
  Viñeta de dos capas, lluvia de frases, el interruptor (estaba / estuve, tenía / tuve), el director, la lupa, escucha y monta, los gemelos (memoria),
  el narrador con ruleta de sorpresas, ¿dónde estabas cuando…? y «Mi escena» (salida). Si hay 50 min, saltar la 4 y la 7.
- 5 · `clase-mi-mejor-historia.html` · *Mi mejor historia* (60 min, 8 actividades, integración). La receta de cinco partes
  (antes · decorado · ¡PUM! · problema · al final y ahora). Rueda de la ruta, historia modelo de Boli, el tren, el cuento con agujeros con
  **diagnóstico por clase**, cartas del cuentacuentos, preguntas incómodas, mi plan y **dos tomas cronometradas con rúbrica** (salida).
- 6 · `evaluacion-ruta-cuento-lo-que-paso.html` (35 min). Elegir 20 · escribir 30 · hablar 50 (6 tareas, 18 criterios). Umbral 70 y 11/18.
  Diagnóstico por clase con la actividad que hay que repetir y **certificado de ruta** distinto (morado y oro, lista de lo que sabe hacer, sin nota).
  En «escribir» las tildes no cuentan salvo en los dos regulares (hablé, llegó), con teclas de tildes en pantalla.
- Las tres se **ensamblan** con `material/serie-boli/build.py` (`fondo`, `historia`, `evaluacion` o `todas`): copia el CSS, el núcleo y la
  navegación literalmente de la clase 3; cada clase aporta `_head.html`, `.css`, `_body.html` y `.js`.
- Tareas en PDF de la 4 (código secreto ESCENA) y la 5 (código CUENTO) con `tareas/_generador-tareas-boli-4-5.py`.
- Las clases 1 y 2 tienen ahora los metadatos de ruta; la 3 dice «3 de 6» y su tarea apunta a la nueva clase 4.

## Antes: El taller de Lalo

**Ruta nueva «El taller de Lalo»** (A1, 6-8 años, pensada para un niño de 7; 45 min por clase, identidad infantil Baloo 2). Convierte la clase suelta
*El taller de caras de Lalo* en la clase 1 de una ruta de 4:
- 2 · `clase-cuerpo-lalo-mueve-los-brazos.html` · *El gimnasio de Lalo* — el cuerpo (cabeza, brazos, manos, barriga, piernas, pies) con «¡Mueve…!».
  Un niño en SVG cuyas partes se mueven (`nino()`, `.mueve(parte)`, `.pinta()` para la cara). Carrera de obstáculos, globos, memoria, baile congelado
  con música WebAudio y «Mi baile» de cuatro pasos (salida). Repaso de la clase 1 en «¿Pinta o mueve?».
- 3 · `clase-numeros-lalo-cuantos-ojos-tiene.html` · *Los monstruos de Lalo* — «Tiene + número + parte», 1-6 y la -s de muchos. Monstruos
  generados con `monstruoSVG({cabezas, ojos, brazos, piernas, color})` y una máquina de − / +. Dibujo a ciegas (ganar hablando), monstruos que
  se escapan, el dado loco (de pie, repaso de la clase 2) y «Mi monstruo» (salida).
- Hueco: 4 · *El monstruo de colores* (integración).
Las dos se montan con `material/serie-lalo/build.py cfg2.json / cfg3.json` (CSS y núcleo copiados de la clase 1 + navegación común).
Tareas en PDF de formato infantil (4 páginas, con el niño y los monstruos dibujados en el propio PDF) con `tareas/_generador-tareas-lalo.py`,
que reutiliza las piezas de `_generador-tareas-A1.py`.

## Antes: Cuento lo que pasó · 3

**Cuento lo que pasó · 3 · Un día me pasó algo** (`clase-pasado-irregular-un-dia-me-paso-algo.html`, A2, 9-11, **75 min, 12 actividades**;
el Plan dice cuáles saltar si hay 50). El indefinido irregular en yo y él/ella: fui / fue, hice / hizo, tuve / tuvo, estuve / estuvo, dije / dijo.
Personaje nuevo: **Boli**, un lápiz en SVG que dibuja viñetas de cómic (el marco se traza solo con `stroke-dashoffset`). Cada verbo tiene su color
y la última letra sale en blanco (la pista de la persona). Sistema extra: la racha 🔥, solo en «Caza la trampa». Repasa los regulares de
*La Cápsula del Sábado* y el imperfecto de *El Álbum de Ulo* (torre del pasado, pesca). Archivo único escrito a mano (no usa armazón).
Tarea en PDF de 5 páginas con `tareas/_generador-tarea-un-dia-me-paso-algo.py`, que reutiliza las piezas de `_generador-tareas-A2-ninos.py`
(código secreto VIÑETA, tira de cuatro viñetas para dibujar su anécdota). Queda en la ruta un hueco: la 4, *Mi mejor historia* (juntar los dos tiempos).

## Antes: Plim · ¿Qué tiempo hace?

**Plim · ¿Qué tiempo hace?** (`clase-clima-plim-que-tiempo-hace.html`, serie Plim, **suelta**: no está en ninguna ruta). A1, 9-11, **75 min, 12 actividades**
(el Plan dice cuáles saltar si hay 60). HACE sol / calor / frío / viento · ESTÁ nublado · HAY tormenta / niebla / un arcoíris · LLUEVE / NIEVA solos,
cada verbo con su color fijo. Escena animada del tiempo hecha en CSS (`escena()` en `material/serie-plim/clima.js`: lluvia, nieve, viento, rayos,
niebla, arcoíris, termómetro), sonidos del tiempo con WebAudio sin archivos (`suena()`), mandos para construir el cielo (`mandosClima()`), y
ciudades con su tiempo más o menos real (`CLIMA_C`: en La Habana no nieva). Datos de verdad en «Récords del tiempo» (Catatumbo, Atacama, estaciones al revés en el sur).
Se monta con `material/serie-plim/build.py cfgclima.json`. Sin tarea en PDF todavía. Si se mete en una ruta, encaja después de «Te lo describo» 4.

## Antes: Plim 3 y 4

**Plim, clases 3 y 4** (ruta «Te lo describo», 9-11, A1, **75 min y 12 actividades** cada una; el Plan dice qué dos saltar si hay 60):
- 3 · `clase-describir-plim-es-alto-tiene-el-pelo-rizado.html` — *es* frente a *tiene* con personas de verdad (Plim hace un cásting).
  Salida: dos personas de su vida, tres frases cada una. Fotos opcionales en `clases/fotos/clase-describir-plim-es-alto-tiene-el-pelo-rizado/`
  (`persona1.jpg`, `persona2.jpg`) o elegidas en el momento tocando el recuadro.
- 4 · `clase-describir-plim-quien-es.html` — integración de 1-3, ninguna gramática nueva: Adivina quién de ida y vuelta con un tablero de
  12 sospechosos (fijo durante la clase, sin dos iguales). Salida: cinco pistas sin ayuda.

Se **ensamblan con un script**: `material/serie-plim/build.py cfg3.json` (o `cfg4.json`). Copia el CSS y el núcleo JS de la clase 1 desde `clases/`,
los ayudantes de color de la clase 2 (`a_body.html`, `a_js.js`) y añade el motor de personas (`personas.js/.css`), la navegación común (`nav.js`,
`shell_body.html`) y las actividades de cada clase (`plim3.js`, `plim4.js`). Una clase nueva de Plim = un `.js` de actividades, una cabecera con META y un `cfg`.
Todavía sin tarea en PDF.

## Antes: la serie Coco

**Serie y ruta nueva «La Expedición de Coco»** (A1 alto → A2, 9-11 años, pensada para una alumna de 10). Tres clases hechas y dos huecos:
- 1 · `clase-comparar-la-expedicion-de-coco.html` (60 min) — más… que y el más… del mundo.
- 2 · `clase-comparar-2-los-premios-de-la-selva.html` (**75 min, 12 actividades**) — mejor, peor, mayor, menor. Coco presenta una gala de premios.
- 3 · `clase-comparar-3-empate-en-la-selva.html` (**75 min, 12 actividades**) — tan… como y menos… que. Coco compite contra su primo Chiqui.
- Huecos: 4 «El gran informe de la expedición» (integración) y 5 (evaluación).

Las clases 2 y 3 se **ensamblan con un script**: `material/serie-coco/` guarda el armazón común (`shell.html`, `core.js` con N actividades,
`pinta()` configurable y el marcador contra el profe), los ficheros de cada clase (`premios.*`, `olimpiadas.*`, `cfg_*.json`) y `build.py`,
que copia el CSS de la clase 1 para que la serie se vea igual. Una clase nueva de la serie = un `.js`, un `.css` y un `.json`.
Cada clase dura 75 min pero el Plan de clase dice qué dos actividades saltar si hay 60. Todo lo jugable sale al azar.
Tareas en PDF de 6 páginas con `tareas/_generador-tareas-coco-2-3.py` (códigos secretos CHIGUIRE y OLIMPICO).

## Antes de la serie Coco (más antiguo)

`clases/clase-conectores-primero-luego-al-final.html` · *Primero, luego, al final* (ruta **Contando mi semana**, clase 3 de 5, A2, 11-13, 50 min).
Mateo, el reportero de las clases 1 y 2, tiene noticias desordenadas. Punto de lengua único: cinco conectores con sitio fijo
(primero abre · luego / después / más tarde en medio · al final cierra), cada uno con su color. Copia literal del CSS de la clase 2
(se ensambla con un script). Reaparición forzada: todo en pretérito con los rebeldes de la clase 2 en sus colores; los dados obligan a él/ella.
Material real: las seis frases del deber de la clase 2 se ordenan en la actividad 4. Sistema extra: el contador de conectores
(luces que enciende el profe) en los dados y en la crónica final, que genera una portada de periódico para el certificado.
**Variación:** en la 1 el alumno elige entre tres finales, y las historias, huecos, dados, testigos y textos salen al azar de bancos más grandes.
Tarea en PDF de 6 páginas (`tareas/_generador-tarea-conectores-primero-luego.py`), código secreto NOTICIAS, reto de voz de 45 s = ensayo de la clase 4.
En la ruta queda un hueco: la 4 (*Mi fin de semana*, integración).
La clase 2 (*Lo que de verdad pasó*) ya tiene su tarea en PDF (`tareas/_generador-tarea-preterito-irregular.py`, código secreto REBELDES); su ejercicio 6 es el deber de seis frases que usa la clase 3.

## Clases añadidas antes

### Pareja: mismo tema, dos edades

- `clases/clase-colores-plim-ojos-azules-pelo-verde.html` · *Ojos azules, pelo verde* · ruta **Te lo describo**, clase 2 de 13 (A1, 9-11, 55 min).
  Plim ha perdido sus colores y el alumno se los devuelve. Punto de lengua: la concordancia del color (rojo / roja / rojos / rojas) y el
  descubrimiento «los que terminan en -o cambian; azul, verde, rosa y naranja no». El CSS, el SVG de Plim y el sonido se copian **literalmente**
  de la clase 1 (se ensamblan con un script), y encima va `pintable()`. Reaparición forzada de la clase 1 en la tragaperras (color + tamaño).
  Sistema extra: tres en raya contra el profe. Todo lo jugable se genera al azar: **cada vez que se abre, la clase es distinta**.
- `clases/clase-cara-lalo-pinta-la-nariz.html` · *El taller de caras de Lalo* (A1, 6-8, 45 min, suelta). Mismo tema para un niño de 7, pero otra
  clase: seis partes de la cara dentro de la orden «Pinta + parte + de + color», que esquiva la concordancia (con «de» el color no cambia).
  Personaje nuevo: Lalo, un camaleón SVG que cambia de color (`lalo()`, `.color()`, `.accion('lengua-fuera')`). Identidad infantil (Baloo 2).
  Juego de movimiento: la lengua de Lalo atrapa bichos de colores. También aleatoria en cada apertura.

## Última clase añadida (anterior)

`clases/clase-comparar-la-expedicion-de-coco.html` · *La Expedición de Coco · Los récords de Latinoamérica* (suelta, sin ruta todavía).
A2 (A1 alto → A2), 9-11 años (pensada para una alumna de 10), 60 min. Punto de lengua único: MÁS en sus dos sitios,
«A es más + adjetivo + que B» y «el / la más + adjetivo + del mundo». Siete adjetivos con color fijo (alto, grande, pequeño,
pesado, rápido, lento, largo). Personaje nuevo: **Coco**, un chigüire explorador en SVG (`cocoSVG()`, clases `salta`, `camina`, `triste`).
Tema de contenido real: ocho récords de Latinoamérica (Salto Ángel, Amazonas, zunzuncito, anaconda, chigüire, perezoso, Aconcagua, jaguar).
9 actividades que se cierran solas + plan de clase + certificado con candado. Sistema extra: el reloj (solo en «¿Verdad o mentira?").
Estrena el **laboratorio de código**: la alumna programa la frase con bloques, pulsa ▶ EJECUTAR y la frase se convierte en animación
(carrera, columnas, balanza, tiras, tamaño); la consola dice el «bug» si usa «de» o la concordancia mala. Estrena también el **lienzo de dibujo**:
inventa un animal récord, lo describe hablando y el dibujo sale en el certificado. Ganar hablando: ruleta del debate (alterna «contestas tú» /
«pregunta al profe») y la entrevista de Coco.
Tarea en PDF de 6 páginas (`tareas/_generador-tarea-comparar-coco.py`), código secreto PEREZOSO.
Gancho abierto: mejor, peor, mayor y menor (los rebeldes de la comparación), o menos… que / tan… como.

## Penúltima clase añadida

`clases/clase-cuerpo-plim-cambia-de-forma.html` · *Plim cambia de forma* (ruta **Te lo describo**, clase 1 de 13).
A0, 9-11 años, 50 min. Diez partes del cuerpo + grande / pequeño / largo / corto con «tiene».
Plim es un SVG cuyas partes se transforman con rebote (`crearPlim()`, `aplica()`): las clases siguientes lo copian tal cual.
9 juegos con mucho movimiento (burbujas que suben, Plim dice de pie, reloj solo en «¿Sí o no?») y dos de ganar hablando
donde el alumno dicta y el profe pulsa (La máquina, Tu monstruo). El certificado dibuja el monstruo del alumno.
La concordancia se escribe bien en pantalla pero no se corrige: es la clase 2.

También entró `clases/clase-yo-tu-el-misterio-del-pastel.html` (*La Casa de Bubú · El misterio del pastel*, versión de 10 años).

## Clase anterior


`clases/clase-preterito-irregular-lo-que-de-verdad-paso.html` · *Lo que de verdad pasó* (ruta **Contando mi semana**, clase 2 de 5).
A2, 11-13 años, 50 min. Punto de lengua único: los seis irregulares frecuentes del pretérito
(ir/ser, hacer, tener, estar, decir, ver). El descubrimiento de la clase: los regulares de la clase 1
llevan tilde en yo y él/ella (jugó), los rebeldes nunca (fue, hizo, vio), y casi todos hacen yo -e / él -o.
Formato menú con 9 actividades que se cierran solas (⭐ x / 9) y certificado con candado.
Personaje: Mateo, el reportero de la clase 1, que habla en un bocadillo.
Reaparición forzada de la clase 1: actividad 1 (repaso regular) y actividad 4 (¿lleva tilde?), que no se gana sin la clase 1.
Sistema extra: el reloj (solo en la carrera). Ganar hablando: ruleta «Rueda de prensa» y «¿El profe miente?»
(el alumno pregunta en tú y lo cuenta en él/ella; el profe miente en una respuesta).
El deber son seis frases del fin de semana, una por rebelde: son el material de la clase 3 (conectores).
Tarea en PDF añadida después. En la ruta quedaban dos huecos: la 3 (*Primero, luego, al final*) y la 4 (*Mi fin de semana*).
