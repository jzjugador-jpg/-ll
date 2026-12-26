#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera las tareas en PDF de las dos clases de «montar frases» para niños:

    clase-frases-el-tren-de-tuki.pdf     · la frase de tres piezas   · 5-7 años  · formato infantil
    clase-frases-la-torre-de-tico.pdf    · la cuarta pieza: ¿DÓNDE?  · 6-10 años · formato infantil largo

Mismo molde que _generador-tareas-A1.py (formato infantil): barras de color,
líneas de escribir de verdad, página «Para la familia» y nota para el profe.
La de Tico, por edad, añade chuleta, trampas, código secreto autocorregible,
reto de voz y semáforo de autoevaluación.

Uso:  python3 _generador-tareas-frases-ninos.py [carpeta_de_salida]
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Flowable,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta: los colores de las piezas, los mismos que en la clase web ──
DEEP = colors.HexColor("#221A2E")
GREY = colors.HexColor("#6B6478")
BORDE = colors.HexColor("#DCD6E4")
GRIS_REPASO = colors.HexColor("#C9C4D2")
TOMATO = colors.HexColor("#E23D28")

AZUL = colors.HexColor("#1D5FD8")
AZUL_S = colors.HexColor("#D9E8FF")
ROJO = colors.HexColor("#D6342F")
ROJO_S = colors.HexColor("#FFDFDF")
VERDE = colors.HexColor("#1E8B52")
VERDE_S = colors.HexColor("#D7F5E4")
MORADO = colors.HexColor("#7B2FD6")
MORADO_S = colors.HexColor("#EFDBFF")
NARANJA = colors.HexColor("#C25E00")
NARANJA_S = colors.HexColor("#FFF0DC")

ACENTO = MORADO
FONDO = MORADO_S

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=25, leading=27, textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13, textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15, textColor=MORADO,
                         spaceBefore=13, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=9.8, leading=13.2, textColor=DEEP, spaceAfter=5),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12, textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.2, leading=11.6, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=11.8, textColor=DEEP),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.4, leading=22, textColor=DEEP, spaceAfter=1),
    "barra": ParagraphStyle("barra", fontName="Helvetica-Bold", fontSize=13.5, leading=16.5, textColor=colors.white),
    "grande": ParagraphStyle("grande", fontName="Helvetica-Bold", fontSize=15, leading=19, textColor=DEEP,
                             alignment=1),
    "pieza": ParagraphStyle("pieza", fontName="Helvetica-Bold", fontSize=12.5, leading=15, textColor=DEEP,
                            alignment=1),
}


def set_color(principal, fondo):
    global ACENTO, FONDO
    ACENTO, FONDO = principal, fondo
    S["h2"].textColor = principal


def hexc(c):
    return c.hexval()[2:]


class Doc(BaseDocTemplate):
    def __init__(self, path, cabecera):
        BaseDocTemplate.__init__(self, path, pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
                                 topMargin=20 * mm, bottomMargin=16 * mm,
                                 title=cabecera, author="Biblioteca de clases web · ELE")
        self.cabecera = cabecera
        self.acento = ACENTO
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=self.deco)])

    def deco(self, c, doc):
        c.saveState()
        c.setFillColor(DEEP)
        c.rect(0, A4[1] - 12 * mm, A4[0], 12 * mm, stroke=0, fill=1)
        c.setFillColor(colors.white)
        c.setFont("Helvetica-Bold", 7.6)
        c.drawString(17 * mm, A4[1] - 7.6 * mm, self.cabecera.upper())
        c.drawRightString(A4[0] - 17 * mm, A4[1] - 7.6 * mm, "página %d" % doc.page)
        c.setFillColor(GREY)
        c.setFont("Helvetica", 7.2)
        c.drawCentredString(A4[0] / 2, 9 * mm, "Biblioteca de clases web · ELE")
        c.restoreState()


# ── piezas comunes ───────────────────────────────────────────────────
def tabla(data, widths, header=True, zebra=True):
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    st = [("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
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


def caja(titulo, cuerpo, color=TOMATO, fondo=colors.HexColor("#FDF0EE")):
    inner = [[Paragraph('<font color="#%s"><b>%s</b></font>' % (hexc(color), titulo), S["cellb"])],
             [Paragraph(cuerpo, S["cell"])]]
    t = Table(inner, colWidths=[176 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), fondo), ("BOX", (0, 0), (-1, -1), 1.6, color),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10)]))
    return t


def cbox(color=GREY):
    t = Table([[""]], colWidths=[5.5 * mm], rowHeights=[5.5 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1, color),
                           ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0)]))
    return t


def barra_inf(txt):
    t = Table([[Paragraph(txt, S["barra"])]], colWidths=[176 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), ACENTO),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 8)]))
    return [Spacer(1, 7), t, Spacer(1, 3)]


def raya(ancho_mm=176, alto_mm=12):
    t = Table([[""]], colWidths=[ancho_mm * mm], rowHeights=[alto_mm * mm])
    t.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), .9, GREY)]))
    return t


