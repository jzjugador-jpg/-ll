"""Lalo el camaleón (cinco estados de color), partes del cuerpo, cara para pintar y piezas de monstruo.
Uso: python cuerpo.py CARPETA [i/n | nombre… | junta]. Al final, «junta» tiñe la cara y las piezas de monstruo de cada color."""
from heroes import *
from personajes import persona
import json
C7 = {'rojo': '#E8343F', 'azul': '#2F7BFF', 'verde': '#35B84F', 'amarillo': '#FFC61A', 'naranja': '#FF8424', 'rosa': '#FF6FB0', 'morado': '#8F55F0'}
GRIS, GR2, VER, PZA = '#B4BBC9', '#D5DAE4', '#55C24A', '#D9F5B0'
PIEL, BOC = '#F0B48E', '#D9556B'
# la nariz es el secreto: dice que no tiene color, pero cambia con lo que siente
NARIZ = {'hola': '#FF8A3D', 'feliz': '#FFC61A', 'piensa': '#8F55F0', 'senala': '#22C7B8', 'mal': '#2F7BFF', 'baile1': '#FF6FB0', 'baile2': '#FFC61A', 'achis': '#E8343F', 'sorpresa': '#FF8A3D', 'mareo': '#9BE36B', 'gafas': '#8F55F0', 'duerme': '#8FC8FF', 'nombre': '#FF5A6E'}
def lal(p, ab=False, e=1):
    """e: 1 gris · 2 cabeza · 3 y brazos y piernas · 4 y barriga y cola · 5 entero, con cresta y lunares"""
    fin = e == 5; c = VER if e >= 5 else GRIS; ca = VER if e >= 2 else GRIS; mi = VER if e >= 3 else GRIS; co = VER if e >= 4 else GRIS
    bola(0, .1, -.5, 1.05, c, (1, .95, 1.1)); bola(0, -.15, .75, 1.05, ca, (1.15, 1, .85)); bola(0, -.75, -.5, .7, PZA if e >= 4 else GR2, (.9, .6, 1.2))
    [bola(x, -.35 + abs(x) * .3, z, .15, q if fin else '#9AA3B5', (1, 1, 1)) for x, z, q in ((-.95, .1, K), (1.0, -.2, Y), (-.9, -.8, B), (.95, -.9, O))]
    for i in range(6): cil(-.75 + i * .3, .1, 1.72 - abs(i - 2.5) * .1, .18, .5 if not fin else .8, [R, O, Y, B, V, K][i] if fin else '#9AA3B5', r2=.03)
    q = {'nombre': 'feliz'}.get(p, p)
    for s in (-1, 1):
        bola(s * .85, -.45, 1.3, .5, ca); bola(s * .88, -.72, 1.35, .34, W, (1, .6, 1)); bola(s * .6, -.3, -1.65, .32, mi, (1.1, 1.4, .6))
        m = POSTURA[q if q in POSTURA else 'feliz'][0 if s > 0 else 1]; m = (m[0] * .92, m[1] - (.0 if q != 'piensa' else 0), m[2] - .15); tubo([(s * .8, -.15, -.45), (s * 1.3, -.3, (m[2] - .45) / 2 - .15), m], .17, mi); bola(*m, .25, mi)
        for k in (-1, 0, 1): bola(m[0] + k * .17, m[1] - .05, m[2] + .22 - abs(k) * .05, .1, mi)
    ojos(0, -.95, 1.36, .89, .2, {'achis': 'mal', **FELIZ}.get(q, q)); boca(0, -1.15, .42, .32, {'mareo': 'mal', **FELIZ}.get(q, q), abierta=ab)
    bola(0, -1.2, .84, .23, NARIZ[p], (1.15, .8, .9), brillo=.2)
    if q == 'gafas':
        for s in (-1, 1): caja(s * .88, -1.05, 1.36, .82, .12, .5, N, b=.05, brillo=.08); caja(s * .88 - .14, -1.12, 1.45, .18, .02, .09, '#8FB6FF', b=.01, luz=.5)
        caja(0, -1.05, 1.42, 1.0, .1, .1, N, b=.03)
    tubo([(.9, .4, -1.2), (1.8, .5, -1.4), (2.0, .5, -.7), (1.6, .5, -.5), (1.5, .5, -.9)], .17, co)
