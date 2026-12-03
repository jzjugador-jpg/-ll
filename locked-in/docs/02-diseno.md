# 02 · Investigación y diseño: «LOCKED IN»

## A. Investigación aplicada

### A1. Integración narrativa: el idioma como mecánica

| Referencia | Qué hace | Principio que saco |
|---|---|---|
| *Lifeline* (3 Minute Games, 2015) | Taylor, astronauta, te escribe en tiempo real y solo hace lo que tú le dices | **El jugador es la voz que guía.** La relación nace de la dependencia: no puede salir sin ti |
| *Simulacra* (Kaigan, 2017) | Todo pasa dentro de un móvil encontrado: chats, vídeos, notificaciones | **Interfaz diegética total** (Fagerholt y Lorentzon, 2009): la UI existe en el mundo, así que no hay menús de juego |
| *Her Story* (Barlow, 2015) | Clips de vídeo de archivo que tú buscas | **El clip como prueba, no como lección.** Una grabación se mira porque guarda información que necesitas |
| *Event[0]* (Ocelot Society, 2016) | Hablas por teclado con la IA de una nave; lo que escribes cambia lo que hace | **Escribir ES actuar**, con respuestas literales y graciosas a lo inesperado |
| *Heaven's Vault* / *Chants of Sennaar* | El idioma se deduce por el contexto y su uso | **Contexto antes que traducción.** Se ve la palabra junto a su referente y se usa al momento |

**5 principios aplicados a cada pantalla:**
1. **Necesidad antes que palabra.** Primero hay un problema visible (oscuridad, puerta, pasos) y después el verbo.
2. **Fuente en el mundo.** Toda palabra nueva se ve u oye en un cartel, una nota, el chat o una cámara **antes** de pedirla.
3. **Respuesta literal.** El sistema hace exactamente lo que se dice, aunque sea absurdo (los gags). Esto evita la *disonancia ludonarrativa* (Hocking, 2007).
4. **Interfaz diegética.** La entrada del alumno es un mensaje de moderador en el chat del stream. Las ayudas son mensajes de otros viewers y la batería es el temporizador.
5. **Consecuencia como *feedback*.** No hay ✔ ni ❌: la puerta se abre, el chat explota o Jules hace algo absurdo.

### A2. Adquisición de L2 aplicada al guion

| Principio | Fuente | Dónde se aplica |
|---|---|---|
| Input comprensible antes de producir | Krashen (1982), *Principles and Practice in SLA* | Cada verbo se ve en una fuente del mundo y en un clip donde R. hace la acción antes del turno |
| TPR: lenguaje unido a acción física | Asher (1969), *The Total Physical Response Approach* | Aquí la acción la ejecuta Jules: el alumno da la orden y ve el movimiento completo con anticipación e impacto |
| Repetición espaciada dentro de la sesión | Cepeda et al. (2006), *Psychological Bulletin* 132(3) | Cada verbo se produce 3 veces con intervalos crecientes: exploración, reciclaje y persecución/final |
| *Pushed output* | Swain (1985), hipótesis del *output* | Escalera de la frase y `E`: palabra → + objeto → + extra → + *because/so* |
| Atención a la forma en contexto | Long (1991), *focus on form* | La escalera de ayuda pasa de pista a gesto (clip) y luego a modelo, sin metalenguaje |

### A3. Gen Z y formato livestream

- **Convenciones que se reconocen al instante:** píldora 🔴 LIVE, contador de viewers que sube con el drama, chat lateral con nombres en colores, mensajes fijados del moderador, notificaciones del móvil y batería.
- **Captions estilo TikTok:** palabra por palabra, con la palabra clave resaltada y un pequeño «pop» de escala. Las usan Twitch, TikTok Live y los editores de CapCut.
- **Humor del chat:** 💀, 😭, «W», «L», «she's so real for that», «not the…», «chat we're cooked», «💀💀💀». Ironía, poco entusiasmo forzado y nada de exclamaciones de profe.
- **Qué se percibe como cringe o infantil:** mascotas, estrellas y medallas, voz de cuento, aplausos, emojis como ilustración, felicitaciones explícitas, colores primarios saturados y personajes que se dirigen al alumno como a un niño. Aquí se evita todo eso: el refuerzo es social (el chat) y narrativo (la consecuencia).
- **Ritmo:** cortes rápidos (cada 3-6 s cambia algo en pantalla) y tensión con contador (batería y persianas). Nunca más de 20 s sin que el alumno actúe.

### A4. Herramientas de clips: decisión

