#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tareas en PDF de las clases 4 y 5 de la ruta «Cuento lo que pasó» (A2, 9-11 años):

  4 · Era de noche y… ¡PUM!  → clase-fondo-y-accion-era-de-noche.pdf
      el decorado en imperfecto (era, había, hacía, estaba, tenía) y lo que pasó de repente en indefinido.
  5 · Mi mejor historia       → clase-mi-mejor-historia.pdf
      integración: la receta de cinco partes y la historia de un minuto.

Usa las piezas de _generador-tareas-A2-ninos.py (mismo molde que las tres tareas
anteriores de la ruta): chuleta, trampas, seis ejercicios, código secreto,
reto de voz, semáforo y clave para el profe.

Uso:  python3 _generador-tareas-boli-4-5.py [carpeta_de_salida]
"""
import importlib.util
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("a2ninos", os.path.join(AQUI, "_generador-tareas-A2-ninos.py"))
A = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(A)

from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, PageBreak, KeepTogether

S, tabla, fila_tabla, caja, portada = A.S, A.tabla, A.fila_tabla, A.caja, A.portada
LILA = colors.HexColor("#7A3FA0")
LILA_F = colors.HexColor("#F1E6F8")
AZUL_F = colors.HexColor("#E7F0FF")
AMAR_F = colors.HexColor("#FFF4C2")
# el color de cada verbo del decorado, como en la clase web
COL_F = {"era": "#D63384", "había": "#0E8C96", "hacía": "#C77700", "estaba": "#15965F", "tenía": "#2563EB"}


def fd(f):
    """Verbo de decorado: color del verbo y el final -aba / -ía en negrita, subrayado ondulado no existe en PDF: va en cursiva."""
    c = COL_F.get(f.lower(), "#6D28D9")
    for fin in ("aba", "ía"):
        if f.endswith(fin):
            return '<font color="%s"><i>%s</i></font><b><i>%s</i></b>' % (c, f[:-len(fin)], fin)
    return '<font color="%s"><b><i>%s</i></b></font>' % (c, f)


def pm(f):
    """Verbo de ¡PUM!: en negrita roja."""
    return '<font color="#C81E4A"><b>%s</b></font>' % f


def caja_doble(izq_t, izq, der_t, der, w=(88, 88)):
    t = Table([[Paragraph("<b>%s</b>" % izq_t, S["cellb"]), Paragraph("<b>%s</b>" % der_t, S["cellb"])],
               [Paragraph(izq, S["cell"]), Paragraph(der, S["cell"])]], colWidths=[w[0] * mm, w[1] * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, colors.HexColor("#2563EB")),
                           ("BOX", (1, 0), (1, -1), 1.6, colors.HexColor("#C81E4A")),
                           ("BACKGROUND", (0, 0), (0, -1), AZUL_F), ("BACKGROUND", (1, 0), (1, -1), AMAR_F),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 9)]))
    return t


def recuadros(n, alto, rotulos=None):
    """n recuadros para dibujar, con un rótulo arriba."""
    w = 176 / n
    celdas = [[Paragraph('<font size="8" color="#5C6B8A">%s</font>' % (rotulos[i] if rotulos else i + 1), S["cell"]) for i in range(n)]]
    t = Table(celdas, colWidths=[w * mm] * n, rowHeights=[alto * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 2.2, colors.black), ("INNERGRID", (0, 0), (-1, -1), 2.2, colors.black),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"), ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#FFFDF6"))]))
    return t


def ordenar(frases):
    data = [[Paragraph("<b>Frase</b>", S["cell"]), Paragraph("<b>Orden (1-5)</b>", S["cell"])]]
    for t in frases:
        data.append([Paragraph(t, S["cell"]), Paragraph("", S["cell"])])
    return tabla(data, [150 * mm, 26 * mm])


def voz(titulo, reto, ingles):
    """Como A.voz_y_semaforo, pero con el título del reto a medida (la clase 5 pide un minuto, no 30 segundos)."""
    f = A.voz_y_semaforo(reto, ingles)
    f[0] = Paragraph(titulo, S["h2"])
    return f


def lineas(n):
    return [Paragraph("_" * 78, S["line"]) for _ in range(n)]


# ─────────────────────────────────────────────────────────────────────
# CLASE 4 · ERA DE NOCHE Y… ¡PUM!
# ─────────────────────────────────────────────────────────────────────
def tarea_fondo(path):
    A.set_color(LILA, LILA_F)
    f = []
    f += portada("ERA DE NOCHE Y… ¡PUM!",
                 "Tarea · 30-40 minutos · el decorado y lo que pasó: era, había, hacía, estaba, tenía · Español A2 · 9-11 años")
    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph("Hazla con esta hoja delante. <b>La página 1 está para copiar de ella</b>. Di cada frase en voz alta "
                       "mientras la escribes. Al final escribes tu escena, como en la clase con Boli.", S["p"]))
    f.append(Paragraph("<i>Keep page 1 in front of you: copying from it is allowed and expected.</i>", S["it"]))

    f.append(Paragraph("LA CHULETA — las dos capas de una historia", S["h2"]))
    f.append(caja_doble("EL DECORADO — una foto quieta (imperfecto)",
                        "%s de noche · %s lunes · %s mi cumpleaños<br/>%s frío / sol / viento<br/>%s mucha gente / niebla<br/>"
                        "%s en mi cuarto · %s contento<br/>%s seis años · %s miedo / hambre<br/><br/>"
                        "Termina en <b>-aba</b> o <b>-ía</b> (era es el raro).<br/><b>yo estaba = él estaba</b>: son iguales."
                        % (fd("Era"), fd("era"), fd("era"), fd("Hacía"), fd("Había"), fd("Estaba"), fd("estaba"), fd("Tenía"), fd("tenía")),
                        "¡PUM! — lo que pasa (indefinido)",
                        "<b>De repente…</b> / <b>Entonces…</b> / <b>Al final…</b><br/><br/>"
                        "%s un ruido · %s un gato · %s el teléfono<br/>%s a llover · mi perro %s<br/><br/>"
                        "Y los rebeldes de la clase 3:<br/>%s · %s · %s · %s · %s"
                        % (pm("oí"), pm("apareció"), pm("sonó"), pm("empezó"), pm("salió"), pm("fui"), pm("hice"), pm("tuve"), pm("estuve"), pm("dije"))))
    f.append(Spacer(1, 8))
    filas = [["Verbo", "decorado", "¡PUM!", "Ejemplo"],
             ["ser", fd("era"), pm("fue"), "<i>Era</i> de noche. · <b>Fue</b> increíble."],
             ["estar", fd("estaba"), pm("estuve"), "<i>Estaba</i> en casa. · <b>Estuve</b> allí dos horas."],
             ["tener", fd("tenía"), pm("tuve"), "<i>Tenía</i> seis años. · <b>Tuve</b> una idea."],
             ["hacer", fd("hacía"), pm("hice"), "<i>Hacía</i> frío. · <b>Hice</b> una foto."],
             ["ir", fd("iba"), pm("fui"), "Antes <i>iba</i> al parque. · Ayer <b>fui</b> al cine."]]
    f.append(Paragraph("<b>Los gemelos:</b> cada verbo tiene una forma tranquila y una ruidosa.", S["p"]))
    f.append(fila_tabla(filas, [22 * mm, 30 * mm, 30 * mm, 94 * mm]))
    f.append(Spacer(1, 8))
    f.append(caja("EL TRUCO PARA DECIDIR",
                  "¿Es una <b>foto quieta</b>? (cuándo era, qué tiempo hacía, dónde estaba, cómo estaba, cuántos años tenía) → <b>decorado</b>.<br/>"
                  "¿<b>Pasa algo</b>, de golpe? (de repente, entonces, al final) → <b>¡PUM!</b>", LILA, LILA_F))

    f.append(PageBreak())
    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. «De repente» con -aba / -ía.</b> «De repente <s>sonaba</s> el teléfono» está mal. "
                       "Después de <b>de repente</b> siempre va el ¡PUM!: <b>sonó</b>.", S["p"]))
    f.append(Paragraph("<b>2. La edad con «tuve».</b> «Cuando <s>tuve</s> seis años…» está mal. "
                       "Los años son decorado: <b>cuando tenía seis años</b>.", S["p"]))
    f.append(Paragraph("<b>3. «Estuve» en el decorado.</b> «Yo <s>estuve</s> en la cama cuando oí un ruido» está mal. "
                       "Si es dónde estabas cuando pasó algo: <b>estaba</b>.", S["p"]))

    f.append(Paragraph("1. ¿DECORADO O ¡PUM!? — marca la casilla", S["h2"]))
    f.append(Paragraph("¿Es una foto quieta o pasa algo? No hace falta escribir nada.", S["it"]))
    f.append(A.marcar(["Era de noche.", "De repente, oí un grito.", "Hacía mucho viento.", "Mi hermano abrió la puerta.",
                       "Estaba en el sofá.", "Tenía mucho miedo.", "De repente, se fue la luz.", "Había un gato en la ventana."],
                      "DECORADO", "¡PUM!"))

    f.append(Paragraph("2. COMPLETA — el verbo va entre paréntesis", S["h2"]))
    f.append(Paragraph("¿Decorado (-aba / -ía) o ¡PUM! (de repente…)? Escribe el verbo.", S["it"]))
    f += A.huecos(["______________ de noche y no había luz. <i>(ser)</i>",
                   "Cuando salí de casa, ______________ mucho frío. <i>(hacer)</i>",
                   "Yo ______________ en mi cuarto cuando sonó el teléfono. <i>(estar)</i>",
                   "De repente, ______________ un ruido en la cocina. <i>(oír, yo)</i>",
                   "Cuando ______________ cinco años, vivía en un piso pequeño. <i>(tener, yo)</i>",
                   "En el parque ______________ mucha gente. <i>(haber)</i>",
                   "De repente, mi perro ______________ al agua. <i>(saltar)</i>",
                   "Entonces mi madre ______________: «¡A casa!». <i>(decir)</i>"])

    f.append(PageBreak())
    f.append(Paragraph("3. CAZA LA TRAMPA — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += A.intrusos([["a) Era de noche.", "b) De repente, sonaba el timbre.", "c) Hacía frío.", "d) Tenía sueño."],
                     ["a) Cuando tuve siete años, vivía en Lima.", "b) Estaba en casa.", "c) De repente, oí un grito.", "d) Había niebla."],
                     ["a) Mi abuela estaba en la cocina.", "b) De repente, entró un gato.", "c) Yo estuve en la cama cuando oí un ruido.", "d) Era lunes."],
                     ["a) Hacía sol.", "b) De repente, yo hací una foto.", "c) Mi padre estaba contento.", "d) Había mucha gente."]])

    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si al final sale una palabra de verdad, "
                       "lo tienes todo bien. <i>If the word makes no sense, one answer is wrong.</i>", S["it"]))
    f += A.codigo([("______ de noche.", "Era = E", "Fue = L"),
                   ("De repente, ______ un ruido.", "oía = R", "oí = S"),
                   ("Cuando ______ siete años, vivía en Lima.", "tenía = C", "tuve = P"),
                   ("Yo ______ en la cama cuando sonó el teléfono.", "estuve = M", "estaba = E"),
                   ("Cuando salí de casa, ______ mucho frío.", "hacía = N", "hizo = T"),
                   ("De repente, mi perro ______ por la ventana.", "saltaba = O", "saltó = A")],
                  "Seis letras. Es lo que dibuja Boli en dos capas.", 6)

    f.append(Paragraph("5. DILO EN ESPAÑOL", S["h2"]))
    f.append(Paragraph("Escribe la frase entera. Ojo: <i>was</i> puede ser <b>era</b>, <b>estaba</b> o <b>estuve</b>, "
                       "y <i>had</i> puede ser <b>tenía</b> o <b>tuve</b>. Mira la chuleta.", S["it"]))
    for e in ["It was night and it was cold.", "I was in my room when the phone rang.",
              "When I was six, I had a dog."]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(PageBreak())
    f.append(KeepTogether([
        Paragraph("6. MI ESCENA — tu anécdota, ahora con decorado", S["h2"]),
        Paragraph("Vuelve a contar tu anécdota de la clase 3, pero ahora empieza con <b>tres frases de decorado</b> "
                  "(Era… Hacía… Estaba… / Tenía…) y sigue con <b>De repente…</b> y dos o tres cosas que pasaron. "
                  "Subraya el decorado con una línea <b>ondulada</b> (~~~) y los ¡PUM! con una línea <b>recta</b>.", S["it"]),
        recuadros(2, 48, ["Dibuja el decorado", "Dibuja el ¡PUM!"]), Spacer(1, 5),
        Paragraph("Primero dibuja las dos capas. Después escribe:", S["small"])]))
    f += lineas(7)
    f += A.voz_y_semaforo("Cuenta tu escena en 30 segundos sin leer el papel: tres frases de decorado y luego «de repente…».",
                          "Record it on your phone and send it to me before the next class.")

    f.append(PageBreak())
    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(A.clave_tabla([
        ("1", "DECORADO: 1, 3, 5, 6, 8 &nbsp;·&nbsp; ¡PUM!: 2, 4, 7"),
        ("2", "1 Era · 2 hacía · 3 estaba · 4 oí · 5 tenía · 6 había · 7 saltó · 8 dijo"),
        ("3", "G1: b → De repente, sonó el timbre. · G2: a → Cuando tenía siete años… · "
              "G3: c → Yo estaba en la cama cuando oí un ruido. · G4: b → De repente, hice una foto."),
        ("4", "E · S · C · E · N · A → <b>ESCENA</b>"),
        ("5", "Era de noche y hacía frío. / Estaba en mi cuarto cuando sonó el teléfono. / "
              "Cuando tenía seis años, tenía un perro."),
        ("6", "Libre. Se corrige solo que el decorado vaya en imperfecto y los ¡PUM! en indefinido."),
    ]))
    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> el tiempo de cada verbo (decorado / ¡PUM!) y los rebeldes de la clase 3 si los regulariza "
                       "(hací, tení). En el ejercicio 5, «tenía un perro» y «tuve un perro» valen las dos en la segunda mitad: "
                       "no la marques.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> los plurales (estábamos, fuimos), el vocabulario, el orden ni la ortografía de las "
                       "demás palabras. Si tacha mucho en la escena, la próxima vez escribirá una frase de decorado y ya.", S["p"]))
    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    diag = [["Lo que ves", "Lo que significa y qué hacer"],
            ["Acierta el 1 pero falla el 2", "Distingue las capas pero no produce la forma. Próxima clase: tres minutos del "
             "interruptor (actividad 3 de la web) antes de contar nada."],
            ["Falla siempre «estaba / estuve»", "Es la pareja más difícil. Próxima clase: los gemelos (actividad 7) y la regla "
             "«dónde estabas cuando pasó» con su propia historia."],
            ["Todo bien, pero su escena tiene una sola frase de decorado", "Lo sabe y lo evita. En la clase 5, en «Mi plan», "
             "exígele dos verbos de decorado en la fila ."]]
    f.append(fila_tabla(diag, [58 * mm, 118 * mm]))
    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Su escena es el centro de <b>Mi mejor historia</b> (clase 5): se le pone delante cómo era antes "
                       "(clase 2) y detrás un problema y un final. Empieza la clase escuchando su audio.", S["p"]))
    A.build(path, "Era de noche y… ¡PUM! · el decorado y lo que pasó · Español A2", f)


# ─────────────────────────────────────────────────────────────────────
# CLASE 5 · MI MEJOR HISTORIA
# ─────────────────────────────────────────────────────────────────────
VERDE = colors.HexColor("#0F766E")
VERDE_F = colors.HexColor("#DDF5F1")
PARTES = [("#FFB4A2", "1. ANTES", "Cuando " + fd("era") + " pequeño, " + fd("vivía") + "… Todos los días " + fd("iba") + "…", "clase 2"),
          ("#9AD8FF", "2. EL DECORADO", "Un día… " + fd("Era") + " de noche. " + fd("Hacía") + " frío. " + fd("Estaba") + " en…", "clase 4"),
          ("#FFD166", "3. ¡PUM!", "De repente, " + pm("abrí") + "… " + pm("Fui") + "… " + pm("Hice") + "…", "clases 1 y 3"),
          ("#C7A8FF", "4. EL PROBLEMA", "Entonces " + pm("tuve") + " un problema… " + pm("Dije") + ": «…»", "clase 3"),
          ("#7CE3B1", "5. AL FINAL Y AHORA", "Al final, " + pm("volví") + "… <b>Ahora</b> vivo / tengo…", "clase 2")]


def receta():
    data = [[Paragraph("<b>Parte</b>", S["cell"]), Paragraph("<b>Cómo empieza</b>", S["cell"]), Paragraph("<b>De la…</b>", S["cell"])]]
    for _, t, ej, cl in PARTES:
        data.append([Paragraph("<b>%s</b>" % t, S["cell"]), Paragraph(ej, S["cell"]), Paragraph(cl, S["cell"])])
    t = Table(data, colWidths=[44 * mm, 108 * mm, 24 * mm])
    est = [("BOX", (0, 0), (-1, -1), 1.2, colors.black), ("INNERGRID", (0, 0), (-1, -1), .6, colors.HexColor("#999999")),
           ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#EEEEEE")), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6), ("LEFTPADDING", (0, 0), (-1, -1), 7)]
    for i, (c, *_r) in enumerate(PARTES, 1):
        est.append(("BACKGROUND", (0, i), (0, i), colors.HexColor(c)))
    t.setStyle(TableStyle(est))
    return t


def tarea_historia(path):
    A.set_color(VERDE, VERDE_F)
    f = []
    f += portada("MI MEJOR HISTORIA",
                 "Tarea · 30-40 minutos · contar una historia entera con los dos pasados · Español A2 · 9-11 años")
    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph("Es la última tarea antes de la evaluación. No hay nada nuevo: <b>es todo lo de la ruta junto</b>. "
                       "La página 1 está para copiar de ella. Al final escribes tu mejor historia y te grabas un minuto.", S["p"]))
    f.append(Paragraph("<i>Keep page 1 in front of you: copying from it is allowed and expected.</i>", S["it"]))
    f.append(Paragraph("LA CHULETA — la receta de una buena historia", S["h2"]))
    f.append(receta())
    f.append(Spacer(1, 8))
    f.append(caja_doble("CÓMO ERA (imperfecto: -aba / -ía)",
                        "<b>Antes, siempre:</b> %s, %s, %s, %s<br/><b>El decorado:</b> %s, %s, %s, %s, %s<br/><br/>Una foto quieta, o algo que se repetía."
                        % (fd("era"), fd("vivía"), fd("iba"), fd("jugaba"), fd("era"), fd("había"), fd("hacía"), fd("estaba"), fd("tenía")),
                        "LO QUE PASÓ (indefinido)",
                        "<b>Regulares, con tilde:</b> %s, %s, %s, %s<br/><b>Rebeldes, sin tilde:</b> %s, %s, %s, %s, %s<br/><br/>Con <i>de repente, entonces, al final</i>."
                        % (pm("jugué"), pm("abrí"), pm("comió"), pm("salió"), pm("fui"), pm("hice"), pm("tuve"), pm("estuve"), pm("dije"))))
    f.append(Spacer(1, 8))
    f.append(caja("Y AL FINAL, AHORA (presente)", "La historia termina en el presente: «Ahora <b>tengo</b> un perro», "
                  "«Ahora <b>me encanta</b> la nieve». Es el antes / ahora de El Álbum de Ulo.", VERDE, VERDE_F))

    f.append(PageBreak())
    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Volver al presente a mitad.</b> «Un día <s>voy</s> al parque y <s>veo</s> un perro» está mal. "
                       "Toda la historia va en pasado hasta «Ahora…»: <b>fui</b>, <b>vi</b>.", S["p"]))
    f.append(Paragraph("<b>2. Mezclar las capas.</b> «De repente <s>sonaba</s>», «cuando <s>tuve</s> seis años», "
                       "«<s>estuve</s> en la cama cuando…». Mira el truco: ¿foto quieta o pasa algo?", S["p"]))
    f.append(Paragraph("<b>3. Los rebeldes con prisa.</b> Cuando cuentas rápido salen «<s>hací</s>», «<s>tení</s>», «yo <s>fue</s>». "
                       "Son <b>hice</b>, <b>tuve</b>, <b>yo fui</b>.", S["p"]))

    f.append(Paragraph("1. ORDENA LA HISTORIA — escribe el número de cada parte", S["h2"]))
    f.append(Paragraph("Usa la receta: antes → decorado → ¡PUM! → problema → al final y ahora.", S["it"]))
    f.append(ordenar(["De repente, mi hermano me empujó al agua.",
                      "Al final, aprendí a nadar. Ahora nado todos los sábados.",
                      "Cuando tenía cinco años, no sabía nadar.",
                      "Entonces tuve mucho miedo y dije: «¡Socorro!».",
                      "Un día de verano, hacía mucho calor y yo estaba en la piscina."]))

    f.append(Paragraph("2. EL CUENTO CON AGUJEROS — el verbo va entre paréntesis", S["h2"]))
    f.append(Paragraph("Lee primero el cuento entero. Después escribe cada verbo en su tiempo.", S["it"]))
    f.append(Paragraph(
        "Cuando ____________ <i>(ser)</i> pequeña, ____________ <i>(tener)</i> miedo de los museos. Un sábado, "
        "____________ <i>(hacer)</i> mucho viento y yo ____________ <i>(estar)</i> en un museo de dinosaurios con mi clase. "
        "De repente, ____________ <i>(oír, yo)</i> un ruido enorme: ¡grrr! ____________ <i>(correr, yo)</i> detrás de una columna. "
        "Entonces la profe ____________ <i>(decir)</i>: «¡Tranquila, es un robot!». Yo ____________ <i>(hacer)</i> una foto "
        "con el dinosaurio. Al final, ____________ <i>(ir, yo)</i> a casa muy contenta. Ahora ____________ <i>(querer)</i> "
        "volver todos los años.", S["line"]))

    f.append(PageBreak())
    f.append(Paragraph("3. CAZA LA TRAMPA — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += A.intrusos([["a) Ayer jugué al tenis.", "b) Antes vivía en Lima.", "c) Un día voy al parque.", "d) Era de noche."],
                     ["a) De repente, oí un grito.", "b) Cuando tuve seis años, no sabía leer.", "c) Mi madre hizo una tarta.", "d) Hacía calor."],
                     ["a) Yo fue al cine.", "b) Estaba en casa.", "c) Al final, volví a casa.", "d) Ahora tengo un gato."],
                     ["a) De repente, apareció un perro.", "b) Antes iba al parque.", "c) Mi amigo tuvo una idea.", "d) Entonces yo hací una foto."]])

    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si sale una palabra de verdad, lo tienes todo bien.", S["it"]))
    f += A.codigo([("Ayer yo ______ al fútbol.", "jugué = C", "jugé = B"),
                   ("Antes yo ______ en un piso pequeño.", "viví = L", "vivía = U"),
                   ("El sábado mi madre ______ una tarta.", "hizo = E", "hizó = I"),
                   ("______ de noche y no había luz.", "Fue = R", "Era = N"),
                   ("De repente, ______ un ruido.", "oí = T", "oía = M"),
                   ("Ahora ______ en Madrid.", "vivía = A", "vivo = O")],
                  "Seis letras. Es lo que cuentas en un minuto.", 6)

    f.append(Paragraph("5. LAS PREGUNTAS INCÓMODAS — sobre TU historia", S["h2"]))
    f.append(Paragraph("Contesta con frase entera, como en clase. Usa el verbo de la pregunta.", S["it"]))
    for q in ["¿Qué tiempo hacía?", "¿Cuántos años tenías?", "¿Qué hiciste justo después?", "¿Cómo terminó? ¿Y ahora?"]:
        f.append(Paragraph("<b>%s</b>" % q, S["p"]))
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(PageBreak())
    f.append(KeepTogether([
        Paragraph("6. MI MEJOR HISTORIA — en ocho o diez frases", S["h2"]),
        Paragraph("Primero haz tu plan: un dibujo pequeño en cada parte. Después escribe la historia entera con "
                  "<b>las cinco partes</b>. Subraya con línea <b>ondulada</b> (~~~) tres verbos de cómo era y con línea "
                  "<b>recta</b> cuatro de lo que pasó (dos tienen que ser rebeldes: fui, hice, tuve, estuve, dije).", S["it"]),
        recuadros(5, 30, ["Antes", "Decorado", "¡PUM!", "Problema", "Final"]), Spacer(1, 5)]))
    f += lineas(10)
    f += voz("RETO DE VOZ — un minuto, sin leer el papel", "Cuenta tu mejor historia en UN MINUTO, sin leer el papel. Es el ensayo de la evaluación.",
                          "Record it on your phone and send it to me before the next class (the route test).")

    f.append(PageBreak())
    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(A.clave_tabla([
        ("1", "3 · 5 · 1 · 4 · 2 &nbsp;(en el orden de la hoja: empujó = 3, aprendí = 5, tenía = 1, tuve = 4, hacía = 2)"),
        ("2", "era · tenía · hacía · estaba · oí · corrí · dijo · hice · fui · quiero"),
        ("3", "G1: c → Un día fui al parque. · G2: b → Cuando tenía seis años… · G3: a → Yo fui al cine. · "
              "G4: d → Entonces yo hice una foto."),
        ("4", "C · U · E · N · T · O → <b>CUENTO</b>"),
        ("5", "Libre. Hacía… / Tenía… años. / Después fui / hice… / Al final… Ahora…"),
        ("6", "Libre. Mira las cinco partes y los dos tiempos; nada más."),
    ]))
    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> que cada verbo esté en su capa (cómo era / lo que pasó / ahora) y los rebeldes "
                       "regularizados. Si falta una parte de la receta, escribe solo el emoji de la parte que falta al margen.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> plurales, vocabulario, conectores ni ortografía de otras palabras. "
                       "En el ejercicio 1, que lo diga en voz alta en orden vale más que el número.", S["p"]))
    f.append(Paragraph("TRES SEÑALES PARA LA EVALUACIÓN", S["h2"]))
    diag = [["Lo que ves", "Lo que significa y qué hacer"],
            ["Ejercicio 2 bien, historia libre en presente", "Sabe la forma, pero al contar vuelve al presente. Antes de la "
             "evaluación: una toma más de «¡Acción!» (actividad 8) solo vigilando eso."],
            ["Le falta siempre el decorado o el antes", "Cuenta solo acciones. En la evaluación, la tarea 4 (la escena) y la 5 "
             "lo van a pedir: repasa el plan de la clase 5 con él."],
            ["El código le sale bien y el audio dura menos de 30 s", "La forma está; falta soltura. No es para repetir clase: "
             "en la evaluación dale los 20 segundos de pensar y no le interrumpas."]]
    f.append(fila_tabla(diag, [58 * mm, 118 * mm]))
    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("La próxima sesión es la <b>evaluación de ruta</b> (35 minutos): la tarea 5 de la parte hablada es "
                       "esta historia. Si la trae ensayada en audio, la mitad del trabajo está hecha.", S["p"]))
    A.build(path, "Mi mejor historia · la historia entera · Español A2", f)


if __name__ == "__main__":
    d = sys.argv[1] if len(sys.argv) > 1 else AQUI
    tarea_fondo(os.path.join(d, "clase-fondo-y-accion-era-de-noche.pdf"))
    tarea_historia(os.path.join(d, "clase-mi-mejor-historia.pdf"))