def cabecera_nombre():
    t = Table([[Paragraph("<b>Me llamo:</b>", S["p"]), "", Paragraph("<b>Fecha:</b>", S["p"]), ""]],
              colWidths=[22 * mm, 68 * mm, 16 * mm, 70 * mm])
    t.setStyle(TableStyle([("LINEBELOW", (1, 0), (1, 0), .9, DEEP), ("LINEBELOW", (3, 0), (3, 0), .9, DEEP),
                           ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    return t


class Recuadro(Flowable):
    def __init__(self, alto, ancho=176 * mm):
        Flowable.__init__(self)
        self.width, self.height = ancho, alto

    def draw(self):
        c = self.canv
        c.setStrokeColor(DEEP)
        c.setLineWidth(1.4)
        c.roundRect(0, 0, self.width, self.height, 4 * mm, stroke=1, fill=0)


class Torre(Flowable):
    """Una torre de pisos de colores con una raya dentro para escribir la pieza."""

    def __init__(self, pisos, ancho=176 * mm, alto_piso=14 * mm, textos=None):
        Flowable.__init__(self)
        self.pisos = pisos          # lista de (etiqueta, color, fondo)
        self.textos = textos or [None] * len(pisos)
        self.alto_piso = alto_piso
        self.width = ancho
        self.height = alto_piso * len(pisos) + 2.5 * mm * (len(pisos) - 1) + 4 * mm

    def draw(self):
        c = self.canv
        y = 4 * mm
        for i in range(len(self.pisos) - 1, -1, -1):
            etq, col, fondo = self.pisos[i]
            c.setFillColor(fondo)
            c.setStrokeColor(col)
            c.setLineWidth(1.6)
            c.roundRect(0, y, self.width, self.alto_piso, 3 * mm, stroke=1, fill=1)
            c.setFillColor(col)
            c.setFont("Helvetica-Bold", 8.4)
            c.drawString(4 * mm, y + self.alto_piso - 5.4 * mm, "%d · %s" % (i + 1, etq))
            txt = self.textos[i]
            if txt:
                c.setFillColor(DEEP)
                c.setFont("Helvetica-Bold", 13)
                c.drawString(44 * mm, y + 4.2 * mm, txt)
            else:
                c.setStrokeColor(GREY)
                c.setLineWidth(.8)
                c.line(44 * mm, y + 3.6 * mm, self.width - 6 * mm, y + 3.6 * mm)
            y += self.alto_piso + 2.5 * mm
        # suelo de la obra
        c.setFillColor(DEEP)
        c.rect(0, 0, self.width, 2.4 * mm, stroke=0, fill=1)


def desordenar(piezas, anchos=None):
    """Fila de piezas desordenadas con una casilla debajo para numerarlas."""
    arriba = [Paragraph(p, S["pieza"]) for p in piezas]
    abajo = [cbox(DEEP) for _ in piezas]
    n = len(piezas)
    w = anchos or [176.0 / n * mm] * n
    t = Table([arriba, abajo], colWidths=w, rowHeights=[10 * mm, 8 * mm])
    st = [("VALIGN", (0, 0), (-1, 0), "MIDDLE"), ("ALIGN", (0, 0), (-1, -1), "CENTER"),
          ("VALIGN", (0, 1), (-1, 1), "TOP"),
          ("BOX", (0, 0), (-1, 0), .9, BORDE), ("INNERGRID", (0, 0), (-1, 0), .6, BORDE),
          ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#FAF8FC"))]
    t.setStyle(TableStyle(st))
    return KeepTogether([t])


def build(path, cab, bloques):
    Doc(path, cab).build(list(bloques))
    print("✅", path)


# ═════════════════════════════════════════════════════════════════════
# TAREA 1 · LA TORRE DE TICO — la cuarta pieza, ¿DÓNDE? (6-10 años)
# ═════════════════════════════════════════════════════════════════════
PISOS4 = [("QUIÉN", AZUL, AZUL_S), ("QUÉ HACE", ROJO, ROJO_S),
          ("QUÉ", VERDE, VERDE_S), ("DÓNDE", MORADO, MORADO_S)]


def tarea_tico(path):
    set_color(MORADO, MORADO_S)
    f = []
    f.append(Paragraph("LA TORRE DE TICO", S["h1"]))
    f.append(Paragraph("<b>Tarea de casa · 30-40 minutos · La frase de cuatro piezas · Español A1 · 6-10 años</b>",
                       S["sub"]))
    f.append(cabecera_nombre())

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph("Hazla con esta hoja delante. <b>La página 1 está para copiar de ella:</b> no es un examen "
                       "de memoria. Di cada frase en voz alta mientras la escribes.", S["p"]))
    f.append(Paragraph("<i>Do it with page 1 in front of you — copying from it is allowed and expected.</i>", S["it"]))

    # ── la chuleta
    f.append(Paragraph("LA CHULETA — la torre siempre se monta igual", S["h2"]))
    f.append(Torre(PISOS4, textos=["el gato", "come", "una manzana", "en la cocina"]))
    f.append(Spacer(1, 6))
    filas = [[Paragraph("<b>Piso</b>", S["cellb"]), Paragraph("<b>Pregunta</b>", S["cellb"]),
              Paragraph("<b>Piezas que puedes usar</b>", S["cellb"])],
             [Paragraph('<font color="#%s"><b>1 · AZUL</b></font>' % hexc(AZUL), S["cellb"]),
              Paragraph("¿Quién?", S["cell"]),
              Paragraph("el gato · el perro · la niña · el niño · mi mamá", S["cell"])],
             [Paragraph('<font color="#%s"><b>2 · ROJO</b></font>' % hexc(ROJO), S["cellb"]),
              Paragraph("¿Qué hace?", S["cell"]),
              Paragraph("come · bebe · lee · pinta · canta", S["cell"])],
             [Paragraph('<font color="#%s"><b>3 · VERDE</b></font>' % hexc(VERDE), S["cellb"]),
              Paragraph("¿Qué?", S["cell"]),
              Paragraph("una manzana · un plátano · una pizza · leche · un zumo · un libro · "
                        "un cuento · un dibujo · una canción", S["cell"])],
             [Paragraph('<font color="#%s"><b>4 · MORADO</b></font>' % hexc(MORADO), S["cellb"]),
              Paragraph("¿Dónde?", S["cell"]),
              Paragraph("<b>en la casa · en el parque · en el cole · en la cocina · en la cama · en el coche</b>",
                        S["cell"])]]
    f.append(tabla(filas, [26 * mm, 28 * mm, 122 * mm]))
    f.append(Spacer(1, 7))
    f.append(caja("LO NUEVO DE ESTA SEMANA: EL PISO MORADO",
                  "El lugar va <b>al final</b> de la frase y viaja siempre con su <b>en</b> pegado delante: "
                  "«<b>en</b> el parque», no «parque».<br/>"
                  '<font color="#%s"><i>The place goes last and always keeps its «en».</i></font>' % hexc(GREY),
                  MORADO, MORADO_S))

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Dejarse el «en».</b> «El gato come una manzana <b>cocina</b>» está mal. "
                       "El lugar no viene solo nunca: <b>en</b> la cocina.", S["p"]))
    f.append(Paragraph("<b>2. Poner el lugar en medio.</b> «El gato <b>en la cama</b> come una manzana» suena raro. "
                       "El piso morado es el de arriba: va el último.", S["p"]))
    f.append(Paragraph("<b>3. Olvidar el piso verde.</b> «El niño lee en el cole» no está mal, pero hoy pedimos "
                       "la torre <b>entera</b>, los cuatro pisos: «El niño lee un libro en el cole».", S["p"]))

    f.append(PageBreak())

    # ── 1
    f += barra_inf("1. ¿DE QUÉ COLOR ES CADA PIEZA?")
    f.append(Paragraph("Marca una sola casilla. No hay que escribir nada.", S["it"]))
    cab = [Paragraph("<b>%s</b>" % c, S["cell"]) for c in ["#", "Pieza", "AZUL", "ROJO", "VERDE", "MORADO"]]
    piezas12 = ["en el cole", "el perro", "bebe", "un cuento", "en la cama", "mi mamá",
                "una pizza", "en el coche", "canta", "la niña", "un zumo", "en el parque"]
    data = [cab]
    for i, p in enumerate(piezas12, 1):
        data.append([Paragraph(str(i), S["cell"]), Paragraph(p, S["cell"]),
                     cbox(AZUL), cbox(ROJO), cbox(VERDE), cbox(MORADO)])
    f.append(tabla(data, [9 * mm, 79 * mm, 22 * mm, 22 * mm, 22 * mm, 22 * mm]))

    # ── 2
    f += barra_inf("2. NUMERA LOS PISOS: ¿EN QUÉ ORDEN VA LA TORRE?")
    f.append(Paragraph("Escribe 1, 2, 3 y 4 en las casillas. Luego di la frase entera en voz alta.", S["it"]))
    lios = [["en el parque", "una pizza", "el perro", "come"],
            ["lee", "en la cama", "un cuento", "la niña"],
            ["leche", "mi mamá", "en la cocina", "bebe"],
            ["en el cole", "pinta", "el niño", "un dibujo"],
            ["una canción", "en el coche", "canta", "el gato"]]
    for g in lios:
        f.append(desordenar(g))
        f.append(Spacer(1, 3))

    # ── 3
    f += barra_inf("3. TERMINA LA FRASE CON UN LUGAR")
    f.append(Paragraph("Usa el banco de abajo. No repitas ninguno. Acuérdate del <b>en</b>.", S["it"]))
    f.append(caja("BANCO DE LUGARES",
                  "en la casa &nbsp;·&nbsp; en el parque &nbsp;·&nbsp; en el cole &nbsp;·&nbsp; en la cocina "
                  "&nbsp;·&nbsp; en la cama &nbsp;·&nbsp; en el coche", MORADO, MORADO_S))
    f.append(Spacer(1, 4))
    frases = ["El perro come una pizza ____________________________________",
              "La niña lee un cuento ______________________________________",
              "Mi mamá bebe leche _________________________________________",
              "El niño pinta un dibujo ____________________________________",
              "El gato canta una canción __________________________________",
              "Yo bebo un zumo ____________________________________________"]
    for i, t in enumerate(frases, 1):
        f.append(Paragraph("<b>%d.</b> %s" % (i, t), S["line"]))

    # ── 4
    f += barra_inf("4. CÓDIGO SECRETO: ¿QUÉ PIEZA CIERRA LA TORRE, LA A O LA B?")
    f.append(Paragraph("Solo una de las dos puede ir al final. Escribe su letra en la última columna. "
                       "Si te sale una palabra rara, algo ha fallado.", S["it"]))
    items = [("La niña lee un cuento …", "A) en la cama &nbsp;(T)", "B) un plátano &nbsp;(P)"),
             ("El perro come una pizza …", "A) canta &nbsp;(L)", "B) en el parque &nbsp;(O)"),
             ("Mi mamá bebe leche …", "A) en la cocina &nbsp;(R)", "B) el gato &nbsp;(S)"),
             ("El niño pinta un dibujo …", "A) la niña &nbsp;(M)", "B) en el cole &nbsp;(R)"),
             ("El gato canta una canción …", "A) en el coche &nbsp;(E)", "B) come &nbsp;(A)")]
    data = [[Paragraph("<b>#</b>", S["cell"]), Paragraph("<b>Frase</b>", S["cell"]),
             Paragraph("<b>A</b>", S["cell"]), Paragraph("<b>B</b>", S["cell"]),
             Paragraph("<b>Letra</b>", S["cell"])]]
    for i, (fr, a, b) in enumerate(items, 1):
        data.append([Paragraph(str(i), S["cell"]), Paragraph(fr, S["cell"]),
                     Paragraph(a, S["cell"]), Paragraph(b, S["cell"]), Paragraph("", S["cell"])])
    f.append(tabla(data, [9 * mm, 63 * mm, 42 * mm, 42 * mm, 20 * mm]))
    f.append(Spacer(1, 6))
    f.append(caja("LA PALABRA SECRETA",
                  "___ &nbsp;&nbsp; ___ &nbsp;&nbsp; ___ &nbsp;&nbsp; ___ &nbsp;&nbsp; ___ "
                  "&nbsp;&nbsp;&nbsp; <i>es lo que construye Tico</i>", MORADO, MORADO_S))

    f.append(PageBreak())

    # ── 5
    f += barra_inf("5. CONSTRUYE TUS DOS TORRES")
    f.append(Paragraph("Una tiene que acabar en <b>en la cocina</b> y la otra en <b>en la cama</b>. "
                       "Escribe una pieza en cada piso.", S["it"]))
    f.append(Spacer(1, 3))
    f.append(Torre(PISOS4, alto_piso=16 * mm))
    f.append(Spacer(1, 7))
    f.append(Torre(PISOS4, alto_piso=16 * mm))

    f.append(PageBreak())

    # ── 6
    f += barra_inf("6. DIBUJA TU TORRE FAVORITA")
    f.append(Paragraph("Dibuja lo que pasa en una de tus dos frases y escríbela debajo, entera.", S["it"]))
    f.append(Spacer(1, 3))
    f.append(Recuadro(92 * mm))
    f.append(Spacer(1, 4))
    f.append(raya(alto_mm=13))

    f.append(Paragraph("RETO DE VOZ — 30 segundos, sin leer el papel", S["h2"]))
    f.append(caja("GRÁBATE Y MÁNDAMELO ANTES DE LA PRÓXIMA CLASE",
                  "Di <b>tres</b> frases de cuatro piezas sobre tu casa de verdad: quién, qué hace, qué y dónde. "
                  "Vale inventar. Lo que no vale es dejarse el lugar."
                  '<br/><font color="#%s"><i>Record 30 seconds: three four-piece sentences about your real home. '
                  'Never skip the place.</i></font>' % hexc(GREY), NARANJA, NARANJA_S))

    sem = [[Paragraph("<b>%s</b>" % c, S["cell"]) for c in ["", "Lo hago solo", "Dudo un poco", "Necesito ayuda"]]]
    for fila in ["Sé de qué color es cada pieza",
                 "Pongo el lugar al final y con su «en»",
                 "Digo la frase entera sin mirar el papel"]:
        sem.append([Paragraph(fila, S["cell"]), cbox(), cbox(), cbox()])
    f.append(KeepTogether([Paragraph("¿CÓMO HA IDO?", S["h2"]),
                           tabla(sem, [88 * mm, 30 * mm, 30 * mm, 28 * mm]),
                           Paragraph("Lo que NO he entendido y quiero preguntar en clase:", S["h2"]),
                           Paragraph("_" * 78, S["line"])]))

    f.append(PageBreak())

    # ── para la familia
    f.append(Paragraph("PARA LA FAMILIA", S["h1"]))
    f.append(Paragraph("<i>For the family · 5 minutes, twice during the week</i>", S["sub"]))

    def bloque(titulo, es, en, color=MORADO, fondo=MORADO_S):
        return caja(titulo, es + '<br/><br/><font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), color, fondo)

    f.append(bloque("QUÉ HA APRENDIDO HOY",
                    "A decir <b>dónde</b> pasa la frase, sin cortarla en trozos: «El gato come una manzana "
                    "<b>en la cocina</b>». Ya sabía juntar quién + qué hace + qué; esta semana añade la cuarta pieza "
                    "y la coloca al final.",
                    "How to say <b>where</b> something happens, inside a full sentence. The place always comes last."))
    f.append(Spacer(1, 8))

    juego = [[Paragraph('<font color="white"><b>EL JUEGO DE LA CASA — 5 MINUTOS</b></font>', S["cellb"]), "", ""]]
    pasos = [("1", "Id andando por la casa. En cada habitación, el niño dice una frase de cuatro piezas que "
                   "acabe en ese sitio: «Papá bebe un café <b>en la cocina</b>».",
              "Walk around the house. In each room the child says a four-piece sentence ending there."),
             ("2", "Si se deja el lugar, no digáis «mal». Repetid vosotros la frase entera y seguid andando.",
              "If they drop the place, don't say «wrong» — just repeat the whole sentence and move on."),
             ("3", "Al final, el niño os pone a vosotros una frase y vosotros la decís. Que os pille fallando "
                   "es parte del juego.",
              "At the end, swap: the child sets the sentence and you say it. Being caught out is part of the fun.")]
    for n, es, en in pasos:
        juego.append([Paragraph("<b>%s</b>" % n, S["cellb"]), Paragraph(es, S["cell"]),
                      Paragraph('<font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), S["cell"])])
    tj = Table(juego, colWidths=[9 * mm, 101 * mm, 66 * mm])
    tj.setStyle(TableStyle([("SPAN", (0, 0), (-1, 0)), ("BACKGROUND", (0, 0), (-1, 0), TOMATO),
                            ("BOX", (0, 0), (-1, -1), .9, BORDE), ("INNERGRID", (0, 1), (-1, -1), .5, BORDE),
                            ("VALIGN", (0, 0), (-1, -1), "TOP"),
                            ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                            ("LEFTPADDING", (0, 0), (-1, -1), 7)]))
    f.append(tj)
    f.append(Spacer(1, 8))
    f.append(bloque("DOS COSAS QUE AYUDAN MUCHO",
                    "<b>No corrijáis la letra ni las tildes.</b> Esta semana solo importa que la frase tenga sus "
                    "cuatro piezas.<br/><b>Frases raras valen.</b> «El perro lee un cuento en el coche» es correcta "
                    "en español y además le hace gracia: si se ríe, la repite, y repetir es lo que la fija.",
                    "Don't correct handwriting or accents. Silly sentences are fine — if it makes them laugh, "
                    "they'll repeat it, and repetition is what sticks.",
                    AZUL, AZUL_S))

    f.append(PageBreak())

    # ── clave y nota para el profe
    f.append(Paragraph("CLAVE Y NOTA PARA EL PROFE", S["h1"]))
    f.append(Paragraph("<i>No se la des al alumno.</i>", S["sub"]))
    clave = [[Paragraph("<b>Ej.</b>", S["cell"]), Paragraph("<b>Respuestas</b>", S["cell"])],
             [Paragraph("1", S["cellb"]),
              Paragraph("morado · azul · rojo · verde · morado · azul · verde · morado · rojo · azul · verde · morado",
                        S["cell"])],
             [Paragraph("2", S["cellb"]),
              Paragraph("Se numera por colores: azul 1, rojo 2, verde 3, morado 4. Soluciones, leyendo cada "
                        "fila de izquierda a derecha: <b>4-3-1-2</b> &nbsp;·&nbsp; <b>2-4-3-1</b> &nbsp;·&nbsp; "
                        "<b>3-1-4-2</b> &nbsp;·&nbsp; <b>4-2-1-3</b> &nbsp;·&nbsp; <b>3-4-2-1</b>", S["cell"])],
             [Paragraph("3", S["cellb"]),
              Paragraph("Cualquier lugar del banco vale mientras no se repita y lleve su <b>en</b>. "
                        "Lo único que se corrige es que falte el «en» o que no sea un lugar.", S["cell"])],
             [Paragraph("4", S["cellb"]), Paragraph("A · B · A · B · A → <b>TORRE</b>", S["cell"])],
             [Paragraph("5 y 6", S["cellb"]),
              Paragraph("Libres. Requisito contable: una torre acaba en «en la cocina» y la otra en «en la cama», "
                        "y los cuatro pisos están escritos.", S["cell"])]]
    f.append(tabla(clave, [18 * mm, 158 * mm]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Se corrige:</b> que la pieza morada lleve su «en» y vaya al final. Nada más.", S["p"]))
    f.append(Paragraph("<b>No se corrige:</b> la caligrafía, las tildes, el artículo («come manzana»), ni la lógica "
                       "de la frase. Si tachas todo, deja de escribir.", S["p"]))

    f.append(Paragraph("TRES SEÑALES DE DIAGNÓSTICO", S["h2"]))
    f.append(Paragraph("<b>1.</b> Si el <b>1 está perfecto</b> pero el <b>2 va mal</b>, reconoce los colores pero no "
                       "el orden. Próxima clase: empieza por «Monta la torre» y dale tú el piso 1 hecho.", S["p"]))
    f.append(Paragraph("<b>2.</b> Si en el <b>3 escribe «cocina» sin «en»</b>, está tratando el lugar como una "
                       "palabra suelta. Próxima clase: en «El piso morado» tapa el dibujo y que lea solo el texto "
                       "de la pieza en voz alta, diez veces, con el «en» dentro.", S["p"]))
    f.append(Paragraph("<b>3.</b> Si el <b>4 sale «TORRE»</b> pero en el <b>5 solo escribe tres pisos</b>, sabe la "
                       "regla y no la produce todavía: es lo normal. Próxima clase, ve directo a «La grúa loca» "
                       "y que hable; no le pidas escribir.", S["p"]))

    build(path, "La Torre de Tico · la frase de cuatro piezas · Español A1", f)


# ═════════════════════════════════════════════════════════════════════
# TAREA 2 · EL TREN DE TUKI — la frase de tres piezas (5-7 años)
# ═════════════════════════════════════════════════════════════════════
PISOS3 = [("QUIÉN", AZUL, AZUL_S), ("QUÉ HACE", ROJO, ROJO_S), ("QUÉ", VERDE, VERDE_S)]


class Vagones(Flowable):
    """Tres vagones en fila con una raya dentro para escribir. El tren se lee de izquierda a derecha."""

    def __init__(self, textos=None, ancho=176 * mm, alto=30 * mm):
        Flowable.__init__(self)
        self.textos = textos or [None, None, None]
        self.width, self.height = ancho, alto + 7 * mm

    def draw(self):
        c = self.canv
        w = (self.width - 2 * 4 * mm) / 3.0
        alto = self.height - 7 * mm
        for i, (etq, col, fondo) in enumerate(PISOS3):
            x = i * (w + 4 * mm)
            c.setFillColor(fondo)
            c.setStrokeColor(col)
            c.setLineWidth(1.6)
            c.roundRect(x, 5 * mm, w, alto, 3 * mm, stroke=1, fill=1)
            c.setFillColor(col)
            c.setFont("Helvetica-Bold", 8.4)
            c.drawString(x + 4 * mm, 5 * mm + alto - 5.4 * mm, "%d · %s" % (i + 1, etq))
            if self.textos[i]:
                c.setFillColor(DEEP)
                c.setFont("Helvetica-Bold", 12.5)
                c.drawCentredString(x + w / 2, 5 * mm + 6 * mm, self.textos[i])
            else:
                c.setStrokeColor(GREY)
                c.setLineWidth(.8)
                c.line(x + 5 * mm, 5 * mm + 5 * mm, x + w - 5 * mm, 5 * mm + 5 * mm)
            # ruedas
            c.setFillColor(DEEP)
            for rx in (x + w * .25, x + w * .75):
                c.circle(rx, 3.4 * mm, 1.8 * mm, stroke=0, fill=1)
        # la vía
        c.setFillColor(DEEP)
        c.rect(0, 0, self.width, 1.8 * mm, stroke=0, fill=1)


def tarea_tuki(path):
    set_color(AZUL, AZUL_S)
    f = []
    f.append(Paragraph("EL TREN DE TUKI", S["h1"]))
    f.append(Paragraph("<b>Tarea de casa · 20-25 minutos · Mi primera frase de tres piezas · Español A1 · 5-7 años</b>",
                       S["sub"]))
    f.append(cabecera_nombre())

    f.append(Spacer(1, 6))
    f.append(caja("ASÍ ES EL TREN DE TUKI — mira esta página siempre que dudes",
                  "Primero el vagón <b>azul</b> (¿quién?), después el <b>rojo</b> (¿qué hace?) y al final el "
                  "<b>verde</b> (¿qué?). Siempre en ese orden."
                  '<br/><font color="#%s"><i>Blue, then red, then green. Always in that order.</i></font>'
                  % hexc(GREY), AZUL, AZUL_S))
    f.append(Spacer(1, 6))
    f.append(Vagones(["el gato", "come", "una manzana"]))
    f.append(Spacer(1, 4))
    f.append(Paragraph("Se lee entero: <b>El gato come una manzana.</b>", S["grande"]))

    # ── 1
    f += barra_inf("1. REPASA LA PALABRA GRIS Y ESCRÍBELA TÚ")
    f.append(Paragraph("Dilo en voz alta cada vez que lo escribas.", S["it"]))
    grupos = [("AZUL · ¿QUIÉN?", AZUL, AZUL_S, ["el gato", "la niña", "el perro"]),
              ("ROJO · ¿QUÉ HACE?", ROJO, ROJO_S, ["come", "bebe", "lee"]),
              ("VERDE · ¿QUÉ?", VERDE, VERDE_S, ["una manzana", "un zumo", "un libro"])]
    celdas = []
    for titulo, col, fondo, palabras in grupos:
        trozos = [Paragraph('<font color="#%s"><b>%s</b></font>' % (hexc(col), titulo), S["pieza"]), Spacer(1, 3)]
        for p in palabras:
            trozos += [Paragraph('<font color="#%s">%s</font>' % (hexc(GRIS_REPASO), p), S["grande"]),
                       raya(50, 10)]
        celdas.append(trozos)
    rej = Table([celdas], colWidths=[58.6 * mm] * 3)
    rej.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("ALIGN", (0, 0), (-1, -1), "CENTER"),
                             ("BOX", (0, 0), (-1, -1), .9, BORDE), ("INNERGRID", (0, 0), (-1, -1), .6, BORDE),
                             ("TOPPADDING", (0, 0), (-1, -1), 7), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                             ("LEFTPADDING", (0, 0), (-1, -1), 5), ("RIGHTPADDING", (0, 0), (-1, -1), 5)]))
    f.append(rej)

    # ── 2
    f += barra_inf("2. ¿A QUÉ VAGÓN VA? MARCA LA CASILLA")
    f.append(Paragraph("Una sola casilla en cada fila. No hay que escribir nada.", S["it"]))
    cab = [Paragraph("<b>%s</b>" % c, S["cell"]) for c in ["#", "Palabra", "AZUL", "ROJO", "VERDE"]]
    palabras9 = ["un libro", "el perro", "bebe", "la niña", "una pizza", "lee", "un zumo", "el gato", "come"]
    data = [cab]
    for i, p in enumerate(palabras9, 1):
        data.append([Paragraph(str(i), S["cell"]), Paragraph(p, S["cell"]),
                     cbox(AZUL), cbox(ROJO), cbox(VERDE)])
    f.append(tabla(data, [9 * mm, 95 * mm, 24 * mm, 24 * mm, 24 * mm]))

    # ── 3
    f += barra_inf("3. NUMERA LOS VAGONES: 1, 2 Y 3")
    f.append(Paragraph("Primero azul, después rojo, después verde. Luego di la frase entera.", S["it"]))
    lios = [["una manzana", "el gato", "come"],
            ["bebe", "un zumo", "el perro"],
            ["la niña", "un libro", "lee"],
            ["come", "una pizza", "el niño"]]
    for g in lios:
        f.append(desordenar(g))
        f.append(Spacer(1, 4))

    f.append(PageBreak())

    # ── 4
    f += barra_inf("4. COPIA LA FRASE DOS VECES")
    f.append(Paragraph("Léela en voz alta cada vez que la escribas.", S["it"]))
    modelo = Table([[Paragraph("La niña bebe un zumo.", S["grande"])]], colWidths=[176 * mm])
    modelo.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.4, ACENTO), ("BACKGROUND", (0, 0), (-1, -1), FONDO),
                                ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 11)]))
    f += [Spacer(1, 4), modelo, raya(alto_mm=13), raya(alto_mm=13), Spacer(1, 4)]

    # ── 5
    f += barra_inf("5. MONTA TÚ DOS TRENES")
    f.append(Paragraph("Escribe una palabra en cada vagón. Pueden ser frases divertidas.", S["it"]))
    f.append(Spacer(1, 3))
    f.append(Vagones())
    f.append(Spacer(1, 8))
    f.append(Vagones())

    f.append(PageBreak())

    # ── 6
    f += barra_inf("6. DIBUJA TU TREN FAVORITO")
    f.append(Paragraph("Dibuja lo que pasa en una de tus dos frases y escríbela debajo, entera.", S["it"]))
    f.append(Spacer(1, 3))
    f.append(Recuadro(120 * mm))
    f.append(Spacer(1, 5))
    f.append(raya(alto_mm=14))

    f.append(Spacer(1, 6))
    f.append(caja("RETO DE VOZ — 20 SEGUNDOS",
                  "Grabad un audio donde el niño diga <b>tres</b> frases enteras de tres piezas. "
                  "Vale mirar el dibujo, no vale mirar el papel."
                  '<br/><font color="#%s"><i>Record 20 seconds: three complete three-piece sentences.</i></font>'
                  % hexc(GREY), NARANJA, NARANJA_S))

    f.append(PageBreak())

    # ── para la familia
    f.append(Paragraph("PARA LA FAMILIA", S["h1"]))
    f.append(Paragraph("<i>For the family · 5 minutes, once during the week</i>", S["sub"]))

    def bloque(titulo, es, en, color=AZUL, fondo=AZUL_S):
        return caja(titulo, es + '<br/><br/><font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), color, fondo)

    f.append(bloque("QUÉ HA APRENDIDO HOY",
                    "A juntar tres palabras en una frase de verdad, en el orden del español: <b>quién + qué hace + "
                    "qué</b>. Hasta ahora decía palabras sueltas («gato», «manzana»); ahora dice «el gato come una "
                    "manzana».",
                    "How to put three words together into a real sentence: who + does what + what. Until now they "
                    "said single words; now they say a full sentence."))
    f.append(Spacer(1, 8))

    juego = [[Paragraph('<font color="white"><b>EL TREN DE LA MERIENDA — 5 MINUTOS</b></font>', S["cellb"]), "", ""]]
    pasos = [("1", "A la hora de merendar, mirad lo que hay en la mesa y decid frases de tres piezas: "
                   "«<b>Papá bebe un café</b>», «<b>Yo como una galleta</b>».",
              "At snack time, look at the table and say three-piece sentences."),
             ("2", "Si el niño dice solo «galleta», no digáis «mal»: decid vosotros la frase entera y esperad "
                   "a que la repita.",
              "If the child says only one word, don't say «wrong» — say the full sentence and wait for them "
              "to repeat it."),
             ("3", "Turnaos. Cada frase completa, un punto. A cinco puntos, gana.",
              "Take turns. One point per full sentence, first to five wins.")]
    for n, es, en in pasos:
        juego.append([Paragraph("<b>%s</b>" % n, S["cellb"]), Paragraph(es, S["cell"]),
                      Paragraph('<font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), S["cell"])])
    tj = Table(juego, colWidths=[9 * mm, 101 * mm, 66 * mm])
    tj.setStyle(TableStyle([("SPAN", (0, 0), (-1, 0)), ("BACKGROUND", (0, 0), (-1, 0), TOMATO),
                            ("BOX", (0, 0), (-1, -1), .9, BORDE), ("INNERGRID", (0, 1), (-1, -1), .5, BORDE),
                            ("VALIGN", (0, 0), (-1, -1), "TOP"),
                            ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                            ("LEFTPADDING", (0, 0), (-1, -1), 7)]))
    f.append(tj)
    f.append(Spacer(1, 8))
    f.append(bloque("DOS COSAS QUE AYUDAN MUCHO",
                    "<b>No corrijáis la letra.</b> A esta edad escribir cuesta muchísimo; la tarea es corta a "
                    "propósito.<br/><b>El artículo va pegado.</b> Decid siempre «<b>una</b> manzana», nunca "
                    "«manzana» a secas: así se lo aprende entero y luego no tiene que añadirlo.",
                    "Don't correct handwriting. Always say the article with the noun («una manzana»), so the child "
                    "learns the whole block.",
                    VERDE, VERDE_S))

    f.append(PageBreak())

    # ── clave y nota para el profe
    f.append(Paragraph("CLAVE Y NOTA PARA EL PROFE", S["h1"]))
    f.append(Paragraph("<i>No se la des al alumno.</i>", S["sub"]))
    clave = [[Paragraph("<b>Ej.</b>", S["cell"]), Paragraph("<b>Respuestas</b>", S["cell"])],
             [Paragraph("2", S["cellb"]),
              Paragraph("verde · azul · rojo · azul · verde · rojo · verde · azul · rojo", S["cell"])],
             [Paragraph("3", S["cellb"]),
              Paragraph("<b>3-1-2</b> &nbsp;·&nbsp; <b>2-3-1</b> &nbsp;·&nbsp; <b>1-3-2</b> &nbsp;·&nbsp; <b>2-3-1</b>", S["cell"])],
             [Paragraph("5 y 6", S["cellb"]),
              Paragraph("Libres. Solo se mira que haya <b>una</b> palabra en cada vagón y que el azul sea una "
                        "persona o un animal.", S["cell"])]]
    f.append(tabla(clave, [18 * mm, 158 * mm]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Se corrige:</b> el orden de los vagones. Nada más.", S["p"]))
    f.append(Paragraph("<b>No se corrige:</b> la caligrafía, las letras al revés, las tildes ni el artículo. "
                       "Con 5 y 6 años, cada tachón resta más de lo que enseña.", S["p"]))

    f.append(Paragraph("TRES SEÑALES DE DIAGNÓSTICO", S["h2"]))
    f.append(Paragraph("<b>1.</b> Si el <b>2 va bien</b> y el <b>3 va mal</b>, conoce las palabras pero no el orden. "
                       "Próxima clase: repite «Monta el tren» y monta tú el vagón azul siempre.", S["p"]))
    f.append(Paragraph("<b>2.</b> Si escribe las palabras sin artículo («manzana»), es que en clase la carta se leyó "
                       "a medias. Próxima clase: en la actividad 1, lee tú la carta entera antes que él, siempre.",
                       S["p"]))
    f.append(Paragraph("<b>3.</b> Si el <b>6 está en blanco</b> pero el audio del reto de voz sale perfecto, "
                       "no es un problema de español, es de escribir. Da la siguiente tarea solo oral y sigue "
                       "adelante: ya está listo para la Torre de Tico y la cuarta pieza.", S["p"]))

    build(path, "El Tren de Tuki · mi primera frase · Español A1", f)


if __name__ == "__main__":
    import sys
    d = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea_tico(d + "/clase-frases-la-torre-de-tico.pdf")
    tarea_tuki(d + "/clase-frases-el-tren-de-tuki.pdf")
