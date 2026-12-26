#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera la tarea en PDF de «La Expedición de Coco» (comparar con MÁS, A2, 9-11 años).

    clase-comparar-la-expedicion-de-coco.pdf

Formato normal (a partir de 9 años): chuleta, trampas, seis ejercicios en dificultad
creciente, código secreto autocorregible, reto de voz, autoevaluación y clave para el
profe. Mismo molde que _generador-tareas-A2-ninos.py, con los colores de la clase:
cada adjetivo lleva el mismo color que en la web.

Uso:  python3 _generador-tarea-comparar-coco.py [carpeta_de_salida]
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta (la de la clase web) ──────────────────────────────────────
SELVA = colors.HexColor("#047857")
SOFT = colors.HexColor("#D1FAE5")
DEEP = colors.HexColor("#0B2B23")
GREY = colors.HexColor("#5C6B70")
LINE = colors.HexColor("#BFDCCF")
SOL = colors.HexColor("#B45309")
SOLF = colors.HexColor("#FEF3C7")
TOMATO = colors.HexColor("#E11D48")
TOMF = colors.HexColor("#FFE4E6")
QUE = "#0284C7"     # azul de QUE
DEL = "#7E22CE"     # morado de DEL
MAS = "#B45309"     # ámbar de MÁS

ADJ = [  # adjetivo, femenino, color (el mismo que en la web, un poco más oscuro para papel), inglés
    ("alto", "alta", "#0284C7", "tall / high"),
    ("grande", "grande", "#E11D48", "big"),
    ("pequeño", "pequeña", "#CA8A04", "small"),
    ("pesado", "pesada", "#9333EA", "heavy"),
    ("rápido", "rápida", "#EA580C", "fast"),
    ("lento", "lenta", "#16A34A", "slow"),
    ("largo", "larga", "#0D9488", "long"),
]

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=26, leading=28, textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13, textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15, textColor=SELVA,
                         spaceBefore=13, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=9.8, leading=13.2, textColor=DEEP, spaceAfter=5),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12, textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.4, leading=12, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=12, textColor=DEEP),
    "big": ParagraphStyle("big", fontName="Helvetica-Bold", fontSize=13, leading=17, textColor=DEEP),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.6, leading=23, textColor=DEEP, spaceAfter=1),
}


def mas(t="más"):
    return '<font color="%s"><b>%s</b></font>' % (MAS, t.upper() if t == "más" else t)


def que(t="que"):
    return '<font color="%s"><b>%s</b></font>' % (QUE, t.upper())


def de(t="del"):
    return '<font color="%s"><b>%s</b></font>' % (DEL, t.upper())


def adj(palabra):
    for m, f, c, _ in ADJ:
        if palabra in (m, f):
            return '<font color="%s"><b>%s</b></font>' % (c, palabra)
    return palabra


class Doc(BaseDocTemplate):
    def __init__(self, path, cabecera):
        BaseDocTemplate.__init__(self, path, pagesize=A4, leftMargin=17 * mm, rightMargin=17 * mm,
                                 topMargin=21 * mm, bottomMargin=17 * mm, title=cabecera,
                                 author="Biblioteca de clases web · ELE")
        self.cabecera = cabecera
        frame = Frame(self.leftMargin, self.bottomMargin, self.width, self.height, id="f")
        self.addPageTemplates([PageTemplate(id="p", frames=[frame], onPage=self.deco)])

    def deco(self, c, doc):
        c.saveState()
        # franja de colores de los siete adjetivos
        w = (A4[0] - 34 * mm) / len(ADJ)
        for i, a in enumerate(ADJ):
            c.setFillColor(colors.HexColor(a[2]))
            c.rect(17 * mm + i * w, A4[1] - 9 * mm, w, 2.2 * mm, stroke=0, fill=1)
        c.setFont("Helvetica-Bold", 7.4)
        c.setFillColor(SELVA)
        c.drawString(17 * mm, A4[1] - 14 * mm, self.cabecera.upper())
        c.setStrokeColor(LINE)
        c.setLineWidth(.7)
        c.line(17 * mm, A4[1] - 16 * mm, A4[0] - 17 * mm, A4[1] - 16 * mm)
        c.setFont("Helvetica", 7.4)
        c.setFillColor(GREY)
        c.drawString(17 * mm, 11 * mm, "página %d" % doc.page)
        c.drawRightString(A4[0] - 17 * mm, 11 * mm, "Biblioteca de clases web · ELE")
        c.restoreState()


