"""Las escenas de la tercera tanda: París (francés) y la estación de las 5:55 (japonés). cine.py ejecuta este archivo dentro de su propio espacio."""
PANA, METR, CALLE_, TEJ = ((.75, .6, .42), .45), ((.62, .68, .75), .55), ((.25, .33, .65), .5), ((.32, .4, .7), .6)
AND, TREN, BAI = ((.85, .55, .5), .5), ((.7, .62, .55), .55), ((.75, .58, .42), .42)
def seca(o, k): o.scale = (k, k, k)
def gato_(c='#5B6066', p='#F4F1EA'):
    """Un gato sentado, de frente. Mide unas tres unidades."""
    bola(0, .1, -.7, .75, c, (.95, .85, 1.1), tx='pelo'); bola(0, -.45, -.75, .42, p, (.9, .6, 1.15), tx='pelo'); bola(0, 0, .45, .72, c, (1.1, .92, .92), tx='pelo')
    for s in (-1, 1): cil(s * .45, .0, 1.05, .28, .5, c, .04, (0, s * 16, 0), .03, tx='pelo'); cil(s * .45, -.1, 1.02, .16, .34, '#E8A0A0', .03, (0, s * 16, 0), .02); bola(s * .28, -.58, .52, .17, '#CFE36A', (1, .5, 1.05), brillo=.12); bola(s * .28, -.67, .52, .08, F.N, (.6, .4, 1.4)); bola(s * .32, -.55, -1.4, .22, p, (1, 1.4, .7)); [tubo([(s * .2, -.72, .3 + d), (s * .75, -.66, .32 + d * 2)], .014, W) for d in (-.06, .05)]
    bola(0, -.72, .34, .07, '#E8A0A0', (1.3, .6, .8)); bola(0, -.62, .22, .2, p, (1.2, .6, .7), tx='pelo'); tubo([(.6, .3, -1.2), (1.25, .3, -.9), (1.2, .3, .1), (1.5, .3, .5)], .14, c, tx='pelo')
def caramelo_(c, b): bola(0, 0, 0, .5, c, (1, .8, .85), brillo=.12); [cil(s * .72, 0, 0, .34, .4, b, .03, (0, s * -90, 0), .06) for s in (-1, 1)]; aro(0, 0, 0, .43, .05, b, (0, 90, 0))
def zarpa_(c, col='#FBF3EE'):
    """Un brazo de gato que entra desde abajo: la mano queda en el origen."""
    tubo([(0, .1, -4.5), (.05, .05, -2), (0, 0, 0)], .34, c, tx='pelo'); bola(0, -.05, .1, .48, col, (1.05, .85, .95), tx='pelo'); bola(0, -.44, .02, .17, '#F2A0A0', (1.2, .4, 1)); [bola(dx, -.4, .3 - abs(dx) * .3, .09, '#F2A0A0', (1, .4, 1)) for dx in (-.24, 0, .24)]
# ══ PARÍS ══
@esc(28, F.boulangerie, *PANA)
class chat:
    """«J'ai un chat dans la gorge.» Y sale."""
    def __init__(s): s.m = Muneco('marcel', ('', '-b', '-w')).pon(-.25, .9, 3.33 * .52, .52); s.c = Muneco('colette', ('', '-w')).pon(1.35, 1.9, 3.33 * .44, .44, -14); s.g = grupo(gato_); s.b = grupo(lambda: bola(0, 0, 0, .27, '#F4EDE6', (1, .8, 1))); polvo(s, 22, lambda i, r: bola(0, 0, 0, .035, '#5B6066', tx='pelo'))
    def mueve(s, i, c):
        K = 13; j = i - K; b = sua(tr(i, 4, K - 1)); mx, mz = -.25, SUELO
        s.m.pose(k='-b' if i < 4 else '-w' if i < K + 3 else '' if j % 6 < 4 else '-b', hx=-16 * b if j < 3 else 0, sz=1 + .1 * b if j < 0 else 1 - .16 * bote(j / 9), al=20 if i < 4 else 70 if j < 4 else 10, ar=20 if i < 4 else 80 if j < 4 else 10, ab=6, dx=.05 * (-1) ** i if 4 <= i < K else 0)
        ver(s.b, 5 <= i < K); s.b.location = (mx, .42, mz - .42 + .3 * tr(i, 5, K)); seca(s.b, .55 + .35 * abs(math.sin(i * 1.3)))
        ver(s.g, i >= K - 2)
        if j < 0: s.g.location = (mx, .2, mz + .14); seca(s.g, .05 + .035 * (i - K + 3)); s.g.rotation_euler = (0, 0, 0)
        else:
            q = min(1, j / 7); s.g.location = (mx + .1 * math.sin(q * 3), .2 + .7 * q, mz + .14 + 1.41 * q + 1.5 * math.sin(q * math.pi) * .8); e = .16 + .2 * sua(j / 5); s.g.scale = (e * (1 + .15 * bote(max(0, j - 7) / 8)), e, e * (1 - .2 * bote(max(0, j - 7) / 8) if j >= 7 else 1)); s.g.rotation_euler = (0, math.radians(360 * q if q < 1 else 4 * math.sin(i * .8)), 0)
        a = j > 0; s.c.pose(k='-w' if a else '', al=105 if a else 0, ar=105 if a else 0, ab=16, dz=.45 * abs(math.sin(j * .8)) * math.exp(-j * .12) if a else 0)
        for o, r in s.pt: t = max(0, j) / 12; nada(o, j < 0 or t > 1); o.location = (mx + r[0] * 1.7 * t ** .6, .1, mz + .5 + r[1] * .8 * t + .6 * t)
        x, z = tiembla(i, K, .11); k = sua(tr(i, 2, 11)) * (1 - sua(tr(i, K, K + 5))); camara(c, (x - .1 * k, -3.7 + 1.0 * k, 2.35 + z), (-.1 * k, 1, 2.2 + .1 * k))
