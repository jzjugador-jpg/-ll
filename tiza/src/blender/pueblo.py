"""El pueblo de las historias «En este pueblo…»: vecinos (muñequitos de madera) y lugares.

Uso:  python pueblo.py CARPETA_SALIDA [nombre ...]
Vecinos: v_<nombre>_n (tranquilo) y v_<nombre>_w (sorprendido), fondo transparente, 420x560.
Lugares: l_<nombre>, vertical, 540x960.
"""
from arte import *
from arte import SALIDA, SOLO

PIEL = ['#f2c79b', '#c98a5a', '#8d5a3a', '#f6d6b8', '#a86b42']
MADERA, CIELO, PASTO = '#c89058', '#a9dcf5', '#8fcf6a'


def marco(ancho, alto, muestras):
    sc = bpy.context.scene
    sc.render.resolution_x, sc.render.resolution_y, sc.cycles.samples = ancho, alto, muestras


# ---------- vecinos ----------
def cara(z, w, y=-.62):
    for x in (-.21, .21):
        esfera((x, y, z + (.1 if w else .06)), (.085, .05, .13 if w else .1), NEGRO, rug=.2)
        esfera((x + .025, y - .045, z + (.15 if w else .1)), .028, BLANCO, luz=.6)
        caja((x, y + .02, z + (.36 if w else .27)), (.2, .06, .045), '#4a2c1c', rot=(0, (12 if x > 0 else -12) if w else 0, 0), bisel=.02)
    if w:
        esfera((0, y - .02, z - .22), (.12, .06, .16), '#7a1f2b', rug=.5)
    else:
        toro((0, y + .02, z - .12), .15, .035, '#7a1f2b', rot=(78, 0, 0))
        esfera((0, y - .02, z - .03), (.2, .075, .1), CARA['piel'], rug=.55)
    for x in (-.42, .42):
        esfera((x, y + .13, z - .1), (.1, .05, .075), '#f08a7a', rug=.7)


CARA = {'piel': PIEL[0]}


def vecino(piel, cuerpo, w, franja=None):
    CARA['piel'] = piel
    escena(mira=(0, 0, 1.72), dist=9.4, alto=2.4, lente=70)
    marco(420, 560, 56)
    cilindro((0, 0, .95), .78, 1.8, cuerpo, r2=.5, bisel=.12, rug=.4)
    cilindro((0, 0, .1), .82, .2, MADERA, bisel=.08)
    if franja:
        cilindro((0, 0, .62), .705, .2, franja, r2=.66, bisel=.03)
    esfera((0, 0, 2.3), .68, piel, rug=.5)
    for s in (-1, 1):
        esfera((s * (.86 if w else .74), -.2, 1.95 if w else 1.0), .17, piel, rug=.5)
        if w:
            cilindro((s * .7, -.1, 1.72), .085, .55, cuerpo, rot=(0, s * 28, 0), bisel=.03)
    cara(2.3, w)


def panadero(w):
    vecino(PIEL[0], '#f3e3c8', w, '#e5383b')
    toro((0, 0, 1.74), .47, .12, '#e5383b', rug=.8)
    for z in (1.0, 1.35):
        esfera((0, -.7 + (z - 1) * .16, z), .06, '#8a5a34')
    cilindro((0, 0, 2.92), .5, .3, BLANCO, bisel=.05)
    for x, y in ((-.28, 0), (.28, 0), (0, -.26), (0, .26), (0, 0)):
        esfera((x, y, 3.2), .34, BLANCO, rug=.7)
    for s in (-1, 1):
        esfera((s * .14, -.68, 2.17), (.17, .06, .07), '#4a2c1c', rot=(0, s * 14, 0))