# ── partes del cuerpo: de persona, no de bicho
D = {}
def d(f): D[f.__name__] = f; return f
def mano(x, z, k=1, dedos=((-.45, .85), (-.15, 1.05), (.15, 1.0), (.45, .8))):
    caja(x, 0, z, 1.25 * k, .5 * k, 1.15 * k, PIEL, .22 * k); [tubo([(x + a * k, 0, z + .4 * k), (x + a * 1.2 * k, 0, z + (.5 + h) * k)], .155 * k, PIEL) for a, h in dedos]; tubo([(x + .5 * k, 0, z - .2 * k), (x + .95 * k, -.05, z + .1 * k), (x + 1.1 * k, -.05, z + .45 * k)], .17 * k, PIEL)
@d
def b_ojo():
    bola(0, .35, 0, 1.55, PIEL, (1.12, .5, .85)); bola(0, -.25, -.05, 1.15, W, (1.05, .42, .68)); bola(0, -.68, -.05, .52, '#7A4A24', (1, .3, 1)); bola(0, -.82, -.05, .28, N, (1, .3, 1)); bola(-.17, -.93, .15, .12, W, (1, .4, 1), luz=1)
    tubo([(-1.22, -.45, -.05), (-.7, -.7, .72), (.7, -.7, .72), (1.22, -.45, -.05)], .11, PIEL); tubo([(-1.1, -.2, 1.35), (0, -.4, 1.72), (1.1, -.2, 1.35)], .17, '#5B3420'); [tubo([(x, -.68, .5 - abs(x) * .25), (x * 1.25, -.95, .85 - abs(x) * .2)], .05, N) for x in (-.8, -.4, 0, .4, .8)]
@d
def b_nariz():
    # sobre un trozo de cara: suelta no se entiende
    bola(0, .5, .1, 1.6, PIEL, (1.1, .45, .98)); cil(0, -.2, .25, .62, 1.5, PIEL, .1, (8, 0, 0), r2=.22); bola(0, -.75, -.35, .6, '#F5A57C', (1.05, .9, .85)); [(bola(s * .58, -.45, -.48, .36, '#F5A57C', (1, .9, .8)), bola(s * .3, -.98, -.72, .15, '#8A4A35', (1.1, .7, .6)), bola(s * 1.15, -.1, -.35, .3, '#FF9FA8', (1, .4, .7))) for s in (-1, 1)]
@d
def b_boca():
    bola(0, .05, 0, 1.2, '#7A1F3D', (1.12, .3, .62)); caja(0, -.2, .42, 1.6, .3, .34, W, .1); bola(0, -.25, -.42, .62, '#FF7A93', (1.1, .5, .5))
    P = [(1.35 * math.cos(t / 12 * math.pi), -.2, .78 * math.sin(t / 12 * math.pi) + (.12 if t in (5, 7) else 0) - (.1 if t == 6 else 0)) for t in range(13)]; tubo(P, .2, BOC); tubo([(1.35 * math.cos(t / 12 * math.pi), -.2, -.85 * math.sin(t / 12 * math.pi)) for t in range(13)], .23, BOC)
@d
def b_dientes():
    for f, z in ((1, .36), (-1, -.36)):
        tubo([(-1.4, 0, z + f * .55), (0, -.35, z + f * .62), (1.4, 0, z + f * .55)], .3, '#FF8FA3')
        for i in range(6): x = -1.15 + i * .46; caja(x, -.35 + abs(x) * .18, z, .43, .3, .66, W, .12)
@d
def b_oreja():
    bola(0, .1, .1, 1.2, PIEL, (.78, .35, 1.15)); tubo([(-.45, -.3, -.95), (.55, -.35, -.5), (.95, -.35, .5), (.35, -.35, 1.35), (-.6, -.3, 1.0), (-.75, -.3, .3)], .25, PIEL); tubo([(.35, -.35, -.3), (.45, -.38, .4), (.05, -.38, .8), (-.35, -.35, .45)], .15, '#E39C77'); bola(-.1, -.3, .1, .3, '#B8694A', (.8, .4, 1.1)); bola(-.2, -.15, -1.15, .38, PIEL, (1, .7, 1))