def solazo_(qa, qb, cara=1):
    class _c(A['sol'][0]):
        """Te conviertes en el sol y enciendes el local entero."""
        def __init__(s):
            s.l = [(o, o.data.energy) for o in bpy.data.objects if o.type == 'LIGHT']; s.y = Muneco('yo', ('', '-b', '-w')).pon(0, .9, SUELO); s.s = grupo(M.D['yo_sun'][0], ''); s.p = ESC.luzp(0, 1.9, 4.0, 1, (1, .74, .34), .9); s.wa = Muneco(qa, ('', '-w')).pon(-1.4, 2.0, 3.33 * .42, .42, 12); s.d = Muneco(qb, ('', '-w')).pon(1.4, 2.0, 3.33 * .42, .42, -12)
            nodo = lambda m: m.use_nodes and m.node_tree.nodes.get('Principled BSDF'); s.em = [m for m in bpy.data.materials if nodo(m) and nodo(m).inputs['Emission Strength'].default_value > .5 and nodo(m).inputs['Emission Color'].default_value[0] > .6]; s.e0 = [nodo(m).inputs['Emission Strength'].default_value for m in s.em]; s.em = [m for m in s.em if not any(m.name in [x.name for x in o.data.materials if x] for o in s.s.children_recursive if hasattr(o.data, 'materials'))]; s.e0 = [nodo(m).inputs['Emission Strength'].default_value for m in s.em]
    return _c
def _pon(nom, n, dec, amb, cls): cls.__name__ = nom; esc(n, dec, *amb)(cls)
_pon('soleil', 28, F.boulangerie, PANA, solazo_('marcel', 'colette')); _pon('taiyo', 28, F.eki, AND, solazo_('tanuki', 'kiku'))
for _q in ('fromage', 'caniche', 'baguette'): esc(26, F.boulangerie, *PANA)(cae(_q, 'marcel', 'colette', nom='llega_'))
@esc(28, F.rue, *CALLE_)
class cordes:
    """«Il pleut des cordes !» En español llueven cántaros; en francés, cuerdas."""
    def __init__(s):
        s.c = Muneco('colette', ('', '-b', '-w')).pon(-1.05, 1.0, 3.33 * .48, .48, 8); s.m = Muneco('marcel', ('', '-b', '-w')).pon(1.05, .9, 3.33 * .48, .48, -8)
        def soga(i, r): return grupo(lambda: (tubo([(.09 * math.sin(k * 1.1 + i), 0, k * .55) for k in range(7)], .055, ('#D9B277', '#C99A58', '#E7C78F')[i % 3], tx='tela'), bola(.09 * math.sin(i), 0, 0, .1, '#8A5F3C'), [tubo([(.09 * math.sin(i) + d, 0, -.02), (.09 * math.sin(i) + d * 2, 0, -.22)], .02, '#E7C78F') for d in (-.05, 0, .05)]))
        polvo(s, 36, soga); s.ro = [grupo(lambda: [aro(0, 0, .06 + h * .1, .4 - h * .05, .06, '#D9B277', tx='tela') for h in range(4)]) for _ in range(5)]
    def mueve(s, i, c):
        K = 9
        for q, (o, r) in enumerate(s.pt): t = (i - K + 2) / 7 - (q % 12) / 9; p = t % 1.35 if t > 0 else -1; nada_(o, 0 <= p < 1.05 and i > 4); o.location = (r[0] * 3.2, 1.6 + 2.4 * (r[1] + 1) if q % 3 else -.4, 6.6 - 6.8 * p); o.rotation_euler = (0, math.radians(8 * r[2]), 0)
        for q, o in enumerate(s.ro): e = .8 * sua(tr(i, K + 3 + q * 3, K + 6 + q * 3)); seca(o, max(.001, e)); o.location = ((-2.0, 2.1, .1, -.7, 1.7)[q], (1.6, 1.9, 2.4, .1, .2)[q], 0)
        a = i > K; s.c.pose(k='-b' if i < 6 else '-w' if a else '', al=20 if i < K else 95, ar=20 if i < K else 95, ab=10, hx=-12 if 5 < i < K + 3 else 0, dz=.3 * abs(math.sin(i * .8)) * math.exp(-(i - K) * .1) if a else 0)
        u = sua(tr(i, 17, 27)); s.m.pose(k='-w' if a else '', al=150 if i > 14 else 0, ar=155 if i > 14 else 0, ab=-16 if i > 14 else 0, dz=3.6 * u, ry=9 * math.sin(i * .7) * (i > 15), hx=-12 if 5 < i < 14 else 0)
        o = s.pt[1][0]; (nada_(o, True), setattr(o, 'location', (1.05, .55, 1.9 + 1.75 * u + 6 * (1 - sua(tr(i, 10, 14))))), setattr(o, 'rotation_euler', (0, 0, 0))) if i > 9 else None
        x, z = tiembla(i, K, .1); camara(c, (x, -4.0, 2.4 + z + .3 * u), (0, 1, 2.3 + .35 * u))
