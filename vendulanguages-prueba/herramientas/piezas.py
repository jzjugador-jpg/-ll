"""Dibujos propios de esta prueba. Usa el kit y los personajes del juego (../../vendulanguages/herramientas).
Uso: python3 piezas.py CARPETA [--rapido] [nombres…]      a:dotx a:gary a:pres = hojas de gestos (h j s)"""
import sys, os, math; AQ = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(AQ, '..', '..', 'vendulanguages', 'herramientas'))
import anima as AN, dibujos as M, kit
from kit import *
from dibujos import dib, N, W, ROJO, MOST, MENTA, CREMA, PIEL1, PIEL2, cuerpo, ojos, cejas, boca
tubo, brazo = lambda *a, **k: M.tubo(*a, **k), lambda *a, **k: M.brazo(*a, **k)
TEAL = '#1F7D74'
def lentes(x0, y, z, sep, r, g=.035):
    for s in (-1, 1): aro(x0 + s * sep, y, z, r, g, TEAL, (90, 0, 0))
    tubo([(x0 - sep + r, y - .02, z + .03), (x0 + sep - r, y - .02, z + .03)], g * .9, TEAL)

@dib(620, 640, 5.1, (0, 0, -.1), ('', '-b', '-w'))
def dotx(k):
    """Dot sin sus lentes: aprieta los ojos y no ve nada."""
    H, P = '#C2432B', PIEL1
    cuerpo(MENTA, .95); bola(0, -.02, .35, .82, P, (.95, .92, 1.08)); bola(0, -.8, .22, .13, P, (.9, 1.2, .9))
    bola(0, .22, .72, .93, H, (1.02, .85, .95)); bola(0, .15, 1.35, .74, H, (1, .92, .95)); bola(0, .15, 1.82, .5, H, (1, .92, .8))
    for z, r in ((1.02, .84), (1.45, .73), (1.8, .53)): aro(0, .15, z, r, .09, '#A8351F', (0, 8, 0))
    tubo([(-.72, -.32, .82), (-.2, -.72, 1.02), (.45, -.62, .98), (.78, -.25, .75)], .17, H)
    for s in (-1, 1):
        bola(s * .31, -.7, .42, .19, '#D98F7A', (1, .5, .95)); tubo([(s * .13, -.84, .37), (s * .31, -.86, .44), (s * .5, -.78, .38)], .032, '#3A1E18'); [tubo([(s * .5, -.78, .4), (s * .62, -.73, .4 + d)], .018, '#8E2F2B') for d in (-.08, .02, .12)]
        bola(s * .52, -.62, .13, .13, '#EE8E7C', (1, .4, .7)); bola(s * .8, -.12, .1, .09, MOST, brillo=.15)
    cejas(-.8, .68, .3, .17, '#8E2B18', '', .035, -.05); boca(-.78, -.08, .2, k, labio='#C92B2B'); bola(.26, -.72, -.02, .03, '#5B3420')
    for s in (-1, 1): caja(s * .24, -.5, -.82, .46, .1, .2, W, .05, (20, s * 24, 0))
    caja(0, -.62, -1.95, 1.05, .12, 1.3, W, .1); bola(0, -.62, -.95, .06, W); caja(.5, -.68, -1.2, .82, .06, .38, CREMA, .05, (0, 0, 8)); texto('DOT', .5, -.73, -1.2, .3, ROJO, .004, (90, 0, 8))
    cil(.72, -.1, 1.35, .05, .95, MOST, .01, (0, 60, 0)); cil(1.14, -.1, 1.59, .05, .12, PIEL1, .01, (0, 60, 0), .01)
    for s in (-1, 1): brazo(s, [(s * 1.0, 0, -1.25), (s * 1.5, -.2, -1.6), (s * 1.5, -.75, -1.05)], .2, MENTA, P)

@dib(640, 640, 5.2, (0, 0, -.1), ('', '-b', '-w'))
def gary(k, con=1):
    """El caballo que nadie se atreve a mirar. Lleva puestos los lentes de Dot."""
    t = M.texto; M.texto = lambda *a, **q: None
    try: M.horse(k)
    finally: M.texto = t
    if not con: return
    lentes(0, -.66, .95, .5, .36, .05); [tubo([(s * .84, -.62, 1.0), (s * .95, -.1, 1.1)], .045, TEAL) for s in (-1, 1)]

@dib(640, 640, 5.2, (0, 0, -.1), ('', '-b'))
def garys(k): gary(k, 0)

