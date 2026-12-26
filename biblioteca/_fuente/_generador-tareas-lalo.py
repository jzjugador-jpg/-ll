#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Tareas en PDF de la ruta «El taller de Lalo» (6-8 años, formato infantil):

    clase-cuerpo-lalo-mueve-los-brazos.pdf      · el cuerpo + «Mueve…»            (clase 2)
    clase-numeros-lalo-cuantos-ojos-tiene.pdf   · «Tiene + número + parte»        (clase 3)

Formato infantil (6-9 años), el mismo de La Selva de Nilo: cuatro páginas con dibujo,
escritura y unir, página «Para la familia» y nota para el profe. Usa las piezas de
_generador-tareas-A1.py y dibuja aquí el niño y los monstruos (sin emojis: Helvetica no los tiene).

Uso:  python3 _generador-tareas-lalo.py [carpeta_de_salida]
"""
import importlib.util
import os
import sys

AQUI = os.path.dirname(os.path.abspath(__file__))
_spec = importlib.util.spec_from_file_location("a1", os.path.join(AQUI, "_generador-tareas-A1.py"))
A = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(A)

from reportlab.lib import colors
from reportlab.lib.units import mm
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import Paragraph, Spacer, Table, TableStyle, PageBreak, Flowable, KeepTogether

S, caja, barra_inf, raya, Recuadro, Unir, hexc = A.S, A.caja, A.barra_inf, A.raya, A.Recuadro, A.Unir, A.hexc
DEEP, GREY = A.DEEP, A.GREY
VERDE = colors.HexColor("#15803D")
VERDE_S = colors.HexColor("#DCFCE7")
AZUL = colors.HexColor("#1D4ED8")
AZUL_S = colors.HexColor("#E0EAFF")
MORADO = colors.HexColor("#7E22CE")
MORADO_S = colors.HexColor("#F3E8FF")
CENTRO = ParagraphStyle("centro", parent=S["cell"], alignment=1)


def nombre_fecha():
    t = Table([[Paragraph("<b>Me llamo:</b>", S["p"]), "", Paragraph("<b>Fecha:</b>", S["p"]), ""]],
              colWidths=[22 * mm, 68 * mm, 16 * mm, 70 * mm])
    t.setStyle(TableStyle([("LINEBELOW", (1, 0), (1, 0), .9, DEEP), ("LINEBELOW", (3, 0), (3, 0), .9, DEEP),
                           ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
    return t


class Nino(Flowable):
    """El niño del gimnasio de Lalo, solo con el contorno, para colorear."""

    def __init__(self, alto=100 * mm):
        Flowable.__init__(self)
        self.height = alto
        self.width = alto * .62

    def draw(self):
        c = self.canv
        k = self.height / 360.0
        c.saveState()
        c.translate(0, self.height)
        c.scale(k, -k)          # coordenadas como en el SVG de la clase (y hacia abajo)
        c.setStrokeColor(DEEP)
        c.setLineWidth(4)
        c.setFillColor(colors.white)
        for x in (88, 122):                                   # piernas y pies
            c.roundRect(x, 228, 30, 96, 12, stroke=1, fill=1)
        c.ellipse(70, 318, 120, 348, stroke=1, fill=1)
        c.ellipse(120, 318, 170, 348, stroke=1, fill=1)
        c.roundRect(52, 146, 24, 84, 12, stroke=1, fill=1)    # brazos
        c.roundRect(164, 146, 24, 84, 12, stroke=1, fill=1)
        c.circle(64, 238, 15, stroke=1, fill=1)               # manos
        c.circle(176, 238, 15, stroke=1, fill=1)
        p = c.beginPath()                                     # barriga
        p.moveTo(74, 150); p.curveTo(100, 136, 140, 136, 166, 150); p.lineTo(162, 236)
        p.curveTo(140, 246, 100, 246, 78, 236); p.close()
        c.drawPath(p, stroke=1, fill=1)
        c.rect(110, 122, 20, 20, stroke=1, fill=1)            # cuello y cabeza
        c.circle(120, 84, 44, stroke=1, fill=1)
        c.setFillColor(DEEP)
        c.circle(104, 86, 4, stroke=0, fill=1)
        c.circle(136, 86, 4, stroke=0, fill=1)
        c.setLineWidth(3)
        a = c.beginPath(); a.moveTo(104, 110); a.curveTo(112, 120, 128, 120, 136, 110)
        c.drawPath(a, stroke=1, fill=0)
        c.restoreState()


class Monstruo(Flowable):
    """Un amigo monstruo de Lalo, dibujado con sus números (como monstruoSVG de la clase)."""

    def __init__(self, cabezas, ojos, brazos, piernas, alto=52 * mm):
        Flowable.__init__(self)
        self.m = (cabezas, ojos, brazos, piernas)
        self.height = alto
        self.width = alto * 260 / 300.0

    def draw(self):
        cab, ojos, bra, pie = self.m
        c = self.canv
        k = self.height / 300.0
        c.saveState()
        c.translate(0, self.height)
        c.scale(k, -k)
        c.setStrokeColor(DEEP)
        c.setLineWidth(4)
        c.setFillColor(colors.white)
        for i in range(pie):
            x = 130 + (i - (pie - 1) / 2.0) * 32
            c.roundRect(x - 11, 222, 22, 52, 10, stroke=1, fill=1)
            c.ellipse(x - 17, 270, x + 17, 287, stroke=1, fill=1)
        c.setLineWidth(9)
        for i in range(bra):
            d, nivel = i % 2, i // 2
            y = 150 + nivel * 26
            x0, x1 = (192, 238) if d else (68, 22)
            c.line(x0, y, x1, y - 6)
        c.setLineWidth(4)
        for i in range(bra):
            d, nivel = i % 2, i // 2
            c.circle(238 if d else 22, 150 + nivel * 26 - 6, 9, stroke=1, fill=1)
        c.ellipse(62, 108, 198, 236, stroke=1, fill=1)
        H = {1: [(130, 82, 40)], 2: [(92, 88, 34), (168, 88, 34)], 3: [(70, 100, 29), (130, 72, 29), (190, 100, 29)]}[cab]
        por = [ojos // cab + (1 if j < ojos % cab else 0) for j in range(cab)]
        for (hx, hy, r), e in zip(H, por):
            c.setLineWidth(4)
            c.setFillColor(colors.white)
            c.circle(hx, hy, r, stroke=1, fill=1)
            er = r * (.22 if e > 2 else .3)
            for q in range(e):
                ex = hx + (q - (e - 1) / 2.0) * er * 2.3
                ey = hy - r * .15 - (er * 1.4 if e > 3 and q % 2 else 0)
                c.setLineWidth(2.5)
                c.setFillColor(colors.white)
                c.circle(ex, ey, er, stroke=1, fill=1)
                c.setFillColor(DEEP)
                c.circle(ex + er * .2, ey + er * .15, er * .5, stroke=0, fill=1)
            c.setLineWidth(3)
            a = c.beginPath(); a.moveTo(hx - r * .4, hy + r * .42); a.curveTo(hx - r * .2, hy + r * .72, hx + r * .2, hy + r * .72, hx + r * .4, hy + r * .42)
            c.drawPath(a, stroke=1, fill=0)
        c.restoreState()


def muestra(hexcolor):
    t = Table([[""]], colWidths=[7 * mm], rowHeights=[7 * mm])
    t.setStyle(TableStyle([("BACKGROUND", (0, 0), (-1, -1), colors.HexColor(hexcolor)),
                           ("BOX", (0, 0), (-1, -1), .8, DEEP)]))
    return t


def familia(titulo_aprende, aprende_es, aprende_en, juego_tit, pasos, ayuda_es, ayuda_en, voz_es, voz_en, profe, color, fondo):
    f = [PageBreak(), Paragraph("PARA LA FAMILIA", S["h1"]),
         Paragraph("<i>For the family · 5 minutes, once during the week</i>", S["sub"])]

    def bloque(t, es, en, col=color, fon=fondo):
        return caja(t, es + '<br/><br/><font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), col, fon)

    f += [bloque(titulo_aprende, aprende_es, aprende_en), Spacer(1, 8)]
    juego = [[Paragraph('<font color="white"><b>%s</b></font>' % juego_tit, S["cellb"]), "", ""]]
    for n, (es, en) in enumerate(pasos, 1):
        juego.append([Paragraph("<b>%d</b>" % n, S["cellb"]), Paragraph(es, S["cell"]),
                      Paragraph('<font color="#%s"><i>%s</i></font>' % (hexc(GREY), en), S["cell"])])
    tj = Table(juego, colWidths=[9 * mm, 101 * mm, 66 * mm])
    tj.setStyle(TableStyle([("SPAN", (0, 0), (-1, 0)), ("BACKGROUND", (0, 0), (-1, 0), A.TOMATO),
                            ("BOX", (0, 0), (-1, -1), .9, A.BORDE), ("INNERGRID", (0, 1), (-1, -1), .5, A.BORDE),
                            ("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 6),
                            ("BOTTOMPADDING", (0, 0), (-1, -1), 6), ("LEFTPADDING", (0, 0), (-1, -1), 7)]))
    f += [tj, Spacer(1, 8),
          bloque("DOS COSAS QUE AYUDAN MUCHO", ayuda_es, ayuda_en, colors.HexColor("#1F3F9E"), colors.HexColor("#E6ECFA")),
          Spacer(1, 8),
          bloque("RETO DE VOZ — 20 SEGUNDOS", voz_es, voz_en, A.NARANJA, A.NARANJA_S),
          Spacer(1, 12), barra_inf("PARA EL PROFE")[1], Spacer(1, 6)]
    f += [Paragraph(p, S["p"]) for p in profe]
    return f


# ─────────────────────────────────────────────────────────────────────
# CLASE 2 · EL GIMNASIO DE LALO — ¡Mueve los brazos!
# ─────────────────────────────────────────────────────────────────────
def tarea_cuerpo(path):
    A.set_color(VERDE, VERDE_S)
    f = [Paragraph("EL GIMNASIO DE LALO", S["h1"]),
         Paragraph("<b>Tarea de casa · 20-25 minutos · El cuerpo y «¡Mueve…!» · Español A1</b>", S["sub"]),
         nombre_fecha()]

    f += barra_inf("1. LEE Y PINTA EL NIÑO")
    f.append(Paragraph("Lee cada orden (con alguien de casa si hace falta) y pinta esa parte de su color.", S["it"]))
    ordenes = [("la cabeza", "amarillo", "#FFD60A", "yellow"), ("los brazos", "azul", "#2F7BFF", "blue"),
               ("las manos", "rosa", "#FF7EC4", "pink"), ("la barriga", "naranja", "#FF8A1C", "orange"),
               ("las piernas", "verde", "#22C55E", "green"), ("los pies", "rojo", "#FF3B3B", "red")]
    filas = [[muestra(h), Paragraph("<b>Pinta %s de %s.</b><br/><font size='8' color='#%s'>%s</font>" % (p, c, hexc(GREY), en),
                                    ParagraphStyle("o", parent=S["cell"], fontSize=12, leading=15))] for p, c, h, en in ordenes]
    lista = Table(filas, colWidths=[11 * mm, 74 * mm], rowHeights=[17 * mm] * 6)
    lista.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("LINEBELOW", (0, 0), (-1, -2), .5, A.BORDE)]))
    t = Table([[Nino(118 * mm), lista]], colWidths=[88 * mm, 88 * mm])
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("ALIGN", (0, 0), (0, 0), "CENTER")]))
    f.append(t)

    f.append(PageBreak())
    f += barra_inf("2. ESCRIBE LAS LETRAS QUE FALTAN")
    f.append(Paragraph("Mira la página 1 si no te acuerdas. Vale copiar.", S["it"]))
    letras = [("L A &nbsp; C _ B E Z A", "head"), ("L O S &nbsp; B R _ Z O S", "arms"), ("L A S &nbsp; M _ N O S", "hands"),
              ("L A &nbsp; B A R R _ G A", "tummy"), ("L A S &nbsp; P _ E R N A S", "legs"), ("L O S &nbsp; P _ E S", "feet")]
    data = [[Paragraph("<b>%d.</b>" % i, S["grande"]),
             Paragraph('<font name="Helvetica-Bold" size="16">%s</font>' % w, ParagraphStyle("l", parent=S["cell"], leading=20, alignment=1)),
             Paragraph('<font color="#%s">%s</font>' % (hexc(GREY), en), S["cell"])] for i, (w, en) in enumerate(letras, 1)]
    tl = Table(data, colWidths=[16 * mm, 118 * mm, 42 * mm], rowHeights=[14 * mm] * 6)
    tl.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1, A.BORDE), ("INNERGRID", (0, 0), (-1, -1), .6, A.BORDE),
                            ("VALIGN", (0, 0), (-1, -1), "MIDDLE")] +
                           [("BACKGROUND", (0, r), (-1, r), colors.HexColor("#F3FBF5")) for r in (1, 3, 5)]))
    f.append(tl)
    f += barra_inf("3. UNE CADA PALABRA CON SU PALABRA EN INGLÉS")
    f.append(Paragraph("Traza la línea con el dedo primero y con el lápiz después. Di la palabra en español.", S["it"]))
    f.append(Spacer(1, 4))
    f.append(Unir(["LA CABEZA", "LOS PIES", "LA BARRIGA", "LAS MANOS", "LOS BRAZOS", "LAS PIERNAS"],
                  ["hands", "legs", "head", "arms", "feet", "tummy"], paso=15 * mm))

    f.append(PageBreak())
    f += barra_inf("4. COPIA LA ORDEN DOS VECES")
    f.append(Paragraph("Léela en voz alta cada vez que la escribas… ¡y hazla!", S["it"]))
    modelo = Table([[Paragraph("¡Mueve los brazos!", S["grande"])]], colWidths=[176 * mm])
    modelo.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.4, A.ACENTO), ("BACKGROUND", (0, 0), (-1, -1), A.FONDO),
                                ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 11)]))
    f += [Spacer(1, 4), modelo, raya(), raya(), Spacer(1, 6)]
    f += barra_inf("5. MI BAILE: DIBUJA CUATRO PASOS")
    f.append(Paragraph("Dibújate moviendo una parte en cada cuadro. Debajo, termina la orden.", S["it"]))
    celdas = [[Recuadro(78 * mm, 40 * mm) for _ in range(4)],
              [Paragraph("<b>%d.</b> Mueve ______________" % i, ParagraphStyle("m", parent=S["cell"], fontSize=10)) for i in range(1, 5)]]
    tb = Table(celdas, colWidths=[44 * mm] * 4)
    tb.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 1), (-1, 1), 8)]))
    f += [Spacer(1, 3), tb]

    f += familia("QUÉ HA APRENDIDO HOY",
                 "Seis partes del cuerpo con su artículo (<b>la</b> cabeza, <b>los</b> brazos, <b>las</b> manos, <b>la</b> barriga, "
                 "<b>las</b> piernas, <b>los</b> pies) dentro de una orden: «<b>¡Mueve los brazos!</b>». Es la misma forma que "
                 "«<b>Pinta</b> la nariz de verde» de la clase anterior.",
                 "Six body parts with their article, inside one command: «¡Mueve los brazos!» (move your arms!). "
                 "Same shape as last lesson's «Pinta la nariz de verde».",
                 "LALO ENTRENADOR — 5 MINUTOS",
                 [("El niño es el entrenador: da órdenes en español («¡Mueve la cabeza!») y la familia las hace.",
                   "Your child is the coach: they give orders in Spanish and the family moves."),
                  ("Haced una mal a propósito (mover los pies cuando dice «las manos»). Que os corrija: «¡No! ¡Las manos!».",
                   "Get one wrong on purpose. Let them correct you: «¡No! ¡Las manos!»."),
                  ("Cambiad: ahora mandáis vosotros, y él se mueve. Si no entiende, señalad la parte.",
                   "Swap: now you give the orders. If they don't understand, point to the body part.")],
                 "<b>No hace falta saber español.</b> Leed las palabras de la página 1 como suenen: el niño las ha oído en clase "
                 "y os corregirá encantado.<br/><b>No corrijáis la letra.</b> Lo que importa esta semana es que diga la orden entera: "
                 "«mueve» + la parte.",
                 "You don't need to speak Spanish: read the words as they look; your child heard them in class and will happily "
                 "correct you. Don't correct handwriting.",
                 "Grabad un audio con su baile del ejercicio 5: el niño dice las cuatro órdenes mientras las hace. "
                 "Mandádselo al profe antes de la próxima clase.",
                 "Record your child saying their four dance steps while doing them, and send it to the teacher.",
                 ["<b>Clave.</b> Ej. 2: cabeza, brazos, manos, barriga, piernas, pies. Ej. 3: la cabeza–head, los pies–feet, "
                  "la barriga–tummy, las manos–hands, los brazos–arms, las piernas–legs.",
                  "<b>Qué se corrige y qué no.</b> Se corrige que la orden tenga las dos cosas (mueve + parte) y que la palabra "
                  "sea reconocible. No se corrigen la caligrafía, las tildes ni el artículo (<i>la pies</i> vale esta semana).",
                  "<b>Qué mirar primero.</b> El ejercicio 1: si ha pintado bien las seis partes, entiende las palabras leídas. "
                  "Si falla las manos o los pies, es lo normal: son las que se confunden con brazos y piernas. Próxima clase, "
                  "dos rondas de la carrera (actividad 2) solo con esas cuatro.",
                  "<b>Señal de diagnóstico.</b> Si el audio solo tiene palabras sueltas («¡brazos!»), sabe el cuerpo pero no monta "
                  "la orden. En la clase 3, en el dado loco, que diga siempre la frase entera antes de moverse."],
                 VERDE, VERDE_S)
    A.build(path, "El gimnasio de Lalo · el cuerpo · Español A1", f, infantil=True)


# ─────────────────────────────────────────────────────────────────────
# CLASE 3 · LOS MONSTRUOS DE LALO — ¿Cuántos ojos tiene?
# ─────────────────────────────────────────────────────────────────────
def tarea_monstruos(path):
    A.set_color(MORADO, MORADO_S)
    f = [Paragraph("LOS MONSTRUOS DE LALO", S["h1"]),
         Paragraph("<b>Tarea de casa · 20-25 minutos · Los números y «Tiene tres ojos» · Español A1</b>", S["sub"]),
         nombre_fecha()]

    f += barra_inf("1. CUENTA Y ESCRIBE EL NÚMERO")
    f.append(Paragraph("Cuenta con el dedo. Escribe el número en la raya: con cifra (3) o con letra (tres).", S["it"]))
    ms = [(1, 3, 2, 2), (2, 5, 4, 3), (1, 1, 6, 2), (3, 6, 2, 4)]
    celdas = []
    for cab, o, b, p in ms:
        preg = Table([[Paragraph("ojos:", S["grande"]), ""], [Paragraph("brazos:", S["grande"]), ""], [Paragraph("piernas:", S["grande"]), ""]],
                     colWidths=[26 * mm, 18 * mm], rowHeights=[11 * mm] * 3)
        preg.setStyle(TableStyle([("LINEBELOW", (1, 0), (1, -1), .9, DEEP), ("VALIGN", (0, 0), (-1, -1), "BOTTOM")]))
        celdas.append(Table([[Monstruo(cab, o, b, p, 44 * mm), preg]], colWidths=[40 * mm, 46 * mm]))
    rej = Table([celdas[0:2], celdas[2:4]], colWidths=[88 * mm, 88 * mm])
    rej.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1, A.BORDE), ("INNERGRID", (0, 0), (-1, -1), .8, A.BORDE),
                             ("VALIGN", (0, 0), (-1, -1), "MIDDLE"), ("TOPPADDING", (0, 0), (-1, -1), 6), ("BOTTOMPADDING", (0, 0), (-1, -1), 6)]))
    f.append(rej)
    f += barra_inf("2. UNE CADA NÚMERO CON SU PALABRA")
    f.append(Spacer(1, 2))
    f.append(Unir(["1", "2", "3", "4", "5", "6"], ["cuatro", "uno", "seis", "dos", "cinco", "tres"], paso=14 * mm))

    f.append(PageBreak())
    f += barra_inf("3. ¿UNO O MUCHOS? RODEA LA BUENA")
    f.append(Paragraph("Mira el número. Si es uno: sin -s. Si son muchos: con -s.", S["it"]))
    items = [("un", "ojo", "ojos"), ("tres", "ojo", "ojos"), ("dos", "cabeza", "cabezas"), ("una", "pierna", "piernas"),
             ("cinco", "brazo", "brazos"), ("cuatro", "pierna", "piernas")]
    grande = ParagraphStyle("g16", parent=S["grande"], fontSize=17, leading=21)
    data = [[Paragraph("<b>%d.</b>" % i, S["grande"]), Paragraph("Tiene <b>%s</b>" % n, grande),
             Paragraph(a, grande), Paragraph(b, grande)] for i, (n, a, b) in enumerate(items, 1)]
    tu = Table(data, colWidths=[14 * mm, 62 * mm, 50 * mm, 50 * mm], rowHeights=[15 * mm] * 6)
    tu.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1, A.BORDE), ("INNERGRID", (0, 0), (-1, -1), .6, A.BORDE),
                            ("VALIGN", (0, 0), (-1, -1), "MIDDLE")] +
                           [("BACKGROUND", (0, r), (-1, r), colors.HexColor("#FAF5FF")) for r in (1, 3, 5)]))
    f.append(tu)
    f += barra_inf("4. COPIA LA FRASE DOS VECES")
    f.append(Paragraph("Léela en voz alta cada vez que la escribas.", S["it"]))
    modelo = Table([[Paragraph("Mi monstruo tiene tres ojos.", S["grande"])]], colWidths=[176 * mm])
    modelo.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), 1.4, A.ACENTO), ("BACKGROUND", (0, 0), (-1, -1), A.FONDO),
                                ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 11)]))
    f += [Spacer(1, 4), modelo, raya(), raya()]

    f.append(PageBreak())
    f += barra_inf("5. DIBUJA TU MONSTRUO Y ESCRIBE")
    f.append(Paragraph("¿Cuántas cabezas? ¿Cuántos ojos, brazos y piernas? Dibújalo y escribe cuatro frases.", S["it"]))
    f.append(Spacer(1, 3))
    f.append(Recuadro(108 * mm))
    f.append(Spacer(1, 4))
    for _ in range(4):
        fila = Table([[Paragraph("<b>Tiene</b>", S["grande"]), ""]], colWidths=[24 * mm, 152 * mm], rowHeights=[13 * mm])
        fila.setStyle(TableStyle([("LINEBELOW", (1, 0), (1, 0), .9, GREY), ("VALIGN", (0, 0), (-1, -1), "BOTTOM"),
                                  ("LEFTPADDING", (0, 0), (0, 0), 0)]))
        f.append(fila)

    f += familia("QUÉ HA APRENDIDO HOY",
                 "Los números del uno al seis dentro de una frase para describir: «Mi monstruo <b>tiene tres ojos</b>». "
                 "Con más de uno, la palabra lleva <b>-s</b> (ojo → ojos). Con uno va «<b>un</b> ojo» o «<b>una</b> cabeza».",
                 "Numbers one to six inside a describing sentence: «Mi monstruo tiene tres ojos» (my monster has three eyes). "
                 "With more than one, the word takes -s.",
                 "EL MONSTRUO MISTERIOSO — 5 MINUTOS",
                 [("Uno de vosotros dibuja un monstruo en secreto (sin enseñarlo).",
                   "One of you secretly draws a monster."),
                  ("El niño pregunta: «¿Cuántos ojos tiene?», «¿Cuántas piernas tiene?» y lo va dibujando en otro papel.",
                   "Your child asks «¿Cuántos ojos tiene?» and draws it on another sheet."),
                  ("Comparad los dos dibujos. Después, cambiad: dibuja él y vosotros preguntáis.",
                   "Compare the two drawings. Then swap.")],
                 "<b>Contad con los dedos en voz alta</b>, en español: uno, dos, tres… Es lo que más ayuda a fijar los números."
                 "<br/><b>No corrijáis</b> «uno ojo» ni la letra: esta semana basta con el número y la parte.",
                 "Count out loud on your fingers in Spanish. Don't correct «uno ojo» or handwriting this week.",
                 "Grabad un audio donde el niño presenta el monstruo del ejercicio 5 con cuatro frases «Tiene…». "
                 "Mandádselo al profe antes de la próxima clase.",
                 "Record your child presenting the monster from exercise 5 with four «Tiene…» sentences.",
                 ["<b>Clave.</b> Ej. 1 (ojos-brazos-piernas): 3-2-2 · 5-4-3 · 1-6-2 · 6-2-4. Ej. 2: 1 uno, 2 dos, 3 tres, 4 cuatro, "
                  "5 cinco, 6 seis. Ej. 3: ojo, ojos, cabezas, pierna, brazos, piernas.",
                  "<b>Qué se corrige y qué no.</b> Se corrige el número y la -s cuando son muchos (<i>tres ojos</i>). "
                  "No se corrige <i>un / una</i>, ni la caligrafía, ni las tildes.",
                  "<b>Qué mirar primero.</b> El ejercicio 3. Si rodea siempre la forma con -s, ha aprendido «ojos» como palabra "
                  "entera: en la próxima clase, «¿Uno o muchos?» (actividad 3) con monstruos de un solo ojo, un solo brazo…",
                  "<b>Señal de diagnóstico.</b> Si el ejercicio 1 está bien pero en el 5 escribe solo números («3 ojos») sin "
                  "«tiene», sabe contar y no monta la frase. Normal a esta edad: dale siempre «Tiene…» empezado en voz alta."],
                 MORADO, MORADO_S)
    A.build(path, "Los monstruos de Lalo · los números · Español A1", f, infantil=True)


if __name__ == "__main__":
    d = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea_cuerpo(os.path.join(d, "clase-cuerpo-lalo-mueve-los-brazos.pdf"))
    tarea_monstruos(os.path.join(d, "clase-numeros-lalo-cuantos-ojos-tiene.pdf"))
