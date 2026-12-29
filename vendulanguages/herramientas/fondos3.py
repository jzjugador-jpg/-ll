# ── TERCERA TANDA DE DECORADOS: París sin luna y la estación de las 5:55. Lo carga fondos.py dentro de su mismo espacio ──
kit.TX.update({'#5B3A22': 'madera', '#7A5232': 'madera', '#4A2F1E': 'madera', '#B98A5A': 'madera', '#C4483A': 'tela', '#2D5FA8': 'barro', '#26406B': 'barro'})
import random as _rnd
ORO, NOCHE = '#E0A92E', '#14204A'
def jp(t, x, y, z, tam, c, g=.012, rot=(90, 0, 0), **kw):
    o = texto(t, x, y, z, tam, c, g, rot, **kw); o.data.font = bpy.data.fonts.load('/usr/share/fonts/opentype/ipafont-gothic/ipag.ttf', check_existing=True); return o
def estrellas(n=60, y=39, z0=6, z1=26, sem=2):
    r = _rnd.Random(sem); [bola(r.uniform(-24, 24), y, r.uniform(z0, z1), r.uniform(.05, .13), '#FFF6D8', luz=6) for _ in range(n)]
def pan_(x, y, z, l=.9, a=0, c='#D98B3A'): caja(x, y, z, .2, .2, l, c, .09, (0, a, 0)); [caja(x + math.sin(math.radians(a)) * d, y - .1, z + math.cos(math.radians(a)) * d, .13, .03, .05, '#FBE3B4', .01, (0, a - 28, 0)) for d in (-l * .28, 0, l * .28)]
def croi(x, y, z, e=.2, luz=0):
    for i in range(7): t = (i - 3) / 3; a = t * 1.5; bola(x + math.sin(a) * e, y, z + (math.cos(a) - .6) * e * .9, e * (.52 - .3 * abs(t)), ('#D98B3A', '#C9722E')[i % 2] if not luz else '#FFD98A', (.7, 1, 1), (0, -math.degrees(a), 0), **({'luz': luz} if luz else {'brillo': .25}))
def farol(x, y, h=3.6, e=140):
    cil(x, y, .15, .24, .3, '#1C2B2E', .05); cil(x, y, h / 2, .07, h, '#1C2B2E', .02); aro(x, y, h * .55, .11, .03, '#1C2B2E'); caja(x, y, h + .32, .42, .42, .62, '#FFE2A0', .08, luz=5); cil(x, y, h + .74, .36, .22, '#1C2B2E', .02, r2=.05); punto(x, y - .5, h + .1, e, (1, .72, .4), .3)
def toldo(x, y, z, w, a='#C4483A', b='#F6E7C8', n=None):
    n = n or round(w / .5); [caja(x - w / 2 + w * (i + .5) / n, y, z, w / n * .99, 1.3, .07, (a, b)[i % 2], .02, (28, 0, 0), tx='tela') for i in range(n)]; [bola(x - w / 2 + w * (i + .5) / n, y - .6, z - .4, w / n * .5, (a, b)[i % 2], (.98, .2, .9), tx='tela') for i in range(n)]

