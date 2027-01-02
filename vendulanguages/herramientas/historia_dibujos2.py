"""Más dibujos de Historia: la gente, los objetos y los animales de las clases de 1498 a 1821. Se usa igual que historia_dibujos.py."""
import historia_dibujos as h
from historia_dibujos import *
D.clear()
T1, T2, T3, CLARA = '#A9653C', '#8A4E2C', '#5F3621', '#E0A37A'; ORO, HIERRO = '#F2B632', '#8C93A3'
kit.TX.update({T1: 'piel', T2: 'piel', T3: 'piel', CLARA: 'piel', ORO: 'metal', HIERRO: 'metal'})

def persona(k, P, ropa, H='#231714', ceja=None, labio='#7A2A1E', manos=True, iris='#3A2417'):
    """de la cintura para arriba: cuerpo, cabeza, cara y las manos juntas. El pelo y el traje los pone cada quien"""
    kit.TX[ropa] = 'tela'; kit.TX[H] = 'pelo'; cuerpo(ropa, .98, cuello=P); [bola(s * .98, .02, -1.28, .36, ropa, (1, .9, .8)) for s in (-1, 1)]
    bola(0, -.04, .3, .96, P, (1.04, .9, 1.02)); [bola(s * .96, .05, .28, .18, P, (.6, .8, 1.1)) for s in (-1, 1)]; bola(0, -.86, .16, .15, P, (1.05, 1.0, .85))
    [(bola(x, -.84, .36, .27, W, (1, .55, 1.02), brillo=.2), bola(x * .96, -.95, .36, .15, iris, (1, .4, 1), brillo=.15), bola(x * .96, -.99, .36, .08, N, (1, .4, 1), brillo=.1), bola(x * .96 - .054, -1.01, .43, .035, W, luz=1)) for x in (-.35, .35)]; cejas(-.86, .71, .36, .15, ceja or H, k, .045, -.05); [bola(s * .58, -.64, .04, .19, '#D9714A' if P != T3 else '#8E4630', (1, .4, .75)) for s in (-1, 1)]; (boca(-.8, -.18, .34, k) if k == '-b' else tubo([(-.24, -.78, -.2), (0, -.86, -.17), (.24, -.78, -.2)], .05, labio) if k == '-s' else tubo([(-.34, -.73, -.06), (-.18, -.84, -.2), (0, -.88, -.24), (.18, -.84, -.2), (.34, -.73, -.06)], .05, labio))
    if manos:
        for s in (-1, 1): tubo([(s * 1.02, .0, -1.15), (s * 1.3, -.3, -1.7), (s * .62, -.85, -1.78)], .25, ropa); bola(s * .48, -.92, -1.78, .24, P, (1, .8, 1)); [tubo([(s * .44, -1.0, -1.66 - j * .11), (s * .2, -1.08, -1.7 - j * .12)], .068, P) for j in range(3)]
def casco(H, a=1.0, flequillo=True):
    """pelo pegado a la cabeza"""
    bola(0, .22, .46, 1.04 * a, H, (1.03, .86, 1.0)); bola(0, .0, .96, .82, H, (1.04, .94, .46)); flequillo and [bola(-.6 + i * .3, -.6 - .08 * (1 - abs(i - 2) / 2), .98 - .05 * abs(i - 2), .22, H, (1, .6, .9)) for i in range(5)]
def melena(H, z=-1.3): [tubo([(s * .86, .1, .6), (s * 1.02, .0, -.2), (s * .94, -.2, z)], .22, H) for s in (-1, 1)]
def collar(cs, r=.62, z=-.76, n=15, t=.085):
    for i in range(n): a = math.pi * (1.1 + .8 * i / (n - 1)); bola(r * math.cos(a), -.16 + .66 * r * math.sin(a), z + .22 * abs(math.cos(a)), t, cs[i % len(cs)], brillo=.25)
def pluma_(x, y, z, l, c, inc=0, punta=None): bola(x + math.sin(math.radians(inc)) * l * .5, y, z + l * .5, l * .5, c, (.26, .12, 1), (0, inc, 0), tx='tela'); punta and bola(x + math.sin(math.radians(inc)) * l * .82, y - .02, z + l * .84, l * .17, punta, (.7, .36, 1), (0, inc, 0), tx='tela')
B_ = dict(w=640, h=640, alto=4.75, c=(0, 0, -.28))

# ── 1498 ──
@dib(**B_, caras=('', '-b'))
def marino(k):
    H = '#7A4A2A'; persona(k, CLARA, '#F3E6CC', H, iris='#2E6E8E'); casco(H, .98); [bola(x, -.66 - .1 * (1 - abs(x)), -.38 - .12 * (1 - abs(x)), .26, H, (1, .6, .9)) for x in (-.66, -.4, -.14, .14, .4, .66)]; bola(0, -.8, -.18, .2, CLARA, (1.5, .4, .55)); (boca(-.9, -.18, .24, k) if k else tubo([(-.24, -.9, -.12), (0, -.95, -.2), (.24, -.9, -.12)], .045, '#7A2A1E'))
    C = '#D8392B'; kit.TX[C] = 'tela'; bola(0, .1, 1.1, .92, C, (1.06, 1.0, .58)); aro(0, .06, .98, .9, .13, C, (6, 0, 0)); [caja(0, -.72 + j * .02, -1.1 - j * .24, .3, .1, .06, '#8A5A33', .02) for j in range(3)]
