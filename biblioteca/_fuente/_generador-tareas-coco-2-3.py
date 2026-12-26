#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera las tareas en PDF de las clases 2 y 3 de «La Expedición de Coco» (A2, 9-11 años):

    clase-comparar-2-los-premios-de-la-selva.pdf   · mejor, peor, mayor, menor
    clase-comparar-3-empate-en-la-selva.pdf        · tan… como, menos… que

Formato normal: chuleta, trampas, seis ejercicios en dificultad creciente, código secreto
autocorregible, reto de voz, autoevaluación y clave para el profe. Mismo molde que la tarea
de la clase 1 (_generador-tarea-comparar-coco.py) y los mismos colores que la web.

Uso:  python3 _generador-tareas-coco-2-3.py [carpeta_de_salida]
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

SELVA = colors.HexColor("#047857")
SOFT = colors.HexColor("#D1FAE5")
DEEP = colors.HexColor("#0B2B23")
GREY = colors.HexColor("#5C6B70")
LINE = colors.HexColor("#BFDCCF")
SOL = colors.HexColor("#B45309")
SOLF = colors.HexColor("#FEF3C7")
TOMATO = colors.HexColor("#E11D48")
TOMF = colors.HexColor("#FFE4E6")
KON = []     # la franja de arriba: se rellena en cada tarea con sus colores

S = {
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=26, leading=28, textColor=DEEP, spaceAfter=2),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13, textColor=GREY, spaceAfter=10),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=12.5, leading=15, textColor=SELVA, spaceBefore=13, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=9.8, leading=13.2, textColor=DEEP, spaceAfter=5),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12, textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.4, leading=12, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=12, textColor=DEEP),
    "big": ParagraphStyle("big", fontName="Helvetica-Bold", fontSize=13, leading=17, textColor=DEEP),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.6, leading=23, textColor=DEEP, spaceAfter=1),
}


def col(t, c):
    return '<font color="%s"><b>%s</b></font>' % (c, t)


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
        # franja de colores de la clase
        w = (A4[0] - 34 * mm) / len(KON)
        for i, a in enumerate(KON):
            c.setFillColor(colors.HexColor(a[1]))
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
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#F2FBF6")))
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



def cabecera(f, titulo, sub):
    f += [P(titulo, "h1"), P(sub, "sub")]
    t = Table([[P("Nombre: ______________________________"), P("Fecha: ________________")]], colWidths=[110 * mm, 66 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, LINE), ("INNERGRID", (0, 0), (-1, -1), .5, LINE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 9)]))
    f += [t, Spacer(1, 6), P("CÓMO SE HACE ESTA TAREA", "h2"),
          P("Hazla con esta página delante: <b>la chuleta está para copiar de ella</b>. Di cada frase en voz alta "
            "mientras la escribes, como en la expedición de Coco."),
          P("<i>Keep this page in front of you — copying from it is allowed and expected.</i>", "it")]


def marcar(items, cols, widths):
    data = [[P("<b>#</b>"), P("<b>Frase</b>")] + [P("<b>%s</b>" % c) for c in cols]]
    for i, x in enumerate(items, 1):
        data.append([P(str(i)), P(x)] + [cbox() for _ in cols])
    return tabla(data, widths)


def intrusos(f, grupos):
    for i, g in enumerate(grupos, 1):
        f.append(P("<b>Grupo %d</b>" % i, "cellb"))
        f.append(P("<br/>".join(g)))
        f.append(P("La frase mala, bien escrita: " + "_" * 56, "line"))
        f.append(Spacer(1, 3))


def codigo(f, cod, pista, n):
    e4 = ejercicio("4", "EL CÓDIGO SECRETO — se corrige solo", SOL)
    e4.append(P("Elige la opción buena y apunta su letra. Si sale una palabra de verdad, lo tienes todo bien. "
                "<i>If the word makes no sense, one answer is wrong.</i>", "it"))
    data = [[P("<b>#</b>"), P("<b>Frase</b>"), P("<b>A</b>"), P("<b>B</b>"), P("<b>Letra</b>")]]
    for i, (fr, a, b) in enumerate(cod, 1):
        data.append([P(str(i)), P(fr), P(a), P(b), P("")])
    e4.append(tabla(data, [9 * mm, 95 * mm, 27 * mm, 27 * mm, 18 * mm]))
    e4.append(Spacer(1, 6))
    e4.append(caja("LA PALABRA SECRETA", "&nbsp;&nbsp;".join(["___"] * n) + " &nbsp;&nbsp;&nbsp; <i>%s</i>" % pista, SOL, SOLF))
    f.append(KeepTogether(e4))


