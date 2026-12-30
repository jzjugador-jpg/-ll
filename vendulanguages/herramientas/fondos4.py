# ── Fondos de los temas de viajes: el aeropuerto, el consultorio y el mercado. Lo carga fondos.py ──
def suelo_(a, b, n=10):
    for i in range(-n, n + 1):
        for j in range(-3, 9): caja(i, j - 1, -.05, 1, 1, .1, (a, b)[(i + j) % 2], .01, brillo=.25)
def lampara_(x, y, z, c, e=100):
    tubo([(x, y, 8), (x, y, z)], .02, N); cil(x, y, z - .2, .5, .4, c, .03, r2=.12); bola(x, y, z - .37, .16, '#FFE0A0', luz=14)
    d = bpy.data.lights.new('p', 'POINT'); d.energy = e; d.color = (1, .78, .5); d.shadow_soft_size = .2; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, y, z - .7)
def aeropuerto():
    suelo_('#E9E2D2', '#C9D8DC'); caja(0, 30, 6, 60, .1, 40, '#8CCBE6', 0, luz=1.0); caja(0, 14, -.3, 60, 16, .3, '#7D8B8E', 0); [caja(-8 + i * 2.6, 9, -.1, 1.2, .2, .04, W, 0) for i in range(8)]
    for x, z, r in ((-4, 7, 1.1), (-2.9, 7.2, .8), (4.6, 8, 1.2), (3.6, 7.7, .8)): bola(x, 28, z, r, W, (1.6, 1, .7))
    # el avión, afuera
    bola(.9, 12, 1.9, 1.15, W, (2.9, .8, .82), brillo=.2); caja(.9, 11.1, 1.35, 4.6, .3, .22, ROJO, .08); [bola(-.9 + i * .6, 11.06, 2.05, .16, '#2F7FA8', (1, .4, 1.1)) for i in range(6)]; caja(3.7, 12, 3.4, .9, .2, 1.8, ROJO, .1, (0, 22, 0)); bola(-1.9, 11.4, 2.15, .36, '#2F7FA8', (1, .6, .7)); caja(1.2, 10.4, 1.3, 1.2, 2.4, .16, '#C9D2D0', .05, (0, 0, 14))
    # ventanal
    for x in (-6.6, -3.3, 0, 3.3, 6.6): caja(x, 5, 3, .18, .25, 6, W, .05)
    caja(0, 5, .35, 16, .3, .7, '#2F7FA8', .05); caja(0, 5, 5.1, 16, .3, .2, W, .05); caja(0, 5, 7.2, 16, .4, 3.6, '#F2B632', .02)
    caja(0, 4.4, 4.55, 5.2, .3, 1.15, N, .12); texto('GATES', -1.2, 4.2, 4.7, .5, '#FFD35A', .01, luz=4); texto('1 - 5', 1.3, 4.2, 4.7, .5, '#FF7A5C', .01, luz=4); [caja(-1.4 + i * .55, 4.22, 4.22, .4, .03, .1, '#7FE0C8', .02, luz=2) for i in range(6)]
    # mostrador y asientos
    caja(3.6, 3.2, .75, 3.4, 1.0, 1.5, '#2F7FA8', .12, brillo=.25); caja(3.6, 3.1, 1.55, 3.7, 1.2, .14, W, .05); caja(4.3, 3.1, 1.95, .8, .1, .6, N, .06)
    for i in range(3): x = -5 + i * 1.25; caja(x, 3.6, .72, 1.05, .9, .18, ROJO, .08); caja(x, 4.0, 1.3, 1.05, .16, 1.0, ROJO, .1); cil(x, 3.6, .33, .05, .66, CROMO, .01)
    for x in (-3.6, 3.6): lampara_(x, 2.6, 5.4, ROJO, 90)