def abuela(w):
    vecino(PIEL[3], '#a86fd1', w, '#f4c6e0')
    esfera((0, .1, 2.46), (.72, .66, .6), '#e6e6ec', rug=.8)
    esfera((0, .1, 3.12), .32, '#e6e6ec', rug=.8)
    esfera((0, -.12, 2.3), (.66, .6, .62), PIEL[3], rug=.5)
    cara(2.3, w, -.7)
    for x in (-.21, .21):
        toro((x, -.76, 2.37), .17, .025, '#c9962b', rot=(90, 0, 0), metal=.6, rug=.3)
    toro((0, 0, 1.72), .5, .12, '#f4c6e0', rug=.8)


def nina(w):
    vecino(PIEL[1], '#ff5a7a', w, BLANCO)
    esfera((0, .1, 2.45), (.73, .68, .6), '#3a2218', rug=.7)
    esfera((0, -.12, 2.28), (.66, .6, .6), PIEL[1], rug=.5)
    cara(2.28, w, -.7)
    for s in (-1, 1):
        esfera((s * .8, .05, 2.62), .3, '#3a2218', rug=.7)
        toro((s * .64, .02, 2.58), .12, .05, AMAR, rot=(0, 70, 0))


def nino(w):
    vecino(PIEL[2], '#2fb8a6', w, '#ffd84a')
    esfera((0, .08, 2.52), (.71, .68, .55), '#1d1512', rug=.8)
    esfera((0, -.12, 2.26), (.66, .6, .6), PIEL[2], rug=.5)
    cara(2.26, w, -.7)
    for i in range(9):
        a = i / 9 * 2 * math.pi
        esfera((.42 * math.cos(a), .1 + .38 * math.sin(a), 2.95), .2, '#1d1512', rug=.85)


def alcaldesa(w):
    vecino(PIEL[4], '#22428f', w)
    esfera((0, .12, 2.42), (.76, .66, .68), '#6b3a1e', rug=.7)
    esfera((0, -.12, 2.28), (.66, .6, .6), PIEL[4], rug=.5)
    cara(2.28, w, -.7)
    cilindro((0, .05, 2.98), .82, .08, '#23232b', bisel=.03)
    cilindro((0, .05, 3.3), .5, .6, '#23232b', bisel=.05)
    cilindro((0, .05, 3.1), .515, .14, ROJO, bisel=.02)
    caja((0, -.58, 1.15), (.24, .1, 1.35), ROJO, rot=(-9, 32, 0), bisel=.02)
    estrella((.02, -.76, 1.2), .2, AMAR, fondo=.06)


def cartero(w):
    vecino(PIEL[0], '#2f7fe0', w, '#1b4f9c')
    esfera((0, .08, 2.5), (.71, .68, .5), '#b5521f', rug=.7)
    esfera((0, -.12, 2.26), (.66, .6, .6), PIEL[0], rug=.5)
    cara(2.26, w, -.7)
    cilindro((0, 0, 2.88), .66, .3, '#1b4f9c', r2=.6, bisel=.06)
    esfera((0, -.62, 2.76), (.44, .28, .05), '#122f5e')
    caja((.62, -.36, .95), (.5, .3, .42), '#8a5a2b', rot=(0, 0, 20), bisel=.05)
    caja((.62, -.52, 1.14), (.34, .06, .24), BLANCO, rot=(0, 8, 20), bisel=.01)


def heroe(w):
    vecino(PIEL[3], '#ffc62e', w, '#ff8a3d')
    esfera((0, .08, 2.46), (.71, .68, .55), '#5a3420', rug=.7)
    esfera((0, -.12, 2.24), (.66, .6, .6), PIEL[3], rug=.5)
    cara(2.24, w, -.7)
    esfera((0, .02, 2.72), (.72, .7, .42), ROJO, rug=.5)
    esfera((0, -.72, 2.72), (.42, .3, .05), ROJO, rug=.5)
    toro((0, 0, 1.74), .48, .13, ROJO, rug=.8)
    caja((.3, -.52, 1.42), (.2, .1, .55), ROJO, rot=(6, -10, 0), bisel=.04)


