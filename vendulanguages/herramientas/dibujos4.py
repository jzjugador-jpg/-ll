# ── CUARTA TANDA: el pasaporte de la entrada y lo de los temas de vida diaria y viajes. Lo carga dibujos.py dentro de su mismo espacio ──
ORO = '#E3B23C'
def libreta_(c, borde, t):
    caja(.07, .16, -.05, 2.5, .3, 3.5, '#F4EBD8', .1, brillo=.5); caja(0, 0, 0, 2.62, .26, 3.66, c, .2, brillo=.38); caja(-1.2, -.1, 0, .16, .14, 3.5, borde, .06)
    aro(.06, -.16, .28, .68, .05, ORO, (90, 0, 0), brillo=.18); bola(.06, -.12, .28, .52, ORO, (1, .2, 1), brillo=.2)
    for s in (-1, 1): aro(.06, -.2, .28, .52, .025, c, (90, 0, 0)).scale = (.45 if s > 0 else 1, 1, 1)
    caja(.06, -.23, .28, 1.02, .03, .04, c, .01); texto(t, .06, -.14, 1.2, .4, ORO, .02); [caja(.06, -.13, -.85 - i * .24, w, .05, .08, ORO, .02) for i, w in enumerate((1.5, 1.1))]
@dib(520, 700, 4.3)
def pas_es(k): libreta_('#A8322B', '#7E211C', 'PASAPORTE'.title())
@dib(520, 700, 4.3)
def pas_en(k): libreta_('#23467F', '#17315C', 'Passport')
@dib(420, 540, 4.3)
def pasaporte(k): libreta_('#1F6E66', '#154F4A', 'Passport')
@dib(560, 340, 4.9)
def pase(k):
    caja(-.55, 0, 0, 3.1, .12, 1.9, W, .1, (0, -4, 0)); caja(1.72, 0, -.11, 1.1, .12, 1.9, '#2F7FA8', .1, (0, -4, 0)); caja(-.52, -.05, .7, 3.1, .08, .42, ROJO, .08, (0, -4, 0))
    [cil(1.14 + z * .07, -.08, z, .05, .08, '#8A7A62', .01, (90, 0, 0)) for z in (-.8, -.5, -.2, .1, .4, .7)]
    for z, w in ((.12, 1.6), (-.2, 1.1), (-.52, 1.9)): caja(-1.0 + w * .12, -.08, z - .06, w, .05, .13, '#B9AE98', .03, (0, -4, 0))
    bola(.55, -.1, -.1, .34, MOST, (1, .3, 1), brillo=.2); [caja(1.72, -.08, -.55 + i * .2, .7, .05, .1, W, .02, (0, -4, 0)) for i in range(5)]
@dib(620, 420, 5.6)
def avion(k):
    bola(0, 0, 0, 1, W, (2.1, .72, .74), brillo=.2); bola(1.35, -.02, -.02, .62, '#E6EEF2', (1.1, .95, .95), brillo=.2); caja(.2, -.1, -.42, 3.0, 1.1, .2, ROJO, .09, brillo=.25)
    [bola(-.9 + i * .52, -.68, .16, .15, '#2F7FA8', (1, .3, 1.1), brillo=.1) for i in range(4)]; bola(1.55, -.42, .24, .3, '#2F7FA8', (1, .5, .7), brillo=.1)
    caja(-.1, -1.05, -.2, .95, 1.5, .12, '#C9D2D0', .05, (0, 0, -22), brillo=.2); caja(-1.85, 0, .72, .75, .14, 1.15, ROJO, .07, (0, -24, 0), brillo=.25); caja(-1.8, -.4, .22, .55, .9, .1, '#C9D2D0', .05, brillo=.2); cil(.12, -1.05, -.48, .22, .62, MOST, .08, (0, 90, 0), brillo=.2)
@dib(420, 460, 3.9, (0, 0, .15))
def iman(k):
    pts = [(-.85, 0, 1.0), (-.85, 0, .1)] + [(-.85 * math.cos(math.pi * i / 10), 0, -.1 - .85 * math.sin(math.pi * i / 10)) for i in range(11)] + [(.85, 0, .1), (.85, 0, 1.0)]
    tubo(pts, .36, ROJO, brillo=.18); [cil(s * .85, 0, 1.12, .4, .5, '#D5DEDC', .06, brillo=.12) for s in (-1, 1)]; carita(-.36, -.95, .95)
    for s in (-1, 1): tubo([(s * .85, 0, 1.55), (s * .75, 0, 1.68), (s * .92, 0, 1.76)], .045, MOST)
