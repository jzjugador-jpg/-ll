#!/usr/bin/env python3
"""
indexar.py — Lee el bloque <!--META ...--> de cada clase en clases/
y regenera index.html con buscador y filtros.

Uso:  python3 indexar.py
"""
import os, re, json, html

CARPETA = "clases"
CARPETA_TAREAS = "tareas"
SALIDA = "index.html"

def leer_meta(ruta):
    with open(ruta, encoding="utf-8", errors="replace") as f:
        cabeza = f.read(4000)
    m = re.search(r"<!--META\s*(.*?)-->", cabeza, re.S)
    if not m:
        return None
    datos = {}
    for linea in m.group(1).strip().split("\n"):
        if ":" in linea:
            k, v = linea.split(":", 1)
            datos[k.strip()] = v.strip()
    return datos

PLANTILLA = """Prepara una clase web interactiva de {duracion} minutos sobre {tema} en espanol, para un alumno de {edad} anos, nivel {nivel}. Entregamela como UN SOLO archivo .html autocontenido.

ESTRUCTURA
Pantalla de inicio con un MENU de actividades donde el alumno elige. Cada tarjeta con emoji, titulo de dos o tres palabras, una linea de que se hace y los minutos. De 6 a 9 actividades que sumen {duracion} minutos. Cada actividad se explica sola y se puede jugar suelta.
{personaje_txt}
REGLA MAS IMPORTANTE: la dificultad va en el JUEGO, nunca en el idioma.
- Sube la dificultad con: cronometro mas corto, mas cartas que recordar, competir contra el profe, rachas.
- Nunca con: frases mas largas, preguntas que hay que deducir o comparar, vocabulario nuevo dentro del enunciado.
- Cada orden en pantalla: TRES O CUATRO PALABRAS, siempre la misma dentro de una actividad. Ejemplos buenos: "Toca y repite", "Encuentra las parejas", "Cada uno a su casa", "Que palabra falta". El alumno debe entender la tarea sin traducir.
- Las tareas validas son identificar, emparejar, ordenar y completar. Nunca razonar sobre la lengua.
- UN SOLO sistema nuevo por clase: estrellas y certificado siempre, y como mucho un extra (por ejemplo un cronometro). No mezcles escudos, pistas, niveles y reloj a la vez.

MECANICAS: usa 3 o 4 de estas y no repitas las de la clase anterior: {mecanicas}. Puedes inventar otras si cumplen la regla de arriba.

EL CONTENIDO SE MUESTRA CON SU REFERENTE REAL. Si ensenas la familia, en pantalla hay personas, no animales disfrazados. El personaje de la serie acompana; no sustituye al vocabulario.

MODO PROFE (obligatorio): boton que muestra u oculta notas amarillas para el profesor, una por actividad, cada una con un GUION LITERAL entrecomillado para decir tal cual y un CRITERIO DE DECISION concreto ("si falla dos veces, salta a la actividad 5"). Anade tambien una tarjeta "Plan de clase" en el menu.

TAMANOS (no negociable, se juega compartiendo pantalla)
- Emoji en carta: clamp(56px,13vw,110px) · Emoji protagonista: clamp(80px,20vw,150px)
- La orden: clamp(28px,6vw,48px) · Texto de cartas: clamp(19px,3vw,26px)
- Botones: clamp(20px,3.2vw,28px) con padding 16px 40px · Bordes de 6-8px, esquinas 26-30px

COLOR: siete u ocho colores vivos y saturados. Cada palabra del vocabulario con su color fijo en todas las actividades. Tarjetas del menu cada una de un color. Fondo con varios degradados, nunca liso.
Tipografias Google Fonts: Baloo 2 + Nunito (hasta 9 anos) o Fredoka + Nunito + Space Mono (10-13).

FUNCIONES FIJAS: contador de estrellas; CERTIFICADO final con marco doble, nombre en grande, las palabras aprendidas cada una con su emoji y su color, el deber escrito y boton de imprimir; boton de apoyo en la lengua materna; boton de audio con speechSynthesis en espanol; boton para volver al menu desde cualquier actividad; campo para escribir el nombre del alumno al empezar.

TECNICO: un solo .html con CSS y JS dentro, JavaScript puro sin frameworks. NUNCA localStorage ni sessionStorage: todo el estado en memoria. Responsive, prefers-reduced-motion, foco visible al tabular.

Todas las frases de ejemplo tienen que salir del mundo del alumno: [ESCRIBE AQUI 3-5 COSAS QUE LE GUSTAN]."""


