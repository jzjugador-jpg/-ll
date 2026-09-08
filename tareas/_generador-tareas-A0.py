#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera las tareas en PDF de las clases A0 para adultos.
Formato: 5 páginas — chuleta, trampas, ejercicios, código secreto, reto de voz,
autoevaluación y clave para el profe. Mismo molde que clase-A0-en-la-cafeteria.pdf.
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

COBALT = colors.HexColor("#0F3FA8")
DEEP = colors.HexColor("#092459")
SOFT = colors.HexColor("#E3EBFA")
TOMATO = colors.HexColor("#E23D28")
GREY = colors.HexColor("#5C6B8A")
LINE = colors.HexColor("#C9D6EF")
SUN = colors.HexColor("#FFC300")

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=26, leading=28,
                         textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13,
                          textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15,
                         textColor=COBALT, spaceBefore=14, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=9.8, leading=13.2,
                        textColor=DEEP, spaceAfter=5),
    "small": ParagraphStyle("small", fontName="Helvetica", fontSize=8.6, leading=11,
                            textColor=GREY, spaceAfter=4),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12,
                         textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.2, leading=11.6,
                           textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=11.8,
                            textColor=DEEP),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.4, leading=22,
                           textColor=DEEP, spaceAfter=1),
}


def rule_row(label, width=None):
    """Una línea con etiqueta y raya para escribir."""
    return Paragraph(f"{label} " + "_" * 62, S["line"])


class Doc(BaseDocTemplate):
    def __init__(self, path, cabecera):
        BaseDocTemplate.__init__(self, path, pagesize=A4,
                                 leftMargin=17 * mm, rightMargin=17 * mm,
                                 topMargin=21 * mm, bottomMargin=17 * mm,
                                 title=cabecera, author="Biblioteca de clases web · ELE")
        self.cabecera = cabecera
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=self.deco)])

    def deco(self, c, doc):
        c.saveState()
        c.setFont("Helvetica-Bold", 7.4)
        c.setFillColor(COBALT)
        c.drawString(17 * mm, A4[1] - 13 * mm, self.cabecera.upper())
        c.setStrokeColor(LINE)
        c.setLineWidth(.7)
        c.line(17 * mm, A4[1] - 15.5 * mm, A4[0] - 17 * mm, A4[1] - 15.5 * mm)
        c.setFont("Helvetica", 7.4)
        c.setFillColor(GREY)
        c.drawString(17 * mm, 11 * mm, "página %d" % doc.page)
        c.drawRightString(A4[0] - 17 * mm, 11 * mm, "Biblioteca de clases web · ELE")
        c.restoreState()


def tabla(data, widths, header=True, zebra=True):
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    st = [("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("TOPPADDING", (0, 0), (-1, -1), 5),
          ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
          ("LEFTPADDING", (0, 0), (-1, -1), 7),
          ("RIGHTPADDING", (0, 0), (-1, -1), 7),
          ("LINEBELOW", (0, 0), (-1, -2), .5, LINE),
          ("BOX", (0, 0), (-1, -1), .9, LINE)]
    if header:
        st += [("BACKGROUND", (0, 0), (-1, 0), SOFT),
               ("LINEBELOW", (0, 0), (-1, 0), 1.2, COBALT)]
    if zebra:
        for i in range(1 + (1 if header else 0), len(data), 2):
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#F6F8FD")))
    t.setStyle(TableStyle(st))
    return t


def caja(titulo, cuerpo, color=TOMATO, fondo=colors.HexColor("#FDF0EE")):
    inner = [[Paragraph(f'<font color="#{color.hexval()[2:]}"><b>{titulo}</b></font>', S["cellb"])],
             [Paragraph(cuerpo, S["cell"])]]
    t = Table(inner, colWidths=[176 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), fondo),
                           ("BOX", (0, 0), (-1, -1), 1.6, color),
                           ("TOPPADDING", (0, 0), (-1, -1), 6),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 10)]))
    return t


def portada(titulo, sub):
    f = [Paragraph(titulo, S["h1"]), Paragraph(sub, S["sub"])]
    t = Table([[Paragraph("Nombre: ______________________________", S["cell"]),
                Paragraph("Fecha: ________________", S["cell"])]],
              colWidths=[110 * mm, 66 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, LINE),
                           ("INNERGRID", (0, 0), (-1, -1), .5, LINE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
                           ("LEFTPADDING", (0, 0), (-1, -1), 9)]))
    f += [t, Spacer(1, 10)]
    return f


