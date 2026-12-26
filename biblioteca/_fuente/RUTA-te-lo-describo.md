# Ruta «Te lo describo · del cero al A1» · guía para crear las clases

Niños de 9 a 11 años que empiezan de cero. 12 clases + evaluación, en 4 módulos.
Pensada para un alumno de 10 años: él habla y el profe maneja la pantalla.

Esta guía es el contrato de la ruta. Antes de pedir una clase nueva, pega este archivo (o la
sección de la clase que toca) en el chat junto con el prompt del final.

---

## 1 · El objetivo

> Al terminar, describe cómo es una persona, un animal o un monstruo (por fuera y por dentro),
> habla de su familia y de lo que le gusta, puede y quiere, y se presenta un minuto respondiendo preguntas.

El certificado de ruta dice:

- Nombra las partes del cuerpo y dice cómo son: grande, pequeño, largo, corto y los colores.
- Hace concordar el adjetivo: el pelo negro, la nariz roja, los ojos azules.
- Describe a una persona con *es* (alto, simpático) y *tiene* (el pelo largo).
- Habla de sí mismo y pregunta al otro con soy / eres / es y tengo / tienes / tiene.
- Presenta a su familia y a su mejor amigo y dice lo que le gusta, puede y quiere.
- Se presenta un minuto seguido y responde a cinco preguntas sin pasarse al inglés.

---

## 2 · El mapa

| # | Módulo | Clase | Punto de lengua | Estado |
|---|---|---|---|---|
| 1 | 🧍 Por fuera | **Plim cambia de forma** | partes del cuerpo + grande / pequeño / largo / corto | ✅ hecha |
| 2 | 🧍 Por fuera | **Ojos azules, pelo verde** | colores + concordancia -o / -a / -os / -as | ✅ hecha |
| 3 | 🧍 Por fuera | **Es alto, tiene el pelo rizado** | *es* frente a *tiene* para describir personas | ✅ hecha (75 min) |
| 4 | 🧍 Por fuera | **¿Quién es?** | **integración 1-3**, nada nuevo | ✅ hecha (75 min) |
| 5 | 💛 Por dentro | Simpático y valiente | adjetivos de carácter + muy / un poco / no | por crear |
| 6 | 💛 Por dentro | Soy, eres, es | yo / tú / él con ser y tener | por crear |
| 7 | 💛 Por dentro | El Marcador | me gusta / me gustan | ✅ ya existe |
| 8 | 💛 Por dentro | Mi mejor amigo | **integración 5-7**, nada nuevo | por crear |
| 9 | 🎤 Así soy yo | Mi familia | la familia + mi / tu / su | por crear |
| 10 | 🎤 Así soy yo | La Fábrica de Monstruos | tener, poder, hacer en yo / tú / él | ✅ ya existe |
| 11 | 🎤 Así soy yo | El misterio del pastel | querer, comer, beber, tener; preguntar con tú | ✅ ya existe |
| 12 | 🎤 Así soy yo | Así soy yo | **integración de toda la ruta** | por crear |
| 13 | 🏆 Evaluación | Evaluación y certificado | nada nuevo | por crear |

Es la regla 3 + 1 de `RUTAS.md` repetida tres veces: tres clases con algo nuevo y una de integración
por módulo. Las de integración (4, 8 y 12) **no se saltan**.

Orden de creación recomendado: el módulo «Por fuera» (1-4) ya está completo. Siguen 5, 6, 8, 9, 12 y la evaluación.

---

## 3 · Lo que comparten todas las clases de la ruta

**Skill:** `clase-web-infantil`, identidad **junior** (10-13). El alumno tiene 10 años: nada de dibujos de bebé, sí mucho movimiento.

**Plim.** Extraterrestre lila con pelo amarillo, el personaje de toda la ruta. Habla en primera persona en un bocadillo,
con voz de navegador algo aguda (`pitch 1.45`). Su SVG y la función `crearPlim()` están en la clase 1: **se copian tal cual**
a las clases siguientes, para que Plim sea siempre el mismo. En la clase 2 se le añade color (`set` → `pinta`), en la 3
puede tener gafas, barba o el pelo rizado, en la 9 aparece su familia (Plim con otros colores de tronco, como en «Los primos»).

**Pero el contenido, con su referente real.** Plim acompaña; a partir de la clase 3 se describe a **personas de verdad**
(la familia del alumno, sus futbolistas o youtubers). Plim no sustituye a la familia.

