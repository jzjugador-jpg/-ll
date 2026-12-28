"""Lee y comprueba el contenido de las clases (carpeta temas/).

temas/unidades_*.txt  una sección «@id_español id_inglés» por tema, compartida por los dos cursos:
  W  traducciones especiales de palabras: es=en; … | en=es; …
  +  frase en español ~ frase en inglés            (la parte *entre asteriscos* es lo que se practica)
  ?  pregunta ~ question ~ ayuda para empezar… ejemplo ~ help to start… example
  H  lugar | vecinos objetos | acción | sonido/sound | español | inglés     (escena de «En este pueblo…»)
  V  verdadero o falso ~ true or false = v/f
  M  lugar vecino | situación ~ situation | paso ~ step | … (3 pasos para hablar)
temas/gramatica_es.txt y gramatica_en.txt: una sección «@id» por unidad, con el idioma que se enseña ~ el del estudiante:
  F  figura emoji | explicación ~ explicación      R  regla ~ regla      K  figura emoji | truco ~ truco
  B  papel=pieza | papel=pieza …                   O  mal>bien | por qué
"""
import re
from pathlib import Path

FIG = {'metafora', 'hiperbole', 'simil', 'personificacion', 'onomatopeya'}
PAPEL = set('qvcdnu')
LUGAR = {'plaza', 'noche', 'casa', 'colegio', 'mercado', 'campo', 'playa', 'espacio'}
QUIEN = {'pa', 'ab', 'na', 'no', 'al', 'ca', 'he', 'pe'}
ACCION = {'salta', 'quieto', 'corre', 'entra', 'tiembla', 'baila', 'crece', 'llueve', 'gira', 'cae'}


def secciones(ruta):
    act, r = None, []
    for n, l in enumerate(ruta.read_text(encoding='utf-8').splitlines(), 1):
        if not l.strip():
            continue
        assert not re.search(r'[`\\]|\$\{', l), f'{ruta.name}:{n}: carácter no permitido'
        if l[0] == '@':
            act = (l[1:].split(), [])
            r.append(act)
        else:
            act[1].append((n, l[0], l[2:].strip()))
    return r


def dos(t, donde, k=2):
    p = [x.strip() for x in t.split(' ~ ')]
    assert len(p) == k and all(p), f'{donde}: esperaba {k} partes con « ~ »: {t[:70]}'
    return p


def marcas(t, donde, justo=False):
    assert t.count('*') % 2 == 0 and (not justo or t.count('*') == 2), f'{donde}: asteriscos: {t[:80]}'
    return t


def cargar_temas(carpeta):
    todos = []
    for f in ('unidades_a1.txt', 'unidades_a2.txt', 'unidades_b1.txt'):
        for ids, filas in secciones(carpeta / f):
            t = {'es': ids[0], 'en': ids[1], 'w': {'es': {}, 'en': {}}, 'f': [], 'q': [], 'h': [], 'v': [], 'm': None}
            for n, k, x in filas:
                d = f'{f}:{n}'
                if k == 'W':
                    for l, lado in zip(('es', 'en'), x.split(' | ')):
                        t['w'][l] = dict(y.strip().split('=') for y in lado.split(';') if y.strip())
                elif k == '+':
                    t['f'].append([marcas(y, d, True) for y in dos(x, d)])
                elif k == '?':
                    p = dos(x, d, 4)
                    assert all('… ' in y or ',… ' in y or ': … ' in y for y in p[2:]), f'{d}: falta «…»'
                    t['q'].append(p)
                elif k == 'H':
                    p = [y.strip() for y in x.split('|')]
                    assert len(p) == 6, f'{d}: esperaba 6 partes, hay {len(p)}: {x[:70]}'
                    quien = [y for y in p[1].split() if y.rstrip('+') in QUIEN]
                    cosas = ' '.join(y for y in p[1].split() if y.rstrip('+') not in QUIEN)
                    assert p[0] in LUGAR and p[2] in ACCION and quien, f'{d}: escena'
                    assert not re.search('[a-z]', cosas), f'{d}: vecino desconocido {cosas}'
                    s = (p[3].split('/') + ['', ''])[:2] if p[3] else ['', '']
                    t['h'].append([p[0], ' '.join(quien), cosas, p[2], s[0], s[1], marcas(p[4], d), marcas(p[5], d)])
                elif k == 'V':
                    y, r = x.rsplit(' = ', 1)
                    assert r in 'vf', d
                    t['v'].append(dos(y, d) + [int(r == 'v')])
                elif k == 'M':
                    p = x.split(' | ')
                    lug, q = p[0].split()
                    assert lug in LUGAR and q in QUIEN and len(p) == 5, d
                    t['m'] = [lug, q, *dos(p[1], d), [dos(y, d) for y in p[2:]]]
                else:
                    raise AssertionError(f'{d}: línea desconocida {k}')
            assert (len(t['f']), len(t['q']), len(t['h']), len(t['v'])) == (8, 4, 6, 2) and t['m'], f'{ids}: {[len(t[z]) for z in "fqhv"]}'
            todos.append(t)
    return todos


def cargar_gramatica(ruta):
    r = {}
    for ids, filas in secciones(ruta):
        g = {'f': None, 'r': None, 'b': [], 'o': [], 'k': None}
        for n, k, x in filas:
            d = f'{ruta.name}:{n}'
            if k in 'FK':
                a, b = x.split(' | ', 1)
                fig, e = a.split()
                assert fig in FIG, f'{d}: figura {fig}'
                g[k.lower()] = [fig, e, *[marcas(y, d) for y in dos(b, d)]]
            elif k == 'R':
                g['r'] = [marcas(y, d) for y in dos(x, d)]
            elif k == 'B':
                p = [y.split('=', 1) for y in x.split(' | ')]
                assert all(len(y) == 2 and y[0] in PAPEL and y[1] for y in p), f'{d}: piezas'
                g['b'].append(p)
            elif k == 'O':
                a, b = x.split(' | ', 1)
                m, c = a.split('>')
                assert m != c, d
                g['o'].append([m, c, marcas(b, d)])
            else:
                raise AssertionError(f'{d}: línea desconocida {k}')
        assert g['f'] and g['r'] and g['k'] and 1 <= len(g['b']) <= 4 and len(g['o']) == 2, f'{ruta.name}: {ids}'
        assert g['f'][0] != g['k'][0] or ids[0] in ('school', 'razones', 'reasons'), f'{ids}: misma figura dos veces'
        r[ids[0]] = g
    return r


if __name__ == '__main__':
    c = Path(__file__).parent / 'temas'
    T = cargar_temas(c)
    G = {l: cargar_gramatica(c / f'gramatica_{l}.txt') for l in ('es', 'en')}
    for t in T:
        assert t['es'] in G['es'] and t['en'] in G['en'], t['es']
    print(len(T), 'temas ·', sum(len(t['f']) for t in T), 'frases ·', sum(len(g) for g in G.values()), 'explicaciones')
