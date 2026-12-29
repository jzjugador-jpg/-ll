"""Las escenas de la segunda tanda: Room 12 (inglés) y las dos unidades de Venezuela (español). cine.py ejecuta este archivo dentro de su propio espacio."""
W, N = F.W, F.N
def luces(s):
    s.lu = [(o, o.data.energy, tuple(o.data.color)) for o in bpy.data.objects if o.type == 'LIGHT']; w = bpy.context.scene.world.node_tree.nodes['Background'].inputs; s.wo = (tuple(w[0].default_value), w[1].default_value)
def tono(s, m, col=None, q=0):
    """m: cuánta luz queda · col y q: hacia qué color se va y cuánto"""
    for o, e, c in s.lu: o.data.energy = e * m; o.data.color = [a + (b - a) * q for a, b in zip(c, col)] if col else c
    w = bpy.context.scene.world.node_tree.nodes['Background'].inputs; w[1].default_value = s.wo[1] * m; w[0].default_value = (*[a + (b - a) * q for a, b in zip(s.wo[0], col)], 1) if col else s.wo[0]
def reloj_(e=1, marco='#E8573E'):
    """Un reloj de pared con sus dos agujas: devuelve (todo, hora, minuto)."""
    todo = grupo(lambda: (cil(0, 0, 0, 1.15, .22, marco, .06, (90, 0, 0), brillo=.2), cil(0, -.1, 0, 1.0, .1, '#FFF7E4', .02, (90, 0, 0), luz=.35), [bola(.82 * math.sin(k * math.pi / 6), -.17, .82 * math.cos(k * math.pi / 6), .085 if k % 3 == 0 else .05, F.N, (1, .4, 1)) for k in range(12)], cil(0, -.24, 0, .1, .1, marco, .03, (90, 0, 0))))
    h = grupo(lambda: F.caja(0, -.2, .25, .13, .05, .55, F.N, .04)); m = grupo(lambda: F.caja(0, -.23, .36, .08, .05, .82, marco, .03))
    for a in (h, m): a.parent = todo
    todo.scale = (e, e, e); return todo, h, m
def ponhora(s, h): s.ho.rotation_euler = (0, math.radians(h * 30), 0); s.mi.rotation_euler = (0, math.radians(h * 360), 0)
def nada(o, si): o.hide_render = si
# ══ ROOM 12 ══
@esc(28, F.recepcion, (.42, .3, .6), .42)
class doce:
    """«It's twelve o'clock.» Eran las diez y cuarto. A las doce sale el fantasma."""
    def __init__(s): s.v = Muneco('vera', ('', '-b', '-w')).pon(-1.0, 1.0, SUELO, .46, 12); s.o = Muneco('otis', ('',)).pon(1.05, 1.1, SUELO, .46, -10); s.k = Muneco('kevin', ('', '-b', '-w')).pon(0, 3.5, 0, .62); s.r, s.ho, s.mi = reloj_(.78); luces(s); s.p = ESC.luzp(0, 2.6, 3.0, 1, (.45, .95, .85), .6)
    def mueve(s, i, c):
        K = 15; j = i - K; b = sua(tr(i, 1, 5)); s.r.location = (0, 1.7, 5.6 - 2.0 * b + .25 * bote(tr(i, 5, 11), 2) * (i > 4)); s.r.rotation_euler = (0, math.radians(7 * math.sin(i * .9) * math.exp(-i * .06)), 0); h = 10.25 + 1.75 * sua(tr(i, 5, K)); ponhora(s, h if i < K else 12)
        if j > 0: s.r.location.z += 1.9 * sua(j / 7)
        n = sua(tr(i, 9, K)); tono(s, 1 - .72 * n, (.3, .3, .9), .6 * n); s.p.data.energy = 260 * sua(tr(i, K, K + 4))
        u = tr(i, K, K + 5); s.k.raiz.location = (0, 3.5 - .9 * u, .3 + 3.0 * (1 - (1 - u) ** 2) + .1 * math.sin(i * .9)); s.k.pose(k='-b' if j % 6 < 4 else '-w', al=130 if j > 1 else 20, ar=130 if j > 1 else 20, ab=18, ry=6 * math.sin(i * .8), sz=1.08 if 0 <= j < 5 else 1)
        s.v.pose(k='-b' if i < 5 else '' if i < K + 1 else '-w', hx=-14 if 4 < i < K else 0, al=0 if j < 1 else 95, ar=0 if j < 1 else 95, ab=16, dz=.3 * abs(math.sin(j * .9)) * math.exp(-j * .2) if j > 0 else 0); s.o.pose(ry=5 * math.sin(i * .35), hz=4, hx=6)
        x, z = tiembla(i, K, .09); camara(c, (x, -3.8, 2.45 + z), (0, 1, 2.35))