@d
def b_pelo():
    p = '#5B2E1E'; bola(0, .3, .5, 1.3, p, (1.1, .9, .95)); [bola(-.85 + i * .42, -.72 + abs(i - 2) * .08, .85 - abs(i - 2) * .08, .42, p) for i in range(5)]
    for s in (-1, 1): tubo([(s * 1.1, .1, .6), (s * 1.4, 0, -.3), (s * 1.2, -.1, -1.2), (s * 1.45, -.1, -1.55)], .42, p)
    caja(.75, -1.05, 1.25, .75, .2, .3, K, .1, (0, 25, 0))
@d
def b_cabeza():
    p = '#5B3420'; cil(0, .1, -1.45, .42, .9, PIEL); bola(0, 0, 0, 1.35, PIEL, (1, .92, 1)); [bola(s * 1.32, .05, -.05, .3, PIEL, (.6, .8, 1)) for s in (-1, 1)]; ojos(0, -1.18, .05, .48, .2, 'ok'); boca(0, -1.17, -.55, .26, 'feliz'); bola(0, -1.26, -.18, .14, PIEL)
    bola(0, .2, .32, 1.37, p, (1.02, .95, .92)); [bola(-.75 + i * .5, -.85, .92 - abs(i - 1.5) * .06, .4, p, (1, .8, .7)) for i in range(4)]
@d
def b_brazo():
    tubo([(-1.3, 0, .75), (-.55, 0, .3), (.1, 0, -.75), (.8, 0, -.3), (.95, 0, .5)], .3, PIEL); tubo([(-1.55, 0, .95), (-.95, 0, .5)], .5, B); bola(.97, 0, .75, .4, PIEL); [tubo([(.97 + a, 0, .85), (.97 + a * 1.6, 0, 1.45 - abs(a) * .4)], .11, PIEL) for a in (-.27, -.09, .09, .27)]; tubo([(.75, -.05, .6), (.4, -.1, .95)], .12, PIEL)
@d
def b_mano(): mano(-.1, -.35); cil(-.1, 0, -1.2, .5, .8, PIEL); cil(-.1, 0, -1.6, .62, .5, R)
@d
def b_dedo():
    caja(0, 0, -.45, 1.25, .8, 1.1, PIEL, .25); tubo([(-.4, 0, 0), (-.4, 0, 1.55)], .22, PIEL); caja(-.4, -.2, 1.58, .22, .08, .26, '#FFD9C9', .03); [tubo([(x, -.4, -.05), (x, -.5, -.6)], .2, PIEL) for x in (0, .4)]; tubo([(.55, -.3, -.6), (.0, -.6, -.35), (-.35, -.6, -.3)], .2, PIEL); cil(0, 0, -1.3, .48, .8, PIEL); cil(0, 0, -1.6, .6, .5, G)
@d
def b_pierna():
    tubo([(-.55, .1, 1.5), (-.25, -.1, .5), (-.1, -.15, 0), (-.25, .1, -1.2)], .38, PIEL); tubo([(-.6, .1, 1.65), (-.35, 0, .85)], .58, B); tubo([(-.2, .05, -.75), (-.25, .1, -1.25)], .43, W); aro(-.2, .06, -.72, .41, .06, R); bola(.05, -.1, -1.55, .5, R, (1.55, 1, .7)); caja(.1, -.1, -1.83, 1.6, .9, .16, W, .06)
@d
def b_pie():
    tubo([(-.72, .1, .75), (-.7, .1, .2), (-.65, 0, -.3)], .42, PIEL); cil(-.72, .1, .95, .55, .6, B, .15); bola(.15, -.05, -.62, .72, PIEL, (1.65, .85, .6)); bola(-.7, 0, -.6, .55, PIEL, (1, .9, .8)); [bola(1.22 - i * .07, -.52 + i * .27, -.62 - (.02 * i), .27 - i * .025, PIEL) for i in range(5)]
@d
def b_barriga():
    bola(0, 0, -.2, 1.15, PIEL, (1.05, .85, 1.0)); bola(0, -.96, -.3, .12, '#B8694A', (1, .5, 1.2)); caja(0, 0, 1.0, 2.0, 1.4, 1.1, Y, .4); [tubo([(s * .9, 0, 1.2), (s * 1.6, -.1, .5)], .38, Y) for s in (-1, 1)]; [tubo([(s * 1.55, -.1, .5), (s * 1.75, -.2, -.3)], .23, PIEL) for s in (-1, 1)]; caja(0, 0, -1.35, 2.05, 1.5, .75, B, .3)