| | HyperFrames (HeyGen) | Remotion | SVG + GSAP en vivo |
|---|---|---|---|
| Formato fuente | HTML + GSAP | React | HTML/SVG + GSAP |
| Incrustable vivo en la demo | **Sí** (es el mismo HTML) | No (habría que exportar a vídeo o empaquetar React) | Sí |
| Exportar MP4 | `npx hyperframes render` | `npx remotion render` | No (habría que capturar a mano) |
| Licencia | Apache-2.0 | Licencia de empresa a partir de cierto tamaño | — |
| Peso | El del SVG + JS | Vídeo (MB) | El del SVG + JS |

**Decisión: HyperFrames como formato y GSAP como motor (opción A).** Cada clip es una composición de HyperFrames (`data-composition-id`, timeline GSAP en pausa registrado en `window.__timelines`), así que `npx hyperframes render clips/push.html -o push.mp4` funciona. **El mismo código del clip** (`src/clips.js` + `src/rig.js`) se incrusta vivo en la demo, en bucle, dentro de los monitores de la conserjería. GSAP 3.15.1 va incrustado en el HTML (sin CDN), con licencia gratuita también para uso comercial desde 2025. Comprobado: `hyperframes@0.10.10` está en npm con licencia Apache-2.0.

### A5. Voz: Web Speech API

| | Chrome (escritorio) | Edge | Safari (macOS/iOS) | Firefox |
|---|---|---|---|---|
| TTS (`speechSynthesis`) | Sí; voces «Google US English» en red y voces del sistema | Sí; voces neuronales «Microsoft … Online (Natural)», las mejores gratis | Sí; voces del sistema (Samantha, Ava…), necesita un gesto del usuario para empezar | Sí (voces del sistema) |
| Reconocimiento (`SpeechRecognition`) | Sí, `webkitSpeechRecognition`; manda el audio a servidores de Google, necesita conexión | Sí (servicio de Microsoft) | Sí desde 14.1 (Siri; en iOS con permisos) | **No** |
| Límites conocidos | Corta utterances largos (unos 15 s) y `onboundary` no funciona con las voces de red | Bien | La primera voz puede tardar en cargar (`voiceschanged`) | — |

**Consecuencias de diseño:** las líneas de Jules son cortas (≤ 12 palabras en A1). Los captions se sincronizan con `onboundary` cuando existe y si no con una estimación por palabras. El reconocimiento **solo propone**: escribe la transcripción en el chat y el profe confirma o corrige con 1-4. Si no hay reconocimiento (Firefox), el botón de micro se oculta y queda el chat o el juicio del profe. El hueco para OpenAI (`gpt-4o-mini-tts`) o ElevenLabs guarda la clave solo en memoria (variable JS) y se pierde al recargar.

Fuentes: MDN *Web Speech API* (developer.mozilla.org/docs/Web/API/Web_Speech_API) y Can I use *speech-recognition* / *speech-synthesis*.

---

## B. Concepto final

Se mantiene **«LOCKED IN»** tal como lo propone el brief, con cuatro mejoras justificadas:

1. **R. se llama Ravi** y la amenaza física es **un robot de limpieza nocturno con sirena** (el «modo cierre» de la biblioteca). Así hay obstáculos para la persecución sin violencia, y Ravi puede ser víctima, no monstruo. El giro: *los dos se escondían el uno del otro*.
2. **El teléfono sale tres veces con sentido:** Mia llama, la llamada se corta por falta de cobertura (mundo, no alumno) → 4400 funciona → Mia al final.
3. **Plano doble del stream:** *selfie* (cara de Jules en primer plano para el drama y la charla) y *plano abierto* (deja el móvil apoyado y se ve su cuerpo entero haciendo la acción). Es exactamente lo que hacen los streamers IRL y nos da acciones de cuerpo entero (TPR) creíbles.
4. **La batería como reloj diegético.** Baja sola, el power bank la sube y en la persecución cae rápido. Nunca llega a 0 % (sin *game over*: es comedia).

**Personajes**
- **Jules** (21, intercambio desde Leeds, solo inglés). Sudadera lila, rizos con pinza, auriculares al cuello. Hace streams de *study with me*.
- **Ravi** (20, primero de carrera). Sudadera verde oliva, gafas, mochila. Se quedó dormido en el archivo.
- **Mia**, compañera de piso de Jules (solo voz y notificaciones).
- **Guardia de seguridad** (solo voz).
- **El chat:** ~25 viewers con personalidad (`lil_saturn`, `notyourtutor`, `brokeinbristol`, `deadlinedemon`…).
- **El alumno = moderador.** Sus mensajes salen con el escudo verde de MOD y se fijan arriba.