@dib(**B_, caras=('', '-b'))
def paria(k):
    persona(k, T1, '#F7E9CF', '#1E1513'); casco('#1E1513'); melena('#1E1513', -1.15); collar(('#FFFDF6',), .6, -.74, 17, .09); collar(('#FFFDF6', '#E0337A'), .8, -1.02, 19, .075); [tubo([(s * .44, -.79, .1), (s * .72, -.66, .16)], .03, '#C8381E') for s in (-1, 1)]; bola(.86, -.3, .78, .2, '#F0452B', (1, .6, 1)); [bola(.86 + .22 * math.cos(a), -.36, .78 + .22 * math.sin(a), .13, '#FF6FAE', (1, .5, 1)) for a in (i * math.tau / 5 for i in range(5))]
@dib(460, 400, 3.5, (0, 0, .05), incl=16)
def tamborin(k): cil(0, 0, 0, 1.35, 1.1, '#D8392B', .1); [tubo([(1.38 * math.cos(a), 1.38 * math.sin(a), -.5), (1.38 * math.cos(a + .22), 1.38 * math.sin(a + .22), .5), (1.38 * math.cos(a + .44), 1.38 * math.sin(a + .44), -.5)], .04, ORO) for a in (i * math.tau / 14 for i in range(14))]; [aro(0, 0, z, 1.37, .11, ORO) for z in (-.55, .55)]; cil(0, 0, .6, 1.28, .08, '#FFF3DC', .03)
@dib(360, 420, 3.3, (0, 0, 0), incl=6)
def escudo(k): bola(0, 0, 0, 1.4, '#C0843F', (.86, .2, 1.05)); [aro(0, -.22 - i * .03, 0, 1.0 - i * .34, .07, c, (90, 0, 0)) for i, c in enumerate(('#7A2A1E', '#F2B632'))]; bola(0, -.3, 0, .2, '#F0452B', (1, .5, 1)); [pluma_(x, .05, -1.3, -.0 + .5, c, 180) for x, c in ((-.4, '#F0452B'), (0, '#FFCE1F'), (.4, '#2F5BFF'))]
@dib(360, 400, 3.3, (0, 0, .1), incl=18)
def balde(k): cil(0, 0, -.2, .82, 1.5, M1, .06, r2=1.1); [aro(0, 0, z, r, .06, HIERRO) for z, r in ((-.6, .92), (.25, 1.05))]; cil(0, 0, .58, 1.0, .1, '#7FD6EE', .02, brillo=.1); tubo([(-1.05, 0, .45), (-.7, 0, 1.25), (0, 0, 1.5), (.7, 0, 1.25), (1.05, 0, .45)], .06, '#E9D2A0')
@dib(760, 620, 6.4, (0, 0, .6), incl=14)
def venecia(k):
    caja(0, 0, -1.55, 6.6, 3.0, .6, AGUA, .2); R, A = '#E77B57', '#F4C97A'
    for x, w, al, c in ((-2.1, 1.5, 2.6, R), (-.4, 1.7, 3.3, A), (1.5, 1.8, 2.8, '#F2A0A0')): caja(x, .3, -1.25 + al / 2, w, 1.3, al, c, .06); caja(x, .3, -1.2 + al, w + .18, 1.48, .2, '#FFF3DC', .05); [(caja(x + dx, -.38, -.55 + j * .95, .3, .08, .5, '#5A3420', .04), bola(x + dx, -.38, -.3 + j * .95, .15, '#5A3420', (1, .25, 1))) for dx in (-.4, .4) for j in range(int(al / 1.1))]
    bola(-1.2, -1.1, -1.15, 1, N, (1.2, .26, .17)); tubo([(-2.3, -1.1, -1.1), (-2.5, -1.1, -.7)], .06, N)

# ── los caciques ──
def cacique(k, P, ropa, plumas, cinta, cs, H='#1B1210', cara=None):
    persona(k, P, ropa, H); casco(H); melena(H, -.85); aro(0, .03, .86, .93, .13, cinta, (8, 0, 0)); n = len(plumas); [pluma_((i - (n - 1) / 2) * .3, .05, .98, l, c, (i - (n - 1) / 2) * 11, p) for i, (l, c, p) in enumerate(plumas)]; collar(cs, .66, -.8, 15, .09)
    if cara: [tubo([(s * .4, -.82, .06 - j * .1), (s * .74, -.64, .1 - j * .1)], .032, cara) for s in (-1, 1) for j in range(1)]