def nada_(o, si):
    for x in [o, *o.children_recursive]: x.hide_render = not si
def nevada(quien, hoja_, fin):
    class _c:
        """La puerta se abre en el lugar que dijiste, y entra."""
        def __init__(s):
            s.h = [grupo(lambda: (F.caja(0, 0, 0, 1.12, .12, 4.8, hoja_, .05, brillo=.25), F.caja(0, -.08, .65, .74, .06, 2.4, '#2B4C5E', .1, luz=.15, brillo=.05), F.caja(-q * .46, -.09, -.95, .06, .06, .8, F.CROMO, .02))) for q in (-1, 1)]; s.w = Muneco(quien, ('', '-b', '-w', '-p')).pon(-.1, .9, 3.33 * .54, .54); ventisca(s, '#FFFFFF', 96); s.l = ESC.luzp(0, 3.0, 2.6, 1, (.6, .82, 1), .5)
            s.hi = grupo(lambda: (F.caja(0, 0, 0, 1.75, 1.2, 2.9, '#BFE6F5', .16, vidrio=True), [F.caja(d, -.62, z, .06, .02, .7, W, .01, (0, 24, 0), luz=.5) for d, z in ((-.55, .7), (-.35, .85), (.5, -.6))])); s.ni = [(bola(0, 0, 0, r, W, (1.4, .8, .7)), x, y) for x, y, r in ((-1.3, 1.2, .5), (1.2, 1.4, .55), (.2, 2.6, .6), (-.6, .2, .3), (.7, .3, .34))]
        def mueve(s, i, c):
            K = 6; t = i - K; k = sua(tr(i, K - 2, K + 1)); [setattr(h, 'location', (q * (.57 + 1.12 * k), 4.32, 2.45)) for h, q in zip(s.h, (-1, 1))]; s.l.data.energy = 5 + 430 * k; f = tr(i, 13, 19)
            for o, x, y in s.ni: e = sua(tr(i, 11, 22)); o.scale = (1.4 * e + .001, .8 * e + .001, .7 * e + .001); o.location = (x, y, .05)
            if fin == 'hielo': nada_(s.hi, i >= 19); s.hi.location = (-.1, .75, 1.75 + .7 * max(0, 21 - i)); cong = i >= 20
            else: nada_(s.hi, False); cong = False
            est = fin != 'hielo' and i >= 20; j = i - 20
            s.w.pose(k='' if i < 3 else '-b' if i < K else '-w' if not est else ('-w' if j < 4 else '-p' if j % 6 < 3 else '-b'), rx=0 if t < 0 or cong else -16 * math.exp(-t * .12) + (26 * math.exp(-(j - 3) ** 2 / 3) if est else 0), dz=.25 * math.exp(-t * .4) if t >= 0 else 0, dx=0 if cong or i < 13 else .035 * (-1) ** i, al=0 if t < 0 else 95 - 60 * f, ar=0 if t < 0 else 95 - 60 * f, ab=20 - 40 * f, gorro=max(0, (.5 if t < 6 else .3 - (t - 6) * .04)) if t > 0 and not cong else 0)
            for o, r in s.pt: nada(o, t < 0); q = (t / 9 + (r[3] + 1) / 2) % 1; o.location = (r[0] * (.9 + 2.2 * q) + .3 * math.sin(q * 9 + r[1] * 5), 4.2 - 6.3 * q, 2.3 + r[2] * 2.0 + .3 * math.cos(q * 7 + r[4] * 5))
            x, z = tiembla(i, K, .08); x2, z2 = tiembla(i, 21, .1); camara(c, (x + x2, -3.9 + .5 * sua(tr(i, 5, 20)), 2.2 + z + z2), (0, 2, 2.05))
    return _c