@esc(28, F.cuarto, (.6, .4, .5), .4)
class siete:
    """«It's seven o'clock.» El sol sube corriendo y el desayuno entra solo."""
    def __init__(s): s.k = Muneco('kevin', ('', '-b', '-w')).pon(-.75, 1.0, SUELO, .5, 8); s.d = Muneco('breakfast', ('', '-b')).pon(3, 1.2, 1.5, .46, -12); s.s = grupo(M.D['yo_sun'][0], ''); luces(s); s.p = ESC.luzp(0, 2.2, 3.6, 1, (1, .8, .45), .9); polvo(s, 16, lambda i, r: bola(0, 0, 0, .05, '#FFE08A', luz=5))
    def mueve(s, i, c):
        K = 13; k = sua(tr(i, 4, K)); a = math.pi * (1 - .5 * k); s.s.location = (2.6 * math.cos(a), 3.2, .4 + 3.35 * math.sin(a) + (.12 * math.sin(i * .8) if i > K else 0)); e = .2 + .26 * k + .1 * bote(max(0, i - K) / 9) * (i >= K); s.s.scale = (e, e, e); s.s.rotation_euler = (0, math.radians(200 * (1 - k)), 0)
        tono(s, .22 + .95 * k, (.35, .4, 1), .7 * (1 - k)); s.p.data.energy = 20 + 620 * k; s.p.location = (s.s.location[0], 2.2, s.s.location[2])
        j = i - K; s.k.pose(k='-w' if i < K - 2 else '-b' if j % 5 < 3 else '', al=30 if j < 0 else 120, ar=30 if j < 0 else 120, ab=18, dz=0 if j < 0 else .5 * abs(math.sin(j * .7)) * math.exp(-j * .08), dx=.04 * (-1) ** i if i < 9 else 0, ry=0 if j < 0 else 5 * math.sin(j * .9))
        q = tr(i, K + 1, K + 6); x = 3.2 - 2.3 * sua(q); s.d.raiz.location = (x, 1.2, 1.5); s.d.pose(k='-b' if i % 4 < 2 else '', ry=-14 * (1 - q) + 5 * math.sin(i), dz=.35 * abs(math.sin(i * 1.1)), al=70, ar=70)
        for o, r in s.pt: t = max(0, j) / 13; nada(o, j < 0 or t > 1); o.location = (s.s.location[0] + r[0] * 2.2 * t, 2.9, s.s.location[2] + r[1] * 1.8 * t); o.scale = [max(.1, 1 - t)] * 3
        camara(c, (0, -3.8, 2.35), (0, 1, 2.2))
def banera_(quien):
    class _c:
        """«There's a … in the bathtub.» Y lo hay."""
        def __init__(s): s.b = grupo(M.D['banera'][0], ''); s.b.scale = (.86, .86, .86); s.x = Muneco(quien, ('', '-b')).pon(0, 1.62, 5, .5); s.o = Muneco('otis', ('',)).pon(-1.42, 2.3, 1.62, .4, 14); s.v = Muneco('vera', ('', '-w')).pon(1.42, 2.3, 1.62, .4, -14); polvo(s, 46, lambda i, r: bola(0, 0, 0, .05 + .07 * abs(r[5]), ('#8FD9EA', '#F4FBFC')[i % 2], brillo=.05))
        def mueve(s, i, c):
            K = 9; j = i - K; k = tr(i, 4, K); s.b.location = (0, 1.3, 1.17); s.b.scale = (.86 * (1 + .1 * bote(max(0, j) / 9)) if j >= 0 else .86, .86, .86 * (1 - .16 * bote(max(0, j) / 9)) if j >= 0 else .86); fin = 1.98 + (.1 if quien == 'horse' else 0); s.x.raiz.location.z = fin + 5 * (1 - k * k) if j < 0 else fin - .5 * math.exp(-j * .5) * math.cos(j * 1.1); s.x.ver(i >= 3)
            s.x.pose(k='-b' if j > 9 and j % 5 < 3 else '', sz=1.15 if j < 0 else 1 - .2 * bote(j / 9), ry=0 if j < 9 else 5 * math.sin(j * .7), al=70 if j > 10 else 0, ar=100 + 20 * math.sin(i * 1.4) if j > 10 else 0, ab=14)
            s.o.pose(ry=4 * math.sin(i * .4), hx=5); a = j > 0; s.v.pose(k='-w' if a else '', al=105 if a else 0, ar=105 if a else 0, ab=16, dz=.4 * abs(math.sin(j * .8)) * math.exp(-j * .12) if a else 0)
            for o, r in s.pt: t = max(0, j) / 12; nada(o, j < 0 or t > 1); o.location = (r[0] * 2.3 * t ** .7, 1.1 + r[1] * .9 * t, 1.75 + (2.2 + 1.4 * abs(r[2])) * t - 3.6 * t * t)
            x, z = tiembla(i, K, .14); camara(c, (x, -3.6, 2.3 + z), (0, 1, 2.0))
    _c.__name__ = 'banera_' + quien; return _c
for _q in ('moon', 'horse', 'sandwich'): esc(26, F.cuarto, (.6, .4, .5), .42)(banera_(_q))
@esc(26, F.cuarto, (.5, .36, .5), .32)
class ventana:
    """«There's a window.» La pared se entera."""
    def __init__(s): s.w = grupo(M.D['window'][0], ''); s.v = Muneco('vera', ('', '-b', '-w')).pon(-1.05, 1.1, SUELO, .48, 10); luces(s); s.p = ESC.luzp(.6, 2.9, 3.4, 1, (1, .93, .75), .7); polvo(s, 30, lambda i, r: F.caja(0, 0, 0, .1 + .1 * abs(r[5]), .06, .1 + .08 * abs(r[4]), ('#E58FA8', '#EFA9BC', '#F3EBD8')[i % 3], .015))
    def mueve(s, i, c):
        K = 10; j = i - K; k = tr(i, 2, K) ** 2; P = Vector((1.6, -3.0, 5.2)).lerp(Vector((.55, 4.1, 3.05)), k); s.w.location = P; e = .5 + .3 * k + (.1 * bote(j / 8) if j >= 0 else 0); s.w.scale = (e, e, e); s.w.rotation_euler = (math.radians(-60 * (1 - k)), math.radians(260 * (1 - k)), 0)
        l = sua(tr(i, K, K + 5)); tono(s, .55 + .6 * l); s.p.data.energy = 520 * l
        s.v.pose(k='' if i < 5 else '-w' if j < 9 else '-b', hz=-18 if j > 2 else 0, al=0 if j < 0 else 100 if j < 9 else 40, ar=0 if j < 0 else 100 if j < 9 else 125, ab=16, dz=.4 * abs(math.sin(max(0, j) * .8)) * math.exp(-max(0, j) * .15) if j > 0 else 0)
        for o, r in s.pt: t = max(0, j) / 12; nada(o, j < 0 or t > 1); o.location = (.55 + r[0] * 2.4 * t ** .6, 3.9 - 1.8 * abs(r[1]) * t, 3.05 + r[2] * 1.5 * t ** .6 - 2.6 * t * t); o.rotation_euler = (r[3] * 8 * t, r[4] * 8 * t, r[5] * 5)
        x, z = tiembla(i, K, .15); camara(c, (x, -3.8, 2.4 + z), (.1, 1, 2.3))