**Verbos (8, A1, alta frecuencia):** look · turn on · push · take · open · hide · run · call. Extra para la decisión: *help*.

**Estructuras:** imperativo (base), *I can't + verb* (Jules), *you have to + verb* (chat y Ravi), *because / so* (B1).

---

## C. Guion completo (turnos del alumno en **negrita**)

Arco sin títulos de acto: *gancho → exploración → giro → persecución → decisión → cierre → charla*. La columna «Fuente» es lo que el alumno ve u oye antes del turno.

| # | Escena / lugar | Qué pasa | Turno del alumno | Fuente en el mundo (antes) | Quién lo pide · por qué |
|---|---|---|---|---|---|
| 0 | Sala de estudio | Stream tranquilo, Jules saluda al mod, chat ambiental. A los ~30 s parpadeo y apagón total. Batería 14 % | — | — | — |
| 1 | Sala, oscuro | «I can't see anything!» | **Turn on (the flashlight)!** | Chat: «TURN ON THE FLASHLIGHT» ×3 + icono de linterna en la notificación | Jules · está a oscuras |
| 2 | Sala | Se cae un libro detrás. El chat ve una sombra cruzar; ella no | **Look (behind you)!** | Chat: «LOOK BEHIND YOU 😭» | El chat y Jules · la sombra |
| — | Sala | Se gira: no hay nadie; hay una nota de R.: *«Doors lock at 2:00. Take the key on the front desk. Don't turn on the big lights. — R.»* | — | Nota (inserto en pantalla) | — |
| 3 | Pasillo, puerta de cristal | Ella **tira**: no abre. «I can't open it!» | **Push (the door)!** | Cartel `PUSH` en la puerta; chat «it says PUSH 💀» | Jules · está atascada |
| 4 | Vestíbulo | Una raya de cobertura. Notificación de Mia: «where r u?? call me» | **Call (Mia)!** | Notificación «call me» + chat «CALL HER» | Mia y Jules · la está buscando |
| — | Vestíbulo | Suena… «Mia? Mia, I'm in the—» y se corta: *Call failed · No service* | — | — | — |
| 5 | Mostrador | La llave está en el mostrador. Jules duda: «Is it okay?» | **Take (the key)!** | La nota de R. + chat «take it take it» | La nota de R. · las puertas se cierran |
| 6 | Puerta de conserjería | Otra puerta. Vuelve a tirar. Chat: «SHE DID IT AGAIN 😭» | **Push (the door)!** (reciclaje) | Cartel `PUSH` | El chat · repite el error |
| 7 | Conserjería | Los monitores repiten la grabación de anoche: **R. abre la taquilla 7** (clip OPEN). Jules sacude la taquilla: «I can't open it!» | **Open (the locker)!** | Clip CAM 03 · OPEN | Jules · la taquilla de la grabación |
| 8 | Conserjería | Dentro: un power bank. Batería 9 %. «It's R.'s… should I?» | **Take (the power bank)!** (reciclaje) | Notificación «Low Battery 9 %» + chat | Batería · se apaga el stream |
| 9 | Conserjería | Pasos. El monitor en directo muestra una linterna que se acerca. Clip de anoche: **R. escondiéndose bajo la mesa** (HIDE). Jules se queda quieta: «Maybe I say hi?» | **Hide (under the desk)!** | Clip CAM 01 · HIDE + chat «HIDE HIDE HIDE» | El chat · pasos |
| — | Conserjería | Una sombra pasa por el cristal. Silencio. Chat: «don't breathe» | — | — | — |
| 10 | Conserjería | Los monitores entraron en reposo: «I can't see the cameras!» | **Turn on (the screens)!** (reciclaje) | Monitor: `PRESS POWER ⏻` + chat | Jules · quiere ver quién era |
| 11 | Conserjería | Chat: «CAM 4 BRO» | **Look (at camera 4)!** (reciclaje) | Chat «LOOK AT CAM 4» | El chat · ve algo |
| — | **GIRO** | CAM 04: un chico con mochila abrazado a sus rodillas, en el archivo. Es R. «R. isn't a ghost. He's a student!» Chat: «the ghost was a guy with a backpack 💀». Clip de anoche: **R. corre bajo la persiana** (RUN). Reloj 02:29; las persianas bajan a las 02:30 | — | Clip CAM 02 · RUN | — |
| 12 | Pasillo | La persiana empieza a bajar. Jules camina despacio: «Okay, okay, I'm going…» | **Run!** | Clip RUN + chat «RUN» | El chat · la persiana |
| **13-18** | **PERSECUCIÓN** (batería cayendo, chat a toda velocidad) | | | | |
| 13 | Pasillo 2.ª planta | Robot de limpieza en modo cierre: luz giratoria y «UNAUTHORIZED PERSON» | **Hide (behind the cart)!** | Chat «HIDE» | El chat · el robot |
| 14 | Pasillo | Puerta de la escalera: `PUSH` | **Push!** | Cartel | Jules · el robot vuelve |
| 15 | Escalera | *Low Power Mode: flashlight off*. Oscuro | **Turn on (the flashlight)!** | Notificación | Jules · escalera a oscuras |
| 16 | Sótano | Segunda persiana bajando | **Run!** | Chat «RUN RUN» | El chat · persiana |
| 17 | Sótano | En el suelo, el carné de Ravi: «RAVI · ARCHIVE ACCESS» | **Take (the card)!** | El carné (texto visible) + chat | Jules · la puerta del archivo pide tarjeta |
| 18 | Puerta del archivo | Lector de tarjetas | **Open (the door)!** | Lector «TAP CARD TO OPEN» | Jules · Ravi está dentro |
| 19 | Archivo | La luz del robot pasa por debajo de la puerta | **Hide!** | Chat «HIDE AGAIN 😭» | El chat · el robot |
| — | Archivo | Jules se esconde detrás de una estantería… donde ya está Ravi. Gritan los dos. «Please don't hurt me!» «ME? You're the ghost!» Chat: «they were scared of each other 😭» | — | — | — |
| 20 | Archivo | Ravi: «There's an emergency phone. I can't find it.» | **Look (at the wall)!** | Chat «look at the wall» | Ravi · el teléfono |
| — | Archivo | Por el cristal se ve el teléfono al fondo del pasillo, con el cartel `IN AN EMERGENCY CALL 4400`. Pero la última persiana baja ya y Ravi está bloqueado: «I can't… just go.» | — | Cartel CALL 4400 (ya visto en el vestíbulo) | — |
| 21 | **DECISIÓN** | Jules: «Chat… help him, or run?» | **Help him!** / **Run!** | Ravi dijo «help» en la grabación de CAM 04 (nota «HELP») | Jules · decisión moral |
| 22 | Pasillo | Ayudar: lo levanta. Correr: ella sola | **Run!** (juntos o sola) | — | Persiana |
| 23 | Teléfono | Descuelga | **Call 4400!** | Cartel CALL 4400 | Jules · salir de aquí |
| — | Teléfono | Guardia: «Security. Stay there. We're coming.» Vuelve la luz | — | — | — |
| 24 | Puerta de la escalera | Golpes: «Security! Open the door!» | **Open (the door)!** | El guardia modela la orden | Guardia · necesita entrar |
| 25 | Vestíbulo, a salvo | Vuelve la cobertura: 14 llamadas perdidas de Mia | **Call Mia!** | Notificación «Mia (14 missed calls)» | Jules · su amiga está preocupada |
| 26-28 | **CHARLA** | «ok real question chat: would YOU hide or run?» · «have you ever been locked in somewhere?» · «can you run fast?» | Respuesta libre (el profe juzga) | — | Jules · charla personal |
| — | Fin | **Highlights del stream:** 8 clips (los verbos) con el mensaje del moderador como caption. Stream ended · peak viewers · duración. El profe abre el informe | — | — | — |