def construir_prompt(m):
    p = ""
    if m.get("personaje", "ninguno") != "ninguno":
        p = ("\nUN PERSONAJE HABLA: " + m["personaje"] +
             ", con cara y frases cortas en primera persona. No narra el sistema, habla alguien.\n")
    return PLANTILLA.format(
        duracion=m.get("duracion", "50"), tema=m.get("tema", ""),
        edad=m.get("edad", ""), nivel=m.get("nivel", ""),
        mecanicas=m.get("mecanicas", ""), personaje_txt=p)


RUTAS_JSON = "rutas.json"
SALIDA_RUTAS = "rutas.html"

SALIDA_CSS = "estilo.css"

CSS_SITIO = """/* Biblioteca de clases web · hoja de estilo única del sitio */
*{margin:0;padding:0;box-sizing:border-box}
:root{
  --tinta:#1D1D1F; --gris:#6E6E73; --gris2:#86868B; --linea:#E5E5EA;
  --fondo:#FFFFFF; --fondo2:#F5F5F7; --oro:#B8891A; --verde:#30A46C; --azul:#0071E3;
}
html{scroll-behavior:smooth}
body{font-family:'Inter',-apple-system,BlinkMacSystemFont,sans-serif;background:var(--fondo);
  color:var(--tinta);line-height:1.47;-webkit-font-smoothing:antialiased;letter-spacing:-.01em}
.wrap{max-width:1000px;margin:0 auto;padding:0 24px}
a{color:inherit}
button{font-family:inherit;cursor:pointer;border:none}
:focus-visible{outline:2px solid var(--azul);outline-offset:3px;border-radius:6px}

/* ── barra superior común ── */
.top{position:sticky;top:0;z-index:30;background:rgba(255,255,255,.82);
  backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid var(--linea)}
.top .wrap{display:flex;align-items:center;gap:26px;height:52px}
.top .marca{font-size:15px;font-weight:600;margin-right:auto;text-decoration:none}
.top nav{display:flex;gap:24px}
.top nav a{font-size:14px;color:var(--gris);text-decoration:none;font-weight:500}
.top nav a:hover{color:var(--tinta)}
.top nav a[aria-current="page"]{color:var(--tinta);font-weight:600}

/* ── hero común ── */
.hero{padding:88px 0 64px;text-align:center}
.hero h1{font-size:clamp(38px,7vw,76px);font-weight:700;letter-spacing:-.035em;line-height:1.05}
.hero p{font-size:clamp(17px,2.3vw,22px);color:var(--gris);max-width:660px;margin:20px auto 0}
.stats{display:flex;gap:44px;justify-content:center;flex-wrap:wrap;margin-top:44px}
.stat b{display:block;font-size:clamp(30px,5vw,44px);font-weight:600;letter-spacing:-.03em}
.stat span{font-size:13px;color:var(--gris2);text-transform:uppercase;letter-spacing:.06em;font-weight:500}

/* ── tira de rutas dentro del catálogo ── */
.rutas-tira{background:var(--fondo2);border-radius:24px;padding:38px 34px;margin-bottom:56px}
.rutas-tira .cab{display:flex;align-items:baseline;justify-content:space-between;gap:16px;flex-wrap:wrap;margin-bottom:8px}
.rutas-tira h2{font-size:27px;font-weight:600;letter-spacing:-.025em}
.rutas-tira .cab a{font-size:15px;color:var(--azul);text-decoration:none;font-weight:500}
.rutas-tira > p{font-size:16px;color:var(--gris);max-width:64ch;margin-bottom:24px}
.rt-lista{display:grid;grid-template-columns:repeat(auto-fill,minmax(232px,1fr));gap:12px}
.rt{background:#fff;border-radius:16px;padding:18px;text-decoration:none;display:block;transition:transform .18s}
.rt:hover{transform:translateY(-2px)}
.rt .em{font-size:26px;line-height:1}
.rt h4{font-size:16.5px;font-weight:600;margin:9px 0 3px;letter-spacing:-.015em}
.rt .d{font-size:13.5px;color:var(--gris)}
.rt .med{display:inline-block;margin-top:9px;background:var(--tinta);color:#fff;border-radius:999px;
  padding:3px 10px;font-size:11.5px;font-weight:600}

/* ── buscador y filtros ── */
.barra{position:sticky;top:52px;z-index:20;background:rgba(255,255,255,.9);
  backdrop-filter:saturate(180%) blur(20px);border-bottom:1px solid var(--linea);padding:14px 0;margin-bottom:34px}
#buscar{width:100%;background:var(--fondo2);border:none;border-radius:12px;padding:12px 16px;
  font-family:inherit;font-size:16px;color:var(--tinta)}
#buscar::placeholder{color:var(--gris2)}
.filtros{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:11px}
.et{font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--gris2);font-weight:600}
.grupo{display:flex;gap:6px;flex-wrap:wrap}
.f{background:var(--fondo2);color:var(--gris);border-radius:999px;padding:6px 14px;font-size:13.5px;font-weight:500}
.f:hover{color:var(--tinta)}
.f.on{background:var(--tinta);color:#fff}

/* ── tarjetas de clase ── */
.rej{display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:16px;padding-bottom:80px}
.card{background:var(--fondo2);border-radius:20px;padding:24px;display:flex;flex-direction:column}
.card .cab{display:flex;gap:10px;align-items:flex-start;margin-bottom:6px}
.card h3{font-size:19.5px;font-weight:600;letter-spacing:-.02em;line-height:1.22;margin-right:auto}
.niv{flex:none;background:#fff;border-radius:999px;padding:4px 11px;font-size:12px;font-weight:600;color:var(--gris)}
.tema{font-size:14.5px;color:var(--gris);margin-bottom:10px}
.obj{font-size:15px;color:#3A3A3C;margin-bottom:14px}
.meta{display:flex;gap:7px;flex-wrap:wrap;margin-bottom:18px}
.tag{background:#fff;border-radius:999px;padding:5px 12px;font-size:12.5px;color:var(--gris);font-weight:500}
.tag.serie{color:var(--oro)}
.tag.pdf{color:var(--verde)}
.acciones{display:flex;gap:8px;flex-wrap:wrap;margin-top:auto}
.babrir{background:var(--tinta);color:#fff;border-radius:999px;padding:9px 20px;font-size:14.5px;
  font-weight:500;text-decoration:none;transition:opacity .2s}
.babrir:hover{opacity:.82}
.bprompt{background:#fff;color:var(--tinta);border-radius:999px;padding:9px 20px;font-size:14.5px;font-weight:500}
.btarea{display:inline-block;margin-top:11px;font-size:13.5px;color:var(--azul);text-decoration:none;font-weight:500}
.vacio{grid-column:1/-1;text-align:center;color:var(--gris);padding:60px 0;font-size:17px}

/* ── modal del prompt ── */
#modal{display:none;position:fixed;inset:0;background:rgba(0,0,0,.42);z-index:60;padding:24px;
  align-items:center;justify-content:center;backdrop-filter:blur(6px)}
#modal.on{display:flex}
.mcaja{background:#fff;border-radius:22px;padding:30px;max-width:760px;width:100%;max-height:86vh;
  display:flex;flex-direction:column}
.mcaja h3{font-size:23px;font-weight:600;letter-spacing:-.02em}
.mcaja .sub{font-size:15px;color:var(--gris);margin:8px 0 16px}
#mtexto{flex:1;min-height:280px;background:var(--fondo2);border:none;border-radius:14px;padding:16px;
  font-family:ui-monospace,SFMono-Regular,Menlo,monospace;font-size:13px;line-height:1.6;resize:none;color:var(--tinta)}
.mfila{display:flex;gap:8px;margin-top:16px}
.mb{background:var(--tinta);color:#fff;border-radius:999px;padding:10px 22px;font-size:14.5px;font-weight:500}
.mb.sec{background:var(--fondo2);color:var(--tinta)}

/* ── una ruta (rutas.html) ── */
.como{background:var(--fondo2);border-radius:24px;padding:42px 38px;margin-bottom:92px}
.como h2{font-size:26px;font-weight:600;letter-spacing:-.02em;margin-bottom:22px}
.como .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:26px}
.como h4{font-size:16px;font-weight:600;margin-bottom:5px}
.como p{font-size:15px;color:var(--gris)}
.ruta{padding:0 0 104px;scroll-margin-top:70px}
.ruta .cabecera{text-align:center;padding-bottom:42px}
.ruta .emoji{font-size:52px;line-height:1;display:block;margin-bottom:16px}
.ruta h2{font-size:clamp(30px,5.2vw,54px);font-weight:700;letter-spacing:-.03em;line-height:1.05}
.ruta .objetivo{font-size:clamp(16.5px,2vw,20px);color:var(--gris);max-width:660px;margin:16px auto 0}
.sello{display:inline-flex;align-items:center;gap:7px;background:var(--tinta);color:#fff;border-radius:999px;
  padding:6px 15px;font-size:12.5px;font-weight:600;margin-bottom:16px}
.ruta .meta{justify-content:center;margin-top:20px}
.ruta .meta span{background:var(--fondo2);padding:7px 15px;font-size:13.5px}
.ee{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:52px}
.ee div{background:var(--fondo2);border-radius:18px;padding:22px 24px}
.ee b{display:block;font-size:12px;text-transform:uppercase;letter-spacing:.06em;color:var(--gris);margin-bottom:7px;font-weight:600}
.ee p{font-size:16px}
.paso{display:grid;grid-template-columns:60px 1fr;gap:20px;padding:28px 0;border-top:1px solid var(--linea)}
.paso .n{font-size:32px;font-weight:600;color:#C7C7CC;letter-spacing:-.03em;line-height:1}
.paso h3{font-size:20.5px;font-weight:600;letter-spacing:-.015em}
.paso .datos{font-size:13.5px;color:var(--gris);margin-top:3px}
.paso .porque{font-size:16.5px;color:#3A3A3C;margin-top:12px;max-width:62ch}
.crit{display:block;font-size:15px;color:var(--gris);margin-top:12px;padding-left:15px;border-left:2px solid var(--linea)}
.crit b{color:var(--tinta);font-weight:600}
.links{margin-top:16px;display:flex;gap:8px;flex-wrap:wrap}
.links a{font-size:14.5px;font-weight:500;text-decoration:none;background:var(--tinta);color:#fff;
  border-radius:999px;padding:9px 20px;transition:opacity .2s}
.links a:hover{opacity:.82}
.links a.pdf{background:var(--fondo2);color:var(--tinta)}
.paso.falta .n{color:#E5E5EA}
.paso.falta h3{color:var(--gris)}
.pend{font-size:12px;font-weight:600;text-transform:uppercase;letter-spacing:.06em;color:var(--oro);margin-top:3px}
.paso.eval{background:var(--fondo2);border-radius:22px;padding:28px 26px;border-top:none;margin-top:18px}
.paso.eval .n{color:var(--oro)}
.certi{background:var(--tinta);color:#fff;border-radius:24px;padding:46px 38px;margin-top:32px;text-align:center}
.certi .med{font-size:42px;line-height:1;display:block;margin-bottom:14px}
.certi h3{font-size:clamp(23px,3.2vw,33px);font-weight:600;letter-spacing:-.025em}
.certi .umbral{font-size:16px;color:#A1A1A6;margin:14px auto 0;max-width:520px}
.certi ul{list-style:none;margin:32px auto 0;max-width:560px;text-align:left}
.certi li{font-size:17px;padding:14px 0;border-top:1px solid rgba(255,255,255,.14);display:flex;gap:13px}
.certi li:first-child{border-top:none}
.certi li i{font-style:normal;color:#30D158;flex:none}

footer{border-top:1px solid var(--linea);padding:34px 0 60px;font-size:14px;color:var(--gris)}

@media(max-width:700px){
  .ee{grid-template-columns:1fr}
  .paso,.paso.eval{grid-template-columns:1fr;gap:8px}
  .paso .n{font-size:24px}
  .hero{padding:56px 0 42px}
  .stats{gap:28px}
  .como,.rutas-tira{padding:28px 22px}
  .top nav{gap:16px}
}

/* ── ventana del prompt ── */
#modal{position:fixed;inset:0;z-index:60;display:none;align-items:center;justify-content:center;
  padding:24px;background:rgba(0,0,0,.45);backdrop-filter:blur(6px)}
#modal.on{display:flex}
.mcaja{background:#fff;border-radius:22px;padding:28px;width:100%;max-width:760px;
  max-height:82vh;display:flex;flex-direction:column;box-shadow:0 24px 60px rgba(0,0,0,.28)}
.mcaja h3{font-size:22px;font-weight:600;letter-spacing:-.02em;margin-bottom:4px}
.mcaja .sub{font-size:14.5px;color:var(--gris);margin-bottom:16px;max-width:60ch}
.mcaja textarea{flex:1;min-height:280px;resize:none;width:100%;border:1px solid var(--linea);
  border-radius:14px;padding:16px;font-family:ui-monospace,SFMono-Regular,Menlo,monospace;
  font-size:13.5px;line-height:1.6;color:#3A3A3C;background:var(--fondo2)}
.mfila{display:flex;gap:10px;justify-content:flex-end;margin-top:16px}
.mb{font-family:inherit;font-size:15px;font-weight:500;border:none;cursor:pointer;
  border-radius:999px;padding:10px 22px;background:var(--tinta);color:#fff}
.mb:hover{opacity:.85}
.mb.sec{background:var(--fondo2);color:var(--tinta)}
@media(max-width:640px){.mcaja{padding:20px}.mcaja textarea{min-height:220px}}
"""