@esc(30, F.recepcion, (.45, .33, .6), .45)
class maletas:
    """«It's my suitcase!» Todas las maletas del motel lo creyeron."""
    def __init__(s):
        s.k = Muneco('kevin', ('', '-b', '-w')).pon(0, .7, SUELO, .54); s.v = Muneco('vera', ('', '-w')).pon(1.5, 3.4, 2.5, .42, -10); random.seed(6); C = ('#C9563E', '#2F7FBF', '#F2B632', '#5E9B62', '#E98CA0', '#8A4B28', '#2FA7A0'); s.m = []
        for n in range(34):
            w, h = random.uniform(.55, .85), random.uniform(.38, .55); q = C[n % 7]; g = grupo(lambda: (F.caja(0, 0, 0, w, .3, h, q, .07, brillo=.35), [F.caja(d * w * .3, 0, 0, .06, .32, h + .02, '#F3E4C4', .01) for d in (-1, 1)], tubo([(-.12, 0, h / 2), (-.1, 0, h / 2 + .1), (.1, 0, h / 2 + .1), (.12, 0, h / 2)], .03, '#5B3420'))); s.m.append((g, [random.uniform(-1, 1) for _ in range(6)]))
    def mueve(s, i, c):
        n = len(s.m); tapa = sua(tr(i, 10, 25)); s.k.pose(k='-b' if i < 6 else '-w', ar=140 if i < 6 else 105, al=20 if i < 6 else 105, ab=16, dz=-.35 * tapa, ry=4 * math.sin(i * 1.3), dx=.03 * (-1) ** i if i > 7 else 0)
        for q, (g, r) in enumerate(s.m):
            t0 = 5 + q * .52; k = sua(tr(i, t0, t0 + 6)); ver(g, i >= t0); a = q * 2.4; cp = q / n; ra = (.85 + .85 * abs(r[1])) * (1.08 - .42 * cp); fin = Vector((ra * math.cos(a), .5 + ra * .5 * math.sin(a) - (.3 if q % 3 == 0 else 0), .24 + cp * 1.45)); ini = Vector(((-1 if q % 2 else 1) * 4.2, r[2] * 1.0 + 1.0, .6 + 1.8 * abs(r[3]))); P = ini.lerp(fin, k); P.z += 1.7 * math.sin(k * math.pi); g.location = P; g.rotation_euler = (r[4] * .25 + (1 - k) * 4 * r[3], (1 - k) * 7 * (1 if q % 2 else -1) + r[5] * .35, r[4] * .5)
        s.v.pose(k='-w' if i > 8 else '', al=95 if i > 10 else 0, ar=95 if i > 10 else 0, ab=16); x, z = tiembla(i, 9, .07); x += .03 * math.sin(i * 5) if i > 9 else 0; camara(c, (x, -4.0, 2.15 + z), (0, 1, 1.85))
@esc(30, F.recepcion, (.56, .44, .66), .55)
class ayer:
    """«Nine o'clock. Yesterday.» Todo corre hacia atrás."""
    def __init__(s):
        s.y = Muneco('yo', ('', '-b', '-w')).pon(0, .8, SUELO, .54); s.r, s.ho, s.mi = reloj_(1.35, '#E0A92E'); s.r.location = (0, 3.3, 3.2); luces(s); s.v = Muneco('vera', ('', '-b')).pon(1.25, 1.5, SUELO, .44, -14)
        def hoja_(i, r): return grupo(lambda: (F.caja(0, 0, 0, .42, .02, .5, '#FFFDF2', .01), F.caja(0, -.012, .19, .42, .02, .13, '#E8573E', .01), [F.caja(-.12 + a * .12, -.013, .02 - b * .11, .07, .012, .06, '#8FA3A8', 0) for a in range(3) for b in range(2)]))
        polvo(s, 26, hoja_, 5)
    def mueve(s, i, c):
        K = 22; k = tr(i, 3, K); v = sua(k); ponhora(s, 12 - 15 * v); tono(s, 1 - .45 * math.sin(math.pi * v), (.25, .55, 1), .75 * math.sin(math.pi * v)); vuelo = math.sin(math.pi * k)
        s.y.pose(k='-w' if 3 < i < K + 1 else '-b', rz=-720 * v, dz=1.0 * vuelo, al=30 + 80 * vuelo, ar=30 + 80 * vuelo, ab=20, sz=1 + .1 * vuelo); s.v.ver(i > K); s.v.pose(k='-b' if i % 5 < 3 else '', ar=70 if i > K + 2 else 0)
        for o, r in s.pt: ver(o, 2 < i < K + 4); a = r[0] * 3.14 - 9 * v; ra = 1.1 + 1.1 * abs(r[1]) + (max(0, i - K) * .5); o.location = (ra * math.cos(a), 1.2 + ra * .7 * math.sin(a), 2.2 + r[2] * 1.7 + .5 * vuelo); o.rotation_euler = (r[3] * 3 - 6 * v, r[4] * 3 + 5 * v, r[5] * 3)
        x, z = tiembla(i, K, .1); camara(c, (x + .5 * math.sin(math.pi * v), -3.7 + .5 * vuelo, 2.35 + z), (0, 1, 2.25))
