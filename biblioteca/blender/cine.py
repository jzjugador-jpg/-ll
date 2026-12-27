"""Clic, la cámara de cine que es testigo; el plató, los objetos de rodaje y las dos fotos para hablar.
Uso: python cine.py CARPETA [i/n | nombres…]"""
from heroes import *
from personajes import persona
CR, CAR, NEG = '#FFF1D6', '#E4573D', '#2A2F4A'
def rollo(x, z, r=.78, c=T):
    cil(x, .1, z, r, .42, NEG, .08, (90, 0, 0)); cil(x, -.14, z, r * .86, .12, c, .05, (90, 0, 0)); [cil(x + math.sin(a) * r * .5, -.23, z + math.cos(a) * r * .5, r * .2, .1, NEG, .03, (90, 0, 0)) for a in [k * math.pi * 2 / 5 for k in range(5)]]; bola(x, -.24, z, r * .16, Y, (1, .5, 1))
def ojo1(p):
    q = {'achis': 'mal', 'gafas': 'gafas', **FELIZ}.get(p, p); cil(0, -.95, .3, 1.08, .55, NEG, .12, (90, 0, 0)); aro(0, -1.24, .3, .96, .13, Y, (90, 0, 0)); y = -1.32
    if q in ('mal', 'mareo', 'duerme', 'gafas'):
        bola(0, -1.18, .3, .86, '#BFE6FF' if q != 'mareo' else '#D8F7C0', (1, .22, 1))
        if q == 'mal': tubo([(-.5, y - .08, .55), (.4, y - .12, .28), (-.5, y - .08, .0)], .12, NEG)
        elif q == 'duerme': tubo([(-.52, y - .08, .38), (0, y - .12, -.05), (.52, y - .08, .38)], .12, NEG)
        elif q == 'mareo': tubo([(math.cos(t * .7) * t * .045, y - .1, .3 + math.sin(t * .7) * t * .045) for t in range(14)], .08, NEG)
        else: caja(0, y - .12, .38, 1.95, .2, .85, N, .12, brillo=.08); caja(-.4, y - .24, .52, .5, .02, .16, '#8FB6FF', .01, luz=.5); tubo([(-1.0, y, .45), (-1.35, -.6, .5)], .07, N); tubo([(1.0, y, .45), (1.35, -.6, .5)], .07, N)
    else:
        k = {'sorpresa': 1.12, 'feliz': 1.18}.get(q, 1); dx, dz = {'piensa': (.2, .24), 'senala': (.24, 0), 'feliz': (0, .16)}.get(q, (0, .02)); bola(0, -1.18, .3, .86, W, (1, .26, 1), luz=.1); bola(dx, -1.4, .3 + dz, .47 * k, '#2F9BE8', (1, .25, 1)); bola(dx, -1.5, .3 + dz, .27 * k, NEG, (1, .25, 1)); bola(dx - .16, -1.57, .48 + dz, .12, W, (1, .4, 1), luz=1)
        if q == 'feliz':  # el párpado de abajo sube: ojo que se ríe
            bola(dx + .17, -1.6, .22 + dz, .07, W, (1, .4, 1), luz=1)
            for i in range(5): z = -.42 + i * .1; w = math.sqrt(.84 ** 2 - (z - .22) ** 2) * .95; tubo([(-w, -1.36, z - .02), (0, -1.62, z + .22), (w, -1.36, z - .02)], .1, CAR)
        if q == 'piensa': tubo([(-.8, -1.35, .85), (.0, -1.5, 1.0), (.8, -1.35, 1.35)], .13, CAR)
def cli(p, ab=False):
    caja(0, .1, .0, 2.5, 1.5, 2.6, CAR, .35); caja(0, -.62, -.98, 2.2, .3, .62, CR, .16); caja(0, .1, 1.3, 2.0, 1.2, .22, CR, .1); rollo(-.72, 2.05); rollo(.8, 1.92, .66, K)
    bola(1.0, -.68, 1.02, .15, '#FF2D3F', luz=1.6); ojo1(p); q = {'mareo': 'mal', 'gafas': 'ok', **FELIZ}.get(p, p); boca(0, -.86, -.95, .27, q, abierta=ab)
    if p in ('achis', 'mareo'):  # se le sale la película
        P = [(0, -.95, -1.1), (.3, -1.3, -1.5), (.9, -1.35, -1.35), (1.4, -1.3, -1.9)]; tubo(P, .17, NEG); [bola(x, -1.5 + abs(x) * .05, z + .02, .07, W, (1, .5, 1)) for x, z in ((.18, -1.4), (.5, -1.5), (.85, -1.4), (1.15, -1.6))]
    for s, m in zip((1, -1), POSTURA[p]): m = (m[0] * .98, m[1], m[2]); tubo([(s * 1.2, 0, -.35), (s * 1.6, -.15, (m[2] - .35) / 2 - .15), m], .15, NEG); bola(*m, .27, CR)
    for x, y in ((-.95, -.1), (0, .5), (.95, -.1)): tubo([(x * .55, y, -1.25), (x, y - .1, -2.3)], .14, M); bola(x, y - .15, -2.42, .24, Y, (1.1, 1.2, .7))