RJ, AZ, VE, AM, BL = '#E0341F', '#2F5BFF', '#1F9E62', '#FFC81F', '#FFF6E6'
CB = dict(w=640, h=740, alto=5.5, c=(0, 0, .1))
@dib(**CB, caras=('', '-b'))
def guaica(k): cacique(k, T1, '#E8C98E', [(1.0, RJ, AM), (1.35, AM, RJ), (1.6, RJ, AM), (1.35, AM, RJ), (1.0, RJ, AM)], AM, (ORO, RJ), cara='#B5261A')
@dib(**CB)
def naiguata(k): cacique(k, T1, '#CFE3DF', [(1.2, AZ, BL), (1.5, BL, AZ), (1.2, AZ, BL)], BL, (BL, AZ), cara=AZ)
@dib(**CB)
def macuto(k): cacique(k, T2, '#F2D8B0', [(1.1, VE, AM), (.9, AM, None), (1.1, VE, AM), (.9, AM, None)], VE, (VE, BL), cara='#15764A')
@dib(**CB)
def chacao(k): cacique(k, T2, '#E3B98A', [(1.6, RJ, BL)], RJ, ('#3A2417', BL, '#3A2417'), cara=BL)
@dib(**CB)
def baruta(k): cacique(k, T1, '#F4E2B8', [(.8, AM, None), (1.1, '#FF8A1F', None), (.8, AM, None)], '#FF8A1F', ('#FF8A1F', BL))
@dib(720, 520, 5.6, (0, 0, 0), incl=8)
def bus(k):
    C, D_ = '#FF8A1F', '#FFF3DC'; caja(0, 0, .25, 4.9, 1.7, 2.1, C, .42, brillo=.25); caja(0, -.02, -.28, 4.96, 1.72, .26, D_, .08, brillo=.25); [caja(-1.72 + i * .98, -.84, .68, .8, .08, .78, '#8FD8FF', .12, brillo=.1) for i in range(3)]; caja(1.62, -.92, .22, .8, .08, 1.7, '#8FD8FF', .12, brillo=.1); caja(2.42, -.1, .62, .16, 1.3, .86, '#8FD8FF', .07, brillo=.1)
    for x in (-1.5, 1.35): cil(x, -.7, -.9, .52, .4, '#2A2733', .1, (90, 0, 0)); cil(x, -.92, -.9, .24, .1, '#D8DCE6', .03, (90, 0, 0))
    bola(2.46, -.55, -.35, .16, AM, luz=.6); caja(-.2, 0, 1.36, 3.0, 1.1, .2, M3, .05); [caja(x, 0, 1.62, .8, .8, .5, c, .1) for x, c in ((-1.0, RJ), (-.05, AZ), (.8, VE))]