def consultorio():
    suelo_('#F1EFE4', '#9FD0C4'); caja(0, 4.6, 5, 19, .2, 10, '#F7D9CC', .02); caja(0, 4.5, .8, 19, .14, 1.6, '#5FB3A3', .02); caja(0, 4.42, 1.64, 19, .1, .1, W, .03)
    # cartel de letras para los ojos
    caja(-1.9, 4.42, 3.6, 1.7, .08, 2.3, W, .06); [texto(t, -1.9, 4.35, 4.25 - i * .52, .55 - i * .12, N, .005) for i, t in enumerate(('E', 'O W', 'O U C H', 'A Y A Y A Y'))]
    # ventana con cactus y botiquín
    caja(1.0, 4.45, 3.6, 2.0, .1, 2.0, W, .08); caja(1.0, 4.4, 3.6, 1.7, .06, 1.7, '#9ED8EE', .03, luz=.8); caja(1.0, 4.34, 3.6, .08, .05, 1.7, W, .01); caja(1.0, 4.34, 3.6, 1.7, .05, .08, W, .01)
    caja(3.7, 4.3, 3.7, 1.5, .4, 1.7, W, .12, brillo=.2); caja(3.7, 4.08, 3.7, .24, .05, .85, ROJO, .04); caja(3.7, 4.08, 3.7, .85, .05, .24, ROJO, .04)
    # camilla y taburete
    caja(-3.9, 3.2, 1.0, 3.4, 1.3, .35, '#3F8FA0', .14, brillo=.3); caja(-5.2, 3.2, 1.3, .8, 1.1, .3, W, .13); [cil(-3.9 + a * 1.4, 3.2 + b * .45, .42, .06, .85, CROMO, .01, brillo=.12) for a in (-1, 1) for b in (-1, 1)]; caja(-3.6, 2.52, .95, 2.2, .04, .5, W, .02)
    cil(3.6, 3.0, .9, .5, .2, ROJO, .08, brillo=.25); cil(3.6, 3.0, .45, .06, .9, CROMO, .01); cil(3.6, 3.0, .05, .4, .08, CROMO, .03)
    cil(5.0, 3.7, .45, .4, .9, '#C8643C', .06, r2=.5); [tubo(p, .2, '#4C9A4E') for p in ([(5.0, 3.7, .8), (5.0, 3.7, 2.3)], [(5.0, 3.7, 1.4), (5.45, 3.7, 1.5), (5.5, 3.7, 2.0)], [(5.0, 3.7, 1.2), (4.6, 3.7, 1.3), (4.55, 3.7, 1.75)])]
    for x in (-3, 0, 3): lampara_(x, 2.2, 5.5, '#3F8278', 95)
def mercado():
    suelo_('#EBCB92', '#E2BE80'); caja(0, 14, 5, 60, .1, 30, '#8FD6EE', 0, luz=1.0)
    for x, c, h in ((-6, '#E0573E', 5), (-3.4, '#F2B632', 6.2), (3.5, '#3F8FA0', 5.6), (6.2, '#E98CA0', 4.8)): caja(x, 9, h / 2, 2.4, 2, h, c, .06); [caja(x + a * .6, 7.97, h - 1.1 - b * 1.3, .5, .06, .75, '#FFF3D6', .03) for a in (-1, 1) for b in range(3)]
    # el puesto: mostrador, toldo de rayas y mercancía colgada
    caja(0, 3.6, .8, 8.4, 1.4, 1.6, '#8A5A2E', .06, tx='madera'); caja(0, 3.4, 1.66, 8.8, 1.8, .16, '#B98148', .05, tx='madera'); [caja(-3.6 + i * .9, 2.86, .8, .46, .06, 1.3, ('#E8492F', '#F2B632', '#2F7FA8', '#5E9E6E')[i % 4], .03) for i in range(9)]
    for x in (-4.3, 4.3): cil(x, 3.0, 2.6, .1, 5.2, '#8A5A2E', .02); cil(x, 4.4, 2.6, .1, 5.2, '#8A5A2E', .02)
    for i in range(12): caja(-4.4 + i * .8, 3.3, 5.05, .8, 2.7, .12, ('#E8492F', W)[i % 2], .03, (18, 0, 0)); bola(-4.4 + i * .8, 1.98, 4.55, .4, ('#E8492F', W)[i % 2], (1, .16, .7))
    tubo([(-4.2, 3.8, 4.1), (0, 3.8, 3.85), (4.2, 3.8, 4.1)], .025, '#5B3420')
    for x, c in ((-3.2, '#2F7FA8'), (-1.7, '#E98CA0'), (1.7, '#5E9E6E'), (3.2, '#F2B632')): caja(x, 3.8, 3.3, .8, .2, 1.05, c, .1); [caja(x + s * .5, 3.8, 3.6, .4, .2, .4, c, .1, (0, s * 35, 0)) for s in (-1, 1)]
    for k, (x, c) in enumerate(((-3.4, '#F2B632'), (-2.2, '#C9402E'), (2.3, '#7FB04E'), (3.5, '#EE8A3A'))):
        caja(x, 3.0, 1.9, 1.0, .8, .3, '#D9B98C', .06); [bola(x - .3 + (i % 3) * .3, 2.85 + (i // 3) * .28, 2.12, .18, c, brillo=.2) for i in range(6)]
    for i in range(14): caja(-5.2 + i * .8, 6, 6.2 - .5 * math.sin(i / 13 * math.pi), .5, .03, .5, ('#E8492F', '#F2B632', '#3F8FA0', '#5E9E6E')[i % 4], .02, (0, 45, 0))
mercado.luz = 'sol'
E['aeropuerto'] = (aeropuerto, (0, -4.6, 2.8), (0, 4, 2.7), 33, (.6, .8, .95), .55)
E['consultorio'] = (consultorio, (0, -4.6, 2.8), (0, 4, 2.7), 33, (.7, .75, .7), .5)
E['mercado'] = (mercado, (0, -5.0, 2.8), (0, 4, 2.7), 33, (.75, .85, .95), .6)
