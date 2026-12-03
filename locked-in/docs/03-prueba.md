# 03 · Prueba — LOCKED IN

Fecha: 2026-12-03 · Archivo probado: `dist/locked-in.html` (≈ 314 KB, un solo archivo, sin servidor)

## 1. Validador

Se ejecuta en cada `node build.mjs` (salida completa en [`validator-output.txt`](validator-output.txt)).
También se puede lanzar desde la consola de la demo: `validateLesson(LESSON)`.

| Regla | Resultado |
|---|---|
| Cada verbo producido ≥ 3 veces en contextos distintos (en las dos ramas: *help* y *run*) | ✅ 8/8 verbos en las 2 ramas |
| Cada turno con fuente en el mundo + clip + ≥ 2 errores con gag literal | ✅ 24/24 turnos de verbo |
| Imperativo ≥ 12 veces | ✅ 24 |
| Ninguna línea A1 de más de 12 palabras | ✅ 0 de 199 líneas |
| Ningún turno sin *who/why* | ✅ 28/28 (24 de verbo, 1 decisión, 3 charla) |
| Extra: escalera de 4 peldaños, modelos A1/A2/B1 y 3 ayudas por turno | ✅ |
| Extra: modelos B1 con *because/so* | ✅ |

**RESULTADO: ✅ TODO CORRECTO**

## 2. Partida automática completa (Playwright + Chromium)

`node test/play.mjs <carpeta> [land|port] [help|run] [velocidad]` juega la clase entera.
Responde escribiendo los modelos de cada nivel, toca opciones de la tarjeta en T2, T7, T9 y T18, y mete errores a propósito en T3, T5, T10 y T12 para disparar gags.
Captura los momentos clave y guarda el informe del profe en JSON.

| Pasada | Turnos | Errores de consola | Nivel final (adaptativo, empezó en A2) |
|---|---|---|---|
| 16:9 · rama *help* | 28 | 0 | B1 |
| 16:9 · rama *run* | 28 | 0 | B1 |
| Vertical (9:16) · rama *help* | 28 | 0 | B1 |

Duración real a velocidad ×6: 78 s, que equivale a unos 13 min a velocidad normal (más el tiempo que tarde el alumno en responder).
Informes de ejemplo: [`capturas/land-help-informe.json`](capturas/land-help-informe.json) y [`capturas/port-help-informe.json`](capturas/port-help-informe.json).

## 3. Capturas (16:9 y vertical)

| Momento | 16:9 | Vertical |
|---|---|---|
| 0 · Pantalla de inicio (invitación de mod) | ![](capturas/land-00-inicio.jpg) | ![](capturas/port-00-inicio.jpg) |
| 0b · Cómo se juega (tutorial antes de empezar) | ![](capturas/land-00b-como-se-juega.jpg) | ![](capturas/port-00b-como-se-juega.jpg) |
| 1b · Tarjeta YOUR TURN (frase con hueco + opciones para tocar) | ![](capturas/land-01b-tu-turno.jpg) | ![](capturas/port-01b-tu-turno.jpg) |
| 1 · Gancho: se apagan las luces | ![](capturas/land-01-gancho.jpg) | ![](capturas/port-01-gancho.jpg) |
| 2 · Gag literal (*pull the door* → tira con todas sus fuerzas) | ![](capturas/land-02-gag-literal.jpg) | ![](capturas/port-02-gag-literal.jpg) |
| 2b · Gag (luces) | ![](capturas/land-02b-gag-luces.jpg) | ![](capturas/port-02b-gag-luces.jpg) |
| 3 · Cámaras de seguridad (clips en vivo) | ![](capturas/land-03-camara-seguridad.jpg) | ![](capturas/port-03-camara-seguridad.jpg) |
| 4 · Persecución (robot SCRUBBY-3000, persiana bajando) | ![](capturas/land-04-persecucion.jpg) | ![](capturas/port-04-persecucion.jpg) |
| 5 · Decisión moral (*help him / run*) | ![](capturas/land-05-decision.jpg) | ![](capturas/port-05-decision.jpg) |
| 6 · Final: highlights votados por el chat | ![](capturas/land-06-final-highlights.jpg) | ![](capturas/port-06-final-highlights.jpg) |
| 7 · Informe del profe | ![](capturas/land-07-informe.jpg) | ![](capturas/port-07-informe.jpg) |