def traduce(f, frases, aviso):
    e5 = ejercicio("5", "DILO EN ESPAÑOL")
    e5.append(P(aviso, "it"))
    for i, x in enumerate(frases, 1):
        e5.append(P("%d. <i>%s</i>" % (i, x)))
        e5.append(P("_" * 80, "line"))
    f.append(KeepTogether(e5))


def cierre(f, reto, reto_en, filas, clave, corregir, senales, gancho):
    f.append(P("RETO DE VOZ — 45 segundos, sin leer el papel", "h2"))
    f.append(caja("GRÁBATE Y MÁNDAMELO ANTES DE LA PRÓXIMA CLASE", reto + "<br/><i>" + reto_en + "</i>", SELVA, SOFT))
    cab = [P("<b>%s</b>" % c) for c in ["", "Lo hago solo/a", "Dudo un poco", "Necesito ayuda"]]
    sem = [cab] + [[P(x), cbox(), cbox(), cbox()] for x in filas]
    f.append(KeepTogether([P("¿CÓMO HA IDO? — verde, amarillo o rojo", "h2"), tabla(sem, [88 * mm, 30 * mm, 30 * mm, 28 * mm]),
                           P("Lo que NO he entendido y quiero preguntar en clase:", "h2"), P("_" * 80, "line")]))
    f.append(PageBreak())
    f.append(P("PARA EL PROFE — la clave", "h2"))
    f.append(tabla([[P("<b>Ej.</b>"), P("<b>Respuestas</b>")]] + [[P(a, "cellb"), P(b)] for a, b in clave], [16 * mm, 160 * mm]))
    f.append(P("QUÉ CORREGIR Y QUÉ NO", "h2"))
    f.append(P(corregir))
    f.append(P("TRES SEÑALES PARA LA PRÓXIMA CLASE", "h2"))
    f.append(tabla([[P("<b>Lo que ves</b>"), P("<b>Lo que significa y qué hacer</b>")]] + [[P(a), P(b)] for a, b in senales], [58 * mm, 118 * mm]))
    f.append(P("GANCHO", "h2"))
    f.append(P(gancho))


# ═════════════════════════════════════════════════════════════════════
# CLASE 2 · LOS PREMIOS DE LA SELVA
# ═════════════════════════════════════════════════════════════════════
R = {"mejor": "#C99A00", "peor": "#E11D48", "mayor": "#0284C7", "menor": "#16A34A"}


def r(t):
    base = t.lower().replace("es", "") if t.lower() in ("mejores", "peores", "mayores", "menores") else t.lower()
    return col(t, R.get(base, "#0B2B23"))