def perro(w):
    escena(mira=(0, 0, 1.72), dist=9.4, alto=2.4, lente=70)
    marco(420, 560, 56)
    c, o = '#d9954f', '#7a4a2a'
    cilindro((0, 0, .8), .72, 1.4, c, r2=.5, bisel=.15)
    esfera((0, -.35, .8), (.4, .3, .55), '#f7e3c6')
    esfera((0, -.05, 1.85), (.74, .68, .64), c)
    esfera((0, -.6, 1.68), (.36, .28, .25), '#f7e3c6')
    esfera((0, -.86, 1.78), (.12, .08, .09), NEGRO, rug=.2)
    for s in (-1, 1):
        esfera((s * .27, -.62, 2.06), (.09, .05, .14 if w else .1), NEGRO, rug=.2)
        esfera((s * .27 + .025, -.67, 2.1), .03, BLANCO, luz=.6)
        esfera((s * .7, -.02, 2.42 if w else 1.95), (.2, .16, .42), o, rot=(0, s * (38 if w else -14), 0))
        esfera((s * .42, -.35, .16), (.25, .32, .16), c)
    if w:
        esfera((0, -.8, 1.52), (.13, .08, .12), '#7a1f2b')
    else:
        esfera((0, -.84, 1.5), (.1, .05, .13), '#ff7d8a')
    toro((0, 0, 1.38), .5, .08, ROJO)
    esfera((0, -.55, 1.28), .1, AMAR, metal=.5, rug=.3)


VECINOS = {f.__name__: f for f in (panadero, abuela, nina, nino, alcaldesa, cartero, heroe, perro)}


# ---------- lugares ----------
def lugar(cielo=CIELO, suelo=PASTO, sol=(1, .96, .88), fuerza=1.0):
    escena(mira=(0, 0, 4.4), dist=17, alto=5.2, lente=40)
    marco(540, 960, 40)
    sc = bpy.context.scene
    sc.render.film_transparent = False
    f = next(n for n in sc.world.node_tree.nodes if n.type == 'BACKGROUND')
    f.inputs[0].default_value, f.inputs[1].default_value = (*lin(cielo), 1), .95 * max(.35, fuerza)
    for o in list(bpy.data.objects):
        if o.type == 'LIGHT':
            bpy.data.objects.remove(o)
        elif o.is_shadow_catcher:
            o.is_shadow_catcher = False
            o.data.materials.append(mat(suelo, .9))
    bpy.ops.object.light_add(type='SUN', location=(-6, -8, 12))
    l = bpy.context.object
    l.data.energy, l.data.angle, l.data.color = 2.6 * fuerza, .15, sol
    apunta(l, (1, 2, 0))


def casa(x, y, color, techo, ancho=3, alto=3.4, luz=0):
    caja((x, y, alto / 2), (ancho, 2.4, alto), color, bisel=.12)
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=ancho * .82, radius2=0, depth=1.7, location=(x, y, alto + .82), rotation=(0, 0, R(45)))
    t = bpy.context.object
    t.data.materials.append(mat(techo, .6))
    duro(t, .1, 4)
    caja((x, y - 1.22, .8), (.8, .12, 1.6), '#7a4a2a', bisel=.05)
    esfera((x + .24, y - 1.32, .8), .06, AMAR)
    for s in (-1, 1):
        caja((x + s * ancho * .29, y - 1.22, alto * .68), (.68, .1, .74), BLANCO, bisel=.04)
        o = caja((x + s * ancho * .29, y - 1.27, alto * .68), (.5, .1, .56), '#8fd3f4', bisel=.02)
        if luz:
            o.data.materials.clear()
            o.data.materials.append(mat('#ffd76a', .4, luz))


def arbol(x, y, e=1, color='#4fae54'):
    cilindro((x, y, .7 * e), .16 * e, 1.4 * e, '#8a5a34')
    for dx, dz, r in ((0, 2.1, .85), (-.5, 1.75, .55), (.5, 1.75, .55)):
        esfera((x + dx * e, y, dz * e), r * e, color, rug=.85)