@dib(600, 640, 5.1, (0, 0, -.1), ('', '-w'))
def waltc(k):
    """Walt cuando te da su sombrero."""
    g = M.sombrero; M.sombrero = lambda *a, **q: None
    try: M.walt(k)
    finally: M.sombrero = g
    bola(0, .12, .72, .74, '#8B7A6B', (1, .9, .6)); bola(0, -.1, .95, .6, PIEL2, (1, .95, .62)); [tubo([(x, -.1, 1.25), (x + d, -.12, 1.55), (x + d * 2.4, -.1, 1.7)], .025, '#8B7A6B') for x, d in ((-.12, -.06), (0, .03), (.12, .08))]

@dib(640, 640, 5.1, (0, 0, -.1), ('', '-b'))
def waltd(k):
    """Walt derritiéndose: el sol se quedó adentro."""
    antes = set(bpy.data.objects); M.walt('-w' if k else '-b'); bpy.context.view_layer.update()
    for o in set(bpy.data.objects) - antes: l = o.location; o.location = (l.x * 1.12, l.y, -2.35 + (l.z + 2.6) * .7); o.scale = (o.scale.x * 1.12, o.scale.y, o.scale.z * .78)
    for i, (x, z, r, c) in enumerate(((-1.5, -2.3, .55, '#3D6C8E'), (1.5, -2.35, .6, '#3D6C8E'), (0, -2.45, .9, '#3D6C8E'), (-.8, -2.5, .5, PIEL2), (.95, -2.5, .42, PIEL2), (-2.0, -2.5, .3, '#3D6C8E'), (2.05, -2.5, .26, PIEL2))): bola(x, -.6 - (i % 3) * .1, z, r, c, (1.35, .8, .42), brillo=.12, tx='barro')
    for x, z, l, c in ((-.62, -.2, .55, PIEL2), (.55, -.35, .5, PIEL2), (-1.2, -1.3, .8, '#3D6C8E'), (1.25, -1.2, .7, '#3D6C8E'), (.2, -.75, .4, '#D8432F')): tubo([(x, -.86, z + .1), (x + .02, -.92, z - l * .6), (x, -.93, z - l)], .075, c, brillo=.1, tx='barro'); bola(x, -.95, z - l, .12, c, (1, 1, 1.35), brillo=.08, tx='barro')

@dib(820, 700, 5.0, (.42, 0, .2), ('', '-b', '-w'))
def pres(k):
    """«I'm», el presentador que no sabe callarse. Es la palabra misma, con esmoquin, y siempre anuncia lo que venga detrás."""
    R = '#E2402B'; kw = dict(brillo=.22, tx='barro')
    caja(-1.15, 0, .3, .62, .62, 2.7, R, .2, **kw); caja(-1.15, 0, 1.5, 1.2, .64, .42, R, .16, **kw); caja(-1.15, 0, -.9, 1.2, .64, .42, R, .16, **kw)
    bola(-.32, 0, 1.45, .2, MOST, (1, 1, 1), **kw); tubo([(-.3, 0, 1.4), (-.36, 0, 1.12), (-.46, 0, .95)], .1, MOST, **kw)
    for x in (.0, .82, 1.64): tubo([(x, 0, -.9), (x, 0, .3), (x, 0, .55)], .27, R, **kw)
    for x in (.0, .82): tubo([(x, 0, .35), (x + .18, 0, .82), (x + .41, 0, .92), (x + .64, 0, .82), (x + .82, 0, .35)], .27, R, **kw)
    # cara en la «m»
    for s in (-1, 1): bola(.82 + s * .36, -.34, .98, .31, W, (1, .6, 1.12), brillo=.15); bola(.82 + s * .3, -.52, .98, .15, N, (1, .45, 1.1), brillo=.08); bola(.82 + s * .27, -.6, 1.05, .05, W, luz=1)
    for s in (-1, 1): tubo([(.82 + s * .62, -.42, 1.42 + (.2 if k == '-w' else .06)), (.82 + s * .36, -.5, 1.5 + (.22 if k == '-w' else .06)), (.82 + s * .14, -.46, 1.42)], .06, N)
    if k == '': tubo([(.5, -.42, .42), (.82, -.5, .3), (1.16, -.42, .46)], .06, '#5A1217')
    else: e = 1 if k == '-b' else 1.55; bola(.82, -.36, .28, .34 * e, '#5A1217', (1, .5, .85)); caja(.82, -.56, .28 + .2 * e, .42 * e, .06, .12, W, .03); bola(.82, -.5, .28 - .17 * e, .2 * e, '#F08A86', (1, .5, .55))
    # pajarita, sombrero de copa, brazos, micrófono y piernas
    for s in (-1, 1): cil(.82 + s * .26, -.42, -.22, .24, .4, N, .04, (0, s * 90, 0), .07)
    bola(.82, -.48, -.22, .11, MOST); cil(1.05, 0, 1.6, .62, .09, N, .03, (0, 10, 0)); cil(1.14, 0, 1.98, .4, .72, N, .05, (0, 10, 0), .44); cil(1.08, 0, 1.72, .42, .14, MOST, .02, (0, 10, 0), .43)
    M.tubo([(1.95, 0, -.1), (2.35, -.2, .1), (2.3, -.4, .75 if k == '-w' else .5)], .11, N); bola(2.3, -.42, .82 if k == '-w' else .58, .2, W)
    M.tubo([(-.1, -.3, -.1), (-.25, -.7, -.25), (.12, -.95, -.12)], .11, N); bola(.16, -1.0, -.1, .2, W); tubo([(.18, -1.12, -.3), (.42, -1.12, .02)], .08, '#2A3236', brillo=.2); bola(.48, -1.12, .1, .18, '#C9D2D0', brillo=.2)
    for x in (.35, 1.3): tubo([(x, 0, -1.1), (x, 0, -1.72)], .1, N); bola(x + .06, -.15, -1.85, .21, N, (1.1, 1.5, .7), brillo=.12)