def tarea_premios(path):
    global KON
    KON = [(k, c) for k, c in R.items()]
    f = []
    cabecera(f, "LOS PREMIOS DE LA SELVA", "Tarea · 30-40 minutos · mejor, peor, mayor, menor · La Expedición de Coco, clase 2 · Español A2 · 9-11 años")
    f.append(P("LA CHULETA — los cuatro rebeldes de la comparación", "h2"))
    data = [[P("<b>No digas…</b>"), P("<b>Di…</b>"), P("<b>Ejemplo</b>"), P("<b>English</b>")],
            [P("<strike>más bueno</strike>"), P(r("mejor")), P("Las arepas son %s que la pizza." % r("mejores")), P("<i>better</i>")],
            [P("<strike>más malo</strike>"), P(r("peor")), P("Este examen es %s que el de ayer." % r("peor")), P("<i>worse</i>")],
            [P("más viejo <i>(con personas)</i>"), P(r("mayor")), P("Mi abuelo es %s que mi abuela." % r("mayor")), P("<i>older</i>")],
            [P("más joven"), P(r("menor")), P("Mi prima es %s que yo." % r("menor")), P("<i>younger</i>")]]
    f.append(tabla(data, [42 * mm, 24 * mm, 80 * mm, 30 * mm]))
    f.append(Spacer(1, 8))
    rec = Table([[P("<b>COMPARAR DOS</b><br/>A es %s <b>que</b> B<br/><br/>Mi hermano es %s que yo." % (r("mayor"), r("mayor"))),
                  P("<b>EL RÉCORD</b><br/>el / la %s <b>de</b>…<br/><br/>Messi es el %s del mundo. · Mi bisabuela es la %s de mi familia." % (r("mejor"), r("mejor"), r("mayor")))]],
                colWidths=[70 * mm, 106 * mm])
    rec.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.4, SELVA), ("INNERGRID", (0, 0), (-1, -1), 1, SELVA), ("BACKGROUND", (0, 0), (-1, -1), SOFT),
                             ("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 8), ("BOTTOMPADDING", (0, 0), (-1, -1), 8), ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(rec)
    f.append(Spacer(1, 8))
    f.append(caja("EL TRUCO DE COCO",
                  "1. %s y %s ya llevan el «más» dentro: <b>nunca «más mejor»</b>.<br/>"
                  "2. No cambian con chico o chica: <i>el helado es mejor · la arepa es mejor</i>. En plural: <i>mejores, peores, mayores, menores</i>.<br/>"
                  "3. %s y %s son para la <b>edad</b>. Para el tamaño: <i>más grande, más pequeño</i>." % (r("mejor"), r("peor"), r("mayor"), r("menor")), SELVA, SOFT))
    f.append(PageBreak())
    f.append(P("LAS TRAMPAS (los tres fallos de siempre)", "h2"))
    f.append(P("<b>1. «Más bueno» y «más malo» con cosas.</b> «El chocolate es <strike>más bueno</strike> que la fresa» → %s." % r("mejor")))
    f.append(P("<b>2. «Más mejor».</b> «Es <strike>el más mejor</strike> del mundo» → <b>el %s</b> del mundo." % r("mejor")))
    f.append(P("<b>3. «Mayor» para el tamaño.</b> «El elefante es <strike>mayor</strike> que el ratón» → <b>más grande</b>. Mayor = más años."))
    f += ejercicio("1", "¿BIEN O ALARMA? — marca la casilla")
    f.append(P("Si la frase tiene un error, marca la alarma. No hace falta escribir.", "it"))
    f.append(marcar(["Mi hermano es mayor que yo.", "La pizza es más buena que la sopa.", "Este es el más mejor juego.", "Mi abuela es mayor que mi madre.",
                     "Hoy hace peor tiempo que ayer.", "Mi perro es más malo que tu perro jugando.", "Lulú es la menor de la familia.", "Las arepas son mejores que el pan."],
                    ["BIEN", "ALARMA"], [9 * mm, 117 * mm, 25 * mm, 25 * mm]))
    f += ejercicio("2", "COMPLETA — mejor, peor, mayor o menor")
    f.append(P("Lee la pista entre paréntesis. Si es plural, pon <i>-es</i>.", "it"))
    hu = ["Mi abuelo es ______________ que mi abuela. <i>(él 80 años, ella 75)</i>",
          "Este helado es ______________ que el otro. <i>(¡está buenísimo!)</i>",
          "La bebé Lulú es la ______________ de la familia. <i>(1 año)</i>",
          "Mi nota de mates es ______________ que la de inglés. <i>(mates 4, inglés 8)</i>",
          "Para mí, los perros son ______________ que los gatos. <i>(me gustan más los perros)</i>",
          "Mi prima tiene 7 años y yo 10: ella es ______________ que yo.",
          "La tortuga Manuela es la ______________ de la selva. <i>(102 años)</i>",
          "Las pizzas quemadas son ______________ que las normales. <i>(¡qué asco!)</i>"]
    f += [P("%d. %s" % (i, h), "line") for i, h in enumerate(hu, 1)]
    f.append(PageBreak())
    f += ejercicio("3", "CAZA AL INTRUSO — en cada grupo hay una frase mal")
    f.append(P("Táchala y escríbela bien. Pista: mira las tres trampas.", "it"))
    intrusos(f, [["a) Mi madre es mayor que mi tía.", "b) Esta canción es mejor que esa.", "c) El chocolate es más bueno que la fruta.", "d) Mi hermano es menor que yo."],
                 ["a) Es el mejor jugador del mundo.", "b) Es la más mejor película del año.", "c) Es el peor día de la semana.", "d) Es la mayor de mi clase."],
                 ["a) La ballena es mayor que el pez.", "b) Mi abuelo es mayor que mi padre.", "c) Mi primo es menor que mi hermana.", "d) Tu tarta es mejor que la mía."],
                 ["a) Los lunes son peores que los viernes.", "b) Mis notas son mejores que antes.", "c) Mis abuelos son mayores que mis padres.", "d) Las vacaciones son mejor que el colegio."]])
    codigo(f, [("Mi abuelo tiene 80 años y mi abuela 75. Mi abuelo es ______ que mi abuela.", "mayor = C", "menor = T"),
               ("Esta pizza está quemada: es ______ que la otra.", "mejor = A", "peor = H"),
               ("Para mí, Messi es el ______ del mundo.", "más mejor = O", "mejor = I"),
               ("Mi hermana tiene 6 años y yo 10. Ella es ______ que yo.", "menor = G", "mayor = S"),
               ("Saqué un 9 y Pablo un 5. Mi nota es ______ que la de Pablo.", "peor = L", "mejor = U"),
               ("El elefante es ______ que el ratón. (tamaño)", "mayor = N", "más grande = I"),
               ("Para mí, las vacaciones son ______ que el colegio.", "más buenas = A", "mejores = R"),
               ("Mi bisabuela tiene 95 años: es la ______ de mi familia.", "mayor = E", "menor = O")],
          "Ocho letras: lo que es Coco (¡sin tilde!).", 8)
    traduce(f, ["My sister is older than me.", "This film is better than the book.", "My cousin is the youngest in my family.",
                "For me, Spanish is better than maths.", "He is the best player in the world.", "Cold pizza is worse than hot pizza."],
            "Ojo: <i>older</i> con personas = mayor; <i>the best in the world</i> = el mejor DEL mundo.")
    e6 = ejercicio("6", "LOS PREMIOS DE MI CASA")
    e6.append(P("Entrega cuatro premios de tu casa o tu familia y explica cada uno con una comparación. Subraya el rebelde y <b>que</b>."))
    e6.append(P("<i>Ejemplo: El premio al mejor sofá es para el sofá rojo, porque es mejor que la cama para ver pelis.</i>", "it"))
    for pr in ["el MEJOR", "el PEOR", "la persona MAYOR", "la persona MENOR"]:
        e6.append(P("<b>Premio a %s</b> ________________________ es para ______________________" % pr, "line"))
        e6.append(P("porque " + "_" * 70, "line"))
    f.append(KeepTogether(e6))
    cierre(f, "Presenta «Los premios de mi casa» como en una gala: el mejor, el peor, el mayor y el menor de algo de tu casa, con una comparación cada uno.",
           "Host your own «home awards» for 45 seconds: best, worst, oldest, youngest. Don't read.",
           ["Uso mejor y peor (no «más bueno»)", "Nunca digo «más mejor»", "Uso mayor y menor para la edad", "Presento mis premios sin leer"],
           [["1", "Bien: 1, 4, 5, 7, 8 · Alarma: 2 (mejor), 3 (el mejor juego), 6 (peor)."],
            ["2", "1 mayor · 2 mejor · 3 menor · 4 peor · 5 mejores · 6 menor · 7 mayor · 8 peores"],
            ["3", "G1 c) El chocolate es <b>mejor</b> que la fruta. · G2 b) Es la <b>mejor</b> película del año. · G3 a) La ballena es <b>más grande</b> que el pez. · "
                  "G4 d) Las vacaciones son <b>mejores</b> que el colegio."],
            ["4", "mayor-C · peor-H · mejor-I · menor-G · mejor-U · más grande-I · mejores-R · mayor-E = <b>CHIGUIRE</b>"],
            ["5", "1 Mi hermana es mayor que yo. · 2 Esta película es mejor que el libro. · 3 Mi primo es el menor de mi familia. · "
                  "4 Para mí, el español es mejor que las matemáticas. · 5 Es el mejor jugador del mundo. · 6 La pizza fría es peor que la caliente."],
            ["6", "Libre. Se corrige solo lo de hoy."]],
           "<b>Corrige:</b> «más bueno / más malo» con cosas, «más mejor» y «mayor» para el tamaño. <b>No corrijas</b> en el 6 la ortografía ni la concordancia "
           "de otras palabras. «Más viejo» y «más joven» no son errores: márcalos con un comentario («con personas, mejor mayor»), no con rojo.",
           [["Acierta el 1 pero escribe «más bueno» en el 6", "Reconoce el error pero no lo evita al escribir. Abre la clase 3 con la alarma del jurado (actividad 2) dos minutos."],
            ["Falla mayor / menor en el 2 y el 4", "Confunde edad y tamaño. En la clase 3, en la balanza, pregunta siempre: ¿años o tamaño?"],
            ["El 6 sin «que» o sin porque", "Sabe la palabra pero no la frase. Pídele que diga sus premios en voz alta antes de la clase 3."]],
           "En la próxima expedición Coco compite contra su primo Chiqui… y empatan: <b>tan… como</b> y <b>menos… que</b>. El reto de voz de esta tarea sirve para "
           "abrir esa clase.")
    d = Doc(path, "Los Premios de la Selva · La Expedición de Coco 2 · Español A2")
    d.build(f)
    print("OK", path)


# ═════════════════════════════════════════════════════════════════════
# CLASE 3 · ¡EMPATE EN LA SELVA!
# ═════════════════════════════════════════════════════════════════════
MAS, MENOS, TAN, QUE, COMO = "#B45309", "#7C3AED", "#0D9488", "#0284C7", "#0F766E"


def tarea_empate(path):
    global KON
    KON = [("más", MAS), ("menos", MENOS), ("tan", TAN), ("que", QUE), ("como", COMO)]
    m, me, t, q, c = col("más", MAS), col("menos", MENOS), col("tan", TAN), col("que", QUE), col("como", COMO)
    f = []
    cabecera(f, "¡EMPATE EN LA SELVA!", "Tarea · 30-40 minutos · tan… como, menos… que · La Expedición de Coco, clase 3 · Español A2 · 9-11 años")
    f.append(P("LA CHULETA — los tres signos", "h2"))
    data = [[P("<b>Signo</b>"), P("<b>Fórmula</b>"), P("<b>Ejemplo</b>"), P("<b>English</b>")],
            [P("<b>&gt;</b>"), P("%s + adjetivo + %s" % (m, q)), P("Quito es %s alta %s Bogotá." % (m, q)), P("<i>higher than</i>")],
            [P("<b>&lt;</b>"), P("%s + adjetivo + %s" % (me, q)), P("Lima es %s alta %s La Paz." % (me, q)), P("<i>less high than</i>")],
            [P("<b>=</b>"), P("%s + adjetivo + %s" % (t, c)), P("Coco es %s rápido %s Chiqui." % (t, c)), P("<i>as fast as</i>")]]
    f.append(tabla(data, [16 * mm, 50 * mm, 74 * mm, 36 * mm]))
    f.append(Spacer(1, 8))
    f.append(caja("EL TRUCO DE COCO",
                  "1. Las parejas no se cruzan: <b>%s → %s</b> · <b>%s / %s → %s</b>.<br/>"
                  "2. El adjetivo sigue siendo chico o chica: <i>Lima es menos alt<b>a</b> · Coco es tan rápid<b>o</b></i>.<br/>"
                  "3. Con el empate se usa la palabra normal: <i>tan <b>bueno</b> como</i> (nunca «tan mejor»)." % (t, c, m, me, q), SELVA, SOFT))
    f.append(Spacer(1, 6))
    f.append(caja("ALTURAS DE LAS CAPITALES (para los ejercicios)",
                  "La Paz 3.640 m · Quito 2.850 m · Bogotá 2.640 m · Ciudad de México 2.240 m · Caracas 900 m · Lima 150 m · Buenos Aires 25 m", SOL, SOLF))
    f.append(PageBreak())
    f.append(P("LAS TRAMPAS (los tres fallos de siempre)", "h2"))
    f.append(P("<b>1. «Tan… que».</b> «Coco es tan alto <strike>que</strike> Chiqui» → tan alto %s Chiqui." % c))
    f.append(P("<b>2. «Más / menos… como».</b> «Lima es menos alta <strike>como</strike> Quito» → menos alta %s Quito." % q))
    f.append(P("<b>3. «Tan mejor».</b> «El helado es <strike>tan mejor</strike> como el chocolate» → tan <b>bueno</b> como."))
    f += ejercicio("1", "MIRA LOS NÚMEROS — ¿más, menos o igual?")
    f.append(P("Marca el signo. Fíjate en el primero de la frase.", "it"))
    f.append(marcar(["Coco (40 kilos) es … pesado … Chiqui (40 kilos).", "Lima (150 m) es … alta … Quito (2.850 m).", "La pizza (10 €) es … cara … la hamburguesa (10 €).",
                     "La Paz (3.640 m) es … alta … Bogotá (2.640 m).", "Mi bici (20 km/h) es … rápida … el patinete (15 km/h).", "La tortuga (1 km/h) es … rápida … el conejo (50 km/h).",
                     "Mi mochila (3 kilos) es … pesada … la tuya (3 kilos).", "Caracas (900 m) es … alta … Buenos Aires (25 m)."],
                    ["&gt; MÁS", "&lt; MENOS", "= TAN"], [9 * mm, 102 * mm, 22 * mm, 22 * mm, 21 * mm]))
    f += ejercicio("2", "COMPLETA — dos palabras: más / menos / tan + que / como")
    f.append(P("Usa los datos entre paréntesis.", "it"))
    hu = ["Bogotá es __________ alta __________ Quito. <i>(2.640 m / 2.850 m)</i>",
          "Mi hermano es __________ alto __________ mi padre. <i>(los dos 1,80 m)</i>",
          "El helado es __________ caro __________ el chocolate. <i>(2 € / 2 €)</i>",
          "La Paz es __________ alta __________ Lima. <i>(3.640 m / 150 m)</i>",
          "Mi gato es __________ pesado __________ mi perro. <i>(4 kilos / 20 kilos)</i>",
          "Lola es __________ divertida __________ su gemelo Lalo. <i>(5 puntos / 5 puntos)</i>",
          "El lunes es __________ divertido __________ el sábado. <i>(opinión)</i>",
          "Yo soy __________ rápida/o __________ mi mejor amigo. <i>(¡tu respuesta!)</i>"]
    f += [P("%d. %s" % (i, h), "line") for i, h in enumerate(hu, 1)]
    f.append(PageBreak())
    f += ejercicio("3", "CAZA AL INTRUSO — en cada grupo hay una frase mal")
    f.append(P("Táchala y escríbela bien. Pista: mira las tres trampas.", "it"))
    intrusos(f, [["a) Coco es tan alto como Chiqui.", "b) Lima es menos alta que Quito.", "c) Mi gato es tan rápido que mi perro.", "d) La Paz es más alta que Caracas."],
                 ["a) Mi casa es tan grande como la tuya.", "b) El invierno es menos caluroso como el verano.", "c) Yo soy más alto que mi primo.", "d) Tu bici es tan rápida como la mía."],
                 ["a) La pizza es tan buena como la pasta.", "b) Este libro es menos largo que ese.", "c) El helado es tan mejor como el chocolate.", "d) Mi tío es mayor que mi madre."],
                 ["a) Lima es menos alto que Bogotá.", "b) Mi hermana es tan divertida como yo.", "c) El conejo es más rápido que la tortuga.", "d) Quito es más alta que Lima."]])
    codigo(f, [("Coco es tan rápido ______ Chiqui.", "como = O", "que = A"),
               ("Lima es ______ alta que Bogotá.", "menos = L", "tan = R"),
               ("Mi casa es más grande ______ la tuya.", "como = E", "que = I"),
               ("(40 kg = 40 kg) Mi perro es ______ pesado como el tuyo.", "tan = M", "más = U"),
               ("La tortuga es menos rápida ______ el conejo.", "que = P", "como = N"),
               ("El helado es tan ______ como el chocolate.", "bueno = I", "mejor = S"),
               ("(2 € = 2 €) El zumo es ______ caro como el agua.", "menos = T", "tan = C"),
               ("Quito es ______ alta que Caracas.", "más = O", "menos = A")],
          "Ocho letras: así son las competiciones de Coco y Chiqui (sin tilde).", 8)
    traduce(f, ["I'm as tall as my father.", "Lima is less high than La Paz.", "My cat is as clever as my dog.",
                "Maths is less fun than art.", "This book is as long as that one."],
            "Ojo: <i>as… as</i> = TAN… COMO. <i>less… than</i> = MENOS… QUE.")
    e6 = ejercicio("6", "YO Y MI FAMILIA, EN NÚMEROS")
    e6.append(P("Elige a una persona de tu familia. Rellena la tabla y escribe <b>cuatro frases</b>: una con más, una con menos, "
                "una con tan… como y una con mejor o peor. Subraya las dos palabritas de cada frase."))
    tb = Table([[P("<b>¿Qué medimos?</b>"), P("<b>Yo</b>"), P("<b>Mi …………………</b>")],
                [P("¿Cuánto mide? (cm)"), P(""), P("")], [P("¿Es rápido/a? (de 1 a 5)"), P(""), P("")], [P("¿Es divertido/a? (de 1 a 5)"), P(""), P("")],
                [P("¿Cocina bien? (de 1 a 5)"), P(""), P("")]], colWidths=[70 * mm, 53 * mm, 53 * mm], rowHeights=[None, 10 * mm, 10 * mm, 10 * mm, 10 * mm])
    tb.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.2, SELVA), ("INNERGRID", (0, 0), (-1, -1), .6, LINE), ("BACKGROUND", (0, 0), (-1, 0), SOFT),
                            ("VALIGN", (0, 0), (-1, -1), "MIDDLE")]))
    e6.append(tb)
    e6.append(Spacer(1, 4))
    e6 += lineas(4)
    f.append(KeepTogether(e6))
    cierre(f, "Compárate con alguien de tu familia: una frase con más, una con menos y una con tan… como. Ejemplo: «Soy tan alta como mi madre, pero soy menos rápida que mi hermano».",
           "Compare yourself with someone in your family for 45 seconds: más, menos and tan… como. Don't read.",
           ["Uso tan… como para el empate", "Uso menos… que", "No cruzo las parejas (tan → como)", "Me comparo con mi familia sin leer"],
           [["1", "1 = · 2 &lt; · 3 = · 4 &gt; · 5 &gt; · 6 &lt; · 7 = · 8 &gt;"],
            ["2", "1 menos… que · 2 tan… como · 3 tan… como · 4 más… que · 5 menos… que · 6 tan… como · 7 libre (más / menos… que) · 8 libre"],
            ["3", "G1 c) tan rápido <b>como</b> mi perro · G2 b) menos caluroso <b>que</b> el verano · G3 c) tan <b>bueno</b> como el chocolate · G4 a) Lima es menos <b>alta</b> que Bogotá"],
            ["4", "como-O · menos-L · que-I · tan-M · que-P · bueno-I · tan-C · más-O = <b>OLIMPICO</b>"],
            ["5", "1 Soy tan alto/a como mi padre. · 2 Lima es menos alta que La Paz. · 3 Mi gato es tan inteligente como mi perro. · "
                  "4 Las matemáticas son menos divertidas que el arte (dibujo). · 5 Este libro es tan largo como ese."],
            ["6", "Libre. Se corrige solo la pareja (tan → como, más / menos → que) y que los datos de la tabla cuadren."]],
           "<b>Corrige:</b> las parejas cruzadas y «tan mejor». <b>No corrijas</b> la concordancia del adjetivo en el 6 si la pareja está bien: "
           "es repaso, no el punto de hoy. «Menos bueno» no es error (pero pregunta: ¿cómo se dice en una palabra?).",
           [["Acierta el 1 pero cruza parejas en el 2", "Entiende los signos pero no fija la palabrita. Laboratorio 3.0 (actividad 5) dos minutos al empezar."],
            ["Escribe «menos alto» con ciudades (Lima)", "Concordancia, no comparación. Recuerda: la ciudad → alta. Repaso de dos minutos con las alturas."],
            ["En el 6 solo usa más", "Evita lo nuevo. En la próxima clase, pídele las cuatro frases en voz alta y prohíbe «más» durante un minuto."]],
           "Con esta clase la expedición ya tiene todas las formas de comparar. La siguiente sesión de la ruta es la integración: <b>el gran informe de la expedición</b>, "
           "sin gramática nueva.")
    d = Doc(path, "¡Empate en la selva! · La Expedición de Coco 3 · Español A2")
    d.build(f)
    print("OK", path)


if __name__ == "__main__":
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea_premios(out + "/clase-comparar-2-los-premios-de-la-selva.pdf")
    tarea_empate(out + "/clase-comparar-3-empate-en-la-selva.pdf")