@esc(30, F.pasillo, (.6, .46, .62), .62)
class dobles:
    """Te cruzas contigo en el pasillo."""
    def __init__(s): ESC.luzp(0, -2.4, 4.6, 260, (1, .86, .7), .8); s.a = Muneco('yo', ('', '-b', '-w')).pon(-.7, .8, SUELO, .52, 24); s.b = Muneco('yo', ('', '-b', '-w')).pon(.4, 8, SUELO, .52); s.k = Muneco('kevin', ('', '-w')).pon(2.0, 5.2, 2.4, .42, -20); polvo(s, 24, lambda i, r: bola(0, 0, 0, .05, ('#FFC245', '#FF7A62', '#8FD0BF')[i % 3], luz=2))
    def mueve(s, i, c):
        K = 17; p = sua(tr(i, 0, 14)); s.b.raiz.location = (.4 + .32 * p, 8 - 7.1 * p, SUELO); s.b.raiz.rotation_euler = (0, 0, math.radians(-26 * p)); an = i < 14; j = i - K
        s.b.pose(k='' if i < 12 else '-b', dz=.22 * abs(math.sin(i * 1.2)) if an else (.45 * abs(math.sin(j * .75)) * math.exp(-j * .1) if j > 0 else 0), ry=5 * math.sin(i * 1.2) if an else 0, al=80 if 13 < i else 0, ab=-6, ar=0 if j < 1 else 130)
        s.a.pose(k='-w' if 8 < i < K else '-b' if i >= K else '', ar=80 if i > 14 else 0, al=0 if j < 1 else 130, ab=-6, dz=.45 * abs(math.sin(j * .75 + .6)) * math.exp(-j * .1) if j > 0 else 0, hz=0)
        s.k.ver(i > 9); s.k.pose(k='-w', dx=.05 * (-1) ** i, al=60, ar=60)
        for o, r in s.pt: t = max(0, j) / 12; nada(o, j < 0 or t > 1); o.location = (r[0] * 1.9 * t ** .6, .5, 1.75 + (1.2 + r[2]) * 1.4 * t - 1.6 * t * t)
        q = sua(tr(i, 6, 18)); camara(c, (0, -3.9 + .8 * q, 2.3), (0, 2, 2.05))
# ══ EL NORTE ══
@esc(26, F.bus, (.65, .8, .95), .7)
class burro(gallina):
    """«¡Soy un burro!» y lo es."""
    def __init__(s): s.w = Muneco('wilmer', ('', '-b', '-w')).pon(0, .9, SUELO); s.g = Muneco('burro', ('', '-b')).pon(0, .9, SUELO); polvo(s, 26, lambda i, r: bola(0, 0, 0, .1, ('#9A9AA2', '#C9C9CF')[i % 2], (.55, .2, 1.5)))
@esc(28, F.arepera, (.1, .2, .3), .1)
class solazo(sol):
    """«Soy el sol.» Volvió la luz, y eres tú."""
    def __init__(s): sol.__init__(s); [ver(q, False) for q in (s.wa.raiz, s.d.raiz)]; s.wa.ver(False); s.d.ver(False); s.wa = Muneco('wilmer', ('', '-w')).pon(-1.32, 1.35, 1.62, .42, 14); s.d = Muneco('chela', ('', '-w')).pon(1.32, 1.35, 1.62, .42, -14)
for _q in ('chiguire', 'arepa', 'guacamaya'): esc(26, F.arepera, (.75, .6, .4), .45)(cae(_q, 'wilmer', 'chela', 1.45, 1.5, 'llega_'))
def micro(e=1):
    def f():
        F.caja(0, 0, 1.05, 3.4, 1.3, 1.5, '#F6F1E4', .2, brillo=.2); F.caja(0, 0, .72, 3.44, 1.34, .28, '#E8573E', .06, brillo=.2); F.caja(0, 0, .98, 3.43, 1.33, .12, '#F4B92F', .03); F.caja(0, 0, 1.86, 3.2, 1.2, .14, '#E8573E', .06)
        for a in range(4): F.caja(-1.15 + a * .78, -.62, 1.42, .6, .1, .5, '#2B4C5E', .08, luz=.1, brillo=.05)
        for a in (-1.05, 1.05): [cil(a, d * .62, .32, .34, .22, F.N, .06, (90, 0, 0)) for d in (-1, 1)]; cil(a, -.75, .32, .17, .06, F.CROMO, .02, (90, 0, 0), brillo=.15)
        F.caja(0, -.5, 2.14, 1.7, .2, .44, F.N, .05); F.texto('¿NORTE?', 0, -.62, 2.14, .32, '#FFC22E', .01, luz=5); [bola(d * 1.72, 0, .8, .13, '#FFE9A8', luz=2) for d in (-1, 1)]; [F.caja(-1.2 + a * .7, .25, 2.05, .55, .5, .3, ('#8A4B28', '#2F7FBF', '#F28BA8', '#6FAE5A')[a], .06) for a in range(4) if a != 1]
    g = grupo(f); g.scale = (e, e, e); return g
