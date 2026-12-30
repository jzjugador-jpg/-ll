# ── SEGUNDA TANDA DE DECORADOS: el motel, Caracas sin montaña y la posada sin mar. Lo carga fondos.py dentro de su mismo espacio ──
kit.TX.update({'#8A4B28': 'madera', '#A9713F': 'madera', '#7A3F6B': 'tela', '#C9A46A': 'madera'})
W = '#FFFDF6'
def punto(x, y, z, e, col=(1, .75, .45), r=.2):
    d = bpy.data.lights.new('p', 'POINT'); d.energy = e; d.color = col; d.shadow_soft_size = r; o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o); o.location = (x, y, z); return o
def poli(P, y, c, luz=0, g=.05):
    """Una lámina recortada de frente: siluetas, letreros, nubes."""
    import bmesh
    me = bpy.data.meshes.new('pl'); o = bpy.data.objects.new('pl', me); bpy.context.collection.objects.link(o); bm = bmesh.new(); bm.faces.new([bm.verts.new((x, y, z)) for x, z in P]); bm.normal_update(); bm.to_mesh(me); bm.free(); me.materials.append(mat(c, luz=luz)); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = g; return o
def suelo(a, b, y0=-4, y1=7, t=1):
    n = int(10 / t)
    for i in range(-n, n + 1):
        for j in range(int(y0 / t), int(y1 / t)): caja(i * t, j * t, -.05, t, t, .1, (a, b)[(i + j) % 2], .012, brillo=.25)
def bombillo(x, y, z, c='#FFE0A0', p='#2E6E66', e=110, alto=7):
    tubo([(x, y, alto), (x, y, z + .2)], .02, N); cil(x, y, z, .5, .4, p, .03, r2=.12); bola(x, y, z - .17, .16, c, luz=14); punto(x, y, z - .5, e)
def llave_(x, y, z, e=.12): aro(x, y, z, e, e * .3, '#E0A92E', (90, 0, 0), brillo=.15); cil(x, y, z - e * 2.4, e * .28, e * 3, '#E0A92E', .005, brillo=.15); caja(x + e * .5, y, z - e * 3.5, e, e * .4, e * .5, '#E0A92E', .005, brillo=.15)
def cactus_(x, y, e=1): cil(x, y, .3 * e, .34 * e, .6 * e, '#C2653C', .05, r2=.42 * e); [tubo(p, .16 * e, '#4F8C50') for p in ([(x, y, .6 * e), (x, y, 1.9 * e)], [(x, y, 1.0 * e), (x - .45 * e, y, 1.05 * e), (x - .48 * e, y, 1.5 * e)], [(x, y, 1.25 * e), (x + .42 * e, y, 1.3 * e), (x + .45 * e, y, 1.75 * e)])]
def palma(x, y, h=3.4, e=1): tubo([(x - .4 * e, y, 0), (x - .25 * e, y, h * .5), (x, y, h)], .13 * e, '#8A6239'); [tubo([(x, y, h), (x + .8 * e * math.cos(a), y + .5 * e * math.sin(a), h + .35 * e), (x + 1.6 * e * math.cos(a), y + .9 * e * math.sin(a), h - .5 * e)], .11 * e, '#4C9A4E') for a in (0, .9, 1.9, 3.0, 4.0, 5.2)]; [bola(x + d * e, y - .15, h - .12, .15 * e, '#6E4B2A') for d in (-.15, .15)]

