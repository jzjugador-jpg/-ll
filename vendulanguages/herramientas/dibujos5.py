# ── QUINTA TANDA: «Me gusta / No me gusta». Las cosas enamoradas, el basurero que se las traga y lo que se rompe. Lo carga dibujos.py ──
def poli(P, y, c, luz=0, g=.05):
    """una lámina recortada de frente: trozos de vidrio"""
    import bmesh
    me = bpy.data.meshes.new('pl'); o = bpy.data.objects.new('pl', me); bpy.context.collection.objects.link(o); bm = bmesh.new(); bm.faces.new([bm.verts.new((x, y, z)) for x, z in P]); bm.normal_update(); bm.to_mesh(me); bm.free(); me.materials.append(mat(c, luz=luz)); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = g; return o
def amada_(y, z, e=1, ax=1.15, az=-.35):
    """ojos caídos con pestañas, cachetes, labios y guantes abiertos para el abrazo"""
    for s in (-1, 1):
        x = s * .34 * e; bola(x, y, z, .27 * e, W, (1, .5, 1.1), brillo=.12); bola(x - s * .04 * e, y - .13 * e, z + .03 * e, .16 * e, '#5A2E1A', (1, .4, 1.1), brillo=.1); bola(x + .05 * e, y - .2 * e, z + .1 * e, .055 * e, W, (1, .5, 1), luz=1)
        bola(x, y - .03 * e, z + .17 * e, .285 * e, '#C9577E', (1, .6, .55))
        [tubo([(x + s * d * e, y - .12 * e, z + .12 * e), (x + s * (d + .16) * e, y - .16 * e, z + (.3 + i * .07) * e)], .024 * e, N) for i, d in enumerate((.22, .12, .0))]
        bola(s * .56 * e, y + .04, z - .36 * e, .15 * e, '#F2728E', (1, .4, .7))
        tubo([(s * ax, 0, z + az), (s * (ax + .4), -.2, z + az + .05), (s * (ax + .55), -.35, z + az + .5)], .1, N); bola(s * (ax + .55), -.36, z + az + .6, .19, W)
    [bola(s * .09 * e, y - .1 * e, z - .4 * e, .11 * e, '#D22F45', (1.1, .6, .75), brillo=.12) for s in (-1, 1)]; bola(0, y - .08 * e, z - .48 * e, .13 * e, '#D22F45', (1.1, .6, .6), brillo=.12)
def _am(n, f, *c, al=4.7, cz=.1):
    def g(k): f(); amada_(*c)
    D['am_' + n] = (g, '', 520, 520, al, (0, 0, cz), {})
_am('coffee', coffee, -1.08, .0, 1.05, 1.1); _am('icecream', icecream, -.87, .5, 1.05, .95, -.3); _am('sun', sun, -.62, .05, 1.25, 1.35, -.2)
_am('fish', lambda: (bola(0, 0, 0, 1.15, '#EF8354', (1.25, .8, 1.05)), [cil(s * .35, .5, 1.25, .1, .7, '#D9622F', .03, (0, s * 22, 0), .3) for s in (-1, 0, 1)], [cil(s * .5, 0, -1.3, .14, .5, '#D9622F', .05, (0, s * -30, 0), .42) for s in (-1, 1)], caja(0, -.86, -.95, .26, .1, .2, AZUL, .04), caja(0, -.8, -1.4, .36, .1, .7, AZUL, .08)), -.8, .3, 1.15, 1.3, -.4, cz=.1)
_am('arepita', lambda: (arepa_(0, 0, 0, 2.7, 1)), -1.32, .15, 1.05, 1.35, -.2, al=4.4, cz=.1)
@dib(520, 640, 5.9, (0, 0, .45), ('', '-b'))
def basura(k):
    C, O = '#7F9296', '#5C6D72'; cil(0, 0, -.9, 1.0, 2.5, C, .06, r2=1.22, brillo=.25); [cil(1.12 * math.sin(a), -1.12 * math.cos(a), -.95, .06, 2.0, O, .03, brillo=.25) for a in (i * .42 - 1.68 for i in range(9)) if abs(a) > .9]; aro(0, 0, .35, 1.24, .1, O, brillo=.25); aro(0, 0, -2.1, 1.02, .08, O, brillo=.25)
    ojos(-1.1, -.25, .4, .24, k, '#3F8F5A', '#93A6AA', .5 if k == '' else .1); cejas(-1.2, .12, .4, .24, '#3A474B', k, .06, .08)
    if k == '-b': cil(0, 0, .37, 1.15, .06, '#2A1216', .01); bola(0, -.55, .42, .62, '#D9455A', (1, .9, .3)); tubo([(.2, -1.0, .45), (.72, -1.05, .25), (.82, -1.1, -.75)], .22, '#D9455A'); cil(.2, .85, 1.55, 1.3, .16, C, .06, (68, 0, 0), brillo=.25); aro(.2, .72, 1.6, .26, .06, O, (0, 90, 0))
    else: cil(0, 0, .5, 1.32, .16, C, .06, (0, 4, 0), brillo=.25); aro(0, 0, .66, .3, .07, O, (90, 0, 0)); tubo([(-.4, -1.24, -.85), (0, -1.3, -.78), (.42, -1.24, -.9)], .06, '#3A474B')
    [bola(s * .55, -.5, -2.2, .24, '#C93A26', (1, 1.4, .6)) for s in (-1, 1)]; tubo([(.95, -.3, .5), (1.35, -.7, .2), (1.3, -.8, -.3)], .13, '#F2C14E'); bola(-1.0, -.62, .5, .2, '#6FAE5A', (1.4, .6, .6))