@d
def v_espejo():
    cil(0, .1, .25, 1.55, .3, Y, .1, (90, 0, 0)); cil(0, -.08, .25, 1.3, .1, '#CFEBFF', .03, (90, 0, 0), brillo=.12); [tubo([(-.6 + i * .3, -.16, .75 - i * .1), (-.15 + i * .3, -.16, 1.2 - i * .1)], .05, W, luz=.6) for i in range(2)]; [bola(1.55 * math.sin(a), -.1, .25 + 1.55 * math.cos(a), .16, W, luz=1.2) for a in [i * math.pi / 5 for i in range(10)]]; cil(0, .1, -1.55, .16, .7, Y); cil(0, .1, -1.95, .8, .2, Y, .08)
def sala(noche):
    p, q, s = ('#4B2A73', '#5A3588', '#33204F') if noche else ('#C7F2E8', '#B2EADD', '#F2B880')
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); [caja(-20 + i * 2.6, 13.7, 3, 1.1, .1, 30, q, .02, brillo=.95) for i in range(17)]; caja(0, -2, -5.6, 50, 26, 1, s, .1, brillo=.6); caja(0, 13.4, -4.4, 50, .5, 1.3, V if noche else W, .1); cil(0, 3, -5.06, 7, .12, K if noche else O, .05); cil(0, 3, -5.0, 5.6, .1, '#6B3FA0' if noche else '#FFF3D6', .04)
    for x, z, w, h, c in ((-11.4, 1.0, 1.9, 2.9, R), (-7.9, 2.6, 1.3, 1.5, Y), (7.9, 2.6, 1.3, 1.5, B), (11.4, 1.0, 1.9, 2.9, K), (-7.9, -1.0, 1.1, 1.1, G), (7.9, -1.0, 1.1, 1.1, O)):
        bola(x, 13, z, 1, c, (w * 1.16, .3, h * 1.13)); bola(x, 12.7, z, 1, '#7FA7E8' if noche else '#DDF3FF', (w * .93, .2, h * .93), brillo=.15); [bola(x + w * 1.08 * math.sin(a), 12.6, z + h * 1.06 * math.cos(a), .17, '#FFE9A0', luz=2.2 if noche else .8) for a in [i * math.pi / 6 for i in range(12)]]
    for s_, c in ((-1, V), (1, T)): cil(s_ * 12.6, 8, -4.2, 1.5, 1.8, c, .3); cil(s_ * 12.6, 8, -3.2, 1.7, .3, Y, .1)
# ── por capas: «fijo» no cambia de color, «tinte» se hace en blanco y se tiñe. Lo que no toca tapa (holdout) y no sale
def tapa(f):
    a = set(bpy.data.objects); f(); s = bpy.data.collections.get('T') or bpy.data.collections.new('T')
    for o in set(bpy.data.objects) - a: o.is_holdout = True
TB = '#F4F4F4'
CARA = {
  'base': lambda c: (cil(0, .2, -1.9, .5, 1.0, PIEL), bola(0, 0, 0, 1.5, PIEL, (1, .9, 1.08)), [bola(s * .55, -1.17, .2, .36, W, (1, .35, 1.12)) for s in (-1, 1)], [tubo([(s * .25, -1.25, .82), (s * .58, -1.2, .95), (s * .9, -1.05, .8)], .07, '#6B4A35') for s in (-1, 1)]),
  'orejas': lambda c: [(bola(s * 1.5, .1, .0, .42, c, (.6, .7, 1.1)), bola(s * 1.58, -.12, .0, .22, c, (.6, .6, 1.1))) for s in (-1, 1)],
  'pelo': lambda c: (bola(0, .3, .42, 1.58, c, (1.05, .92, .98)), [bola(-1.0 + i * .5, -.98 + abs(i - 2) * .2, 1.18 - abs(i - 2) * .1, .43, c, (1, .8, .75)) for i in range(5)], [tubo([(s * 1.45, .3, .9), (s * 1.75, .2, .2), (s * 1.6, .15, -.7)], .34, c) for s in (-1, 1)]),
  'ojos': lambda c: [(bola(s * .55, -1.29, .2, .24, c, (1, .3, 1.1))) for s in (-1, 1)],
  'nariz': lambda c: bola(0, -1.42, -.22, .25, c, (1.1, .9, .95)),
  'boca': lambda c: tubo([(-.55, -1.13, -.62), (-.25, -1.25, -.82), (.25, -1.25, -.82), (.55, -1.13, -.62)], .13, c)}