def tabla(data, widths, header=True, zebra=True):
    t = Table(data, colWidths=widths, repeatRows=1 if header else 0)
    st = [("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
          ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
          ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7),
          ("LINEBELOW", (0, 0), (-1, -2), .5, LINE), ("BOX", (0, 0), (-1, -1), .9, LINE)]
    if header:
        st += [("BACKGROUND", (0, 0), (-1, 0), SOFT), ("LINEBELOW", (0, 0), (-1, 0), 1.2, SELVA)]
    if zebra:
        for i in range(2 if header else 1, len(data), 2):
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#F4FBF7")))
    t.setStyle(TableStyle(st))
    return t


def P(t, s="cell"):
    return Paragraph(t, S[s])


def caja(titulo, cuerpo, color=TOMATO, fondo=TOMF, ancho=176):
    t = Table([[P('<font color="#%s"><b>%s</b></font>' % (color.hexval()[2:], titulo), "cellb")], [P(cuerpo)]],
              colWidths=[ancho * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), fondo), ("BOX", (0, 0), (-1, -1), 1.6, color),
                           ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10), ("RIGHTPADDING", (0, 0), (-1, -1), 10)]))
    return t


def cbox():
    t = Table([[""]], colWidths=[5.5 * mm], rowHeights=[5.5 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, GREY),
                           ("LEFTPADDING", (0, 0), (-1, -1), 0), ("RIGHTPADDING", (0, 0), (-1, -1), 0)]))
    return t


def ejercicio(n, titulo, color=SELVA):
    """Cabecera de ejercicio sobre banda de color."""
    t = Table([[P('<font color="#FFFFFF"><b>%s</b></font>' % n, "big"),
                P('<font color="#FFFFFF"><b>%s</b></font>' % titulo, "big")]],
              colWidths=[12 * mm, 164 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), color), ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
                           ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
                           ("LEFTPADDING", (0, 0), (-1, -1), 8)]))
    return [Spacer(1, 10), t, Spacer(1, 5)]


def lineas(n, ancho=80):
    return [P("_" * ancho, "line") for _ in range(n)]