@dib(520, 440, 4.0, (0, 0, .05), incl=14)
def caracol(k):
    C, R = '#F6DDBE', '#FF8F7A'; n = 46
    for i in range(n): t = i / n; a = t * math.tau * 3.1; r = .1 + .92 * (1 - t) ** 1.25; bola(-.5 + 2.1 * t - .12, -.0 + .46 * (1 - t) * math.cos(a), .05 + .46 * (1 - t) * math.sin(a), r * .92, (C, '#EBC08F')[i // 3 % 2], brillo=.25)
    bola(-.85, -.72, -.12, .8, R, (1.1, .3, .72), (0, 18, 0), brillo=.15); bola(-.9, -.86, -.14, .54, '#C9483F', (1.15, .24, .58), (0, 18, 0), brillo=.15); [cil(-1.2 + i * .42, .0, .95 + .1 * (1 - abs(i - 1)), .17, .5, C, .03, (0, -18 + i * 16, 0), .03) for i in range(4)]
@dib(620, 420, 4.1, (0, 0, -.05), incl=10)
def cerro(k): bola(0, .2, -1.9, 2.0, '#3C8A4B', (1.02, .5, 1.5)); bola(-1.5, -.2, -1.9, 1.3, '#4E9E58', (1, .5, 1.25)); bola(1.5, -.3, -1.9, 1.25, '#5FB068', (1, .5, 1.1)); [mata(x, y, e) for x, y, e in ()]

# ── cacao ──
@dib(**B_, caras=('', '-b', '-s'))
def rosa(k):
    persona(k, T3, '#F6EAD2', '#1A0F0C', labio='#3B1510', iris='#2A1710'); C, D_ = '#FFC32B', '#E0337A'; kit.TX[C] = 'tela'; kit.TX[D_] = 'tela'; bola(0, .2, .96, .96, C, (1.02, .92, .6)); aro(0, .08, 1.0, .88, .14, D_, (12, 0, 0)); bola(0, -.02, 1.54, .44, C, (1.25, .9, .75)); bola(.5, -.06, 1.56, .28, D_, (1.1, .6, .7), (0, -20, 0)); bola(-.5, -.06, 1.56, .28, D_, (1.1, .6, .7), (0, 20, 0)); [aro(s * .98, -.05, -.02, .13, .035, ORO, (90, 0, 0)) for s in (-1, 1)]
@dib(**B_, caras=('', '-b'))
def tomas(k):
    persona(k, T3, '#E7EEF2', '#1A0F0C', labio='#3B1510', iris='#2A1710'); casco('#1A0F0C', .97, False); sombrero_(1.02, '#E6BE6A', RJ)
def sombrero_(z, c, cinta):
    kit.TX[c] = 'pelo'; cil(0, .05, z, 1.5, .1, c, .04, (6, 0, 0)); bola(0, .08, z + .18, .86, c, (1.02, .95, .7)); aro(0, .06, z + .12, .87, .08, cinta, (6, 0, 0))
def vaina(x, y, z, e=1, c='#E8862B', c2='#C75A1E'):
    bola(x, y, z, e, c, (.62, .6, 1.25), brillo=.3); [tubo([(x + .6 * e * math.cos(a) * r, y + .58 * e * math.sin(a) * r, z + 1.25 * e * t) for t, r in ((-.96, .3), (-.6, .8), (0, 1.02), (.6, .8), (.96, .3))], .045 * e, c2) for a in (i * math.tau / 10 for i in range(10))]; tubo([(x, y, z + 1.2 * e), (x + .05, y, z + 1.55 * e)], .09 * e, PALO)
@dib(360, 560, 3.9, (0, 0, .12), incl=6)
def mazorca(k): vaina(0, 0, 0, 1.25)
@dib(360, 560, 3.9, (0, 0, .12), incl=6)
def mazorca_a(k):
    """media mazorca por dentro, con su pulpa blanca"""
    bola(0, .1, 0, 1.25, '#E8862B', (.62, .5, 1.25), brillo=.3); bola(0, -.3, 0, 1.1, '#F8DFA8', (.6, .42, 1.25)); tubo([(0, 0, 1.5), (.06, 0, 1.94)], .11, PALO); [bola((-.2, .2)[i % 2], -.72 + abs(i - 5) * .025, 1.0 - i * .2, .23, '#FFFDF6', (1, .7, .85), brillo=.2) for i in range(11)]
def monton(c, c2, n=150):
    random.seed(4)
    for i in range(n): a, r = random.random() * math.tau, math.sqrt(random.random()); bola(2.6 * r * math.cos(a), 1.25 * r * math.sin(a), .1 + .5 * (1 - r) * random.random(), .25, c if i % 3 else c2, (1.15, .8, .6), (random.random() * 40 - 20, random.random() * 40 - 20, random.random() * 180), brillo=.3)
@dib(760, 420, 6.1, (0, 0, .1), incl=36)
def granos(k): monton('#F3DFC0', '#E8C9A0')
@dib(760, 420, 6.1, (0, 0, .1), incl=36)
def granos_s(k): monton('#6E3A20', '#8A4B28')
@dib(560, 360, 4.3, (0, 0, 0), incl=6)
def nube(k): [bola(x, 0, z, r, c, (1.1, .7, .92), tx='tela') for x, z, r, c in ((-1.15, -.2, .75, '#8C93B5'), (0, .1, 1.05, '#A3AAC8'), (1.1, -.15, .8, '#8C93B5'), (.5, -.4, .7, '#A3AAC8'), (-.5, -.42, .7, '#979EBE'))]
@dib(760, 560, 6.2, (0, 0, .5), incl=14)
def casona(k):
    caja(0, .2, .2, 4.6, 1.7, 2.1, '#FFF6E2', .05); caja(0, -.68, -.66, 4.66, .1, .36, '#2F5BFF', .03); techo(0, .2, 1.24, 2.75, 1.4, 1.05, '#C8512B'); [cil(x, -1.05, .1, .1, 2.1, '#FFF6E2', .03) for x in (-2.1, -1.05, 1.05, 2.1)]; caja(0, -.76, -.1, .84, .12, 1.5, '#7A4A2C', .04); [(caja(x, -.68, .15, .62, .1, .9, '#2C7F45', .03)) for x in (-1.5, 1.5)]; caja(0, -.5, -.95, 5.2, 2.4, .2, '#D9A566', .05)
@dib(400, 440, 3.5, (0, 0, .05), incl=16)
def saco(k):
    C = '#D9B374'; kit.TX[C] = 'tela'; bola(0, 0, -.45, 1.2, C, (1, .82, .95)); cil(0, 0, .35, 1.0, .7, C, .12, r2=.86); aro(0, 0, .72, .88, .15, '#C79A58', tx='tela'); random.seed(2); [bola(.72 * math.sqrt(random.random()) * math.cos(a), .62 * math.sqrt(random.random()) * math.sin(a), .8 + random.random() * .18, .17, '#6E3A20' if i % 3 else '#8A4B28', (1.2, .8, .7), (0, 0, i * 30), brillo=.3) for i, a in enumerate(random.random() * math.tau for _ in range(44))]
@dib(260, 260, 2.5, (0, 0, 0), incl=8)
def moneda(k): cil(0, 0, 0, 1.0, .24, ORO, .07, (90, 0, 0)); aro(0, -.14, 0, .76, .05, '#FFDB73', (90, 0, 0), tx='metal'); texto('8', 0, -.16, 0, 1.0, '#FFDB73', .05)
@dib(420, 620, 5.0, (0, 0, -.1), incl=14)
def tambor(k):
    cil(0, 0, -.2, .78, 3.6, M2, .1, r2=1.08); [aro(0, 0, z, r, .09, c) for z, r, c in ((1.45, 1.1, RJ), (.9, 1.06, AM), (-1.7, .84, RJ))]; cil(0, 0, 1.6, 1.04, .12, '#FFF0D6', .05); [cil(1.14 * math.cos(a), 1.14 * math.sin(a), 1.18, .08, .44, M1, .03, (math.sin(a) * 16, -math.cos(a) * 16, 0)) for a in (i * math.tau / 9 for i in range(9))]

# ── el puerto ──
@dib(**B_, caras=('', '-b'))
def arriero(k):
    persona(k, T1, '#E7F0EA', '#2A1A14'); casco('#2A1A14', .97, False); sombrero_(1.02, '#EBCB82', '#2A1A14'); [tubo([(s * .02, -.94, -.06), (s * .22, -.92, -.1), (s * .42, -.8, -.02)], .08, '#2A1A14', tx='pelo') for s in (-1, 1)]
@dib(760, 680, 5.9, (.1, 0, .1), incl=8)
def mula(k):
    C, D_ = '#8A6248', '#5E4030'; kit.TX[C] = 'pelo'; kit.TX[D_] = 'pelo'; bola(-.3, 0, .15, 1.15, C, (1.45, .8, .86)); [cil(x, y, -1.25, .2, 1.7, C, .06, r2=.24) for x in (-1.45, .75) for y in (-.45, .45)]; [cil(x, y, -2.1, .23, .26, '#2A2020', .05) for x in (-1.45, .75) for y in (-.45, .45)]
    tubo([(.85, 0, .4), (1.45, 0, 1.0), (1.75, 0, 1.5)], .5, C); bola(2.05, -.05, 1.65, .55, C, (1.25, .85, .9), (0, 22, 0)); bola(2.55, -.05, 1.4, .36, '#E8D3BB', (1.1, .95, .9)); [bola(2.78, -.05 + s * .16, 1.5, .06, D_) for s in (-1, 1)]; [bola(1.7, s * .28, 2.35, .5, C, (.3, .3, 1.05), (s * -12, -8, 0)) for s in (-1, 1)]; [bola(1.3 - i * .28, 0, 1.75 - i * .36, .26, D_, (.8, .6, 1)) for i in range(4)]
    bola(2.12, -.48, 1.82, .17, W, (1, .5, 1)); bola(2.16, -.56, 1.81, .1, N, (1, .5, 1)); bola(2.12, -.5, 1.95, .17, C, (1.1, .5, .5)); tubo([(2.3, -.38, 1.22), (2.5, -.4, 1.16), (2.7, -.34, 1.22)], .03, D_); tubo([(-1.9, 0, .5), (-2.25, 0, .1), (-2.3, 0, -.5)], .1, D_)
    caja(-.3, 0, 1.0, 1.5, 1.6, .22, RJ, .1, tx='tela'); caja(-.3, 0, 1.06, .5, 1.64, .2, AM, .08, tx='tela')
@dib(400, 460, 3.6, (0, 0, 0), incl=12)
def barril(k): bola(0, 0, 0, 1.35, M2, (.95, .95, 1.3)); [caja(0, 0, s * 1.55, 4, 4, .75, '#000000', .01) for s in ()]; [aro(0, 0, z, r, .08, HIERRO) for z, r in ((-.95, 1.0), (-.4, 1.26), (.4, 1.26), (.95, 1.0))]; cil(0, 0, 1.38, .82, .3, M1, .04); cil(0, 0, -1.4, .82, .3, M1, .04)
@dib(360, 460, 3.7, (0, 0, 0), incl=12)
def botija(k): bola(0, 0, -.35, 1.15, '#C7713E', (1, 1, 1.15)); cil(0, 0, 1.0, .42, .8, '#C7713E', .06, r2=.36); aro(0, 0, 1.4, .4, .12, '#A8562B'); cil(0, 0, 1.5, .28, .3, '#E9D2A0', .05); aro(0, 0, .2, 1.05, .05, '#FFF3DC'); [tubo([(s * .4, 0, 1.2), (s * .95, 0, 1.0), (s * .9, 0, .45)], .1, '#A8562B') for s in (-1, 1)]
@dib(480, 380, 4.0, (0, 0, .1), incl=18)
def telas(k): [(cil(0, y, z, .48, 3.0, c, .05, (0, 90, 0), tx='tela'), cil(1.52, y, z, .18, .1, '#FFF3DC', .02, (0, 90, 0))) for y, z, c in ((-.5, -.45, '#E0337A'), (.5, -.45, '#2F5BFF'), (0, .38, '#1CC8AE'))]; [caja(x, -.02, .0, .14, 2.1, 1.9, '#FFF3DC', .5) for x in ()]
@dib(420, 360, 3.4, (0, 0, 0), incl=26)
def anil(k): [caja(x, y, z, 1.05, .9, .6, c, .12, (0, 0, g)) for x, y, z, c, g in ((-.62, 0, -.4, '#2A3BB8', 6), (.62, .1, -.4, '#3450D8', -8), (.0, 0, .24, '#2331A0', 20))]
@dib(460, 360, 3.8, (0, 0, 0), incl=34)
def cueros(k): [(bola(0, .05 * i, -.35 + i * .24, 1.5, c, (1.05, .72, .1), (0, 0, i * 9 - 9), tx='tela'), [bola(x, y + .05 * i, -.35 + i * .24, .42, c, (1, .8, .24), tx='tela') for x, y in ((-1.3, .75), (1.3, .75), (-1.3, -.75), (1.3, -.75))]) for i, c in enumerate(('#8A4B28', '#B5733F', '#C99058'))]

# ── el plan secreto ──
@dib(**B_, caras=('', '-b'))
def josefa(k):
    H = '#4A2618'; persona(k, CLARA, '#1F8F7A', H, iris='#4A2A18', labio='#B23A35'); casco(H, 1.0, False); [bola(s * .44, -.5, .95, .42, H, (1.1, .6, .5), (0, s * 24, 0)) for s in (-1, 1)]; bola(0, .25, 1.5, .52, H, (1.1, 1, .85)); [tubo([(s * .9, -.1, .5), (s * .98, -.16, .1), (s * .86, -.2, -.25)], .12, H) for s in (-1, 1)]; [bola(-.5 + i * .25, -.62 + abs(i - 2) * .05, -.82 - .12 * (1 - abs(i - 2) / 2), .2, '#FFF6E6', (1, .6, .8), tx='tela') for i in range(5)]; [bola(s * .96, -.1, -.0, .08, ORO) for s in (-1, 1)]
@dib(300, 480, 3.9, (0, 0, .25), incl=14)
def vela(k): cil(0, 0, -1.25, 1.0, .18, ORO, .06); cil(0, 0, -1.0, .3, .5, ORO, .05, r2=.42); cil(0, 0, -.1, .3, 1.5, '#FFF8E6', .05); bola(.24, -.18, .36, .12, '#FFF8E6', (1, .8, 2)); tubo([(0, 0, .6), (.02, 0, .85)], .035, N); bola(0, 0, 1.2, .3, '#FF9A1F', (.85, .6, 1.6), luz=1.2); bola(0, -.12, 1.08, .17, '#FFE066', (.9, .6, 1.5), luz=2); aro(.98, 0, -1.15, .26, .07, ORO, (90, 0, 0))
@dib(560, 620, 4.9, (0, 0, .1), caras=('', '-b'))
def gallo(k):
    R, C, V = '#E0341F', '#F2A12B', '#1E6E5A'; kit.TX[C] = 'tela'; kit.TX[V] = 'tela'; bola(0, .1, -.6, 1.25, '#B5441F', (1.15, .8, 1.0), tx='tela'); [tubo([(-.8, .3, -.4), (-1.5, .3, .5 + i * .2), (-1.95 + i * .22, .3, .1 + i * .55)], .19, (V, '#2FA98A', R, V)[i]) for i in range(4)]; bola(-.25, -.7, -.6, .72, C, (1.2, .4, .8), (0, 18, 0)); tubo([(.55, 0, -.1), (.78, 0, .6), (.72, 0, 1.0)], .46, C); bola(.75, -.05, 1.15, .56, C)
    [bola(.45 + i * .24, 0, 1.72 + (.12 if i == 1 else 0), .22, R, (.8, .5, 1.1)) for i in range(3)]; bola(1.1, -.15, .68, .2, R, (.7, .5, 1.2)); [tubo([(x, -.1, -1.6), (x, -.15, -2.15)], .08, '#F7C445') for x in (-.2, .4)]; [bola(x + j * .16, -.3, -2.2, .11, '#F7C445', (1, 1.8, .5)) for x in (-.2, .4) for j in (-1, 0, 1)]
    if k: cil(1.45, -.1, 1.28, .2, .5, '#F7C445', .03, (0, 62, 0), .04); cil(1.42, -.1, .96, .16, .42, '#F7C445', .03, (0, 118, 0), .04); bola(.92, -.5, 1.28, .2, W, (1, .5, 1)); bola(.95, -.6, 1.28, .11, N, (1, .5, 1))
    else: cil(1.42, -.1, 1.1, .22, .5, '#F7C445', .03, (0, 92, 0), .04); tubo([(.72, -.56, 1.24), (.9, -.6, 1.14), (1.08, -.52, 1.24)], .045, N)
@dib(420, 340, 3.5, (0, 0, 0), incl=10)
def carta(k): caja(0, 0, 0, 2.7, .16, 1.9, '#FFF1D2', .07); [tubo([(s * 1.25, -.12, .85), (0, -.16, -.18)], .035, '#D9B374') for s in (-1, 1)]; cil(0, -.16, -.2, .32, .16, '#C8281E', .05, (90, 0, 0)); bola(0, -.25, -.2, .15, '#E0452C', (1, .4, 1))
@dib(360, 420, 3.3, (0, 0, .6), incl=8)
def brote(k): tubo([(0, 0, -.9), (.04, 0, 0), (0, 0, .6)], .1, HOJA); [bola(s * .55, 0, .85 + (s > 0) * .2, .56, (HOJA, '#5FB068')[s > 0], (1, .35, .5), (0, s * -28, 0)) for s in (-1, 1)]
@dib(460, 640, 5.2, (0, 0, 1.0), incl=8)
def arbusto(k): tubo([(0, 0, -1.4), (.08, 0, .2), (0, 0, 1.4)], .18, PALO); [bola(x, y, z, r, (HOJA, HOJA2, '#5FB068')[i % 3]) for i, (x, y, z, r) in enumerate(((0, 0, 2.1, .95), (-.85, .1, 1.3, .7), (.9, .05, 1.4, .72), (.3, -.4, 1.1, .6), (-.3, -.3, 2.6, .55)))]
@dib(760, 860, 7.2, (0, 0, 1.7), incl=8)
def arbol(k):
    tubo([(0, 0, -1.8), (.1, 0, 0), (0, 0, 2.0)], .42, PALO); [tubo([(0, 0, .6), (s * .9, 0, 1.7), (s * 1.3, 0, 2.3)], .2, PALO) for s in (-1, 1)]; random.seed(5); P = ((0, 0, 3.4, 1.6), (-1.6, .1, 2.6, 1.2), (1.6, .1, 2.7, 1.2), (.5, -.5, 2.4, 1.0), (-.6, -.5, 3.0, 1.1), (.7, .1, 4.1, 1.0), (-.8, .1, 4.1, .95)); [bola(x, y, z, r, (HOJA, HOJA2, '#5FB068')[i % 3]) for i, (x, y, z, r) in enumerate(P)]
    for i in range(34): x, y, z, r = P[i % 7]; a, b = random.random() * math.tau, random.random() * 1.2; bola(x + r * math.cos(a) * math.sin(b), y - r * math.cos(b) * .98, z + r * math.sin(a) * math.sin(b), .17, ('#FFC81F', '#FFF6E6', '#FF6FAE')[i % 3], (1, .7, 1))

# ── 1810 y 1821 ──
@dib(**B_, caras=('', '-b', '-e'))
def emparan(k):
    H = '#F2EEE8'; persona('' if k == '-e' else k, CLARA, '#23408F', H, ceja='#8E857A'); casco(H, 1.02, False); [cil(s * .98, -.02, .12 + j * .3, .17, .4, H, .05, (0, 90, 0), tx='pelo') for s in (-1, 1) for j in range(2)]; [bola(s * .4, -.45, 1.0, .46, H, (1.05, .6, .46), (0, s * 18, 0)) for s in (-1, 1)]
    for s in (-1, 1): bola(s * 1.02, -.05, -1.18, .36, ORO, (1.15, .9, .36)); [tubo([(s * (.82 + j * .13), -.3, -1.25), (s * (.84 + j * .14), -.34, -1.52)], .035, ORO) for j in range(4)]
    [bola(-.34 + i * .17, -.64, -.84 - .1 * (1 - abs(i - 2) / 2), .17, '#FFFFFF', (1, .5, .9), tx='tela') for i in range(5)]; [bola(0, -.74, -1.15 - j * .22, .075, ORO) for j in range(2)]
    if k == '-e': bola(0, -.55, .3, 1.0, H, (1.03, .8, 1.02)); tubo([(0, -1.0, -.45), (0, -1.15, -.9), (0, -1.1, -1.5)], .2, H, tx='pelo'); [bola(s * .2, -1.3, -.62, .19, '#C8281E', (1.1, .5, .8), (0, s * 24, 0), tx='tela') for s in (-1, 1)]; bola(0, -1.38, -.62, .1, '#A81E16', tx='tela')
@dib(**B_, caras=('', '-b'))
def bolivar(k):
    H = '#1E1411'; R = '#C8281E'; kit.TX[R] = 'tela'; persona(k, '#D69A70', '#1D2F6F', H); kit.TX['#D69A70'] = 'piel'; casco(H, .97, False); [bola(x, -.5, z, r, H, (1, .6, .8)) for x, z, r in ((-.5, 1.04, .36), (0, 1.14, .38), (.5, 1.04, .36), (.15, 1.0, .24))]; [tubo([(s * .88, -.25, .5), (s * .86, -.42, .1), (s * .74, -.56, -.12)], .11, H) for s in (-1, 1)]
    cil(0, -.02, -.66, .52, .46, R, .08, r2=.56); aro(0, -.02, -.46, .55, .045, ORO); caja(0, -.62, -1.3, .78, .24, .95, R, .1, tx='tela'); [bola(s * .3, -.78, -1.0 - j * .24, .065, ORO) for s in (-1, 1) for j in range(3)]
    for s in (-1, 1): bola(s * 1.02, -.05, -1.16, .38, ORO, (1.15, .9, .34)); [tubo([(s * (.82 + j * .13), -.32, -1.22), (s * (.84 + j * .14), -.36, -1.52)], .035, ORO) for j in range(4)]
def caballo(x, z, C, D_, jin, P, gorro, lanza=True):
    kit.TX[C] = 'pelo'; kit.TX[D_] = 'pelo'; kit.TX[jin] = 'tela'; bola(x, 0, z, .95, C, (1.45, .72, .8)); [tubo([(x + a, y, z - .4), (x + a + b * .5, y, z - 1.0), (x + a + b, y, z - 1.55)], .17, C) for a, b, y in ((-.95, -.45, -.3), (-.8, .1, .3), (.75, .55, -.3), (.65, .0, .3))]; tubo([(x + .9, 0, z + .3), (x + 1.35, 0, z + .95), (x + 1.55, 0, z + 1.3)], .36, C); bola(x + 1.85, -.02, z + 1.3, .4, C, (1.35, .8, .8), (0, 28, 0)); [bola(x + 1.5, s * .15, z + 1.75, .2, C, (.5, .5, 1)) for s in (-1, 1)]; bola(x + 1.8, -.32, z + 1.42, .09, N); [bola(x + 1.3 - i * .2, .0, z + 1.5 - i * .28, .2, D_, (.9, .6, 1)) for i in range(4)]; tubo([(x - 1.3, 0, z + .25), (x - 1.8, 0, z + .2), (x - 2.1, 0, z - .4)], .16, D_)
    bola(x - .05, 0, z + 1.05, .55, jin, (.85, .75, 1.1)); tubo([(x, -.5, z + .7), (x + .25, -.72, z + .1), (x + .1, -.72, z - .45)], .2, '#FFF3DC', tx='tela'); bola(x - .02, -.02, z + 1.95, .46, P); [bola(x + .22 + d, -.4, z + 2.0, .06, N) for d in (-.3, 0)]; tubo([(x - .04, -.44, z + 1.78), (x + .1, -.47, z + 1.74), (x + .24, -.42, z + 1.79)], .025, '#5A1A1C')
    if gorro: kit.TX[gorro] = 'pelo'; cil(x - .02, 0, z + 2.24, .74, .08, gorro, .03); bola(x - .02, 0, z + 2.34, .42, gorro, (1, 1, .75))
    tubo([(x - .1, -.45, z + 1.25), (x + .4, -.7, z + 1.1), (x + .6, -.7, z + 1.3)], .13, jin); bola(x + .62, -.72, z + 1.32, .15, P)
@dib(700, 660, 5.5, (.1, 0, .35), incl=8)
def llanero(k): caballo(0, 0, '#A4612F', '#4A2618', '#FFF3DC', T1, '#EBCB82'); tubo([(-.2, -.72, .2), (1.5, -.72, 2.9)], .05, M3); cil(.95, -.72, 2.35, .01, .01, AM, .001)
@dib(700, 660, 5.5, (.1, 0, .35), incl=8)
def lancero(k): caballo(0, 0, '#F1E9DC', '#8C93A3', '#2F5BFF', T3, '#C8281E'); tubo([(-.2, -.72, .2), (1.5, -.72, 2.9)], .05, M3)
@dib(700, 660, 5.5, (.1, 0, .35), incl=8)
def rojo_(k): caballo(0, 0, '#5B4034', '#2A1A14', '#D8392B', CLARA, '#2A2733'); tubo([(-.2, -.72, .2), (1.5, -.72, 2.9)], .05, M3)
@dib(360, 560, 4.5, (0, 0, .05), caras=('', '-e'), incl=8)
def realista(k):
    """soldado del rey; «-e» mira hacia el otro lado"""
    C = '#F4F1EA'; kit.TX[C] = 'tela'; [cil(s * .28, 0, -1.4, .25, 1.1, '#2D4FA8', .08, tx='tela') for s in (-1, 1)]; [bola(s * .3, -.1, -1.98, .28, N, (.9, 1.2, .6)) for s in (-1, 1)]; bola(0, 0, -.45, .72, C, (.95, .7, 1.15)); [tubo([(s * .6, 0, -.1), (s * .82, -.15, -.6), (s * .6, -.45, -.85)], .19, C) for s in (-1, 1)]; [bola(s * .58, 0, .1, .26, '#C8281E', (1, 1, .6), tx='tela') for s in (-1, 1)]; d_ = 1 if k else -1
    [caja(0, d_ * .0 - .5, -.45, .16, .1, 1.5, '#C8281E', .03, (0, s * 32, 0)) for s in (-1, 1)]; bola(0, 0, .62, .6, CLARA); cil(0, .02, 1.28, .56, .8, '#2A2733', .1, r2=.62); aro(0, .02, .94, .58, .06, ORO); bola(0, -.55, 1.35, .14, ORO)
    if k: bola(0, -.15, .68, .58, '#5A3A26', (1.02, 1, .95), tx='pelo')
    else: [bola(s * .2, -.56, .68, .08, N) for s in (-1, 1)]; tubo([(-.14, -.57, .42), (0, -.6, .38), (.14, -.57, .42)], .03, '#7A2A1E'); bola(0, -.62, .55, .1, CLARA)
@dib(560, 460, 4.3, (0, 0, .1), incl=12)
def carpa(k): cil(0, 0, -.1, 1.9, 2.6, '#FFF3DC', .06, r2=.08, tx='tela'); [tubo([(0, 0, 1.25), (1.9 * math.cos(a), 1.9 * math.sin(a), -1.4)], .07, '#E4D2A8') for a in (i * math.tau / 8 for i in range(8))]; cil(0, -.5, -.55, .62, 1.7, '#5A3420', .04, (-4, 0, 0), .02); tubo([(0, 0, 1.2), (0, 0, 1.9)], .05, M3); caja(.32, 0, 1.72, .6, .05, .34, '#D8392B', .02, tx='tela')
@dib(520, 560, 4.4, (.2, 0, 0), incl=6)
def bandera(k):
    tubo([(-1.35, 0, -2.0), (-1.35, 0, 1.95)], .09, M3); bola(-1.35, 0, 2.0, .15, ORO)
    import bmesh
    for j, c in enumerate(('#FFC81F', '#1F43C4', '#D8281E')):
        me = bpy.data.meshes.new('b'); o = bpy.data.objects.new('b', me); bpy.context.collection.objects.link(o); bm = bmesh.new(); n = 30; V = [[bm.verts.new((-1.28 + 3.0 * i / n, .16 * math.sin(i / n * 6.6) * (i / n + .25), 1.8 - (j + q) * .66 + .09 * math.sin(i / n * 6.6))) for i in range(n + 1)] for q in (0, 1)]
        [bm.faces.new((V[0][i], V[0][i + 1], V[1][i + 1], V[1][i])) for i in range(n)]; bm.to_mesh(me); bm.free(); kit.TX[c] = 'tela'; me.materials.append(mat(c)); [setattr(f, 'use_smooth', True) for f in me.polygons]; s = o.modifiers.new('s', 'SOLIDIFY'); s.thickness = .07
@dib(300, 560, 4.4, (0, 0, .2), incl=8)
def plumon(k): bola(.0, 0, .9, 1.35, '#FFF6E6', (.3, .12, 1), (0, 8, 0), tx='tela'); tubo([(-.35, -.05, -1.6), (0, -.14, .2), (.2, -.12, 2.0)], .05, '#E9D2A0'); cil(-.38, -.05, -1.72, .07, .4, N, .01, (0, 12, 0), .01); [tubo([(-.25, -.16, .2 + i * .34), (.0, -.18, .36 + i * .34)], .018, '#D9C9A8') for i in range(4)]
@dib(760, 760, 6.6, (0, 0, .2), incl=6)
def cabildo(k):
    """la casa del balcón: la gente abajo y el balcón a media altura"""
    caja(0, .6, 0, 6.0, 1.4, 5.0, '#F7C873', .06); caja(0, .5, 2.55, 6.3, 1.7, .3, '#FFF6E2', .06); caja(0, -.2, -2.3, 6.2, .5, .5, '#C98A4B', .05); [(caja(x, -.12, -1.3, 1.1, .1, 1.9, '#7A4A2C', .05), bola(x, -.12, -.36, .55, '#7A4A2C', (1, .1, .6))) for x in (-1.9, 1.9)]; caja(0, -.14, .9, 2.6, .12, 2.3, '#4A2418', .05); [(caja(x, -.12, 1.0, .9, .1, 1.5, '#2C7F45', .04)) for x in (-2.25, 2.25)]
if __name__ == '__main__': h.principal()
