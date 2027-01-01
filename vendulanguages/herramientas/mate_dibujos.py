"""Dibujos de Matemáticas (mate/img). Uso: python3 mate_dibujos.py CARPETA [--parte i/n] [--rapido] [nombres…]
Buche es un pelícano y en el pico le caben diez: cinco arriba y cinco abajo. «buche» con la boca abierta, «-ll» lleno, «-n» tranquilo."""
import sys, os, math, time
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import dibujos as d
from dibujos import *
D = d.D; D.clear()
NAR, NARC, BOCA, PLU = '#F4842B', '#FFB347', '#7E1B34', '#FFF7EA'
kit.TX.update({PLU: 'tela'})

def pelicano(ojo='', sube=0):
    """cuerpo, alas, patas y cabeza; el pico va aparte"""
    bola(0, .9, -1.1, 1.75, PLU, (1.0, .8, 1.0)); [bola(s * 1.75, .7, -.9, .95, '#E9DCC8', (.55, .7, 1.25), (0, s * -14, 0), tx='tela') for s in (-1, 1)]
    [bola(s * (1.95 + i * .07), .55, -1.55 - i * .2, .42, '#4B4A55', (.42, .7, 1.0), (0, s * (-20 + i * 9), 0), tx='tela') for s in (-1, 1) for i in range(3)]
    for s in (-1, 1): tubo([(s * .62, .4, -2.4), (s * .66, .2, -2.95)], .13, NAR); [bola(s * .66 + j * .22, -.15, -3.02, .2, NAR, (.8, 1.5, .45)) for j in (-1, 0, 1)]
    z = 1.72 + sube; bola(0, .3, z, 1.22, PLU, (1.12, .85, .98)); [tubo([(j * .1, .4, z + 1.05), (j * .2, .45, z + 1.35), (j * .5, .4, z + 1.52)], .085, '#F7D27A', tx='pelo') for j in (-1, 0, 1)]
    r = .46
    for s in (-1, 1):
        x = s * .5; g = 1.16 if ojo == 'w' else 1; bola(x, -.58, z + .26, r * g, '#FFFFFF', (1, .6, 1.05), brillo=.12)
        if ojo == 'j': bola(x, -.6, z + .24, r * 1.06, PLU, (1.03, .72, 1.03), tx='tela'); tubo([(x - .3, -.94, z + .12), (x, -.98, z + .42), (x + .3, -.94, z + .12)], .065, N); continue
        bola(x * .9, -.8, z + .24, r * .6, '#2E6E8E', (1, .4, 1), brillo=.1); bola(x * .9, -.87, z + .24, r * .4, N, (1, .4, 1), brillo=.08); bola(x * .9 - .1, -.99, z + .36, .08, '#FFFFFF', luz=1)
    [bola(s * 1.02, -.42, z - .2, .22, '#F7A58C', (1, .4, .75)) for s in (-1, 1)]