@esc(30, F.calle, (.55, .8, 1), .75)
class vuelve:
    """Sin montaña no hay norte: el bus se va y siempre vuelve."""
    def __init__(s): s.m = micro(1.15); s.w = Muneco('wilmer', ('', '-b', '-w')).pon(0, 5.2, 3.2, .5); s.c = Muneco('chela', ('', '-b')).pon(-1.3, 1.6, SUELO, .46, 14); polvo(s, 20, lambda i, r: bola(0, 0, 0, .16, '#EFE6D2', luz=.1))
    def mueve(s, i, c):
        K = 20; s.w.ver(i > K)
        if i < 7: k = i / 6; x, y, g = -7.5 + 15 * k, 6.4, 0
        elif i < 13: k = (i - 7) / 5; x, y, g = 7.5 - 15 * k, 5.9, 180
        else: k = sua(tr(i, 13, K)); x, y, g = -7.5 + 7.9 * k, 5.0, 0
        j = i - K; s.m.location = (x, y, .05 + (.06 * abs(math.sin(i * 2.2)) if i < K else 0)); s.m.rotation_euler = (0, math.radians(0 if j < 0 else 9 * bote(j / 9, 2)), math.radians(g))
        s.w.raiz.location = (x + .3, 4.9, 2.55 + .8 * sua(tr(i, K, K + 4))); s.w.pose(k='-w', al=110, ar=110, ab=16, hz=16 * math.sin(i * .8)); s.c.pose(k='-b' if i % 6 < 3 and i > K else '', hz=(-25 + 50 * tr(x, -5, 5)) * .8, ar=120 + 15 * math.sin(i * 1.5) if i > K + 2 else 0)
        for o, r in s.pt: t = ((i / 7 + (r[0] + 1) / 2) % 1); nada(o, i > K + 3); sg = -1 if g == 0 else 1; o.location = (x + sg * (1.9 + 1.8 * t), y + r[1] * .3, .25 + .7 * t * abs(r[2])); o.scale = [max(.1, 1.2 - t)] * 3
        xx, z = tiembla(i, K, .1); camara(c, (xx, -4.6, 2.5 + z), (0, 4, 2.6))
@esc(28, lambda: F.bus('merida'), (.65, .8, .95), .6)
class merida(alaska):
    """«Soy de Mérida.» Entra el páramo entero."""
    def __init__(s): s.h = hojas_de_puerta(); s.w = Muneco('wilmer', ('', '-b', '-w')).pon(-.15, .9, SUELO); ventisca(s, '#FFFFFF', 90); s.l = ESC.luzp(0, 3.0, 2.6, 1, (.6, .85, 1), .5); s.ta = F.caja(0, 4.26, 2.4, 2.3, .02, 4.6, '#22404E', 0); s.ch = [cil(-.15 + (q - 2) * .13, .42, 2.02 - abs(q - 2) * .02, .035, .3, '#CFEFFF', .005, (180, 0, 0), .003, brillo=.05) for q in range(5)]
@esc(30, F.arepera, (.75, .6, .4), .45)
class arepas(panquecas):
    """«¡Quiero un millón de arepas!» Pues toma."""
    def __init__(s): s.w = Muneco('wilmer', ('', '-b', '-w')).pon(0, .15, SUELO); polvo(s, 74, lambda i, r: cil(0, 0, 0, .44 + .08 * r[5], .19 if i % 3 else .1, ('#8FBF5A', '#F6E7BC', '#EBD39A')[i % 3], .07 if i % 3 else .04), 8); s.mt = F.caja(0, 0, -9, .24, .24, .1, '#FFFDF2', .03)
@esc(28, F.arepera, (.75, .6, .4), .45)
class mochila:
    """Tu mochila estornuda. Las mochilas no estornudan."""
    def __init__(s): s.m = grupo(M.D['mochila'][0], ''); s.me = grupo(lambda: (F.caja(0, .9, .95, 2.6, 1.3, .14, '#F3EBD8', .05, brillo=.15), cil(0, .9, .48, .11, .95, F.CROMO, .01, brillo=.12))); s.y = Muneco('yo', ('', '-w')).pon(-1.35, 1.35, 1.7, .42, 16); s.c = Muneco('chela', ('', '-w')).pon(1.35, 1.35, 1.7, .42, -16); polvo(s, 44, lambda i, r: bola(0, 0, 0, .15 if i % 3 == 0 else .09, W if i % 3 == 0 else ('#4F9555', '#68AB5C')[i % 2], (1.4, 1, .7) if i % 3 == 0 else (1, .35, 1.5), luz=.15), 4)
    def mueve(s, i, c):
        K = 14; j = i - K; inf = sua(tr(i, 7, K - 1)); e = .62
        if j < 0: sx, sz, ry = e * (1 + .16 * inf + .03 * math.sin(i * 2.4)), e * (1 + .24 * inf - .03 * math.sin(i * 2.4)), (4 + 5 * inf) * (-1) ** i * (i > 1)
        else: b = bote(j / 10, 2); sx, sz, ry = e * (1 + .25 * b), e * (1 - .32 * b), 9 * b
        s.m.scale = (sx, sx, sz); s.m.location = (0, .85, 1.03 + 1.42 * sz + (.35 * abs(math.sin(j * .7)) * math.exp(-j * .3) if j > 0 else 0)); s.m.rotation_euler = (math.radians(-14 * inf if j < 0 else 16 * math.exp(-j * .4)), math.radians(ry), 0)
        for q, d in ((s.y, 0), (s.c, 1)): a = j > d; q.pose(k='-w' if i > 4 + d * 4 else '', al=100 if a else 0, ar=100 if a else 0, ab=16, rx=8 if a else -4 * inf, dz=.45 * abs(math.sin((j - d) * .8)) * math.exp(-j * .12) if a else 0, hz=(12 if d else -12) if j < 0 else 0)
        for o, r in s.pt: t = max(0, j) / 13; nada(o, j < 0 or t > 1); o.location = (r[0] * 2.4 * t ** .5, .5 - 2.2 * abs(r[1]) * t, 2.3 + (.4 + r[2]) * 1.7 * t ** .6 - 1.2 * t * t); o.rotation_euler = (r[3] * 6 * t, r[4] * 6 * t, r[5] * 4)
        x, z = tiembla(i, K, .16); k = sua(tr(i, 2, 13)); camara(c, (x, -3.6 + .7 * k - .5 * (j > 0), 2.35 + z), (0, 1, 2.0))