def clave_tabla(filas):
    data = [[Paragraph("<b>Ej.</b>", S["cell"]), Paragraph("<b>Respuestas</b>", S["cell"])]]
    for a, b in filas:
        data.append([Paragraph(a, S["cellb"]), Paragraph(b, S["cell"])])
    return tabla(data, [18 * mm, 158 * mm])


def build(path, cab, bloques):
    d = Doc(path, cab)
    d.build(list(bloques))
    print("✅", path)


# ─────────────────────────────────────────────────────────────────────
# TAREA 1 · ME PRESENTO
# ─────────────────────────────────────────────────────────────────────
def tarea_me_presento(path):
    f = []
    f += portada("ME PRESENTO",
                 "Homework · 30 minutes · Saying who you are · Español A0 · ruta Adultos desde cero 2/4")

    f.append(Paragraph("HOW TO USE THIS", S["h2"]))
    f.append(Paragraph(
        "Do it with the sheet in front of you. <b>Page 1 is meant to be copied from</b> — nothing here is a memory "
        "test. Say every sentence out loud as you write it. The writing is only there to make the speaking stick.",
        S["p"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["Español", "Se dice", "English"],
             ["Me llamo Ana.", "meh YA-mo", "My name is Ana."],
             ["Soy de Alemania.", "soy deh", "I'm from Germany."],
             ["Soy profesor.", "soy pro-feh-SOR", "I'm a teacher."],
             ["Vivo en París.", "BEE-bo en", "I live in Paris."],
             ["¿Cómo te llamas?", "KO-mo teh YA-mas", "What's your name?"],
             ["¿De dónde eres?", "deh DON-deh EH-res", "Where are you from?"],
             ["¿A qué te dedicas?", "a keh teh deh-DEE-kas", "What do you do?"],
             ["Encantado / Encantada.", "en-kan-TA-do", "Nice to meet you."]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(filas)], [62 * mm, 52 * mm, 62 * mm]))

    f.append(Paragraph("DOS VERBOS — el único punto de gramática de hoy", S["h2"]))
    dos = [[Paragraph("<b>LLAMARSE</b> — solo el nombre", S["cellb"]),
            Paragraph("<b>SER</b> — todo lo demás", S["cellb"])],
           [Paragraph("me llamo · te llamas · se llama<br/><br/>"
                      "Me llamo Ana.<br/>¿Cómo te llamas?<br/>Se llama Marco.", S["cell"]),
            Paragraph("soy · eres · es<br/><br/>"
                      "Soy de Italia. <i>(origen)</i><br/>Soy ingeniera. <i>(trabajo)</i><br/>"
                      "Es mi mujer. <i>(quién es)</i>", S["cell"])]]
    t = Table(dos, colWidths=[88 * mm, 88 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, TOMATO),
                           ("BOX", (1, 0), (1, -1), 1.6, COBALT),
                           ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#FDF0EE")),
                           ("BACKGROUND", (1, 0), (1, -1), SOFT),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(t)

    f.append(Paragraph("LAS TRAMPAS (the three mistakes everybody makes)", S["h2"]))
    f.append(Paragraph("<b>1.</b> <b>Soy un profesor</b> — no. In Spanish the article disappears with jobs: "
                       "<b>soy profesor</b>, soy estudiante, soy camarera.", S["p"]))
    f.append(Paragraph("<b>2.</b> <b>Soy Ana</b> is possible, but <b>me llamo Ana</b> is what people actually "
                       "say when they introduce themselves. Use llamarse for names and you will never be wrong.", S["p"]))
    f.append(Paragraph("<b>3.</b> Countries and languages: <b>Soy de Alemania</b> (country, capital letter), "
                       "<b>hablo alemán</b> (language, small letter). Don't say «soy Alemania».", S["p"]))

    f.append(PageBreak())

    # ── ejercicio 1
    f.append(Paragraph("1. LLAMARSE O SER — escribe la forma correcta", S["h2"]))
    f.append(Paragraph("Copy from page 1 if you need to. That's what page 1 is for.", S["it"]))
    ej1 = ["Hola, ____________ Pablo. <i>(name)</i>",
           "____________ de Escocia. <i>(origin)</i>",
           "¿Cómo ____________? <i>(and you, your name?)</i>",
           "____________ enfermera. <i>(job)</i>",
           "Ella ____________ Nuria. <i>(her name)</i>",
           "¿De dónde ____________? <i>(and you, where from?)</i>",
           "Él ____________ de México. <i>(his origin)</i>",
           "____________ estudiante. <i>(job)</i>"]
    for i, e in enumerate(ej1, 1):
        f.append(Paragraph(f"{i}. {e}", S["line"]))

    f.append(Paragraph("2. CAZA AL INTRUSO — una línea está mal", S["h2"]))
    f.append(Paragraph("Cross out the wrong one and write it correctly underneath.", S["it"]))
    grupos = [["a) Me llamo Laura.", "b) Soy de Francia.", "c) Soy un abogado.", "d) Vivo en Roma."],
              ["a) ¿Cómo te llamas?", "b) ¿De dónde eres?", "c) ¿A qué te dedicas?", "d) ¿De dónde te llamas?"],
              ["a) Se llama Marco.", "b) Es de Italia.", "c) Es camarero.", "d) Se llama italiano."],
              ["a) Soy profesora.", "b) Me llamo de Berlín.", "c) Vivo en Berlín.", "d) Soy alemana."]]
    for i, g in enumerate(grupos, 1):
        f.append(Paragraph(f"<b>Grupo {i}</b> &nbsp;&nbsp; " + " &nbsp; ".join(g), S["p"]))
        f.append(Paragraph("Bien escrita: " + "_" * 54, S["line"]))

    f.append(PageBreak())

    # ── ejercicio 3
    f.append(Paragraph("3. COMPLETA — ¿qué dices?", S["h2"]))
    f.append(Paragraph("Escribe la frase entera en español.", S["it"]))
    sit = [["Situación", "En español"],
           ["Somebody asks your name. You answer:", ""],
           ["Somebody asks where you are from. You answer:", ""],
           ["Somebody asks what you do. You answer:", ""],
           ["You want to know their name. You ask:", ""],
           ["You want to know where they're from. You ask:", ""],
           ["You have just met them. You say:", ""]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(sit)], [82 * mm, 94 * mm]))

    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Pick the right option and write down its letter. If the six letters make a real "
                       "Spanish word, you got them all right.", S["it"]))
    cod = [["#", "Frase", "A", "B", "Letra"],
           ["1", "Hola, ____ Ana.", "soy = P", "me llamo = N", ""],
           ["2", "____ de Portugal.", "Soy = O", "Me llamo = T", ""],
           ["3", "I'm an engineer.", "Soy un ingeniero = R", "Soy ingeniero = M", ""],
           ["4", "¿Cómo ____?", "te llamas = B", "eres = S", ""],
           ["5", "Él ____ Marco.", "es = D", "se llama = R", ""],
           ["6", "Nice to meet you.", "Encantado = E", "Hasta luego = I", ""]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(cod)], [10 * mm, 52 * mm, 48 * mm, 48 * mm, 18 * mm]))
    f.append(Spacer(1, 6))
    f.append(caja("LA PALABRA SECRETA",
                  "___  ___  ___  ___  ___  ___ &nbsp;&nbsp;&nbsp; "
                  "<i>Six letters. It's the word for what you are doing on this sheet.</i>",
                  COBALT, SOFT))

    f.append(PageBreak())

    # ── ejercicio 5
    f.append(Paragraph("5. TU FICHA — escríbete a ti", S["h2"]))
    f.append(Paragraph("Four sentences. Then read them out loud ten times, standing up.", S["it"]))
    for lbl in ["Me llamo", "Soy de", "Soy", "Vivo en"]:
        f.append(Paragraph(f"<b>{lbl}</b> " + "_" * 56, S["line"]))

    f.append(Paragraph("6. AHORA OTRA PERSONA", S["h2"]))
    f.append(Paragraph("Pick somebody from your family or your work. Write the same four sentences about "
                       "them. Remember: <b>se llama · es de · es · vive en</b>.", S["it"]))
    for _ in range(4):
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(Paragraph("RETO DE VOZ — 30 segundos, sin leer", S["h2"]))
    f.append(Paragraph("Record yourself on your phone introducing yourself: name, where you're from, your job, "
                       "where you live. Send it to your teacher before the next class.", S["p"]))
    f.append(Paragraph("<b>Do it standing up and out loud.</b> Whispering at your desk is not the same skill as "
                       "talking to somebody who has just asked you a question.", S["p"]))

    f.append(Paragraph("BEFORE YOU CLOSE THE FOLDER", S["h2"]))
    auto = [["I can do it", "VERDE fácil", "ÁMBAR a veces", "ROJO todavía no"],
            ["Decir mi nombre sin pensarlo", "", "", ""],
            ["Decir de dónde soy y a qué me dedico", "", "", ""],
            ["Decir mi trabajo sin poner UN delante", "", "", ""],
            ["Hacer las tres preguntas a otra persona", "", "", ""],
            ["Presentar a alguien: se llama, es de, es", "", "", ""]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(auto)], [82 * mm, 31 * mm, 31 * mm, 32 * mm]))
    f.append(Spacer(1, 8))
    f.append(Paragraph("Lo que no he entendido de esta hoja: " + "_" * 46, S["line"]))

    f.append(PageBreak())

    # ── clave
    f.append(Paragraph("CLAVE PARA EL PROFE", S["h1"]))
    f.append(Paragraph("Esta página no es para el alumno. Arráncala o no la imprimas.", S["sub"]))
    f.append(clave_tabla([
        ("1", "1 me llamo · 2 Soy · 3 te llamas · 4 Soy · 5 se llama · 6 eres · 7 es · 8 Soy"),
        ("2", "G1: c) Soy abogado (sin UN) · G2: d) ¿De dónde eres? · G3: d) Es italiano "
              "(la nacionalidad va con ser) · G4: b) Soy de Berlín / Vivo en Berlín"),
        ("3", "1 Me llamo… · 2 Soy de… · 3 Soy… · 4 ¿Cómo te llamas? · 5 ¿De dónde eres? · "
              "6 Encantado / Encantada."),
        ("4", "N-O-M-B-R-E. Respuestas: me llamo, Soy, Soy ingeniero, te llamas, se llama, Encantado."),
        ("5 y 6", "Cuatro frases cada uno. Válido cualquier contenido: se corrige la estructura, no la vida del alumno."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> llamarse frente a ser, y el artículo delante de la profesión. "
                       "Dos cosas. Eso es todo.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> las tildes, el género de la profesión (<i>soy profesor</i> dicho por "
                       "una mujer), ni el orden de las palabras si se entiende. Un adulto A0 que escribe ocho "
                       "frases sobre sí mismo en su segunda semana va muy por delante de lo esperable; si le "
                       "llenas la hoja de rojo, la próxima vez escribe tres.", S["p"]))

    f.append(Paragraph("TRES SEÑALES DE DIAGNÓSTICO", S["h2"]))
    diag = [["Si ves esto", "Qué significa y qué hacer la próxima clase"],
            ["Escribe «Soy un ingeniero» tres o cuatro veces",
             "No es descuido: está traduciendo estructura por estructura desde el inglés. Próxima "
             "clase: no lo expliques otra vez, hazle decir su profesión en voz alta ocho veces seguidas. "
             "Esto se arregla con la boca, no con la explicación."],
            ["La hoja llega perfecta pero no llega el audio",
             "Es el caso más frecuente en adultos. Sabe el idioma y le falta permiso para sonar mal. "
             "Próxima clase: preséntate tú primero con un acento exagerado y equivocándote a propósito. "
             "No mandes más ejercicios escritos hasta que llegue un audio."],
            ["El ejercicio 6 (otra persona) está en blanco o copiado del 5",
             "La tercera persona no se ha quedado, y la sesión 4 de la ruta la necesita. Próxima clase: "
             "empieza con dos minutos de fichas de gente famosa: se llama, es de, es."]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(diag)], [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Empieza la sesión 3 con su propia frase: «Tú eres de ______ … pero hoy no estás en "
                       "______, ¿verdad? Hoy <b>estás</b> aquí.» Ahí entra <i>estar</i> y se abre la sesión "
                       "<b>¿Dónde está?</b> de la ruta Adultos desde cero.", S["p"]))

    build(path, "Me presento · nombre, origen y trabajo · Español A0", f)


# ─────────────────────────────────────────────────────────────────────
# TAREA 2 · ¿DÓNDE ESTÁ?
# ─────────────────────────────────────────────────────────────────────
def tarea_donde_esta(path):
    f = []
    f += portada("¿DÓNDE ESTÁ?",
                 "Homework · 30 minutes · Asking for and understanding directions · Español A0 · "
                 "ruta Adultos desde cero 3/4")

    f.append(Paragraph("HOW TO USE THIS", S["h2"]))
    f.append(Paragraph(
        "Do it with the sheet in front of you. <b>Page 1 is meant to be copied from.</b> Say every sentence out "
        "loud as you write it — and when you say <i>derecha</i> or <i>izquierda</i>, <b>point with your hand.</b> "
        "The gesture is what will save you in the street.", S["p"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["Español", "Se dice", "English"],
             ["Perdone, ¿dónde está el baño?", "per-DO-neh DON-deh es-TA", "Excuse me, where is the toilet?"],
             ["¿Hay una farmacia por aquí?", "ai OO-na far-MA-thya", "Is there a pharmacy near here?"],
             ["Todo recto.", "TO-do REK-to", "Straight on."],
             ["A la derecha.", "a la deh-REH-cha", "On the right."],
             ["A la izquierda.", "a la eeth-kee-ER-da", "On the left."],
             ["Al final de la calle.", "al fee-NAL deh la KA-yeh", "At the end of the street."],
             ["Más despacio, por favor.", "mas des-PA-thee-o", "More slowly, please."],
             ["¿Está lejos?", "es-TA LEH-hos", "Is it far?"]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(filas)], [66 * mm, 52 * mm, 58 * mm]))

    f.append(Paragraph("SER O ESTAR — el único punto de gramática de hoy", S["h2"]))
    dos = [[Paragraph("<b>SER</b> — quién eres, no cambia", S["cellb"]),
            Paragraph("<b>ESTAR</b> — dónde, sí cambia", S["cellb"])],
           [Paragraph("soy · eres · es<br/><br/>Soy Ana.<br/>Soy de Alemania.<br/>Soy profesora.", S["cell"]),
            Paragraph("estoy · estás · está<br/><br/>Estoy en Sevilla.<br/>¿Dónde está el baño?<br/>"
                      "El museo está allí.", S["cell"])]]
    t = Table(dos, colWidths=[88 * mm, 88 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, TOMATO),
                           ("BOX", (1, 0), (1, -1), 1.6, COBALT),
                           ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#FDF0EE")),
                           ("BACKGROUND", (1, 0), (1, -1), SOFT),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(t)
    f.append(Spacer(1, 6))
    f.append(caja("LA REGLA CORTA",
                  "Un sitio siempre va con <b>está</b>. If you hesitate for half a second, say <b>está</b>: "
                  "with places you are right 100% of the time.", COBALT, SOFT))

    f.append(Paragraph("LAS TRAMPAS (the three mistakes everybody makes)", S["h2"]))
    f.append(Paragraph("<b>1.</b> <b>¿Dónde es el baño?</b> — no. A place always goes with <b>está</b>.", S["p"]))
    f.append(Paragraph("<b>2.</b> Don't answer in English when you don't understand the directions. "
                       "Say <b>más despacio, por favor</b>. People slow down. They always do.", S["p"]))
    f.append(Paragraph("<b>3.</b> <b>Derecha</b> is <i>right</i>. <b>Recto</b> is <i>straight on</i>. "
                       "They sound similar and they are the two you will mix up. Say them with your hand.", S["p"]))

    f.append(PageBreak())

    f.append(Paragraph("1. SER O ESTAR — escribe la forma correcta", S["h2"]))
    f.append(Paragraph("Three of these are from the last class. Copy from page 1 if you need to.", S["it"]))
    ej1 = ["¿Dónde ____________ la estación?",
           "Yo ____________ de Portugal.",
           "El cajero ____________ a la derecha.",
           "Ella ____________ profesora.",
           "Hoy ____________ (yo) en Madrid.",
           "¿Dónde ____________ la farmacia, por favor?",
           "¿____________ (tú) en el hotel ahora?",
           "Mi hotel ____________ al final de la calle."]
    for i, e in enumerate(ej1, 1):
        f.append(Paragraph(f"{i}. {e}", S["line"]))

    f.append(Paragraph("2. UNE LA FLECHA CON LA PALABRA", S["h2"]))
    un = [["Dibujo", "Español", "English"],
          ["flecha hacia arriba", "____________________", "____________________"],
          ["flecha hacia la derecha", "____________________", "____________________"],
          ["flecha hacia la izquierda", "____________________", "____________________"],
          ["final de la calle", "____________________", "____________________"]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(un)], [56 * mm, 60 * mm, 60 * mm]))

    f.append(Paragraph("3. CAZA AL INTRUSO — una línea está mal", S["h2"]))
    grupos = [["a) ¿Dónde está el baño?", "b) ¿Dónde está la estación?", "c) ¿Dónde es la farmacia?",
               "d) ¿Dónde está el hotel?"],
              ["a) Todo recto.", "b) A la derecha.", "c) A la izquierda.", "d) A la despacio."],
              ["a) Soy de Irlanda.", "b) Estoy en Sevilla.", "c) Soy en el hotel.", "d) Soy profesor."],
              ["a) Más despacio, por favor.", "b) Otra vez, por favor.", "c) No entiendo.",
               "d) No entiendo, sorry, in English please."]]
    for i, g in enumerate(grupos, 1):
        f.append(Paragraph(f"<b>Grupo {i}</b> &nbsp;&nbsp; " + " &nbsp; ".join(g), S["p"]))
        f.append(Paragraph("Bien escrita: " + "_" * 54, S["line"]))

    f.append(PageBreak())

    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Pick the right option and write down its letter. If the six letters make a real "
                       "Spanish word, you got them all right.", S["it"]))
    cod = [["#", "Frase", "A", "B", "Letra"],
           ["1", "¿Dónde ____ el baño?", "es = P", "está = C"],
           ["2", "Straight on.", "Todo recto = A", "Todo derecho ahora = U"],
           ["3", "Yo ____ de Francia.", "estoy = D", "soy = L"],
           ["4", "On the left.", "A la derecha = T", "A la izquierda = L"],
           ["5", "More slowly, please.", "Más despacio = E", "Más lejos = O"],
           ["6", "Hoy ____ en Madrid.", "soy = N", "estoy = S"]]
    cod = [r + [""] for r in cod[1:]]
    cod = [["#", "Frase", "A", "B", "Letra"]] + cod
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(cod)], [10 * mm, 46 * mm, 50 * mm, 52 * mm, 18 * mm]))
    f.append(Spacer(1, 6))
    f.append(caja("LA PALABRA SECRETA",
                  "___  ___  ___  ___  ___  ___ &nbsp;&nbsp;&nbsp; "
                  "<i>Six letters. It's where you are walking: las ______.</i>", COBALT, SOFT))

    f.append(Paragraph("5. EL MAPA — sigue las instrucciones", S["h2"]))
    f.append(Paragraph("You are at the bottom of the map, in the middle. Write which place you arrive at. "
                       "Use the map from the class if you need to: farmacia, estación, museo, cajero, "
                       "panadería, hotel.", S["it"]))
    mapa = [["Te contestan", "¿Adónde llegas?"],
            ["Todo recto y está a la izquierda.", ""],
            ["Todo recto y a la derecha, al lado de la panadería.", ""],
            ["Al final de la calle, a la izquierda.", ""],
            ["Al final de la calle, a la derecha.", ""],
            ["Todo recto, justo enfrente de ti.", ""],
            ["Al final de la calle, en el centro.", ""]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(mapa)], [110 * mm, 66 * mm]))

    f.append(PageBreak())

    f.append(Paragraph("6. TU DIÁLOGO — te has perdido", S["h2"]))
    f.append(Paragraph("You are looking for the station. Stop somebody, ask, don't understand the answer, "
                       "ask them to slow down, and thank them. Write your four lines.", S["it"]))
    dia = [["Tú", ""],
           ["Un señor", "Todo recto y al final a la derecha."],
           ["Tú", ""],
           ["Un señor", "To-do rec-to… y al fi-nal… a la de-re-cha."],
           ["Tú", ""],
           ["Un señor", "No, cinco minutos andando."],
           ["Tú", ""]]
    f.append(tabla([[Paragraph(a, S["cellb"]), Paragraph(b if b else "_" * 58, S["cell"])]
                    for a, b in dia], [28 * mm, 148 * mm], header=False))

    f.append(Paragraph("RETO DE VOZ — 30 segundos, sin leer", S["h2"]))
    f.append(Paragraph("Open the map of your own city. Record yourself explaining how to get "
                       "<b>from your house to the bakery</b>: todo recto, a la derecha, al final de la calle. "
                       "Send it to your teacher before the next class.", S["p"]))
    f.append(Paragraph("<b>Say it with your hand,</b> even alone at home. The hand is what will come back to "
                       "you in the street when the words don't.", S["p"]))

    f.append(Paragraph("BEFORE YOU CLOSE THE FOLDER", S["h2"]))
    auto = [["I can do it", "VERDE fácil", "ÁMBAR a veces", "ROJO todavía no"],
            ["Parar a alguien: Perdone, ¿dónde está…?", "", "", ""],
            ["Elegir entre soy y estoy sin pensarlo", "", "", ""],
            ["Entender derecha / izquierda al oírlas", "", "", ""],
            ["Decir «más despacio» en vez de callarme", "", "", ""],
            ["Explicar un camino con tres instrucciones", "", "", ""]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(auto)], [82 * mm, 31 * mm, 31 * mm, 32 * mm]))
    f.append(Spacer(1, 8))
    f.append(Paragraph("Lo que no he entendido de esta hoja: " + "_" * 46, S["line"]))

    f.append(PageBreak())

    f.append(Paragraph("CLAVE PARA EL PROFE", S["h1"]))
    f.append(Paragraph("Esta página no es para el alumno. Arráncala o no la imprimas.", S["sub"]))
    f.append(clave_tabla([
        ("1", "1 está · 2 soy · 3 está · 4 es · 5 estoy · 6 está · 7 Estás · 8 está"),
        ("2", "Todo recto / straight on · A la derecha / on the right · A la izquierda / on the left · "
              "Al final de la calle / at the end of the street"),
        ("3", "G1: c) ¿Dónde está la farmacia? · G2: d) no existe · G3: c) Estoy en el hotel · "
              "G4: d) pedir inglés rompe la regla de la clase"),
        ("4", "C-A-L-L-E-S. Respuestas: está, Todo recto, soy, A la izquierda, Más despacio, estoy. "
              "Si le sale otra cosa, el fallo casi siempre está en el ítem 3: <i>soy</i> de Francia es origen, no lugar."),
        ("5", "1 cajero · 2 hotel · 3 farmacia · 4 museo · 5 panadería · 6 estación"),
        ("6", "Válido: «Perdone, ¿dónde está la estación?» / «Más despacio, por favor.» / "
              "«Todo recto y a la derecha. ¿Está lejos?» / «Muchas gracias, muy amable.»"),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> ser frente a estar cuando hay un lugar, y que en el diálogo aparezca "
                       "<b>más despacio, por favor</b>. Dos cosas.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> los artículos, las tildes, ni <i>a la derecha</i> escrito sin la "
                       "<i>a</i>. Tampoco corrijas <i>estoy en Madrid</i> frente a <i>vivo en Madrid</i>: las "
                       "dos son verdad y discutirlo hoy no le sirve de nada.", S["p"]))

    f.append(Paragraph("TRES SEÑALES DE DIAGNÓSTICO", S["h2"]))
    diag = [["Si ves esto", "Qué significa y qué hacer la próxima clase"],
            ["El ejercicio 5 (el mapa) tiene tres o más fallos",
             "No es el vocabulario: es que no separa <i>derecha</i> de <i>recto</i> al oírlas. Próxima clase: "
             "dos minutos de solo esas dos palabras, tú las dices en desorden y él levanta la mano "
             "correspondiente. Nada de escribir."],
            ["En el diálogo escribe «sorry» o pide inglés",
             "Todavía no cree que pueda sostener el turno. Próxima clase: haz el roleplay hablando tú "
             "deliberadamente rápido tres veces seguidas hasta que use la frase de rescate sin pensar. "
             "Es el objetivo real de esta sesión, por encima de la gramática."],
            ["Acierta todo el papel y el audio dura diez segundos",
             "No encadena: dice frases sueltas. Próxima clase: empieza pidiéndole el mismo recorrido "
             "otra vez, pero con la condición de que no puede parar. Cronómetro de 30 segundos a la vista."]]
    f.append(tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                    for i, r in enumerate(diag)], [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Abre la sesión 4 mandándole a una panadería que está a la derecha. Cuando llegue, "
                       "el precio: «Son tres euros con cuarenta.» Ahí se ve que le faltan los números y "
                       "entra la última sesión de la ruta, <b>De compras</b>.", S["p"]))

    build(path, "¿Dónde está? · preguntar direcciones · Español A0", f)


if __name__ == "__main__":
    import sys
    d = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea_me_presento(d + "/clase-A0-me-presento.pdf")
    tarea_donde_esta(d + "/clase-A0-donde-esta.pdf")