D = {}
def d(f): D[f.__name__] = f; return f
@d
def claqueta():
    caja(0, 0, -.45, 3.4, .35, 2.1, NEG, .12); [caja(0, -.2, z, 2.9, .05, .05, W, .01) for z in (-.35, -.85)]; caja(.45, -.2, -1.1, .05, .05, .45, W, .01)
    for z, g in ((.75, 0), (1.35, 16)):
        caja(.05 if g else 0, 0, z, 3.4, .35, .42, W, .06, (0, -g, 0)); [caja(-1.2 + i * .8, -.03, z + (-1.2 + i * .8) * math.sin(math.radians(g)), .36, .36, .43, NEG, .02, (0, -g + 20, 0)) for i in range(4)]
    texto('ACCIÓN', 0, -.22, .15, .52, Y, .02)
@d
def crono():
    cil(0, 0, -.25, 1.55, .5, Y, .15, (90, 0, 0)); cil(0, -.25, -.25, 1.28, .1, W, .03, (90, 0, 0)); cil(0, 0, 1.5, .25, .5, NEG); cil(0, 0, 1.8, .42, .25, CAR, .08); [caja(s * 1.15, 0, 1.05, .34, .3, .4, CAR, .1, (0, s * 45, 0)) for s in (-1, 1)]
    [bola(1.05 * math.sin(a), -.33, -.25 + 1.05 * math.cos(a), .09 if i % 3 else .15, NEG, (1, .4, 1)) for i, a in enumerate([k * math.pi / 6 for k in range(12)])]; tubo([(0, -.4, -.25), (.55, -.4, .4)], .08, CAR); bola(0, -.42, -.25, .16, NEG)
@d
def cinta():
    rollo(-.5, .55, 1.25); tubo([(.6, -.05, .0), (1.2, -.15, -.9), (.4, -.25, -1.35), (-.5, -.3, -1.2)], .02, NEG)
    for i in range(4): x = -1.35 + i * .95; caja(x, -.3, -1.35, .93, .1, 1.05, NEG, .03); caja(x, -.37, -1.35, .7, .04, .55, (Y, K, T, O)[i], .03); [caja(x + q * .3, -.37, -1.35 + s * .42, .14, .04, .12, W, .02) for q in (-1, 0, 1) for s in (-1, 1)]
@d
def cinta_rota():
    cinta(); caja(.56, -.42, -1.35, .75, .05, .6, '#05060E', .02); [tubo([(.35, -.47, -1.55), (.75, -.47, -1.15)], .05, R), tubo([(.35, -.47, -1.15), (.75, -.47, -1.55)], .05, R)]
@d
def fantasma():
    c = '#F7F9FF'; bola(0, 0, .75, 1.25, c, (1, .9, 1)); cil(0, 0, -.25, 1.42, 2.0, c, .2, r2=1.22); [bola(math.cos(a) * 1.12, math.sin(a) * 1.0, -1.25, .42, c) for a in [k * math.pi / 4 for k in range(8)]]
    [bola(s * .45, -1.1, .85, .24, N, (.85, .4, 1.2)) for s in (-1, 1)]; [bola(s * .8, -1.0, .45, .18, '#FF9FB0', (1, .3, .7)) for s in (-1, 1)]; bola(0, -1.18, .28, .22, N, (1, .35, 1.1)); [tubo([(s * 1.1, -.2, .1), (s * 1.75, -.4, .5)], .25, c) for s in (-1, 1)]
@d
def sabana():
    c = '#F7F9FF'; caja(0, 0, -.7, 2.8, 2.0, .5, c, .24); caja(.05, 0, -.25, 2.7, 1.9, .48, '#DDE8FA', .23); caja(-.05, 0, .2, 2.75, 1.95, .48, c, .23); [bola(x, -.95, z, .15, q, (1, .3, 1)) for x, z, q in ((-.9, .2, K), (0, .2, T), (.9, .2, Y), (-.5, -.7, O), (.5, -.7, V))]