def nube(x, y, z, e=1, color=BLANCO):
    for dx, dz, r in ((0, 0, .8), (-.8, -.12, .55), (.85, -.15, .6), (.3, .3, .55)):
        esfera((x + dx * e, y, z + dz * e), r * e, color, rug=1, luz=.25)


def fuente(x, y):
    cilindro((x, y, .25), 1.3, .5, '#cfd5de', bisel=.1)
    cilindro((x, y, .46), 1.12, .12, '#5bc0eb', rug=.1)
    cilindro((x, y, 1), .22, 1.2, '#cfd5de')
    cilindro((x, y, 1.6), .55, .16, '#cfd5de', bisel=.06)
    esfera((x, y, 1.85), .22, '#8fdcf7', rug=.05)


def calle(luz=0):
    casa(-3.4, 5, '#ff9d76', '#c8453b', luz=luz)
    casa(3.5, 5.2, '#8ecae6', '#345995', 3, 3.9, luz)
    casa(.1, 8, '#ffe08a', '#e07a3f', 3.4, 5.6, luz)
    caja((0, -8, .02), (30, 19, .05), '#e8d3ae' if not luz else '#76809f', bisel=0)
    fuente(0, 2.4)
    arbol(-5.4, 3, 1)
    arbol(5.6, 3.2, 1.1)


def l_plaza():
    lugar()
    calle()
    nube(-2.6, 14, 12.5, 1.2)
    nube(3, 14, 14.5, .9)


def l_noche():
    lugar('#1b2350', '#3b5a63', (.6, .7, 1), .42)
    calle(luz=3.5)
    esfera((2.9, 14, 14), 1.15, '#fff3c4', luz=2.2)
    for i, (x, z) in enumerate(((-4, 15.5), (-1.6, 12.6), (.6, 15.2), (-3, 11.4), (4.4, 11.2), (-.4, 17), (1.6, 12.4))):
        estrella((x, 14, z), .16 + .05 * (i % 3), '#fff3c4', luz=4)
    for x in (-2.1, 2.1):
        cilindro((x, 1.2, 1.5), .07, 3, '#2b2f45')
        esfera((x, 1.2, 3.1), .27, '#ffd76a', luz=9)


def interior(pared, piso, zocalo=BLANCO):
    lugar(BLANCO, piso, fuerza=.62)
    caja((0, 7, 8), (24, .3, 16), pared, bisel=0)
    caja((0, 6.8, .3), (24, .2, .6), zocalo, bisel=.03)


def l_casa():
    interior('#ffd9b8', '#c99a6b')
    caja((-1.7, 6.75, 6.4), (3, .2, 3.2), BLANCO, bisel=.06)
    caja((-1.7, 6.65, 6.4), (2.6, .2, 2.8), '#9fdcf6', bisel=.02)
    caja((-1.7, 6.55, 6.4), (.12, .2, 2.8), BLANCO, bisel=0)
    caja((-1.7, 6.55, 6.4), (2.6, .2, .12), BLANCO, bisel=0)
    caja((2.6, 6.7, 6.8), (1.7, .16, 2), '#8a5a34', bisel=.05)
    esfera((2.6, 6.6, 6.8), (.55, .06, .55), '#ff8a7a')
    caja((-1.6, 5, 1), (4.2, 1.5, .9), '#3f8efc', bisel=.25)
    caja((-1.6, 5.7, 1.9), (4.2, .6, 1.9), '#3f8efc', bisel=.25)
    for x in (-3.6, .4):
        caja((x, 5, 1.35), (.55, 1.6, 1.3), '#2f74d8', bisel=.2)
    caja((-2.4, 5.2, 1.85), (1, .4, .9), AMAR, rot=(-12, 10, 0), bisel=.18)
    cilindro((3, 5.2, 1.9), .07, 3.8, '#6b4a2b')
    cilindro((3, 5.2, 4), .85, 1, '#fff0c2', r2=.5, luz=1.4)
    cilindro((0, 1.6, .04), 3, .08, '#ff9fb2', bisel=.02)
    cilindro((0, 1.6, .06), 2.2, .08, '#fff0f3', bisel=.02)


