#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera las tareas en PDF de las dos clases A2 para niños de 9 a 11 años:

    clase-pasado-la-capsula-del-sabado.pdf   · el pretérito indefinido regular
    clase-imperfecto-el-album-de-ulo.pdf     · el imperfecto (antes / ahora)

Formato normal (a partir de 9 años): 5 páginas — chuleta, trampas, seis ejercicios
en dificultad creciente, código secreto autocorregible, reto de voz, autoevaluación
y clave para el profe. Mismo molde que _generador-tareas-A0.py.

Uso:  python3 _generador-tareas-A2-ninos.py [carpeta_de_salida]
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta ───────────────────────────────────────────────────────────
VERDE = colors.HexColor("#137A5C")
DEEP = colors.HexColor("#12233A")
SOFT = colors.HexColor("#DFF3EA")
TOMATO = colors.HexColor("#E23D28")
GREY = colors.HexColor("#5C6B8A")
LINE = colors.HexColor("#CBDCD6")
MORADO = colors.HexColor("#6D3F8F")
LILA = colors.HexColor("#EFE6F7")

ACENTO = VERDE   # se cambia por tarea
FONDO = SOFT
BORDE = LINE

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=26, leading=28,
                         textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13,
                          textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15,
                         textColor=VERDE, spaceBefore=14, spaceAfter=6),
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


def set_color(principal, fondo):
    """Cambia el color de toda la tarea (una por clase)."""
    global ACENTO, FONDO
    ACENTO = principal
    FONDO = fondo
    S["h2"].textColor = principal


class Doc(BaseDocTemplate):
    def __init__(self, path, cabecera):
        BaseDocTemplate.__init__(self, path, pagesize=A4,
                                 leftMargin=17 * mm, rightMargin=17 * mm,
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


def tabla(data, widths, header=True, zebra=True):
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    st = [("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("TOPPADDING", (0, 0), (-1, -1), 5),
          ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
          ("LEFTPADDING", (0, 0), (-1, -1), 7),
          ("RIGHTPADDING", (0, 0), (-1, -1), 7),
          ("LINEBELOW", (0, 0), (-1, -2), .5, BORDE),
          ("BOX", (0, 0), (-1, -1), .9, BORDE)]
    if header:
        st += [("BACKGROUND", (0, 0), (-1, 0), FONDO),
               ("LINEBELOW", (0, 0), (-1, 0), 1.2, ACENTO)]
    if zebra:
        for i in range(1 + (1 if header else 0), len(data), 2):
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#F6F8FD")))
    t.setStyle(TableStyle(st))
    return t


def fila_tabla(filas, widths):
    return tabla([[Paragraph(c, S["cellb"] if i == 0 else S["cell"]) for c in r]
                  for i, r in enumerate(filas)], widths)


def caja(titulo, cuerpo, color=TOMATO, fondo=colors.HexColor("#FDF0EE")):
    inner = [[Paragraph('<font color="#%s"><b>%s</b></font>' % (color.hexval()[2:], titulo), S["cellb"])],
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
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, BORDE),
                           ("INNERGRID", (0, 0), (-1, -1), .5, BORDE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 9),
                           ("LEFTPADDING", (0, 0), (-1, -1), 9)]))
    f += [t, Spacer(1, 10)]
    return f


def cbox():
    """Casilla de verdad, dibujada. Los caracteres tipo ☐ salen como un cuadro negro."""
    t = Table([[""]], colWidths=[5.5 * mm], rowHeights=[5.5 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, GREY),
                           ("LEFTPADDING", (0, 0), (-1, -1), 0),
                           ("RIGHTPADDING", (0, 0), (-1, -1), 0)]))
    return t