def hueco(i): return (-1.48 + (i % 5) * .74, .24 - (i // 5) * .82)          # dónde va el mango número i dentro del pico
@dib(760, 860, 7.1, (0, 0, .2))
def buche(k):
    pelicano('', .3)
    bola(0, -.25, -.3, 2.3, NAR, (1.16, .6, .78), brillo=.3); caja(0, -1.0, -.16, 4.55, 1.3, 2.42, NAR, .62, brillo=.3); caja(0, -1.3, -.16, 4.3, .9, 2.16, NARC, .42, brillo=.28); caja(0, -1.68, -.16, 3.86, .3, 1.76, BOCA, .149, brillo=.5)
    for i in range(10): x, z = hueco(i); bola(x, -1.82, z, .33, '#5E1026', (1, .25, 1.05), brillo=.6)
    bola(0, -.95, 1.2, 1.0, NARC, (1.95, .95, .34), brillo=.25); bola(0, -1.8, 1.1, .32, '#E0452C', (1.2, .7, .75), brillo=.25); [bola(s * .42, -1.6, 1.42, .09, '#B9571A', (1, .6, .5)) for s in (-1, 1)]
@dib(760, 860, 7.1, (0, 0, .2))
def buche_ll(k):
    pelicano('w', .3); bola(0, -.5, -.2, 2.3, NAR, (1.18, .66, .78), brillo=.3)
    for i in range(10): x, z = hueco(i); bola(x * 1.12, -1.42 + abs(x) * .22, z * 1.05 + .0, .5, NAR, (1, .5, 1), brillo=.3)
    bola(0, -.95, 1.2, 1.0, NARC, (1.95, .95, .34), brillo=.25); bola(0, -1.84, 1.08, .32, '#E0452C', (1.2, .7, .75), brillo=.25); tubo([(-1.8, -1.2, 1.02), (0, -1.95, .84), (1.8, -1.2, 1.02)], .05, '#A8481A')
@dib(760, 860, 7.1, (0, 0, .2))
def buche_n(k):
    pelicano('j', .3); bola(0, -.75, .6, 1.0, NAR, (1.7, .95, .85), brillo=.3); bola(0, -.95, 1.2, 1.0, NARC, (1.9, .98, .34), brillo=.25); bola(0, -1.84, 1.08, .32, '#E0452C', (1.2, .7, .75), brillo=.25); tubo([(-1.7, -1.1, 1.06), (-.9, -1.68, .8), (0, -1.86, .74), (.9, -1.68, .8), (1.7, -1.1, 1.06)], .055, '#A8481A')

def mango_(x, y, z, r=.3, giro=0):
    g = math.radians(giro); bola(x, y, z, r, '#FFC02E', (.92, .9, 1.12), (0, giro, 0), brillo=.3); bola(x - r * .22, y - r * .12, z + r * .22, r * .86, '#F2663C', (.84, .9, .92), (0, giro, 0), brillo=.3)
    tubo([(x, y, z + r), (x + r * .06, y, z + r * 1.32)], r * .09, '#6E4B2A'); bola(x + r * .4, y - r * .1, z + r * 1.22, r * .42, '#3FA055', (1.25, .35, .5), (0, -24, 0))
@dib(300, 330, 2.9, (0, 0, .12))
def mango(k): mango_(0, 0, 0, 1.0, 8)

M1, M2, M3 = '#D9A05B', '#C0843F', '#8E5A28'; kit.TX.update({M1: 'madera', M2: 'madera', M3: 'madera'})
def caja10(y=0):
    caja(0, .05 + y, -.55, 3.7, 1.9, .2, M3, .04)
    for i in range(10): mango_(-1.36 + (i % 5) * .68, (.45 if i < 5 else -.45) + y, .18 + (.42 if i < 5 else 0), .4, (-8, 6, -3, 9, 2)[i % 5])
    caja(0, 1.0 + y, .1, 3.9, .14, 1.3, M2, .05); [caja(s * 1.9, .0 + y, -.12, .14, 2.0, 1.0, M2, .05) for s in (-1, 1)]
    [caja(0, -1.0 + y, -.5 + i * .5, 3.9, .14, .4, (M1, M2)[i], .06) for i in range(2)]; [caja(s * 1.72, -1.08 + y, -.25, .26, .12, .98, M1, .04) for s in (-1, 1)]
@dib(560, 400, 4.35, (0, 0, .08), incl=24)
def caja_d(k): caja10()

# ── quien enseña y quien compra ──
@dib(600, 640, 5.1, (0, 0, -.1), ('', '-b', '-w'))
def yuli(k):
    P, H, C = '#B87750', '#241611', '#2F5BFF'; kit.TX[P] = 'piel'; kit.TX[H] = 'pelo'; kit.TX[C] = 'tela'
    cuerpo(C, .84, cuello=P); mango_(0, -.68, -1.42, .24, 8); [bola(s * .3, -.42, -.84, .2, '#FFCE1F', (1.2, .6, .4), (0, s * 22, 0), tx='tela') for s in (-1, 1)]
    cabeza(P, .88, (1.0, .92, 1.0), .34, .11, -.82, .14, 0)
    for s in (-1, 1):
        bola(s * 1.02, .2, 1.12, .58, H, (1, .95, 1.0)); [bola(s * 1.02 + .46 * math.cos(a), .1, 1.12 + .46 * math.sin(a), .24, H) for a in (i * .9 for i in range(7))]; aro(s * .78, .1, .88, .2, .08, '#FF4F8B', (0, s * 50, 0))
    bola(0, .18, .74, .88, H, (1.03, .92, .72)); [bola(-.56 + i * .28, -.52 - .1 * (1 - abs(i - 2) / 2), 1.0 + .05 * (2 - abs(i - 2)), .2, H) for i in range(5)]
    ojos(-.72, .36, .33, .27, k, '#4A2A18', P, -1.2); cejas(-.86, .76, .33, .14, H, k, .035, -.05); cachete('#D9765A', .55, -.64, .06); (boca(-.8, -.12, .3, k) if k else (bola(0, -.76, -.1, .26, '#6A1F22', (1, .35, .55)), bola(0, -.74, .03, .3, P, (1.1, .4, .42)), bola(0, -.84, -.17, .13, '#E8706B', (1, .4, .5))))
    brazos(k, C, P, .17, .88)
@dib(620, 640, 5.35, (0, 0, .12), ('', '-b'))
def iguana(k):
    V, V2 = '#58B947', '#2F8B3E'; bola(0, .3, -1.25, 1.25, V, (1, .8, 1.15)); bola(0, -.5, -1.3, .92, '#CDEB8B', (.95, .5, 1.1)); bola(0, 0, .55, 1.15, V, (1.18, .95, .82)); bola(0, -.6, .28, .92, V, (1.1, .8, .6)); [bola(s * .3, -1.28, .5, .07, V2) for s in (-1, 1)]
    for i in range(7): cil(0, .1 + i * .12, 1.62 - i * .16, .2 - i * .01, .5, '#FF8A3D', .03, (-18 - i * 6, 0, 0), .03)
    [bola(s * .95, -.2, -.05, .3, '#8FDB6B', (.5, .5, 1)) for s in (-1, 1)]; [bola(s * .6, -.3, 1.2, .5, V) for s in (-1, 1)]; ojos(-.72, 1.25, .6, .36, k, '#B3541E', V, -.9)
    if k == '-b': bola(0, -1.22, -.02, .34, '#6E1E28', (1.4, .4, .7)); bola(0, -1.34, -.14, .22, '#F2728E', (1.2, .4, .5))
    else: tubo([(-.6, -1.12, .12), (-.25, -1.3, -.06), (.25, -1.3, -.06), (.6, -1.12, .12)], .05, V2)
    for s in (-1, 1): tubo([(s * 1.05, -.1, -1.0), (s * 1.45, -.5, -1.3), (s * 1.2, -.95, -1.0)], .2, V); [bola(s * 1.2 + j * .15, -1.05, -.92, .11, V2) for j in (-1, 0, 1)]
    cil(0, .25, 1.78, .78, .1, '#FFF1C9', .04, (8, 0, 0)); cil(0, .25, 2.0, .46, .42, '#FFF1C9', .1, (8, 0, 0), r2=.4); aro(0, .25, 1.87, .47, .06, '#EB3A1B', (8, 0, 0))
@dib(620, 600, 4.9, (0, 0, -.1), ('', '-b'))
def tortuga(k):
    V, C, B = '#9BCB6B', '#B5652E', '#E39A4A'; bola(0, .55, -.75, 1.75, C, (1.02, .7, 1.02), brillo=.3); [bola(1.18 * math.cos(a), -.35, -.75 + 1.22 * math.sin(a), .4, B, (1, .4, 1), brillo=.3) for a in (i * math.tau / 8 for i in range(8))]; bola(0, -.45, -1.15, 1.2, '#F7E2A6', (.95, .5, 1.0))
    bola(0, -.5, .75, .98, V, (1.05, .92, .95)); cil(0, -.2, -.1, .5, .6, V, .1); ojos(-1.28, .95, .36, .27, k, '#3A2A20', V, -.5); aro(-.37, -1.62, .93, .33, .045, '#EB3A1B', (90, 0, 0)); aro(.37, -1.62, .93, .33, .045, '#EB3A1B', (90, 0, 0)); tubo([(-.07, -1.66, .95), (.07, -1.66, .95)], .04, '#EB3A1B')
    [bola(s * .68, -1.18, .5, .15, '#F2A07A', (1, .4, .7)) for s in (-1, 1)]; boca(-1.38, .36, .22, k)
    for s in (-1, 1): bola(s * 1.45, -.6, -1.05, .5, V, (.75, .6, 1.15), (0, s * -38, 0)); bola(s * .85, -.5, -2.15, .46, V, (1, 1, .6))
    bola(0, -.35, 1.62, .55, '#FF4F8B', (1.15, 1, .34), tx='tela'); [bola(s * .3, -.55, 1.78, .24, '#FF4F8B', (1.3, .5, .8), (0, s * 20, 0), tx='tela') for s in (-1, 1)]; bola(0, -.7, 1.75, .12, '#FFCE1F')
@dib(660, 560, 4.7, (0, 0, -.15), ('', '-b'))
def cangreja(k):
    R, R2 = '#EB3A1B', '#B82A12'; bola(0, .1, -.55, 1.5, R, (1.18, .8, .78), brillo=.22); bola(0, -.5, -.95, 1.05, '#FFC9A6', (1.0, .6, .5)); [bola(x, -.75, .28 - abs(x) * .18, .1, '#FFC9A6', (1, .5, 1)) for x in (-.75, -.35, .35, .75)]
    for s in (-1, 1): tubo([(s * .42, -.2, .4), (s * .46, -.3, .95)], .11, R)
    ojos(-.42, 1.18, .48, .33, k, '#2F7F5F', R, -.4); boca(-1.2, -.48, .3, k); [bola(s * .85, -1.02, -.35, .16, '#FF8A6B', (1, .4, .7)) for s in (-1, 1)]
    for s in (-1, 1):
        [tubo([(s * 1.3, .1, -.95 + i * .18), (s * (1.85 + i * .1), -.1, -.85 + i * .12), (s * (2.0 + i * .08), -.15, -1.6 + i * .2)], .11, R2) for i in range(3)]
        tubo([(s * 1.45, -.3, -.3), (s * 1.95, -.5, .1), (s * 1.75, -.6, .6)], .18, R); bola(s * 1.72, -.65, 1.0, .5, R, (1.0, .6, 1.05), brillo=.22); [cil(s * 1.72 + j * .24, -.65, 1.48, .2, .62, R, .05, (0, j * 16, 0), .05) for j in (-1, 1)]
    bola(-.0, .05, .72, .4, '#FFCE1F', (1.5, .8, .5), tx='tela')

def saca(n, out, rapido):
    g, k, w, h, alto, c, kw = D[n]; limpia(); g(k); viejo = kit._luz; kit._luz = lambda *a, **q: None; d.luz_noche(c); n2 = n.replace('_', '-'); f = os.path.join(out, n2 + '.webp'); q = 2 if rapido else 1
    p = {str(i): (hueco(i)[0], -1.8, hueco(i)[1]) for i in range(10)} if n == 'buche' else None
    try: r = render(f, w // q, h // q, alto / max(1, w / h) if w > h else alto, c, kw.get('incl', 7), 0, 16 if rapido else 56, p)
    finally: kit._luz = viejo
    if p: print('HUECOS', r)
    if not rapido: from color import revela; from PIL import Image; im = Image.open(f).convert('RGBA'); revela(im, 'suave').save(f, quality=86, method=6)
if __name__ == '__main__':
    a = sys.argv[1:]; out = os.path.abspath(a.pop(0)); rap = '--rapido' in a; a = [x for x in a if x != '--rapido']; i, m = 0, 1
    if '--parte' in a: j = a.index('--parte'); i, m = map(int, a[j + 1].split('/')); del a[j:j + 2]
    for n in [n for n in D if not a or n in a or n.split('-')[0] in a][i::m]: t = time.time(); saca(n, out, rap); print(n, round(time.time() - t, 1), flush=True)
