#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera la tarea en PDF de «Primero, luego, al final» (conectores de tiempo, A2, 11-13 años).

    clase-conectores-primero-luego-al-final.pdf

Ruta «Contando mi semana», clase 3 de 5. Formato normal: chuleta, trampas, seis ejercicios
en dificultad creciente, código secreto autocorregible, reto de voz, autoevaluación y clave
para el profe. Cada conector lleva el mismo color que en la clase web.

Uso:  python3 _generador-tarea-conectores-primero-luego.py [carpeta_de_salida]
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta: el granate de la ruta y los colores de los conectores ──
SELVA = colors.HexColor("#7A1F2B")      # el color de la ruta (se llama SELVA por el molde)
SOFT = colors.HexColor("#FBE7EA")
DEEP = colors.HexColor("#1E1A2E")
GREY = colors.HexColor("#5F6274")
LINE = colors.HexColor("#E6CDD2")
SOL = colors.HexColor("#B45309")
SOLF = colors.HexColor("#FEF3C7")
TOMATO = colors.HexColor("#C2410C")
TOMF = colors.HexColor("#FFEDD5")
AZUL = colors.HexColor("#1D4ED8")
AZULF = colors.HexColor("#E0EAFF")

KON = [  # conector, color (oscurecido para papel), sitio, inglés
    ("primero", "#0E9F5B", "principio", "first"),
    ("luego", "#1F7FD6", "en medio", "then"),
    ("después", "#7C4DDB", "en medio", "after that"),
    ("más tarde", "#D97706", "en medio", "later"),
    ("al final", "#DC3545", "final", "in the end"),
]
KC = {k: c for k, c, _, _ in KON}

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


