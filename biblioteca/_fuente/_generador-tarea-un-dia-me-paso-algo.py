#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tarea en PDF de «Un día me pasó algo · El cómic de Boli»
(ruta Cuento lo que pasó, clase 3 de 6, A2, 9-11 años): el indefinido irregular
fui / fue, hice / hizo, tuve / tuvo, estuve / estuvo, dije / dijo.

Usa las piezas de _generador-tareas-A2-ninos.py (mismo molde que las dos tareas
anteriores de la ruta): chuleta, trampas, seis ejercicios, código secreto,
tira de cómic para dibujar, reto de voz, semáforo y clave para el profe.

Uso:  python3 _generador-tarea-un-dia-me-paso-algo.py [carpeta_de_salida]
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
NARANJA = colors.HexColor("#C2410C")
CREMA = colors.HexColor("#FFEDD5")
# el color de cada verbo, como en la clase web
COL = {"ir": "#E0383E", "hacer": "#D98200", "tener": "#2563EB", "estar": "#15965F", "decir": "#9333EA"}


def v(forma, verbo):
    """La forma con la raíz de color y la última letra en negrita, como en la web."""
    return '<font color="%s"><b>%s</b></font><b>%s</b>' % (COL[verbo], forma[:-1], forma[-1])


def tira_dibujo():
    """Cuatro recuadros vacíos para dibujar la anécdota, como el cómic de Boli."""
    celdas = [[Paragraph('<font size="8" color="#5C6B8A">%d</font>' % i, S["cell"]) for i in range(1, 5)]]
    t = Table(celdas, colWidths=[44 * mm] * 4, rowHeights=[42 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 2.2, colors.black),
                           ("INNERGRID", (0, 0), (-1, -1), 2.2, colors.black),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#FFFDF6"))]))
    return t


def tarea(path):
    A.set_color(NARANJA, CREMA)
    f = []
    f += portada("UN DÍA ME PASÓ ALGO",
                 "Tarea · 30-40 minutos · el pasado irregular: fui, hice, tuve, estuve, dije · Español A2 · 9-11 años")

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph(
        "Hazla con esta hoja delante. <b>La página 1 está para copiar de ella</b>: no es un examen de memoria. "
        "Di cada frase en voz alta mientras la escribes. Al final dibujas tu propia historia, como Boli.", S["p"]))
    f.append(Paragraph("<i>Keep page 1 in front of you: copying from it is allowed and expected.</i>", S["it"]))

    f.append(Paragraph("LA CHULETA — los cinco verbos rebeldes", S["h2"]))
    filas = [["Infinitivo", "yo", "él / ella", "English", "Ejemplo"],
             ["ir", v("fui", "ir"), v("fue", "ir"), "went", "El sábado <b>fui</b> a la playa."],
             ["hacer", v("hice", "hacer"), v("hizo", "hacer"), "did / made", "Mi padre <b>hizo</b> una pizza."],
             ["tener", v("tuve", "tener"), v("tuvo", "tener"), "had", "<b>Tuve</b> mucho miedo."],
             ["estar", v("estuve", "estar"), v("estuvo", "estar"), "was (somewhere)", "<b>Estuve</b> en casa de mi abuela."],
             ["decir", v("dije", "decir"), v("dijo", "decir"), "said", "La profe <b>dijo</b>: «¡Silencio!»."]]
    f.append(fila_tabla(filas, [24 * mm, 26 * mm, 26 * mm, 30 * mm, 70 * mm]))
    f.append(Spacer(1, 8))

    dos = [[Paragraph("<b>REGULARES (La Cápsula del Sábado)</b>", S["cellb"]),
            Paragraph("<b>IRREGULARES (hoy)</b>", S["cellb"])],
           [Paragraph("La raíz no cambia y el final <b>lleva tilde</b>.<br/><br/>"
                      "jug<b>ué</b> / jug<b>ó</b> &nbsp;·&nbsp; com<b>í</b> / com<b>ió</b>", S["cell"]),
            Paragraph("La raíz <b>cambia</b> y el final <b>no lleva tilde</b>: yo <b>-e</b>, él/ella <b>-o</b>.<br/><br/>"
                      "ten → <b>tuv</b>e / <b>tuv</b>o &nbsp;·&nbsp; dec → <b>dij</b>e / <b>dij</b>o<br/>"
                      "hacer: hi<b>c</b>e / hi<b>z</b>o (con z, para que suene igual)<br/>"
                      "ir es el raro: <b>fui</b> / <b>fue</b>", S["cell"])]]
    t = Table(dos, colWidths=[78 * mm, 98 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, A.GREY),
                           ("BOX", (1, 0), (1, -1), 1.6, NARANJA),
                           ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#F3F4F6")),
                           ("BACKGROUND", (1, 0), (1, -1), CREMA),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(t)
    f.append(Spacer(1, 8))
    f.append(caja("¿UN DÍA O ANTES? (repaso de El Álbum de Ulo)",
                  "<b>Un día concreto</b> → fui, hice, tuve: <i>ayer, el sábado, un día, de repente, al final</i><br/>"
                  "<b>Antes, muchas veces</b> → iba, hacía, tenía: <i>antes, de pequeño, todos los días</i>",
                  NARANJA, CREMA))

    f.append(PageBreak())

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Hacerlo regular.</b> «Yo <b>hací</b>», «yo <b>tení</b>», «él <b>dició</b>» no existen. "
                       "Estos cinco verbos cambian por dentro: <b>hice, tuve, dijo</b>.", S["p"]))
    f.append(Paragraph("<b>2. Ponerles tilde.</b> «<b>hizó</b>», «<b>tuvó</b>», «<b>estuvó</b>» están mal. "
                       "Los irregulares van <b>sin tilde</b>: hizo, tuvo, estuvo.", S["p"]))
    f.append(Paragraph("<b>3. Cambiar la persona en «ir».</b> <b>yo fui</b>, <b>ella fue</b>. "
                       "«Yo fue» y «mi madre fui» están mal: mira la última letra.", S["p"]))

    f.append(Paragraph("1. ¿YO O ÉL / ELLA? — marca la casilla", S["h2"]))
    f.append(Paragraph("Mira solo la última letra del verbo. No hace falta escribir nada.", S["it"]))
    f.append(A.marcar(["Fue al cine con su madre.", "Tuve un examen de mates.", "Hizo la cama muy rápido.",
                       "Dije la verdad.", "Estuvo enfermo el lunes.", "Fui a la piscina.",
                       "Dijo: «¡Hola!».", "Estuve en el parque con Ana."], "YO", "ÉL / ELLA"))

    f.append(Paragraph("2. COMPLETA — el verbo va entre paréntesis", S["h2"]))
    f.append(Paragraph("Escribe el verbo en pasado. ¿Lo hace yo, o él / ella?", S["it"]))
    f += A.huecos(["El sábado yo ______________ a casa de mi tío. <i>(ir)</i>",
                   "Mi madre ______________ una tarta de chocolate. <i>(hacer)</i>",
                   "Anoche yo ______________ un sueño muy raro. <i>(tener)</i>",
                   "El domingo mi amigo ______________ en mi casa. <i>(estar)</i>",
                   "Mi hermana ______________: «¡Me voy!». <i>(decir)</i>",
                   "Ayer yo ______________ los deberes en diez minutos. <i>(hacer)</i>",
                   "El lunes yo ______________ toda la tarde en la piscina. <i>(estar)</i>",
                   "Mi abuelo ______________ al bosque con su perro. <i>(ir)</i>"])

    f.append(PageBreak())

    f.append(Paragraph("3. CAZA LA TRAMPA — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += A.intrusos([["a) Ayer fui al parque.", "b) Mi primo hizo un dibujo.", "c) Yo hací la cama.", "d) Tuve frío."],
                     ["a) Mi tía tuvó un gato.", "b) Estuve en casa.", "c) Dije que no.", "d) Fue al cine."],
                     ["a) Mi padre dijo «¡A dormir!».", "b) El lunes yo fue al médico.", "c) Hice un pastel.", "d) Estuvo en Madrid."],
                     ["a) Mi madre estuvo enferma.", "b) Yo tuve una idea.", "c) Mi amigo dició «¡Hola!».", "d) Fui a la playa."]])

    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si al final sale una palabra de verdad, "
                       "lo tienes todo bien. <i>If the word makes no sense, one answer is wrong.</i>", S["it"]))
    f += A.codigo([("Ayer yo ______ al cine.", "fui = V", "fue = M"),
                   ("Mi padre ______ una tarta.", "hició = O", "hizo = I"),
                   ("Anoche yo ______ miedo.", "tuve = Ñ", "tení = R"),
                   ("Mi amiga ______ en mi casa.", "estuvó = U", "estuvo = E"),
                   ("La profe ______: «¡Silencio!».", "dijo = T", "dició = L"),
                   ("El domingo yo ______ los deberes.", "hací = S", "hice = A")],
                  "Seis letras. Es lo que dibuja Boli.", 6)

    f.append(Paragraph("5. DILO EN ESPAÑOL", S["h2"]))
    f.append(Paragraph("Escribe la frase entera. Ojo: <i>was</i> puede ser <b>estuve</b> (en un sitio) "
                       "y <i>went</i> es siempre <b>fui / fue</b>.", S["it"]))
    for e in ["Yesterday I went to the beach.", "My mum made a pizza.", "On Sunday I was at my grandma's house.",
              "My friend had a great idea.", "The teacher said: \"Well done!\""]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(PageBreak())
    f.append(KeepTogether([
        Paragraph("6. MI ANÉCDOTA — como en el cómic de Boli", S["h2"]),
        Paragraph("Cuenta algo que te pasó un día de verdad en <b>seis frases</b>. Empieza con <b>Un día…</b> o "
                  "<b>El sábado pasado…</b> y termina con <b>Al final…</b>. Usa los <b>cinco verbos</b> "
                  "(fui, hice, tuve, estuve, dije) y <b>subráyalos</b>.", S["it"]),
        tira_dibujo(), Spacer(1, 5),
        Paragraph("Primero dibuja tu historia en las cuatro viñetas. Después escríbela:", S["small"])]))
    for _ in range(6):
        f.append(Paragraph("_" * 78, S["line"]))

    f += A.voz_y_semaforo("Cuenta tu anécdota en 30-45 segundos, sin leer el papel. Usa por lo menos cuatro de los cinco verbos.",
                          "Record it on your phone and send it to me before the next class.")

    f.append(PageBreak())

    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(A.clave_tabla([
        ("1", "YO: 2, 4, 6, 8 &nbsp;·&nbsp; ÉL / ELLA: 1, 3, 5, 7"),
        ("2", "1 fui · 2 hizo · 3 tuve · 4 estuvo · 5 dijo · 6 hice · 7 estuve · 8 fue"),
        ("3", "G1: c → Yo hice la cama. · G2: a → Mi tía tuvo un gato. · "
              "G3: b → El lunes yo fui al médico. · G4: c → Mi amigo dijo «¡Hola!»."),
        ("4", "V · I · Ñ · E · T · A → <b>VIÑETA</b>"),
        ("5", "Ayer fui a la playa. / Mi madre hizo una pizza. / El domingo estuve en casa de mi abuela. / "
              "Mi amigo tuvo una idea genial. / La profe dijo: «¡Muy bien!»."),
        ("6", "Libre. Se corrigen solo los cinco verbos (raíz, persona, sin tilde)."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> los cinco verbos de hoy: la raíz (tuv-, dij-, hic-/hiz-), la persona (-e / -o) "
                       "y que no lleven tilde. Si aparece un regular sin tilde (comio), márcalo, porque es de la clase 1.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> el orden de las palabras, los artículos, la ortografía de las demás palabras "
                       "ni si mezcla algún «era / tenía» (eso es la clase 4, Era de noche y… ¡PUM!). Si le tachas toda la anécdota, la próxima "
                       "vez escribirá tres frases seguras en vez de una historia de verdad.", S["p"]))

    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    diag = [["Lo que ves", "Lo que significa y qué hacer"],
            ["Acierta el 1 pero falla el 2",
             "Reconoce las formas pero no las produce. Próxima clase: cinco minutos de la fábrica de verbos "
             "(actividad 3 de la web) antes de contar nada."],
            ["Escribe «hizó», «tuvó»",
             "Ha pasado la regla de los regulares a los irregulares. Próxima clase: la caza de la trampa "
             "(actividad 4) solo con frases de tilde, y que te explique él la diferencia."],
            ["El código le sale bien, pero en la anécdota usa solo «fui»",
             "Sabe las formas y evita las difíciles al hablar. Próxima clase: la ruleta loca (actividad 9) "
             "con el verbo elegido por ti, no al azar."]]
    f.append(fila_tabla(diag, [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Su anécdota es la materia prima de <b>Era de noche y… ¡PUM!</b> (clase 4): se le pinta el decorado "
                       "(«Era de noche. Hacía frío. Estaba en…») delante de lo que pasó. En la clase 5 (<b>Mi mejor historia</b>) "
                       "se convierte en una historia de un minuto. Empieza la clase escuchando su audio.", S["p"]))

    A.build(path, "Un día me pasó algo · el pasado irregular · Español A2", f)


if __name__ == "__main__":
    d = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea(os.path.join(d, "clase-pasado-irregular-un-dia-me-paso-algo.pdf"))