**Recuento de producción por verbo (en cualquiera de las dos ramas):** look 3 · turn on 3 · push 3 · take 3 · open 3 · hide 3 · run 3 · call 3. Imperativos en turnos del alumno: 24 (≥ 12 ✔).

**Finales:**
- **Help him:** suben juntos, Ravi sale en el stream, el chat lo adopta («ravi is our son now»). En la charla, Ravi también pregunta.
- **Run:** Jules llama, seguridad saca a Ravi. Ravi aparece al final con una manta: «Thanks for… leaving me.» Chat: «💀💀 L moral, W survival». Ninguno de los dos finales castiga: solo cambia el tono.

---

## D. Escalera de la frase y gags (ejemplo completo: PUSH)

| Peldaño | Nivel | Modelo |
|---|---|---|
| 1 · palabra | A1 | `Push!` |
| 2 · + objeto | A2 | `Push the door!` |
| 3 · + extra | A2+ | `Push the door, hard!` |
| 4 · + because | B1 | `Push the door because it says push!` |

**Escalera de ayuda (H):** 1) un viewer escribe la pista inicial (`it starts with P 👀`) → 2) se resalta la fuente del mundo y se repite el clip (el gesto) → 3) un viewer escribe el modelo (`just type PUSH THE DOOR`).

