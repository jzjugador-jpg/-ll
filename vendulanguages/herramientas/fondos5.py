# ── Lugares que reaccionan a lo que dices: el bus encendido, el atardecer de la telenovela y el espacio. Lo carga fondos.py ──
def bus_on():
    """El mismo bus con la llave puesta: puerta abierta, luces prendidas por dentro"""
    global caja; vieja = caja
    def otra(x, y, z, sx, sy, sz, c, *a, **k):
        if c == '#8FD3EE': c, k['luz'] = '#FFD27A', 1.5
        return vieja(x, y, z, sx, sy, sz, c, *a, **k)
    caja = otra; LUGAR['dentro'] = dentro_
    try: bus('dentro')
    finally: caja = vieja; LUGAR.pop('dentro')
def dentro_():
    cielo('#4FC3E8', 1.0); caja(0, 9, 3.4, 9, .2, 7, '#F6E3B8', 0); caja(0, 7, .5, 8, 4.4, .3, '#7A4A2E', .02); caja(0, 7, 5.6, 8, 4.4, .2, '#F6F1E4', 0)
    [(caja(x, y, 1.35, .85, .7, .4, '#C93A26', .12), caja(x, y + .35, 2.05, .85, .2, 1.3, '#C93A26', .12)) for x in (-.75, .75) for y in (6.4, 8.0)]; [cil(x, 5.9, 3.0, .035, 5, CROMO, .01, brillo=.1) for x in (-.95, .95)]
    [bola(-1 + i * .4, 5.6, 4.35 - .12 * math.sin(i / 5 * math.pi), .11, CASA[i], luz=2.5) for i in range(6)]; caja(0, 5.0, .55, 2.2, .7, .25, CROMO, .05, brillo=.2); punto(0, 6.4, 4.0, 260, (1, .8, .45), .3); punto(0, 3.4, 2.4, 90, (1, .75, .4), .3)
def ocaso():
    caja(0, 40, 14, 90, .1, 30, '#E2607A', 0, luz=.9); [caja(0, 39.8 - i * .1, 1 + h / 2, 90, .1, h, c, 0, luz=1.0) for i, (h, c) in enumerate(((15, '#F07A62'), (10, '#FF9A4E'), (5.5, '#FFC05A')))]
    bola(0, 38, 4.4, 5.2, '#FFE9A0', (1, .1, 1), luz=5); caja(0, 28, -.12, 90, 34, .1, '#C2566A', 0, brillo=.06); [caja(math.sin(i * 2.3) * .7, 30 - i * 1.6, -.02, 5.6 - i * .28, .3, .06, '#FFE9A0', .02, luz=3) for i in range(12)]
    caja(0, 2, -.1, 60, 15, .2, '#E9A877', .05); [bola(x, 9.4, -.02, 1.6, '#FFE3CF', (1.6, .3, .06)) for x in (-8, -4, 0, 4, 8)]; palma(-4.0, 6, 5.2, 1.35); palma(4.6, 7.5, 5.0, 1.25)
    [bola(x, 36, z, r, '#FFB6A0', (2.6, .4, .4), luz=.7) for x, z, r in ((-9, 13, 1.3), (8, 15, 1.5), (-3, 18, 1.0))]; [bola(-3.4 + i * .9, 2.0 + (i * 5 % 4) * .7, .05, .13, '#D6334C', (1.4, 1, .3)) for i in range(9)]
ocaso.luz = 'ocaso'
def espacio():
    cielo('#0B1030', .5); estrellas(150, 39, -12, 30, 5); bola(0, 22, -13.5, 14, '#2F8FD0', luz=.18, brillo=.3); [bola(x, y, z, r, '#6FBF63', (1.5, .6, .8), luz=.12) for x, y, z, r in ((-4, 9.6, -5.4, 2.3), (3.2, 9.4, -4.6, 2.0), (7, 11, -6.5, 2.2), (-.4, 9.2, -8, 2))]; [bola(x, y, z, r, W, (2.4, .4, .4), luz=.35) for x, y, z, r in ((-2, 7.6, -3.4, .7), (4.6, 7.8, -4.8, .7), (-6.4, 8.4, -5.2, .8))]
    bola(-7.5, 34, 13, 1.6, '#F2A65A', luz=.35); aro(-7.5, 34, 13, 2.7, .22, '#F6DFA8', (62, 18, 0), luz=.5); bola(8.2, 34, 9, .9, '#E8573E', luz=.35); punto(-5, -3, 9, 900, (1, .95, .85), 2)
E['bus_on'] = (bus_on, (0, -4.6, 2.7), (0, 4, 2.85), 32, (.65, .8, .95), .7)
E['ocaso'] = (ocaso, (0, -5.4, 2.4), (0, 6, 2.6), 32, (1, .55, .45), .8)
E['espacio'] = (espacio, (0, -5.4, 2.4), (0, 6, 2.6), 32, (.12, .16, .4), .5)