PUP = lambda: [(bola(s * .55, -1.36, .2, .12, N, (1, .3, 1.1)), bola(s * .55 - .07, -1.42, .3, .05, W, luz=1)) for s in (-1, 1)]
# pieza: (fijo, tinte, ancho, alto, encuadre)
PZ = {
  'ojo': (lambda c: (bola(0, 0, 0, 1, W, (1, .8, 1)), bola(0, -.95, -.02, .26, N, (1, .4, 1)), bola(-.14, -1.06, .14, .11, W, luz=1)), lambda c: (bola(0, -.7, -.02, .52, c, (1, .45, 1)), tubo([(-1.0, -.15, .1), (-.75, -.35, .95), (.75, -.35, .95), (1.0, -.15, .1)], .16, c)), 160, 160, 2.6),
  'nariz': (None, lambda c: (bola(0, 0, 0, .8, c, (1.15, .9, .85)), [bola(s * .3, -.62, -.3, .13, '#7A7A86') for s in (-1, 1)]), 140, 120, 1.9),
  'boca': (lambda c: (bola(0, .1, 0, .95, '#7A1F3D', (1.15, .3, .5)), [caja(-.62 + i * .41, -.18, .27, .36, .15, .34, W, .08) for i in range(4)], bola(0, -.15, -.3, .5, '#FF7A93', (1.1, .4, .4))), lambda c: tubo([(1.15 * math.cos(t / 9 * math.pi), -.1, .55 * math.sin(t / 9 * math.pi)) for t in range(19)], .15, c), 210, 130, 1.8),
  'oreja': (None, lambda c: (cil(0, 0, .1, .62, 1.9, c, .1, r2=.2), bola(0, 0, 1.05, .23, c), bola(0, -.42, -.15, .33, '#C9C9D2', (.8, .4, 1.6))), 130, 180, 3.0),
  'brazo': (None, lambda c: (tubo([(-1.4, 0, -.3), (-.4, 0, -.45), (.6, 0, .2), (.95, 0, .75)], .26, c), bola(1.0, 0, .95, .4, c), [bola(1.0 + a, 0, 1.35 - abs(a) * .3, .17, c) for a in (-.32, 0, .32)]), 210, 180, 3.0),
  'pierna': (None, lambda c: (tubo([(0, 0, 1.3), (0, 0, -.6)], .3, c), bola(.12, -.2, -.85, .5, c, (1.25, 1.2, .65)), [bola(-.25 + i * .37, -.72, -.95, .17, c) for i in range(3)]), 130, 170, 2.9),
  'cuerpo': (None, lambda c: (bola(0, 0, 0, 1.35, c, (1, .9, 1.02)), pelo(1.32, c, 240), [bola(s * .82, -1.12, -.22, .2, '#FFB3C4', (1, .4, .7)) for s in (-1, 1)]), 400, 400, 3.5)}
def pieza_(out, n, parte):
    f, t, w, h, al = PZ[n]; limpia()
    if parte == 't': f and tapa(lambda: f(TB)); t(TB)
    else: tapa(lambda: t(TB)); f(TB)
    render(f'{out}/_mp_{n}_{parte}.webp', w, h, al, (0, 0, {'pierna': .15, 'brazo': .3, 'oreja': .15}.get(n, 0)), 4, 0, 40)
def capa_(out, n):
    limpia(); [tapa(lambda k=k: CARA[k](TB)) for k in CARA if k != n]
    if n == 'ojos': tapa(PUP)
    CARA[n](TB)
    if n == 'base': PUP()
    render(f'{out}/_car_{n}.webp', 520, 560, 4.8, (0, 0, .1), 4, 0, 40)