@d
def carta_sello():
    caja(0, 0, 0, 3.4, .2, 2.3, CR, .08); tubo([(-1.6, -.14, 1.05), (0, -.18, -.15), (1.6, -.14, 1.05)], .05, '#D9B98A'); cil(0, -.2, -.2, .5, .16, R, .06, (90, 0, 0)); texto('J', 0, -.3, -.2, .55, W, .02)
@d
def percha():
    tubo([(0, 0, 1.3), (0, 0, 1.75), (.35, 0, 1.85), (.4, 0, 1.5)], .08, NEG); caja(0, .05, -.2, 2.2, .7, 2.4, NEG, .3); [tubo([(s * .85, 0, .75), (s * 1.35, 0, -.9)], .33, NEG) for s in (-1, 1)]; cil(0, -.33, .55, .7, .1, W, .02, (90, 0, 0), None); caja(0, -.38, .2, .8, .1, 1.5, W, .1); caja(0, -.46, .05, .26, .08, 1.1, R, .08); caja(0, -.48, .72, .75, .16, .32, R, .1); [bola(0.55, -.36, z, .08, Y) for z in (-.5, -.9)]
@d
def lluvia():
    [bola(x, 0, z, r, '#B9C7DD', (1, .8, .9)) for x, z, r in ((-1, .75, .72), (0, 1.1, .95), (1, .75, .72), (0, .55, .75), (-.5, .55, .6), (.5, .55, .6))]
    [bola(x, -.72, .85, .13, NEG) for x in (-.36, .36)]; tubo([(-.2, -.78, .5), (0, -.8, .58), (.2, -.78, .5)], .05, NEG)
    for i, (x, z) in enumerate(((-1.1, -.5), (-.4, -.9), (.35, -.5), (1.05, -.95), (-.8, -1.4), (.65, -1.55))): bola(x, -.2, z, .17, '#3FA9F5', (.8, .8, 1.5), luz=.3)
def cine(noche):
    p, q, s = ('#3A1F4F', '#472861', '#2A1838') if noche else ('#FFE3C2', '#FFD6A8', '#C98B5A'); t = '#B3263C' if noche else '#E4573D'
    caja(0, 14, 3, 60, .4, 30, p, .01, brillo=.95); [caja(-15 + i * 3, 13.7, 3, 1.4, .1, 30, q, .02, brillo=.95) for i in range(11)]; caja(0, -2, -5.6, 50, 26, 1, s, .1, brillo=.6); cil(0, 3, -5.06, 7, .12, V if noche else T, .05)
    for s_ in (-1, 1): [tubo([(s_ * (13.6 - i * .72), 10, 8), (s_ * (13.5 - i * .66), 9.9, 1), (s_ * (13.7 - i * .5), 10, -5)], .47, t if i % 2 else '#D13F2C' if not noche else '#961E32') for i in range(6)]
    [bola(-13 + i * 2.17, 9.4, 6.2, 1.25, t, (1, .5, .75)) for i in range(13)]
    for s_, c in ((-1, Y), (1, T)):
        cil(s_ * 8.9, 8, -2.7, .1, 4.6, NEG); [tubo([(s_ * 8.9, 8, -4.0), (s_ * 8.9 + k * .8, 7.6, -5.0)], .08, NEG) for k in (-1, 1)]; cil(s_ * 8.7, 7.8, .1, .95, 1.3, NEG, .1, (0, s_ * 70, 0), r2=.6); bola(s_ * 8.05, 7.6, -.1, .75, '#FFF0B0', (.5, 1, 1), luz=2.4 if noche else 1.2)
    caja(-12.3, 7, -4.1, 2.4, 1.6, 2.2, M, .15); caja(12.3, 7, -4.1, 2.4, 1.6, 2.2, B, .15); caja(12.2, 7, -2.5, 1.8, 1.4, 1.2, O, .15)