@esc(32, F.valle, (.55, .8, 1), .8)
class regresa:
    """«Es de todos.» La montaña vuelve a su sitio."""
    def __init__(s): s.a = Muneco('avila', ('', '-b')).pon(0, 6, 0, .5); s.g = grupo(F.montana, 38.4, 1.0, 0, .2); polvo(s, 40, lambda i, r: bola(0, 0, 0, .7 + .5 * abs(r[5]), ('#F6FBF4', '#CDE7B8')[i % 2], (1.5, 1, .8), luz=.4), 7)
    def mueve(s, i, c):
        K = 12; k = tr(i, 0, K); s.a.ver(i < K); y = 1.5 + 24 * k ** 2; s.a.raiz.location = (0, y, 1.6 + 1.6 * abs(math.sin(i * .78)) * (1 + 2.4 * k)); s.a.pose(k='-b' if i % 4 < 2 else '', sz=1 + .1 * math.sin(i * 1.56), al=100, ar=100, ab=10, ry=6 * math.sin(i))
        j = i - K; e = .001 if j < 0 else max(.02, sua(j / 7)) * (1 + .13 * bote(max(0, j - 7) / 10, 1.6) if j > 7 else 1); ver(s.g, j >= 0); A_ = Vector((0, 38.4, -1.8)); s.g.scale = (e, 1, e); s.g.location = (0, 0, -1.8 * (1 - e))
        for o, r in s.pt: t = max(0, j - 3) / 15; nada(o, j < 3 or t > 1); o.location = (r[0] * (8 + 9 * t), 33 - 4 * abs(r[1]), .5 + (1 + r[2]) * 6 * t); o.scale = [max(.05, 1 - t)] * 3
        x, z = tiembla(i, K + 6, .16); c.data.lens = 36 + 12 * sua(tr(i, 2, K + 6)); camara(c, (x, -7, 3.6 + z), (0, 20, 4.3))
# ══ EL MAR SE FUE ══
@esc(30, F.playa, (.55, .8, 1), .75)
class cinco:
    """«Son las cinco.» En punto. Y nada."""
    def __init__(s): s.t = Muneco('tito', ('', '-b', '-w')).pon(-.95, 1.0, SUELO, .5, 12); s.p = Muneco('pancho', ('', '-b')).pon(1.15, 1.5, SUELO - .1, .46, -14); s.r, s.ho, s.mi = reloj_(.95); s.r.location = (.1, 4.2, 3.7); s.po = cil(.1, 4.35, 1.4, .09, 2.9, '#8A6239', .02); luces(s); s.co = bola(-6, 2.4, .32, .32, '#6E4B2A', tx='tela'); s.oj = [bola(0, 0, 0, .05, '#2F1D10') for _ in range(3)]
    def mueve(s, i, c):
        K = 11; ponhora(s, 1 + 4 * sua(tr(i, 1, K))); j = i - K; b = .12 * bote(max(0, j) / 8) if j >= 0 else 0; s.r.scale = (.95 + b, .95 + b, .95 + b); k = sua(tr(i, 3, K + 2)); tono(s, 1 - .12 * k, (1, .62, .38), .5 * k)
        esp = j > 3; s.t.pose(k='-b' if 0 <= j < 4 else '-w' if j > 11 else '', al=130 if 0 <= j < 5 else 0, ar=130 if 0 <= j < 5 else 0, ab=12, hz=(24 * math.sin((j - 4) * .5) if esp else 0), dz=.5 * abs(math.sin(j * .8)) if 0 <= j < 5 else -.12 * tr(i, K + 12, K + 17)); s.p.pose(hz=(-22 * math.sin((j - 4) * .5) if esp else 0), k='-b' if j == 2 else '')
        x = -4.5 + 9 * tr(i, K + 4, 29); s.co.location = (x, 2.4, .32 + .25 * abs(math.sin(x * 1.3))); s.co.rotation_euler = (0, x * 3, 0)
        for q, o in enumerate(s.oj): a = q * 2.09 + x * 3; o.location = (x + .17 * math.cos(a), 2.12, s.co.location[2] + .17 * math.sin(a))
        xx, z = tiembla(i, K, .06); camara(c, (xx, -4.2, 2.4 + z), (0, 3, 2.35))
