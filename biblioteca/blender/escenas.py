"""Fondos de las clases y foto de grupo del certificado. Uso: python escenas.py CARPETA"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import *
import personajes as P, iconos as I

def grupo(f, dx, k, dz=0, giro=0):
    antes = set(bpy.data.objects); f(); bpy.context.view_layer.update()
    e = bpy.data.objects.new('e', None); bpy.context.collection.objects.link(e)
    for o in set(bpy.data.objects) - antes - {e}: o.parent = e
    e.location = (dx, 0, dz); e.scale = (k,) * 3; e.rotation_euler = (0, math.radians(giro), 0)
    return e

def fiesta():
    for i, (q, t, x, z, g) in enumerate((('leo', 0, -4.6, 0, -5), ('sara', 1, -2.35, .45, 3), ('ana', 0, 2.35, .3, -3), ('nico', 1, 4.6, 0, 5))):
        e = grupo(lambda: P.persona(q, t, 'feliz', True), x, 1, z, g); e.location.y = .5
    grupo(lambda: P.curi('feliz', True), 0, 1.12, .35)

def sala(noche):
    pared, suelo, zoc = ('#232A63', '#3A3F8F', '#5661C9') if noche else ('#BFE6F7', '#F8D3DE', '#FFFFFF')
    caja(0, 4, 3, 40, .4, 22, pared, .01, brillo=.9); caja(0, -2, -5.2, 40, 14, .4, suelo, .01, brillo=.8); caja(0, 3.7, -4.6, 40, .3, .8, zoc, .08)
    # ventana
    caja(-9.2, 3.6, 2.6, 4.6, .4, 5, '#FFFFFF' if not noche else '#8B95F2', .2); caja(-9.2, 3.45, 2.6, 4, .3, 4.4, '#8FD3FF' if not noche else '#0F1440', .05)
    if noche: bola(-8.4, 3.2, 3.8, .6, '#FFF3B8', (1, .3, 1), luz=1.5)
    else:
        bola(-8.2, 3.2, 3.9, .6, '#FFC933', (1, .3, 1), luz=.8)
        for x, r in ((-10.4, .5), (-9.8, .65), (-9.2, .45)): bola(x, 3.2, 1.8, r, '#FFFFFF', (1, .3, 1))
    caja(-9.2, 3.2, 2.6, .18, .2, 4.4, '#FFFFFF' if not noche else '#8B95F2', .03)
    # estantería con botes
    for z in (4.0, 1.4): caja(9.3, 3.1, z, 4.8, 1.3, .25, '#FFFFFF' if not noche else '#6D78E0', .08)
    for x, z, c, h in ((7.6, 4.0, '#FF6FA5', 1.1), (8.7, 4.0, '#34B36B', .8), (9.8, 4.0, '#FFC933', 1.3), (10.9, 4.0, '#8B5CF6', .9), (7.8, 1.4, '#3E8BFF', 1.2), (9.9, 1.4, '#FF8A3D', .9), (10.9, 1.4, '#2BC4B6', 1.2)): cil(x, 2.9, z + h / 2 + .12, .4, h, c, .08); cil(x, 2.9, z + h + .2, .3, .22, '#FFFFFF')
    # planta y camilla
    cil(-11, 1.5, -4.2, .8, 1.5, '#FF8A3D', .1, r2=1.0)
    for a in range(-3, 4): tubo([(-11, 1.5, -3.6), (-11 + a * .45, 1.4, -2.2), (-11 + a * .8, 1.2, -1.4 - abs(a) * .3)], .26, '#34B36B')
    caja(10.5, 1, -3.1, 5, 2, .7, '#FFFFFF', .3); caja(11.6, 1, -2.6, 1.8, 1.7, .6, '#8FD3FF', .25)
    for x in (8.6, 12.4): cil(x, .4, -4.2, .15, 1.8, '#9AA6BC')

if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); q = sys.argv[2:] or ['fiesta', 'fondo-peque', 'fondo-teen']
    if 'fiesta' in q: limpia(); fiesta(); render(f"{out}/fiesta.webp", 1200, 620, 6.5, (0, 0, .1), 5, 0, 40)
    for n in ('peque', 'teen'):
        if 'fondo-' + n in q: limpia(); sala(n == 'teen'); render(f'{out}/fondo-{n}.webp', 1600, 900, 13.6, (0, 0, 0), 4, 0, 40)
