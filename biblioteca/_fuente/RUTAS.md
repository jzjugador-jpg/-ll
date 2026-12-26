# Rutas · Contrato para la biblioteca ELE

Una **ruta** son 5 clases que llevan a un alumno desde "sabe algunas cosas sueltas"
hasta "puede hacer X". Se cierra con evaluación y certificado de ruta.

Esto no sustituye a las clases sueltas: la biblioteca sigue teniendo clases
independientes. Una ruta es una capa encima que las ordena.

---

## Regla 1 · La ruta se nombra por el objetivo, nunca por la gramática

Mal: "Los verbos reflexivos"
Bien: "Mi día y mis razones · A2 — contar la rutina y explicar el porqué"

El nombre gramatical invita al profe a coger una clase y marcharse. El nombre
funcional le da un motivo para hacer las cinco. Y es lo que hace que el
certificado signifique algo para el alumno y para su familia.

La gramática es el vehículo. Va en `tema`, no en `ruta`.

---

## Regla 2 · Estructura 3 + 1 + 1

| Clase | Qué es | Gramática nueva |
|---|---|---|
| 1 | Punto nuevo A | sí |
| 2 | Punto nuevo B | sí |
| 3 | Punto nuevo C | sí |
| 4 | **Integración** | **no** |
| 5 | **Evaluación + certificado** | no |

Tres puntos nuevos es el techo. A partir del cuarto el alumno los mezcla.

La clase 4 no añade nada: obliga a recombinar A, B y C en una tarea real.
Es la clase que casi nadie hace y la única razón por la que la evaluación
mide capacidad y no memoria de la semana pasada. **No se salta.**

---

## Regla 3 · Reaparición forzada, no repaso decorativo

El repaso de la estación 1 ya existe en la skill. No basta.

- La clase 2 tiene **al menos un juego** que no se puede ganar sin usar la clase 1.
- La clase 3 tiene **al menos un juego** que exige clases 1 y 2 a la vez.
- La clase 4 es entera de eso.

Sin esto no hay ruta, hay tres clases puestas en fila.

---

## Regla 4 · Cada clase declara entrada y salida

En los metadatos, dos frases en lenguaje de alumno:

```
requisitos: sabe conjugar el presente regular
salida: puede decir qué hace cada día con 8 verbos irregulares
```

Así otro tutor entra en la clase 3 si su alumno ya trae lo anterior,
o usa solo la 4 si viene de otro camino. La ruta es un orden sugerido,
no una cárcel.

---

## Regla 5 · La evaluación pesa donde importa

| Parte | Peso | Cómo |
|---|---|---|
| Reconocer | 20% | juego rápido, lo corrige la pantalla |
| Escribir | 30% | completar y transformar, lo corrige la pantalla |
| **Hablar** | **50%** | el profe decide con "Lo dijo ✓ / Otra vez" |

Un certificado que se gana pulsando botones no vale nada. La mitad de la nota
la pone el humano que está en la sala, escuchando.

Umbral de certificado: **70%**, y obligatorio aprobar la parte hablada.
Si no llega, la pantalla no dice "suspenso": dice qué actividad de qué clase
hay que repetir. La ruta se puede reintentar siempre.

---

## Regla 6 · Dos certificados distintos

Las clases 1-4 mantienen su certificado normal de fin de clase (el de la skill).

La clase 5 emite un **Certificado de ruta**, visualmente distinto, y no dice
una nota: dice qué sabe hacer.

> Puede contar su rutina diaria completa, explicar los motivos de lo que hace
> y hablar de para quién y para qué lo hace.

Eso es lo que un tutor reenvía a un padre. "8,5 en por y para" no lo es.

---

## Metadatos nuevos

Se añaden al bloque `<!--META` existente. Las clases sin ruta los omiten.

```html
<!--META
titulo: Mi día y mis razones · 1. Lo que hago cada día
tema: presente de indicativo irregular
nivel: A2
edad: 11-13
duracion: 50
ruta: Mi día y mis razones
ruta_objetivo: contar mi rutina y explicar mis razones
orden: 1 de 5
tipo: clase
requisitos: conjuga el presente regular
salida: puede decir qué hace cada día con verbos irregulares
personaje: ninguno
serie: ninguna
mecanicas: mazo de cartas, marcador contra el profe, ganar hablando
tarea_pdf: no
-->
```

`tipo` toma `clase` o `evaluacion`.

En `indexar.py`: agrupar por `ruta` y ordenar por `orden`. Las clases con
`ruta: ninguna` siguen listándose sueltas como hasta ahora.

---

## Ruta piloto · "Mi día y mis razones" · A2 · 11-13 años

Objetivo: **contar cómo es mi día y explicar por qué hago las cosas.**

| # | Clase | Gramática | Sale pudiendo |
|---|---|---|---|
| 1 | Lo que hago cada día | presente irregular | decir qué hace, con verbos irregulares frecuentes |
| 2 | Mi día de principio a fin | verbos reflexivos | encadenar su rutina completa con horas |
| 3 | El porqué y el para qué | por y para | dar motivo, destino, destinatario y finalidad |
| 4 | Un día en mi vida | ninguna nueva | contárselo a alguien y responder preguntas |
| 5 | Evaluación | ninguna | certificado de ruta |

Notas de secuencia:

- **1 → 2**: los reflexivos se presentan sobre los verbos irregulares ya vistos
  (me despierto, me visto, me duermo). El contraste despierto/me despierto es
  el descubrimiento de la clase 2, y solo funciona si la 1 está hecha.
- **2 → 3**: por y para se enseñan hablando de la rutina de la clase 2
  ("me levanto temprano **para** llegar al colegio"), no con frases de manual.
- **4**: tarea única, un solo producto. El alumno presenta su día y el profe
  hace tres preguntas incómodas que obligan a usar los tres puntos.
- **5**: nada nuevo, ítems mezclados de las cuatro.


---

## Regla 7 · Las rutas largas van por módulos

Cinco sesiones caben en una lista. Quince, no. Cuando una ruta pasa de ocho sesiones se divide
en **módulos de 2 a 4 sesiones**, cada uno con emoji, rango y una frase de por qué va ahí.

El módulo no es decoración: es la unidad que el alumno y la familia entienden («estamos en
el oral», «ya estamos en el examen escrito»). Y es lo que permite entrar por la mitad sin leerse
la ruta entera.

Va en `rutas.json`, en `bloques`, y cada sesión y hueco declara el suyo en `b`. El orden sigue
siendo `pos`.

Ruta de referencia: **«IB Spanish ab initio · del cero al oral»**, 15 sesiones en 6 módulos,
ordenada por calendario de examen y no por gramática.

---

## Regla 8 · Material de ruta, no solo tarea de clase

La tarea en PDF es de una clase y se hace una vez. El **material de ruta** se imprime una vez y
se usa durante semanas: una chuleta, una lista de vocabulario con casillas, un registro de
progreso, la hoja de ruta para la familia.

Toda ruta larga debería tener al menos tres:

| Para | Qué es | Por qué |
|---|---|---|
| Alumno | La chuleta del objetivo de la ruta | Es lo que mira mientras habla o escribe |
| Profesor | El registro de progreso | Sin números, el progreso es una sensación |
| Familia | La hoja de ruta | Es lo que hace que el alumno siga viniendo |

Va en `rutas.json`, en `material`, y se genera con un script en `material/`, nunca a mano:
un PDF que no se puede regenerar es un PDF que nadie corrige.