@dib(620, 420, 4.0)
def etiqueta(k): caja(0, 0, 0, 3.6, .2, 2.3, ROJO, .28, brillo=.25); caja(0, -.09, -.2, 3.3, .1, 1.5, '#FFF8E8', .1); cil(-.9, -.12, .86, .09, .06, '#C9D2D0', .01, (90, 0, 0)); cil(.9, -.12, .86, .09, .06, '#C9D2D0', .01, (90, 0, 0))
@dib(460, 260, 2.95)
def lentesdot(k): lentes(0, 0, 0, .72, .56, .075); [tubo([(s * 1.27, 0, .1), (s * 1.38, .6, .12)], .07, TEAL) for s in (-1, 1)]; [bola(s * .72 - .16, -.02, .18, .1, W, (1.7, .2, .8), (0, -30, 0), luz=.7) for s in (-1, 1)]
@dib(420, 640, 5.4)
def perchero(k):
    m = '#8A4B28'; cil(0, 0, .0, .11, 4.4, m, .03, tx='madera'); bola(0, 0, 2.28, .2, m, tx='madera')
    for a in range(4): r = math.radians(a * 90 + 25); tubo([(0, 0, -1.9), (.5 * math.cos(r), .5 * math.sin(r), -2.15), (.9 * math.cos(r), .9 * math.sin(r), -2.45)], .1, m); tubo([(0, 0, 1.6), (.5 * math.cos(r), .5 * math.sin(r), 1.6), (.72 * math.cos(r), .72 * math.sin(r), 2.0)], .08, m); bola(.72 * math.cos(r), .72 * math.sin(r), 2.02, .12, MOST)
@dib(720, 640, 5.1)
def carta(k):
    """La carta del restaurante: alguien se esconde detrás."""
    for s in (-1, 1): caja(s * 1.05, .1, 0, 2.1, .1, 3.7, ROJO, .06, (0, 0, s * 9), brillo=.25); caja(s * 1.05, .02, 0, 1.86, .08, 3.4, '#F6E7C8', .04, (0, 0, s * 9))
    texto('MENU', -1.05, -.08, 1.1, .62, ROJO, .01, (90, 0, -9)); texto('9', 1.05, -.08, .3, 1.9, ROJO, .01, (90, 0, 9))
    for i in range(6): caja(-1.05, -.05, .45 - i * .32, 1.3 - (i % 3) * .2, .03, .07, '#8E6B4E', .01, (0, 0, -9))
    for s in (-1, 1): bola(s * 2.12, -.15, -.5, .34, '#2B1C14', (.8, .8, 1.1))
@dib(720, 760, 4.9)
def cana(k):
    """La caña: una pregunta que se lanza y vuelve con un nombre."""
    tubo([(-1.7, 0, -2.0), (-.6, 0, -.2), (.4, 0, 1.2), (1.7, 0, 2.05)], .075, '#C98A3C'); tubo([(-1.95, 0, -2.38), (-1.45, 0, -1.6)], .15, '#5B3420'); [aro(x, 0, z, .11, .03, '#C9D2D0', (0, 60, 0)) for x, z in ((-.6, -.2), (.4, 1.2), (1.7, 2.05))]
    cil(-1.25, -.2, -1.35, .36, .3, ROJO, .08, (90, 0, 0)); cil(-1.25, -.38, -1.35, .2, .1, '#C9D2D0', .03, (90, 0, 0)); tubo([(-1.25, -.45, -1.35), (-.95, -.45, -1.6)], .05, '#C9D2D0'); bola(-.92, -.48, -1.62, .11, N)