def l_colegio():
    interior('#cdeccf', '#d8b98a')
    caja((0, 6.75, 6.6), (6.6, .2, 3.6), '#8a5a34', bisel=.05)
    caja((0, 6.62, 6.6), (6.2, .2, 3.2), '#2e6b52', bisel=.02)
    letra('A B C', (-.9, 6.45, 7.2), 1.1, BLANCO, fondo=.02, bisel=0)
    letra('1 + 1', (.9, 6.45, 5.7), .9, AMAR, fondo=.02, bisel=0)
    for x in (-2.7, 2.7):
        caja((x, 4.3, 1.55), (2.1, 1.2, .16), '#f2b45a', bisel=.05)
        for dx in (-.85, .85):
            cilindro((x + dx, 4.3, .75), .08, 1.5, '#6b7280')
        caja((x - .4, 4.2, 1.72), (.8, .6, .18), ROJO if x < 0 else AZUL, rot=(0, 0, 12), bisel=.03)
    cilindro((2.6, 4.2, 1.95), .1, .7, AMAR, rot=(18, 14, 0))
    esfera((3.2, 4.2, 1.9), .26, '#e5383b')
    toro((3.7, 6.7, 9.4), .6, .1, '#23232b', rot=(90, 0, 0))
    cilindro((3.7, 6.75, 9.4), .58, .06, BLANCO, rot=(90, 0, 0), bisel=0)