# ── fotos para hablar: hay algo que contar, no solo que nombrar
def comedor():
    caja(0, 6, 1, 20, .3, 14, '#CFEAF5', .01, brillo=.95); caja(0, 1, -3.5, 20, 11, .6, '#E9D3B0', .05); [caja(x, 5.7, 2.2, 2.6, .15, 1.9, W, .1) and caja(x, 5.6, 2.2, 2.2, .1, 1.5, '#8FD0FF', .05) for x in (-4.6, 0, 4.6)]
    for q, x, p in (('ana', -4.3, 'feliz'), ('leo', -2.6, 'feliz'), ('nico', -.9, 'feliz')): grupo(lambda q=q, p=p: persona(q, 0, p), x, .7, -.75)
    caja(-2.6, -1.4, -1.5, 5.6, 1.5, .28, Y, .1); [cil(x, -1.4, -2.4, .12, 1.7, NEG) for x in (-5, -.2)]; caja(3.6, -1.4, -1.5, 2.6, 1.5, .28, T, .1); [cil(x, -1.4, -2.4, .12, 1.7, NEG) for x in (2.6, 4.6)]
    grupo(lambda: persona('sara', 0, 'mal'), 3.6, .7, -.75)
    for x in (-4.3, -2.6, -.9, 3.6): caja(x, -1.7, -1.28, 1.25, .9, .1, W, .05); cil(x - .2, -1.7, -1.18, .33, .1, '#F7F2E6'); tubo([(x - .35, -1.75, -1.05), (x - .05, -1.75, -1.05)], .11, '#C9803A'); cil(x + .42, -1.7, -1.05, .11, .35, '#8FD0FF')
def parada():
    caja(0, 6, 1, 20, .3, 14, '#8DA3BF', .01, brillo=.95); [caja(-6 + i * 2.4, 5.5, -.2 + (i % 3) * .5, 1.9, .3, 5 + (i % 3), ('#7C8FAE', '#6F82A3', '#8798B5')[i % 3], .05) or [caja(-6 + i * 2.4 + a, 5.3, z, .4, .05, .5, '#FFE9A0', .03, luz=.7) for a in (-.45, .45) for z in (.2, 1.3)] for i in range(6)]
    caja(0, 0, -3.4, 20, 9, .6, '#7E8798', .05); caja(-.9, -1, -2.95, 9.6, 3, .3, '#C9CED8', .08)
    caja(-1.8, .9, .9, 6.2, 2.2, .28, R, .1); [cil(x, 1.2, -1.0, .1, 3.8, NEG) for x in (-4.7, 1.1)]; caja(-1.8, 1.4, -.6, 5.6, .08, 2.6, '#CDEBFF', .02); caja(-1.8, .5, -2.05, 4.2, .7, .2, M, .06)
    grupo(lambda: persona('ana', 1, 'feliz'), -3.3, .62, -.95); grupo(lambda: persona('nico', 1, 'mal'), -.3, .62, -.95)
    cil(1.75, .5, -.6, .09, 4.6, NEG); cil(1.75, .4, 1.6, .75, .15, B, .05, (90, 0, 0)); texto('BUS', 1.75, .28, 1.6, .5, W, .02)
    grupo(lambda: persona('sara', 1, 'sorpresa'), 3.7, .62, -.95); tubo([(4.32, -.7, -1.1), (4.32, -.7, 1.2)], .06, NEG); cil(3.95, -.7, 1.35, 1.45, .7, K, .05, r2=.08); bola(3.95, -.7, 1.72, .1, NEG)
    random.seed(4); [tubo([(x, -3, z), (x - .12, -3, z - .42)], .025, '#E4F3FF', luz=.4) for x, z in [(random.uniform(-6.5, 6.5), random.uniform(-3, 3.8)) for _ in range(75)]]; [cil(x, -2.6, -3.08, r, .04, '#A9C4DE', .01) for x, r in ((2.6, .8), (5.6, .5), (-5.6, .6))]
def todos():
    for p in POSES: yield 'cli-' + p
    for p in ('hola', 'feliz', 'piensa', 'senala', 'gafas'): yield f'cli-{p}-b'
    yield from (*D, 'foto_comedor', 'foto_parada', 'fondo-cine-peque', 'fondo-cine-teen')
if __name__ == '__main__':
    out = os.path.abspath(sys.argv[1]); L = list(todos()); q = sys.argv[2:]
    if q and '/' in q[0]: i, n = map(int, q[0].split('/')); L = L[i::n]
    elif q: L = q
    ms = int(os.environ.get('MS', 40))
    for n in L:
        limpia(); ab = n.endswith('-b'); m = n[:-2] if ab else n; f = f'{out}/{n}.webp'
        if m.startswith('cli-'): p = m[4:]; cli(p, ab); render(f, 460, 520, 5.7, (.1, 0, .2), 6, 8 if p in ('mal', 'duerme') else -10, ms)
        elif m.startswith('foto_'): (comedor if m == 'foto_comedor' else parada)(); render(f, 960, 600, 7.0, (0, 0, .2), 5, 0, ms)
        elif m.startswith('fondo'): cine(m.endswith('teen')); render(f, 1600, 900, 13.6, (0, 0, 0), 4, 0, ms)
        else: D[m](); render(f, 420, 420, 4.6, (0, 0, .1), 8, -12, ms)
        print('hecho', n, flush=True)