_pon('neige', 28, lambda: F.metro('chamonix'), METR, nevada('marcel', '#2E8C74', 'hielo')); _pon('yuki', 28, lambda: F.densha('hokkaido'), TREN, nevada('tanuki', '#C9603A', 'estornudo'))
@esc(30, F.boulangerie, *PANA)
class pommes:
    """«Je tombe dans les pommes !» Desmayarse, en francés, es caerse en las manzanas."""
    def __init__(s): s.c = Muneco('colette', ('', '-b', '-w', '-p')).pon(0, 1.2, 3.33 * .54, .54); s.m = Muneco('marcel', ('', '-w')).pon(-1.55, 2.0, 3.33 * .42, .42, 14); polvo(s, 62, lambda i, r: grupo(lambda: (bola(0, 0, 0, .27, ('#D8432F', '#C8322F', '#E9A23B', '#8FB84A')[i % 4], (1, 1, .92), brillo=.12), tubo([(0, 0, .2), (.04, 0, .36)], .025, '#5B3A22'), bola(.1, 0, .32, .08, '#5E9E4E', (1.4, .5, .5)))), 7)
    def mueve(s, i, c):
        K = 14; j = i - K; q = sua(tr(i, 9, K)); s.c.pose(k='-b' if i < 5 else '-w' if i < K else '-p', al=95 if 4 < i < K else 30, ar=95 if 4 < i < K else 20 + (120 if j > 9 else 0), ab=16, ry=-6 * math.sin(i) if 4 < i < 9 else 84 * q if j < 0 else 78 + 5 * bote(j / 8), dz=-.55 * q if j < 0 else -.62 + .3 * bote(j / 8), hx=-10 if i < 9 else 0)
        for n, (o, r) in enumerate(s.pt):
            a = n * 2.4; ra = 1.75 * math.sqrt((n % 31) / 31); fx, fy = ra * math.cos(a) * 1.15, .75 + ra * .55 * math.sin(a); fz = .27 + max(0, 1.05 - ra * .62) * (.55 if n < 31 else 1.05); t0 = 2 + n * .17; k = tr(i, t0, t0 + 4); z = fz + 5.8 * (1 - k * k); nada_(o, i >= t0)
            if j >= 0: v = 1.1 + .8 * abs(r[2]); tt = j / 10; z = max(fz, fz + v * tt * 2.4 - 4.4 * tt * tt); fx += r[0] * .5 * min(1, tt * 2); fy += r[1] * .3 * min(1, tt * 2)
            o.location = (fx, fy, z); o.rotation_euler = (r[3] * 3 + (1 - k) * 5, r[4] * 3 + max(0, j) * .1 * r[0], 0)
        a = j > 0; s.m.pose(k='-w' if a else '', al=105 if a else 0, ar=105 if a else 0, ab=14, dz=.4 * abs(math.sin(j * .8)) * math.exp(-j * .1) if a else 0); x, z = tiembla(i, K, .13); camara(c, (x, -3.9, 2.3 + z), (0, 1, 1.95))