**Aspecto.** El de la clase 1: espacio de noche con estrellas que brillan, planetas que flotan y estrellas fugaces;
tarjetas blancas con borde grueso `#1D2A35` y sombra dura; Fredoka + Nunito + Space Mono.

**Colores fijos.** Cada palabra conserva su color en toda la ruta:

| Palabra | Color | Palabra | Color |
|---|---|---|---|
| la cabeza | `#9B6BFF` | el pelo | `#FFD23F` |
| los ojos | `#3EA0FF` | los brazos | `#2EC4B6` |
| la nariz | `#FF9F1C` | las manos | `#7ED957` |
| la boca | `#FF5A5F` | las piernas | `#4D7CFE` |
| las orejas | `#FF6FB5` | los pies | `#FF7A45` |

En la clase 2 la **terminación del adjetivo** gana un color propio (por ejemplo, -o azul, -a rosa, -s con un borde), y ese color se mantiene hasta el final.

**Movimiento: la regla de esta ruta.** Un niño de 10 años sin atención necesita que algo se mueva en cada pantalla:

- Plim flota y parpadea siempre; las partes **se transforman con rebote** al cambiar (`cubic-bezier(.34,1.7,.5,1)`).
- Cada acierto: sonido (WebAudio), confeti de emojis y una palabra gigante («¡Crack!»).
- Al menos **un juego con movimiento real** por clase: burbujas que suben, cosas que caen, una ruleta, una carrera.
- Al menos **un momento de pie**, con el cuerpo de verdad («Plim dice»).
- Todo respeta `prefers-reduced-motion`.

**El reparto de papeles.** El profe maneja la pantalla y **el alumno habla**. Por eso cada clase tiene al menos dos juegos de
«ganar hablando», donde el alumno dicta y el profe pulsa («La máquina», «Tu monstruo»). Es lo que hace que la clase la disfruten los dos.

**Formato fijo.** Menú de 9 juegos, ⭐ x / 9, cada juego con un número fijo de rondas que se cierra solo, certificado con
candado (con botón de profe para abrirlo antes), Plan de clase, Modo profe con guion entrecomillado y criterio concreto,
botón English, nombre del alumno al empezar. Nunca `localStorage`.

**Un solo sistema extra por clase.** En la 1 es el reloj (solo en «¿Sí o no?»). Si la 2 lleva marcador contra el profe, no lleva reloj.

---

## 4 · Mecánicas ya usadas (no repetir en la siguiente)

Clase 1: tocar el alienígena · escucha y toca · Plim cambia de forma · burbujas que suben · ¿sí o no? contra el reloj ·
los primos de Plim · la máquina (el alumno manda, el profe pulsa) · Plim dice · crea y presenta tu monstruo.

Clase 2: botes de pintura · clasificar en dos cajas (cambia / no cambia) · lluvia de palabras que caen · pintar a Plim al dictado ·
tragaperras de frases · tres en raya contra el profe (sistema extra: marcador) · memoria de parejas · el espejo (personas de verdad) ·
crea y presenta tu monstruo de colores. Plim ahora se pinta: `pintable(pl)` añade `pl.pinta(parte, color)` sobre el SVG de la clase 1.
Terminaciones con color fijo desde aquí: -o azul `#3EA0FF`, -a rosa `#FF4FA3`, -s con borde, «no cambia» subrayado de puntos.

Clase 3 (75 min, 12 juegos): el cásting de actores · imanes ES / TIENE (de pie) · ¿quién es? de oído · la máquina de personas (el alumno dicta) ·
detector de errores contra el reloj (sistema extra: reloj) · frase en piezas con trampas · mi gente de verdad (fotos) · ídolo secreto ·
Plim se disfraza (gafas, barba, pelo rizado) · ruleta de personajes · entrevista · cartel de se busca.

Clase 4 (75 min, 12 juegos, integración): repaso relámpago de tres opciones · tablero de doce sospechosos · Adivina quién con tarjetas que se tumban
(Plim responde solo) · rueda de reconocimiento de memoria (de pie) · los gemelos (tres diferencias) · retrato robot al oído (ahora el alumno maneja la máquina) ·
el duelo de ida y vuelta (sistema extra: marcador) · cinco pistas · Plim y sus dobles · el famoso misterioso · pregunta y responde · tu carta para el tablero.