## 4. Checklist de fluidez (escena a escena)

| Escena | Comprobación | |
|---|---|---|
| Inicio | La tarjeta de stream muestra la cara de Jules; nombre y nivel editables; teclas del profe ocultas | ✅ |
| Gancho (≤ 60 s) | Apagón, notificación de linterna, chat reacciona antes de pedir nada | ✅ |
| T1–T4 (*turn on, look, push*) | La palabra aparece en el mundo (notificación, cartel PUSH) antes de pedirla | ✅ |
| Gags | *pull, sleep, dance, kick…* → Jules hace literalmente lo pedido, sin ❌ ni pantallas de error | ✅ |
| Llamada a Mia (*call*) | Pantalla de llamada, sin cobertura, el chat comenta | ✅ |
| Cámaras (6 clips en vivo) | Zoom al monitor, cada clip en bucle sin salto visible (glitch tapa el reinicio) | ✅ |
| Taquilla / powerbank (*open, take*) | Puerta abre, batería sube en el HUD | ✅ |
| Persecución (*hide, run*) | Robot con sirena, cámara sigue a Jules, persiana con cuenta atrás | ✅ |
| Archivo (*look*, Ravi) | Jules y Ravi visibles (estantería delantera baja), luz sobre Ravi | ✅ |
| Decisión | Dos chips (1/2), el profe puede decidir con teclas; las dos ramas terminan | ✅ |
| Charla final C1–C3 | Preguntas abiertas; se acepta cualquier respuesta con un verbo | ✅ |
| Final | Highlights, estadísticas, botones visibles en 16:9 y vertical | ✅ |
| Informe | Tarjetas por verbo (dominado / en proceso / pendiente), tabla del log, exportar HTML/JSON/PDF | ✅ |
| Adaptativo | Sube de nivel tras 3 aciertos seguidos y baja tras 2 fallos (A2 → B1 en la prueba) | ✅ |
| Modo profe | 1/2/3/4 · H · E · O · T · Espacio · N · M · R, todas operativas; panel oculto por defecto | ✅ |
| Accesibilidad | Subtítulos siempre; subtítulos en español opcionales; «menos movimiento» (o el ajuste del sistema) quita temblores de cámara, whips, estrobo y animación del grano | ✅ |
| Vertical | Chat bajo el vídeo, captions encima, nada recortado | ✅ |
| Sin conexión | Funciona offline; sin Google Fonts usa fuentes del sistema | ✅ |
| Tutorial y tarjeta de turno | «Cómo se juega» antes de empezar; en cada turno, tarjeta YOUR TURN con la situación en español, la frase con hueco y 3 opciones para tocar | ✅ |
| Animación de personajes | Paso con talón y puntera sin patinar, tobillos, respiración, parpadeo, inercia en pelo y mochila, sombra de contacto, polvo en la luz | ✅ |
| Voz (TTS / reconocimiento) | Voces naturales online (StreamElements) con caída a la mejor voz del navegador. No se puede probar aquí: el entorno de pruebas no tiene audio ni acceso a ese servicio | ⚠️ manual |

## 5. Clips

8 composiciones HyperFrames en `clips/*.html` (galería: `clips/index.html`).
Renderizadas a MP4 720p de 9 s (3 bucles) en `clips/mp4/`, unos 0,7 MB cada una.
En el juego se usan las mismas composiciones en vivo, así que no hacen falta los MP4 para jugar.

## 6. Pendiente de prueba humana