@esc(34, F.toitluna, *TEJ)
class lune:
    """«C'est la lune.» Y la luna se acuerda."""
    def __init__(s):
        s.g = [o for o in bpy.data.objects if o.type == 'MESH' and 25 < o.location.y < 32 and o.location.z > 5.5 and o.location.x < 4.5]; s.l = Muneco('lune', ('', '-b', '-w')).pon(0, 1.2, 2.0, .5); s.q = Muneco('gargola', ('', '-b', '-w')).pon(1.55, 1.8, 1.45, .4, -16); s.e = Muneco('escargot', ('', '-b', '-w')).pon(-1.5, 1.6, 1.4, .4, 10); luces(s); s.p = ESC.luzp(0, 0, 3, 1, (1, .86, .5), .8); polvo(s, 40, lambda i, r: bola(0, 0, 0, .05, '#FFF1C0', luz=6))
    def mueve(s, i, c):
        K = 23; k = tr(i, 8, K); e = sua(k); s.l.raiz.location = (-.5 * e, 1.2 + 26 * e ** 2.2, 2.0 + 7.9 * e ** 1.2 + .08 * math.sin(i * .8)); q = .5 + 1.5 * e ** 1.6; s.l.raiz.scale = (q, q, q); s.l.pose(k='-w' if 3 < i < 8 else '-b' if i % 5 < 3 else '', ry=5 * math.sin(i * .6) + 340 * sua(tr(i, 12, K)), sz=1 + .1 * math.sin(i * 1.5) * (i < 8)); s.l.ver(i < K)
        for o in s.g: nada(o, i < K)
        m = .35 + .1 * k if i < K else .45 + .75 * sua(tr(i, K, K + 5)); tono(s, m, (.4, .5, 1), .25 if i < K else 0); s.p.data.energy = 120 * (1 - e) + (0 if i < K else 500 * math.exp(-(i - K) * .35)); s.p.location = (0, -.3, 3)
        a = i >= K; j = i - K; s.q.pose(k='-w' if 7 < i < K else '-b' if a and j % 5 < 3 else '', al=0, ar=0, dz=.55 * abs(math.sin(j * .7)) if a else 0, ry=5 * math.sin(i * .7) if a else 0, rx=-10 * e); s.e.pose(k='-w' if 7 < i < K else '-b' if a and j % 6 < 3 else '', dz=.2 * abs(math.sin(j * .6)) if a else 0, al=30 if a else 0, rx=-8 * e)
        for o, r in s.pt: t = (i / 10 + (r[3] + 1) / 2) % 1; nada(o, i < 7 or i > K + 8); o.location = (s.l.raiz.location[0] * .4 + r[0] * (.4 + 1.4 * t), 1.4, 2.0 + 3.6 * t * (r[1] * .3 + .8)); seca(o, max(.1, 1 - t))
        v = sua(tr(i, 9, K)); x, z = tiembla(i, K, .1); camara(c, (x, -4.4, 2.3 + z), (0, 1.5 + 4.5 * v, 2.1 + 1.9 * v))
