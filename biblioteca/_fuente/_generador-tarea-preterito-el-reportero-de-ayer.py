#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera la tarea en PDF de la clase nueva de la ruta «Contando mi semana»:

    clase-preterito-el-reportero-de-ayer.pdf · pretérito regular (-ar/-er/-ir) · 11-13 años · formato normal

Formato normal (a partir de 9 años): chuleta, trampas, seis ejercicios en dificultad
creciente, código secreto autocorregible, reto de voz, autoevaluación y clave.
Mismo molde que _generador-tareas-A1.py.

Uso:  python3 _generador-tarea-preterito-el-reportero-de-ayer.py [carpeta_de_salida]
"""
import sys, os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta (tema reportero · rojo de titular) ───────────────────────
DEEP = colors.HexColor("#2A1B3D")
GREY = colors.HexColor("#6B6478")
ROJO = colors.HexColor("#C0392B")
ROJO_S = colors.HexColor("#FBE6E3")
AZUL = colors.HexColor("#1A5FA8")
AZUL_S = colors.HexColor("#E4EEFA")
SELVA = colors.HexColor("#1F8A4C")
SELVA_S = colors.HexColor("#E2F4E8")
BORDE = colors.HexColor("#DCD6E4")

ACENTO = ROJO
FONDO = ROJO_S

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=26, leading=28, textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13, textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15, textColor=ROJO,
                         spaceBefore=14, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=9.8, leading=13.2, textColor=DEEP, spaceAfter=5),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12, textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.2, leading=11.6, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=11.8, textColor=DEEP),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.4, leading=22, textColor=DEEP, spaceAfter=1),
}


def hexc(c):
    return c.hexval()[2:]


class Doc(BaseDocTemplate):
    def __init__(self, path, cabecera):
        BaseDocTemplate.__init__(self, path, pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
                                 topMargin=21 * mm, bottomMargin=17 * mm,
                                 title=cabecera, author="Biblioteca de clases web · ELE")
        self.cabecera = cabecera
        self.acento = ACENTO
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=self.deco)])

    def deco(self, c, doc):
        c.saveState()
        c.setFont("Helvetica-Bold", 7.4)
        c.setFillColor(self.acento)
        c.drawString(17 * mm, A4[1] - 13 * mm, self.cabecera.upper())
        c.setStrokeColor(BORDE)
        c.setLineWidth(.7)
        c.line(17 * mm, A4[1] - 15.5 * mm, A4[0] - 17 * mm, A4[1] - 15.5 * mm)
        c.setFont("Helvetica", 7.4)
        c.setFillColor(GREY)
        c.drawString(17 * mm, 11 * mm, "página %d" % doc.page)
        c.drawRightString(A4[0] - 17 * mm, 11 * mm, "Biblioteca de clases web · ELE")
        c.restoreState()


# ── piezas comunes ───────────────────────────────────────────────────
def tabla(data, widths, header=True, zebra=True):
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    st = [("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
          ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7),
          ("LINEBELOW", (0, 0), (-1, -2), .5, BORDE), ("BOX", (0, 0), (-1, -1), .9, BORDE)]
    if header:
        st += [("BACKGROUND", (0, 0), (-1, 0), FONDO), ("LINEBELOW", (0, 0), (-1, 0), 1.2, ACENTO)]
    if zebra:
        for i in range(1 + (1 if header else 0), len(data), 2):
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#F8F6FA")))
    t.setStyle(TableStyle(st))
    return t


def fila_tabla(filas, widths):
    return tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                  for i, r in enumerate(filas)], widths)


def caja(titulo, cuerpo, color=ROJO, fondo=ROJO_S):
    inner = [[Paragraph('<font color="#%s"><b>%s</b></font>' % (hexc(color), titulo), S["cellb"])],
             [Paragraph(cuerpo, S["cell"])]]
    t = Table(inner, colWidths=[176 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), fondo), ("BOX", (0, 0), (-1, -1), 1.6, color),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10)]))
    return t


def dos_columnas(tit_a, txt_a, col_a, fondo_a, tit_b, txt_b, col_b, fondo_b):
    dos = [[Paragraph("<b>%s</b>" % tit_a, S["cellb"]), Paragraph("<b>%s</b>" % tit_b, S["cellb"])],
           [Paragraph(txt_a, S["cell"]), Paragraph(txt_b, S["cell"])]]
    t = Table(dos, colWidths=[88 * mm, 88 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, col_a), ("BOX", (1, 0), (1, -1), 1.6, col_b),
                           ("BACKGROUND", (0, 0), (0, -1), fondo_a), ("BACKGROUND", (1, 0), (1, -1), fondo_b),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    return t


def portada(titulo, sub):
    f = [Paragraph(titulo, S["h1"]), Paragraph(sub, S["sub"])]
    t = Table([[Paragraph("Nombre: ______________________________", S["cell"]),
                Paragraph("Fecha: ________________", S["cell"])]], colWidths=[110 * mm, 66 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, BORDE), ("INNERGRID", (0, 0), (-1, -1), .5, BORDE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
                           ("LEFTPADDING", (0, 0), (-1, -1), 9)]))
    return f + [t, Spacer(1, 10)]


def cbox():
    t = Table([[""]], colWidths=[5.5 * mm], rowHeights=[5.5 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, GREY),
                           ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0)]))
    return t


def marcar(items, col_a, col_b):
    data = [[Paragraph("<b>#</b>", S["cell"]), Paragraph("<b>Frase</b>", S["cell"]),
             Paragraph("<b>%s</b>" % col_a, S["cell"]), Paragraph("<b>%s</b>" % col_b, S["cell"])]]
    for i, t in enumerate(items, 1):
        data.append([Paragraph(str(i), S["cell"]), Paragraph(t, S["cell"]), cbox(), cbox()])
    return tabla(data, [10 * mm, 116 * mm, 25 * mm, 25 * mm])


def huecos(items):
    return [Paragraph("%d. %s" % (i, t), S["line"]) for i, t in enumerate(items, 1)]


def intrusos(grupos):
    f = []
    for i, g in enumerate(grupos, 1):
        f.append(Paragraph("<b>Grupo %d</b> &nbsp;&nbsp; %s" % (i, " &nbsp; ".join(g)), S["p"]))
        f.append(Paragraph("La frase mala, bien escrita: " + "_" * 44, S["line"]))
    return f


def codigo(items, pista, n_letras):
    data = [[Paragraph("<b>#</b>", S["cell"]), Paragraph("<b>Frase</b>", S["cell"]),
             Paragraph("<b>A</b>", S["cell"]), Paragraph("<b>B</b>", S["cell"]), Paragraph("<b>Letra</b>", S["cell"])]]
    for i, (frase, a, b) in enumerate(items, 1):
        data.append([Paragraph(str(i), S["cell"]), Paragraph(frase, S["cell"]),
                     Paragraph(a, S["cell"]), Paragraph(b, S["cell"]), Paragraph("", S["cell"])])
    t = tabla(data, [10 * mm, 66 * mm, 41 * mm, 41 * mm, 18 * mm])
    return [t, Spacer(1, 6),
            caja("LA PALABRA SECRETA", "&nbsp;&nbsp;".join(["___"] * n_letras) +
                 " &nbsp;&nbsp;&nbsp; <i>%s</i>" % pista, ACENTO, FONDO)]


def voz_y_semaforo(reto, ingles, filas):
    f = [Paragraph("RETO DE VOZ — 30 segundos, sin leer el papel", S["h2"]),
         caja("GRÁBATE Y MÁNDAMELO ANTES DE LA PRÓXIMA CLASE", reto + "<br/><i>" + ingles + "</i>", ACENTO, FONDO)]
    sem = [[Paragraph("<b>%s</b>" % c, S["cell"]) for c in ["", "Lo hago solo", "Dudo un poco", "Necesito ayuda"]]]
    for fila in filas:
        sem.append([Paragraph(fila, S["cell"]), cbox(), cbox(), cbox()])
    f.append(KeepTogether([Paragraph("¿CÓMO HA IDO?", S["h2"]),
                           tabla(sem, [88 * mm, 30 * mm, 30 * mm, 28 * mm]),
                           Paragraph("Lo que NO he entendido y quiero preguntar en clase:", S["h2"]),
                           Paragraph("_" * 78, S["line"])]))
    return f


def clave_tabla(filas):
    data = [[Paragraph("<b>Ej.</b>", S["cell"]), Paragraph("<b>Respuestas</b>", S["cell"])]]
    for a, b in filas:
        data.append([Paragraph(a, S["cellb"]), Paragraph(b, S["cell"])])
    return tabla(data, [18 * mm, 158 * mm])


def build(path, cab, bloques):
    Doc(path, cab).build(list(bloques))
    print("✅", path)


# ─────────────────────────────────────────────────────────────────────
# TAREA · EL REPORTERO DE AYER — pretérito regular
# ─────────────────────────────────────────────────────────────────────
def tarea_reportero(path):
    f = portada("EL REPORTERO DE AYER",
                "Tarea · 30-40 minutos · pretérito regular (-ar, -er, -ir) · Español A2 · 11-13 años")

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph(
        "Hazla con esta hoja delante. <b>La página 1 está para copiar de ella</b>: no es un examen de memoria. "
        "Antes de escribir el verbo, di la frase en voz alta. Si suena a <b>ayer</b>, es pretérito. "
        "Si suena a <b>siempre</b>, es presente.", S["p"]))
    f.append(Paragraph("<i>Do it with page 1 in front of you — copying from it is allowed and expected.</i>", S["it"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["yo / tú / él", "-AR (hablar)", "-ER (comer)", "-IR (escribir)"],
             ["yo", "habl<b>é</b>", "com<b>í</b>", "escrib<b>í</b>"],
             ["tú", "hablaste", "comiste", "escribiste"],
             ["él / ella", "habl<b>ó</b>", "com<b>ió</b>", "escrib<b>ió</b>"],
             ["nosotros", "hablamos", "comimos", "escribimos"],
             ["vosotros", "hablasteis", "comisteis", "escribisteis"],
             ["ellos", "hablaron", "comieron", "escribieron"]]
    f.append(fila_tabla(filas, [34 * mm, 47 * mm, 47 * mm, 48 * mm]))

    f.append(Paragraph("EL TRUCO — la tilde marca yo y él/ella", S["h2"]))
    f.append(dos_columnas(
        "LLEVA TILDE",
        "<b>yo</b> habl<b>é</b>, com<b>í</b>, escrib<b>í</b><br/>"
        "<b>él / ella</b> habl<b>ó</b>, com<b>ió</b>, escrib<b>ió</b><br/>"
        "<i>Sin la tilde, «hablo» y «trabajo» son presente, no pasado.</i>",
        ROJO, ROJO_S,
        "SIN TILDE",
        "tú hablaste, comiste, escribiste<br/>nosotros hablamos, comimos, escribimos<br/>"
        "vosotros / ellos también van sin tilde",
        AZUL, AZUL_S))
    f.append(Spacer(1, 8))
    f.append(caja("LOS -ER Y LOS -IR VAN JUNTOS",
                  "Comer y escribir se conjugan exactamente igual en pretérito. Aprende una sola tabla, no dos: "
                  "com<b>í</b> / escrib<b>í</b>, comiste / escribiste, com<b>ió</b> / escrib<b>ió</b>…<br/>"
                  "<i>-er and -ir verbs share the same preterite endings. Learn one table, not two.</i>",
                  ROJO, ROJO_S))

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Olvidar la tilde en yo y en él/ella.</b> «El sábado ella trabajo mucho» está mal: "
                       "sin la tilde, «trabajo» es presente («yo trabajo»). Tiene que ser «ella trabaj<b>ó</b>».", S["p"]))
    f.append(Paragraph("<b>2. Añadir una -s de más en tú.</b> «Tú comistes» está mal. En español «tú» nunca lleva "
                       "esa -s final: es «tú com<b>iste</b>», aunque en inglés <i>you ate</i> suene parecido a un plural.", S["p"]))
    f.append(Paragraph("<b>3. Mezclar las terminaciones de -ar con las de -er/-ir.</b> «Yo hablí» o «yo comé» "
                       "están mal: cada familia tiene sus propias terminaciones y no se cambian entre sí.", S["p"]))

    f.append(PageBreak())

    f.append(Paragraph("1. ¿PRETÉRITO O PRESENTE? — marca la casilla", S["h2"]))
    f.append(Paragraph("Mira la palabra que indica el tiempo (ayer, siempre, todos los días…), no solo el verbo.", S["it"]))
    f.append(marcar(["Ayer hablé con mi abuela.", "Todos los sábados como pizza.",
                     "El año pasado viví en Perú.", "Mi hermano estudia mucho.",
                     "Anoche bebí mucha agua.", "Mis padres trabajan mucho.",
                     "La semana pasada escribí un cuento.", "Ella escucha música todos los días."],
                    "PRETÉRITO", "PRESENTE"))

    f.append(Paragraph("2. ESCRIBE LA FRASE ENTERA", S["h2"]))
    f.append(Paragraph("Conjuga el verbo en pretérito con el sujeto y la información que se dan. "
                       "Ejemplo: yo / mirar / la tele anoche → <i>Yo miré la tele anoche.</i>", S["it"]))
    f += huecos(["yo / trabajar / el sábado pasado → ________________________________________",
                 "tú / comer / mucho anoche → ________________________________________",
                 "ella / escribir / una carta la semana pasada → ________________________________________",
                 "nosotros / estudiar / juntos ayer → ________________________________________",
                 "ellos / beber / zumo en la fiesta → ________________________________________",
                 "yo / vivir / dos años en Chile → ________________________________________"])

    f.append(Paragraph("3. CAZA AL INTRUSO — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += intrusos([["a) Yo hablé con ella.", "b) Tú comistes mucho.", "c) Ella trabajó ayer.",
                    "d) Nosotros vivimos en Lima un año."],
                   ["a) Él escribió una carta.", "b) Yo bebí agua.", "c) Tú estudiastes toda la noche.",
                    "d) Ellos llegaron tarde."],
                   ["a) Ella escribio el examen.", "b) Yo llegué temprano.", "c) Nosotros comimos juntos.",
                    "d) Tú hablaste rápido."],
                   ["a) Yo trabajé el domingo.", "b) Él trabajo mucho ese día.", "c) Tú viviste en España.",
                    "d) Ellos comieron pizza."]])

    f.append(PageBreak())
    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si al final sale una palabra de verdad, "
                       "lo tienes todo bien. <i>If the word makes no sense, one answer is wrong.</i>", S["it"]))
    f += codigo([("Ayer yo ______ con mi amigo.", "hablé = P", "hablo = X"),
                 ("Ella ______ una carta.", "escribió = A", "escribe = Z"),
                 ("Tú ______ demasiado en la fiesta.", "comiste = S", "comistes = Q"),
                 ("Ellos ______ tarde el viernes.", "trabajaron = A", "trabajarón = M"),
                 ("Yo ______ dos años en Chile.", "viví = D", "vivi = N"),
                 ("Ellas ______ todo el zumo.", "bebieron = O", "bebieran = K")],
                "Seis letras. Es lo que ya ocurrió: lo contrario de «el futuro».", 6)

    f.append(Paragraph("5. TRADUCE — ojo con la interferencia del inglés", S["h2"]))
    f.append(Paragraph("Frase entera en español. Acuérdate de la trampa 2: tú nunca lleva -s de más.", S["it"]))
    for e in ["I talked to my friend yesterday.", "You ate a lot at the party.",
              "She wrote a letter last week.", "We lived in Mexico for two years.",
              "I worked all weekend."]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(PageBreak())

    f.append(Paragraph("6. LO QUE HICISTE TÚ — seis frases", S["h2"]))
    f.append(Paragraph("Sobre la semana pasada. <b>Tres con verbos -ar</b> y <b>tres con verbos -er/-ir</b>. "
                       "Subraya la tilde de yo y de él/ella cuando aparezca.", S["it"]))
    for _ in range(6):
        f.append(Paragraph("_" * 78, S["line"]))

    f += voz_y_semaforo("En 30 segundos y sin leer el papel: cuenta qué hiciste ayer, con al menos cuatro "
                        "verbos regulares distintos (mezcla -ar con -er/-ir).",
                        "Record it on your phone and send it to me before the next class.",
                        ["Sé cuándo llevar tilde en yo y en él/ella",
                         "No añado una -s de más en tú (comiste, no comistes)",
                         "Digo lo que pasó ayer sin mirar el papel"])

    f.append(PageBreak())

    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(clave_tabla([
        ("1", "PRETÉRITO: 1, 3, 5, 7 &nbsp;·&nbsp; PRESENTE: 2, 4, 6, 8"),
        ("2", "1 Yo trabajé el sábado pasado. · 2 Tú comiste mucho anoche. · 3 Ella escribió una carta la semana "
              "pasada. · 4 Nosotros estudiamos juntos ayer. · 5 Ellos bebieron zumo en la fiesta. · "
              "6 Yo viví dos años en Chile."),
        ("3", "G1: b → Tú comiste mucho. · G2: c → Tú estudiaste toda la noche. · "
              "G3: a → Ella escribió el examen. · G4: b → Él trabajó mucho ese día."),
        ("4", "P · A · S · A · D · O → <b>PASADO</b>"),
        ("5", "Hablé con mi amigo ayer. / Tú comiste mucho en la fiesta. / Ella escribió una carta la semana "
              "pasada. / Nosotros vivimos en México dos años. / Trabajé todo el fin de semana."),
        ("6", "Libre. Se corrige solo la tilde de yo/él y que no aparezca «-stes» en tú."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> la tilde que falta en yo y en él/ella, y la -s de más en tú "
                       "(«comistes»). Nada más.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> la letra, el vocabulario elegido, ni si falta un artículo. "
                       "Si en el 6 escribe «yo trabaje» sin tilde pero se le oye bien al hablar, cuenta como "
                       "acierto de conjugación: la tilde escrita se trabaja copiando, no tachando.", S["p"]))

    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(fila_tabla([
        ["Lo que ves", "Lo que significa y qué hacer"],
        ["Acierta el 1 pero falla el 3",
         "Reconoce el pretérito cuando lo lee, pero no lo produce solo. Próxima clase: repasad la actividad 02 "
         "(la tilde) en voz alta antes de seguir con los irregulares."],
        ["Pone «-stes» en tú siempre",
         "Es la interferencia del inglés «you» y cuesta quitarla. Próxima clase: cinco minutos del duelo "
         "contra el profe, solo con frases en «tú»."],
        ["Lo escribe todo bien pero el audio dura diez segundos",
         "Sabe la regla y no la usa hablando. Próxima clase: la actividad 07 (dilo en voz alta) entera, "
         "sin corregir durante, y una sola corrección al final."]], [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Pregúntale qué hizo ayer alguien de su familia (él/ella). Va a intentar regularizar "
                       "un verbo como «ir» o «hacer», y ahí está la puerta de la próxima clase: los pretéritos "
                       "irregulares más frecuentes (fue, hizo, tuvo, estuvo, dijo, vio).", S["p"]))

    build(path, "El Reportero de Ayer · pretérito regular · Español A2", f)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    os.makedirs(out, exist_ok=True)
    tarea_reportero(os.path.join(out, "clase-preterito-el-reportero-de-ayer.pdf"))