def mar_en_banera(s): s.m = Muneco('mar', ('', '-b')).pon(0, 2.55, 2.45, .62); [bola(1.9 * math.cos(a) * (1 + .06 * (k % 2)), 2.55 + .95 * math.sin(a), 1.62 + .06 * (k % 3), .3 + .07 * (k % 2), W, tx='tela') for k, a in enumerate(q * .349 for q in range(18)) if math.sin(a) < .75]
@esc(30, F.bano, (.55, .8, .9), .5)
class tina:
    """«¡Ocupado!» El mar entero, en una bañera."""
    def __init__(s): mar_en_banera(s); s.co = [tubo([(0, 0, 5.2), (.04, 0, 3), (-.03, 0, .5)], .17, ('#E8573E', '#FBF4E6')[q % 2], tx='tela') for q in range(17)]; polvo(s, 18, lambda i, r: bola(0, 0, 0, .06, '#8FD9EA', brillo=.05))
    def mueve(s, i, c):
        a = sua(tr(i, 5, 11)) * (1 - sua(tr(i, 23, 28)))
        for q, o in enumerate(s.co): x1 = -2.72 + q * .34; x0 = -2.75 + q * .062; o.location = (x1 + (x0 - x1) * a, 1.15 + .1 * math.sin(q * 1.9 + i * .5 * (0 < a < 1)), 0)
        j = i - 11; s.m.pose(k='-b' if 0 <= j < 9 and j % 4 < 3 else '', ry=4 * math.sin(i * .5), al=20, ar=110 if 0 <= j < 10 else 10, ab=14, sz=1 + (.16 * bote(j / 8) if j >= 0 else 0), dz=0 if j < 0 else .3 * abs(math.sin(j * .7)) * math.exp(-j * .2))
        for o, r in s.pt: t = max(0, j) / 10; nada(o, j < 0 or t > 1); o.location = (r[0] * 2.0 * t ** .6, 1.6 - 1.6 * abs(r[1]) * t, 2.1 + (1 + r[2]) * 1.4 * t - 2.4 * t * t)
        x, z = tiembla(i, 11, .08); k = sua(tr(i, 0, 14)); camara(c, (x, -4.3 + .7 * k, 2.6 + z), (0, 2, 2.35))
@esc(28, F.posada, (.6, .8, .95), .55)
class frito:
    """«¡Estoy frito!» Con ESTAR se pasa en un rato."""
    def __init__(s): s.t = Muneco('tito', ('', '-b', '-w')).pon(-.15, .9, SUELO, .52); s.f = grupo(M.D['fish'][0], ''); s.s = grupo(lambda: (cil(0, 0, 0, 1.0, .22, '#2B2B2E', .06, r2=1.12, brillo=.35), cil(0, 0, .1, .98, .06, '#E7B44A', .01, brillo=.08), F.caja(1.75, 0, .02, 1.5, .24, .12, '#2B2B2E', .05), F.caja(2.3, 0, .02, .8, .27, .15, '#8A4B28', .06))); s.m = Muneco('marisol', ('', '-w')).pon(1.35, 1.7, SUELO - .05, .42, -14); polvo(s, 34, lambda i, r: bola(0, 0, 0, .05, ('#FFD36A', '#FFF1C9')[i % 2], luz=1.2)); s.v = [bola(0, 0, 0, .16, W, luz=.25) for _ in range(6)]
    def mueve(s, i, c):
        K = 10; s.t.ver(i < K); j = i - K; ver(s.f, j >= 0); ver(s.s, i >= 6); s.s.location = (-.25, .8, -.4 + 1.65 * sua(tr(i, 6, K)))
        s.t.pose(k='-b' if i < 4 else '-w', rz=0 if i < 5 else (i - 4) ** 2 * 14, sx=1 - max(0, i - 4) * .06, sz=1 + max(0, i - 4) * .05, dz=max(0, i - 4) * .12, al=20 + i * 10, ar=20 + i * 10, ab=20)
        sal = abs(math.sin(max(0, j) * .62)); s.f.scale = (.46, .46, .46); s.f.location = (-.25, .7, 1.95 + .85 * sal * math.exp(-max(0, j) * .03)); s.f.rotation_euler = (0, math.radians(12 * math.sin(i * 1.7)), math.radians(0 if j < 5 or j > 10 else (j - 5) * 72))
        a = j > 0; s.m.pose(k='-w' if a else '', al=100 if a else 0, ar=100 if a else 0, ab=14, dz=.35 * abs(math.sin(j * .8)) * math.exp(-j * .12) if a else 0)
        for n, (o, r) in enumerate(s.pt): t = ((max(0, j) / 7 + (r[0] + 1) / 2) % 1); nada(o, j < 0); o.location = (-.25 + r[1] * (.5 + 1.1 * t), .7 + r[2] * .5, 1.4 + (1.2 + .8 * abs(r[3])) * t - 1.7 * t * t)
        for n, o in enumerate(s.v): t = (max(0, j) / 10 + n / 6) % 1; nada(o, j < 1); o.location = (-.5 + .25 * math.sin(n * 2 + t * 5), 1.2, 1.8 + 2.2 * t); o.scale = [.5 + t] * 3
        x, z = tiembla(i, K, .1); camara(c, (x, -3.7, 2.35 + z), (0, 1, 2.0))
