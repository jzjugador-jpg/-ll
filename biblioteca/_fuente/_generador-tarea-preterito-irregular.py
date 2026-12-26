#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera la tarea en PDF de «Lo que de verdad pasó» (pretérito irregular frecuente, A2, 11-13 años).

    clase-preterito-irregular-lo-que-de-verdad-paso.pdf

Ruta «Contando mi semana», clase 2 de 5. Formato normal: chuleta, trampas, seis ejercicios
en dificultad creciente, código secreto autocorregible, reto de voz, autoevaluación y clave
para el profe. Cada rebelde lleva el mismo color que en la clase web. El ejercicio 6 es el
deber del certificado (seis frases del fin de semana), que es el material de la clase 3.

Uso:  python3 _generador-tarea-preterito-irregular.py [carpeta_de_salida]
"""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

SELVA = colors.HexColor("#7A1F2B")      # el granate de la ruta
SOFT = colors.HexColor("#FBE7EA")
DEEP = colors.HexColor("#1E1A2E")
GREY = colors.HexColor("#5F6274")
LINE = colors.HexColor("#E6CDD2")
SOL = colors.HexColor("#B45309")
SOLF = colors.HexColor("#FEF3C7")
TOMATO = colors.HexColor("#C2410C")
TOMF = colors.HexColor("#FFEDD5")

KON = [  # infinitivo, color (el de la clase, oscurecido para papel), formas yo·tú·él·nosotros·ellos, inglés
    ("ir · ser", "#E5484D", ["fui", "fuiste", "fue", "fuimos", "fueron"], "went · was"),
    ("hacer", "#E8890C", ["hice", "hiciste", "hizo", "hicimos", "hicieron"], "did · made"),
    ("tener", "#B08A00", ["tuve", "tuviste", "tuvo", "tuvimos", "tuvieron"], "had"),
    ("estar", "#14A396", ["estuve", "estuviste", "estuvo", "estuvimos", "estuvieron"], "was (place)"),
    ("decir", "#1F7FD6", ["dije", "dijiste", "dijo", "dijimos", "dijeron"], "said · told"),
    ("ver", "#8B5CF6", ["vi", "viste", "vio", "vimos", "vieron"], "saw · watched"),
]
COLOR = {}
for _, c, fs, _ in KON:
    for x in fs:
        COLOR[x] = c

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


def v(x):
    """Una forma rebelde en su color."""
    return '<font color="%s"><b>%s</b></font>' % (COLOR.get(x.lower(), "#1E1A2E"), x)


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
        # franja con los seis rebeldes, cada uno en su color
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
    f += [P("LO QUE DE VERDAD PASÓ", "h1"),
          P("Tarea · 30-40 minutos · los seis rebeldes del pasado · Contando mi semana, clase 2 de 5 · Español A2 · 11-13 años", "sub")]
    t = Table([[P("Nombre: ______________________________"), P("Fecha: ________________")]], colWidths=[110 * mm, 66 * mm])
    t.setStyle(TableStyle([("BOX", (0, 0), (-1, -1), .9, LINE), ("INNERGRID", (0, 0), (-1, -1), .5, LINE),
                           ("TOPPADDING", (0, 0), (-1, -1), 9), ("BOTTOMPADDING", (0, 0), (-1, -1), 9)]))
    f += [t, Spacer(1, 6)]
    f.append(P("CÓMO SE HACE ESTA TAREA", "h2"))
    f.append(P("Hazla con esta página delante: <b>la chuleta está para copiar de ella</b>. Di cada verbo en voz alta "
               "mientras lo escribes. El ejercicio 6 son tus seis frases del fin de semana: <b>tráelas a la clase 3</b>."))
    f.append(P("<i>Keep this page in front of you — copying from it is allowed. Bring exercise 6 to the next class.</i>", "it"))

    f.append(P("LA CHULETA — los seis rebeldes", "h2"))
    data = [[P("<b>Verbo</b>"), P("<b>yo</b>"), P("<b>tú</b>"), P("<b>él / ella</b>"), P("<b>nosotros</b>"), P("<b>ellos / ellas</b>"), P("<b>English</b>")]]
    for inf, c, fs, en in KON:
        data.append([P('<font color="%s"><b>%s</b></font>' % (c, inf))] + [P(v(x)) for x in fs] + [P("<i>%s</i>" % en)])
    ta = tabla(data, [22 * mm, 20 * mm, 24 * mm, 22 * mm, 27 * mm, 28 * mm, 33 * mm])
    f.append(ta)
    f.append(Spacer(1, 8))
    dos = Table([[P("<b>LOS NORMALES (clase 1)</b><br/>llevan tilde en yo y él/ella<br/><br/>"
                    "jugu<b>é</b> · jug<b>ó</b> &nbsp;&nbsp; com<b>í</b> · com<b>ió</b>"),
                  P("<b>LOS REBELDES (hoy)</b><br/><b>nunca</b> llevan tilde<br/><br/>"
                    "%s · %s &nbsp;&nbsp; %s · %s &nbsp;&nbsp; %s · %s" % (v("hice"), v("hizo"), v("tuve"), v("tuvo"), v("dije"), v("dijo")))]],
                colWidths=[88 * mm, 88 * mm])
    dos.setStyle(TableStyle([("BOX", (0, 0), (0, 0), 1.6, GREY), ("BOX", (1, 0), (1, 0), 1.6, SELVA),
                             ("BACKGROUND", (0, 0), (0, 0), colors.HexColor("#F1F2F6")), ("BACKGROUND", (1, 0), (1, 0), SOFT),
                             ("VALIGN", (0, 0), (-1, -1), "TOP"), ("TOPPADDING", (0, 0), (-1, -1), 7),
                             ("BOTTOMPADDING", (0, 0), (-1, -1), 7), ("LEFTPADDING", (0, 0), (-1, -1), 10)]))
    f.append(dos)
    f.append(Spacer(1, 8))
    f.append(caja("EL TRUCO DE MATEO",
                  "1. Casi todos hacen <b>yo -e</b> y <b>él/ella -o</b>: hic<b>e</b> / hiz<b>o</b>, tuv<b>e</b> / tuv<b>o</b>, "
                  "estuv<b>e</b> / estuv<b>o</b>, dij<b>e</b> / dij<b>o</b>.<br/>"
                  "2. <b>ir</b> y <b>ser</b> son iguales: «%s al cine» (ir) · «%s genial» (ser). Lo sabes por la frase.<br/>"
                  "3. Con <b>tú</b> siempre <b>-ste</b>, sin -s al final: %s, %s, %s." % (v("Fui"), v("Fue"), v("hiciste"), v("tuviste"), v("viste")),
                  SELVA, SOFT))

    f.append(PageBreak())
    f.append(P("LAS TRAMPAS (los tres fallos de siempre)", "h2"))
    f.append(P("<b>1. Hacerlo regular.</b> «<s>hací</s>, <s>tení</s>, <s>decí</s>, <s>estó</s>» no existen. Son rebeldes: "
               "%s, %s, %s, %s." % (v("hice"), v("tuve"), v("dije"), v("estuve"))))
    f.append(P("<b>2. Ponerles tilde.</b> «<s>fué</s>, <s>vió</s>, <s>hizó</s>» están mal. Los rebeldes no llevan tilde nunca: "
               "%s, %s, %s." % (v("fue"), v("vio"), v("hizo"))))
    f.append(P("<b>3. Mezclar yo y él.</b> «Mi madre <s>hice</s> una tarta» está mal: mi madre = ella → %s. "
               "Y con tú, nada de -s al final: «<s>hicistes</s>» → %s." % (v("hizo"), v("hiciste"))))

    f += ejercicio("1", "¿LLEVA TILDE? — marca la casilla")
    f.append(P("Las palabras están escritas sin tilde a propósito. Pista: los normales sí, los rebeldes no.", "it"))
    items = ["jugo (él)", "fue", "comio (él)", "hizo", "hable (yo)", "tuve", "escribio (ella)", "vio"]
    data = [[P("<b>#</b>"), P("<b>Palabra</b>"), P("<b>SÍ lleva tilde</b>"), P("<b>NO lleva tilde</b>"), P("<b>Bien escrita</b>")]]
    for i, x in enumerate(items, 1):
        data.append([P(str(i)), P(x), cbox(), cbox(), P("_______________")])
    f.append(tabla(data, [9 * mm, 42 * mm, 32 * mm, 32 * mm, 61 * mm]))

    f += ejercicio("2", "COMPLETA — el verbo va entre paréntesis")
    f.append(P("Mira quién hace la acción: ¿yo, tú, él/ella, nosotros o ellos?", "it"))
    hu = ["Ayer yo ______________ al cine con mis primos. <i>(ir)</i>",
          "Mi hermano ______________ los deberes después de cenar. <i>(hacer)</i>",
          "¿Tú ______________ el partido el domingo? <i>(ver)</i>",
          "El sábado nosotros ______________ en casa de mi abuela. <i>(estar)</i>",
          "Yo le ______________ la verdad a mi madre. <i>(decir)</i>",
          "Mis amigos ______________ un examen de inglés. <i>(tener)</i>",
          "La fiesta ______________ genial. <i>(ser)</i>",
          "Ella me ______________ un secreto. <i>(decir)</i>"]
    f += [P("%d. %s" % (i, h), "line") for i, h in enumerate(hu, 1)]

    f.append(PageBreak())
    f += ejercicio("3", "CAZA AL INTRUSO — en cada grupo hay una frase mal")
    f.append(P("Táchala y escríbela bien. Pista: mira las tres trampas.", "it"))
    grupos = [["a) Ayer fui al parque.", "b) Hice una tarta.", "c) Tení un examen.", "d) Estuve en casa."],
              ["a) Mi padre vio la tele.", "b) La película fué muy larga.", "c) Ella dijo que sí.", "d) Mi tía tuvo un bebé."],
              ["a) ¿Hiciste los deberes?", "b) ¿Viste a Marta?", "c) ¿Fuistes a la playa?", "d) ¿Tuviste frío?"],
              ["a) Yo dije «hola».", "b) Mi abuela hice paella.", "c) Nosotros fuimos en tren.", "d) Ellos estuvieron en Madrid."]]
    for i, g in enumerate(grupos, 1):
        f.append(P("<b>Grupo %d</b>" % i, "cellb"))
        f.append(P("<br/>".join(g)))
        f.append(P("La frase mala, bien escrita: " + "_" * 56, "line"))
        f.append(Spacer(1, 3))

    e4 = ejercicio("4", "EL CÓDIGO SECRETO — se corrige solo", SOL)
    e4.append(P("Elige la opción buena y apunta su letra. Si sale una palabra de verdad, lo tienes todo bien. "
                "<i>If the word makes no sense, one answer is wrong.</i>", "it"))
    cod = [("Ayer yo ______ al parque.", "fui = R", "fue = M"),
           ("Mi madre ______ una tarta.", "hice = O", "hizo = E"),
           ("¿Tú ______ la película?", "viste = B", "vistes = P"),
           ("Ayer nosotros ______ en casa.", "estamos = A", "estuvimos = E"),
           ("Él me ______ la verdad.", "dijo = L", "dició = T"),
           ("Ellos ______ un examen.", "tenieron = I", "tuvieron = D"),
           ("Yo ______ los deberes.", "hice = E", "hací = O"),
           ("Ella ______ a Marta en la calle.", "vió = N", "vio = S")]
    data = [[P("<b>#</b>"), P("<b>Frase</b>"), P("<b>A</b>"), P("<b>B</b>"), P("<b>Letra</b>")]]
    for i, (fr, a, b) in enumerate(cod, 1):
        data.append([P(str(i)), P(fr), P(a), P(b), P("")])
    e4.append(tabla(data, [9 * mm, 91 * mm, 29 * mm, 29 * mm, 18 * mm]))
    e4.append(Spacer(1, 6))
    e4.append(caja("LA PALABRA SECRETA", "&nbsp;&nbsp;".join(["___"] * 8) +
                   " &nbsp;&nbsp;&nbsp; <i>Ocho letras: así llama Mateo a estos seis verbos.</i>", SOL, SOLF))
    f.append(KeepTogether(e4))

    f.append(PageBreak())
    e5 = ejercicio("5", "DILO EN ESPAÑOL")
    e5.append(P("Ojo: <i>was</i> puede ser %s (ser) o %s (estar). <i>Did you…?</i> no lleva palabra extra en español." % (v("fue"), v("estuvo")), "it"))
    for i, x in enumerate(["I went to the beach.", "She did her homework.", "We had a test on Friday.",
                           "They were at home all day.", "I told the truth.", "Did you see the match?"], 1):
        e5.append(P("%d. <i>%s</i>" % (i, x)))
        e5.append(P("_" * 80, "line"))
    f.append(KeepTogether(e5))

    e6 = ejercicio("6", "MI FIN DE SEMANA — una frase con cada rebelde")
    e6.append(P("Escribe <b>seis frases verdaderas</b> sobre tu fin de semana, una con cada rebelde. Ninguna lleva tilde. "
                "<b>Tráelas a la clase 3</b>: las vamos a ordenar con <i>primero, luego, al final</i>."))
    for c, col, fs, _ in KON:
        e6.append(P('<font color="%s"><b>%s</b></font> &nbsp;' % (col, fs[0]) + "_" * 72, "line"))
    f.append(KeepTogether(e6))

    f.append(PageBreak())
    f.append(P("RETO DE VOZ — 30 segundos, sin leer el papel", "h2"))
    f.append(caja("GRÁBATE Y MÁNDAMELO ANTES DE LA CLASE 3",
                  "Cuenta tu fin de semana con <b>cuatro rebeldes</b> como mínimo, sin leer. Ejemplo: «El sábado fui al "
                  "cine con mi prima. La película fue muy divertida. Después tuve un partido…»<br/>"
                  "<i>Record yourself for 30 seconds: your weekend, at least four of the six verbs, without reading.</i>", SELVA, SOFT))
    cab = [P("<b>%s</b>" % c) for c in ["", "Lo hago solo/a", "Dudo un poco", "Necesito ayuda"]]
    sem = [cab]
    for fila in ["Sé los seis rebeldes en yo y él/ella", "No les pongo tilde", "No digo «hací» ni «tení»", "Cuento mi fin de semana sin leer"]:
        sem.append([P(fila), cbox(), cbox(), cbox()])
    f.append(KeepTogether([P("¿CÓMO HA IDO? — verde, amarillo o rojo", "h2"), tabla(sem, [88 * mm, 30 * mm, 30 * mm, 28 * mm]),
                           P("Lo que NO he entendido y quiero preguntar en clase:", "h2"), P("_" * 80, "line")]))

    f.append(PageBreak())
    f.append(P("PARA EL PROFE — la clave", "h2"))
    clave = [["1", "Sí: jugó, comió, hablé, escribió. · No: fue, hizo, tuve, vio."],
             ["2", "1 fui · 2 hizo · 3 viste · 4 estuvimos · 5 dije · 6 tuvieron · 7 fue · 8 dijo"],
             ["3", "G1 c) <b>Tuve</b> un examen. · G2 b) La película <b>fue</b> muy larga. · G3 c) ¿<b>Fuiste</b> a la playa? · "
                   "G4 b) Mi abuela <b>hizo</b> paella."],
             ["4", "fui-R · hizo-E · viste-B · estuvimos-E · dijo-L · tuvieron-D · hice-E · vio-S = <b>REBELDES</b>"],
             ["5", "1 Fui a la playa. · 2 Hizo los deberes. · 3 Tuvimos un examen el viernes. · 4 Estuvieron en casa todo el día. · "
                   "5 Dije la verdad. · 6 ¿Viste el partido?"],
             ["6", "Libre. Se corrige solo el rebelde (forma y tilde). Son el material de la clase 3: devuélveselas corregidas."]]
    data = [[P("<b>Ej.</b>"), P("<b>Respuestas</b>")]] + [[P(a, "cellb"), P(b)] for a, b in clave]
    f.append(tabla(data, [16 * mm, 160 * mm]))
    f.append(P("QUÉ CORREGIR Y QUÉ NO", "h2"))
    f.append(P("<b>Corrige:</b> el rebelde regularizado (hací), la tilde puesta en un rebelde (fué) y la persona equivocada (mi madre hice). "
               "<b>No corrijas</b> en el 6 las preposiciones, el vocabulario ni las tildes de otras palabras: si cinco de las seis "
               "frases tienen el rebelde bien, está aprobado."))
    f.append(P("TRES SEÑALES PARA LA CLASE 3", "h2"))
    diag = [[P("<b>Lo que ves</b>"), P("<b>Lo que significa y qué hacer</b>")],
            [P("Falla el 1 (tildes) pero acierta el 2"),
             P("Sabe las formas pero mezcla la regla de la tilde con la clase 1. Abre la clase 3 con la actividad 4 de la clase 2 (¿lleva tilde?), un minuto.")],
            [P("Escribe hice donde va hizo (o fui por fue)"),
             P("Es la persona, no el verbo. En la clase 3, los dados del reportero (actividad 5) obligan a usar él/ella: dale ahí más tiempo.")],
            [P("Ex. 6 con menos de seis frases o en presente"),
             P("No tiene material para la clase 3. Empieza escribiendo con él las frases que falten en 3 minutos.")]]
    f.append(tabla(diag, [58 * mm, 118 * mm]))

    d = Doc(path, "Lo que de verdad pasó · Contando mi semana 2/5 · Español A2")
    d.build(f)
    print("OK", path)


if __name__ == "__main__":
    import sys
    out = sys.argv[1] if len(sys.argv) > 1 else "."
    tarea(out + "/clase-preterito-irregular-lo-que-de-verdad-paso.pdf")