# ══ EL MOTEL ══
def recepcion():
    suelo('#B99ACB', '#4A2F63', -4, 6); caja(0, 4.4, 5, 19, .2, 10, '#6B4A8C', .02); caja(0, 4.28, .9, 19, .12, 1.8, '#3E2A5C', .02); caja(0, 4.22, 1.82, 19, .16, .1, '#E0A92E', .03, brillo=.2)
    for i in range(-14, 15):
        for j in range(4): bola(i * .55 + (.27 if j % 2 else 0), 4.29, 2.3 + j * .62, .055, '#8D6BB0', (1, .3, 1))
    caja(0, 4.2, 3.05, 3.7, .16, 1.75, '#8A4B28', .06); caja(0, 4.14, 3.05, 3.45, .08, 1.5, '#A9713F', .03)                    # el tablero de las llaves
    for i in range(12): x, z = -1.45 + (i % 6) * .58, 3.42 - (i // 6) * .72; bola(x, 4.07, z + .13, .035, W); (llave_(x, 4.05, z - .02, .085) if i not in (4, 11) else None); caja(x, 4.08, z + .27, .24, .03, .15, '#F6E7C8', .02); texto(str(i + 1), x, 4.055, z + .27, .15, N, .002)
    caja(0, 2.6, .85, 13, 1.2, 1.7, '#2A8C86', .08, brillo=.25); [caja(-5.4 + i * 1.2, 1.98, .85, .9, .06, 1.2, '#35A39B', .05) for i in range(10)]; caja(0, 2.5, 1.75, 13.2, 1.7, .14, '#F3E4EE', .05, brillo=.15); caja(0, 1.65, 1.75, 13.2, .06, .18, '#E0A92E', .02, brillo=.15)
    cil(1.75, 2.1, 1.9, .3, .1, N, .03); bola(1.75, 2.1, 1.93, .26, '#E0A92E', (1, 1, .85), brillo=.1); bola(1.75, 2.1, 2.17, .05, CROMO)                      # timbre
    caja(-2.3, 2.3, 1.92, 1.0, .6, .24, '#C9352B', .12); tubo([(-2.8, 2.3, 2.12), (-2.6, 2.3, 2.28), (-2.0, 2.3, 2.28), (-1.8, 2.3, 2.12)], .08, '#C9352B'); cil(-2.3, 1.98, 1.96, .15, .05, W, .01, (70, 0, 0))
    caja(3.1, 2.2, 1.86, 1.1, .75, .08, '#FFF1D0', .02, (0, 0, -8)); caja(3.1, 2.2, 1.91, .04, .72, .03, '#C9A46A', .01, (0, 0, -8))                       # el libro de registro
    cil(-3.7, 2.7, 1.9, .3, .1, '#8A4B28', .03); bola(-3.7, 2.7, 2.2, .26, '#E9A6C4', (1, 1, 1.2), brillo=.15); cil(-3.7, 2.7, 2.85, .55, .6, '#FFE6A8', .03, r2=.34, luz=2.2); punto(-3.7, 2.2, 2.9, 60)
    caja(-3.55, 4.15, 4.35, 2.5, .1, .8, '#2A1B40', .1); texto('VACANCY', -3.55, 4.05, 4.35, .46, '#FF6FA8', .012, luz=6); caja(3.55, 4.15, 3.6, 1.3, .12, 1.5, '#8A4B28', .06); caja(3.55, 4.08, 3.6, 1.1, .06, 1.3, '#F4B08A', .02); cil(3.55, 4.03, 3.35, .16, .5, '#4F8C50', .05, (0, 6, 0)); bola(3.8, 4.03, 3.95, .14, '#FFE08A', luz=1.5)
    for x in (-1.6, 1.6): bombillo(x, 2.0, 4.75, p='#E8694A', e=95)
def _puerta_h(x, y, giro, n, col, luz=.3):
    """Una puerta de habitación en la pared lateral."""
    s = -1 if giro > 0 else 1; caja(x, y, 1.6, .12, 1.5, 3.2, '#E9D3B0', .04); caja(x - s * .06, y, 1.55, .1, 1.24, 3.0, col, .05, brillo=.3); [caja(x - s * .12, y, z, .04, .84, .95, col, .06) for z in (.85, 2.15)]; bola(x - s * .2, y - .45, 1.5, .09, '#E0A92E', brillo=.1); texto(n, x - s * .16, y, 2.85, .4, '#FFE9B8', .012, (90, 0, giro), luz=2)
def pasillo():
    caja(0, 4, -.05, 8, 22, .1, '#4A2F63', 0); caja(0, 4, .01, 2.5, 22, .04, '#C8416E', .01, tx='tela'); [caja(0, -4 + i * 1.1, .035, .75, .75, .02, '#E9A6C4', .01, (0, 0, 45), tx='tela') for i in range(14)]; [caja(s * 1.18, 4, .035, .08, 22, .02, '#E0A92E', .005) for s in (-1, 1)]
    for s in (-1, 1):
        caja(s * 3.0, 4, 2.6, .2, 22, 5.4, '#6B4A8C', .02); caja(s * 2.88, 4, .55, .08, 22, 1.1, '#3E2A5C', .02); caja(s * 2.84, 4, 1.12, .1, 22, .08, '#E0A92E', .02, brillo=.2)
        for i in range(14):
            for j in range(4): bola(s * 2.89, -2 + i * .8 + (.4 if j % 2 else 0), 1.6 + j * .75, .06, '#8D6BB0', (.3, 1, 1))
        for y in (2.0, 5.6): cil(s * 2.7, y, 3.35, .2, .35, '#FFE6A8', .03, r2=.12, luz=4); punto(s * 2.2, y, 3.3, 42, (1, .72, .45))
    _puerta_h(-2.88, 3.8, 90, '10', '#2A8C86'); _puerta_h(2.88, 3.8, -90, '11', '#2A8C86'); _puerta_h(-2.88, 7.2, 90, '9', '#2A8C86')
    caja(0, 9, 2.6, 6.2, .2, 5.4, '#5B3D7D', .02); caja(0, 8.86, 1.95, 2.0, .14, 3.9, '#E9D3B0', .05); caja(0, 8.78, 1.9, 1.7, .12, 3.65, ROJO, .05, brillo=.3); [caja(0, 8.7, z, 1.2, .05, 1.15, '#D2503F', .07) for z in (1.0, 2.65)]; bola(.62, 8.62, 1.85, .11, '#E0A92E', brillo=.1); texto('12', 0, 8.6, 3.0, .62, '#FFE9B8', .015, luz=5); caja(0, 8.6, .04, 1.6, .5, .05, '#FFD27A', 0, luz=3); punto(0, 7.6, 3.6, 120, (1, .6, .4))
    caja(0, 4, 5.3, 6.2, 22, .1, '#3E2A5C', 0); [bombillo(0, y, 4.55, p='#E8694A', e=60, alto=5.3) for y in (3.4, 7)]
def cuarto():
    suelo('#C79A6B', '#B98755', -4, 6, 1); caja(0, 2.3, .02, 4.4, 2.6, .05, '#C8416E', .2, tx='tela'); caja(0, 2.3, .05, 3.7, 2.0, .03, '#E9A6C4', .2, tx='tela')
    caja(0, 4.4, 5, 19, .2, 10, '#E58FA8', .02); [caja(-7.5 + i * .75, 4.28, 5, .3, .03, 10, '#EFA9BC', .01) for i in range(21)]; caja(0, 4.24, .28, 19, .1, .55, W, .04); caja(0, 4.24, 5.15, 19, .16, .14, W, .04)
    caja(-3.1, 3.1, .55, 2.5, 2.2, .5, '#8A4B28', .08); caja(-3.1, 4.15, 1.5, 2.6, .18, 2.0, '#8A4B28', .3); caja(-3.1, 3.05, .98, 2.4, 2.15, .5, W, .2, tx='tela'); caja(-3.1, 2.6, 1.1, 2.5, 1.5, .48, '#2FA7A0', .18, tx='tela'); caja(-3.1, 2.05, 1.13, 2.52, .3, .5, '#7FD0C4', .1, tx='tela'); [caja(-3.1 + s * .58, 3.75, 1.45, .95, .5, .36, W, .16, (24, 0, s * 4), tx='tela') for s in (-1, 1)]
    caja(-1.45, 3.7, .55, .75, .7, 1.1, '#8A4B28', .06); bola(-1.45, 3.42, .7, .06, '#E0A92E'); cil(-1.45, 3.7, 1.15, .2, .08, '#8A4B28', .02); bola(-1.45, 3.7, 1.42, .22, '#2FA7A0', (1, 1, 1.15), brillo=.15); cil(-1.45, 3.7, 2.05, .46, .55, '#FFE6A8', .03, r2=.3, luz=2.6); punto(-1.45, 3.1, 2.1, 75)
    cil(2.7, 3.1, .85, .72, 1.05, W, .3, r2=1.05, brillo=.12).__setattr__('scale', (1.35, .8, 1)); aro(2.7, 3.1, 1.38, 1.05, .1, W, brillo=.12).__setattr__('scale', (1.36, .8, 1)); cil(2.7, 3.1, 1.34, 1.02, .06, '#8FD9EA', .01, brillo=.06).__setattr__('scale', (1.33, .77, 1)); [bola(2.7 + dx, 2.45, .2, .16, '#E0A92E', (1, 1, 1.2), brillo=.1) for dx in (-.8, .8)]; tubo([(3.9, 3.6, 1.0), (3.9, 3.6, 2.3), (3.3, 3.5, 2.35), (3.25, 3.4, 2.05)], .07, '#E0A92E', brillo=.1); [bola(2.0 + i * .24, 2.75 - .1 * math.sin(i), 1.5, .16 + .04 * (i % 2), '#F4FBFC') for i in range(6)]
    aro(2.7, 3.3, 4.55, 1.2, .035, '#E0A92E', brillo=.1); [tubo([(3.6 + i * .11, 3.0 + (i % 2) * .12, 4.5), (3.66 + i * .11, 3.0 + (i % 2) * .12, 2.6), (3.62 + i * .11, 3.0 + (i % 2) * .12, .8)], .09, ('#F4C542', W)[i % 2], tx='tela') for i in range(6)]
    caja(-3.1, 4.2, 3.6, 1.7, .1, 1.1, '#8A4B28', .05, (0, -5, 0)); caja(-3.1, 4.13, 3.6, 1.5, .05, .9, '#F4B08A', .02, (0, -5, 0)); bola(-2.75, 4.1, 3.75, .17, '#FFE08A', (1, .3, 1), luz=1.4); cil(-3.4, 4.08, 3.45, .08, .5, '#4F8C50', .03)
    bombillo(.6, 2.6, 4.9, p='#2FA7A0', e=120)

# ══ CARACAS SIN MONTAÑA ══
AVILA = [(-15, 2.2), (-13, 4.2), (-11.2, 4.9), (-9.4, 6.6), (-7.6, 7.0), (-6.2, 8.4), (-4.4, 8.0), (-2.6, 9.8), (-1.0, 10.6), (.8, 10.0), (2.4, 10.4), (4.0, 8.8), (5.6, 8.9), (7.2, 7.2), (9, 6.9), (10.8, 5.2), (13, 4.4), (15, 2.4)]
def hueco(y, e=1, x0=0, z0=0):
    """Donde iba el Ávila queda la marca, como una calcomanía arrancada."""
    P = [(x0 + x * e, z0 + z * e) for x, z in AVILA]; poli([(P[0][0], z0 - 2), *P, (P[-1][0], z0 - 2)], y, '#F6FBF4', luz=.95)
    for (x1, z1), (x2, z2) in zip(P, P[1:]):
        L = math.hypot(x2 - x1, z2 - z1); n = max(1, round(L / (.95 * e)))
        for i in range(n): t = (i + .5) / n; caja(x1 + (x2 - x1) * t, y - .12, z1 + (z2 - z1) * t, L / n * .62, .06, .34 * e, '#E8694A', .02, (0, -math.degrees(math.atan2(z2 - z1, x2 - x1)), 0), luz=.6)
def montana(y, e=1, x0=0, z0=0):
    P = [(x0 + x * e, z0 + z * e) for x, z in AVILA]
    for k, (c, f, dy) in enumerate((('#3F7F52', 1.0, 0), ('#4F9555', .78, -1.2), ('#68AB5C', .52, -2.4))): poli([(P[0][0], z0 - 2), *[(x + k * .7 * e, z0 + (z - z0) * f + .25 * e * math.sin(i * 1.7 + k)) for i, (x, z) in enumerate(P)], (P[-1][0], z0 - 2)], y + dy, c, luz=.12)
    cil(x0 - .9 * e, y - .4, z0 + 11.4 * e, .3 * e, 2 * e, W, .03); [bola(x0 + x * e, y - 3, z0 + z * e, r * e, W, (1.8, .5, .55), luz=.5) for x, z, r in ((-6, 7.4, 1.0), (-4.6, 7.7, 1.2), (4.6, 8.2, 1.1), (6.2, 7.9, .9), (0, 8.6, .8))]
CASA = ('#E8573E', '#F4B92F', '#2F8FB0', '#E98CA0', '#6FAE5A', '#F6E6C4', '#8E5BB0', '#F28C3A')
def edificio(x, y, w, h, c, pisos=None, d=2.2):
    caja(x, y, h / 2, w, d, h, c, .06); caja(x, y, h + .06, w + .16, d + .16, .14, W, .03); n = max(1, round(w / .85)); m = max(1, int(h / 1.15))
    for i in range(n):
        for j in range(m): xx = x - w / 2 + w * (i + .5) / n; z = .95 + j * 1.15; (caja(xx, y - d / 2 - .02, z, .46, .06, .62, '#23485A', .03, luz=.12, brillo=.05), caja(xx, y - d / 2 - .06, z - .36, .58, .14, .07, W, .02), [caja(xx + q * .13, y - d / 2 - .07, z, .03, .03, .62, W, .005) for q in (-1, 0, 1)]) if z + .4 < h else None
def ciudad(y0=14, sem=5):
    import random; random.seed(sem)
    for f in range(3):
        for i in range(-7, 8): x = i * 1.55 + random.uniform(-.2, .2); edificio(x, y0 + f * 3, random.uniform(1.2, 1.5), random.uniform(1.6, 3.0) + f * .9, CASA[random.randrange(8)], d=1.6)
def calle():
    cielo('#4FC3E8', 1.05); hueco(39, 1.3, .3, 3.4); caja(0, 10, -.1, 40, 40, .2, '#5A5F66', 0); caja(0, 2.6, .06, 40, 3.2, .2, '#D9CDB8', .04); [caja(-9 + i * 1.5, 2.6, .17, .04, 3.2, .02, '#B8AA92', 0) for i in range(13)]; [caja(-9 + i * 1.8, 7.2, .03, .95, .14, .02, '#F4C542', 0) for i in range(11)]
    ciudad(17, 5); [edificio(*a) for a in ((-5.6, 9.5, 2.6, 4.7, '#F4B92F'), (-3.15, 10, 1.9, 3.5, '#E98CA0'), (3.5, 10, 2.0, 3.7, '#2F8FB0'), (6.1, 9.5, 2.8, 5.0, '#E8573E'))]
    for x, a in ((-4.8, 1), (4.7, 0)): cil(x, 3.6, 2.5, .08, 5, '#5B6B70', .02); [tubo([(x, 3.6, 4.6 + j * .15), (x * .1, 4.4, 4.05 + j * .15), (-x, 5.2, 4.7 + j * .15)], .018, N) for j in range(2)] if a else None; tubo([(x, 3.6, 4.9), (x + (.8 if a else -.8), 3.5, 5.0)], .05, '#5B6B70'); bola(x + (.85 if a else -.85), 3.5, 4.93, .16, '#FFF1C9', luz=2)
    for x, c in ((-1.8, 0), (-.9, 2), (0, 4), (.9, 1), (1.8, 3)): poli([(x - .16, 4.42 - .09 * (2 - abs(x))), (x + .16, 4.42 - .09 * (2 - abs(x))), (x, 4.02 - .09 * (2 - abs(x)))], 4.4, CASA[c], g=.02)
    cactus_(-2.95, 3.6, .72); caja(3.2, 3.5, .75, 1.3, .7, 1.2, '#F28BA8', .1); caja(3.2, 3.4, 1.45, 1.45, .85, .1, W, .03); [cil(3.2 + s * .42, 3.2, .26, .24, .1, N, .03, (90, 0, 0)) for s in (-1, 1)]; cil(3.2, 3.5, 2.1, .04, 1.3, W, .01); [cil(3.2, 3.5, 2.95, 1.0, .5, c, .02, (0, 0, a), .03) for c, a in ((W, 0),)]; [poli([(3.2, 3.22), (3.2 + .98 * math.cos(b) , 2.72), (3.2 + .98 * math.cos(b + .5), 2.72)], 3.0 - .1 * i, '#F28BA8', g=.02) for i, b in enumerate((.3, 1.3, 2.3))]; texto('HELADOS', 3.2, 3.1, .85, .26, W, .01)
calle.luz = 'sol'
def arepera():
    suelo('#F1E4C8', '#D9563E', -4, 6); caja(0, 4.4, 5, 19, .2, 10, '#F7C948', .02)
    for i in range(25):
        for j in range(4): x, z = -6 + i * .5, 1.75 + j * .5; caja(x, 4.27, z, .46, .04, .46, W, .02, brillo=.2); (caja(x, 4.24, z, .22, .03, .22, '#2F7FBF', .01, (0, 45, 0)) if (i + j) % 2 else [bola(x + a * .12, 4.24, z + b * .12, .05, '#E8573E', (1, .3, 1)) for a in (-1, 1) for b in (-1, 1)])
    caja(0, 4.05, 3.95, 13, .5, .08, '#8A4B28', .03); [cil(-4.8 + i * .8, 4.0, 4.0 + .3, .13, .5 + (i * 7 % 3) * .08, ('#6E3A22', '#F4B92F', '#5E9B55', '#E8573E')[i % 4], .04, brillo=.2) for i in range(13) if abs(i - 6) > 2]
    caja(0, 3.95, 4.55, 4.2, .16, 1.0, '#1F5F9A', .1); texto('EL NORTE', 0, 3.84, 4.66, .56, '#FFF1C9', .012, luz=1.6); texto('AREPERA', 0, 3.84, 4.24, .24, '#F4C542', .01, luz=1.6)
    caja(0, 2.6, .85, 13, 1.2, 1.7, '#1F8FA6', .06, brillo=.25); [caja(-5.6 + i * .7, 1.97, .85, .32, .05, 1.35, W if i % 2 else '#F4C542', .03) for i in range(17)]; caja(0, 2.5, 1.75, 13.2, 1.7, .14, '#F7EEDC', .05, brillo=.15); caja(0, 1.65, 1.75, 13.2, .06, .18, '#E8573E', .02, brillo=.2)
    for x in (-3.2, -1.1, 1.1, 3.2): cil(x, .8, 1.12, .42, .18, '#F4C542', .07); cil(x, .8, .55, .06, 1.1, CROMO, .01, brillo=.1); cil(x, .8, .04, .32, .08, CROMO, .03, brillo=.1)
    cil(3.1, 2.6, 1.92, .85, .14, '#2B2B2E', .04, brillo=.35); [arepa_(3.1 + .45 * math.cos(a), 2.6 + .35 * math.sin(a), 2.06, .42, 0) for a in (.3, 2.0, 3.6, 5.2)]; [tubo([(2.9 + i * .3, 2.7, 2.25), (3.0 + i * .3, 2.7, 2.55), (2.88 + i * .3, 2.7, 2.85)], .035, W, luz=.35) for i in range(2)]
    cil(-3.1, 2.4, 1.86, .7, .06, W, .02); [arepa_(-3.1 + dx, 2.4 + dy, 2.02 + dz, .5, 1) for dx, dy, dz in ((-.3, 0, 0), (.32, 0, 0), (0, 0, .34))]; cil(-1.95, 2.1, 1.98, .1, .34, '#5E9B55', .04); cil(-1.95, 2.1, 2.2, .05, .12, W, .01, r2=.01); cil(2.0, 2.0, 1.98, .09, .32, '#E8573E', .04)
    for x in (-3, 0, 3): bombillo(x, 2.2, 5.1, p='#E8573E', e=115)
def arepa_(x, y, z, e=1, llena=1):
    cil(x, y, z + .13 * e, .5 * e, .2 * e, '#F3DFA6', .09 * e); cil(x, y, z - .13 * e, .5 * e, .2 * e, '#F3DFA6', .09 * e); [bola(x + dx * e, y - .3 * e, z + .2 * e, .07 * e, '#B8803A', (1.4, 1, .4)) for dx in (-.2, .05, .24)]
    if llena: cil(x, y - .03 * e, z, .5 * e, .13 * e, '#8FBF5A', .05 * e)
def bus(lugar=None):
    """La parada: el costado del por puesto. Con lugar, la puerta se abre a ese sitio."""
    caja(0, 0, -.05, 40, 14, .1, '#6B6F75', 0); caja(0, 1.0, .02, 40, 5.2, .1, '#D9CDB8', .03); [caja(-9 + i * 1.5, 1.0, .08, .04, 5.2, .02, '#B8AA92', 0) for i in range(13)]; caja(0, 3.72, .06, 40, .2, .18, '#F4C542', .03)
    for s in (-1, 1):
        x = s * 5.75; caja(x, 4.6, 3.2, 9, .3, 5.6, '#F6F1E4', .06, brillo=.2); caja(x, 4.43, 1.45, 9, .06, .55, '#E8573E', .02, brillo=.2); caja(x, 4.43, 1.98, 9, .06, .34, '#F4B92F', .02, brillo=.2); caja(x, 4.43, .95, 9, .06, .34, '#2F7FBF', .02, brillo=.2)
        caja(s * 2.75, 4.42, 3.6, 2.2, .08, 1.7, '#2B3A42', .2); caja(s * 2.75, 4.36, 3.6, 1.95, .06, 1.45, '#8FD3EE', .16, luz=.25, brillo=.05); caja(s * 2.75, 4.31, 3.6, .07, .05, 1.45, '#2B3A42', .01); caja(s * 5.3, 4.42, 3.6, 2.2, .08, 1.7, '#2B3A42', .2); caja(s * 5.3, 4.36, 3.6, 1.95, .06, 1.45, '#8FD3EE', .16, luz=.25, brillo=.05)
        [bola(s * 2.75 - .8 + i * .32, 4.27, 4.24 - .12 * math.sin(i / 5 * math.pi), .09, CASA[i]) for i in range(6)]; cil(s * 3.6, 4.35, .55, .75, .35, N, .12, (90, 0, 0)); cil(s * 3.6, 4.14, .55, .4, .06, CROMO, .03, (90, 0, 0), brillo=.15); caja(s * 1.27, 4.35, 2.55, .2, .45, 5.0, CROMO, .06, brillo=.2)
    caja(0, 4.6, 5.5, 3.2, .3, 1.0, '#F6F1E4', .02); caja(0, 4.7, 6.08, 26, .7, .2, '#E8573E', .06, brillo=.2); [cil(-6 + i * 1.5, 4.5, 6.42, .035, .5, CROMO, .01, brillo=.1) for i in range(9)]; tubo([(-7, 4.5, 6.68), (7, 4.5, 6.68)], .045, CROMO, brillo=.1); [caja(x, 4.9, 6.2 + h / 2, w, .8, h, c, .12, (0, 0, 0)) for x, w, h, c in ((-4.4, 1.5, .8, '#8A4B28'), (-2.9, 1.1, .6, '#2F7FBF'), (-1.2, 1.7, .55, '#F28BA8'), (.8, 1.2, .9, '#F4B92F'), (2.3, 1.4, .6, '#6FAE5A'), (4.2, 1.7, .75, '#8E5BB0'))]; caja(0, 4.35, 5.0, 2.74, .45, .2, CROMO, .05, brillo=.2); caja(0, 4.2, 5.55, 2.6, .2, .72, N, .08); texto('¿NORTE?', 0, 4.07, 5.55, .52, '#FFC22E', .01, luz=5); [bola(-3.9 + i * .98, 4.36, 5.85, .08, ('#FF5B45', '#FFC22E')[i % 2], luz=4) for i in range(9) if abs(i - 4) > 1]
    if lugar is None: cielo('#4FC3E8', 1.0)
    ab = lugar is not None; hx, hy, g = (-1.16, 4.2, 0) if not ab else (-1.16, 4.1, -112)
    def hoja(dx, dy, z, sx, sy, sz, c, bb, **k): r = math.radians(g); caja(hx + dx * math.cos(r) - dy * math.sin(r), hy + dx * math.sin(r) + dy * math.cos(r), z, sx, sy, sz, c, bb, (0, 0, g), **k)
    hoja(1.16, 0, .95, 2.3, .1, 1.7, '#E8573E', .03, brillo=.25); [hoja(dx, 0, 3.2, .26, .1, 2.9, '#E8573E', .03, brillo=.25) for dx in (.14, 1.16, 2.18)]; hoja(1.16, 0, 4.72, 2.3, .1, .26, '#E8573E', .03, brillo=.25); hoja(1.16, -.08, 1.5, 1.7, .1, .12, CROMO, .05, brillo=.15); hoja(1.16, -.07, 1.0, 2.3, .04, .24, '#F4B92F', .02, brillo=.25)
    if not ab: [hoja(dx, .02, 3.2, .78, .04, 2.75, '#2B4C5E', .1, luz=.12, brillo=.05) for dx in (.65, 1.67)]
    else: LUGAR[lugar]()
    cil(-4.6, 2.9, 1.9, .06, 3.8, '#5B6B70', .02); cil(-4.6, 2.85, 3.7, .55, .08, '#2F7FBF', .02, (90, 0, 0)); texto('P', -4.6, 2.76, 3.7, .7, W, .01)
    for x in (-2.6, 2.6): punto(x, 1.6, 5.0, 150, (1, .88, .7), .4)
def merida():
    cielo('#7EC4E6', .95); caja(0, 22, -.12, 60, 36, .2, '#7FA85A', 0)
    for x, y, r, h in ((-4.5, 32, 6, 9), (2.6, 34, 6.5, 12.4), (8.5, 32, 5.5, 8)): cil(x, y, h / 2, r, h, '#6F8A96', .1, r2=.1); cil(x, y, h * .8, r * .42, h * .42, '#FFFFFF', .05, r2=.08)
    tubo([(-6, 20, 5.2), (6, 20, 8.4)], .04, N); caja(.2, 19.9, 6.2, 1.7, 1.0, 1.1, '#E8573E', .2, brillo=.25); caja(.2, 19.38, 6.35, 1.4, .05, .5, '#BFE6F2', .06, luz=.4); tubo([(.2, 19.9, 6.7), (.2, 19.95, 6.95)], .06, N)
    for x, y, e in ((-.72, 8.2, 1.0), (.78, 9.4, 1.15), (.1, 14, 1.2), (-1.9, 13, 1.3), (2.0, 15, 1.3)): cil(x, y, .5 * e, .16 * e, 1.0 * e, '#8A6A45', .04); [tubo([(x, y, 1.0 * e), (x + .28 * e * math.cos(a), y + .28 * e * math.sin(a), (1.3 + .1 * (i % 2)) * e), (x + .5 * e * math.cos(a), y + .5 * e * math.sin(a), (1.42 + .2 * (i % 2)) * e)], .075 * e, '#A9C98F', tx='tela') for i, a in enumerate(j * .785 for j in range(8))]; [bola(x + .12 * d * e, y - .1, 1.75 * e, .1 * e, '#FFC22E') for d in (-1, 0, 1)]
    sol_(850, (.95, .95, 1))
def maracaibo():
    cielo('#FFB04A', 1.0); caja(0, 30, -.15, 60, 44, .1, '#2F93B5', 0, brillo=.08); caja(0, 7, -.08, 30, 5, .2, '#E8CE9A', .05); bola(.9, 37, 4.2, 2.6, '#FFF0B0', luz=7)
    for i, x in enumerate((-6, -3.2, -.4, 2.4, 5.2)): [tubo([(x + s * .55, 24, -.2), (x, 24, 5.2)], .13, W) for s in (-1, 1)]; [tubo([(x, 24, 5.0), (x + s * 1.3, 24, 2.95)], .035, W) for s in (-1, 1)]
    caja(0, 24, 2.8, 22, .9, .28, W, .04); [caja(-3 + i * 2.6, 23.6, 3.1, .7, .4, .32, CASA[i], .1) for i in range(4)]
    palma(-.85, 9, 2.6, .7); caja(.55, 8, .75, .1, .1, 1.5, '#8A4B28', .02); caja(.55, 7.9, 1.45, 1.15, .08, .5, '#1F5F9A', .05); texto('46 °C', .55, 7.83, 1.45, .32, '#FFF1C9', .01); sol_(950, (1, .7, .35))
def margarita():
    cielo('#4FC3E8', 1.05); caja(0, 30, -.15, 60, 44, .1, '#16A6C0', 0, brillo=.08); caja(0, 8, -.08, 30, 8, .2, '#F3DDAA', .05); bola(-1.3, 37, 9.5, 1.9, '#FFF3B0', luz=7); palma(-.95, 9.5, 3.2, .85)
    for x, y, r, h in ((-6, 35, 5, 2.6), (6, 35, 6, 3.2)): cil(x, y, h / 2, r, h, '#5E9B62', .3, r2=r * .4)
    cil(.62, 8.6, 1.1, .05, 2.2, W, .01); cil(.62, 8.6, 2.2, 1.05, .55, '#E8573E', .02, r2=.04); [poli([(.62, 2.52), (.62 + .95 * math.cos(b), 1.95), (.62 + .95 * math.cos(b + .5), 1.95)], 7.75, W, g=.02) for b in (.35, 1.35, 2.3)]; caja(.75, 8.0, .28, .95, .5, .1, '#F4C542', .04, (0, -8, 0)); caja(1.2, 8.0, .6, .1, .5, .7, '#F4C542', .04, (0, 24, 0)); [poli([(x - .5, 0), (x + .5, 0), (x, 1.0)], 22, c, g=.05) for x, c in ((2.4, W), (-2.8, '#E8573E'))]; sol_(950, (1, .93, .72))
def canaima():
    """El tepuy con cielo a los lados y el salto: ancho, con hilos azules, y la neblina abierta abajo"""
    import random; random.seed(3); cielo('#6FC6EE', 1.0); caja(0, 22, -.12, 60, 40, .2, '#3F8A4C', 0)
    cil(-.2, 34, 4.0, 3.3, 8.0, '#B4694A', .3, r2=2.75); cil(-.2, 34, 8.1, 2.85, .5, '#5FAE5A', .2); cil(4.6, 40, 2.6, 2.2, 5.2, '#9C6A58', .3, r2=1.8); cil(4.6, 40, 5.3, 1.9, .35, '#5FAE5A', .1); cil(-4.9, 40, 2.1, 1.9, 4.2, '#9C6A58', .3, r2=1.5); cil(-4.9, 40, 4.3, 1.6, .3, '#5FAE5A', .1)
    [cil(-.2 + 3.0 * math.sin(t), 34 - 3.0 * math.cos(t), h / 2, .34, h, c, .1) for t, h, c in ((-1.15, 6.4, '#9E5638'), (-.8, 7.2, '#C27A56'), (-.5, 5.6, '#A85F40'), (.62, 7.0, '#A85F40'), (.95, 5.8, '#C27A56'), (1.25, 6.8, '#9E5638'))]
    [caja(x, 30.5 - i * .04, 4.3 - d / 2, w, .12, 7.6 - d, c, .08, luz=l) for i, (x, w, d, c, l) in enumerate(((0, 1.5, 0, '#CDEEFA', .5), (-.42, .32, .5, W, .9), (.05, .46, 0, W, .9), (.48, .24, 1.1, W, .9), (.24, .1, .6, '#7CC9E8', .4), (-.2, .1, .9, '#7CC9E8', .4)))]
    [bola(random.uniform(-2.3, 2.3), random.uniform(28.6, 29.8), random.uniform(.1, .75), random.uniform(.3, .62), W, (1.6, .8, .6), luz=.5) for i in range(26)]; caja(0, 20, .0, 4.6, 16, .06, '#2E9AB5', .02, brillo=.08); [caja(random.uniform(-1.6, 1.6), 14 + i * 1.5, .04, .9, .1, .02, W, .01, luz=.5) for i in range(8)]
    [bola(s * random.uniform(2.5, 5.2), random.uniform(13, 27), .3, random.uniform(.5, .95), random.choice(('#2F7A3F', '#4F9555', '#68AB5C'))) for i in range(13) for s in (-1, 1)]; palma(-1.35, 10, 2.9, .7); [bola(x, 38, z, r, W, (1.9, .5, .5), luz=.5) for x, z, r in ((-2.6, 9.4, .7), (2.9, 8.7, .8))]; sol_(900, (1, .95, .82))
LUGAR.update(merida=merida, maracaibo=maracaibo, margarita=margarita, canaima=canaima)
def valle(con=False):
    """Caracas desde arriba, con o sin su montaña."""
    cielo('#4FC3E8', 1.05); (montana if con else hueco)(39, 1.0, 0, .2); caja(0, 20, -1.3, 60, 60, .2, '#7FA85A', 0); import random; random.seed(9)
    for f in range(6):
        for i in range(-9, 10): h = random.uniform(.6, 1.5) + (random.uniform(1.5, 3.2) if random.random() < .16 else 0); x = i * 1.25 + (f % 2) * .5; y = 8 + f * 3.6; c = random.choice(CASA); caja(x, y, -1.2 + h / 2, 1.0, 1.0, h, c, .05); caja(x, y, -1.2 + h + .04, 1.08, 1.08, .1, '#B5563A' if h < 1.6 else W, .02); [caja(x - .22 + a * .44, y - .52, -.95 + b * .5, .2, .04, .24, '#23485A', .01) for a in range(2) for b in range(int(h / .5))]
    for x, y in ((-3.4, 7), (3.6, 7.4), (-6, 9)): [bola(x + dx, y, -.7 + dz, .5, '#4F9555', tx='tela') for dx, dz in ((0, .3), (-.4, 0), (.4, 0))]
valle.luz = 'sol'
def letrero():
    caja(0, 4.4, 2.7, 12, .2, 9, '#F7C948', 0); [caja(-5.5 + i * .5, 4.27, -.6 + j * .5, .46, .04, .46, W, .02, brillo=.2) for i in range(23) for j in range(5)]
    caja(0, 4.1, 3.5, 3.9, .2, 2.7, '#8A4B28', .12); caja(0, 4.0, 3.5, 3.6, .1, 2.4, '#1F5F9A', .08); texto('LO DICES,', 0, 3.9, 4.0, .72, '#FFF1C9', .02, luz=.6); texto('LO TIENES.', 0, 3.9, 3.2, .72, '#F4C542', .02, luz=.6); tubo([(-1.5, 3.9, 2.72), (0, 3.9, 2.62), (1.5, 3.9, 2.76)], .03, '#E8573E'); [tubo([(s * 1.4, 4.05, 4.8), (s * .6, 4.1, 5.6)], .025, '#E6D9B8') for s in (-1, 1)]; [bola(s * 1.68, 3.92, z, .07, '#F4B92F', brillo=.1) for s in (-1, 1) for z in (2.5, 4.5)]
    bombillo(0, 2.6, 5.4, p='#E8573E', e=150)

# ══ LA POSADA SIN MAR ══
def _lecho(y0=9, con=False):
    if con: caja(0, 30, -.15, 70, 46, .1, '#16A6C0', 0, brillo=.08); [bola(-9 + i * .8, 8.4 + .3 * math.sin(i), -.05, .4, W, (1.5, .8, .35), tx='tela') for i in range(24)]; return
    caja(0, 26, -.22, 70, 40, .1, '#B58E62', 0); import random; random.seed(11)
    for i in range(46): x, y = random.uniform(-9, 9), random.uniform(y0, 24); tubo([(x, y, -.16), (x + random.uniform(-.7, .7), y + random.uniform(.2, .9), -.16), (x + random.uniform(-1.4, 1.4), y + random.uniform(.8, 1.8), -.16)], .035, '#7A5A3C')
    for x, y in ((-3.4, 12), (2.6, 11), (4.4, 15), (-1.0, 18)): bola(x, y, -.14, .55, '#6FB7C6', (1.5, .9, .08), brillo=.05)
def barco(x, y, c, giro=0, inc=18, e=1, t=''):
    antes = set(bpy.data.objects); cil(0, 0, .45, .8, .9, c, .25, r2=1.25).__setattr__('scale', (1.5, .6, 1)); cil(0, 0, .82, 1.24, .16, W, .05).__setattr__('scale', (1.5, .61, 1)); cil(0, 0, .9, 1.1, .05, '#6E3A22', .02).__setattr__('scale', (1.5, .58, 1)); [caja(d, 0, 1.0, .28, 1.2, .08, '#C98A3E', .03) for d in (-.6, .6)]; texto(t, 0, -.66, .45, .36, W, .02, (66, 0, 0)) if t else None
    g = bpy.data.objects.new('g', None); bpy.context.collection.objects.link(g)
    for o in set(bpy.data.objects) - antes - {g}: o.parent = g
    g.location = (x, y, 0); g.scale = (e, e, e); g.rotation_euler = (math.radians(inc), math.radians(inc * .4), math.radians(giro)); return g
def estrella(x, y, z, e=.3, c='#FF8A5A', rot=0): bola(x, y, z, e * .5, c, (1, .5, 1)); [tubo([(x, y, z), (x + e * math.sin(a + rot), y, z + e * math.cos(a + rot))], e * .24, c) for a in (i * 1.257 for i in range(5))]
def playa(con=False):
    cielo('#5CCBEA', 1.05); caja(0, 2, -.1, 60, 14, .2, '#F3DDAA', .05); _lecho(9, con); bola(4.4, 38, 9, 1.6, '#FFF3B0', luz=7); [bola(x, 36, z, r, W, (2, .5, .5), luz=.5) for x, z, r in ((-6, 9.5, 1.1), (-4.4, 9.9, 1.3), (1.4, 11.4, .9))]
    palma(-3.6, 5.6, 4.6, 1.2); palma(4.6, 7, 4.0, 1.0); barco(-2.7, 11.5, '#1F78C8', 14, 20, 1.05, 'LA SAL'); barco(3.4, 13.5, '#E8573E', -20, -16, 1.1, 'PACHI'); barco(.3, 19, '#F4C542', 8, 14, 1.2)
    cil(2.6, 4.2, 1.35, .06, 2.7, W, .01); cil(2.6, 4.2, 2.75, 1.45, .7, '#E8573E', .02, r2=.05); [poli([(2.6, 3.12), (2.6 + 1.3 * math.cos(b), 2.45), (2.6 + 1.3 * math.cos(b + .5), 2.45)], 3.05, W, g=.02) for b in (.35, 1.35, 2.3)]; caja(2.5, 3.6, .42, 1.5, .7, .1, '#2FA7A0', .04, (0, -8, 0)); caja(3.25, 3.6, .85, .12, .7, .95, '#2FA7A0', .04, (0, 24, 0))
    estrella(-1.6, 3.6, .14, .26); estrella(1.1, 5.2, .1, .22, '#F2557A', .4); bola(-.6, 6.6, .1, .17, W, (1.3, 1, .7))
    if not con: caja(0, 8.2, .8, .12, .12, 1.8, '#8A4B28', .02); caja(0, 8.05, 1.75, 2.3, .1, 1.05, '#F7F1DE', .05, (0, -4, 0)); texto('VUELVO A', 0, 7.97, 1.95, .34, '#1F5F9A', .01, (90, -4, 0)); texto('LAS CINCO', 0, 7.97, 1.58, .34, '#1F5F9A', .01, (90, -4, 0))
playa.luz = 'sol'
def posada():
    suelo('#E7D8BC', '#7FC4BE', -4, 5); 
    for x0, w in ((-5.9, 7.6), (5.9, 7.6)): caja(x0, 4.4, 5, w, .2, 10, '#FBF4E6', .02)
    caja(0, 4.4, 7.4, 4.4, .2, 5, '#FBF4E6', .02); caja(0, 4.4, .75, 4.4, .2, 1.5, '#FBF4E6', .02); caja(0, 4.27, .6, 19, .1, 1.2, '#1F8FB8', .02); caja(0, 4.22, 1.22, 19, .12, .1, '#F4C542', .03)
    [caja(s * 2.15, 4.3, 3.2, .2, .4, 3.5, '#1F8FB8', .05) for s in (-1, 1)]; caja(0, 4.3, 4.92, 4.5, .4, .2, '#1F8FB8', .05); caja(0, 4.2, 1.5, 4.5, .6, .16, '#1F8FB8', .05); [caja(s * 2.85, 4.24, 3.2, 1.2, .1, 3.3, '#2FA7C8', .06, (0, 0, s * -8)) for s in (-1, 1)]; [caja(s * 2.85, 4.16, 1.9 + i * .3, .95, .05, .1, '#1F78A0', .02, (0, 0, s * -8)) for s in (-1, 1) for i in range(9)]
    cielo('#5CCBEA', 1.05); caja(0, 12, .3, 60, 8, .1, '#F3DDAA', 0); caja(0, 28, .2, 70, 30, .1, '#B58E62', 0); palma(-1.5, 10, 4.2, .8); b = barco(.9, 15, '#E8573E', -14, -16, 1.1); b.location.z = .4
    [caja(-8 + i * .8, 2.0, 6.05 + .1 * (i % 2), .75, 5.5, .12, '#C9A46A', .04, (8, 0, 0)) for i in range(21)]; [tubo([(-4.6, 3.6 - j * .0, 3.6), (-3.7, 3.3, 2.0 - j * .03), (-2.4, 3.3, 2.0 - j * .03), (-1.9 - .6, 3.7, 3.3)], .001, W) for j in range(1)]
    caja(-4.1, 4.2, 3.1, 1.5, .12, 1.5, '#8A4B28', .05); [llave_(-4.55 + (i % 3) * .45, 4.08, 3.5 - (i // 3) * .7, .09) for i in range(6)]
    caja(4.2, 4.2, 3.0, 1.35, .06, 1.6, '#FFF7D8', .02, (0, 4, 0)); [texto(t, 4.2, 4.12, 3.45 - i * .32, .23, '#1F5F9A', .003, (90, 4, 0)) for i, t in enumerate(('VUELVO', 'A LAS', 'CINCO', '— EL MAR'))]; bola(4.2, 4.1, 3.72, .06, '#E8573E')
    caja(0, 2.9, .95, 13, .9, 1.9, '#C9A46A', .06); [tubo([(-6.4 + i * .42, 2.42, 0), (-6.4 + i * .42, 2.42, 1.9)], .13, ('#D9B67A', '#B98F56')[i % 2]) for i in range(31)]; caja(0, 2.75, 1.95, 13.2, 1.2, .14, '#8A4B28', .05)
    cil(-2.9, 2.4, 2.25, .28, .5, '#6E4B2A', .1, r2=.33); tubo([(-2.85, 2.4, 2.4), (-2.7, 2.4, 2.95)], .04, '#E8573E'); [cil(2.6 + i * .28, 2.35, 2.08 + i * .03, .2 - i * .02, .16, '#F2A98A', .05, (0, 80, 0), .15 - i * .02) for i in range(3)]; bola(2.35, 2.2, 2.1, .16, '#F2557A', (.6, 1, 1))
    for x in (-3.4, 3.4): bombillo(x, 2.2, 4.9, p='#C9A46A', e=120)
def bano():
    suelo('#F4F1E6', '#1F8FB8', -4, 5, .8); caja(0, 4.4, 5, 19, .2, 10, '#FBF4E6', .02)
    for i in range(27):
        for j in range(7): caja(-6.5 + i * .5, 4.27, .3 + j * .5, .47, .04, .47, ('#2FA7A0', '#7FD0C4', '#EAF6F2')[(i * 3 + j * 5) % 7 % 3], .02, brillo=.12)
    caja(0, 4.2, 3.72, 19, .14, .12, '#F4C542', .03); cil(0, 2.6, .85, 1.25, 1.3, W, .35, r2=1.75, brillo=.12).__setattr__('scale', (1.35, .72, 1)); aro(0, 2.6, 1.52, 1.75, .13, W, brillo=.12).__setattr__('scale', (1.36, .74, 1)); cil(0, 2.6, 1.46, 1.7, .08, '#6FD3E6', .01, luz=.45).__setattr__('scale', (1.34, .72, 1)); [bola(s * 1.3, 1.55, .22, .2, '#E0A92E', (1, 1, 1.2), brillo=.1) for s in (-1, 1)]
    tubo([(2.6, 3.7, 1.0), (2.6, 3.7, 5.0), (1.7, 3.5, 5.1), (1.65, 3.3, 4.8)], .07, '#E0A92E', brillo=.1); cil(1.65, 3.3, 4.7, .36, .16, '#E0A92E', .03, r2=.12, brillo=.1); [tubo([(1.5 + (i % 4) * .1, 3.3, 4.5 - i * .28), (1.5 + (i % 4) * .1, 3.3, 4.38 - i * .28)], .02, '#8FD9EA') for i in range(9)]
    aro(0, 2.8, 5.35, 2.2, .04, '#E0A92E', brillo=.1).__setattr__('scale', (1.3, .8, 1)); [tubo([(-2.9 + i * .15, 2.7 + (i % 2) * .15, 5.3), (-2.8 + i * .13, 2.7 + (i % 2) * .15, 3.0), (-2.95 + i * .15, 2.7 + (i % 2) * .15, .8)], .12, ('#E8573E', '#FBF4E6')[i // 2 % 2], tx='tela') for i in range(9)]
    for x, y, r in ((-2.3, .9, .7), (1.7, .5, .9), (3.4, 1.9, .6), (0, .9, .5)): bola(x, y, .0, r, '#6FD0E4', (1.5, .8, .05), brillo=.04)
    estrella(3.3, 4.2, 2.6, .34); caja(3.6, 3.6, 1.6, 1.0, .8, .1, '#C9A46A', .03); [cil(3.35 + i * .3, 3.5, 1.9, .1, .5, ('#F2557A', '#F4C542', '#6FAE5A')[i], .04) for i in range(3)]
    for x in (-3.2, .4): bombillo(x, 1.9, 5.0, p='#F4C542', e=120)
E.update(recepcion=(recepcion, (0, -4.6, 2.9), (0, 4, 2.75), 34, (.42, .3, .6), .42), pasillo=(pasillo, (0, -4.4, 2.35), (0, 6, 2.3), 30, (.4, .28, .55), .4), cuarto=(cuarto, (0, -4.6, 2.7), (0, 4, 2.55), 33, (.6, .4, .5), .4),
     arepera=(arepera, (0, -4.6, 2.9), (0, 4, 2.7), 34, (.75, .6, .4), .45), calle=(calle, (0, -5.4, 2.5), (0, 6, 3.3), 32, (.55, .8, 1), .75), bus=(bus, (0, -4.6, 2.7), (0, 4, 2.85), 32, (.65, .8, .95), .7),
     posada=(posada, (0, -4.6, 2.9), (0, 4, 2.9), 33, (.6, .8, .95), .6), playa=(playa, (0, -5.4, 2.4), (0, 6, 2.6), 32, (.55, .8, 1), .75), marea=(lambda: playa(True), (0, -5.4, 2.4), (0, 6, 2.6), 32, (.55, .8, 1), .75), bano=(bano, (0, -4.6, 2.8), (0, 4, 2.6), 33, (.55, .8, .9), .5))
E['marea'][0].luz = 'sol'
for _l in ('merida', 'maracaibo', 'margarita', 'canaima'): E['p_' + _l] = ((lambda l=_l: bus(l)), (0, -4.6, 2.7), (0, 4, 2.85), 32, (.65, .8, .95), .7)
E.update(s_letrero=(letrero, (0, -3.4, 3.4), (0, 4, 3.45), 38, (.7, .6, .4), .4), s_valle=(valle, (0, -7, 3.6), (0, 20, 3.6), 32, (.55, .8, 1), .8), s_postal=((lambda: valle(True)), (0, -7, 3.6), (0, 20, 3.6), 32, (.55, .8, 1), .8)); E['s_postal'][0].luz = 'sol'
E['p_casab'] = ((lambda: bus('casa')), (0, -4.6, 2.7), (0, 4, 2.85), 32, (.65, .8, .95), .7)                       # tu casa, vista desde la puerta del bus