@dib(420, 440, 4.4)
def ventrota(k):
    caja(0, .1, .1, 2.6, .24, 2.9, W, .08); caja(0, .0, .1, 2.2, .1, 2.5, '#12232B', .02)
    for i in range(13): a = i / 13 * math.tau; r = .55 + (i * 7 % 5) * .07; q = [(1.1 * max(-1, min(1, 1.5 * math.cos(a + d))), .1 + 1.25 * max(-1, min(1, 1.5 * math.sin(a + d)))) for d in (-.17, .17)]; poli(q + [(r * math.cos(a), .1 + r * math.sin(a))], -.07, '#9ADCF2', .35, .04)
    caja(0, -.2, -1.45, 2.9, .5, .16, W, .05); [caja(s * 1.25, -.16, .35, .5, .12, 2.5, '#E8694A', .08, (0, s * 11, 0), tx='tela') for s in (-1, 1)]; tubo([(-1.6, -.18, 1.8), (1.6, -.18, 1.4)], .06, '#C9A25A')
@dib(300, 300, 2.4)
def vidrio(k): poli([(-.8, -.6), (.3, -.9), (.9, .2), (-.1, .95)], 0, '#9ADCF2', .35, .1); poli([(-.55, -.4), (-.35, -.5), (.15, .55), (0, .65)], -.08, W, .6, .02)
@dib(760, 170, 6.6, (0, 0, -.3))
def charco(k): [bola(x, y, -.3, r, c, (1.5, 1, .2), brillo=.08) for x, y, r, c in ((0, 0, 1.6, '#F6B8C4'), (-1.7, .1, .8, '#F6B8C4'), (1.8, -.1, .95, '#F6B8C4'), (.5, -.5, .7, CREMA), (-1, -.4, .5, CREMA))]; bola(-.2, -1.0, .1, .24, ROJO, brillo=.1)
@dib(420, 460, 3.6)
def rosa(k):
    tubo([(.1, 0, .2), (.0, 0, -.7), (.2, 0, -1.5)], .08, '#4F8C50'); [bola(x, 0, z, .3, '#4F8C50', (1.3, .4, .5), (0, r, 0)) for x, z, r in ((.45, -.7, -30), (-.3, -1.0, 30))]
    bola(.1, 0, .75, .55, '#C8283E'); [aro(.1 + .1 * math.sin(i), -.1 * math.cos(i), .75 + i * .1, .5 - i * .09, .13, ('#E0405A', '#C8283E')[i % 2], (12 * math.sin(i * 2), 14 * math.cos(i * 2), 0), brillo=.3) for i in range(5)]; [bola(.1 + .5 * math.sin(a), -.35 * math.cos(a), .5, .38, '#D6334C', (1, .7, 1)) for a in (0, 1.3, 2.6, 3.9, 5.2)]
_am('apple', apple, -.98, .1, 1.15, 1.15, -.2)
_am('pancakes', pancakes, -1.34, -.3, 1.0, 1.4, -.1, al=5.0, cz=-.2)
_am('croissant', lambda: D['croissant'][0](''), -.9, .15, 1.05, 1.45, -.3)
_am('dango', lambda: D['dango'][0](''), -.72, .45, .82, .72, -.3, al=5.0, cz=.0)
_am('ocha', lambda: D['ocha'][0](''), -1.06, -.15, 1.0, 1.0, -.2, al=4.4, cz=.0)
@dib(420, 260, 3.9)
def curita(k):
    caja(0, 0, 0, 3.3, .22, 1.15, '#E9A878', .5); caja(0, -.1, 0, 1.15, .16, 1.0, '#F7D9BE', .14); [bola(s * (.95 + i * .32), -.14, z, .055, '#B87748') for s in (-1, 1) for i in (0, 1) for z in (-.24, 0, .24)]; [bola(s * .18, -.2, .02, .07, N) for s in (-1, 1)]; tubo([(-.13, -.2, -.2), (0, -.21, -.26), (.13, -.2, -.2)], .03, N)