# ─────────────────────────────────────────────────────────────────────
def tarea(path):
    f = []
    f += [P("LA EXPEDICIÓN DE COCO", "h1"),
          P("Tarea · 30-40 minutos · comparar: <b>más… que</b> y <b>el más… del mundo</b> · Español A2 · 9-11 años", "sub")]
    t = Table([[P("Nombre: ______________________________"), P("Fecha: ________________")]],
              colWidths=[110 * mm, 66 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, LINE), ("INNERGRID", (0, 0), (-1, -1), .5, LINE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 9)]))
    f += [t, Spacer(1, 6)]

    f.append(P("CÓMO SE HACE ESTA TAREA", "h2"))
    f.append(P("Hazla con esta página delante. <b>La chuleta está para copiar de ella</b>: no es un examen de memoria. "
               "Di cada frase en voz alta mientras la escribes, como hacías con Coco."))
    f.append(P("<i>Keep this page in front of you — copying from it is allowed and expected.</i>", "it"))

    # ── CHULETA
    f.append(P("LA CHULETA — mírala siempre que dudes", "h2"))
    filas = [[P("<b>¿Para qué?</b>"), P("<b>La fórmula</b>"), P("<b>Ejemplo</b>")],
             [P("<b>Comparar dos cosas</b><br/><i>faster than</i>"),
              P("A + es + %s + adjetivo + %s + B" % (mas(), que())),
              P("El jaguar es %s %s %s el perezoso." % (mas("más"), adj("rápido"), que()))],
             [P("<b>El récord del mundo</b><br/><i>the tallest in the world</i>"),
              P("el / la + %s + adjetivo + %s mundo" % (mas(), de())),
              P("El Salto Ángel es la cascada %s %s %s mundo." % (mas("más"), adj("alta"), de()))],
             [P("<b>El récord en un sitio</b><br/><i>the tallest in my family</i>"),
              P("el / la + %s + adjetivo + %s mi familia / la selva / América" % (mas(), de("de"))),
              P("Mi padre es el %s %s %s mi familia." % (mas("más"), adj("alto"), de("de")))]]
    f.append(tabla(filas, [44 * mm, 66 * mm, 66 * mm]))
    f.append(Spacer(1, 8))

    # adjetivos con su color
    cab = [P("<b>%s</b>" % x) for x in ["", "con EL (chico)", "con LA (chica)", "English"]]
    data = [cab]
    for m, fe, c, en in ADJ:
        data.append([P(""), P('el río %s' % adj(m)), P('la montaña %s' % adj(fe)), P("<i>%s</i>" % en)])
    ta = tabla(data, [10 * mm, 58 * mm, 58 * mm, 50 * mm])
    ta.setStyle(TableStyle([("BACKGROUND", (0, i), (0, i), colors.HexColor(a[2])) for i, a in enumerate(ADJ, 1)]))
    f.append(ta)
    f.append(Spacer(1, 8))
    f.append(caja("EL TRUCO DE COCO",
                  "¿Comparas <b>dos cosas</b>? Entonces va %s. &nbsp;&nbsp; ¿Dices <b>el récord</b>? Entonces va %s mundo "
                  "o %s mi familia.<br/>Y el adjetivo se viste como la palabra: el río larg<b>o</b>, la serpiente pesad<b>a</b>. "
                  "<i>(grande no cambia: el río grande, la casa grande)</i>" % (que(), de(), de("de")),
                  SELVA, SOFT))

    f.append(PageBreak())

    # ── TRAMPAS
    f.append(P("LAS TRAMPAS (los tres fallos de siempre)", "h2"))
    f.append(P("<b>1. Poner «de» en vez de «que».</b> «El jaguar es más rápido <s>de</s> el gato» está mal. "
               "Con dos cosas va siempre %s: «más rápido <b>que</b> el gato»." % que()))
    f.append(P("<b>2. Copiar el inglés «in the world».</b> «El más alto <s>en el mundo</s>» está mal. "
               "En español el récord va con %s: «el más alto <b>del</b> mundo»." % de()))
    f.append(P("<b>3. Olvidar la -a.</b> «La cascada es más <s>alto</s>» está mal. Si la palabra es de LA, "
               "el adjetivo termina en -a: «la cascada más alt<b>a</b>»."))

    # ── 1
    f += ejercicio("1", "¿VERDAD O MENTIRA? — marca la casilla")
    f.append(P("Piensa en la expedición de Coco. No hace falta escribir nada.", "it"))
    items = ["El jaguar es más rápido que el perezoso.", "El zunzuncito es más grande que el cóndor.",
             "El Aconcagua es la montaña más alta de América.", "El gato es más pesado que la anaconda.",
             "El Amazonas es más largo que el Orinoco.", "La tortuga es más rápida que el conejo.",
             "El chigüire es el roedor más grande del mundo.", "La Torre Eiffel es más alta que el Salto Ángel."]
    data = [[P("<b>#</b>"), P("<b>Frase</b>"), P("<b>VERDAD</b>"), P("<b>MENTIRA</b>")]]
    for i, t_ in enumerate(items, 1):
        data.append([P(str(i)), P(t_), cbox(), cbox()])
    f.append(tabla(data, [10 * mm, 116 * mm, 25 * mm, 25 * mm]))

    # ── 2
    f += ejercicio("2", "COMPLETA — el adjetivo y la palabrita")
    f.append(P("En la raya larga, el adjetivo con -o o con -a. En la raya corta: <b>que</b>, <b>del</b> o <b>de</b>. "
               "<i>Look back at the cheat sheet!</i>", "it"))
    huecos = ["La anaconda es más ______________ <i>(pesado)</i> ______ el gato.",
              "El Salto Ángel es la cascada más ______________ <i>(alto)</i> ______ mundo.",
              "El perezoso es más ______________ <i>(lento)</i> ______ el jaguar.",
              "El zunzuncito es el ave más ______________ <i>(pequeño)</i> ______ mundo.",
              "El río Amazonas es más ______________ <i>(largo)</i> ______ el río Orinoco.",
              "La jirafa es más ______________ <i>(alto)</i> ______ el elefante.",
              "Mi madre es la más ______________ <i>(rápido)</i> ______ mi familia.",
              "El elefante es más ______________ <i>(grande)</i> ______ el chigüire."]
    f += [P("%d. %s" % (i, h), "line") for i, h in enumerate(huecos, 1)]

    f.append(PageBreak())

    # ── 3
    f += ejercicio("3", "CAZA AL INTRUSO — en cada grupo hay una frase mal")
    f.append(P("Táchala y escríbela bien en la línea de abajo. Pista: mira las tres trampas.", "it"))
    grupos = [["a) El jaguar es más rápido que el gato.", "b) La anaconda es más pesada de el ratón.",
               "c) El Aconcagua es más alto que el Salto Ángel.", "d) El ratón es más pequeño que el perro."],
              ["a) Es la cascada más alta del mundo.", "b) Es el ave más pequeña del mundo.",
               "c) Es el río más grande en el mundo.", "d) Es el roedor más grande del mundo."],
              ["a) La tortuga es más lenta que el conejo.", "b) La jirafa es más alto que el perro.",
               "c) La montaña es más alta que la casa.", "d) La serpiente es más larga que el ratón."],
              ["a) Mi hermano es el más alto de mi familia.", "b) Mi perro es más rápido mi gato.",
               "c) Mi casa es más grande que tu casa.", "d) Mi abuela es más alta que mi tía."]]
    for i, gr in enumerate(grupos, 1):
        f.append(P("<b>Grupo %d</b>" % i, "cellb"))
        f.append(P("<br/>".join(gr)))
        f.append(P("La frase mala, bien escrita: " + "_" * 56, "line"))
        f.append(Spacer(1, 3))

    # ── 4
    e4 = ejercicio("4", "EL CÓDIGO SECRETO — se corrige solo", SOL)
    e4.append(P("Elige la opción buena y apunta su letra. Si al final sale una palabra de verdad, lo tienes todo bien. "
               "<i>If the word makes no sense, one answer is wrong.</i>", "it"))
    f4 = e4
    cod = [("El jaguar es más rápido ______ el perezoso.", "que = P", "de = M"),
           ("Es la cascada más alta ______ mundo.", "en el = T", "del = E"),
           ("La anaconda es más ______ que el gato.", "pesada = R", "pesado = L"),
           ("El zunzuncito es el ave más ______.", "pequeño = A", "pequeña = E"),
           ("La tortuga es más lenta ______ el conejo.", "que = Z", "como = B"),
           ("El perezoso es el animal más lento ______ la selva.", "en = U", "de = O"),
           ("La jirafa es ______ alta que el perro.", "más = S", "muy = N"),
           ("El Aconcagua es la montaña más ______ de América.", "alto = I", "alta = O")]
    data = [[P("<b>#</b>"), P("<b>Frase</b>"), P("<b>A</b>"), P("<b>B</b>"), P("<b>Letra</b>")]]
    for i, (fr, a, b) in enumerate(cod, 1):
        data.append([P(str(i)), P(fr), P(a), P(b), P("")])
    f4.append(tabla(data, [9 * mm, 89 * mm, 30 * mm, 30 * mm, 18 * mm]))
    f4.append(Spacer(1, 6))
    f4.append(caja("LA PALABRA SECRETA",
                  "&nbsp;&nbsp;".join(["___"] * 8) + " &nbsp;&nbsp;&nbsp; <i>Ocho letras: un animal de la expedición.</i>",
                  SOL, SOLF))
    f.append(KeepTogether(f4))

    # ── 5
    e5 = ejercicio("5", "DILO EN ESPAÑOL")
    e5.append(P("Ojo con <i>than</i> y con <i>in the world</i>: son las trampas 1 y 2.", "it"))
    tr = ["The jaguar is faster than the cat.",
          "Angel Falls is the tallest waterfall in the world.",
          "My sister is taller than me. &nbsp;<i>(me = yo)</i>",
          "The anaconda is heavier than the mouse.",
          "Who is the tallest in your family?"]
    for i, x in enumerate(tr, 1):
        e5.append(P("%d. <i>%s</i>" % (i, x)))
        e5.append(P("_" * 80, "line"))
    f.append(KeepTogether(e5))

    f.append(PageBreak())

    # ── 6
    f += ejercicio("6", "LOS RÉCORDS DE MI CASA")
    f.append(P("Escribe <b>6 frases</b> sobre tu casa, tu familia o tus mascotas: <b>4 con más… que</b> y "
               "<b>2 con el / la más… de mi casa / de mi familia</b>. Subraya <b>más</b>, <b>que</b> y <b>de</b>."))
    f.append(P("<i>Ejemplo: Mi perro es más rápido que mi gato. — Mi abuelo es el más divertido de mi familia.</i>", "it"))
    f += lineas(6)
    S["line"].leading = 23
    t = Table([[P("<b>Dibuja el récord más divertido de tu casa</b> <i>(¡y escribe la frase debajo!)</i>")], [""]],
              colWidths=[176 * mm], rowHeights=[None, 30 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.6, colors.HexColor("#DB2777")),
                           ("BACKGROUND", (0, 0), (-1, 0), colors.HexColor("#FCE7F3")),
                           ("LEFTPADDING", (0, 0), (-1, -1), 10), ("TOPPADDING", (0, 0), (-1, -1), 6)]))
    f += [Spacer(1, 6), t]

    # ── RETO DE VOZ + SEMÁFORO
    f.append(P("RETO DE VOZ — 30 segundos, sin leer el papel", "h2"))
    f.append(caja("GRÁBATE Y MÁNDAMELO ANTES DE LA PRÓXIMA CLASE",
                  "Compara <b>tres cosas</b> de tu casa o de tu familia y di <b>un récord</b>. Ejemplo: "
                  "«Mi perro es más rápido que mi gato. Mi padre es más alto que mi madre. "
                  "Y yo soy la más divertida de mi familia.»<br/>"
                  "<i>Record yourself for 30 seconds, without reading: three comparisons and one record.</i>",
                  SELVA, SOFT))
    cab = [P("<b>%s</b>" % c) for c in ["", "Lo hago solo/a", "Dudo un poco", "Necesito ayuda"]]
    sem = [cab]
    for fila in ["Uso QUE (y no «de») para comparar dos cosas",
                 "Digo el récord con DEL mundo / DE mi familia",
                 "Pongo -a en el adjetivo con las palabras de LA",
                 "Comparo cosas de mi vida sin mirar el papel"]:
        sem.append([P(fila), cbox(), cbox(), cbox()])
    f.append(KeepTogether([P("¿CÓMO HA IDO? — verde, amarillo o rojo", "h2"),
                           tabla(sem, [88 * mm, 30 * mm, 30 * mm, 28 * mm]),
                           P("Lo que NO he entendido y quiero preguntar en clase:", "h2"),
                           P("_" * 80, "line")]))

    f.append(PageBreak())

    # ── CLAVE PARA EL PROFE
    f.append(P("PARA EL PROFE — la clave", "h2"))
    clave = [["1", "V · M · V · M · V · M · V · M"],
             ["2", "1 pesada que · 2 alta del · 3 lento que · 4 pequeña del · 5 largo que · 6 alta que · "
                   "7 rápida de · 8 grande que"],
             ["3", "G1 b) …más pesada <b>que</b> el ratón. · G2 c) …más grande <b>del</b> mundo. · "
                   "G3 b) La jirafa es más <b>alta</b> que el perro. · G4 b) Mi perro es más rápido <b>que</b> mi gato."],
             ["4", "que-P · del-E · pesada-R · pequeña-E · que-Z · de-O · más-S · alta-O = <b>PEREZOSO</b>"],
             ["5", "1 El jaguar es más rápido que el gato. · 2 El Salto Ángel es la cascada más alta del mundo. · "
                   "3 Mi hermana es más alta que yo. · 4 La anaconda es más pesada que el ratón. · "
                   "5 ¿Quién es el más alto (la más alta) de tu familia?"],
             ["6", "Libre. Se corrige solo lo de hoy (ver abajo)."]]
    data = [[P("<b>Ej.</b>"), P("<b>Respuestas</b>")]] + [[P(a, "cellb"), P(b)] for a, b in clave]
    f.append(tabla(data, [16 * mm, 160 * mm]))

    f.append(P("QUÉ CORREGIR Y QUÉ NO", "h2"))
    f.append(P("<b>Corrige:</b> «de» en lugar de «que», y «en el mundo» en lugar de «del mundo». Nada más en el 6."))
    f.append(P("<b>No corrijas</b> en el 6: tildes, ortografía, el género de palabras que no se han visto, ni «más bueno» "
               "(es el tema de la próxima clase: si aparece, ¡mejor!). La concordancia -o/-a solo se corrige en los "
               "ejercicios 2, 3 y 4. Si tachas todo, deja de escribir: si de seis frases cuatro llevan bien "
               "<i>más… que</i>, está aprobado y así hay que decírselo."))

    f.append(P("TRES SEÑALES PARA LA PRÓXIMA CLASE", "h2"))
    diag = [[P("<b>Lo que ves</b>"), P("<b>Lo que significa y qué hacer</b>")],
            [P("Acierta el 1 pero falla las rayas cortas del 2"),
             P("Entiende la comparación pero no la produce. Próxima clase: tres minutos del Laboratorio de código "
               "al empezar, y que diga cada programa en voz alta antes de pulsar EJECUTAR.")],
            [P("Falla solo el adjetivo (pesado / pesada) en el 2, 3 y 4"),
             P("No es el punto de hoy: es la concordancia. Juega la Memoria de récords fijándote en los colores, "
               "y cinco frases rápidas «el río… / la montaña…».")],
            [P("Escribe «en el mundo» en el 5 o en el reto de voz"),
             P("Calco del inglés <i>in the world</i>. Una tarjeta en la pantalla: «in the world = DEL mundo» y "
               "ronda de récords inventados: «el perro más rápido del mundo», «la pizza más rica del mundo».")]]
    f.append(tabla(diag, [58 * mm, 118 * mm]))

    f.append(P("GANCHO PARA LA PRÓXIMA CLASE", "h2"))
    f.append(P("Escucha el reto de voz buscando «más bueno», «más malo» o «más viejo». Seguro que sale alguno. "
               "Es la puerta de la siguiente expedición de Coco: los rebeldes de la comparación, "
               "<b>mejor, peor, mayor y menor</b>."))

    d = Doc(path, "La Expedición de Coco · comparar · Español A2")
    d.build(f)
    print("OK", path)


if __name__ == "__main__":
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea(out + "/clase-comparar-la-expedicion-de-coco.pdf")