def bloque_rutas(clases):
    """Genera rutas.html a partir de rutas.json."""
    if not os.path.exists(RUTAS_JSON):
        return
    rutas = json.load(open(RUTAS_JSON, encoding="utf-8"))
    porarchivo = {c["archivo"]: c for c in clases}
    partes = []
    for r in rutas:
        n = 0
        pasos = []
        for ss in r.get("sesiones", []):
            n += 1
            c = porarchivo.get(ss["archivo"])
            if not c:
                print(f"  ⚠️  ruta '{r['id']}' apunta a {ss['archivo']} y no existe")
                continue
            es_eval = c.get("tipo", "clase") == "evaluacion"
            links = f'<a href="{c["archivo"]}">Abrir</a>'
            if c.get("tarea"):
                links += f'<a class="pdf" href="{c["tarea"]}">Tarea PDF</a>'
            pasos.append(
                f'<div class="paso{" eval" if es_eval else ""}">'
                f'<div class="n">{"🏅" if es_eval else n}</div><div>'
                f'<h3>{html.escape(c.get("titulo",""))}</h3>'
                f'<div class="datos">{html.escape(c.get("nivel",""))} · '
                f'{html.escape(c.get("edad",""))} años · {c.get("duracion","")} min</div>'
                f'<p class="porque">{html.escape(ss.get("porque",""))}</p>'
                f'<span class="crit"><b>Pasa a la siguiente cuando:</b> '
                f'{html.escape(ss.get("salida",""))}</span>'
                f'<div class="links">{links}</div></div></div>')
        for h in r.get("huecos", []):
            n += 1
            pasos.append(
                f'<div class="paso falta"><div class="n">{n}</div><div>'
                f'<h3>{html.escape(h.get("titulo",""))}</h3>'
                f'<div class="pend">Pendiente de crear</div>'
                f'<div class="datos">{html.escape(h.get("nivel",""))} · '
                f'{html.escape(h.get("edad",""))} años</div>'
                f'<p class="porque">{html.escape(h.get("porque",""))}</p>'
                f'<span class="crit"><b>Tema:</b> {html.escape(h.get("tema",""))}</span>'
                f'</div></div>')

        certi = ""
        if r.get("certifica"):
            puntos = "".join(f'<li><i>✓</i><span>{html.escape(x)}</span></li>'
                             for x in r.get("puede", []))
            certi = (
                '<div class="certi"><span class="med">🏅</span>'
                '<h3>Esta ruta da certificado</h3>'
                f'<p class="umbral">{html.escape(r.get("umbral",""))} '
                'El certificado no lleva nota: enumera lo que el alumno sabe hacer.</p>'
                f'<ul>{puntos}</ul></div>')

        sello = '<div class="sello">🏅 Con certificado</div>' if r.get("certifica") else ''
        partes.append(
            f'<section class="ruta" id="{r.get("id","")}">'
            f'<div class="cabecera"><span class="emoji">{r.get("emoji","")}</span>'
            f'{sello}<h2>{html.escape(r["titulo"])}</h2>'
            f'<p class="objetivo">{html.escape(r.get("objetivo",""))}</p>'
            f'<div class="meta"><span>{html.escape(r.get("para",""))}</span>'
            f'<span>{html.escape(r.get("nivel",""))}</span>'
            f'<span>{html.escape(r.get("sesiones_txt",""))}</span></div></div>'
            f'<div class="ee"><div><b>Por dónde se entra</b>'
            f'<p>{html.escape(r.get("entrada",""))}</p></div>'
            f'<div><b>Cuándo está terminada</b>'
            f'<p>{html.escape(r.get("salida",""))}</p></div></div>'
            + "".join(pasos) + certi + '</section>')

    doc = f"""<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rutas · Biblioteca de clases web</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="estilo.css">
</head>
<body>

<div class="top"><div class="wrap">
  <a class="marca" href="index.html">Biblioteca de clases web</a>
  <nav><a href="index.html">Clases</a><a href="rutas.html" aria-current="page">Rutas</a></nav>
</div></div>

<div class="wrap">
  <div class="hero">
    <h1>Un orden, no una lista.</h1>
    <p>Una ruta son varias clases que se apoyan unas en otras. Cada una da por sabida la anterior y dice cuándo el alumno puede pasar a la siguiente. Algunas terminan en evaluación y certificado.</p>
  </div>

  <div class="como">
    <h2>Cómo se usa</h2>
    <div class="grid">
      <div><h4>Léela entera antes de empezar</h4><p>Lo que importa es a dónde va, no qué toca hoy.</p></div>
      <div><h4>El criterio de paso manda</h4><p>Si no lo cumple, se repite la sesión. Avanzar sin base cuesta más caro que repetir.</p></div>
      <div><h4>Se puede entrar por la mitad</h4><p>Mira los criterios hacia atrás: el primero que no cumpla es su punto de entrada.</p></div>
      <div><h4>Lo gris no existe todavía</h4><p>Son los huecos por crear, con nivel, edad y tema ya decididos.</p></div>
    </div>
  </div>

{"".join(partes)}
</div>

<footer><div class="wrap">Cada clase trae el prompt con el que se hizo. ¿Quieres añadir la tuya o mejorar una? Escríbeme.</div></footer>

</body>
</html>"""
    with open(SALIDA_RUTAS, "w", encoding="utf-8") as f:
        f.write(doc)
    usadas = sum(len(r.get("sesiones", [])) for r in rutas)
    faltan = sum(len(r.get("huecos", [])) for r in rutas)
    print(f"✅ {SALIDA_RUTAS} regenerado · {len(rutas)} rutas · {usadas} sesiones · {faltan} por crear")