**Gags (≥ 2 por turno, más una biblioteca general):** *pull* → tira tan fuerte que se queda con el tirador en la mano · *kick* → patada, «OW», salta a la pata coja · *dance* → baila en pleno pánico (chat: «she's so real for that 💀») · *sleep* → se tumba en el suelo (chat: «queen of giving up 💀») · *turn on the lights* (después de la nota) → saltan las luces grandes, alarma, «R. SAID DON'T 😭»…

---

## E. Storyboard de los clips (grabaciones de seguridad de anoche)

Formato común: 1280×720, bucle de 3 s, monocromo verde grisáceo, **un acento ámbar en el objeto del verbo**, overlay `CAM 0X · 23:41:07` + ● REC, grano y scanlines suaves. El caption del verbo entra con *kinetic type* (escala 1.4 → 1, tracking que se cierra y subrayado que barre) **en el frame exacto del impacto**. Sin texto en español. Se entiende sin sonido. Figura: R., silueta lateral con sudadera y mochila.

| Verbo | Cámara | 0.0–0.8 s (anticipación) | Impacto | Seguimiento → loop | Caption en |
|---|---|---|---|---|---|
| LOOK | CAM 05 · 23:12 | R. camina a la derecha; un libro cae detrás (onda de sonido) | Cabeza y torso giran 150°; el haz de la linterna barre hacia atrás | Mira, vuelve despacio a caminar | 1.1 s (giro) |
| TURN ON | CAM 05 · 23:09 | Cuadro casi negro, solo el móvil; el pulgar se acerca | El cono de luz se enciende de golpe (ámbar) | La luz tiembla y se apaga para el loop | 1.0 s (luz) |
| PUSH | CAM 02 · 23:20 | R. se acerca a la puerta con la placa PUSH y se inclina | Brazos extendidos, la puerta cede y gira | Atraviesa, la puerta vuelve | 1.2 s (cede) |
| TAKE | CAM 01 · 23:35 | La llave brilla en el mostrador; R. extiende la mano | La agarra (destello) | La sube al pecho y la guarda | 1.1 s (agarre) |
| OPEN | CAM 03 · 23:41 | R. mete la llave en la taquilla 7 y la gira | La puerta de la taquilla se abre de golpe (luz interior) | Mira dentro, cierra | 1.2 s (abre) |
| HIDE | CAM 01 · 00:12 | Una linterna entra por la derecha; R. se gira | Se agacha bajo la mesa (agacharse rápido) | La luz pasa de largo y él se asoma | 1.0 s (agacharse) |
| RUN | CAM 02 · 00:31 | Persiana bajando (ámbar intermitente); R. arranca | Sprint y derrape por debajo | La persiana se cierra y se levanta para el loop | 0.9 s (sprint) |
| CALL | CAM 06 · 01:02 | R. coge el auricular del teléfono de pared | Marca, se lo lleva a la oreja y salen ondas | Espera y cuelga | 1.3 s (al oído) |

**Peso:** el código común (rig + clips) ocupa unos 20 KB para los 8 clips. Cada clip son 1-3 KB de timeline. En la demo se reproducen vivos en los monitores y en los highlights. Los MP4 de 720p se renderizan aparte (`clips/mp4/`) para que el profe pueda compartirlos.

---

## F. Interfaz (16:9 y vertical)

- **16:9 (1280×720):** cámara del stream a la izquierda (900×720) y chat a la derecha (380). HUD sobre la cámara: 🔴 LIVE · viewers · tiempo del stream (arriba a la izquierda), hora · cobertura · batería (arriba a la derecha), notificaciones del móvil arriba en el centro, captions abajo.
- **Vertical (720×1280):** estilo TikTok Live. Cámara a pantalla completa y chat superpuesto en la mitad inferior con degradado; el input abajo.
- **Tipografía:** *Space Grotesk* (títulos y HUD) e *Inter* (chat y captions), con *fallback* del sistema porque el archivo funciona sin conexión. JetBrains Mono / monospace para los overlays de CCTV.
- **Paleta:** fondo #07080B, superficies #12141A, texto #ECEDEF, rojo de emergencia #FF3B4A, ámbar #FFB224, verde linterna #B6FFCF, lila de Jules #9B8CFF, verde de mod #3DDC84.
- **Modo profe:** panel de teclas oculto (se ve con `?`). Menú `M` con nombre, nivel, voz, proveedor TTS + clave en memoria, micro, subtítulos y movimiento reducido. Informe al final y en el menú.