**Motor de personas (clases 3 y 4):** `material/serie-plim/personas.js` dibuja personas en SVG a partir de sus rasgos (`personaSVG`),
escribe su descripción con ES morado `#7C3AED` y TIENE naranja `#EA580C` (`describe`), calcula las pistas mínimas que distinguen a alguien
(`pistasUnicas`) y trae la máquina para construir personas (`maquinaPersona`). `build.py` monta cada clase con el CSS y el núcleo de la clase 1
y los ayudantes de color de la clase 2. Para la clase 5 basta añadir los adjetivos de carácter a `RASGOS` (no se dibujan: van en una tarjeta).

Se pueden **reutilizar** en toda la ruta: *la máquina* y *crea y presenta*, porque son el motor de «ganar hablando». El resto, no en la clase siguiente.

Banco para las próximas: pintar a Plim (cubo de pintura) · ruleta · memoria de parejas · carrera contra el profe ·
lluvia de palabras que caen · tres en raya contra el profe · detector de mentiras · foto que se revela poco a poco ·
Adivina quién con tarjetas que se tumban · tragaperras de frases · patata caliente · dibujo a ciegas (el alumno dicta, el profe dibuja).

---

## 5 · Clase por clase

### Clase 2 · Ojos azules, pelo verde

- **Objetivo (can-do):** describe a Plim y a su monstruo con colores, haciendo concordar el adjetivo: *el pelo verde, la nariz roja, los ojos azules, las orejas negras*.
- **Punto de lengua:** la concordancia del adjetivo (género y número). Colores: rojo, azul, verde, amarillo, negro, blanco, rosa, naranja.
- **Ojo:** azul, verde, rosa y naranja no cambian de -o / -a. Es el descubrimiento de la clase: «unos cambian, otros no».
- **Requisitos:** clase 1 (partes del cuerpo y *tiene*).
- **Salida:** describe un monstruo con cuatro rasgos de color y tamaño sin errores de concordancia en las terminaciones -o / -a.
- **Reaparición forzada:** un juego que no se gane sin los adjetivos de la clase 1 («tiene las orejas **grandes** y **rojas**»).
- **Mecánica estrella:** pintar a Plim. El alumno dicta («el pelo verde») y el profe pinta.
- **Deber de la clase 1:** el alumno trae su monstruo dibujado. Se abre la clase coloreándolo con él.

### Clase 3 · Es alto, tiene el pelo rizado

- **Objetivo:** describe a una persona real con *es* (alto, bajo, fuerte, joven, mayor) y *tiene* (el pelo rizado / liso / largo / corto, gafas, barba, los ojos marrones).
- **Punto de lengua:** *es* + adjetivo de la persona entera / *tiene* + parte del cuerpo.
- **Requisitos:** clases 1 y 2.
- **Salida:** describe a dos personas de su vida en tres frases cada una, sin decir «es el pelo largo» ni «tiene alto».
- **Referente real:** fotos de su familia o de sus ídolos. La clase lleva carpeta `fotos/` con LEEME (ver `LEEME.md`): sin fotos, salen dibujos.
- **Reaparición forzada:** un juego que exija la concordancia de la 2 y los adjetivos de la 1.
- **Mecánica sugerida:** semáforo de dos cajas «ES / TIENE»; lluvia de palabras.

### Clase 4 · ¿Quién es? (integración)

- **Ninguna gramática nueva.** Un «Adivina quién» de ida y vuelta: 12 personajes (personas reales y monstruos).
- Primero describe el profe y el alumno tumba tarjetas. Después **describe el alumno** y adivina el profe.
- **Salida:** describe a un personaje con cinco rasgos (es + tiene + color + tamaño) para que el profe lo adivine.
- Plan: 60 % del tiempo es el alumno hablando.

### Clase 5 · Simpático y valiente

- **Objetivo:** dice cómo es alguien por dentro con *es* + adjetivo de carácter y lo matiza con *muy / un poco / no es*.
- **Adjetivos (8):** simpático, divertido, tímido, valiente, perezoso, inteligente, serio, nervioso.
- **Requisitos:** concordancia (clase 2), *es* (clase 3).
- **Salida:** describe el carácter de tres personas con muy / un poco / no.
- **Referente real:** Plim pone caras y gestos (tímido se esconde, valiente saca pecho). Animaciones del SVG.
- **Mecánica sugerida:** termómetro de «muy / un poco / no» que se rellena; detector de mentiras.

### Clase 6 · Soy, eres, es