@dib(420, 520, 4.4, (0, 0, .1))
def sellote(k):
    """el sello de «mío»: mango de madera, cara de funcionario y goma roja"""
    bola(0, 0, 1.35, .62, '#8A4B2A', (1, 1, .9), brillo=.25); cil(0, 0, .45, .3, 1.3, '#8A4B2A', .05, r2=.24, brillo=.25); aro(0, 0, -.1, .42, .1, '#F2C14E', brillo=.3)
    caja(0, 0, -.75, 2.7, 1.1, 1.15, '#A55A32', .16, brillo=.2); caja(0, 0, -1.45, 2.8, 1.2, .3, ROJO, .08)
    ojos(-.56, -.6, .36, .2, k, '#5A2E1A', '#A55A32', .3); cejas(-.6, -.25, .38, .24, N, k, .06, .1); tubo([(-.32, -.6, -1.06), (0, -.62, -1.0), (.32, -.6, -1.06)], .05, N)
# ── comprar y quién eres (js/colmo.js) ──
@dib(520, 620, 5.6, (0, 0, -.15))
def inflado(k):
    """el precio, inflado como un globo: arriba queda libre para el número"""
    bola(0, 0, .35, 2.1, ROJO, (1, .9, 1.08), brillo=.35); cil(0, 0, -2.05, .3, .34, '#A82A20', .04, r2=.12); aro(0, 0, -2.22, .24, .07, '#A82A20'); tubo([(0, 0, -2.3), (.18, 0, -2.55), (-.1, 0, -2.85)], .035, W)
    ojos(-1.75, -.62, .46, .22, k, '#5A2E1A', ROJO, .35); cejas(-1.86, -.3, .46, .24, N, k, .06, .1); tubo([(-.42, -1.72, -1.02), (0, -1.76, -1.16), (.42, -1.72, -1.02)], .06, N)
@dib(560, 640, 5.8, (0, 0, .1), ('', '-b'))
def bolsa(k):
    """la bolsa que se lo traga todo"""
    C, O = '#E2A65E', '#B97B3A'; caja(0, 0, -.7, 3.3, 1.5, 3.5, C, .1); caja(0, -.02, .92, 3.36, 1.54, .3, O, .05)
    [tubo([(-.75, y, 1.0), (-.7, y, 1.9), (0, y, 2.25), (.7, y, 1.9), (.75, y, 1.0)], .085, ROJO) for y in (-.6, .6)]
    ojos(-.78, .1, .5, .3, k, '#2F6F9F', C, .1); cejas(-.86, .55, .5, .3, N, k, .07, .08)
    if k == '-b': bola(0, -.72, -1.15, .95, '#3A1016', (1, .25, .82)); bola(0, -.86, -1.6, .5, '#E0556A', (1, .3, .5)); [caja(s * .28, -.93, -.5, .4, .1, .28, W, .05) for s in (-1, 1)]
    else: tubo([(-.6, -.8, -.85), (0, -.84, -1.15), (.6, -.8, -.85)], .075, N); bola(.42, -.82, -1.12, .2, '#E0556A', (1, .4, 1))
@dib(620, 620, 5.2)
def planeta(k):
    """un mundo entero para ponerle tu nombre"""
    bola(0, 0, 0, 2.2, '#2E86C9', brillo=.3)
    [bola(x, y, z, r, c, s) for x, y, z, r, c, s in ((-.9, -1.55, .75, .85, '#6FAE5A', (1.1, .6, .8)), (.75, -1.75, -.25, .7, '#6FAE5A', (.8, .6, 1.2)), (-.55, -1.75, -1.0, .55, '#E9C46A', (1.2, .5, .6)), (1.35, -1.2, 1.0, .5, '#6FAE5A', (.8, .6, .7)), (0, -.5, 1.95, .75, W, (1.3, 1, .35)), (0, -.6, -1.95, .7, W, (1.2, 1, .3)))]
    [bola(x, -2.15 + abs(x) * .28, z, .24, W, (1.7, .5, .7)) for x, z in ((-1.3, .05), (.2, .75), (1.1, -1.05))]