@dib(200, 320, 3.0)
def anzuelo(k): aro(0, 0, 1.0, .16, .05, '#C9D2D0', (90, 0, 0), brillo=.12); tubo([(0, 0, .85), (0, 0, -.5), (.15, 0, -.95), (.55, 0, -1.0), (.8, 0, -.6), (.75, 0, -.2)], .09, '#C9D2D0', brillo=.12); bola(0, 0, .3, .32, ROJO, brillo=.2); bola(0, -.01, .42, .33, W, (1, 1, .7), brillo=.2)
@dib(640, 640, 4.6, (-.05, 0, .0))
def telarana(k):
    import random; g = random.Random(4); w = '#F4F1E6'; C = (-1.9, 0, 1.9)
    R = [math.radians(a) for a in (-88, -68, -50, -32, -12, 2)]; L = [3.6, 3.1, 3.3, 3.2, 3.4, 3.7]
    for a, l in zip(R, L): tubo([C, (C[0] + l * math.cos(a), 0, C[2] + l * math.sin(a))], .018, w)
    for f in (.22, .4, .58, .78, .95):
        for i in range(5): p = [(C[0] + L[j] * f * math.cos(R[j]), 0, C[2] + L[j] * f * math.sin(R[j])) for j in (i, i + 1)]; m = tuple((p[0][q] * .5 + p[1][q] * .5) * .93 + C[q] * .07 for q in range(3)); tubo([p[0], m, p[1]], .013, w)
    x, z = .3, -.55; tubo([(x, 0, 1.75), (x, 0, z)], .014, w); bola(x, -.1, z - .25, .3, N); bola(x, -.3, z - .05, .19, N)
    for s in (-1, 1): bola(x + s * .08, -.46, z, .06, W); bola(x + s * .08, -.51, z, .03, N); [tubo([(x, -.1, z - .2), (x + s * .45, -.2, z + .15 - i * .18), (x + s * .62, -.2, z - .3 - i * .16)], .03, N) for i in range(4)]
@dib(560, 640, 4.4, (.1, 0, .05), ('', '-b', '-w'))
def earls(k):
    """Earl fuera de su ventana, más despierto y amable: es quien te acompaña."""
    antes = set(bpy.data.objects); o, c = M.ojos, M.cejas; M.ojos = lambda y, z, sep, r, k_, i_, p, d: o(y, z, sep, r * 1.12, k_, i_, p, .42); M.cejas = lambda y, z, sep, l, col, k_, g, inc: c(y, z + .07, sep, l, col, k, g, -.03)
    try: M.earl(k)
    finally: M.ojos, M.cejas = o, c
    bpy.context.view_layer.update()
    for x in set(bpy.data.objects) - antes:
        L = x.location
        if (x.name[:4] == 'Cube' and not (L.x > 1.45 and L.y < -.7)) or (x.name[:4] == 'Cyli' and L.y > .65): bpy.data.objects.remove(x)
    cil(0, .45, -1.55, 1.0, 1.5, W, .2, r2=.95); caja(0, -.35, -1.75, 1.3, .5, 1.1, '#D8432F', .1, tx='tela')
@dib(360, 460, 4.2, (0, 0, -.1))
def mano(k):
    """La mano que muestra dónde tocar. Guante blanco, como en los letreros viejos."""
    G = '#FFFDF6'; q = dict(brillo=.4, tx='barro')
    tubo([(-.35, 0, -.3), (-.38, -.05, .7), (-.38, -.08, 1.5)], .3, G, **q); bola(.1, 0, -.55, .82, G, (1, .6, .95), **q)
    for x, z in ((.18, .1), (.6, .02), (.95, -.15)): tubo([(x, -.1, z - .3), (x, -.35, z + .12), (x, -.6, z - .25)], .25, G, **q)
    tubo([(-.55, -.1, -.6), (-.95, -.3, -.3), (-.75, -.5, .05)], .23, G, **q); cil(.1, 0, -1.45, .62, .45, ROJO, .12, r2=.66, brillo=.25); [cil(x, -.62, -1.45, .07, .06, MOST, .01, (90, 0, 0)) for x in (-.1, .3)]
def _cam(w, h, an, z=0):
    cd = bpy.data.cameras.new('c'); cd.type = 'ORTHO'; cd.ortho_scale = an; c = bpy.data.objects.new('c', cd); bpy.context.collection.objects.link(c); a = math.radians(9); c.location = (0, -20 * math.cos(a), z + 20 * math.sin(a)); c.rotation_euler = (math.pi / 2 - a, 0, 0); bpy.context.scene.camera = c