def main():
    clases = []
    for nombre in sorted(os.listdir(CARPETA)):
        if not nombre.endswith(".html"):
            continue
        meta = leer_meta(os.path.join(CARPETA, nombre))
        if not meta:
            print(f"  ⚠️  sin META: {nombre}")
            continue
        meta["archivo"] = f"{CARPETA}/{nombre}"

        # La tarea en PDF se detecta sola: tareas/<mismo-nombre>.pdf
        pdf = os.path.join(CARPETA_TAREAS, nombre[:-5] + ".pdf")
        if os.path.exists(pdf):
            meta["tarea"] = pdf.replace(os.sep, "/")
            meta["tarea_pdf"] = "si"
        elif meta.get("tarea_pdf") == "si":
            print(f"  ⚠️  dice tarea_pdf: si pero falta {pdf}")
            meta["tarea_pdf"] = "no"
        meta["prompt"] = construir_prompt(meta)
        clases.append(meta)

    con_tarea = sum(1 for c in clases if c.get("tarea"))
    print(f"\n✅ {len(clases)} clases indexadas · {con_tarea} con tarea PDF")

    with open(SALIDA_CSS, "w", encoding="utf-8") as f:
        f.write(CSS_SITIO)
    print(f"✅ {SALIDA_CSS} regenerado")

    resumen = []
    if os.path.exists(RUTAS_JSON):
        for r in json.load(open(RUTAS_JSON, encoding="utf-8")):
            resumen.append({
                "id": r.get("id", ""), "titulo": r.get("titulo", ""),
                "emoji": r.get("emoji", ""), "para": r.get("para", ""),
                "nivel": r.get("nivel", ""), "sesiones_txt": r.get("sesiones_txt", ""),
                "certifica": bool(r.get("certifica"))})

    plantilla = open("plantilla-index.html", encoding="utf-8").read()
    salida = (plantilla
              .replace("/*DATOS*/", json.dumps(clases, ensure_ascii=False, indent=1))
              .replace("/*RUTAS*/", json.dumps(resumen, ensure_ascii=False, indent=1)))
    with open(SALIDA, "w", encoding="utf-8") as f:
        f.write(salida)
    print(f"✅ {SALIDA} regenerado")
    bloque_rutas(clases)
    print()

if __name__ == "__main__":
    main()
