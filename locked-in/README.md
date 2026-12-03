# LOCKED IN — demo jugable (verbos de acción en inglés, A1–A2, 19–20 años)

Jules, una streamer, se queda encerrada de noche en la biblioteca. El alumno es el **moderador** del stream y la guía con órdenes en inglés: *look, turn on, push, take, open, hide, run, call*.

## Abrir la clase
Abre **`dist/locked-in.html`** en Chrome o Edge (doble clic). Funciona sin internet y sin servidor.

**Teclas del profe** (el panel está oculto; `?` lo muestra):

| Tecla | Qué hace |
|---|---|
| `1` `2` `3` `4` | Perfecto · bien · casi · otra vez (si el alumno lo dijo en voz alta, la frase sale en el chat como suya) |
| `H` | Ayuda en tres pasos: pista → clip → modelo |
| `E` | ¡Más larga! (pide un peldaño más) |
| `O` | Repetir la última línea |
| `T` | Traducción al español |
| `Espacio` | Seguir / saltar espera |
| `N` | Saltar turno |
| `M` | Menú: nivel, voces, subtítulos, menos movimiento |
| `R` | Informe |

El alumno puede **tocar una opción** de la tarjeta YOUR TURN, escribir la frase o decirla en voz alta. La voz del alumno (micrófono, en-US) **solo sugiere**: la nota la pone el profe.

**Voces:** van grabadas dentro del HTML (voz neuronal Kokoro, licencia Apache-2.0), así que suenan igual con o sin internet. En el menú (`M` → Motor de voz) se puede cambiar a la voz del navegador o a OpenAI/ElevenLabs con clave.

**Móvil:** el diseño se adapta a la pantalla (probado a tamaño iPhone 13 Pro Max, de pie y tumbado). Sin teclado, el botón `?` abre el panel del profe con las teclas como botones.

## Carpetas
- `docs/01-analisis.md` · `docs/02-diseno.md` (investigación, guion y storyboard) · `docs/03-prueba.md` (validador, checklist y capturas)
- `clips/` · un clip HyperFrames por verbo (`index.html` es la galería) y `clips/mp4/` con los MP4
- `src/` · el código fuente. `lesson.js` tiene los datos de la clase, separados del motor (`engine.js`, `world.js`, `actions.js`, `rig.js`, `clips.js`)

## Desarrollo
```bash
node build.mjs                                 # genera dist/ y clips/, y pasa el validador
node test/play.mjs docs/capturas land help 6   # partida completa con Playwright (land|port, help|run, velocidad)
bash render-mp4.sh                             # MP4 de los clips (necesita hyperframes y ffmpeg)
node test/phone.mjs docs/capturas port         # prueba a tamaño iPhone (port|land) con comprobación de solapes
node tools/lines.mjs && python3 tools/voices.py <carpeta_modelos>   # regraba las frases nuevas (kokoro-onnx)
```
Para crear otra clase con el mismo motor, copia `src/lesson.js`, cambia el guion y vuelve a ejecutar `node build.mjs`. El validador avisa si falta algo.
