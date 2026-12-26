#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Genera el material imprimible de la ruta «IB Spanish ab initio · del cero al oral».

    ib-abinitio-cinco-pasos.pdf      · la chuleta del oral, parte 1        · alumno
    ib-abinitio-verbos-presente.pdf  · -a / -an, con ejercicios y clave    · alumno
    ib-abinitio-cinco-temas.pdf      · los 5 temas y 100 palabras          · alumno
    ib-abinitio-registro.pdf         · registro de progreso de 12 sesiones · profesor

La hoja de ruta para la familia (ib-abinitio-hoja-de-ruta.pdf) no se genera aquí:
es un documento de una sola pieza y vive ya hecho en esta misma carpeta.

Uso:  python3 _generador-material-ib.py [carpeta_de_salida]
"""
import sys, os
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib import colors
from reportlab.lib.styles import ParagraphStyle
from reportlab.platypus import (BaseDocTemplate, PageTemplate, Frame, Paragraph,
                                Spacer, Table, TableStyle, PageBreak, KeepTogether)

# ── paleta (la misma familia que las tareas de la biblioteca) ────────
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
    "h1": ParagraphStyle("h1", fontName="Helvetica-Bold", fontSize=25, leading=27, textColor=DEEP),
    "sub": ParagraphStyle("sub", fontName="Helvetica", fontSize=10.5, leading=13.5, textColor=GREY, spaceAfter=12),
    "h2": ParagraphStyle("h2", fontName="Helvetica-Bold", fontSize=13, leading=15, textColor=AZUL,
                         spaceBefore=15, spaceAfter=6),
    "p": ParagraphStyle("p", fontName="Helvetica", fontSize=10, leading=13.5, textColor=DEEP, spaceAfter=5),
    "it": ParagraphStyle("it", fontName="Helvetica-Oblique", fontSize=9.2, leading=12, textColor=GREY, spaceAfter=4),
    "cell": ParagraphStyle("cell", fontName="Helvetica", fontSize=9.3, leading=11.8, textColor=DEEP),
    "cellb": ParagraphStyle("cellb", fontName="Helvetica-Bold", fontSize=9.6, leading=12, textColor=DEEP),
    "cellen": ParagraphStyle("cellen", fontName="Helvetica-Oblique", fontSize=8.8, leading=11, textColor=GREY),
    "line": ParagraphStyle("line", fontName="Helvetica", fontSize=10.5, leading=23, textColor=DEEP),
    "grande": ParagraphStyle("grande", fontName="Helvetica-Bold", fontSize=15, leading=19, textColor=DEEP),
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


def portada(titulo, sub):
    return [Paragraph(titulo, S["h1"]), Paragraph(sub, S["sub"])]


def caja(titulo, cuerpo, color=AZUL, fondo=AZUL_S):
    t = Table([[Paragraph(f"<b>{titulo}</b>", ParagraphStyle("ct", parent=S["cell"], fontName="Helvetica-Bold",
                                                            fontSize=10.5, textColor=color))],
               [Paragraph(cuerpo, S["cell"])]], colWidths=[176 * mm])
    t.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), fondo),
        ("LINEBEFORE", (0, 0), (0, -1), 3, color),
        ("LEFTPADDING", (0, 0), (-1, -1), 11), ("RIGHTPADDING", (0, 0), (-1, -1), 11),
        ("TOPPADDING", (0, 0), (-1, 0), 9), ("BOTTOMPADDING", (0, -1), (-1, -1), 9),
        ("TOPPADDING", (0, 1), (-1, 1), 2)]))
    return t


def tabla(data, widths, cabecera=True, zebra=True):
    t = Table(data, colWidths=widths, repeatRows=1 if cabecera else 0)
    st = [("VALIGN", (0, 0), (-1, -1), "TOP"),
          ("GRID", (0, 0), (-1, -1), .6, BORDE),
          ("LEFTPADDING", (0, 0), (-1, -1), 7), ("RIGHTPADDING", (0, 0), (-1, -1), 7),
          ("TOPPADDING", (0, 0), (-1, -1), 5.5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5.5)]
    if cabecera:
        st += [("BACKGROUND", (0, 0), (-1, 0), DEEP), ("TEXTCOLOR", (0, 0), (-1, 0), colors.white)]
    if zebra:
        for i in range(1 if cabecera else 0, len(data)):
            if i % 2 == (1 if cabecera else 0):
                st.append(("BACKGROUND", (0, i), (-1, i), ARENA))
    t.setStyle(TableStyle(st))
    return t


def th(txt):
    return Paragraph(f"<b>{txt}</b>", ParagraphStyle("th", parent=S["cell"], textColor=colors.white,
                                                     fontName="Helvetica-Bold"))


def renglones(n, ancho=176):
    """Líneas para escribir a mano."""
    filas = [[""] for _ in range(n)]
    t = Table(filas, colWidths=[ancho * mm], rowHeights=[9 * mm] * n)
    t.setStyle(TableStyle([("LINEBELOW", (0, 0), (-1, -1), .8, BORDE)]))
    return t


# ═════════════════════════════════════════════════════════════════════
# 1 · La chuleta del oral
# ═════════════════════════════════════════════════════════════════════
def cinco_pasos(path):
    d = Doc(path, "Los cinco pasos · parte 1 del oral")
    h = portada("Los cinco pasos del oral",
                "Parte 1 · Hablas tú solo 1 o 2 minutos sobre una imagen. "
                "Esta hoja se lleva a todas las clases y se mira antes de hablar. "
                "En el examen no se puede usar: para entonces ya la sabes de memoria.")

    pasos = [
        ("1", "Digo qué hay", "En la imagen hay…", "En la imagen hay una familia. Hay cuatro personas y una mesa."),
        ("2", "Digo qué hacen", "La chica… / Los chicos… <b>-a / -an</b>",
         "La abuela mira a su familia. Los chicos miran el móvil."),
        ("3", "Digo el tema", "Esta imagen es sobre el tema de… porque…",
         "Esta imagen es sobre el tema de Identidades, porque habla de la familia."),
        ("4", "Hablo de un país hispano", "En España… / En México… / En Colombia…",
         "En España, las familias comen juntas los domingos."),
        ("5", "Doy mi opinión", "Creo que… / Para mí… / En mi opinión…",
         "Creo que los móviles son un problema en la mesa."),
    ]
    filas = [[th("#"), th("Qué hago"), th("Cómo empiezo"), th("Ejemplo")]]
    for n, q, c, e in pasos:
        filas.append([Paragraph(f"<b>{n}</b>", S["cellb"]), Paragraph(q, S["cellb"]),
                      Paragraph(c, S["cell"]), Paragraph(e, S["cellen"])])
    h += [tabla(filas, [9 * mm, 32 * mm, 52 * mm, 83 * mm]), Spacer(1, 12)]

    h += [Paragraph("El salvavidas", S["h2"]),
          caja("Si no sé una palabra",
               "No la digo en inglés. Digo: <b>«No sé cómo se dice, pero es como…»</b> y la describo con "
               "palabras que sí sé. En el examen, describirla suma puntos; decirla en inglés los quita.",
               GRANA, GRANA_S), Spacer(1, 10)]

    h += [Paragraph("Palabras que sirven para cualquier imagen", S["h2"])]
    banco = [["un hombre · una mujer", "un chico · una chica", "un niño · una niña", "una familia"],
             ["a la izquierda", "a la derecha", "en el centro", "al fondo"],
             ["delante de", "detrás de", "encima de", "juntos"],
             ["habla · hablan", "mira · miran", "come · comen", "trabaja · trabajan"],
             ["lleva · llevan", "compra · compran", "juega · juegan", "escucha · escuchan"],
             ["contento · contenta", "triste", "cansado · cansada", "tranquilo · tranquila"]]
    filas = [[Paragraph(x, S["cell"]) for x in fila] for fila in banco]
    h += [tabla(filas, [44 * mm] * 4, cabecera=False), Spacer(1, 12)]

    h += [Paragraph("Antes de hablar, cuatro comprobaciones", S["h2"]),
          tabla([[Paragraph("[    ]", S["grande"]), Paragraph("Empiezo con <b>«En la imagen hay…»</b>", S["cell"])],
                 [Paragraph("[    ]", S["grande"]), Paragraph("Digo lo que hacen las personas con <b>-a / -an</b>", S["cell"])],
                 [Paragraph("[    ]", S["grande"]), Paragraph("Digo <b>el tema</b> y hablo de <b>un país hispano</b>", S["cell"])],
                 [Paragraph("[    ]", S["grande"]), Paragraph("<b>Cero inglés.</b> Si no sé una palabra, uso el salvavidas", S["cell"])]],
                [12 * mm, 164 * mm], cabecera=False, zebra=False)]

    h += [PageBreak(), Paragraph("Mis notas de 15 minutos", S["h1"]),
          Paragraph("En el examen tienes 15 minutos de preparación y puedes escribir notas breves. "
                    "Solo palabras sueltas: si escribes frases enteras, las lees y suena memorizado. "
                    "Usa esta hoja para practicar en casa con una foto de tu móvil.", S["sub"])]
    for n, q, c, e in pasos:
        h += [Paragraph(f"<b>{n} · {q}</b> — {c}", S["p"]), renglones(2), Spacer(1, 7)]
    h += [Spacer(1, 6), caja("Cuenta al terminar",
                             "Palabras en inglés que he dicho: ________ · Verbos en -a / -an: ________ · "
                             "Tiempo hablando: ________. Apunta los tres números cada vez que practiques: "
                             "esa es tu prueba de que mejoras.", VERDE, VERDE_S)]
    d.build(h)
    print("✓", path)


# ═════════════════════════════════════════════════════════════════════
# 2 · Los verbos -a / -an
# ═════════════════════════════════════════════════════════════════════
EJ = [("La abuela ___ a su familia.", "mirar", "mira"),
      ("Los chicos ___ el móvil.", "usar", "usan"),
      ("El padre ___ por teléfono.", "hablar", "habla"),
      ("La familia ___ sopa.", "comer", "come"),
      ("Los voluntarios ___ la playa.", "limpiar", "limpian"),
      ("La profesora ___ en la pizarra.", "escribir", "escribe"),
      ("Los alumnos ___ en clase.", "estudiar", "estudian"),
      ("La mujer ___ fruta en el mercado.", "comprar", "compra"),
      ("El niño ___ un vídeo.", "ver", "ve"),
      ("Mis amigos ___ al fútbol.", "jugar", "juegan"),
      ("La chica ___ agua.", "beber", "bebe"),
      ("Los turistas ___ fotos.", "hacer", "hacen"),
      ("El hombre ___ en el parque.", "correr", "corre"),
      ("Las chicas ___ música.", "escuchar", "escuchan"),
      ("El camarero ___ la comida.", "traer", "trae"),
      ("Los niños ___ en el jardín.", "jugar", "juegan"),
      ("La señora ___ el autobús.", "esperar", "espera"),
      ("Mis padres ___ en una oficina.", "trabajar", "trabajan"),
      ("El perro ___ en el sofá.", "dormir", "duerme"),
      ("Los estudiantes ___ el examen.", "terminar", "terminan")]


def verbos(path):
    d = Doc(path, "El motor del oral · -a / -an")
    h = portada("El motor del oral: -a / -an",
                "Para describir una imagen solo necesitas la tercera persona del presente. "
                "Una persona o varias. Nada más.")

    h += [caja("La regla entera, en dos líneas",
               "Una persona: <b>-a</b> (verbos en -ar) o <b>-e</b> (verbos en -er / -ir).<br/>"
               "Dos o más personas: <b>-an</b> (verbos en -ar) o <b>-en</b> (verbos en -er / -ir).<br/>"
               "<b>Nunca -o</b>: la -o es para <i>yo</i>, y en la imagen no estás tú.")]

    filas = [[th("Verbo"), th("Una persona"), th("Varias personas"), th("En la imagen")]]
    for inf, uno, varios, ej in [
            ("mirar", "mira", "miran", "La abuela <b>mira</b> a su familia."),
            ("hablar", "habla", "hablan", "Los chicos <b>hablan</b> juntos."),
            ("comer", "come", "comen", "La familia <b>come</b> en la mesa."),
            ("beber", "bebe", "beben", "Los niños <b>beben</b> agua."),
            ("escribir", "escribe", "escriben", "La profesora <b>escribe</b> en la pizarra."),
            ("vivir", "vive", "viven", "Ellos <b>viven</b> en la ciudad.")]:
        filas.append([Paragraph(inf, S["cellb"]), Paragraph(uno, S["cell"]),
                      Paragraph(varios, S["cell"]), Paragraph(ej, S["cellen"])])
    h += [Spacer(1, 12), tabla(filas, [30 * mm, 33 * mm, 33 * mm, 80 * mm])]

    h += [Paragraph("Tres trampas", S["h2"]),
          caja("Una palabra, aunque sean muchas personas",
               "<b>La familia come.</b> <b>La gente habla.</b> <b>El grupo trabaja.</b> "
               "Familia, gente y grupo son una sola palabra: verbo en singular.",
               NARANJA, NARANJA_S), Spacer(1, 7),
          caja("Dos personas con «y»",
               "<b>La abuela y el niño beben</b> agua. Si hay «y», casi siempre es -an / -en.",
               NARANJA, NARANJA_S), Spacer(1, 7),
          caja("Cuidado con la -o",
               "«La abuela <s>miro</s>» es lo que dice casi todo el mundo al empezar. "
               "La -o solo se usa cuando hablas de ti: <i>yo miro</i>.",
               GRANA, GRANA_S)]

    h += [PageBreak(), Paragraph("Veinte frases", S["h1"]),
          Paragraph("Escribe el verbo. Después di la frase entera en voz alta: "
                    "el oral no se aprueba escribiendo.", S["sub"])]
    filas = [[th("#"), th("Frase"), th("Verbo"), th("Escribe aquí")]]
    for i, (frase, inf, _) in enumerate(EJ, 1):
        filas.append([Paragraph(str(i), S["cell"]), Paragraph(frase, S["cell"]),
                      Paragraph(f"<i>{inf}</i>", S["cellen"]), Paragraph("", S["cell"])])
    h += [tabla(filas, [9 * mm, 92 * mm, 27 * mm, 48 * mm])]

    h += [Spacer(1, 14), Paragraph("Y ahora sin ayuda", S["h2"]),
          Paragraph("Mira una foto cualquiera de tu móvil y escribe cuatro frases con -a / -an.", S["p"]),
          renglones(4)]

    h += [PageBreak(), Paragraph("Clave", S["h1"]),
          Paragraph("Corrige tú primero. Lo que falles, dilo en voz alta tres veces.", S["sub"])]
    filas = [[th("#"), th("Solución"), th("#"), th("Solución")]]
    mitad = (len(EJ) + 1) // 2
    for i in range(mitad):
        a = f"{i+1}. {EJ[i][2]}"
        b = f"{i+1+mitad}. {EJ[i+mitad][2]}" if i + mitad < len(EJ) else ""
        filas.append([Paragraph(str(i + 1), S["cell"]), Paragraph(EJ[i][2], S["cellb"]),
                      Paragraph(str(i + 1 + mitad) if i + mitad < len(EJ) else "", S["cell"]),
                      Paragraph(EJ[i + mitad][2] if i + mitad < len(EJ) else "", S["cellb"])])
    h += [tabla(filas, [12 * mm, 76 * mm, 12 * mm, 76 * mm])]
    h += [Spacer(1, 12), caja("Si has fallado más de cinco",
                              "No es problema de memoria: es que estás traduciendo del inglés. "
                              "Vuelve a la tabla de la primera página y repite en voz alta las seis líneas "
                              "antes de intentarlo otra vez.", VERDE, VERDE_S)]
    d.build(h)
    print("✓", path)


# ═════════════════════════════════════════════════════════════════════
# 3 · Los cinco temas
# ═════════════════════════════════════════════════════════════════════
TEMAS = [
    ("Identidades", AZUL, AZUL_S,
     "Quién soy, mi familia, mi cuerpo, lo que como, cómo me siento.",
     ["la familia", "el padre / la madre", "el hermano / la hermana", "los abuelos",
      "el amigo / la amiga", "alto · bajo", "simpático · serio", "el desayuno",
      "la comida", "la cena", "la fruta", "la verdura", "sano · poco sano",
      "estar cansado", "estar contento", "el deporte", "la salud", "dormir bien",
      "me llamo", "tengo … años"],
     ["¿Cómo es tu familia?", "¿Qué comes normalmente?", "¿Qué haces para estar sano?"]),
    ("Experiencias", VERDE, VERDE_S,
     "Mi día, mi tiempo libre, las vacaciones, las fiestas.",
     ["me levanto", "voy al colegio", "el fin de semana", "el tiempo libre",
      "la película", "la música", "el viaje", "las vacaciones", "la playa",
      "la montaña", "el hotel", "el avión", "la fiesta", "el cumpleaños",
      "la Navidad", "bailar", "visitar", "el año pasado", "fui a", "me gustó"],
     ["¿Qué haces los fines de semana?", "¿Dónde fuiste de vacaciones?",
      "¿Cuál es tu fiesta favorita?"]),
    ("Ingenio humano", NARANJA, NARANJA_S,
     "El transporte, la tecnología, los medios, el entretenimiento.",
     ["el móvil", "el ordenador", "internet", "las redes sociales", "la aplicación",
      "el mensaje", "la pantalla", "el vídeo", "la serie", "la televisión",
      "el autobús", "el metro", "el tren", "la bicicleta", "el coche",
      "el invento", "útil · peligroso", "conectar", "descargar", "compartir"],
     ["¿Para qué usas el móvil?", "¿Cómo vas al colegio?",
      "¿Es bueno pasar mucho tiempo con el móvil?"]),
    ("Organización social", GRANA, GRANA_S,
     "Mi barrio, el colegio, el trabajo, los problemas sociales.",
     ["el barrio", "la ciudad", "el pueblo", "la tienda", "el mercado",
      "el colegio", "la clase", "la asignatura", "el profesor", "el examen",
      "el uniforme", "los deberes", "el trabajo", "la oficina", "el médico",
      "el dinero", "ayudar", "el voluntario", "la regla", "prohibido"],
     ["¿Cómo es tu colegio?", "¿Qué hay en tu barrio?",
      "¿Qué trabajo te gustaría hacer?"]),
    ("Compartir el planeta", colors.HexColor("#1F7A8C"), colors.HexColor("#E3F1F4"),
     "El clima, el medio ambiente, los problemas del mundo.",
     ["el medio ambiente", "el clima", "el calor", "el frío", "la lluvia",
      "la playa", "el mar", "el bosque", "la basura", "el plástico",
      "reciclar", "contaminar", "limpiar", "ahorrar agua", "la energía",
      "los animales", "la naturaleza", "el problema", "la solución", "cuidar"],
     ["¿Reciclas en casa?", "¿Qué problema del planeta te preocupa?",
      "¿Qué haces tú por el medio ambiente?"]),
]


def temas(path):
    d = Doc(path, "Los cinco temas · 100 palabras")
    h = portada("Los cinco temas y las palabras que necesitas",
                "Tu examen entero —el oral, la lectura, la comprensión auditiva y los dos textos— "
                "sale de estos cinco temas. Veinte palabras por tema son suficientes para aprobar. "
                "Marca con una cruz las que ya sabes decir sin pensar.")

    for i, (nombre, color, fondo, desc, palabras, preguntas) in enumerate(TEMAS):
        bloque = [Paragraph(f"<b>{i+1} · {nombre}</b>",
                            ParagraphStyle("tt", parent=S["h2"], textColor=color)),
                  Paragraph(desc, S["it"])]
        filas = []
        for k in range(0, 20, 4):
            filas.append([Paragraph(f"[   ] {p}", S["cell"]) for p in palabras[k:k + 4]])
        t = Table(filas, colWidths=[44 * mm] * 4)
        t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"),
                               ("BACKGROUND", (0, 0), (-1, -1), fondo),
                               ("LINEBEFORE", (0, 0), (0, -1), 3, color),
                               ("LEFTPADDING", (0, 0), (-1, -1), 8), ("RIGHTPADDING", (0, 0), (-1, -1), 6),
                               ("TOPPADDING", (0, 0), (-1, -1), 5), ("BOTTOMPADDING", (0, 0), (-1, -1), 5)]))
        bloque.append(t)
        bloque.append(Spacer(1, 5))
        bloque.append(Paragraph("<b>Tres preguntas que te van a hacer:</b> " + " · ".join(preguntas), S["cellen"]))
        bloque.append(Spacer(1, 12))
        h.append(KeepTogether(bloque))
        if i == 2:
            h.append(PageBreak())

    h += [caja("Cómo se estudia esta hoja",
               "Un tema por semana. Lunes: tacha las que ya sabes. Miércoles: di en voz alta una frase "
               "con cinco de las que no sabías. Viernes: contesta las tres preguntas del tema grabándote "
               "un minuto. No sirve leerla: el examen es hablando.", VERDE, VERDE_S)]
    d.build(h)
    print("✓", path)


# ═════════════════════════════════════════════════════════════════════
# 4 · Registro de progreso (profesor)
# ═════════════════════════════════════════════════════════════════════
def registro(path):
    d = Doc(path, "Registro de progreso · IB ab initio")
    h = portada("Registro de progreso",
                "Una hoja por alumno, doce sesiones. Se rellena en los dos últimos minutos de cada clase, "
                "delante del alumno. Sirve para tres cosas: decidir la sesión siguiente, enseñar el progreso "
                "a la familia y no repetir lo que ya funciona.")

    h += [caja("Cómo se cuenta",
               "<b>Inglés:</b> palabras en inglés durante los 2 minutos de oral. <b>Verbos:</b> verbos en "
               "-a / -an usados bien. <b>Seg.:</b> segundos hablando seguidos sin ayuda. "
               "<b>Tarea:</b> ¿mandó la nota de voz? Se cuenta siempre en el mismo momento de la clase: "
               "si no, los números no se pueden comparar.")]

    filas = [[th("Sesión"), th("Fecha"), th("Qué trabajamos"), th("Inglés"), th("Verbos"),
              th("Seg."), th("Tarea"), th("Siguiente paso")]]
    for i in range(1, 13):
        filas.append([Paragraph(str(i), S["cellb"]), Paragraph("", S["cell"]), Paragraph("", S["cell"]),
                      Paragraph("", S["cell"]), Paragraph("", S["cell"]), Paragraph("", S["cell"]),
                      Paragraph("[   ]", S["cell"]), Paragraph("", S["cell"])])
    t = Table(filas, colWidths=[15 * mm, 20 * mm, 41 * mm, 15 * mm, 18 * mm, 13 * mm, 13 * mm, 41 * mm],
              rowHeights=[9 * mm] + [12 * mm] * 12, repeatRows=1)
    t.setStyle(TableStyle([("VALIGN", (0, 0), (-1, -1), "TOP"),
                           ("GRID", (0, 0), (-1, -1), .6, BORDE),
                           ("BACKGROUND", (0, 0), (-1, 0), DEEP),
                           ("LEFTPADDING", (0, 0), (-1, -1), 6), ("TOPPADDING", (0, 0), (-1, -1), 5)]))
    h += [Spacer(1, 12), t]

    h += [Paragraph("Los cuatro puntos de control", S["h2"])]
    filas = [[th("Cuándo"), th("Qué tiene que estar pasando"), th("Si no pasa")]]
    for a, b, c in [
        ("Sesión 3", "Habla un minuto de una imagen nueva con 0 o 1 palabras en inglés.",
         "Dos sesiones más de parte 1 antes de pasar a las preguntas."),
        ("Sesión 6", "Contesta cinco preguntas seguidas con dos frases cada una.",
         "Repetir el bloque de preguntas con las mismas imágenes ya conocidas."),
        ("Sesión 9", "Simulacro completo grabado, mejor que el anterior en inglés y en segundos.",
         "Bajar el listón: partes 1 y 2 solamente, y la 3 con preguntas avisadas."),
        ("Sesión 12", "Llega al oral sabiendo exactamente qué va a pasar en los diez minutos.",
         "Dos simulacros seguidos en la última semana, sin material nuevo."),
    ]:
        filas.append([Paragraph(a, S["cellb"]), Paragraph(b, S["cell"]), Paragraph(c, S["cellen"])])
    h += [tabla(filas, [22 * mm, 84 * mm, 70 * mm])]

    h += [Spacer(1, 12), caja("Lo que no se corrige en esta ruta",
                              "Tildes, género, ser/estar y los irregulares no se corrigen hasta la sesión 8. "
                              "En A1 cada corrección extra resta minutos de habla, y el oral se aprueba hablando. "
                              "Se corrigen solo dos cosas: el verbo en -a / -an y las palabras en inglés.",
                              GRANA, GRANA_S)]
    d.build(h)
    print("✓", path)


if __name__ == "__main__":
    out = sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__))
    os.makedirs(out, exist_ok=True)
    cinco_pasos(os.path.join(out, "ib-abinitio-cinco-pasos.pdf"))
    verbos(os.path.join(out, "ib-abinitio-verbos-presente.pdf"))
    temas(os.path.join(out, "ib-abinitio-cinco-temas.pdf"))
    registro(os.path.join(out, "ib-abinitio-registro.pdf"))
    print("\nListo. Cuatro PDF en", out)