def marcar(items, col_a, col_b):
    """Ejercicio de reconocer: una frase y dos casillas."""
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
             Paragraph("<b>A</b>", S["cell"]), Paragraph("<b>B</b>", S["cell"]),
             Paragraph("<b>Letra</b>", S["cell"])]]
    for i, (frase, a, b) in enumerate(items, 1):
        data.append([Paragraph(str(i), S["cell"]), Paragraph(frase, S["cell"]),
                     Paragraph(a, S["cell"]), Paragraph(b, S["cell"]), Paragraph("", S["cell"])])
    t = tabla(data, [10 * mm, 66 * mm, 41 * mm, 41 * mm, 18 * mm])
    return [t, Spacer(1, 6),
            caja("LA PALABRA SECRETA",
                 "&nbsp;&nbsp;".join(["___"] * n_letras) + " &nbsp;&nbsp;&nbsp; <i>%s</i>" % pista,
                 ACENTO, FONDO)]


def voz_y_semaforo(reto, ingles):
    f = [Paragraph("RETO DE VOZ — 30 segundos, sin leer el papel", S["h2"]),
         caja("GRÁBATE Y MÁNDAMELO ANTES DE LA PRÓXIMA CLASE", reto + "<br/><i>" + ingles + "</i>",
              ACENTO, FONDO),
         ]
    cab = [Paragraph("<b>%s</b>" % c, S["cell"]) for c in
           ["", "Lo hago solo", "Dudo un poco", "Necesito ayuda"]]
    sem = [cab]
    for fila in ["Sé cuándo va el pasado y cuándo el presente",
                 "Escribo bien la terminación del verbo",
                 "Hablo de mí sin mirar el papel"]:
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
    d = Doc(path, cab)
    d.build(list(bloques))
    print("✅", path)