@esc(30, F.bano, (.55, .8, .9), .5)
class tapon:
    """«Hay un coco.» Justo a tiempo."""
    def __init__(s): mar_en_banera(s); s.c = grupo(M.D['coco'][0], ''); s.mi = Muneco('marisol', ('', '-w', '-b')).pon(-1.65, .9, SUELO, .42, 16); s.t = Muneco('tito', ('', '-w', '-b')).pon(1.65, .9, SUELO, .42, -16); polvo(s, 46, lambda i, r: bola(0, 0, 0, .06 + .06 * abs(r[5]), ('#29B3D6', '#8FD9EA', W)[i % 3], brillo=.06), 5)
    def mueve(s, i, c):
        K = 16; j = i - K; h = sua(tr(i, 0, K - 1)); b = bote(max(0, j) / 10, 2) if j >= 0 else 0
        if j < 0: s.m.pose(k='-b' if i % 4 < 2 else '', rz=i * i * 6, sx=1 - .62 * h, sz=1 + .3 * h, dz=-1.7 * h, al=120, ar=120, ab=10)
        else: s.m.pose(k='-b' if j % 5 < 3 else '', sx=1 + .22 * b, sz=1 - .3 * b, dz=.4 * abs(math.sin(j * .6)) * math.exp(-j * .15), al=80, ar=80, ab=16)
        k = tr(i, 10, K); z = 7 - 4.9 * k * k if j < 0 else 2.0 + .9 * math.sin(min(1, j / 7) * math.pi); xx = 0 if j < 0 else .55 * sua(j / 7); ver(s.c, i >= 10); s.c.scale = (.34, .34, .34); s.c.location = (xx, 1.75 if j < 0 else 1.3, z if j < 7 else 1.95); s.c.rotation_euler = (0, math.radians(0 if j < 0 else 360 * sua(j / 7)), 0)
        for q in (s.mi, s.t): a = j > 1; q.pose(k='-b' if a else '-w', al=130 if a else 95, ar=130 if a else 95, ab=16, dz=.5 * abs(math.sin(j * .7)) * math.exp(-j * .05) if a else 0, dx=0 if a else .03 * (-1) ** i)
        for o, r in s.pt:
            if j < 0: nada(o, False); a = r[0] * 3.14 + i * (.35 + .5 * h); ra = (1.7 - 1.0 * h) * (.5 + .5 * abs(r[1])); o.location = (ra * math.cos(a), 2.5 + ra * .55 * math.sin(a), 1.9 + abs(r[2]) * 1.6 * (1 - .4 * h))
            else: t = j / 12; nada(o, t > 1); o.location = (r[0] * 2.7 * t ** .6, 2.2 - 1.9 * abs(r[1]) * t, 1.9 + (1.4 + r[2]) * 1.7 * t - 2.8 * t * t)
        x, z = tiembla(i, K, .15); camara(c, (x, -4.0, 2.6 + z), (0, 2, 2.3))
@esc(32, F.playa, (.55, .8, 1), .75)
class marea:
    """Las cinco. El mar vuelve."""
    def __init__(s): s.ag = grupo(lambda: (F.caja(0, 30, -.02, 70, 46, .16, '#16A6C0', .02, brillo=.08), [bola(-9 + q * .75, 7.1 + .25 * math.sin(q * 1.7), .06, .42, W, (1.5, .8, .5), tx='tela') for q in range(25)])); s.o = grupo(lambda: ([bola(-9 + q * .9, 0, .5, .95, '#1FB4CC', (1.2, .9, 1.1), brillo=.1) for q in range(21)], [bola(-9 + q * .6, -.35, 1.35 + .12 * math.sin(q * 2), .36, W, tx='tela') for q in range(31)])); s.m = Muneco('mar', ('', '-b')).pon(.15, 11, 0, 1.25); s.t = Muneco('tito', ('', '-b', '-w')).pon(-1.4, 1.4, SUELO, .46, 12); s.b = F.barco(-1.2, 8.6, '#E8573E', 10, 0, .9, 'SIN MAR'); s.p = Muneco('pancho', ('', '-b')).pon(1.6, 1.8, SUELO - .15, .42, -14)
    def mueve(s, i, c):
        k = sua(tr(i, 2, 18)); y = 42 * (1 - k); s.ag.location = (0, y, 0); v = math.sin(math.pi * min(1, k * 1.02)); s.o.location = (.4 * math.sin(i), 7.6 + y, -1.1 + 1.15 * v); s.o.scale = (1, 1, .6 + .9 * v); f = sua(tr(i, 15, 20))
        s.b.rotation_euler = (math.radians(18 * (1 - f) + 5 * math.sin(i * .7) * f), math.radians(9 * (1 - f) + 6 * math.sin(i * .5) * f), math.radians(10)); s.b.location = (-1.2, 8.8, .28 * f + .1 * math.sin(i * .7) * f)
        s.m.raiz.location = (.15, 12, -3.2 + 6.6 * sua(tr(i, 14, 21)) + .12 * math.sin(i * .8)); s.m.pose(k='-b' if i % 6 < 3 else '', al=40, ar=130 + 18 * math.sin(i * 1.3), ab=14, ry=5 * math.sin(i * .6))
        a = i > 12; s.t.pose(k='-w' if 4 < i < 14 else '-b', al=130 if a else 60 if i > 4 else 0, ar=130 if a else 60 if i > 4 else 0, ab=16, dz=.55 * abs(math.sin(i * .75)) if a else 0, hz=0); s.p.pose(k='-b' if i % 5 < 2 and a else '', al=90 if a else 0, ar=90 if a else 0, dz=.3 * abs(math.sin(i * .9)) if a else 0)
        x, z = tiembla(i, 16, .09); camara(c, (x, -4.8, 2.6 + z), (0, 5, 2.4))