def l_mercado():
    lugar()
    caja((0, -6, .02), (30, 20, .05), '#e8d3ae', bisel=0)
    casa(-4.4, 8.5, '#f7b2ad', '#a4508b', 3.4, 5)
    casa(4.2, 8.5, '#b8e0d2', '#2a9d8f', 3.4, 4.6)
    for x, a, b, frutas in ((-2.6, ROJO, BLANCO, (ROJO, '#ff9f1c', '#7ac74f')), (2.6, '#2a9d8f', BLANCO, ('#ffd23f', '#8e5be8', ROJO))):
        caja((x, 4.4, .8), (3.6, 1.5, 1.6), '#b9793f', bisel=.06)
        for i in range(6):
            caja((x - 1.55 + i * .62, 3.95, 4), (.62, 2.1, .14), a if i % 2 else b, rot=(16, 0, 0), bisel=.03)
        for dx in (-1.65, 1.65):
            cilindro((x + dx, 3.4, 1.9), .07, 3.8, '#8a5a34')
        for j, c in enumerate(frutas):
            for i in range(5):
                esfera((x - 1.15 + j * 1.15 + (i % 3 - 1) * .3, 4 - .3 * (i // 3), 1.78 + .24 * (i // 3)), .2, c, rug=.35)
    nube(-1.5, 14, 13.5, 1.1)
    nube(3.4, 14, 11.6, .8)


def l_campo():
    lugar()
    for x, y, r, c in ((-5, 13, 6, '#7cc05a'), (5.5, 15, 7, '#6ab04c'), (0, 19, 8, '#5aa045')):
        esfera((x, y, -1.5), (r, r * .8, r * .75), c, rug=.95)
    casa(-2.9, 8, '#fff1d0', '#c8453b', 2.2, 2.3)
    arbol(3.2, 5, 1.5)
    arbol(5, 7.5, 1.3, '#3f9d49')
    arbol(-5, 5, 1.2, '#5fbf5c')
    caja((0, -1.5, .02), (3.2, 20, .05), '#e2c48f', rot=(0, 0, 8), bisel=0)
    for i in range(9):
        x = -4.6 + i * 1.15 + (.4 if i % 2 else 0)
        if abs(x) > 1.7:
            cilindro((x, 1.6 + (i % 3) * .5, .25), .03, .5, '#3f9d49')
            esfera((x, 1.6 + (i % 3) * .5, .55), .16, (ROJO, AMAR, '#ff9fe0')[i % 3])
    esfera((-3.2, 16, 15), 1.2, '#ffe066', luz=1.5)
    nube(2, 14, 13.5, 1.2)


def l_playa():
    lugar('#9be3f7', '#f3dca4')
    caja((0, 14, .1), (40, 16, .2), '#2bb3d6', bisel=0, rug=.15)
    caja((0, 6.2, .13), (40, .5, .16), BLANCO, bisel=.05)
    cilindro((3.3, 4.6, 2.2), .22, 4.6, '#a9713f', rot=(0, -9, 0), r2=.16)
    for i in range(7):
        a = i / 7 * 360
        esfera((2.95 + 1.0 * math.cos(R(a)), 4.6 + 1.0 * math.sin(R(a)), 4.45), (1.15, .3, .1), '#3aa655', rot=(0, 22, a))
    for dx in (-.2, .25):
        esfera((2.95 + dx, 4.3, 4.2), .2, '#7a4a2a')
    cilindro((-3, 4.6, 1.8), .07, 3.6, BLANCO)
    cilindro((-3, 4.6, 3.5), 2, .8, ROJO, r2=.05, bisel=.02)
    caja((-3, 3.9, .08), (1.5, 2.4, .08), '#ffd23f', rot=(0, 0, 10), bisel=.03)
    esfera((-1, 2.9, .4), .42, '#ff7d8a')
    esfera((-3.4, 18, 14.5), 1.3, '#ffe066', luz=1.6)
    nube(2.4, 15, 13.4, 1)


def l_espacio():
    lugar('#120f33', '#b9b4d6', (.95, .95, 1), .6)
    for x, y, r in ((-3.6, 5, 1), (3.6, 3.4, .8), (.6, 8, 1.4), (-1, 1.6, .5), (4.6, 9, 1)):
        toro((x, y, .02), r, .2, '#9d97c4', rug=.95)
    esfera((-2.6, 18, 13), 2.3, '#ff8a5c', rug=.7)
    toro((-2.6, 18, 13), 3.4, .24, '#ffd9a0', rot=(68, 18, 0))
    esfera((4, 18, 16.6), .9, '#5bc0eb', rug=.6)
    cilindro((3, 6.6, 2.7), .85, 3.2, BLANCO, bisel=.3)
    cilindro((3, 6.6, 5), .85, 1.5, ROJO, r2=.05, bisel=.02)
    esfera((3, 5.8, 3.3), (.38, .15, .38), '#5bc0eb', rug=.1)
    for s in (-1, 1):
        caja((3 + s * .95, 6.6, 1.35), (.5, .22, 1.3), ROJO, rot=(0, -s * 18, 0), bisel=.08)
    for i in range(22):
        esfera(((i * 37 % 100) / 10 - 5, 20, 8 + (i * 53 % 100) / 9), .05 + .03 * (i % 3), BLANCO, luz=6)


LUGARES = {k: f for k, f in list(globals().items()) if k.startswith('l_') and callable(f)}

if __name__ == '__main__':
    os.makedirs(SALIDA, exist_ok=True)
    todo = {f'v_{k}_{e}': (lambda f=f, e=e: f(e == 'w')) for k, f in VECINOS.items() for e in 'nw'}
    todo.update(LUGARES)
    for nombre, f in todo.items():
        if SOLO and nombre not in SOLO:
            continue
        f()
        sc = bpy.context.scene
        if os.environ.get('RAPIDO'):
            sc.render.resolution_percentage, sc.cycles.samples = 50, 12
        if os.environ.get('HILOS'):
            sc.render.threads_mode, sc.render.threads = 'FIXED', int(os.environ['HILOS'])
        sc.render.filepath = os.path.join(SALIDA, nombre + '.png')
        bpy.ops.render.render(write_still=True)
        print('listo', nombre, flush=True)