- Voz real del alumno en clase (ruido de fondo, acento). El reconocimiento solo **sugiere**: el profe confirma con 1–4.
- Elegir la voz de Jules en el menú (M) según las voces que tenga el ordenador.

- Voces online: comprobar con internet que suenan (menú M → Motor de voz). El texto de cada línea se envía a un servicio externo gratuito; el nombre del alumno nunca se envía.

## 7. Tercera ronda: voz neuronal, misterio, principiantes e iPhone

| Cambio | Comprobación | |
|---|---|---|
| Voz neuronal grabada | 335 frases grabadas con Kokoro (una voz por personaje; filtro de teléfono para Mia y el guardia, de robot para SCRUBBY) e incrustadas en el HTML. Reproducción con Web Audio probada: cada frase dura lo que su audio y los subtítulos avanzan palabra a palabra | ✅ |
| Calidad de las voces al oído | No se puede escuchar en el entorno de pruebas | ⚠️ manual |
| Presentación del caso | 4 pantallas (inglés grande + español) con narrador antes del directo; se puede saltar | ✅ |
| Inicio tranquilo | Jules se presenta con frases cortas y hay un turno de práctica (T0, la lámpara) antes del apagón | ✅ |
| Misterio | Contador «Who is R.?» con 4 pistas y aviso CLUE FOUND; al conocer a Ravi, CASE SOLVED | ✅ |
| Apoyo para A1 | Nivel A1 por defecto con subtítulos en español; verbo + traducción al ejecutar la acción; al fallar, «Pull = tirar. Try another one!»; el alumno oye su frase | ✅ |
| Errores animados | Cada gag tiene anticipación, golpe y recuperación (tira y se le escapa la puerta, da la patada y salta a la pata coja, corre y choca…) | ✅ |
| Sombras y partículas | Sombra proyectada según la luz más cercana, sombra de contacto, polvo al correr, caer y golpear, motas en la luz | ✅ |
| iPhone 13 Pro Max de pie (428×746 visibles) | Partida completa tocando opciones: 29 turnos, 0 errores, 0 elementos fuera de pantalla o pisándose | ✅ |
| iPhone 13 Pro Max tumbado (926×380, con muesca) | Igual: 29 turnos, 0 errores, 0 solapes | ✅ |
| Profe sin teclado | El panel «?» tiene todas las teclas como botones táctiles | ✅ |

`node test/phone.mjs docs/capturas port|land` repite la prueba de iPhone. En cada turno comprueba que cabecera, tarjeta, caja de texto, subtítulos y avisos no se salen ni se pisan, y que los botones miden al menos 36 px.

| iPhone de pie | | | |
|---|---|---|---|
| ![](capturas/iphone-port-01-como-se-juega.jpg) | ![](capturas/iphone-port-02-practica.jpg) | ![](capturas/iphone-port-03b-error.jpg) | ![](capturas/iphone-port-04-pista.jpg) |

| iPhone tumbado | |
|---|---|
| ![](capturas/iphone-land-02-practica.jpg) | ![](capturas/iphone-land-03b-error.jpg) |
| ![](capturas/iphone-land-05-persecucion.jpg) | ![](capturas/iphone-land-06-decision.jpg) |

Sin probar en un iPhone real: Safari de iOS (audio tras el primer toque, micrófono) y cómo se abre el archivo en el teléfono.

## 8. Sonido con el móvil en silencio

- **iPhone:** el interruptor de silencio calla el Web Audio de Safari, pero no la reproducción de medios. Desde el primer toque la página pide la sesión de audio «playback» (iOS 17+) y deja sonando en bucle un audio silencioso, así iOS la trata como reproductor y se oyen voces y efectos. Al volver a la pestaña o tocar la pantalla se reanuda solo.
- **Android:** el modo silencio o vibración no silencia el volumen multimedia, que es el que usa el navegador. Si no se oye, hay que subir ese volumen con los botones laterales. La pantalla «Cómo se juega» lo recuerda.
- Pendiente de comprobar en los teléfonos reales.