# ══ PARÍS ══
def boulangerie():
    suelo('#EFE3C8', '#3A6FA8', -4, 6, .8); caja(0, 4.4, 5, 19, .2, 10, '#F2E2C0', .02)
    for i in range(27):
        for j in range(3): caja(-6.5 + i * .5, 4.27, 1.95 + j * .5, .47, .04, .47, ('#FBF4E6', '#FBF4E6', '#5E93C4')[(i * 2 + j * 3) % 5 % 3], .02, brillo=.15)
    for z in (3.55, 4.6): caja(0, 4.0, z, 8.2, .6, .1, '#7A5232', .03); [tubo([(x, 4.25, z - .42), (x, 3.8, z - .06)], .035, ORO, brillo=.15) for x in (-3.8, 0, 3.8)]
    for i in range(9): caja(-3.5 + (i // 3) * .1 + i * .29, 3.95, 4.05, .2, .2, .86, ('#D98B3A', '#C9722E', '#E7A24C')[i % 3], .09, (0, -7 + (i * 5) % 13, 0)); [caja(-3.5 + (i // 3) * .1 + i * .29, 3.85, 4.05 + d, .13, .03, .05, '#FBE3B4', .01, (0, -28, 0)) for d in (-.22, .02, .26)]
    [bola(.9 + i * .72, 3.95, 3.85, .32, ('#C9722E', '#D98B3A')[i % 2], (1.1, .9, .75), brillo=.25) for i in range(4)]; [tubo([(.75 + i * .72, 3.7, 3.95), (.9 + i * .72, 3.66, 4.06), (1.05 + i * .72, 3.7, 3.95)], .025, '#FBE3B4') for i in range(4)]
    [cil(-3.4 + i * .62, 3.95, 4.95, .2, .55, ('#C8322F', '#F6E7C8', '#3A6FA8', '#E9A23B')[i % 4], .05, brillo=.18) for i in range(12)]
    # el horno
    caja(4.6, 3.8, 1.7, 2.7, 1.1, 3.4, '#A9523A', .08); [caja(4.6 - 1.05 + (i % 5) * .54 + (.26 if (i // 5) % 2 else 0) - .13, 3.22, .25 + (i // 5) * .3, .5, .05, .26, ('#C2653C', '#B5583A', '#A54C33')[(i * 7) % 3], .02) for i in range(55)]; cil(4.6, 3.24, 1.75, .85, .16, '#2A1D14', .02, (90, 0, 0)); cil(4.6, 3.2, 1.75, .72, .16, '#FF8A3A', .02, (90, 0, 0), luz=3); [bola(4.3 + i * .3, 3.12, 1.4, .17, '#E7A24C', (1.3, .7, .8)) for i in range(3)]; punto(4.3, 2.4, 1.9, 150, (1, .5, .2))
    # mostrador de vidrio
    caja(-.3, 2.6, .45, 8.6, 1.2, .9, '#2D5FA8', .06, brillo=.25); [caja(-4.1 + i * 1.09, 1.98, .45, .9, .05, .6, '#3A6FA8', .05) for i in range(8)]; caja(-.3, 2.6, .98, 8.7, 1.25, .08, ORO, .02, brillo=.15); caja(-.3, 3.05, 1.42, 8.4, .06, .82, '#FFF1D0', .02, luz=.5); [caja(x, 2.02, 1.42, .05, .05, .82, ORO, .01, brillo=.15) for x in (-4.45, -2.4, -.3, 1.8, 3.85)]; caja(-.3, 2.5, 1.86, 8.8, 1.35, .1, '#F6EFE0', .04, brillo=.12)
    [croi(-3.9 + i * .52, 2.35, 1.22, .2) for i in range(7)]; [cil(.1 + (i % 5) * .3, 2.2 + (i // 5) * .25, 1.09 + (i // 5) * .1, .12, .14, ('#C79AD6', '#F2B5C4', '#A9C98A', '#E9C46A', '#8FC7DE')[(i * 3) % 5], .05) for i in range(15)]; [(cil(2.1 + i * .55, 2.3, 1.12, .22, .14, '#E7A24C', .03, r2=.24), bola(2.1 + i * .55, 2.3, 1.24, .1, '#C8322F'), [bola(2.1 + i * .55 + .13 * math.cos(a), 2.3 + .13 * math.sin(a), 1.22, .07, '#C8322F') for a in (0, 1.26, 2.5, 3.8, 5)]) for i in range(4)]; tira(-.3, 2.2, 1.78, 8.2, '#FFD9A0', (0, 90, 0), 3, .02)
    caja(-3.3, 2.5, 2.1, .8, .55, .42, '#C9D2D0', .08, brillo=.15); caja(-3.3, 2.25, 2.36, .6, .1, .3, '#C8322F', .05, (-20, 0, 0)); cil(2.6, 2.4, 2.1, .24, .4, '#B98A5A', .05); [pan_(2.45 + i * .12, 2.4 + (i % 2) * .1, 2.45, .95, -10 + i * 8) for i in range(4)]
    caja(-5.6, 4.2, 3.4, 1.7, .1, 2.3, '#7A5232', .05); caja(-5.6, 4.13, 3.4, 1.5, .05, 2.1, '#26322E', .02); [texto(t, -5.6, 4.08, 4.1 - i * .42, .27, c, .002) for i, (t, c) in enumerate((('PAIN', '#FFF6D8'), ('CROISSANT', '#F4C542'), ('CAFÉ', '#FFF6D8'), ('LUNE — 0', '#F29A9A')))]
    for x in (-2.6, .4, 3.0): bombillo(x, 2.0, 4.85, p='#C97A3A', e=105)
def _hausmann(x, y, w, h, c='#D9CBB0', r=None, giro=0):
    r = r or _rnd.Random(int(x * 10) + 3); caja(x, y, h / 2, w, 2.4, h, c, .05); caja(x, y, h + .5, w * .96, 2.2, 1.1, '#5E6F7E', .25); [caja(x, y - 1.24, 1.15 * k + .55, w + .1, .1, .08, '#EFE4CC', .02) for k in range(1, int(h / 1.15) + 1)]
    n = max(2, round(w / .95))
    for i in range(n):
        xx = x - w / 2 + w * (i + .5) / n
        for j in range(int(h / 1.15)):
            z = 1.05 + j * 1.15
            if j == 0: continue
            on = r.random() < .42; caja(xx, y - 1.22, z, .42, .06, .78, '#FFD27A' if on else '#35506B', .02, luz=2.2 if on else .1); [caja(xx + s * .3, y - 1.24, z, .15, .06, .8, '#8FA6A8', .01) for s in (-1, 1)]; caja(xx, y - 1.34, z - .38, .72, .14, .05, '#1C2B2E', .01); [cil(xx + d, y - 1.4, z - .25, .014, .26, '#1C2B2E', 0) for d in (-.3, -.15, 0, .15, .3)]
        caja(xx, y - .9, h + .55, .4, .5, .55, '#5E6F7E', .06); caja(xx, y - 1.17, h + .52, .26, .05, .36, '#FFD27A' if r.random() < .35 else '#35506B', .02, luz=1.4)
    [cil(x + d * w * .3, y + .3, h + 1.35, .1, .5, '#A9523A', .02) for d in (-1, -.75, .8, 1)]
def eiffel(x, y, h=14, luz=1.2):
    c = '#C98A3A'
    for s in (-1, 1):
        tubo([(x + s * h * .2, y, 0), (x + s * h * .1, y, h * .24), (x + s * h * .045, y, h * .52), (x + s * .1, y, h * .92)], h * .014, c, luz=luz * .5); tubo([(x + s * h * .13, y, 0), (x + s * h * .055, y, h * .22)], h * .01, c, luz=luz * .5)
    for z, w in ((.2, .27), (.42, .15), (.8, .055)): caja(x, y, h * z, h * w, h * .06, h * .02, c, .03, luz=luz)
    tubo([(x - h * .12, y, .02), (x, y, h * .19), (x + h * .12, y, .02)], h * .009, c, luz=luz * .5); tubo([(x, y, h * .8), (x, y, h * 1.02)], h * .006, c, luz=luz)
    for i in range(16): z = h * (.04 + i * .055); w = h * (.19 * (1 - z / h) ** 1.7 + .012); [bola(x + s * w, y - .25, z, h * .0085, '#FFE9A8', luz=9) for s in (-1, 1)]; tubo([(x - w, y, z), (x + w, y, z + h * .05)], h * .005, c, luz=luz * .4)
def adoquin(y0=-4, y1=8):
    r = _rnd.Random(9); caja(0, 2, -.12, 30, 16, .16, '#38404A', 0); [caja(-7 + i * .56 + (.28 if j % 2 else 0), y0 + j * .42, -.03, .52, .38, .1, ('#59636E', '#4C5661', '#66717C')[r.randrange(3)], .05, brillo=.22) for i in range(26) for j in range(int((y1 - y0) / .42))]
def _fachada(cerca=False):
    """La pastelería vista desde la calle: La Pleine Lune."""
    caja(0, 4.5, 3, 11, .4, 6.4, '#26406B', .05, brillo=.25); caja(0, 4.24, .4, 11, .1, .8, '#1D3154', .03); [caja(x, 4.2, 2.4, .3, .16, 4.4, '#3A5E96', .05) for x in (-4.6, -2.3, 2.3, 4.6)]; caja(0, 4.1, 4.75, 9.6, .22, .9, '#1D3154', .06); caja(0, 4.0, 4.75, 9.4, .06, .74, '#26406B', .04); texto('LA PLEINE LUNE', 0, 3.93, 4.75, .62, '#FFD98A', .02, luz=1.6)
def vitrine():
    adoquin(); _fachada(); caja(0, 4.24, 2.45, 4.1, .1, 3.3, ORO, .05, brillo=.2); caja(0, 4.22, 2.45, 3.86, .1, 3.06, '#3A2A3E', .02, luz=.25)
    caja(0, 3.95, .95, 4.1, .7, .16, '#7A5232', .04); caja(0, 3.95, 1.1, 1.9, .5, .16, '#7A2A3A', .07, tx='tela')
    for i in range(9): t = (i - 4) / 4; a = t * 1.55; bola(math.sin(a) * .88, 3.85, 1.62 + (math.cos(a) - .4) * .78, .46 - .28 * abs(t) ** 1.4, ('#FFE7A6', '#F6CC72')[i % 2], (.68, .8, 1), (0, -math.degrees(a), 0), luz=2.4) if i != 8 else None
    [bola(.95 + .12 * math.cos(b), 3.7, 1.62 + .14 * math.sin(b), .08, '#FFF7DC', luz=3) for b in (0, 1, 2, 3)]; punto(0, 3.2, 1.9, 210, (1, .82, .45), .3)
    [croi(x, 3.9, 1.18, .19) for x in (-1.65, -1.25, 1.35, 1.75)]; [pan_(-1.6 + i * .2, 4.05, 1.75, .95, -8 + i * 6) for i in range(3)]; [(caja(x, 4.1, 3.55, .5, .04, .32, '#F6E7C8', .03), texto(t, x, 4.05, 3.55, .15, '#8E2B18', .002)) for x, t in ((-1.4, 'BRIOCHE'), (1.4, 'PAIN'))]
    for s in (-1, 1): caja(s * 3.45, 4.2, 2.3, 1.7, .12, 3.7, '#3A5E96', .05); caja(s * 3.45, 4.12, 2.9, 1.35, .08, 2.2, '#FFCB7A', .04, luz=.55); [caja(s * 3.45 + d, 4.06, 2.9, .05, .05, 2.2, '#26406B', .01) for d in (-.35, .35)]; bola(s * 2.8, 4.05, 1.5, .08, ORO, brillo=.1)
    toldo(0, 3.5, 4.0, 9.4); farol(-5.0, 2.0); [((cil(x, 3.1, .3, .34, .6, '#A9523A', .05, r2=.4)), bola(x, 3.1, .95, .45, '#4F8C50', tx='tela'), [bola(x + .3 * math.cos(a), 2.8, .95 + .3 * math.sin(a), .08, '#F2B5C4') for a in (0, 1.3, 2.4, 3.6, 5)]) for x in (-2.6, 2.6)]; cielo(NOCHE, .4)
def rue():
    adoquin(-4, 16); cielo('#1B2A5E', .75); estrellas(40, z0=9)
    _hausmann(-6.8, 6, 4.4, 6.9, '#CDBD9E'); _hausmann(-5.6, 11, 4.0, 8.0, '#D9CBB0'); _hausmann(-4.9, 17, 3.6, 7.0, '#C7B697'); _hausmann(6.8, 6.5, 4.4, 8.0, '#D9CBB0'); _hausmann(5.7, 12, 4.0, 6.9, '#CDBD9E'); _hausmann(4.9, 18, 3.4, 8.1, '#D9CBB0'); eiffel(.3, 32, 15)
    caja(-5.0, 4.75, 1.3, 2.6, .3, 2.4, '#26406B', .05); caja(-5.0, 4.58, 1.25, 2.0, .1, 1.7, '#FFCB7A', .04, luz=1.4); toldo(-5.0, 4.2, 2.7, 2.9); caja(-4.9, 4.4, 3.15, 2.6, .1, .5, '#1D3154', .04); texto('BOULANGERIE', -4.9, 4.33, 3.15, .32, '#FFD98A', .01, luz=2); punto(-4.8, 3.4, 1.8, 120)
    farol(2.9, 4.4, 3.4); farol(-2.6, 10, 3.4, 90); farol(2.7, 13, 3.4, 90)
    cil(4.4, 3.2, 1.0, .55, .06, '#F6EFE0', .02); cil(4.4, 3.2, .5, .05, 1.0, N, .01); cil(4.4, 3.2, 1.12, .12, .16, W, .03); [(aro(x, 3.3, .72, .28, .04, '#C4483A'), [tubo([(x + d, 3.3 + e, 0), (x + d, 3.3 + e, .7)], .03, '#C4483A') for d in (-.22, .22) for e in (-.2, .2)], tubo([(x - .25, 3.55, .7), (x - .22, 3.62, 1.35), (x + .22, 3.62, 1.35), (x + .25, 3.55, .7)], .035, '#C4483A')) for x in (3.6, 5.3)]
def _vagon(asiento, pared, techo, barra_, nombre):
    """Un vagón por dentro, con la puerta en el medio. Sirve para el metro y para el tren del pueblo."""
    caja(0, 1, -.05, 30, 9, .1, '#5E6670', 0); [caja(-9 + i * .6, 1, .01, .05, 9, .02, '#6F7883', 0) for i in range(31)]
    for s in (-1, 1):
        caja(s * 5.75, 4.5, 3.0, 9, .24, 6.2, pared, .05, brillo=.2); caja(s * 3.35, 4.36, 3.35, 2.9, .1, 1.75, '#C9D2D0', .3, brillo=.15); caja(s * 3.35, 4.3, 3.35, 2.65, .06, 1.5, '#22384E', .25, luz=.12, brillo=.05)
        caja(s * 3.6, 3.85, .85, 3.4, .95, .42, asiento, .16, tx='tela'); caja(s * 3.6, 4.2, 1.5, 3.4, .3, 1.1, asiento, .14, tx='tela'); caja(s * 3.6, 3.9, .35, 3.3, .8, .55, '#8C8F94', .05); caja(s * 1.3, 4.3, 2.55, .2, .4, 5.0, '#C9D2D0', .06, brillo=.2); cil(s * 1.75, 3.3, 2.7, .05, 5.4, barra_, .01, brillo=.12)
    caja(0, 4.5, 5.6, 3.2, .24, 1.2, pared, .02); caja(0, 2.6, 6.1, 30, 4.4, .16, techo, .02); [caja(x, 2.4, 5.98, 2.4, .5, .08, '#FFF1D0', .03, luz=3.4) for x in (-4.4, -1.4, 1.6, 4.6)]
    tubo([(-9, 3.0, 5.35), (9, 3.0, 5.35)], .045, barra_, brillo=.12)
    for x in (-4.6, -3.7, -2.8, 2.8, 3.7, 4.6): tubo([(x, 3.0, 5.35), (x, 3.0, 4.72)], .03, '#EDE6D6'); aro(x, 3.0, 4.52, .19, .04, '#EDE6D6', (90, 0, 0))
    for x in (-2.6, 2.6): punto(x, 1.6, 5.2, 130, (1, .9, .74), .4)
def _abre(lugar, c, cristal='#2B4C5E'):
    if lugar is None: [(caja(s * .56, 4.44, 2.45, 1.08, .1, 4.8, c, .05, brillo=.25), caja(s * .56, 4.36, 3.1, .72, .06, 2.4, cristal, .1, luz=.15, brillo=.05), caja(s * .1, 4.36, 1.5, .06, .06, .8, CROMO, .02)) for s in (-1, 1)]
    else: [(caja(s * 1.62, 4.2, 2.45, .5, .1, 4.8, c, .05, brillo=.25)) for s in (-1, 1)]; LUGAR[lugar]()
def metro(lugar=None):
    _vagon('#2F6FA8', '#F1EBDC', '#E4DCC8', ORO, 'M'); _abre(lugar, '#2E8C74')
    caja(0, 4.32, 5.42, 5.0, .08, .62, W, .05); tubo([(-2.2, 4.26, 5.4), (2.2, 4.26, 5.4)], .035, '#E9A23B'); [(bola(-2.0 + i * 1.0, 4.24, 5.4, .1, W, luz=.3), aro(-2.0 + i * 1.0, 4.22, 5.4, .1, .025, N, (90, 0, 0))) for i in range(5)]; [texto(t, -2.0 + i * 1.0, 4.22, 5.6, .135, N, .002) for i, t in enumerate(('Minuit', 'Dodo', 'Lune', 'Café', 'Personne'))]
    for s in (-1, 1): caja(s * 5.6, 4.32, 3.4, 1.2, .06, 1.6, ('#E9A23B', '#F2B5C4')[s > 0], .03); texto(('OÙ EST\nLA LUNE ?', 'NE PAS\nMORDRE')[s > 0], s * 5.6, 4.26, 3.4, .24, '#26406B', .004)
def lyon():
    cielo('#F2A65A', .95); caja(0, 22, -.12, 60, 36, .2, '#7FA85A', 0); caja(0, 12, -.02, 60, 6, .1, '#3F8FB5', .02, brillo=.08)
    for x, c, h in ((-3.0, 0, 3.4), (-1.9, 1, 4.0), (-.8, 2, 3.5), (.35, 3, 4.2), (1.5, 1, 3.6), (2.6, 0, 4.0)): caja(x, 18, h / 2, 1.1, 1.2, h, ('#E9A05F', '#F2D08A', '#D9775A', '#F0E0B8')[c], .04); caja(x, 18, h + .15, 1.2, 1.3, .35, '#B5583A', .08); [caja(x + d, 17.36, .9 + j * .85, .26, .06, .48, '#35506B', .01) for d in (-.26, .26) for j in range(int(h / .95))]
    cil(.2, 34, 3.5, 13, 7, '#5E8F4E', 1.2, r2=5); caja(.3, 31, 8.0, 2.4, 1.6, 2.4, '#F6EFE0', .05); [(cil(.3 + s * 1.15, 30.6, 8.4, .4, 3.4, '#F6EFE0', .03), cil(.3 + s * 1.15, 30.6, 10.3, .46, .5, '#8FA6A8', .02, r2=.1)) for s in (-1, 1)]; [tubo([(-7, 12, .9), (-4, 12, 1.9), (-1.2, 12, 1.0)], .22, '#F0E0B8'), tubo([(-1.2, 12, 1.0), (1.4, 12, 1.9), (4.2, 12, 1.0)], .22, '#F0E0B8'), caja(0, 12, 1.95, 14, .8, .25, '#F0E0B8', .03)]; sol_(900, (1, .8, .55))
def nice():
    cielo('#5FC3EA', 1.05); caja(0, 30, -.15, 60, 44, .1, '#1C8FCB', 0, brillo=.08); caja(0, 8, -.08, 30, 7, .2, '#EFE2C4', .05); r = _rnd.Random(4); [bola(r.uniform(-3, 3), r.uniform(5.4, 10.8), .06, r.uniform(.07, .16), ('#D9D0BC', '#C4BBA8', '#F6F1E4')[i % 3], (1.3, 1, .6)) for i in range(60)]; palma(-.95, 9.5, 3.3, .85)
    [(cil(x, y, .95, .04, 1.9, W, .01), cil(x, y, 1.95, .95, .45, c, .02, r2=.05)) for x, y, c in ((.55, 8.4, '#3A6FA8'), (1.9, 10, '#C8322F'))]; caja(.45, 7.6, .3, .62, 1.0, .08, '#3A6FA8', .03, (16, 0, 0)); bola(1.0, 37, 10, 1.8, '#FFF3B0', luz=7); [poli([(x - .55, 0), (x + .55, 0), (x, 1.1)], 24, W, g=.05) for x in (2.6, -2.4)]; cil(7, 36, 1.6, 6, 3.2, '#6FA36A', .4, r2=2.5); sol_(950, (1, .94, .78))
def chamonix():
    cielo('#9CCBEA', .95); caja(0, 22, -.12, 60, 36, .22, W, .1)
    for x, y, r, h in ((-4.2, 32, 6, 9.5), (1.6, 34, 6.5, 13), (7.8, 32, 6, 9)): cil(x, y, h / 2, r, h, '#6F86A4', .1, r2=.12); cil(x, y - .1, h * .74, r * .55, h * .54, '#FFFFFF', .05, r2=.1)
    r = _rnd.Random(6)
    for x, y, e in ((-1.9, 13, 1.2), (-1.0, 16, 1.4), (1.7, 14, 1.3), (2.6, 11, 1.1), (-.95, 9.6, .7)): cil(x, y, .25 * e, .12 * e, .5 * e, '#5B3A22', .02); [(cil(x, y, (.75 + k * .5) * e, (.72 - k * .18) * e, .7 * e, '#2F6B52', .03, r2=.05), cil(x, y - .02, (.98 + k * .5) * e, (.44 - k * .13) * e, .3 * e, W, .03, r2=.04)) for k in range(3)]
    caja(.45, 12, .7, 1.5, 1.2, 1.2, '#7A5232', .04); [caja(.45 + s * .5, 12, 1.62, 1.25, 1.6, .16, W, .06, (0, s * 34, 0)) for s in (-1, 1)]; caja(.45, 11.36, .75, .4, .06, .4, '#FFCB6A', .02, luz=4); [bola(r.uniform(-1.6, 1.6), r.uniform(5.5, 16), r.uniform(.4, 6), r.uniform(.03, .06), W, luz=1.5) for _ in range(46)]; sol_(800, (.86, .93, 1))
def paris_():
    cielo('#2A3A7A', .9); caja(0, 22, -.12, 60, 36, .2, '#4C7A52', 0); eiffel(.05, 22, 9.5, 1.6); [bola(s * (1.5 + i * .5), 14 + i * 2, .8, .75, '#2F6B45', tx='tela') for s in (-1, 1) for i in range(4)]; estrellas(30, z0=5); caja(0, 12, -.01, 1.8, 14, .04, '#D9CBB0', .01); farol(-.95, 8, 2.2, 60); farol(1.0, 10, 2.2, 60); sol_(260, (.6, .7, 1))
def _tejados():
    caja(0, 40, 20, 120, .1, 90, '#1B2A5E', 0, luz=.8); estrellas(70, z0=4)
    r = _rnd.Random(12)
    for k, (y, z, c) in enumerate(((22, 1.6, '#2C3C5A'), (15, .8, '#3B4E6C'), (9, -.1, '#4F6580'))):
        for i in range(9): x = -13 + i * 3.2 + (k % 2) * 1.4; h = z + r.uniform(0, 1.0); caja(x, y, h - 1.0, 3.0, 2.4, 3.4, c, .3); caja(x, y - 1.22, h - .1, .55, .1, .7, '#FFD27A' if r.random() < .5 else '#22384E', .03, luz=2.6); caja(x + 1.0, y, h + 1.1, .7, .5, 1.0, '#8E4A38', .03); [cil(x + .8 + j * .2, y, h + 1.75, .08, .35, '#B5583A', .02) for j in range(3)]
    eiffel(7.2, 27, 12)
    # el tejado de zinc donde uno se para
    caja(0, 2.4, -.1, 16, 5.4, .24, '#7E93A2', .03, brillo=.3); [caja(-7 + i * 1.0, 2.4, .05, .07, 5.4, .1, '#97ABB9', .02, brillo=.25) for i in range(15)]; caja(0, 4.95, .1, 16, .3, .4, '#6B8090', .06)
    caja(-3.9, 4.0, 1.0, 1.5, .9, 2.0, '#A9523A', .05); [cil(-4.35 + i * .42, 4.0, 2.25, .15, .55, '#C2653C', .04) for i in range(3)]; caja(3.9, 4.1, .75, 1.3, .7, 1.5, '#A9523A', .05); [cil(3.6 + i * .5, 4.1, 1.75, .15, .5, '#C2653C', .04) for i in range(2)]
    tubo([(4.5, 4.2, 1.5), (4.5, 4.2, 3.6)], .035, N); [tubo([(4.5 - d, 4.2, z), (4.5 + d, 4.2, z)], .025, N) for z, d in ((3.5, .55), (3.2, .42), (2.9, .3))]
def _media(x, z, R, y, c, luz, esc=1.0, bocado=False):
    P = [(x + R * math.cos(a), z + R * math.sin(a)) for a in [math.radians(-60 + i * 6) for i in range(-3, 24)]]
    return P
def toit():
    _tejados(); X, Z, R = -.5, 9.6, 2.7
    # el hueco: un croissant recortado del cielo, con el borde roto
    A = [math.radians(35 + i * 220 / 26) for i in range(27)]; ext = [(X + R * math.cos(a), Z + R * math.sin(a)) for a in A]; it = [(X + .95 + 2.25 * math.cos(a), Z - .1 + 2.25 * math.sin(a)) for a in [math.radians(48 + i * 196 / 22) for i in range(23)]]
    poli(ext + it[::-1], 30, '#0A1026', luz=.02); L = ext + it[::-1] + [ext[0]]
    for (x1, z1), (x2, z2) in zip(L, L[1:]): caja((x1 + x2) / 2, 29.8, (z1 + z2) / 2, math.hypot(x2 - x1, z2 - z1) * .55, .05, .2, '#FFE7A6', .03, (0, -math.degrees(math.atan2(z2 - z1, x2 - x1)), 0), luz=3)
    texto('?', X - 1.55, 29.6, Z, 1.5, '#5E74B8', .02, luz=.8); punto(0, .5, 5.5, 150, (.55, .7, 1), .8); punto(-3.5, 1.5, 3.4, 50, (1, .75, .45))
def toitluna():
    _tejados(); X, Z = -.5, 9.8; bola(X, 30, Z, 2.9, '#FFEDB8', (1, .5, 1), luz=2.6); [bola(X + dx, 28.5, Z + dz, r, '#F2D084', (1, .2, 1), luz=1.8) for dx, dz, r in ((-1.0, .8, .55), (.8, -.6, .7), (-.4, -1.3, .4), (1.0, 1.2, .3))]
    [bola(X + 2.35 + .5 * math.cos(b), 27.6, Z + 1.75 + .5 * math.sin(b), .42, '#1B2A5E', luz=.8) for b in (0, .9, 1.8, 2.7, 3.6, 4.5, 5.4)]; bola(X + 2.4, 27.6, Z + 1.8, .55, '#1B2A5E', luz=.8); aro(X, 31, Z, 3.7, .08, '#C9D4F2', (90, 0, 0), luz=.8); punto(-.5, 1, 6, 420, (.86, .9, 1), 1); punto(-3.5, 1.5, 3.4, 50, (1, .75, .45))
def enseigne():
    caja(0, 4.4, 2.7, 12, .2, 9, '#F2E2C0', 0); [caja(-5.5 + i * .5, 4.27, -.6 + j * .5, .46, .04, .46, ('#FBF4E6', '#5E93C4')[(i * 2 + j * 3) % 5 == 0], .02, brillo=.2) for i in range(23) for j in range(5)]
    caja(0, 4.1, 3.5, 4.0, .2, 2.5, ORO, .12, brillo=.2); caja(0, 4.0, 3.5, 3.7, .1, 2.2, '#26406B', .08); texto("C'EST DIT,", 0, 3.9, 3.98, .66, '#FFF1C9', .02, luz=.6); texto("C'EST FAIT.", 0, 3.9, 3.18, .66, '#F4C542', .02, luz=.6); [croi(s * 1.55, 3.85, 2.6, .2) for s in (-1, 1)]; [tubo([(s * 1.4, 4.05, 4.7), (s * .6, 4.1, 5.6)], .025, '#E6D9B8') for s in (-1, 1)]; [pan_(2.6 + i * .28, 3.9, 1.6, 1.3, -6 + i * 6) for i in range(3)]; bombillo(0, 2.6, 5.4, p='#C97A3A', e=150)

# ══ LA ESTACIÓN DE LAS 5:55 ══
def ocaso(noche=False):
    if noche: cielo('#16224E', .8); estrellas(90, z0=4); bola(5.5, 38, 13.5, 1.5, '#FFF3CF', luz=5); cs = ('#1B2B52', '#16233F', '#122038')
    else:
        for i, c in enumerate(('#FFC46A', '#FF9E5E', '#F47C5F', '#D9628A', '#9A55A0', '#5E4A9A')): caja(0, 41 - i * .05, 1.5 + i * 4.2 + (12 if i == 5 else 0), 90, .1, 4.6 + (24 if i == 5 else 0), c, .02, luz=.95)
        bola(-1.6, 39, 5.4, 2.1, '#FFE9A0', luz=6); cs = ('#8E4F7E', '#5E3E72', '#3F3560')
    for k, (y, h, c) in enumerate(((36, 6.6, cs[0]), (31, 4.6, cs[1]), (26, 3.0, cs[2]))): poli([(-26, -1), *[(-26 + i * 2.6, h * (.55 + .45 * abs(math.sin(i * 1.13 + k * 1.9)))) for i in range(21)], (26, -1)], y, c, luz=.12)
def fuji(x, y, h, noche=False): cil(x, y, h / 2, h * 1.25, h, '#5E6FA0' if not noche else '#22315E', .1, r2=h * .16, luz=.1); cil(x, y - .1, h * .84, h * .455, h * .34, '#FFF4EE' if not noche else '#C4CDEB', .05, r2=h * .165, luz=.25)
def torii(x, y, e=1, c='#D9472F'):
    for s in (-1, 1): cil(x + s * .9 * e, y, 1.25 * e, .13 * e, 2.5 * e, c, .03, (0, -s * 3, 0)); cil(x + s * .96 * e, y, .12 * e, .18 * e, .24 * e, N, .03)
    caja(x, y, 2.05 * e, 2.3 * e, .16 * e, .18 * e, c, .03); tubo([(x - 1.55 * e, y, 2.78 * e), (x, y, 2.6 * e), (x + 1.55 * e, y, 2.78 * e)], .13 * e, c); tubo([(x - 1.6 * e, y, 2.93 * e), (x, y, 2.75 * e), (x + 1.6 * e, y, 2.93 * e)], .09 * e, N); caja(x, y - .02, 2.33 * e, .3 * e, .14 * e, .4 * e, ORO, .02)
def chochin(x, y, z, c='#E2523C', t=None, e=30): cil(x, y, z, .24, .05, N, .01); bola(x, y, z - .36, .34, c, (1, 1, 1.05), luz=1.5); [aro(x, y, z - .36 + d, .34 * math.sqrt(max(.05, 1 - (d / .36) ** 2)), .012, '#A93425') for d in (-.22, -.11, 0, .11, .22)]; cil(x, y, z - .72, .2, .05, N, .01); jp(t, x, y - .37, z - .36, .26, N, .002) if t else None; punto(x, y - .6, z - .4, e, (1, .5, .28))
def reloj_est(x, y, z, r, hora='5:55'):
    cil(x, y, z, r * 1.12, .2, N, .04, (90, 0, 0)); cil(x, y - .09, z, r, .08, '#FFF7E4', .02, (90, 0, 0), luz=.9); [bola(x + .82 * r * math.sin(k * math.pi / 6), y - .15, z + .82 * r * math.cos(k * math.pi / 6), r * (.075 if k % 3 == 0 else .045), N, (1, .4, 1)) for k in range(12)]
    h, m = map(int, hora.split(':'))
    for a, l, g, c in ((math.radians(h * 30 + m * .5), .5, .06, N), (math.radians(m * 6), .76, .045, '#C8322F')): tubo([(x, y - .17, z), (x + math.sin(a) * l * r, y - .17, z + math.cos(a) * l * r)], g * r * 1.2, c)
def eki(noche=False):
    ocaso(noche); fuji(9.5, 34, 9, noche); caja(0, 20, -.55, 70, 28, .2, '#6E8A4A' if not noche else '#2A3F3A', 0)
    r = _rnd.Random(5); [bola(r.uniform(-14, 14), r.uniform(12, 24), -.2, r.uniform(.4, .9), ('#5E7A3E', '#7F9A4E')[i % 2] if not noche else '#24382E', (1.5, 1, .8), tx='tela') for i in range(40)]
    # la vía
    caja(0, 7.6, -.42, 40, 3.2, .2, '#7A6A5E', .05); [caja(-12 + i * .75, 7.6, -.28, .3, 2.6, .12, '#4A2F1E', .02) for i in range(33)]; [caja(0, 7.6 + s * .75, -.16, 40, .12, .14, '#B8BEC4', .02, brillo=.15, tx='metal') for s in (-1, 1)]
    # andén
    caja(0, 1.4, -.1, 40, 8.6, .22, '#B7AA9A', .03); [caja(-9 + i * 1.2, 1.4, .02, .03, 8.6, .01, '#A2968A', 0) for i in range(16)]; [caja(-9.6 + i * .5, 5.0, .04, .46, .42, .05, '#F2B632', .02) for i in range(40)]; caja(0, 5.62, -.1, 40, .1, .26, '#D9CDB8', .02)
    # techo de madera
    for x in (-4.4, 4.4): caja(x, 3.9, 2.6, .28, .28, 5.2, '#5B3A22', .04); tubo([(x, 3.9, 4.2), (x - .8 * (1 if x > 0 else -1), 3.9, 5.0)], .09, '#5B3A22')
    caja(0, 3.9, 5.1, 12, .26, .28, '#5B3A22', .03); caja(0, 2.6, 5.75, 13, 4.6, .14, '#3E5A66', .03, (-10, 0, 0)); [caja(-6.2 + i * .42, 2.6, 5.84, .12, 4.6, .1, '#4F707E', .04, (-10, 0, 0)) for i in range(31)]
    [tubo([(x, 13, -.5), (x, 13, 7.2)], .1, '#4A2F1E') or caja(x, 13, 6.5, 1.7, .14, .12, '#4A2F1E', .02) for x in (-7.5, 1.8, 9.5)]; [tubo([(-7.5, 13, 6.6 + d), (-2.8, 13, 6.0 + d), (1.8, 13, 6.6 + d), (5.6, 13, 6.0 + d), (9.5, 13, 6.6 + d)], .018, N) for d in (0, .35)]
    # letrero de la estación, banco, reloj y faroles
    caja(-2.7, 4.3, 2.0, 2.7, .14, 1.35, W, .05); caja(-2.7, 4.21, 1.62, 2.7, .04, .22, '#5E9E6E', .01); jp('ゆうやけ', -2.7, 4.2, 2.24, .52, N, .006); texto('YUYAKE', -2.7, 4.2, 1.86, .17, N, .003); [caja(-2.7 + s * 1.15, 4.35, .7, .12, .12, 1.4, '#5B3A22', .02) for s in (-1, 1)]
    caja(2.5, 4.0, .62, 2.6, .7, .12, '#B98A5A', .04); caja(2.5, 4.3, 1.15, 2.6, .1, .5, '#B98A5A', .04); [caja(2.5 + s * 1.05, 4.0, .3, .12, .6, .6, N, .02) for s in (-1, 1)]; reloj_est(1.2, 3.6, 4.15, .52, '5:56' if noche else '5:55'); tubo([(1.2, 3.7, 4.7), (1.2, 3.7, 5.2)], .05, N)
    chochin(-4.0, 3.2, 4.8, t='駅'); chochin(3.6, 3.2, 4.8, t='駅'); punto(0, .6, 4.6, 130 if not noche else 170, (1, .76, .5), .5); punto(-1.6, 9, 4, 0 if noche else 200, (1, .55, .35), 1)
def baiten():
    suelo('#C9BBA6', '#BBAC96', -4, 6, 1.2); caja(0, 4.4, 5, 19, .2, 10, '#7A5232', .02); [caja(-8 + i * .8, 4.27, 5, .05, .04, 10, '#5B3A22', .01) for i in range(21)]
    for z in (2.75, 3.75): caja(0, 4.0, z, 8.6, .6, .09, '#B98A5A', .03)
    col = ('#5E9E6E', '#E9A23B', '#5FA8C9', '#C93A3A', '#F2B5C4', '#6E5A8C'); [cil(-3.9 + i * .36, 4.0, 3.02, .13, .42, col[i % 6], .04, brillo=.15) for i in range(10)]; [caja(.3 + (i % 6) * .6, 4.0, 2.9 + (i // 6) * .24, .52, .42, .22, ('#C93A3A', '#26406B', '#5E9E6E')[i % 3], .03) for i in range(12)]; [bola(-3.7 + i * .55, 4.0, 4.05, .22, ('#C93A3A', '#F2B632', W)[i % 3], (1, 1, 1.05)) for i in range(6)]; [(cil(.1 + i * .5, 4.0, 4.0, .12, .4, '#9AD4EA', .04, brillo=.05), cil(.1 + i * .5, 4.0, 4.26, .06, .16, '#9AD4EA', .02)) for i in range(8)]
    caja(0, 2.6, .85, 10.4, 1.2, 1.7, '#B98A5A', .06); [caja(-4.8 + i * .6, 1.98, .85, .06, .05, 1.6, '#7A5232', .01) for i in range(17)]; caja(0, 2.5, 1.76, 10.7, 1.7, .13, '#D9B07A', .05, tx='madera')
    for i, x in enumerate((-3.4, -2.2, 2.6)): caja(x, 2.3, 1.94, 1.0, .75, .22, ('#C93A3A', N, '#26406B')[i], .04); caja(x, 2.3, 2.06, .9, .65, .04, W, .02); [bola(x - .28 + j * .14, 2.35, 2.08, .08, W) for j in range(3)]; bola(x + .1, 2.2, 2.1, .1, '#F2A65A', (1.4, 1, .6)); bola(x + .3, 2.4, 2.1, .1, '#7FB36A'); bola(x - .16, 2.2, 2.13, .045, '#C8322F')
    cil(1.2, 2.2, 1.98, .2, .3, '#4F7F78', .06); cil(1.2, 2.2, 2.14, .17, .03, '#9DBB5A', .01); cil(3.9, 2.5, 2.05, .34, .5, '#8C5A3C', .12, r2=.3); tubo([(4.2, 2.45, 2.1), (4.5, 2.4, 2.3)], .06, '#8C5A3C'); [tubo([(-.7 + i * .12, 2.3, 1.85), (-.75 + i * .14, 2.3, 2.6)], .02, '#D9B277') for i in range(4)]; [bola(-.74 + i * .137, 2.3, 2.25 + k * .15, .085, ('#A9C98A', W, '#F2B5C4')[k]) for i in range(4) for k in range(3)]; cil(-.5, 2.3, 1.95, .3, .26, '#26406B', .06)
    # noren y farolillos
    tubo([(-5, 3.1, 5.15), (5, 3.1, 5.15)], .05, '#5B3A22')
    for i in range(6): x = -4.0 + i * 1.6; caja(x, 3.1, 4.68, 1.5, .05, .9, '#26406B', .03, (3, 0, 0), tx='tela'); jp('べんとうおちゃ'[i] if i < 4 else 'お茶'[i - 4], x, 3.04, 4.68, .55, W, .004)
    chochin(-4.8, 2.4, 4.6, t='茶'); chochin(4.8, 2.4, 4.6, t='茶'); punto(0, 1.6, 4.6, 210, (1, .78, .5), .4)
def densha(lugar=None):
    _vagon('#3F7F62', '#E9DDC2', '#D9CBAA', '#C9D2D0', ''); _abre(lugar, '#C9603A')
    caja(0, 4.32, 5.42, 3.6, .08, .56, '#26406B', .05); jp('ゆうやけ → 5:55', 0, 4.26, 5.42, .36, '#FFC46A', .006, luz=3)
    for s in (-1, 1): caja(s * 5.7, 4.32, 3.4, 1.2, .06, 1.6, ('#F6E7C8', '#FBE3E6')[s > 0], .03); jp(('ねこ\nです', 'かえる\nです')[s > 0], s * 5.7, 4.26, 3.4, .34, '#8E2B18', .004); [caja(-3.6 + i * 1.8 if s < 0 else 3.0 + i, 3.0, 4.9, .01, .01, .01, W, 0) for i in range(0)]
def michi():
    ocaso(); fuji(.4, 33, 12); caja(0, 16, -.12, 60, 36, .2, '#7F9A4E', 0); caja(0, 8, -.01, 3.0, 24, .06, '#C9AE82', .02); r = _rnd.Random(8)
    for s in (-1, 1): [caja(s * (3.4 + j * 2.6), 5 + i * 3.4, .0, 2.4, 3.1, .08, ('#A9B85A', '#8FA64A')[(i + j) % 2], .02) for i in range(6) for j in range(4)]; [tubo([(s * (2.6 + q * .32), 3.6 + (q % 4) * .8, 0), (s * (2.65 + q * .32), 3.6 + (q % 4) * .8, .5)], .05, '#C9B85A') for q in range(24)]; caja(s * 2.05, 8, .12, .35, 24, .3, '#8E8A78', .05)
    torii(0, 9.5, 1.55); torii(0, 14, 1.4); torii(0, 18.5, 1.3)
    for x in (-2.5, 2.5): cil(x, 4.6, .15, .34, .3, '#9A9A90', .05); cil(x, 4.6, .7, .13, .9, '#9A9A90', .02); caja(x, 4.6, 1.35, .5, .5, .42, '#A8A89E', .06); caja(x, 4.33, 1.35, .26, .06, .24, '#FFD27A', .02, luz=5); cil(x, 4.6, 1.72, .52, .3, '#9A9A90', .04, r2=.1); punto(x, 3.9, 1.5, 45)
    cil(4.6, 8, 1.5, .16, 3.0, '#5B3A22', .04); [bola(4.6 + r.uniform(-1.3, 1.3), 8 + r.uniform(-.6, .6), 3.4 + r.uniform(-.7, 1.0), r.uniform(.45, .7), ('#E8705A', '#F28C3A')[i % 2], tx='tela') for i in range(10)]; punto(0, 1.5, 4.5, 170, (1, .72, .5), .6)
def kyoto():
    ocaso(); caja(0, 22, -.12, 60, 36, .2, '#7F9A4E', 0); caja(0, 12, -.01, 1.9, 16, .05, '#D9CBB0', .02); x = .1
    for k in range(5): z, w = 1.1 + k * 1.35, 3.0 - k * .36; caja(x, 20, z, w * .62, 1.2, 1.0, '#C9553A', .03); caja(x, 19.38, z, w * .5, .05, .5, '#FFCB6A', .02, luz=1.6); cil(x, 20, z + .72, w * .82, .5, '#3E4A5A', .05, r2=w * .34).__setattr__('rotation_euler', (0, 0, math.radians(45)))
    tubo([(x, 20, 7.6), (x, 20, 9.6)], .07, ORO); r = _rnd.Random(3); [bola(s * r.uniform(1.0, 2.6), r.uniform(10, 16), r.uniform(.6, 2.4), r.uniform(.35, .7), ('#E2523C', '#F28C3A', '#D9472F')[i % 3], tx='tela') for i in range(9) for s in (-1, 1)]; torii(0, 9, .78); sol_(700, (1, .7, .45))
def hokkaido():
    cielo('#8FB4DE', .9); caja(0, 22, -.12, 60, 36, .24, W, .1); [cil(x, y, h / 2, q, h, '#7F95B8', .1, r2=.4) and cil(x, y - .1, h * .72, q * .58, h * .58, W, .05, r2=.36) for x, y, q, h in ((-3.5, 34, 8, 8), (4.5, 35, 8, 10))]; r = _rnd.Random(6)
    for x, y, e in ((-1.6, 12, 1.2), (1.9, 13, 1.3), (-2.7, 15, 1.4)): cil(x, y, .2, .1 * e, .5, '#5B3A22', .02); [cil(x, y, (.7 + k * .5) * e, (.68 - k * .17) * e, .66 * e, ('#3F7A6A', W)[k % 2], .03, r2=.05) for k in range(4)]
    bola(.5, 8.6, .55, .62, W, (1, 1, .92)); bola(.5, 8.5, 1.4, .45, W); [bola(.5 + s * .15, 8.08, 1.5, .05, N) for s in (-1, 1)]; cil(.5, 7.95, 1.38, .06, .35, '#F28C3A', .01, (90, 0, 0), .01); cil(.5, 8.55, 1.95, .3, .35, '#C93A3A', .04, r2=.34); tubo([(.1, 8.3, 1.05), (.5, 8.0, 1.0), (.9, 8.3, 1.05)], .09, '#26406B', tx='tela')      # un muñeco de nieve japonés: dos bolas, no tres
    [bola(r.uniform(-1.6, 1.6), r.uniform(5.5, 16), r.uniform(.4, 6), r.uniform(.03, .065), W, luz=1.5) for _ in range(60)]; sol_(800, (.86, .92, 1))
def okinawa():
    cielo('#5FD0EA', 1.05); caja(0, 30, -.15, 60, 44, .1, '#18B7B0', 0, brillo=.08); caja(0, 8, -.08, 30, 7, .2, '#FBEFD2', .05); palma(-1.0, 9.6, 3.0, .85); bola(1.5, 37, 9.5, 1.8, '#FFF3B0', luz=7); cil(-6, 35, 1.4, 5, 2.8, '#4F9555', .4, r2=2.4); C = '#C9603A'
    caja(.55, 8.2, .35, 1.0, .8, .7, '#D9CDB8', .06); bola(.55, 8.2, 1.05, .42, C, (1, .9, 1)); bola(.55, 8.05, 1.65, .4, C); [bola(.55 + .42 * math.cos(a), 8.15, 1.68 + .42 * math.sin(a), .13, '#A8482A') for a in (i * .7 for i in range(9))]; [bola(.55 + s * .15, 7.68, 1.74, .07, W) for s in (-1, 1)]; caja(.55, 7.7, 1.5, .34, .1, .12, W, .02); [bola(.55 + s * .3, 7.8, .78, .14, C) for s in (-1, 1)]; sol_(950, (1, .94, .78))
def tokyo():
    cielo('#2B2A66', .95); caja(0, 22, -.12, 60, 36, .2, '#2A2F45', 0); r = _rnd.Random(7)
    for i in range(14): x = -6.5 + i; h = r.uniform(2.6, 7.0); y = r.uniform(15, 26); caja(x, y, h / 2, .95, 1.4, h, ('#3E4A78', '#4B4070', '#2F5A7A')[i % 3], .03); [caja(x + d, y - .72, .6 + j * .55, .2, .04, .26, ('#FFD27A', '#8FE3F2', '#FF9AC0')[r.randrange(3)], .01, luz=3) for d in (-.25, .1) for j in range(int(h / .6)) if r.random() < .7]
    for s in (-1, 1): tubo([(.2 + s * 1.5, 28, 0), (.2 + s * .55, 28, 4.0), (.2 + s * .08, 28, 10.5)], .13, '#F2552F', luz=.9)
    [caja(.2, 28, z, w, .5, .3, W, .04, luz=.8) for z, w in ((3.0, 1.7), (6.4, .8))]; [tubo([(.2 - w, 28, z), (.2 + w, 28, z + .7)], .05, '#F2552F', luz=.9) for z, w in ((1, 1.2), (2, .95), (4.2, .5), (5.2, .4))]
    for i, (t, c) in enumerate((('ラーメン', '#FF5B45'), ('カラオケ', '#5FD0EA'))): caja((-.95, .95)[i], 9.5 + i, 2.3, .5, .2, 2.4, N, .04); [jp(q, (-.95, .95)[i], 9.36 + i, 3.15 - j * .56, .42, c, .01, luz=5) for j, q in enumerate(t)]
    caja(0, 9, -.02, 3, 12, .04, '#3A3F58', .01, brillo=.08); sol_(300, (.7, .6, 1)); punto(0, 7, 3, 80, (1, .5, .7))
def casa_tren(): LUGAR['casa']()
def jimusho():
    suelo('#8A5F3C', '#7E5535', -4, 6, 1); caja(0, 4.4, 5, 19, .2, 10, '#D9C9A2', .02); caja(0, 4.26, .8, 19, .12, 1.6, '#5B3A22', .02); [caja(-8 + i * .7, 4.18, .8, .04, .05, 1.5, '#4A2F1E', .01) for i in range(24)]
    # ventana con el atardecer que no se acaba
    caja(-2.5, 4.24, 3.3, 3.3, .14, 2.2, '#5B3A22', .04); [caja(-2.5, 4.15 - i * .004, 2.55 + i * .38, 3.0, .04, .4, c, 0, luz=1.3) for i, c in enumerate(('#FFC46A', '#FF9E5E', '#F47C5F', '#D9628A', '#9A55A0'))]; bola(-3.1, 4.12, 2.9, .3, '#FFE9A0', (1, .15, 1), luz=5); poli([(-4.0, 2.35), (-3.6, 2.7), (-2.9, 2.5), (-2.2, 3.0), (-1.6, 2.6), (-1.0, 2.75), (-1.0, 2.35)], 4.08, '#5E3E72', luz=.1); [caja(-2.5 + d, 4.08, 3.3, .07, .08, 2.1, '#5B3A22', .01) for d in (-.75, 0, .75)]; caja(-2.5, 4.08, 3.3, 3.2, .08, .07, '#5B3A22', .01); punto(-2.5, 3.2, 3.2, 90, (1, .6, .4), .8)
    reloj_est(.3, 4.2, 4.2, .56); caja(2.75, 4.2, 3.4, 2.7, .1, 2.0, '#3F6B52', .05); caja(2.75, 4.13, 3.4, 2.5, .05, 1.8, '#4F7F62', .02); [jp(t, 2.75, 4.08, 4.0 - i * .38, .27, c, .002) for i, (t, c) in enumerate((('5:55  きょうと', W), ('5:55  とうきょう', W), ('5:55  やま', '#FFC46A'), ('5:56  ?', '#F29A9A')))]
    # escritorio, micrófono, silla de jefe
    caja(0, 2.5, 1.62, 6.6, 1.5, .14, '#7A5232', .05); [caja(s * 2.5, 2.6, .8, 1.3, 1.2, 1.55, '#7A5232', .05) for s in (-1, 1)]; [(caja(s * 2.5, 1.98, z, 1.1, .06, .42, '#8F6440', .04), bola(s * 2.5, 1.92, z, .06, ORO, brillo=.1)) for s in (-1, 1) for z in (.45, .95)]
    caja(0, 3.6, 2.3, 1.7, .3, 2.0, '#7A2A2C', .25, tx='tela'); caja(0, 3.65, 2.3, 1.9, .2, 2.2, '#4A2F1E', .25); cil(-2.0, 2.2, 1.75, .26, .12, N, .03); tubo([(-2.0, 2.2, 1.8), (-1.98, 2.15, 2.25), (-1.8, 2.0, 2.45)], .04, CROMO, brillo=.1); bola(-1.76, 1.95, 2.5, .14, N); caja(-2.75, 2.4, 1.9, .8, .6, .42, '#C9D2D0', .06, brillo=.2); [cil(-2.95 + i * .4, 2.08, 1.95, .12, .05, N, .01, (90, 0, 0)) for i in range(2)]; caja(-2.75, 2.09, 1.78, .3, .03, .07, '#C8322F', .01, luz=3)
    [caja(1.7, 2.3, 1.72 + i * .05, .8, .55, .045, (W, '#F2D9A0')[i % 2], .01, (0, 0, i * 5)) for i in range(5)]; cil(2.8, 2.4, 1.9, .2, .36, '#4F7F78', .05); tubo([(.75, 2.0, 1.72), (1.05, 2.05, 1.72)], .04, CROMO); bola(.68, 2.0, 1.75, .1, ORO, brillo=.1); cil(3.9, 3.7, 1.0, .5, 2.0, '#3E5A66', .05); [tubo([(3.8 + i * .12, 3.6, 1.9), (3.7 + i * .2, 3.6, 2.8)], .04, ('#C93A3A', '#5E9E6E', W)[i]) for i in range(3)]
    for x in (-1.8, 2.4): bombillo(x, 2.0, 5.0, p='#3F6B52', e=110)
def kanban():
    ocaso(); caja(0, 4.4, .4, 14, .2, 2.6, '#5B3A22', .03); [caja(s * 2.3, 4.2, 2.6, .26, .26, 5.6, '#5B3A22', .04) for s in (-1, 1)]; caja(0, 4.1, 5.15, 6.2, .9, .16, '#3E4A5A', .05); caja(0, 4.1, 5.35, 5.6, .5, .2, '#3E4A5A', .05)
    caja(0, 4.05, 3.45, 4.3, .18, 2.5, '#B98A5A', .06); caja(0, 3.94, 3.45, 4.0, .06, 2.2, '#F6E7C8', .03); jp('いった とおり', 0, 3.88, 3.95, .56, N, .01); jp('に なる。', 0, 3.88, 3.15, .62, '#C8322F', .01); caja(1.55, 3.88, 2.65, .34, .03, .34, '#C8322F', .03); jp('駅', 1.55, 3.85, 2.65, .24, W, .003); chochin(-2.9, 3.4, 4.9); chochin(2.9, 3.4, 4.9); punto(0, 1.5, 4.4, 170, (1, .8, .55), .5)
LUGAR.update(lyon=lyon, nice=nice, chamonix=chamonix, paris=paris_, kyoto=kyoto, hokkaido=hokkaido, okinawa=okinawa, tokyo=tokyo)
_C = ((0, -4.6, 2.9), (0, 4, 2.75), 34)
E.update(boulangerie=(boulangerie, *_C, (.75, .6, .42), .45), vitrine=(vitrine, (0, -4.6, 2.5), (0, 4, 2.7), 34, (.2, .28, .55), .45), rue=(rue, (0, -5.2, 2.3), (0, 6, 3.4), 30, (.25, .33, .65), .5), metro=(metro, (0, -4.6, 2.7), (0, 4, 2.85), 32, (.6, .65, .7), .5), toit=(toit, (0, -5.4, 2.7), (0, 6, 4.0), 30, (.22, .3, .62), .5), toitluna=(toitluna, (0, -5.4, 2.7), (0, 6, 4.0), 30, (.32, .4, .7), .6),
     eki=(eki, (0, -5.4, 2.4), (0, 6, 2.95), 32, (.85, .55, .5), .5), ekinoche=((lambda: eki(True)), (0, -5.4, 2.4), (0, 6, 2.95), 32, (.22, .3, .6), .5), baiten=(baiten, *_C, (.75, .58, .42), .42), densha=(densha, (0, -4.6, 2.7), (0, 4, 2.85), 32, (.7, .6, .5), .5), michi=(michi, (0, -5.4, 2.2), (0, 6, 2.9), 32, (.85, .55, .5), .55), jimusho=(jimusho, *_C, (.7, .55, .42), .42))
for _l in ('lyon', 'nice', 'chamonix', 'paris'): E['p_' + _l] = ((lambda l=_l: metro(l)), (0, -4.6, 2.7), (0, 4, 2.85), 32, (.62, .68, .75), .55)
for _l in ('kyoto', 'hokkaido', 'okinawa', 'tokyo'): E['p_' + _l] = ((lambda l=_l: densha(l)), (0, -4.6, 2.7), (0, 4, 2.85), 32, (.7, .62, .55), .55)
E['p_casam'] = ((lambda: metro('casa')), (0, -4.6, 2.7), (0, 4, 2.85), 32, (.62, .68, .75), .55); E['p_casad'] = ((lambda: densha('casa')), (0, -4.6, 2.7), (0, 4, 2.85), 32, (.7, .62, .55), .55)
E.update(s_enseigne=(enseigne, (0, -3.4, 3.4), (0, 4, 3.45), 38, (.75, .62, .45), .42), s_kanban=(kanban, (0, -3.4, 3.4), (0, 4, 3.45), 38, (.85, .55, .5), .5))