- **Objetivo:** se describe a sí mismo y pregunta al otro: *Yo soy alto. ¿Tú eres tímido? Yo tengo el pelo corto. ¿Tienes gafas?*
- **Punto de lengua:** las tres personas de ser y tener. Nada más.
- **Requisitos:** clases 1 a 5.
- **Salida:** hace cinco preguntas con *eres / tienes* y contesta en *soy / tengo*.
- **Mecánica sugerida:** entrevista a Plim (Plim responde con voz); tres en raya contra el profe; «¿quién habla?» con burbujas de yo / tú / él (colores: yo amarillo, tú turquesa, él rosa, como en El misterio del pastel).

### Clase 7 · El Marcador (ya existe)

`clases/clase-me-gusta-el-marcador.html`. Se usa tal cual. Antes de abrirla, dos minutos para enlazar con la ruta:
"Plim es simpático porque le gusta jugar. ¿Y a ti qué te gusta?".

### Clase 8 · Mi mejor amigo (integración)

- **Ninguna gramática nueva.** Una sola producción: presenta a su mejor amigo (o a un personaje que le encante): cómo es por fuera, por dentro, qué le gusta.
- Después responde a tres preguntas del profe.
- **Salida:** 45 segundos seguidos sobre su amigo + tres respuestas.
- Mecánica: ficha de «expediente» que se va rellenando según habla; el profe pulsa cada dato dicho.

### Clase 9 · Mi familia

- **Objetivo:** presenta a su familia con *mi / mis* y pregunta por la del otro con *tu / tus*: *Mi madre es simpática, tiene el pelo largo. ¿Tu hermano es alto?*
- **Vocabulario:** padre, madre, hermano/a, abuelo/a, tío/a, primo/a, perro/gato.
- **Requisitos:** clases 1 a 8.
- **Salida:** describe a tres personas de su familia con un rasgo físico y uno de carácter cada una.
- **Referente real:** personas, no Plims (la familia de Plim puede aparecer al principio como modelo). Carpeta `fotos/` para fotos de su familia.

### Clase 10 · La Fábrica de Monstruos (ya existe)

`clases/la-fabrica-de-monstruos.html`. Encaja de lleno: vuelven los monstruos y el cuerpo de la clase 1.

### Clase 11 · El misterio del pastel (ya existe)

`clases/clase-yo-tu-el-misterio-del-pastel.html`. Es el entrenamiento directo de la clase 12: preguntar con tú y contestar con yo.

### Clase 12 · Así soy yo (integración final)

- **Ninguna gramática nueva.** El alumno prepara y dice una presentación de **un minuto**: cómo soy por fuera, cómo soy por dentro, mi familia, lo que me gusta, lo que puedo hacer, lo que quiero.
- Después, el profe le hace **cinco preguntas** que obligan a usar toda la ruta.
- Cronómetro de habla (segundos hablando) como en la ruta IB.
- **Salida:** un minuto seguido y cinco respuestas sin pasarse al inglés.

### Clase 13 · Evaluación y certificado

Igual que `evaluacion-ruta-contando-mi-semana.html` en estructura (regla 5 de `RUTAS.md`):
reconocer 20 %, escribir 30 %, **hablar 50 %**; umbral 70 puntos y 11 de 18 criterios hablados.
Cada ítem etiquetado con su clase de origen para que el diagnóstico diga qué clase repetir.
La parte hablada: describir una foto, describir a Plim, presentarse y responder.

---

## 6 · Lo que falta además de las clases (regla 8)

Una ruta de 13 sesiones debería tener material para imprimir:

| Para | Qué | Estado |
|---|---|---|
| Alumno | Chuleta «Te lo describo»: el cuerpo con colores, es / tiene, los adjetivos | por hacer |
| Profesor | Registro de progreso: las 13 clases con su criterio de salida | por hacer |
| Familia | Hoja de ruta en español e inglés | por hacer |

Se generan con un script en `material/`, como los de la ruta IB.

---

## 7 · El prompt para pedir la siguiente clase

```
Usa la skill clase-web-infantil. Haz la clase N de la ruta «Te lo describo» (lee RUTA-te-lo-describo.md, sección 5, clase N).
Alumno: niño de 10 años, empezó de cero, lengua materna [inglés]. Le gusta: [3-5 intereses].
Copia de la clase 1 (clases/clase-cuerpo-plim-cambia-de-forma.html) el SVG de Plim, crearPlim(), los colores y el aspecto.
Mucho movimiento: algo se mueve en cada pantalla. Yo manejo la pantalla y él me dice las cosas:
al menos dos juegos donde él dicta y yo pulso. No repitas las mecánicas de la clase anterior.
Métela en la biblioteca: bloque META con ruta, orden, requisitos y salida, sustituye el hueco en rutas.json y ejecuta indexar.py.
```
