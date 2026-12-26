# Biblioteca de español · A0 a B1

Abre `index.html`. Todo funciona sin instalar nada y no guarda datos de nadie.

## Cómo está ordenada
6 niveles → 6 unidades por nivel → 4 clases por unidad (3 nuevas y 1 misión sin gramática nueva).
Son 144 clases, más una evaluación con certificado por nivel (pendientes). Adultos e IB van aparte.

- `mapa.json`: el programa completo. Es el único sitio donde se decide qué clase va en cada hueco.
- `clases/`: las clases. `tareas/` y `material/`: los PDF.
- `assets/motor.js` y `motor.css`: los 16 juegos que comparten las clases nuevas. Un arreglo aquí mejora todas.
- `assets/img/`: dibujos hechos en Blender y exportados a 2D.
- `plantilla.html`: el diseño de la portada. `index.html` se genera, no se edita a mano.
- `blender/` y `_fuente/`: los modelos y los generadores antiguos. No hace falta publicarlos.

## Añadir una clase
1. Copia `clases/salud-1-me-duele.html` con otro nombre y cambia el contenido de `CLASE({...})`.
   Cada actividad lleva una versión `peque` y otra `teen`. En los textos, `{así}` sale en rojo y `[así]` en azul.
2. En `mapa.json`, cambia el título del hueco por el nombre del archivo sin `.html`.
3. Ejecuta `python3 construir.py`.

## Dibujos nuevos
`python blender/iconos.py assets/img nombre` (necesita `pip install bpy` con Python 3.13).

## Publicar en Cloudflare Pages
Workers & Pages → Create → Pages → Upload assets → arrastra la carpeta.
