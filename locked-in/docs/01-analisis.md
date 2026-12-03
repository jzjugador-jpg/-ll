# 01 · Análisis de «La Pluma» (clase de verbos)

> **Aviso importante.** El archivo `la-pluma-clase-verbos.html` **no venía adjunto**: no está en el repositorio ni en Google Drive (lo busqué en los dos sitios). Este análisis se basa en la descripción del brief, que cita funciones y módulos concretos (`clase.js`, `talk.js`, `runner.js`, `a0-5.js`, `micro.js`, `state.js`, `vox.js`, `dom.js`). Las referencias a funciones de abajo vienen de ahí. Si me pasas el archivo, contrasto cada punto con el código real y actualizo este documento.

## 1. Cómo está montada La Pluma (según el brief)

| Módulo | Qué hace | Qué me llevo a LOCKED IN |
|---|---|---|
| `src/demo/clase.js` | Clase «La isla de los verbos». Borrón roba los verbos y la heroína no actúa hasta que el niño dice el verbo. Tiene `adapt()` (nivel por racha) y `vaDraw()` (dibujos de verbos en canvas) | Mismo bucle **sin verbo no hay acción**. `adapt()` → `Engine.adapt()` con A1/A2/B1. `vaDraw()` pasa a ser clips de cámara de seguridad animados con GSAP |
| `src/talk/talk.js` | Turnos de frase, **escalera de la frase**, **escalera de ayuda**, **gags literales** | Es el corazón de la demo: `Engine.turn()` evalúa el peldaño alcanzado, `H` sube la escalera de ayuda y cualquier otro verbo dispara su gag literal |
| `src/lesson/runner.js` | Actos + **validador de fichas** (`validate()`) | Sin actos en pantalla. El validador se reescribe en `src/validate.js` con las reglas de la sección 7 del brief y se ejecuta en cada build |
| `src/data/a0-5.js` | Una clase = un objeto de datos (`LESSONS['a0-5']`) | `LESSON` en `src/lesson.js`: verbos, turnos, modelos por nivel, escaleras, gags, fuente en el mundo, clip, `who`/`why`. El motor no sabe nada de la historia |
| `src/micro/micro.js` | Microjuegos con «puerta de habla» | La puerta de habla se queda; los microjuegos desaparecen. Su función de reciclaje la cumple la **persecución** |
| `src/core/state.js` | Perfil del alumno, registro | `S` (estado) + `LOG` por turno + informe exportable |
| `src/vox/vox.js` | Voz por personaje, clave de API **solo en memoria** | `Vox`: Web Speech con una voz por personaje y hueco para OpenAI o ElevenLabs con la clave en una variable (nunca en `localStorage`) |
| `dom.js` | Escenario fijo escalado al viewport | Escenario de 1280×720 escalado y una segunda maqueta de 720×1280 para móvil |

## 2. Lo que funciona y por qué (se conserva)

1. **El idioma es la llave.** La heroína *no puede* actuar sin el verbo, así que decirlo tiene una necesidad real y no es un examen. → Jules solo actúa con lo que escribe o dice el moderador.
2. **Ciclo fallo → eco → producción → poder.** Primero se ve la palabra (input comprensible) y después se pide. → *fallo gracioso → fuente en el mundo (cartel, nota, chat, cámara de seguridad) → el alumno lo dice → acción con impacto*.
3. **Gags literales.** El error se corrige solo, sin castigo, y da risa. Es *feedback* de comprensión instantáneo: si dice «dance», ella baila y el alumno entiende el error sin que nadie le explique nada.
4. **Escalera de la frase + `E`.** Cada alumno sube hasta donde puede (palabra → + objeto → + extra → + *because*).
5. **Escalera de ayuda con `H`.** Nadie se queda bloqueado.
6. **Puerta de habla y juicio del profe (1-4).** Obliga a hablar en voz alta. El profe es el juez final, cosa que ninguna app puede copiar.
7. **Reciclaje encubierto.** El verbo vuelve con otra necesidad (*tengo que…* / *quiero…*).
8. **Decisión con memoria.** Agencia e implicación emocional.
9. **Charla personal.** Conecta el idioma con la vida del alumno.
10. **Herramientas del profe:** adaptación por racha, `T`, voces e informe.

## 3. Lo que NO funciona y por qué (se elimina)

La queja del profe, *«se sienten como publicidad: salen de la nada»*, tiene causas concretas:

| Síntoma en el código | Por qué falla | Sustituto en LOCKED IN |
|---|---|---|
| `bigText('🎮 ¡TRAMPAS LOCAS!')`, `'🔮 Prueba del Oráculo'`, títulos de acto «🌲 Aventura I» | Anuncian una actividad, rompen la ficción y avisan de que «ahora toca ejercicio» | **Cero carteles de actividad.** Los únicos textos grandes son captions de Jules (como en una edición de TikTok) y carteles físicos del edificio (`PUSH`, `CALL 4400`) |
| `ecoQuiz`, `telar`, `verbRush`, la tarjeta «¿Te gustó?» | Nadie en la historia los pide: los pide el juego | Cada petición tiene `who` y `why` en los datos y el validador falla si faltan |
| El vocabulario sale en **negrita** del narrador | La palabra existe porque la pone el narrador, no porque alguien la necesite | Las palabras aparecen en carteles, notas, chat y grabaciones. No hay narrador |
| Líneas de guía turística («Aquí viven las llamas») | Paran la acción | No hay narración, solo diálogo de Jules y chat. Ningún tramo sin interacción pasa de unos 20 s |
| Emojis como ilustración, cantos, «¡QUÉ FUERTE ERES!» | Infantil para alguien de 20 años | Ilustración plana con luz dramática. Los emojis solo existen dentro del chat, como los usa la gente. El elogio viene del chat («W mod», «chat saved her») |

## 4. Riesgos que detecto al traducirlo a adultos jóvenes

- **Tono de profe disfrazado.** Si Jules dice «¡Muy bien!», se rompe todo. El refuerzo positivo es **la consecuencia** (la puerta se abre) y la reacción del chat.
- **Juez automático injusto.** El reconocimiento de voz falla con acentos. Por eso solo **propone**: el profe confirma o corrige con 1-4, y escribir en el chat siempre funciona.
- **Tensión excesiva.** Es comedia de terror. R. resulta ser un estudiante tan asustado como Jules, la «amenaza» física es un robot de limpieza con sirena y la batería nunca llega a 0 %.
- **Carga cognitiva del chat.** Un chat real va muy rápido. Aquí las líneas que modelan el verbo se resaltan (colores y mayúsculas, como hace la gente) y el chat ambiental baja de ritmo mientras Jules espera al moderador.