# ══ LA ESTACIÓN ══
@esc(28, F.eki, *AND)
class ame:
    """«Ame»: lluvia. O caramelos. La estación entendió caramelos."""
    def __init__(s): s.t = Muneco('tanuki', ('', '-b', '-w')).pon(-.2, .8, 3.33 * .54, .54); s.h = Muneco('haruko', ('', '-b', '-w')).pon(1.75, 2.2, 1.75, .5, -14); C = (('#E2523C', '#F6E7C8'), ('#5FA8C9', W), ('#F2B632', '#E2523C'), ('#A9C98A', W), ('#F2B5C4', '#C79AD6')); polvo(s, 84, lambda i, r: grupo(lambda: caramelo_(*C[i % 5])), 6)
    def mueve(s, i, c):
        K = 9
        for n, (o, r) in enumerate(s.pt):
            t0 = 6 + n * .24; k = tr(i, t0, t0 + 5); a = n * 2.4; ra = .5 + 2.2 * math.sqrt((n % 42) / 42); fx, fy = ra * math.cos(a), .9 + ra * .62 * math.sin(a); fz = .16 + (.26 if n >= 42 else 0) + .1 * abs(r[1]); j = i - t0 - 5; z = fz + 6 * (1 - k * k) + (.5 * abs(math.sin(j * .8)) * math.exp(-j * .5) if j > 0 else 0); nada_(o, i >= t0); o.location = (fx, fy, z); seca(o, .32); o.rotation_euler = (r[3] * 2 + (1 - k) * 6, r[4] * 3 + (1 - k) * 5, r[5] * 3)
        a = i > K; come = i > 17; s.t.pose(k='-b' if i < 5 else '-w' if i < 17 else ('-b', '')[i // 2 % 2], hx=-14 if 4 < i < 15 else 0, al=100 if a and not come else 40 + 40 * math.sin(i) if come else 0, ar=30 if come else 0, ab=10, dz=.4 * abs(math.sin(i * .8)) if come else 0, dx=.05 * (-1) ** i if a and not come else 0, sz=1 - .1 * bote((i - 10) / 6) if i >= 10 else 1)
        s.h.pose(k='-w' if a else '', ry=5 * math.sin(i * .9) if a else 0, dz=.25 * abs(math.sin(i * .9)) if a else 0, al=70 if a else 0); x, z = tiembla(i, K + 1, .12); camara(c, (x, -4.0, 2.35 + z), (0, 1, 2.1))
def sale(quien):
    class _c:
        """La máquina tose y sale la cena."""
        def __init__(s): s.h = Muneco('haruko', ('', '-b', '-w')).pon(0, 1.9, 1.9, .66); s.o = Muneco(quien, ('', '-b')).pon(0, .8, 1, .3); s.t = Muneco('tanuki', ('', '-w')).pon(-1.75, 1.6, 3.33 * .42, .42, 14); s.k = Muneco('kiku', ('', '-w')).pon(1.75, 1.6, 3.33 * .42, .42, -14); polvo(s, 26, lambda i, r: bola(0, 0, 0, .16, '#F6EFE0', luz=.1))
        def mueve(s, i, c):
            K = 11; j = i - K; an = i >= 3 and i < K; s.h.pose(k='-w' if i >= K - 2 and j < 5 else '-b' if i % 4 < 2 else '', dx=.07 * (-1) ** i if an else 0, sz=(1 + .07 * math.sin(i * 1.7)) if an else 1 - .14 * bote(j / 9) if j >= 0 else 1, sx=(1 - .06 * math.sin(i * 1.7)) if an else 1 + .12 * bote(j / 9) if j >= 0 else 1, ry=5 * math.sin(i * 2.1) if an else 0, al=60 if an else 0, rx=9 * tr(i, K - 3, K) if j < 0 else 9 * math.exp(-j * .6), gorro=.4 * max(0, bote(j / 8)) if j >= 0 else 0)
            q = min(1, max(0, j) / 7); h = {'neko': 1.05, 'onigiri': .95, 'daruma': .85}[quien]; e = .12 + .36 * sua(q); s.o.ver(i >= K - 1); z = .95 + (h * e / .48 - .05 - .0) * q + 1.5 * math.sin(q * math.pi) if q < 1 else h + .9 - .0; z = (.95 * (1 - q) + (h + .0) * q) + 1.4 * math.sin(q * math.pi); s.o.raiz.location = (0, 1.4 - 1.0 * q, z); s.o.raiz.scale = (e, e, e)
            v = j - 7; bam = quien == 'daruma'; s.o.pose(k='-b' if v > 5 and v % 5 < 3 else '', rz=0, ry=(360 * q if q < 1 else (28 * math.sin(v * .9) * math.exp(-v * .12) if bam else 5 * math.sin(v * .8))), sz=1 - .28 * bote(v / 8) if v >= 0 else 1.1, sx=1 + .18 * bote(v / 8) if v >= 0 else .95, ar=0 if v < 4 else 24 * math.sin(v * 1.3), al=0)
            for p, d in ((s.t, 0), (s.k, 1)): a = j > d; p.pose(k='-w' if a else '', al=100 if a else 0, ar=100 if a else 0, ab=14, dz=.4 * abs(math.sin((j + d) * .8)) * math.exp(-j * .1) if a else 0)
            for o, r in s.pt: t = max(0, j) / 11; nada(o, j < 0 or t > 1); o.location = (r[0] * 2.1 * t ** .5, 1.2 - .8 * abs(r[1]) * t, .8 + r[2] * .5 * t + .5 * t); seca(o, max(.05, (1 - t) * 1.6))
            x, z = tiembla(i, K, .12); x2, z2 = tiembla(i, K + 7, .1); camara(c, (x + x2, -4.0, 2.3 + z + z2), (0, 1, 2.05))
    _c.__name__ = 'llega_' + quien; return _c
for _q in ('neko', 'onigiri', 'daruma'): esc(28, F.eki, *AND)(sale(_q))
@esc(30, F.eki, *AND)
class kubi:
    """«Kubi wo nagaku shite…» Esperar con el cuello largo. Larguísimo."""
    def __init__(s): s.k = Muneco('kiku', ('', '-b', '-w', '-p')).pon(-.1, 1.2, 3.33 * .54, .54); s.t = Muneco('tanuki', ('', '-b', '-w')).pon(1.55, 1.7, 3.33 * .42, .42, -14); s.c0 = tuple(s.k.cab.location); s.n = [bola(0, 0, 0, .17, '#F0C39C', (1, .95, 1)) for _ in range(26)]
    def mueve(s, i, c):
        L = 3.0 * sua(tr(i, 5, 14)) * (1 - .12 * bote(max(0, i - 14) / 8, 2) if i > 14 else 1) * (1 - .92 * sua(tr(i, 27, 30))); w = tr(i, 14, 17); xx = 1.5 * math.sin((i - 14) * .42) * w * (1 - tr(i, 26, 29)); s.k.pose(k='' if i < 4 else '-b' if i < 7 else '-w' if i < 15 else ('', '-b')[i // 3 % 2], hz=26 * math.sin((i - 14) * .42) * w, hy=10 * math.cos((i - 14) * .42) * w); s.k.cab.location = (s.c0[0] + xx, s.c0[1] - .3 * w, s.c0[2] + L * 1.35 * (1 - .28 * abs(xx) / 1.5))
        bpy.context.view_layer.update(); a = s.k.cpo.matrix_world @ Vector((0, .05, 2.0)); b = s.k.cab.matrix_world @ Vector((0, 0, .0))
        for n, o in enumerate(s.n): t = n / 25; p = a.lerp(b, t); p.x += .28 * math.sin(t * 6.28 + i * .5) * min(1, L / 2) * math.sin(t * math.pi); p.z -= .12 * math.sin(t * math.pi) * L / 3; o.location = p; nada(o, L < .15)
        a = i > 7; s.t.pose(k='-w' if a else '', hx=-14 if a else 0, hz=-xx * 14 if a else 0, al=95 if a else 0, ar=95 if a else 0, ab=14, dz=.45 * abs(math.sin((i - 7) * .8)) * math.exp(-(i - 7) * .1) if a else 0); v = sua(tr(i, 5, 14)); camara(c, (0, -4.0 - .7 * v, 2.3 + .45 * v), (0, 1, 2.1 + .75 * v))
@esc(30, F.baiten, *BAI)
class nekote:
    """«Neko no te mo karitai!» Que le presten hasta la mano de un gato. Se la prestan."""
    def __init__(s):
        s.k = Muneco('kiku', ('', '-b', '-w')).pon(0, 1.3, 3.33 * .52, .52); s.z = []; col = (('#E9A23B', '#FBF3EE'), ('#5B6066', '#F4F1EA'), ('#F4F1EA', '#FBF3EE'), ('#2B2B2E', '#F4F1EA'), ('#C9722E', '#FBF3EE'), ('#B7B2A8', '#FBF3EE'), ('#4A3427', '#F4F1EA'), ('#E9A23B', '#F4F1EA')); cosas = ('dango', 'ocha', 'coffee', 'onigiri', 'fish', 'dango', 'ocha', None)
        for n in range(8): z = grupo(lambda: zarpa_(*col[n])); q = cosas[n]; g = grupo(M.D[q][0], '') if q else None; s.z.append((z, g))
    def mueve(s, i, c):
        D_ = ((-1.55, .2, 2.0, 16), (1.55, .2, 2.05, -16), (-.95, -.2, 1.0, 8), (.95, -.2, 1.05, -8), (-1.75, .4, 3.2, 26), (1.8, .4, 3.25, -26), (-.3, -.4, .75, 0), (.55, 1.9, 3.75, 0))
        for n, ((z, g), (x, y, h, r)) in enumerate(zip(s.z, D_)):
            t0 = 8 + n * 1.6 if n < 7 else 21; k = tr(i, t0, t0 + 3); e = sua(k) + (.12 * bote((i - t0 - 3) / 8) if i > t0 + 3 else 0); hz = h - 3.4 * (1 - e) + .1 * math.sin(i * .9 + n) * k; q = .5; z.scale = (q, q, q); z.location = (x, y, hz); z.rotation_euler = (0, math.radians(r + 6 * math.sin(i * .8 + n)), 0); nada_(z, i >= t0)
            if n == 7: z.location = (.0, 1.0, 3.62 + .28 * abs(math.sin(i * 1.1)) + 2.4 * (1 - e)); z.rotation_euler = (0, math.radians(180), 0)
            if g: g.scale = (.2, .2, .2); g.location = (x, y - .1, hz + .62); g.rotation_euler = (0, math.radians(r * .4 + 8 * math.sin(i * 1.1 + n)), 0); nada_(g, i >= t0)
        a = i > 8; s.k.pose(k='-b' if i < 7 else '-w' if i < 21 else ('', '-b')[i // 3 % 2], al=20 if i < 7 else 0, hz=(16, -16)[i // 3 % 2] if 8 < i < 21 else 0, dz=.3 * abs(math.sin(i * .9)) if 8 < i < 20 else 0, sz=1 - .07 * abs(math.sin(i * 1.1)) if i > 22 else 1); x, z = tiembla(i, 9, .07); camara(c, (x, -3.9, 2.35 + z), (0, 1, 2.15))
@esc(34, F.eki, *AND)
class ekicho:
    """«Kaeru wa ekichō desu.» La rana vuelve a ser quien era, y por fin anochece."""
    def __init__(s):
        s.r = Muneco('rana', ('', '-b', '-w')).pon(0, 1.0, 1.05, .52); s.j = Muneco('jefe', ('', '-b', '-w')).pon(0, 1.0, 3.33 * .56, .56); s.h = Muneco('haruko', ('', '-b', '-w')).pon(1.75, 2.3, 1.7, .46, -14); s.t = Muneco('tanuki', ('', '-b', '-w')).pon(-1.7, 1.9, 3.33 * .42, .42, 14); luces(s); s.p = ESC.luzp(0, -.6, 4.2, 1, (1, .95, .8), .4); s.es = grupo(lambda: F.estrellas(80, z0=5)); s.lu2 = grupo(lambda: bola(5.5, 37, 13, 1.5, '#FFF3CF', luz=5)); s.re = grupo(lambda: F.reloj_est(1.2, 3.3, 4.15, .53, '5:56')); polvo(s, 40, lambda i, r: bola(0, 0, 0, .13, ('#F6EFE0', '#CFE3B0', '#FFE08A')[i % 3], luz=.6))
        s.ci = []
        for c, n in (('#FFC46A', '#2B3A72'), ('#FF9E5E', '#25336A'), ('#F47C5F', '#1F2C60'), ('#D9628A', '#1A2656'), ('#9A55A0', '#16204C'), ('#5E4A9A', '#121A42'), ('#FFE9A0', '#25336A'), ('#8E4F7E', '#1B2B52'), ('#5E3E72', '#16233F'), ('#3F3560', '#101C32'), ('#6E8A4A', '#2A3F3A')):
            for m in bpy.data.materials:
                if m.name.split('.')[0] == c and m.use_nodes and m.node_tree.nodes.get('Principled BSDF'): I = m.node_tree.nodes['Principled BSDF'].inputs; s.ci.append((I, tuple(I['Emission Color'].default_value), hexa(n), I['Emission Strength'].default_value))
    def mueve(s, i, c):
        K = 14; j = i - K; n = sua(tr(i, K + 3, K + 13))
        for I, a, b, f in s.ci: v = [x + (y - x) * n for x, y in zip(a, b)]; I['Emission Color'].default_value = v; I['Emission Strength'].default_value = f * (1 - .2 * n)
        nada_(s.es, i > K + 7); nada_(s.lu2, i > K + 9); nada_(s.re, i > K + 4); tono(s, 1 - .3 * n, (.45, .55, 1), .45 * n); foco = sua(tr(i, 2, 8)); s.p.data.energy = 330 * foco * (1 - .55 * n) + (900 * math.exp(-j * .5) if j >= 0 else 0)
        s.r.ver(i < K); s.j.ver(i >= K); b = tr(i, 7, K); s.r.pose(k='-b' if i < 4 else '-w' if i > 7 else '', sz=1 + .5 * b ** 2 + .06 * math.sin(i * 2) * b, sx=1 - .22 * b ** 2, dx=.06 * (-1) ** i * b, dz=.3 * b, gorro=.4 * b); s.j.pose(k='-w' if j < 5 else '-b' if j % 6 < 4 else '', sz=1 + .25 * bote(max(0, j) / 10), sx=1 - .14 * bote(max(0, j) / 10), al=10, ar=70 if j > 7 else 10, dz=.3 * abs(math.sin(j * .7)) * math.exp(-j * .15) if j >= 0 else 0, gorro=max(0, .55 - j * .08) if j >= 0 else 0)
        for q, d in ((s.h, 0), (s.t, 1)): a = j > d; q.pose(k='-w' if a and j < 9 else '-b' if a and j % 5 < 3 else '', al=95 if a else 0, ar=60 if a else 0, ab=12, dz=(.4 if q.n != 'haruko' else .2) * abs(math.sin((j + d) * .75)) if a else 0)
        for o, r in s.pt: t = max(0, j) / 14; nada(o, j < 0 or t > 1); a = r[0] * 3.14; o.location = (math.cos(a) * 2.4 * t ** .5, .6 - .5 * abs(r[1]) * t, 1.7 + math.sin(a) * 1.7 * t ** .5); seca(o, max(.05, (1 - t) * 1.5))
        x, z = tiembla(i, K, .14); k = sua(tr(i, 1, 10)) * (1 - sua(tr(i, K, K + 8))); camara(c, (x, -4.1 + .9 * k, 2.35 + z - .35 * k), (0, 1, 2.2 - .5 * k))