def _ondas(x0, x1, z0, z1, y, col, n=14, prof=.38):
    """Tela que cae en pliegues de verdad."""
    import bmesh; me = bpy.data.meshes.new('t'); bm = bmesh.new(); NX, NZ = n * 14, 26; V = []
    for i in range(NX + 1):
        u = i / NX; f = []
        for j in range(NZ + 1): v = j / NZ; k = prof * (.55 + .45 * (1 - v)); f.append(bm.verts.new((x0 + (x1 - x0) * u + .06 * math.sin(v * 5 + u * 9), y + k * math.sin(u * n * 2 * math.pi) + .08 * math.sin(u * 31 + v * 3), z0 + (z1 - z0) * v)))
        V.append(f)
    for i in range(NX):
        for j in range(NZ): bm.faces.new((V[i][j], V[i + 1][j], V[i + 1][j + 1], V[i][j + 1]))
    bm.to_mesh(me); bm.free(); o = bpy.data.objects.new('t', me); bpy.context.collection.objects.link(o); [setattr(p, 'use_smooth', True) for p in me.polygons]; me.materials.append(kit.mat(col, .8, tx='tela')); return o
def teatro(out, rap):
    """El teatro donde tu personaje explica: fondo con tarima, y aparte la mitad izquierda del telón (la derecha es la misma al revés)."""
    import local as L
    limpia(); _ondas(-9, 9, -.2, 13, 4, '#123F47', 20, .3)
    for i in range(-10, 11): caja(i * .9, .5, -.12, .87, 7.5, .24, ('#8A4B28', '#7A3F20')[i % 2], .03, brillo=.3, tx='madera')
    caja(0, -3.4, -1.3, 20, .3, 2.4, '#5B2A18', .05, tx='madera'); caja(0, -3.6, -.1, 20, .25, .16, MOST, .05, brillo=.2, tx='metal')
    for i in range(-9, 10): bola(i * .85, -3.78, -.45, .14, '#FFE0A0', luz=9); L.foco(i * .85, -3.4, .25, 10, (1, .72, .4), .15) if i % 2 else 0
    L.mundo((.1, .25, .3), .35); L.area((0, -6, 14), 1500, 1.6, (1, .9, .7), (0, .5, 0)); L.area((-9, -3, 9), 500, 2, (.3, .9, .9), (-3, 4, 4)); L.area((9, -3, 9), 500, 2, (1, .4, .3), (3, 4, 4))
    w, h = 1300, 1500; w, h = (w // 3, h // 3) if rap else (w, h); _cam(w, h, 13, 4.6); L.rinde(f'{out}/_t.png', w, h, 10 if rap else 26); L.revelado(f'{out}/_t.png', f'{out}/teatro.webp', q=82)
def telon(out, rap):
    import local as L
    limpia(); _ondas(-4.2, 4.0, -.2, 14, 0, '#B32A22', 8, .42); L.mundo((.5, .3, .3), .4); L.area((-6, -9, 10), 1700, 3, (1, .8, .6), (0, 0, 6)); L.area((6, -8, 3), 500, 3, (1, .5, .4), (0, 0, 4))
    aro(0, 0, 0, .01, .004, MOST); caja(0, -.5, .1, 8.4, .1, .35, MOST, .05, tx='tela')
    w, h = 700, 1240; w, h = (w // 3, h // 3) if rap else (w, h); _cam(w, h, 14.4, 6.4); L.rinde(f'{out}/_o.png', w, h, 10 if rap else 24, True); L.revelado(f'{out}/_o.png', f'{out}/telon.webp', q=80)
for f in (earls, dotx, gary, garys, waltc, waltd, pres): setattr(M, f.__name__, f)
AN.CU.update(earls=(-.35, (1.0, .4, -.6), (1.05, -1.3, .8), -2.1), dotx=AN.HUM, gary=AN.CU['horse'], garys=AN.CU['horse'], pres=(None, (1.95, 0, -.1), None, -1.95)); AN.PIERNA['dotx'] = AN.PIERNA['dot']; AN.SIN_CUELLO = AN.SIN_CUELLO + ('pres',)
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido']; os.makedirs(out, exist_ok=True)
    for x in a:
        if x[:2] == 'a:': _, q, g = x.split(':'); AN.hoja(q, g, out)
        elif x in ('teatro', 'telon'): globals()[x](out, rap)
        else: M.saca(x, out, rap)
        print('hecho', x, flush=True)