def k(t, cap=False):
    """Un conector en su color."""
    base = t.lower()
    txt = t[0].upper() + t[1:] if cap else t
    return '<font color="%s"><b>%s</b></font>' % (KC[base], txt)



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
        # franja con los cinco conectores, en su orden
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
            st.append(("BACKGROUND", (0, i), (-1, i), colors.HexColor("#FBF3F4")))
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
    f += [P("PRIMERO, LUEGO, AL FINAL", "h1"),
          P("Tarea · 30-40 minutos · los conectores de tiempo · Contando mi semana, clase 3 de 5 · Español A2 · 11-13 años", "sub")]
    t = Table([[P("Nombre: ______________________________"), P("Fecha: ________________")]], colWidths=[110 * mm, 66 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, LINE), ("INNERGRID", (0, 0), (-1, -1), .5, LINE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 9)]))
    f += [t, Spacer(1, 6)]
    f.append(P("CÓMO SE HACE ESTA TAREA", "h2"))
    f.append(P("Hazla con esta página delante: <b>la chuleta está para copiar de ella</b>. Lee cada historia en voz alta "
               "cuando la termines, como Mateo en la radio."))
    f.append(P("<i>Keep this page in front of you — copying from it is allowed and expected.</i>", "it"))

    f.append(P("LA CHULETA — cada conector tiene su sitio", "h2"))
    data = [[P("<b>Conector</b>"), P("<b>¿Dónde va?</b>"), P("<b>Ejemplo</b>"), P("<b>English</b>")]]
    ej = {"primero": "Primero, me levanté.", "luego": "Luego, desayuné.", "después": "Después, fui al colegio.",
          "más tarde": "Más tarde, comí con mis amigos.", "al final": "Al final, volví a casa."}
    for c, col, sitio, en in KON:
        e = ej[c].replace(c[0].upper() + c[1:], k(c, True), 1)
        data.append([P(k(c, True)), P(sitio), P(e), P("<i>%s</i>" % en)])
    f.append(tabla(data, [30 * mm, 30 * mm, 82 * mm, 34 * mm]))
    f.append(Spacer(1, 8))
    lin = Table([[P("<b>PRINCIPIO</b><br/>" + k("primero", True)),
                  P("<b>EN MEDIO</b> <i>(significan lo mismo)</i><br/>" + k("luego", True) + " · " + k("después", True) + " · " + k("más tarde", True)),
                  P("<b>FINAL</b><br/>" + k("al final", True))]], colWidths=[38 * mm, 100 * mm, 38 * mm])
    lin.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.4, SELVA), ("INNERGRID", (0, 0), (-1, -1), 1, SELVA),
                             ("BACKGROUND", (0, 0), (-1, -1), SOFT), ("ALIGN", (0, 0), (-1, -1), "CENTER"),
                             ("TOPPADDING", (0, 0), (-1, -1), 8), ("BOTTOMPADDING", (0, 0), (-1, -1), 8)]))
    f.append(lin)
    f.append(Spacer(1, 8))
    f.append(caja("EL TRUCO DE MATEO",
                  "1. La historia <b>abre</b> con %s y <b>cierra</b> con %s. Una sola vez cada uno.<br/>"
                  "2. En medio, <b>cambia</b>: %s, %s, %s. No digas «y luego, y luego, y luego».<br/>"
                  "3. Después del conector va una <b>coma</b>, y el verbo <b>sigue en pasado</b>: «Luego, jug<b>ué</b>».<br/>"
                  "<i>Los rebeldes de la clase 2 no llevan tilde: fui · hice · tuve · estuve · dije · vi.</i>"
                  % (k("primero"), k("al final"), k("luego"), k("después"), k("más tarde")), SELVA, SOFT))

    f.append(PageBreak())
    f.append(P("LAS TRAMPAS (los tres fallos de siempre)", "h2"))
    f.append(P("<b>1. «Y luego, y luego, y luego…».</b> La historia se entiende, pero aburre. Cambia el conector: "
               "luego → después → más tarde."))
    f.append(P("<b>2. El conector fuera de su sitio.</b> «<s>Luego</s>, me desperté» al principio, o «<s>al final</s>» en mitad de la "
               "historia. %s solo abre; %s solo cierra." % (k("primero", True), k("al final", True))))
    f.append(P("<b>3. Copiar el inglés «in the end».</b> «<s>En el final</s>, volvimos a casa» está mal. En español es "
               "%s." % k("al final", True)))

    # 1
    f += ejercicio("1", "¿PRINCIPIO, EN MEDIO O FINAL? — marca la casilla")
    f.append(P("Mira solo el conector. No hace falta escribir.", "it"))
    items = ["Al final, nos fuimos a dormir.", "Primero, hice la cama.", "Después, vimos una película.",
             "Luego, fuimos al supermercado.", "Al final, ganó mi equipo.", "Más tarde, estuve con mis primos.",
             "Primero, compré las entradas.", "Luego, mi madre me dijo un secreto."]
    data = [[P("<b>#</b>"), P("<b>Frase</b>"), P("<b>PRINCIPIO</b>"), P("<b>EN MEDIO</b>"), P("<b>FINAL</b>")]]
    for i, x in enumerate(items, 1):
        data.append([P(str(i)), P(x), cbox(), cbox(), cbox()])
    f.append(tabla(data, [9 * mm, 92 * mm, 25 * mm, 25 * mm, 25 * mm]))

    # 2
    f += ejercicio("2", "COMPLETA EL SÁBADO DE LUCÍA — conector y verbo")
    f.append(P("En la raya corta, un conector (usa los cinco). En la larga, el verbo en pasado (yo). "
               "<i>Two blanks per line: connector + past verb.</i>", "it"))
    hu = ["1. ________, ______________ <i>(despertarse → me…)</i> a las nueve.",
          "2. ________, ______________ <i>(hacer)</i> el desayuno para toda la familia.",
          "3. ________, ______________ <i>(ir)</i> al parque con mi perro.",
          "4. ________, ______________ <i>(estar)</i> dos horas en la piscina.",
          "5. ________, ______________ <i>(ver)</i> una película con mi hermano."]
    f += [P(h, "line") for h in hu]

    f.append(PageBreak())
    # 3
    f += ejercicio("3", "CAZA AL INTRUSO — en cada grupo hay una frase mal")
    f.append(P("Táchala y escríbela bien. Pista: mira las tres trampas.", "it"))
    grupos = [["a) Primero, fui al cine y luego cené.", "b) Primero, desayuné y después fui al colegio.",
               "c) Luego, me levanté y después me duché.", "d) Primero, estudié y al final aprobé."],
              ["a) Al final, ganamos el partido.", "b) En el final, volvimos a casa.",
               "c) Al final, todo salió bien.", "d) Al final, nos reímos mucho."],
              ["a) Primero, fui al parque.", "b) Luego, juego al fútbol.",
               "c) Después, comí un bocadillo.", "d) Al final, volví a casa."],
              ["a) Primero comí, luego bebí y después salí.", "b) Primero vi la tele, más tarde cené y al final dormí.",
               "c) Primero fui al súper y luego, y luego, y luego volví.", "d) Primero estudié, después jugué y al final cené."]]
    for i, g in enumerate(grupos, 1):
        f.append(P("<b>Grupo %d</b>" % i, "cellb"))
        f.append(P("<br/>".join(g)))
        f.append(P("La frase mala, bien escrita: " + "_" * 56, "line"))
        f.append(Spacer(1, 3))

    # 4
    e4 = ejercicio("4", "EL CÓDIGO SECRETO — se corrige solo", SOL)
    e4.append(P("Elige la opción buena y apunta su letra. Si sale una palabra de verdad, lo tienes todo bien. "
                "<i>If the word makes no sense, one answer is wrong.</i>", "it"))
    cod = [("______, me desperté. (es lo primero del día)", "Primero = N", "Al final = T"),
           ("Desayuné y ______ fui al colegio.", "primero = A", "luego = O"),
           ("Jugamos todo el día. ______, volvimos a casa.", "Primero = R", "Al final = T"),
           ("Ayer yo ______ al cine.", "fue = E", "fui = I"),
           ("Primero estudié, ______ tuve el examen y al final aprobé.", "después = C", "primero = L"),
           ("Mi madre ______ una tarta.", "hice = U", "hizo = I"),
           ("Cenamos y vimos una peli. ______, nos fuimos a dormir.", "Al final = A", "Primero = E"),
           ("Ella me ______ la verdad.", "dije = R", "dijo = S")]
    data = [[P("<b>#</b>"), P("<b>Frase</b>"), P("<b>A</b>"), P("<b>B</b>"), P("<b>Letra</b>")]]
    for i, (fr, a, b) in enumerate(cod, 1):
        data.append([P(str(i)), P(fr), P(a), P(b), P("")])
    e4.append(tabla(data, [9 * mm, 91 * mm, 29 * mm, 29 * mm, 18 * mm]))
    e4.append(Spacer(1, 6))
    e4.append(caja("LA PALABRA SECRETA", "&nbsp;&nbsp;".join(["___"] * 8) +
                   " &nbsp;&nbsp;&nbsp; <i>Ocho letras: lo que escribe Mateo.</i>", SOL, SOLF))
    f.append(KeepTogether(e4))

    # 5
    e5 = ejercicio("5", "DILO EN ESPAÑOL")
    e5.append(P("Ojo con <i>in the end</i> (trampa 3). Pon coma después del conector.", "it"))
    for i, x in enumerate(["First, I got up at eight.", "Then, I had breakfast with my brother.",
                           "Later, we went to the park.", "After that, I did my homework.", "In the end, we watched a film."], 1):
        e5.append(P("%d. <i>%s</i>" % (i, x)))
        e5.append(P("_" * 80, "line"))
    f.append(KeepTogether(e5))

    f.append(PageBreak())
    # 6
    e6 = ejercicio("6", "MI DOMINGO, EN CÓMIC")
    e6.append(P("Dibuja tu domingo en cinco viñetas y escribe debajo una frase en cada una. Requisitos: abre con "
                "%s, cierra con %s, usa <b>cuatro conectores distintos</b> y <b>tres rebeldes</b> (fui, hice, tuve, "
                "estuve, dije, vi). Subraya los conectores." % (k("primero"), k("al final"))))
    cab = [P('<para alignment="center">' + k(c, True) + '</para>') for c in ["primero", "luego", "después", "más tarde", "al final"]]
    vac = ["" for _ in range(5)]
    tl = Table([cab, vac, [P("_" * 13, "line") for _ in range(5)], [P("_" * 13, "line") for _ in range(5)]],
               colWidths=[35.2 * mm] * 5, rowHeights=[None, 34 * mm, None, None])
    tl.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.2, SELVA), ("INNERGRID", (0, 0), (-1, 1), .8, LINE),
                            ("BACKGROUND", (0, 0), (-1, 0), SOFT), ("LEFTPADDING", (0, 0), (-1, -1), 4),
                            ("RIGHTPADDING", (0, 0), (-1, -1), 4)]))
    e6.append(tl)
    f.append(KeepTogether(e6))

    f.append(P("RETO DE VOZ — 45 segundos, sin leer el papel", "h2"))
    f.append(caja("GRÁBATE Y MÁNDAMELO ANTES DE LA CLASE 4",
                  "Cuenta tu domingo con tu cómic delante pero <b>sin leer las frases</b>: mira solo los dibujos. "
                  "Cuatro conectores distintos, abriendo con primero y cerrando con al final.<br/>"
                  "<i>Record yourself for 45 seconds telling your Sunday. Look at the pictures, not the words.</i>", SELVA, SOFT))

    cab = [P("<b>%s</b>" % c) for c in ["", "Lo hago solo/a", "Dudo un poco", "Necesito ayuda"]]
    sem = [cab]
    for fila in ["Abro con «primero» y cierro con «al final»", "En medio cambio: luego, después, más tarde",
                 "Cuento cinco cosas seguidas sin leer", "Los rebeldes, sin tilde (fui, hizo, vio…)"]:
        sem.append([P(fila), cbox(), cbox(), cbox()])
    f.append(KeepTogether([P("¿CÓMO HA IDO? — verde, amarillo o rojo", "h2"), tabla(sem, [88 * mm, 30 * mm, 30 * mm, 28 * mm]),
                           P("Lo que NO he entendido y quiero preguntar en clase:", "h2"), P("_" * 80, "line")]))

    f.append(PageBreak())
    f.append(P("PARA EL PROFE — la clave", "h2"))
    clave = [["1", "1 final · 2 principio · 3 medio · 4 medio · 5 final · 6 medio · 7 principio · 8 medio"],
             ["2", "Primero, me desperté · luego / después / más tarde, hice · … fui · … estuve · Al final, vi. "
                   "Los tres de en medio valen en cualquier orden. Si repite uno, no es error: señálalo."],
             ["3", "G1 c) <b>Primero</b>, me levanté y después me duché. · G2 b) <b>Al final</b>, volvimos a casa. · "
                   "G3 b) Luego, <b>jugué</b> al fútbol. · G4 c) Primero fui al súper y <b>luego volví</b> (sin repetir)."],
             ["4", "Primero-N · luego-O · Al final-T · fui-I · después-C · hizo-I · Al final-A · dijo-S = <b>NOTICIAS</b>"],
             ["5", "1 Primero, me levanté a las ocho. · 2 Luego, desayuné con mi hermano. · 3 Más tarde, fuimos al parque. · "
                   "4 Después, hice los deberes. · 5 Al final, vimos una película."],
             ["6", "Libre. Se corrige solo lo de hoy (ver abajo)."]]
    data = [[P("<b>Ej.</b>"), P("<b>Respuestas</b>")]] + [[P(a, "cellb"), P(b)] for a, b in clave]
    f.append(tabla(data, [16 * mm, 160 * mm]))
    f.append(P("QUÉ CORREGIR Y QUÉ NO", "h2"))
    f.append(P("<b>Corrige:</b> el conector fuera de sitio, «en el final» y el presente después del conector (luego, juego). En el 6, "
               "también si repite el mismo conector tres veces."))
    f.append(P("<b>No corrijas</b> en el 6: preposiciones (fui en el parque), tildes de los regulares ni el dibujo. "
               "Si cuenta cinco viñetas con cuatro conectores, está aprobado aunque haya otros fallos: dilo así."))
    f.append(P("TRES SEÑALES PARA LA CLASE 4", "h2"))
    diag = [[P("<b>Lo que ves</b>"), P("<b>Lo que significa y qué hacer</b>")],
            [P("Acierta el 1 pero en el 6 usa solo «luego»"),
             P("Reconoce, no varía. Abre la clase 4 con «¡Mateo se duerme!» (actividad 7 de la clase 3) dos minutos.")],
            [P("Falla el verbo en el 2 o en el código (fue/fui, hice/hizo)"),
             P("El problema es la clase 2, no la 3. Dos minutos de la actividad 5 de la clase 2 antes de contar el fin de semana.")],
            [P("Escribe «en el final» o «finalmente» en el 5"),
             P("Calco del inglés. Tarjeta en pantalla: in the end = AL FINAL, y que cierre tres historias seguidas con ella.")]]
    f.append(tabla(diag, [58 * mm, 118 * mm]))
    f.append(P("GANCHO PARA LA CLASE 4", "h2"))
    f.append(P("El reto de voz es el ensayo de la clase 4, <i>Mi fin de semana</i>: no hay gramática nueva, solo contar el fin de "
               "semana entero y aguantar repreguntas, como en la evaluación. Escucha el audio antes y apunta un fallo para "
               "abrir la clase con él."))

    d = Doc(path, "Primero, luego, al final · Contando mi semana 3/5 · Español A2")
    d.build(f)
    print("OK", path)


if __name__ == "__main__":
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea(out + "/clase-conectores-primero-luego-al-final.pdf")