def cuerpo_(donde):
    """un muñeco con la parte que duele al rojo vivo"""
    A = '#F2C14E'; R = '#E03A2B'; dol = lambda q: R if q == donde else A; g = 1.18 if donde == 'cabeza' else 1
    bola(0, 0, 1.12, .62 * g, dol('cabeza')); caja(0, 0, .02, 1.15, .75, 1.35, A, .32); [tubo([(s * .6, 0, .45), (s * .98, -.1, .02), (s * .92, -.3, -.4)], .19, A) for s in (-1, 1)]; [tubo([(s * .3, 0, -.5), (s * .32, 0, -1.35)], .24, A) for s in (-1, 1)]
    bola(-.36, -.14, -1.55, .3, A, (1, 1.4, .7)); q = 1.65 if donde == 'pie' else 1; bola(.36, -.14, -1.55, .3 * q, dol('pie'), (1, 1.4, .7))
    if donde == 'barriga': bola(0, -.3, -.12, .5, R, (1, .7, .95))
    x, z = dict(cabeza=(0, 1.2), barriga=(0, -.12), pie=(.36, -1.5))[donde]
    for a in ((20, 65, 115, 160) if donde == 'cabeza' else (0, 180) if donde == 'barriga' else (-20, 25)):
        r = math.radians(a); d = dict(cabeza=.98, barriga=1.25, pie=.72)[donde]; tubo([(x + math.cos(r) * d, -.45, z + math.sin(r) * d), (x + math.cos(r + .1) * (d + .16), -.45, z + math.sin(r + .1) * (d + .16)), (x + math.cos(r) * (d + .4), -.45, z + math.sin(r) * (d + .4))], .07, R)
for _q in ('cabeza', 'barriga', 'pie'): dib(420, 500, 5 if _q == 'cabeza' else 4.6, (0, 0, .36 if _q == 'cabeza' else -.05))((lambda q: (lambda f: (setattr(f, '__name__', 'w_' + q), f)[1])(lambda k: cuerpo_(q)))(_q))
def flecha_(pts, ang):
    cil(0, .12, -1.0, .09, 1.9, '#C9D2D0', .02, brillo=.2); caja(0, 0, .42, 2.3, .16, 2.3, '#1F6FA8', .3, brillo=.25); caja(0, .03, .42, 2.46, .12, 2.46, W, .32, brillo=.3)
    tubo(pts, .15, W); x, _, z = pts[-1]; r = math.radians(ang); cx, cz = math.cos(r), math.sin(r)
    [tubo([(x + cx * .2, -.2, z + cz * .2), (x - cx * .3 - s * cz * .42, -.2, z - cz * .3 + s * cx * .42)], .14, W) for s in (-1, 1)]
@dib(400, 460, 4.0)
def w_izq(k): flecha_([(.45, -.18, -.35), (.45, -.18, .3), (.3, -.18, .52), (-.4, -.18, .52)], 180)
@dib(400, 460, 4.0)
def w_der(k): flecha_([(-.45, -.18, -.35), (-.45, -.18, .3), (-.3, -.18, .52), (.4, -.18, .52)], 0)
@dib(400, 460, 4.0)
def w_recto(k): flecha_([(0, -.18, -.4), (0, -.18, .95)], 90)
@dib(480, 460, 3.7)
def camisa(k):
    C, D = '#2F7FA8', '#1F5F82'; caja(0, 0, -.3, 1.9, .7, 2.3, C, .28, tx='tela'); [tubo([(s * .75, 0, .6), (s * 1.3, -.05, .2), (s * 1.5, -.08, -.15)], .36, C, tx='tela') for s in (-1, 1)]; [caja(s * .3, -.36, .78, .6, .16, .28, W, .07, (0, s * 32, 0)) for s in (-1, 1)]
    caja(0, -.38, -.35, .12, .06, 1.9, D, .02); [cil(0, -.44, .4 - i * .45, .08, .06, W, .02, (90, 0, 0)) for i in range(4)]; caja(.5, -.38, .1, .5, .06, .5, D, .08)
@dib(420, 440, 3.4)
def w_trabajo(k):
    caja(0, 0, -.3, 2.4, .8, 1.7, '#8A4B28', .2, tx='madera'); caja(0, -.05, .05, 2.46, .82, .14, '#5B3420', .04); aro(0, 0, .68, .42, .1, '#5B3420', (90, 0, 0)); caja(0, -.44, -.02, .42, .1, .4, ORO, .06, brillo=.15); carita(-.46, -.55, .85)
@dib(480, 460, 3.7)
def w_rebaja(k):
    caja(0, 0, 0, 2.3, .2, 1.5, MOST, .2, (0, -10, 0)); cil(-.85, -.1, .25, .13, .2, '#5B3420', .02, (90, 0, 0)); tubo([(-.85, 0, .3), (-1.2, 0, 1.0), (-.9, 0, 1.5)], .05, W); texto('$', .2, -.13, .02, 1.25, ROJO, .03)