# ─────────────────────────────────────────────────────────────────────
# TAREA 1 · LA CÁPSULA DEL SÁBADO — pretérito indefinido regular
# ─────────────────────────────────────────────────────────────────────
def tarea_capsula(path):
    set_color(VERDE, SOFT)
    f = []
    f += portada("LA CÁPSULA DEL SÁBADO",
                 "Tarea · 30-40 minutos · el pasado: jugué, comí, salí · Español A2 · 9-11 años")

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph(
        "Hazla con esta hoja delante. <b>La página 1 está para copiar de ella</b>: no es un examen de memoria. "
        "Di cada frase en voz alta mientras la escribes. Escribir sirve para que la terminación se te quede.",
        S["p"]))
    f.append(Paragraph("<i>Do it with page 1 in front of you — copying from it is allowed and expected.</i>",
                       S["it"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["Infinitivo", "yo (ayer)", "él / ella (ayer)", "English"],
             ["jugar", "jugué", "jugó", "played"],
             ["bailar", "bailé", "bailó", "danced"],
             ["estudiar", "estudié", "estudió", "studied"],
             ["nadar", "nadé", "nadó", "swam"],
             ["montar", "monté", "montó", "rode"],
             ["comer", "comí", "comió", "ate"],
             ["beber", "bebí", "bebió", "drank"],
             ["correr", "corrí", "corrió", "ran"],
             ["salir", "salí", "salió", "went out"],
             ["subir", "subí", "subió", "went up"]]
    f.append(fila_tabla(filas, [44 * mm, 44 * mm, 44 * mm, 44 * mm]))

    f.append(Paragraph("EL TRUCO — solo hay que mirar dos letras", S["h2"]))
    dos = [[Paragraph("<b>Verbos en -AR</b>", S["cellb"]),
            Paragraph("<b>Verbos en -ER y en -IR</b>", S["cellb"])],
           [Paragraph("yo \u2192 <b>-é</b> &nbsp;&nbsp; él/ella \u2192 <b>-ó</b><br/><br/>"
                      "jugar \u2192 jugu<b>é</b> / jug<b>ó</b><br/>bailar \u2192 bail<b>é</b> / bail<b>ó</b>",
                      S["cell"]),
            Paragraph("yo \u2192 <b>-í</b> &nbsp;&nbsp; él/ella \u2192 <b>-ió</b><br/><br/>"
                      "comer \u2192 com<b>í</b> / com<b>ió</b><br/>salir \u2192 sal<b>í</b> / sal<b>ió</b>",
                      S["cell"])]]
    t = Table(dos, colWidths=[88 * mm, 88 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, TOMATO),
                           ("BOX", (1, 0), (1, -1), 1.6, VERDE),
                           ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#FDF0EE")),
                           ("BACKGROUND", (1, 0), (1, -1), SOFT),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(t)
    f.append(Spacer(1, 8))
    f.append(caja("PALABRAS QUE AVISAN DE QUE ES PASADO",
                  "ayer · anoche · el sábado · el fin de semana · la semana pasada · el año pasado"
                  "<br/><i>When you see one of these, the verb has to change.</i>",
                  VERDE, SOFT))

    f.append(PageBreak())

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Poner el presente con una palabra de ayer.</b> «Ayer yo <b>juego</b>» está mal. "
                       "Si dices <i>ayer</i>, el verbo también tiene que ir a ayer: «Ayer <b>jugué</b>».", S["p"]))
    f.append(Paragraph("<b>2. Olvidar la tilde.</b> <b>hablo</b> = ahora, yo. <b>habló</b> = ayer, él. "
                       "Es la misma palabra y la tilde lo cambia todo. Ponla siempre.", S["p"]))
    f.append(Paragraph("<b>3. jugar \u2192 jug<b>u</b>é</b>, con U. Se escribe con u para que suene «gue». "
                       "Pero <b>jugó</b> va sin u.", S["p"]))

    # ── 1
    f.append(Paragraph("1. ¿AYER O AHORA? — marca la casilla", S["h2"]))
    f.append(Paragraph("Mira solo el final del verbo. No hace falta escribir nada.", S["it"]))
    f.append(marcar(["Corrí en el parque.", "Como pizza los viernes.", "Bailé en la fiesta.",
                     "Estudio mates todos los días.", "Bebí un zumo de naranja.",
                     "Nado en la piscina del barrio.", "Monté en bici con mi primo.",
                     "Escucho música en el coche."], "AYER", "AHORA"))

    # ── 2
    f.append(Paragraph("2. COMPLETA — el verbo va entre paréntesis", S["h2"]))
    f.append(Paragraph("Escribe el verbo en pasado. Fíjate en quién hace la acción: ¿yo, o él/ella?", S["it"]))
    f += huecos(["Ayer yo ______________ al fútbol con mis amigos. <i>(jugar)</i>",
                 "El sábado mi hermano ______________ pizza. <i>(comer)</i>",
                 "Anoche yo ______________ un zumo antes de dormir. <i>(beber)</i>",
                 "El domingo mi madre ______________ en bici. <i>(montar)</i>",
                 "Ayer yo ______________ con mi familia. <i>(salir)</i>",
                 "El lunes mi amiga ______________ en el parque. <i>(correr)</i>",
                 "La semana pasada yo ______________ mates. <i>(estudiar)</i>",
                 "El viernes mi padre ______________ en la piscina. <i>(nadar)</i>"])

    f.append(PageBreak())

    # ── 3
    f.append(Paragraph("3. CAZA AL INTRUSO — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += intrusos([["a) Ayer comí pizza.", "b) Ayer juego al fútbol.", "c) Anoche bailé.", "d) El sábado corrí."],
                  ["a) Mi hermano comió.", "b) Mi prima nadó.", "c) Mi padre montó.", "d) Mi madre bailé."],
                  ["a) Yo salí el viernes.", "b) Yo bebí un zumo.", "c) Yo subió al árbol.", "d) Yo estudié mates."],
                  ["a) El domingo escuché música.", "b) Todos los días corro.",
                   "c) La semana pasada estudio.", "d) Ayer monté en bici."]])

    # ── 4
    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si al final sale una palabra de verdad, "
                       "lo tienes todo bien. <i>If the word makes no sense, one answer is wrong.</i>", S["it"]))
    f += codigo([("Ayer ______ al fútbol.", "juego = P", "jugué = S"),
                 ("Mi hermano ______ pizza.", "comió = A", "comí = R"),
                 ("Anoche yo ______ un zumo.", "bebió = T", "bebí = B"),
                 ("El sábado yo ______ en el parque.", "corrí = A", "corro = E"),
                 ("Mi madre ______ en la fiesta.", "bailé = U", "bailó = D"),
                 ("La semana pasada ______ mates.", "estudio = I", "estudié = O")],
                "Seis letras. Es el día del que habla toda la clase.", 6)

    f.append(PageBreak())

    # ── 5
    f.append(Paragraph("5. DILO EN ESPAÑOL", S["h2"]))
    f.append(Paragraph("Escribe la frase entera. Cuidado con quién hace la acción.", S["it"]))
    for e in ["Yesterday I played football.", "My brother ate a pizza.", "On Saturday I ran in the park.",
              "My friend swam in the pool.", "I went out with my family."]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    # ── 6
    f.append(Paragraph("6. TU FIN DE SEMANA — seis frases sobre ti", S["h2"]))
    f.append(Paragraph("Cuatro frases con <b>yo</b> y dos sobre <b>otra persona</b> de tu casa. "
                       "<b>Subraya la terminación</b> del verbo en las seis.", S["it"]))
    for _ in range(6):
        f.append(Paragraph("_" * 78, S["line"]))

    f += voz_y_semaforo("Cuenta tu sábado en 30 segundos, sin leer. Tres cosas que hiciste tú y una que "
                        "hizo otra persona de tu casa.",
                        "Record it on your phone and send it to me before the next class.")

    f.append(PageBreak())

    # ── clave
    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(clave_tabla([
        ("1", "AYER: 1, 3, 5, 7 &nbsp;·&nbsp; AHORA: 2, 4, 6, 8"),
        ("2", "1 jugué · 2 comió · 3 bebí · 4 montó · 5 salí · 6 corrió · 7 estudié · 8 nadó"),
        ("3", "G1: b \u2192 Ayer jugué al fútbol. · G2: d \u2192 Mi madre bailó. · "
              "G3: c \u2192 Yo subí al árbol. · G4: c \u2192 La semana pasada estudié."),
        ("4", "S · A · B · A · D · O \u2192 <b>SABADO</b>"),
        ("5", "Yo jugué al fútbol ayer. / Mi hermano comió una pizza. / El sábado corrí en el parque. / "
              "Mi amigo nadó en la piscina. / Anoche estudié mates. / Salí con mi familia."),
        ("6", "Libre. Se corrige solo la terminación del verbo."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> la terminación del verbo y la tilde final (-é, -í, -ó, -ió). Nada más.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> el orden de las palabras, los artículos, la letra ni las tildes "
                       "de las demás palabras. A esta edad, si le tachas toda la hoja deja de escribir, "
                       "y lo que estamos construyendo aquí es la costumbre de contar cosas en pasado.", S["p"]))

    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    diag = [["Lo que ves", "Lo que significa y qué hacer"],
            ["Acierta el 1 pero falla el 2",
             "Reconoce el pasado pero no lo produce. Es lo normal a mitad de camino. Próxima clase: "
             "empieza por la actividad 04 de la web y no le pidas hablar hasta el minuto 20."],
            ["Acierta con «yo» y falla con «él / ella»",
             "Solo tiene automatizada una persona. Próxima clase: la actividad 06 (marcador contra el profe) "
             "entera, y todas las frases sobre otra persona."],
            ["Lo escribe todo bien pero el audio dura diez segundos",
             "Sabe la regla y no la usa hablando, que es lo que importa. Próxima clase: cronómetro de "
             "30 segundos a la vista y prohibido parar; se corrige al final, nunca durante."]]
    f.append(fila_tabla(diag, [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Pregúntale cómo era él a los cinco años. Va a contestar con este pasado "
                       "(«jugué con peluches») y va a sonar raro. Ahí entra <b>El Álbum de Ulo</b>: "
                       "lo que pasaba muchas veces se cuenta de otra manera.", S["p"]))

    build(path, "La Cápsula del Sábado · el pasado · Español A2", f)


# ─────────────────────────────────────────────────────────────────────
# TAREA 2 · EL ÁLBUM DE ULO — el imperfecto
# ─────────────────────────────────────────────────────────────────────
def tarea_album(path):
    set_color(MORADO, LILA)
    f = []
    f += portada("EL ÁLBUM DE ULO",
                 "Tarea · 30-40 minutos · antes y ahora: era, tenía, jugaba, iba · Español A2 · 9-11 años")

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph(
        "Hazla con esta hoja delante. <b>La página 1 está para copiar de ella.</b> Di cada frase en voz alta "
        "mientras la escribes. Y piensa siempre lo mismo antes de escribir el verbo: "
        "¿esto pasaba <b>muchas veces</b>, o pasa <b>ahora</b>?", S["p"]))
    f.append(Paragraph("<i>Page 1 is there to be copied from. Say every sentence out loud as you write it.</i>",
                       S["it"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["Infinitivo", "antes (yo)", "antes (él / ella)", "English"],
             ["jugar", "jugaba", "jugaba", "used to play"],
             ["llorar", "lloraba", "lloraba", "used to cry"],
             ["comer", "comía", "comía", "used to eat"],
             ["tener", "tenía", "tenía", "used to have / was"],
             ["vivir", "vivía", "vivía", "used to live"],
             ["dormir", "dormía", "dormía", "used to sleep"],
             ["saber", "sabía", "sabía", "used to know"],
             ["ser", "era", "era", "used to be"],
             ["ir", "iba", "iba", "used to go"],
             ["ver", "veía", "veía", "used to watch"]]
    f.append(fila_tabla(filas, [40 * mm, 42 * mm, 46 * mm, 48 * mm]))
    f.append(Spacer(1, 6))
    f.append(caja("OJO: «yo» y «él» se dicen igual",
                  "yo jugaba · él jugaba. Por eso muchas veces hay que decir quién: "
                  "<b>yo</b> jugaba, <b>mi hermano</b> jugaba.<br/>"
                  "<i>Same form for I and he/she — say the person out loud.</i>", MORADO, LILA))

    f.append(Paragraph("EL TRUCO — otra vez, solo dos letras", S["h2"]))
    dos = [[Paragraph("<b>Verbos en -AR</b>", S["cellb"]),
            Paragraph("<b>Verbos en -ER y en -IR</b>", S["cellb"])],
           [Paragraph("\u2192 <b>-aba</b><br/><br/>jugar \u2192 jug<b>aba</b><br/>llorar \u2192 llor<b>aba</b>",
                      S["cell"]),
            Paragraph("\u2192 <b>-ía</b> (siempre con tilde)<br/><br/>comer \u2192 com<b>ía</b><br/>"
                      "vivir \u2192 viv<b>ía</b>", S["cell"])]]
    t = Table(dos, colWidths=[88 * mm, 88 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (0, -1), 1.6, TOMATO),
                           ("BOX", (1, 0), (1, -1), 1.6, MORADO),
                           ("BACKGROUND", (0, 0), (0, -1), colors.HexColor("#FDF0EE")),
                           ("BACKGROUND", (1, 0), (1, -1), LILA),
                           ("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("TOPPADDING", (0, 0), (-1, -1), 7),
                           ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(t)
    f.append(Spacer(1, 8))
    f.append(caja("SOLO HAY TRES RAROS EN TODA LA LENGUA",
                  "<b>era</b> (ser) · <b>iba</b> (ir) · <b>veía</b> (ver). Apréndete estos tres y ya no hay más "
                  "sorpresas.<br/><i>Three irregulars. That's the whole list.</i>", MORADO, LILA))
    f.append(PageBreak())
    f.append(caja("PALABRAS QUE AVISAN DE QUE ES «ANTES»",
                  "antes · de pequeño · cuando tenía cinco años · todos los días · siempre",
                  MORADO, LILA))

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Mezclar los dos tiempos en la misma frase.</b> «Antes <b>soy</b> pequeño» está mal: "
                       "es «Antes <b>era</b> pequeño». Si empiezas por <i>antes</i>, el verbo se va con él.", S["p"]))
    f.append(Paragraph("<b>2. Un día no es lo mismo que muchos días.</b> «Ayer <b>jugué</b> al fútbol» = un día, "
                       "terminado. «Antes <b>jugaba</b> al fútbol» = muchos días, era mi costumbre. "
                       "<i>English uses «used to» for the second one.</i>", S["p"]))
    f.append(Paragraph("<b>3. La tilde de -ía.</b> comía, vivía, tenía, veía: todas llevan tilde en la <b>í</b>. "
                       "Sin tilde se lee otra cosa.", S["p"]))

    # ── 1
    f.append(Paragraph("1. ¿ANTES O AHORA? — marca la casilla", S["h2"]))
    f.append(Paragraph("Mira solo el final del verbo. No hace falta escribir nada.", S["it"]))
    f.append(marcar(["Vivía en un piso pequeño.", "Tengo diez años.", "Iba al parque cada tarde.",
                     "Duermo sin luz.", "No sabía leer.", "Juego al fútbol los martes.",
                     "Veía dibujos por la mañana.", "Como verduras casi todos los días."],
                    "ANTES", "AHORA"))

    # ── 2
    f.append(Paragraph("2. COMPLETA — el verbo va entre paréntesis", S["h2"]))
    f.append(Paragraph("Todas estas frases hablan de <b>antes</b>. Escribe el verbo en -aba o en -ía.", S["it"]))
    f += huecos(["Cuando ______________ pequeño, lloraba mucho. <i>(ser)</i>",
                 "A los cinco años ______________ con peluches. <i>(jugar)</i>",
                 "Antes ______________ en una casa con jardín. <i>(vivir)</i>",
                 "De pequeño ______________ dibujos cada mañana. <i>(ver)</i>",
                 "Antes ______________ al parque con mi abuelo. <i>(ir)</i>",
                 "Cuando ______________ seis años, no leía. <i>(tener)</i>",
                 "Antes ______________ con la luz encendida. <i>(dormir)</i>",
                 "De pequeño no ______________ verduras. <i>(comer)</i>"])

    f.append(PageBreak())

    # ── 3
    f.append(Paragraph("3. CAZA AL INTRUSO — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += intrusos([["a) Antes era pequeño.", "b) Antes tenía cinco años.",
                    "c) Antes soy pequeño.", "d) Antes vivía aquí."],
                  ["a) Ahora juego al fútbol.", "b) Ahora tengo diez años.",
                    "c) Ahora leo libros.", "d) Ahora dormía sin luz."],
                  ["a) De pequeño iba al parque.", "b) De pequeño veía dibujos.",
                    "c) De pequeño voy al parque.", "d) De pequeño lloraba mucho."],
                  ["a) Antes no sabía leer.", "b) Antes comia sin tenedor.",
                    "c) Antes jugaba en la calle.", "d) Antes dormía con luz."]])

    # ── 4
    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si sale una palabra de verdad, está todo bien.",
                       S["it"]))
    f += codigo([("Antes ______ pequeño.", "era = A", "soy = M"),
                 ("Ahora ______ diez años.", "tenía = R", "tengo = N"),
                 ("Antes ______ al parque.", "voy = S", "iba = T"),
                 ("De pequeño ______ dibujos.", "veía = E", "veo = L"),
                 ("Antes no ______ leer.", "sé = O", "sabía = S")],
                "Cinco letras. Es la palabra que abre casi todas las frases de hoy.", 5)

    f.append(PageBreak())

    # ── 5
    f.append(Paragraph("5. DILO EN ESPAÑOL", S["h2"]))
    f.append(Paragraph("Cuidado con la trampa 2: <i>used to</i> siempre se dice con -aba o -ía.", S["it"]))
    for e in ["When I was little, I used to play in the street.",
              "I didn't use to eat vegetables.",
              "My brother used to watch cartoons every morning.",
              "I used to be afraid of the dark.",
              "Now I go to school on my own."]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    # ── 6
    f.append(Paragraph("6. TÚ, ANTES Y AHORA — ocho frases", S["h2"]))
    f.append(Paragraph("Cuatro frases que empiecen por <b>Antes…</b> y cuatro que empiecen por <b>Ahora…</b> "
                       "<b>Subraya el verbo</b> en las ocho.", S["it"]))
    for _ in range(8):
        f.append(Paragraph("_" * 78, S["line"]))

    f += voz_y_semaforo("Cuenta cómo eras a los cinco años en 30 segundos, sin leer: dónde vivías, "
                        "qué hacías y qué no sabías hacer todavía.",
                        "Record it on your phone and send it to me before the next class.")

    # ── clave
    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(clave_tabla([
        ("1", "ANTES: 1, 3, 5, 7 &nbsp;·&nbsp; AHORA: 2, 4, 6, 8"),
        ("2", "1 era · 2 jugaba · 3 vivía · 4 veía · 5 iba · 6 tenía · 7 dormía · 8 comía"),
        ("3", "G1: c \u2192 Antes era pequeño. · G2: d \u2192 Ahora duermo sin luz. · "
              "G3: c \u2192 De pequeño iba al parque. · G4: b \u2192 Antes comía sin tenedor <i>(la tilde)</i>."),
        ("4", "A · N · T · E · S \u2192 <b>ANTES</b>"),
        ("5", "Cuando era pequeño, jugaba en la calle. / Antes vivía en un piso pequeño. / "
              "Antes no comía verduras. / Mi hermano veía dibujos todas las mañanas. / "
              "Antes tenía miedo a la oscuridad <i>(o: me daba miedo la oscuridad)</i>. / "
              "Ahora voy al cole solo."),
        ("6", "Libre. Se corrige solo el tiempo del verbo."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> el tiempo del verbo (que «Antes…» lleve -aba / -ía) y la tilde de -ía. "
                       "Nada más.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> el género, el orden de las palabras, ni si usa el indefinido para "
                       "un día concreto dentro de una frase suelta. En el ejercicio 6, si escribe ocho frases "
                       "y seis llevan el tiempo bien, está aprobado y así hay que decírselo.", S["p"]))

    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    diag = [["Lo que ves", "Lo que significa y qué hacer"],
            ["Acierta el 1 y el 2 pero mezcla en el 6",
             "Sabe la forma, no la mantiene cuando escribe libre. Próxima clase: "
             "que cuente cinco frases seguidas y para la cuenta en cuanto cambie de tiempo."],
            ["Escribe «jugué» donde va «jugaba»",
             "Está arrastrando la clase anterior. No es un error: es la pregunta correcta. "
             "Próxima clase: dos columnas en la pizarra, un día / muchos días, y quince frases a clasificar."],
            ["Falla solo era, iba y veía",
             "Es memoria, no gramática. Próxima clase: tres minutos de carrera contra el reloj "
             "solo con esos tres, al empezar y al terminar."]]
    f.append(fila_tabla(diag, [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Ya sabe contar un día suelto («ayer jugué») y cómo era antes («antes jugaba»). "
                       "Lo que falta es juntarlo dentro de una historia: «Antes vivía en Madrid y un día "
                       "me perdí en el metro». Ese es el siguiente paso.", S["p"]))

    build(path, "El Álbum de Ulo · antes y ahora · Español A2", f)


if __name__ == "__main__":
    import sys
    d = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea_capsula(d + "/clase-pasado-la-capsula-del-sabado.pdf")
    tarea_album(d + "/clase-imperfecto-el-album-de-ulo.pdf")