def junta(out):
    from PIL import Image, ImageChops
    A = lambda n: Image.open(f'{out}/{n}.webp').convert('RGBA')
    def tinte(i, h):
        q = tuple(int(h[k:k + 2], 16) for k in (1, 3, 5)); r = ImageChops.multiply(i.convert('RGB'), Image.new('RGB', i.size, q)).convert('RGBA'); r.putalpha(i.getchannel('A')); return r
    for n in PZ:
        t = A(f'_mp_{n}_t')
        for c, h in {**C7, 'gris': '#B4BBC9'}.items():
            r = tinte(t, h); PZ[n][0] and r.alpha_composite(A(f'_mp_{n}_f')); r.save(f'{out}/mp_{n}_{c}.webp', quality=82)
    A('_car_base').save(f'{out}/car_base.webp', quality=86)
    for n in CARA:
        if n != 'base':
            t = A('_car_' + n)
            for c, h in {**C7, 'gris': '#C3C9D6'}.items(): tinte(t, h).save(f'{out}/car_{n}_{c}.webp', quality=82)
    f = A('foto0'); w, h = f.size; u = h / 4.0; e = A('eco-triste'); e = e.crop(e.getchannel('A').point(lambda v: 255 * (v > 30)).getbbox()); e = e.resize((round(e.width * 2.3 * u / e.height), round(2.3 * u)), Image.LANCZOS); f.alpha_composite(e, (round(w / 2 - e.width / 2), round(h / 2 - .25 * u - e.height / 2))); f.save(f'{out}/foto_e.webp', quality=88)
    v = A('v_espejo'); l = A('lal2-feliz').resize((300, 339), Image.LANCZOS); r = Image.new('L', l.size, 0); r.paste(l.getchannel('A').crop((0, 0, 300, 172)), (0, 0)); [r.paste(0, q) for q in ((0, 0, 62, 339), (232, 0, 300, 339))]; l.putalpha(r); v.alpha_composite(l.crop((62, 0, 232, 172)), (92, 78)); v.save(f'{out}/v_espejo2.webp', quality=88)
def todos():
    for e in (1, 2, 3, 4):
        for p in POSES: yield f'lal{e if e > 1 else ""}-{p}'
        for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'lal{e if e > 1 else ""}-{p}-b'
    yield from ('lal-nombre', 'lal-nombre-b', 'h_lalo', 'h_lalo-b', 'lalo_gris', *D, 'fondo-espejos-peque', 'fondo-espejos-teen')
    for n in CARA: yield '_car_' + n
    for n, z in PZ.items(): yield f'_mp_{n}_t'; yield from ([f'_mp_{n}_f'] if z[0] else [])
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q == ['junta']: junta(out); sys.exit()
    if q == ['puntos']:
        r = {}
        for g in ('ana', 'leo'):
            for t in (0, 1): limpia(); z = persona(g, t, 'feliz'); s = -1; tw = .98 if t else 1.0; ty, th = (.28, 1.5) if t else (-.55, 1.15); az = ty + th / 2 - .2; z['mano'] = (s * (tw / 2 + .62), -.2, az + .85); z['brazo'] = (s * (tw / 2 + .32), -.1, az + .42); r[f'{g}-{"teen" if t else "peque"}-feliz'] = render(f'{out}/_p.webp', 460, 620, 5.5, (0, 0, .05 if t else .1), 5, 0, 1, puntos=z)
        print(json.dumps(r)); sys.exit()
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('lal') and '-' in m or m in ('h_lalo', 'lalo_gris'):
            a, p = m.split('-') if '-' in m else (m, {'h_lalo': 'nombre', 'lalo_gris': 'mal'}[m]); e = 5 if p == 'nombre' else int(a[3:] or 1) if a[3:].isdigit() or a == 'lal' else 1
            lal(p, ab, e); render(f, 460, 520, 5.5, (.1, 0, .1), 6, 8 if p in ('mal', 'duerme') else -8, 40)
        elif m.startswith('_car_'): capa_(out, m[5:])
        elif m.startswith('_mp_'): pieza_(out, m[4:-2], m[-1])
        elif m.startswith('fondo'): sala(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, 40)
        else: D[m](); render(f, 360, 360, 4.6 if m in ('b_pelo', 'b_barriga', 'b_mano', 'b_cabeza', 'b_pierna', 'v_espejo') else 4.0, (0, 0, -.1 if m != 'b_ojo' else .2), 6, -6 if m != 'b_boca' else 0, 40)
        print('hecho', n, flush=True)
