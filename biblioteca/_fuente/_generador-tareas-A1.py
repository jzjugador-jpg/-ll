#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera tres tareas en PDF de las clases nuevas de A1:

    clase-me-gusta-el-marcador.pdf            · me gusta / me gustan      · 9-11 años · formato normal
    clase-la-hora-el-reloj-de-la-semana.pdf   · la hora, ¿a qué hora?     · 9-11 años · formato normal
    clase-animales-la-selva-de-nilo.pdf       · los animales y «tiene»    · 6-8 años  · formato infantil

Formato normal (a partir de 9 años): chuleta, trampas, seis ejercicios en dificultad
creciente, código secreto autocorregible, reto de voz, autoevaluación y clave.
Formato infantil (6-9 años): cuatro páginas con escritura, página «Para la familia»
y nota para el profe. Mismo molde que _generador-tareas-A2-ninos.py.

Uso:  python3 _generador-tareas-A1.py [carpeta_de_salida]
"""
import math
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph, Flowable,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta ───────────────────────────────────────────────────────────
DEEP = colors.HexColor("#2A1B3D")
GREY = colors.HexColor("#6B6478")
TOMATO = colors.HexColor("#E23D28")
ROSA = colors.HexColor("#C2185B")
ROSA_S = colors.HexColor("#FCE7F0")
NARANJA = colors.HexColor("#C25E00")
NARANJA_S = colors.HexColor("#FFF0DC")
SELVA = colors.HexColor("#1F8A4C")
SELVA_S = colors.HexColor("#E2F4E8")
GRIS_REPASO = colors.HexColor("#C9C4D2")

ACENTO = ROSA
FONDO = ROSA_S
BORDE = colors.HexColor("#DCD6E4")

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=26, leading=28, textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13, textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15, textColor=ROSA,
                         spaceBefore=14, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=9.8, leading=13.2, textColor=DEEP, spaceAfter=5),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12, textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.2, leading=11.6, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=11.8, textColor=DEEP),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.4, leading=22, textColor=DEEP, spaceAfter=1),
    # infantil
    "barra": ParagraphStyle("barra", fontName="Helvetica-Bold", fontSize=14, leading=17, textColor=colors.white),
    "grande": ParagraphStyle("grande", fontName="Helvetica-Bold", fontSize=15, leading=19, textColor=DEEP,
                             alignment=1),
}


def set_color(principal, fondo):
    global ACENTO, FONDO
    ACENTO = principal
    FONDO = fondo
    S["h2"].textColor = principal


def hexc(c):
    return c.hexval()[2:]


class Doc(BaseDocTemplate):
    def __init__(self, path, cabecera, infantil=False):
        BaseDocTemplate.__init__(self, path, pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
                                 topMargin=21 * mm, bottomMargin=17 * mm,
                                 title=cabecera, author="Biblioteca de clases web · ELE")
        self.cabecera = cabecera
        self.acento = ACENTO
        self.infantil = infantil
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=self.deco)])

    def deco(self, c, doc):
        c.saveState()
        if self.infantil:
            c.setFillColor(DEEP)
            c.rect(0, A4[1] - 12 * mm, A4[0], 12 * mm, stroke=0, fill=1)
            c.setFillColor(colors.white)
            c.setFont("Helvetica-Bold", 7.6)
            c.drawString(17 * mm, A4[1] - 7.6 * mm, self.cabecera.upper())
            c.drawRightString(A4[0] - 17 * mm, A4[1] - 7.6 * mm, "página %d" % doc.page)
            c.setFillColor(GREY)
            c.setFont("Helvetica", 7.2)
            c.drawCentredString(A4[0] / 2, 9 * mm, "Biblioteca de clases web · ELE")
        else:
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


def caja(titulo, cuerpo, color=TOMATO, fondo=colors.HexColor("#FDF0EE")):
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


def build(path, cab, bloques, infantil=False):
    Doc(path, cab, infantil).build(list(bloques))
    print("✅", path)


# ── dibujos ──────────────────────────────────────────────────────────
class Reloj(Flowable):
    """Esfera de reloj con agujas. Sin números salvo 12, 3, 6 y 9: se lee como uno de verdad."""

    def __init__(self, h, m, d=30 * mm, color=None):
        Flowable.__init__(self)
        self.h, self.m, self.d = h, m, d
        self.color = color or ACENTO
        self.width = self.height = d

    def draw(self):
        c = self.canv
        r = self.d / 2
        cx = cy = r
        c.setStrokeColor(DEEP)
        c.setLineWidth(1.8)
        c.setFillColor(colors.white)
        c.circle(cx, cy, r - 1, stroke=1, fill=1)
        for i in range(12):
            a = math.radians(90 - i * 30)
            l = 3.2 * mm if i % 3 == 0 else 1.6 * mm
            c.setLineWidth(1.4 if i % 3 == 0 else .8)
            c.line(cx + (r - 2.2 * mm) * math.cos(a), cy + (r - 2.2 * mm) * math.sin(a),
                   cx + (r - 2.2 * mm - l) * math.cos(a), cy + (r - 2.2 * mm - l) * math.sin(a))
        c.setFont("Helvetica-Bold", 7)
        c.setFillColor(GREY)
        for n, i in ((12, 0), (3, 3), (6, 6), (9, 9)):
            a = math.radians(90 - i * 30)
            c.drawCentredString(cx + (r - 8.2 * mm) * math.cos(a), cy + (r - 8.2 * mm) * math.sin(a) - 2.4, str(n))
        am = math.radians(90 - self.m * 6)
        ah = math.radians(90 - ((self.h % 12) + self.m / 60) * 30)
        c.setStrokeColor(DEEP)
        c.setLineCap(1)
        c.setLineWidth(2.6)
        c.line(cx, cy, cx + r * .48 * math.cos(ah), cy + r * .48 * math.sin(ah))
        c.setStrokeColor(self.color)
        c.setLineWidth(1.6)
        c.line(cx, cy, cx + r * .74 * math.cos(am), cy + r * .74 * math.sin(am))
        c.setFillColor(DEEP)
        c.circle(cx, cy, 1.3 * mm, stroke=0, fill=1)


class Circulo(Flowable):
    def __init__(self, d=40 * mm):
        Flowable.__init__(self)
        self.d = d
        self.width = self.height = d

    def draw(self):
        c = self.canv
        c.setStrokeColor(DEEP)
        c.setLineWidth(1.6)
        c.circle(self.d / 2, self.d / 2, self.d / 2 - 1, stroke=1, fill=0)


class Unir(Flowable):
    """Dos columnas de palabras con un punto al lado para trazar la línea."""

    def __init__(self, izq, der, ancho=176 * mm, paso=17 * mm):
        Flowable.__init__(self)
        self.izq, self.der, self.paso = izq, der, paso
        self.width = ancho
        self.height = paso * len(izq)

    def draw(self):
        c = self.canv
        n = len(self.izq)
        for i in range(n):
            y = self.height - (i + .5) * self.paso
            c.setFont("Helvetica-Bold", 13)
            c.setFillColor(DEEP)
            c.drawString(4 * mm, y - 4.5, self.izq[i])
            c.setFillColor(ACENTO)
            c.circle(70 * mm, y, 1.9 * mm, stroke=0, fill=1)
            c.circle(104 * mm, y, 1.9 * mm, stroke=0, fill=1)
            c.setFillColor(DEEP)
            c.setFont("Helvetica", 12.5)
            c.drawString(110 * mm, y - 4.3, self.der[i])


class Recuadro(Flowable):
    def __init__(self, alto, ancho=176 * mm):
        Flowable.__init__(self)
        self.width, self.height = ancho, alto

    def draw(self):
        c = self.canv
        c.setStrokeColor(DEEP)
        c.setLineWidth(1.4)
        c.roundRect(0, 0, self.width, self.height, 4 * mm, stroke=1, fill=0)


def barra_inf(txt):
    t = Table([[Paragraph(txt, S["barra"])]], colWidths=[176 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), ACENTO),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 7),
                           ("LEFTPADDING", (0, 0), (-1, -1), 8)]))
    return [Spacer(1, 8), t, Spacer(1, 3)]


def raya(ancho_mm=176):
    t = Table([[""]], colWidths=[ancho_mm * mm], rowHeights=[13 * mm])
    t.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), .9, GREY)]))
    return t


# ─────────────────────────────────────────────────────────────────────
# TAREA 1 · EL MARCADOR — me gusta / me gustan
# ─────────────────────────────────────────────────────────────────────
def tarea_marcador(path):
    set_color(ROSA, ROSA_S)
    f = portada("EL MARCADOR",
                "Tarea · 30-40 minutos · me gusta y me gustan · Español A1 · 9-11 años")

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph(
        "Hazla con esta hoja delante. <b>La página 1 está para copiar de ella</b>: no es un examen de memoria. "
        "Antes de escribir el verbo, haz lo mismo que en clase: <b>no mires el verbo, mira lo que viene "
        "después</b>. ¿Es una cosa o son varias?", S["p"]))
    f.append(Paragraph("<i>Do it with page 1 in front of you — copying from it is allowed and expected.</i>", S["it"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["Una cosa \u2192 gusta", "English", "Varias cosas \u2192 gustan", "English"],
             ["me gusta <b>el</b> fútbol", "I like football", "me gustan <b>los</b> perros", "I like dogs"],
             ["me gusta <b>la</b> pizza", "I like pizza", "me gustan <b>los</b> gatos", "I like cats"],
             ["me gusta <b>la</b> música", "I like music", "me gustan <b>los</b> videojuegos", "I like video games"],
             ["me gusta <b>el</b> chocolate", "I like chocolate", "me gustan <b>las</b> matemáticas", "I like maths"],
             ["me gusta <b>la</b> playa", "I like the beach", "me gustan <b>los</b> lunes", "I like Mondays"],
             ["me gusta <b>nadar</b>", "I like swimming", "me gustan <b>las</b> vacaciones", "I like holidays"]]
    f.append(fila_tabla(filas, [48 * mm, 36 * mm, 54 * mm, 38 * mm]))

    f.append(Paragraph("EL TRUCO — mira la primera palabra de detrás", S["h2"]))
    f.append(dos_columnas(
        "el · la · un verbo \u2192 GUSTA",
        "Me gusta <b>el</b> helado.<br/>Me gusta <b>la</b> música.<br/>Me gusta <b>leer</b>. "
        "<i>(un verbo cuenta como una cosa)</i>",
        ROSA, ROSA_S,
        "los · las \u2192 GUSTAN",
        "Me gustan <b>los</b> trenes.<br/>Me gustan <b>las</b> fresas.<br/>No me gustan <b>los</b> deberes.",
        SELVA, SELVA_S))
    f.append(Spacer(1, 8))
    f.append(caja("TRES MANERAS DE USARLO",
                  "<b>Me gusta…</b> (sí) &nbsp;&nbsp; <b>No me gusta…</b> (no) &nbsp;&nbsp; "
                  "<b>¿Te gusta…?</b> (preguntar a otra persona)<br/>"
                  "<i>The «no» goes before «me». The question just changes «me» into «te».</i>",
                  ROSA, ROSA_S))

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. Empezar por «yo».</b> «Yo gusto la pizza» está mal. En español la frase empieza por "
                       "<b>me</b>: «<b>Me</b> gusta la pizza».", S["p"]))
    f.append(Paragraph("<b>2. Poner «gustan» delante de un verbo.</b> «Me gustan nadar» está mal. Un verbo cuenta "
                       "como una sola cosa: «Me <b>gusta</b> nadar».", S["p"]))
    f.append(Paragraph("<b>3. Quitar el, la, los, las.</b> En inglés decimos <i>I like pizza</i>, pero en español "
                       "va la palabra pequeña: «Me gusta <b>la</b> pizza». Y además es la pista para elegir "
                       "gusta o gustan.", S["p"]))

    f.append(PageBreak())

    f.append(Paragraph("1. ¿GUSTA O GUSTAN? — marca la casilla", S["h2"]))
    f.append(Paragraph("Mira solo lo que viene después del hueco. No hace falta escribir nada.", S["it"]))
    f.append(marcar(["Me ______ los perros.", "Me ______ el fútbol.", "Me ______ nadar en el mar.",
                     "No me ______ las matemáticas.", "Me ______ la música.", "¿Te ______ los videojuegos?",
                     "Me ______ mucho las vacaciones.", "No me ______ el brócoli."], "GUSTA", "GUSTAN"))

    f.append(Paragraph("2. ESCRIBE LA FRASE ENTERA", S["h2"]))
    f.append(Paragraph("<b>sí</b> = te gusta &nbsp;·&nbsp; <b>no</b> = no te gusta. Ejemplo: "
                       "<b>no</b> · los lunes \u2192 <i>No me gustan los lunes.</i>", S["it"]))
    f += huecos(["<b>sí</b> · los gatos \u2192 ________________________________________",
                 "<b>sí</b> · el chocolate \u2192 ________________________________________",
                 "<b>no</b> · la playa \u2192 ________________________________________",
                 "<b>sí</b> · las fresas \u2192 ________________________________________",
                 "<b>no</b> · los deberes \u2192 ________________________________________",
                 "<b>sí</b> · bailar \u2192 ________________________________________"])

    f.append(Paragraph("3. CAZA AL INTRUSO — en cada grupo hay una frase mal", S["h2"]))
    f.append(Paragraph("Táchala y escríbela bien en la línea de abajo.", S["it"]))
    f += intrusos([["a) Me gusta la pizza.", "b) Me gustan los perros.", "c) Me gusta los gatos.",
                    "d) Me gusta el chocolate."],
                   ["a) No me gustan los lunes.", "b) Me gustan nadar.", "c) Me gusta leer.",
                    "d) Me gusta la playa."],
                   ["a) ¿Te gustan las fresas?", "b) ¿Te gusta el cine?", "c) ¿Te gustan la música?",
                    "d) ¿Te gustan los trenes?"],
                   ["a) Yo gusto los videojuegos.", "b) Me gusta el baloncesto.", "c) No me gusta el frío.",
                    "d) Me gustan las vacaciones."]])

    f.append(PageBreak())
    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si al final sale una palabra de verdad, "
                       "lo tienes todo bien. <i>If the word makes no sense, one answer is wrong.</i>", S["it"]))
    f += codigo([("Me ______ el baloncesto.", "gusta = H", "gustan = M"),
                 ("Me ______ los trenes.", "gusta = R", "gustan = E"),
                 ("No me ______ las verduras.", "gustan = L", "gusta = T"),
                 ("Me ______ bailar.", "gustan = S", "gusta = A"),
                 ("¿Te ______ los animales?", "gusta = P", "gustan = D"),
                 ("Me ______ la música rock.", "gusta = O", "gustan = I")],
                "Seis letras. Es algo muy frío que le gusta a casi todo el mundo.", 6)

    f.append(Paragraph("5. DILO EN ESPAÑOL", S["h2"]))
    f.append(Paragraph("Frase entera. Acuérdate de la trampa 3: el, la, los, las.", S["it"]))
    for e in ["I like dogs.", "I don't like Mondays.", "I like swimming.", "Do you like pizza?",
              "I like maths, but I don't like homework."]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(PageBreak())

    f.append(Paragraph("6. LO QUE TE GUSTA A TI — ocho frases", S["h2"]))
    f.append(Paragraph("Cuatro con <b>me gusta</b> y cuatro con <b>me gustan</b>. Pueden ser con «no». "
                       "<b>Subraya la palabra que va detrás del verbo</b> en las ocho.", S["it"]))
    for _ in range(8):
        f.append(Paragraph("_" * 78, S["line"]))

    f += voz_y_semaforo("En 30 segundos y sin leer: tres cosas que te gustan y dos que no te gustan. "
                        "Una de las que te gustan tiene que llevar «gustan».",
                        "Record it on your phone and send it to me before the next class.",
                        ["Sé cuándo va «gusta» y cuándo «gustan»",
                         "Empiezo la frase por «me», no por «yo»",
                         "Digo lo que me gusta sin mirar el papel"])

    f.append(PageBreak())

    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(clave_tabla([
        ("1", "GUSTA: 2, 3, 5, 8 &nbsp;·&nbsp; GUSTAN: 1, 4, 6, 7"),
        ("2", "1 Me gustan los gatos. · 2 Me gusta el chocolate. · 3 No me gusta la playa. · "
              "4 Me gustan las fresas. · 5 No me gustan los deberes. · 6 Me gusta bailar."),
        ("3", "G1: c \u2192 Me gustan los gatos. · G2: b \u2192 Me gusta nadar. · "
              "G3: c \u2192 ¿Te gusta la música? · G4: a \u2192 Me gustan los videojuegos."),
        ("4", "H · E · L · A · D · O \u2192 <b>HELADO</b>"),
        ("5", "Me gustan los perros. / No me gustan los lunes. / Me gusta nadar. / ¿Te gusta la pizza? / "
              "Me gustan las matemáticas, pero no me gustan los deberes."),
        ("6", "Libre. Se corrige solo gusta / gustan y que la frase empiece por «me»."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> gusta o gustan, y «yo gusto» en lugar de «me gusta». Nada más.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> las tildes, la letra, ni si se olvida un artículo en una frase que "
                       "por lo demás está bien. Si en el 6 escribe «me gusta pizza», el verbo está bien elegido: "
                       "cuenta como acierto. El artículo se trabaja hablando, no tachando.", S["p"]))

    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(fila_tabla([
        ["Lo que ves", "Lo que significa y qué hacer"],
        ["Acierta el 1 y falla el 2",
         "Reconoce la forma cuando se la das, pero no la elige solo. Próxima clase: la actividad 02 "
         "(Una o varias) otra vez, y después directamente la 05 contra ti."],
        ["Pone «gustan» delante de nadar o bailar",
         "Está contando letras, no cosas. Próxima clase: cinco minutos solo con verbos detrás, "
         "diciendo «un verbo = una cosa» con el dedo levantado."],
        ["Lo escribe todo bien pero el audio dura diez segundos",
         "Sabe la regla y no la usa hablando. Próxima clase: la 06 (Dilo en voz alta) entera, "
         "sin corregir durante, y una sola corrección al final."]], [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Pregúntale qué le gusta a su madre o a su hermano. Va a decir «me gusta», y ahí está el "
                       "siguiente paso: <b>le gusta</b>. Es la carta regalo de la clase y la puerta a hablar de "
                       "otras personas sin cambiar nada más de la frase.", S["p"]))

    build(path, "El Marcador · me gusta y me gustan · Español A1", f)


# ─────────────────────────────────────────────────────────────────────
# TAREA 2 · EL RELOJ DE LA SEMANA — la hora
# ─────────────────────────────────────────────────────────────────────
def rejilla_relojes(horas):
    """Relojes de cuatro en cuatro, con una raya debajo para escribir la hora."""
    filas = []
    for i in range(0, len(horas), 4):
        grupo = horas[i:i + 4]
        filas.append([Reloj(h, m, 30 * mm, NARANJA) for h, m in grupo])
        filas.append([Paragraph("%d. ________________" % (i + j + 1), S["cell"]) for j in range(len(grupo))])
    t = Table(filas, colWidths=[44 * mm] * 4)
    t.setStyle(TableStyle([("ALIGN", (0, 0), (-1, -1), "CENTER"), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                           ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 8)]))
    return t


def tarea_reloj(path):
    set_color(NARANJA, NARANJA_S)
    f = portada("EL RELOJ DE LA SEMANA",
                "Tarea · 30-40 minutos · ¿qué hora es? y ¿a qué hora? · Español A1 · 9-11 años")

    f.append(Paragraph("CÓMO SE HACE ESTA TAREA", S["h2"]))
    f.append(Paragraph(
        "Hazla con esta hoja delante. <b>La página 1 está para copiar de ella.</b> Di cada hora en voz alta "
        "mientras la escribes. Y antes de contestar, mira bien la pregunta: <b>¿qué hora es?</b> y "
        "<b>¿a qué hora…?</b> no se contestan igual.", S["p"]))
    f.append(Paragraph("<i>Page 1 is there to be copied from. Say every time out loud as you write it.</i>", S["it"]))

    f.append(Paragraph("LA CHULETA — mírala siempre que dudes", S["h2"]))
    filas = [["Reloj", "¿Qué hora es?", "Reloj", "¿Qué hora es?"],
             ["1:00", "<b>Es la</b> una", "6:00", "Son las seis"],
             ["2:00", "Son las dos", "7:00", "Son las siete"],
             ["3:00", "Son las tres", "8:00", "Son las ocho"],
             ["4:00", "Son las cuatro", "9:00", "Son las nueve"],
             ["5:00", "Son las cinco", "10:00", "Son las diez"]]
    f.append(fila_tabla(filas, [22 * mm, 66 * mm, 22 * mm, 66 * mm]))
    f.append(Spacer(1, 6))
    f.append(fila_tabla([["Minutos", "Se dice", "Ejemplo"],
                         [":15", "y cuarto", "4:15 \u2192 Son las cuatro <b>y cuarto</b>."],
                         [":30", "y media", "7:30 \u2192 Son las siete <b>y media</b>. &nbsp; 1:30 \u2192 Es la una <b>y media</b>."]],
                        [22 * mm, 36 * mm, 118 * mm]))

    f.append(Paragraph("EL TRUCO — dos preguntas, dos respuestas", S["h2"]))
    f.append(dos_columnas(
        "¿Qué hora es? \u2192 SON LAS / ES LA",
        "Es ahora, mirando el reloj.<br/><br/>¿Qué hora es? \u2192 <b>Son las</b> cinco.<br/>"
        "¿Qué hora es? \u2192 <b>Es la</b> una.",
        NARANJA, NARANJA_S,
        "¿A qué hora…? \u2192 A LAS / A LA",
        "Es cuándo haces algo.<br/><br/>¿A qué hora comes? \u2192 Como <b>a las</b> dos.<br/>"
        "¿A qué hora es el partido? \u2192 <b>A la</b> una.",
        colors.HexColor("#1F3F9E"), colors.HexColor("#E6ECFA")))
    f.append(Spacer(1, 8))
    f.append(caja("LAS PARTES DEL DÍA",
                  "las diez <b>de la mañana</b> · las cinco <b>de la tarde</b> · las diez <b>de la noche</b><br/>"
                  "<i>The clock is the same at 10 a.m. and 10 p.m. — in Spanish, you say which one.</i>",
                  NARANJA, NARANJA_S))

    f.append(PageBreak())

    f.append(Paragraph("LAS TRAMPAS (los tres fallos de siempre)", S["h2"]))
    f.append(Paragraph("<b>1. «Son las una».</b> Está mal. La una es la única hora con <b>es</b>: «<b>Es la</b> una», "
                       "y también «Es la una y media».", S["p"]))
    f.append(Paragraph("<b>2. Contestar «son las siete» a «¿a qué hora te levantas?».</b> Esa pregunta pide "
                       "<b>a las</b>: «Me levanto <b>a las</b> siete».", S["p"]))
    f.append(Paragraph("<b>3. «En las siete».</b> En inglés es <i>at seven</i>, pero en español no se dice "
                       "«en»: «Como <b>a las</b> dos».", S["p"]))

    f.append(Paragraph("1. ¿QUÉ HORA ES? — mira el reloj y escríbelo", S["h2"]))
    f.append(Paragraph("La aguja corta dice la hora. La larga dice los minutos. Frase entera: «Son las…».", S["it"]))
    f.append(rejilla_relojes([(1, 0), (3, 0), (7, 30), (10, 0), (4, 15), (1, 30), (8, 0), (6, 30)]))

    f.append(Paragraph("2. ¿ES LA O SON LAS? — marca la casilla", S["h2"]))
    f.append(Paragraph("Solo una hora lleva «es la». Búscala.", S["it"]))
    f.append(marcar(["______ tres en punto.", "______ una.", "______ nueve y cuarto.", "______ una y cuarto.",
                     "______ doce de la noche.", "______ cinco y media.", "______ una y media.", "______ dos."],
                    "ES LA", "SON LAS"))

    f.append(PageBreak())
    f.append(Paragraph("3. ¿QUÉ HORA ES? O ¿A QUÉ HORA? — completa", S["h2"]))
    f.append(Paragraph("Usa una de estas cuatro: <b>es la · son las · a la · a las</b>. Mira la pregunta primero.",
                       S["it"]))
    f += huecos(["¿Qué hora es? — ______________ cuatro.",
                 "¿A qué hora comes? — Como ______________ dos.",
                 "¿Qué hora es? — ______________ una y media.",
                 "¿A qué hora empieza el cole? — Empieza ______________ nueve.",
                 "¿A qué hora te acuestas? — Me acuesto ______________ nueve y media.",
                 "¿Qué hora es? — ______________ once de la noche.",
                 "¿A qué hora es el partido? — Es ______________ una."])

    f.append(Paragraph("4. EL CÓDIGO SECRETO — se corrige solo", S["h2"]))
    f.append(Paragraph("Elige la opción buena y apunta su letra. Si sale una palabra de verdad, está todo bien.",
                       S["it"]))
    f += codigo([("______ las ocho de la mañana.", "Es = F", "Son = R"),
                 ("______ la una.", "Es = E", "Son = A"),
                 ("Me levanto ______ las siete.", "en = N", "a = L"),
                 ("Me acuesto a las diez de la ______.", "noche = O", "mañana = I"),
                 ("¿______ qué hora comes?", "A = J", "En = G")],
                "Cinco letras. Lo miras para saber la hora.", 5)

    f.append(Paragraph("5. DILO EN ESPAÑOL", S["h2"]))
    f.append(Paragraph("Frase entera. Cuidado con las trampas 1 y 3.", S["it"]))
    for e in ["It's one o'clock.", "It's half past three.", "I get up at seven.", "School starts at nine.",
              "I go to bed at ten at night."]:
        f.append(Paragraph("<i>%s</i>" % e, S["it"]))
        f.append(Paragraph("_" * 78, S["line"]))

    f.append(PageBreak())
    f.append(Paragraph("6. LA AGENDA DE TU SÁBADO — seis horas", S["h2"]))
    f.append(Paragraph("Seis cosas que haces el sábado, cada una con su hora. <b>Frases enteras, no lista.</b> "
                       "Ejemplo: <i>Desayuno a las nueve de la mañana.</i>", S["it"]))
    ag = [[Paragraph("<b>Hora</b>", S["cell"]), Paragraph("<b>La frase entera</b>", S["cell"])]]
    for _ in range(6):
        ag.append([Paragraph("", S["line"]), Paragraph("", S["line"])])
    t = tabla(ag, [28 * mm, 148 * mm], zebra=False)
    t._argH[1:] = [10 * mm] * 6
    f.append(t)

    f += voz_y_semaforo("Cuenta tu sábado en 30 segundos, sin leer: cinco cosas que haces, cada una con su hora "
                        "y su parte del día.",
                        "Record it on your phone and send it to me before the next class.",
                        ["Digo la hora que marca un reloj",
                         "Sé cuándo va «es la» y cuándo «son las»",
                         "Contesto «¿a qué hora…?» con «a las»"])

    f.append(PageBreak())

    f.append(Paragraph("CLAVE PARA EL PROFE", S["h2"]))
    f.append(clave_tabla([
        ("1", "1 Es la una · 2 Son las tres · 3 Son las siete y media · 4 Son las diez · "
              "5 Son las cuatro y cuarto · 6 Es la una y media · 7 Son las ocho · 8 Son las seis y media"),
        ("2", "ES LA: 2, 4, 7 &nbsp;·&nbsp; SON LAS: 1, 3, 5, 6, 8"),
        ("3", "1 Son las · 2 a las · 3 Es la · 4 a las · 5 a las · 6 Son las · 7 a la"),
        ("4", "R · E · L · O · J \u2192 <b>RELOJ</b>"),
        ("5", "Es la una. / Son las tres y media. / Me levanto a las siete. / El cole empieza a las nueve "
              "<i>(o: Empiezo el cole a las nueve)</i>. / Me acuesto a las diez de la noche."),
        ("6", "Libre. Se corrige solo la hora: «a las» + número, y «es la / son las» si la usa."),
    ]))

    f.append(Paragraph("QUÉ CORREGIR Y QUÉ NO", S["h2"]))
    f.append(Paragraph("<b>Corrige:</b> es la / son las, y que «¿a qué hora?» lleve «a las». Nada más.", S["p"]))
    f.append(Paragraph("<b>No corrijas:</b> los verbos de la agenda del 6 (si escribe «yo levanto», déjalo: "
                       "los reflexivos llegan en la clase siguiente de la ruta), ni las tildes, ni si pone "
                       "«de la tarde» a las ocho. En el reloj, si confunde las agujas en el 5 y el 6 "
                       "pero acierta el resto, es lectura de reloj, no español: no cuenta como fallo.", S["p"]))

    f.append(Paragraph("TRES SEÑALES PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(fila_tabla([
        ["Lo que ves", "Lo que significa y qué hacer"],
        ["Escribe «son las una» en el 1 y bien en el 2",
         "Conoce la regla cuando la busca, no cuando escribe libre. Próxima clase: la actividad 01 empezando "
         "y terminando por la carta de la una."],
        ["Contesta «son las» en el 3 a todas",
         "No distingue las dos preguntas. Próxima clase: la 03 despacio, y tú haces solo preguntas con "
         "«¿a qué hora…?» hasta que conteste tres seguidas bien."],
        ["El 6 es una lista de horas sin verbos",
         "Tiene la hora pero no la engancha a su día. Próxima clase: la 06 (Dilo en voz alta) con la regla "
         "de la nota: «las siete» no cuenta, «me levanto a las siete» sí."]], [58 * mm, 118 * mm]))

    f.append(Paragraph("GANCHO PARA LA PRÓXIMA CLASE", S["h2"]))
    f.append(Paragraph("Mira la agenda del ejercicio 6. Casi seguro que ha escrito «levanto a las ocho» o "
                       "«ducho a las nueve». Ese hueco es la clase siguiente de la ruta <b>Mi día entero</b>: "
                       "<b>El Espejo Mágico</b>, donde entra «me levanto».", S["p"]))

    build(path, "El Reloj de la Semana · la hora · Español A1", f)


# ─────────────────────────────────────────────────────────────────────
# TAREA 3 · LA SELVA DE NILO — los animales (formato infantil)
# ─────────────────────────────────────────────────────────────────────
def tarea_selva(path):
    set_color(SELVA, SELVA_S)
    f = []
    f.append(Paragraph("LA SELVA DE NILO", S["h1"]))
    f.append(Paragraph("<b>Tarea de casa · 20-25 minutos · Los animales y el verbo tener · Español A1</b>",
                       S["sub"]))
    t = Table([[Paragraph("<b>Me llamo:</b>", S["p"]), "", Paragraph("<b>Fecha:</b>", S["p"]), ""]],
              colWidths=[22 * mm, 68 * mm, 16 * mm, 70 * mm])
    t.setStyle(TableStyle([("LINEBELOW", (1, 0), (1, 0), .9, DEEP), ("LINEBELOW", (3, 0), (3, 0), .9, DEEP),
                           ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    f.append(t)

    # ── 1
    f += barra_inf("1. DIBUJA, REPASA LA PALABRA Y ESCRÍBELA")
    f.append(Paragraph("Dibuja el animal dentro del círculo. Después repasa la palabra gris y escríbela tú en la raya.",
                       S["it"]))
    animales = [("EL LEÓN", "lion"), ("EL ELEFANTE", "elephant"), ("EL MONO", "monkey"),
                ("LA JIRAFA", "giraffe"), ("LA RANA", "frog"), ("EL LORO", "parrot")]
    celdas = []
    for nombre, en in animales:
        celdas.append([Circulo(38 * mm), Spacer(1, 4),
                       Paragraph(nombre, S["grande"]),
                       Paragraph('<font size="7.5" color="#%s">%s</font>' % (hexc(GREY), en),
                                 ParagraphStyle("c", parent=S["cell"], alignment=1)),
                       Paragraph('<font color="#%s">%s</font>' % (hexc(GRIS_REPASO), nombre), S["grande"]),
                       Spacer(1, 5), raya(46)])
    rej = Table([celdas[0:3], celdas[3:6]], colWidths=[58.6 * mm] * 3)
    rej.setStyle(TableStyle([("ALIGN", (0, 0), (-1, -1), "CENTER"), ("VALIGN", (0, 0), (-1, -1), "TOP"),
                             ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 8)]))
    f.append(rej)

    f.append(PageBreak())

    # ── 2
    f += barra_inf("2. UNE CADA ANIMAL CON LO QUE TIENE")
    f.append(Paragraph("Traza la línea con el dedo primero y con el lápiz después. "
                       "Di la frase entera: «el elefante tiene…».", S["it"]))
    f.append(Spacer(1, 4))
    f.append(Unir(["EL ELEFANTE", "LA JIRAFA", "EL LORO", "EL MONO", "LA TORTUGA"],
                  ["una cola larga", "plumas de colores", "una nariz grande",
                   "una casa en la espalda", "un cuello largo"]))

    # ── 3
    f += barra_inf("3. ESCRIBE LAS LETRAS QUE FALTAN")
    f.append(Paragraph("Mira la página 1 si no te acuerdas. Vale copiar.", S["it"]))
    letras = [("E L &nbsp; L _ Ó N", "lion"), ("L A &nbsp; J _ R A F A", "giraffe"),
              ("E L &nbsp; M _ N _", "monkey"), ("L A &nbsp; T _ R T U G A", "turtle"),
              ("E L &nbsp; C _ C O D R _ L O", "crocodile"), ("L A &nbsp; S E R P _ E N T E", "snake")]
    data = []
    for i, (w, en) in enumerate(letras, 1):
        data.append([Paragraph("<b>%d.</b>" % i, S["grande"]),
                     Paragraph('<font name="Helvetica-Bold" size="16">%s</font>' % w,
                               ParagraphStyle("l", parent=S["cell"], leading=20, alignment=1)),
                     Paragraph('<font color="#%s">%s</font>' % (hexc(GREY), en), S["cell"])])
    tl = Table(data, colWidths=[16 * mm, 118 * mm, 42 * mm], rowHeights=[14 * mm] * len(data))
    tl.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1, BORDE), ("INNERGRID", (0, 0), (-1, -1), .6, BORDE),
                            ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                            ("BACKGROUND", (0, 1), (-1, 1), colors.HexColor("#F7FBF8")),
                            ("BACKGROUND", (0, 3), (-1, 3), colors.HexColor("#F7FBF8")),
                            ("BACKGROUND", (0, 5), (-1, 5), colors.HexColor("#F7FBF8"))]))
    f.append(tl)

    f.append(PageBreak())

    # ── 4
    f += barra_inf("4. COPIA LA FRASE DOS VECES")
    f.append(Paragraph("Cuidado: aquí es <b>TIENE</b>. Léela en voz alta cada vez que la escribas.", S["it"]))
    modelo = Table([[Paragraph("El elefante tiene una nariz grande.", S["grande"])]], colWidths=[176 * mm])
    modelo.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.4, ACENTO), ("BACKGROUND", (0, 0), (-1, -1), FONDO),
                                ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 11)]))
    f += [Spacer(1, 4), modelo, raya(), raya(), Spacer(1, 6)]

    # ── 5
    f += barra_inf("5. DIBUJA TU ANIMAL FAVORITO Y ESCRIBE")
    f.append(Paragraph("Una frase con <b>es</b> y dos con <b>tiene</b>. Puede ser un animal de la selva o de tu casa.",
                       S["it"]))
    f.append(Spacer(1, 3))
    f.append(Recuadro(100 * mm))
    f.append(Spacer(1, 4))
    for inicio in ["Es", "Tiene", "Tiene"]:
        fila = Table([[Paragraph("<b>%s</b>" % inicio, S["grande"]), ""]], colWidths=[22 * mm, 154 * mm],
                     rowHeights=[13 * mm])
        fila.setStyle(TableStyle([("LINEBELOW", (1, 0), (1, 0), .9, GREY), ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
                                  ("LEFTPADDING", (0, 0), (0, 0), 0)]))
        f.append(fila)

    f.append(PageBreak())

    # ── para la familia
    f.append(Paragraph("PARA LA FAMILIA", S["h1"]))
    f.append(Paragraph("<i>For the family · 5 minutes, once during the week</i>", S["sub"]))

    def bloque(titulo, es, en, color=SELVA, fondo=SELVA_S):
        return caja(titulo, es + '<br/><br/><font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), color, fondo)

    f.append(bloque("QUÉ HA APRENDIDO HOY",
                    "Diez animales de la selva con su artículo (<b>el</b> león, <b>la</b> jirafa) y una frase para "
                    "describirlos con lo que tienen: «<b>el elefante tiene una nariz grande</b>». Es la última clase "
                    "de la ruta <i>Mis primeras palabras</i>: ya junta palabra y frase.",
                    "Ten jungle animals with their article, and one sentence to describe them by what they have: "
                    "«the elephant has a big nose». This closes the route «My first words»."))
    f.append(Spacer(1, 8))

    juego = [[Paragraph('<font color="white"><b>EL ANIMAL MISTERIOSO — 5 MINUTOS</b></font>', S["cellb"]), "", ""]]
    pasos = [("1", "Pensad un animal de la clase sin decirlo. Dad dos pistas con <b>tiene</b>: «tiene una cola larga, "
                   "tiene cuatro patas».", "Think of an animal from the lesson. Give two clues using «tiene» (has)."),
             ("2", "El niño adivina con el artículo: «¡<b>el</b> mono!». Si dice solo «mono», repetid vosotros "
                   "«el mono» y seguid.", "The child guesses with the article. If they skip it, just say it back "
                   "correctly and carry on."),
             ("3", "Cambiad los papeles: ahora da él las pistas. Tienen que empezar por «tiene».",
              "Swap roles: now the child gives the clues, always starting with «tiene».")]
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
                    "<b>Da igual si el animal está bien dibujado.</b> El dibujo sirve para que se acuerde de la palabra, "
                    "no se evalúa.<br/><b>No corrijáis la letra ni las tildes.</b> Lo único que importa esta semana es "
                    "que diga «tiene» y no solo el nombre del animal.",
                    "The drawing doesn't need to be good — it's there to anchor the word. Don't correct handwriting or "
                    "accents: this week, what matters is that they say «tiene».",
                    colors.HexColor("#1F3F9E"), colors.HexColor("#E6ECFA")))
    f.append(Spacer(1, 8))
    f.append(bloque("RETO DE VOZ — 20 SEGUNDOS",
                    "Grabad un audio donde el niño describa su animal favorito del ejercicio 5: una frase con <b>es</b> "
                    "y dos con <b>tiene</b>. Mandádselo al profe antes de la próxima clase.",
                    "Record 20 seconds: the child describes their favourite animal — one sentence with «es», two with "
                    "«tiene».", NARANJA, NARANJA_S))

    f.append(Spacer(1, 12))
    f.append(barra_inf("PARA EL PROFE")[1])
    f.append(Spacer(1, 6))
    f.append(Paragraph("<b>Qué se corrige y qué no.</b> Se corrige <b>tiene</b> (que no ponga «es» donde va "
                       "«tiene») y que la palabra del animal sea reconocible. No se corrige la caligrafía, ni las "
                       "tildes, ni el artículo, ni la concordancia (<i>la jirafa tiene un cuello largo</i> y "
                       "<i>una cuello largo</i> valen igual esta semana).", S["p"]))
    f.append(Paragraph("<b>Qué mirar primero.</b> El ejercicio 5. Si escribe «es una cola larga», no es un descuido: "
                       "es y tiene están ocupando el mismo hueco. Próxima clase, empieza por la actividad 05 "
                       "(¿Qué falta?) y haz tú cinco ejemplos señalando el animal antes de pedirle nada.", S["p"]))
    f.append(Paragraph("<b>Señal de diagnóstico.</b> Si el ejercicio 3 está perfecto pero en el 5 solo hay nombres "
                       "de animales, sabe las palabras y no monta la frase. Es normal a esta edad: en la próxima "
                       "clase dale siempre la frase empezada («Tiene…») en la 06, no solo en la última carta.", S["p"]))

    build(path, "La Selva de Nilo · los animales · Español A1", f, infantil=True)


if __name__ == "__main__":
    import sys
    d = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea_marcador(d + "/clase-me-gusta-el-marcador.pdf")
    tarea_reloj(d + "/clase-la-hora-el-reloj-de-la-semana.pdf")
    tarea_selva(d + "/clase-animales-la-selva-de-nilo.pdf")
