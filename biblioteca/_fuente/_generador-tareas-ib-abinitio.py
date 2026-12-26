#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera las tareas en PDF de la ruta «IB Spanish ab initio · del cero al oral».

    ib-abinitio-2-hay-esta.pdf   · sesión 2 · hay / está / están y el recorrido de la imagen

Mismo aspecto que el material de ruta (material/_generador-material-ib.py).
Uso:  python3 _generador-tareas-ib-abinitio.py [carpeta_de_salida]
"""
import sys, os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

DEEP = colors.HexColor("#2A1B3D")
GREY = colors.HexColor("#6B6478")
AZUL = colors.HexColor("#1F3F9E")
AZUL_S = colors.HexColor("#E7EEFB")
VERDE = colors.HexColor("#1F8A4C")
VERDE_S = colors.HexColor("#E2F4E8")
GRANA = colors.HexColor("#B03A2E")
GRANA_S = colors.HexColor("#FBEBE9")
NARANJA = colors.HexColor("#C25E00")
NARANJA_S = colors.HexColor("#FFF0DC")
BORDE = colors.HexColor("#DCD6E4")
ARENA = colors.HexColor("#F6F1E8")

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=24, leading=27, textColor=DEEP),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13.5, textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=13, leading=15, textColor=AZUL,
                         spaceBefore=14, spaceAfter=3),
    "en": ParagraphStyle("en", fontName="Helvetica-Oblique", fontSize=9, leading=11.5, textColor=GREY, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=10, leading=13.5, textColor=DEEP, spaceAfter=5),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.6, leading=12.2, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.8, leading=12.2, textColor=DEEP),
    "cellc": ParagraphStyle("cellc", fontName="Helvetica", fontSize=9.6, leading=12.2, textColor=DEEP, alignment=1),
    "frase": ParagraphStyle("frase", fontName="Helvetica", fontSize=11, leading=14, textColor=DEEP),
}


class Doc(BaseDocTemplate):
    def __init__(self, path, cab):
        BaseDocTemplate.__init__(self, path, pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
                                 topMargin=16 * mm, bottomMargin=16 * mm, title=cab)
        self.cab = cab
        self.addPageTemplates([PageTemplate("n", [Frame(self.leftMargin, self.bottomMargin,
                                                        self.width, self.height, id="f")],
                                            onPage=self._pie)])

    def _pie(self, c, d):
        c.saveState()
        c.setFont("Helvetica", 7.6)
        c.setFillColor(GREY)
        c.drawString(17 * mm, 10 * mm, self.cab)
        c.drawRightString(A4[0] - 17 * mm, 10 * mm, "Biblioteca de clases web ELE · IB Spanish ab initio")
        c.restoreState()


def caja(titulo, cuerpo, color=AZUL, fondo=AZUL_S, ancho=176):
    t = Table([[Paragraph(f"<b>{titulo}</b>", ParagraphStyle("ct", parent=S["cell"], fontName="Helvetica-Bold",
                                                            fontSize=10.5, textColor=color))],
               [Paragraph(cuerpo, S["cell"])]], colWidths=[ancho * mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), fondo),
        ("LINEBEFORE", (0, 0), (0, -1), 3, color),
        ("LEFTPADDING", (0, 0), (-1, -1), 11), ("RIGHTPADDING", (0, 0), (-1, -1), 11),
        ("TOPPADDING", (0, 0), (-1, 0), 8), ("BOTTOMPADDING", (0, -1), (-1, -1), 8),
        ("TOPPADDING", (0, 1), (-1, 1), 2)]))
    return t


def renglones(n, ancho=176, alto=9):
    t = Table([[""] for _ in range(n)], colWidths=[ancho * mm], rowHeights=[alto * mm] * n)
    t.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), .8, BORDE)]))
    return t


def plano(celdas, etiquetas=True, alto=24):
    """Plano de una habitación: fila de arriba = al fondo, fila de abajo = delante."""
    cols = ["a la izquierda", "en el centro", "a la derecha"]
    data = []
    if etiquetas:
        data.append([""] + [Paragraph(f"<b>{c}</b>", ParagraphStyle("pc", parent=S["cellc"], textColor=AZUL,
                                                                     fontSize=8.8)) for c in cols])
    filas = ["al fondo", "delante"]
    for i, fila in enumerate(celdas):
        data.append([Paragraph(f"<b>{filas[i]}</b>", ParagraphStyle("pf", parent=S["cell"], textColor=AZUL,
                                                                   fontSize=8.8))] +
                    [Paragraph(x, S["cellc"]) for x in fila])
    t = Table(data, colWidths=[22 * mm, 51 * mm, 51 * mm, 51 * mm],
              rowHeights=([7 * mm] if etiquetas else []) + [alto * mm] * len(celdas))
    t.setStyle(TableStyle([
        ("BOX", (1, 1), (-1, -1), 1.6, DEEP),
        ("INNERGRID", (1, 1), (-1, -1), .5, BORDE),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("BACKGROUND", (1, 1), (-1, -1), colors.white)]))
    return t


def casilla(txt):
    box = Table([[""]], colWidths=[3.6 * mm], rowHeights=[3.6 * mm],
                style=[("BOX", (0, 0), (-1, -1), .9, DEEP)])
    return [box, Paragraph(txt, S["cell"])]


# ═════════════════════════════════════════════════════════════════════
# Sesión 2 · hay / está / están
# ═════════════════════════════════════════════════════════════════════
def sesion2(path):
    d = Doc(path, "Sesión 2 · Lo que veo y dónde está · tarea")
    h = [Paragraph("Lo que veo y dónde está", S["h1"]),
         Paragraph("IB Spanish ab initio · Sesión 2 · Tarea · unos 25 minutos. "
                   "Tres partes: la regla, tu habitación y una nota de voz.", S["sub"])]

    h.append(Table([[caja("HAY presenta",
                          "Algo nuevo: <b>un, una, dos, muchos</b>.<br/>"
                          "<b>Hay</b> una mesa. <b>Hay</b> dos libros. Al fondo <b>hay</b> una ventana.",
                          NARANJA, NARANJA_S, 84),
                     caja("ESTÁ / ESTÁN coloca",
                          "Algo que ya conoces: <b>el, la, los, las</b>.<br/>"
                          "La mesa <b>está</b> a la derecha. Los libros <b>están</b> encima de la mesa.",
                          AZUL, AZUL_S, 84)]],
                   colWidths=[88 * mm, 88 * mm],
                   style=[("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0),
                          ("VALIGN", (0, 0), (-1, -1), "TOP")]))
    h.append(Spacer(1, 5))
    h.append(caja("Para decir dónde, nunca «es»",
                  "The phone <u>is</u> on the table = El móvil <b>está</b> en la mesa. "
                  "<font color='#B03A2E'><strike>El móvil es en la mesa.</strike></font>",
                  GRANA, GRANA_S))

    # ── Parte 1
    h.append(Paragraph("1 · La habitación de Lucía", S["h2"]))
    h.append(Paragraph("Mira el plano. Completa con <b>hay</b>, <b>está</b> o <b>están</b>. "
                       "Luego corrígete con la clave de la última página.", S["p"]))
    h.append(Paragraph("Look at the plan. Fill in with hay, está or están. Then check with the key on the last page.",
                       S["en"]))
    h.append(plano([["una ventana", "un póster", "un armario"],
                    ["una cama", "una alfombra<br/>y un gato encima", "una mesa y una silla<br/>"
                                                                        "(encima de la mesa: un ordenador y dos libros)"]],
                   alto=18))
    h.append(Spacer(1, 7))
    frases = [
        "En la habitación de Lucía ________ una cama.",
        "La cama ________ a la izquierda, delante.",
        "________ dos libros encima de la mesa.",
        "Los libros ________ al lado del ordenador.",
        "Al fondo, a la derecha, ________ un armario.",
        "El gato ________ encima de la alfombra.",
        "La ventana ________ al fondo, a la izquierda.",
        "Al fondo, en el centro, ________ un póster.",
        "La mesa y la silla ________ a la derecha.",
        "El ordenador ________ encima de la mesa.",
    ]
    filas = [[Paragraph(f"<b>{i + 1}</b>", S["cellb"]), Paragraph(f, S["frase"])] for i, f in enumerate(frases)]
    t = Table(filas, colWidths=[9 * mm, 167 * mm], rowHeights=[8.6 * mm] * len(filas))
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                           ("LINEBELOW", (0, 0), (-1, -1), .5, BORDE)]))
    h.append(t)
    h.append(Spacer(1, 5))
    h.append(Paragraph("Tengo bien <b>____ / 10</b>. La que más me costó: ______________________", S["p"]))

    # ── Parte 2
    h.append(PageBreak())
    h.append(Paragraph("2 · Mi habitación", S["h2"]))
    h.append(Paragraph("Escribe en el plano las cosas de <b>tu</b> habitación, cada una en su sitio. "
                       "Palabras sueltas, como en las notas del examen.", S["p"]))
    h.append(Paragraph("Write the things in YOUR room in the plan, each in its place. Single words only, "
                       "like your exam notes.", S["en"]))
    h.append(plano([["", "", ""], ["", "", ""]], alto=21))
    h.append(Spacer(1, 8))
    h.append(Paragraph("Ahora escribe <b>seis frases</b>: tres con <b>hay</b> y tres con <b>está / están</b>. "
                       "Usa las palabras de sitio.", S["p"]))
    h.append(Paragraph("a la izquierda · a la derecha · en el centro · al fondo · delante de · encima de · al lado de",
                       ParagraphStyle("w", parent=S["p"], textColor=AZUL, fontName="Helvetica-Bold", fontSize=9.4)))
    lin = [[Paragraph(f"<b>{i + 1}</b>", S["cellb"]), ""] for i in range(6)]
    t = Table(lin, colWidths=[9 * mm, 167 * mm], rowHeights=[8.5 * mm] * 6)
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
                           ("LINEBELOW", (1, 0), (1, -1), .8, BORDE)]))
    h.append(t)

    # ── Parte 3
    h.append(Paragraph("3 · Nota de voz: 90 segundos", S["h2"]))
    h.append(Paragraph("Elige una foto de tu móvil de <b>un sitio</b>: tu calle, tu colegio, un parque, "
                       "un sitio de un viaje. Mejor un sitio que una foto de personas. "
                       "Graba 90 segundos con los cinco pasos y mándala antes de la próxima clase.", S["p"]))
    h.append(Paragraph("Choose a photo of a PLACE. Record 90 seconds using the five steps. "
                       "Send it before next class.", S["en"]))
    h.append(Paragraph("<b>Antes de grabar</b>, 4 minutos de notas: dibuja un rectángulo y escribe cada cosa "
                       "donde está en la foto.", S["p"]))
    h.append(Table([[""]], colWidths=[176 * mm], rowHeights=[27 * mm],
                   style=[("BOX", (0, 0), (-1, -1), 1.2, DEEP)]))
    h.append(Spacer(1, 8))
    checks = [
        "Empiezo con <b>«En la imagen hay…»</b>",
        "Hago el recorrido: <b>izquierda, centro, derecha, al fondo</b>",
        "Digo <b>«hay»</b> tres veces o más",
        "Digo <b>«está / están»</b> tres veces o más, y <b>nunca «es»</b> para decir dónde",
        "Lo que hacen las personas: <b>-a / -an</b>",
        "Digo el tema, un país hispano y mi opinión",
        "<b>Cero inglés.</b> Si no sé una palabra: «No sé cómo se dice, pero es como…»",
    ]
    t = Table([casilla(c) for c in checks], colWidths=[9 * mm, 167 * mm])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                           ("TOPPADDING", (0, 0), (-1, -1), 2.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 2.5)]))
    h.append(KeepTogether([Paragraph("Escucha tu nota antes de mandarla y marca:", S["p"]), t]))

    # ── Clave
    h.append(PageBreak())
    h.append(Paragraph("Clave de la parte 1", S["h2"]))
    h.append(Paragraph("Corrígete tú. Si fallas una, mira si la cosa es nueva (un, una, dos) o ya conocida "
                       "(el, la, los, las).", S["p"]))
    clave = [("1", "hay", "una cama: nueva"),
             ("2", "está", "la cama: ya la conoces"),
             ("3", "Hay", "dos libros: nuevos. «Hay» nunca cambia, aunque sean dos"),
             ("4", "están", "los libros: conocidos y son dos, así que -n"),
             ("5", "hay", "un armario: nuevo, aunque la frase empiece por el sitio"),
             ("6", "está", "el gato"),
             ("7", "está", "la ventana"),
             ("8", "hay", "un póster: nuevo, aunque la frase empiece por el sitio"),
             ("9", "están", "la mesa y la silla: dos cosas, así que -n"),
             ("10", "está", "el ordenador. Para decir dónde, nunca «es»")]
    filas = [[Paragraph("<b>#</b>", S["cellb"]), Paragraph("<b>Respuesta</b>", S["cellb"]),
              Paragraph("<b>Por qué</b>", S["cellb"])]]
    filas += [[Paragraph(a, S["cell"]), Paragraph(f"<b>{b}</b>", S["cell"]), Paragraph(c, S["cell"])]
              for a, b, c in clave]
    t = Table(filas, colWidths=[12 * mm, 30 * mm, 134 * mm])
    st = [("GRID", (0, 0), (-1, -1), .6, BORDE), ("BACKGROUND", (0, 0), (-1, 0), ARENA),
          ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]
    t.setStyle(TableStyle(st))
    h.append(t)
    h.append(Spacer(1, 12))
    h.append(caja("Para el profe",
                  "Al escuchar la nota de voz, apunta en el registro de progreso: <b>segundos hablando</b>, "
                  "<b>hay / está bien</b>, <b>«es» para situar</b> y <b>palabras en inglés</b>. "
                  "La nota es el material con el que empieza la sesión 3.",
                  VERDE, VERDE_S))
    d.build(h)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
    sesion2(os.path.join(out, "ib-abinitio-2-hay-esta.pdf"))
    print("ok")
