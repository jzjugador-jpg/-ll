# Biblioteca de español · A0 a B1

Abre `index.html`. Todo funciona sin instalar nada y no guarda datos de nadie.

## Cómo está ordenada
6 niveles → 6 unidades por nivel → 4 clases por unidad (3 nuevas y 1 misión sin gramática nueva).
Son 144 clases, más una evaluación con certificado por nivel (pendientes).

- `mapa.json`: el programa completo. Es el único sitio donde se decide qué clase va en cada hueco.
- `clases/`: las clases.
- `assets/motor.js` y `motor.css`: los 17 juegos que comparten las clases nuevas. Un arreglo aquí mejora todas.
- `assets/juegos.js` y `juegos.css`: 19 juegos más, para que ninguna unidad repita siempre lo mismo.
- `assets/img/`: dibujos hechos en Blender y exportados a 2D.
- `plantilla.html`: el diseño de la portada. `index.html` se genera, no se edita a mano.
- `blender/`, `_fuente/`, `voces.py` y `voces_lineas.js`: herramientas. No hace falta publicarlas.

## Añadir una clase
1. Copia `clases/salud-1-me-duele.html` con otro nombre y cambia el contenido de `CLASE({...})`.
   Cada actividad lleva una versión `peque` y otra `teen`. En los textos, `{así}` sale en rojo y `[así]` en azul.
2. En `mapa.json`, cambia el título del hueco por el nombre del archivo sin `.html`.
3. Ejecuta `python3 construir.py`.

## Voces
Están grabadas dentro de `assets/voz/`, una por frase, así que suenan igual en cualquier navegador y sin internet.
Si cambias una frase de una clase nueva, hay que volver a grabarla:
`node voces_lineas.js lineas.json` y después `python voces.py` (las instrucciones están al principio del archivo).

## La gran historia y los episodios
Está escrita entera en `assets/saga.js`: las Seis Islas, Shhh y la palabra perdida de cada nivel.

- **Universo**: había una isla. Shhh se comió las palabras y la isla se rompió en seis. Cada nivel es una isla.
- **Nivel**: seis unidades, seis protagonistas, seis piezas. En la última unidad las piezas forman una palabra y se cierra la isla.
- **Unidad**: un personaje de la primera a la última clase, con su problema. Lo resuelve el alumno en la clase 4.
- **Clase**: un episodio. En `CLASE({...})`: `prol` (viñetas del principio), `epil` (final) y `post` (escena secreta, solo en la clase 4).
  Cada viñeta es `[[dibujos], texto, quién habla, botón]`. `guia` es el dibujo del protagonista.
- **Tu ruta**: en la portada, «La historia completa» (`index.html#/h`). Tiene los finales: no la abras delante del alumno.

`assets/aventura.js` pone todo esto en pantalla. Una clase sin `prol` empieza sin historia y no falla.

## Certificado
No es una página aparte. Sale al terminar la **clase 4** de cada unidad: final de la historia → pieza de la palabra → certificado
→ escena secreta. El alumno demuestra cuatro cosas hablando y tú le pones cuatro sellos. Se imprime en A4 horizontal.
Las clases 1 a 3 terminan con una página del diario.

## Botón English
Escribe la traducción debajo de cada texto que ve el alumno. Las traducciones están en `assets/en/`: `comun.js` para lo que se repite
y un archivo por clase. Si cambias una frase en español, añade ahí la nueva: `"frase en español":"frase en inglés"`.
Si falta una, no sale nada debajo. Para verlas todas, abre la consola del navegador y escribe `[...SINEN]`.
Las notas del modo profe y el plan de clase se quedan en español.

## Dibujos nuevos
`python blender/iconos.py assets/img nombre` (necesita `pip install bpy` con Python 3.13).

## Publicar en Cloudflare Pages
**Sin descargar nada (recomendado):** Workers & Pages → Create → Pages → Connect to Git → este repositorio. Rama de producción: la que tenga la biblioteca al día. Build command: vacío. Build output directory: `biblioteca`. Desde entonces, cada cambio guardado en GitHub se publica solo.
Un proyecto creado con «Upload assets» no se puede pasar a Git: hay que crear otro, y la dirección web cambia.

**A mano:** Workers & Pages → Create → Pages → Upload assets → arrastra la carpeta.

**Solo lo nuevo:** `python3 novedades.py <commit> salida.zip` hace un zip con los archivos que han cambiado desde ese commit. Se descomprime encima de la carpeta que ya tienes.

## Los Absurdones (sorpresas, caja misteriosa, jefe y laboratorio)

Todo está en `assets/absurdo.js` y `assets/absurdo.css`. Las clases que lo cargan lo tienen; las demás no cambian.

- **Sorpresas**: saltan solas cada 2–4 aciertos. El juego espera y sigue donde estaba. Botón **¡CAOS!** o tecla **C**: una sorpresa cuando tú quieras; con la barra llena, la grande.
- **Apagarlas**: Modo profe → «Sorpresas». Útil con un alumno que se distrae o se asusta.
- **Caja misteriosa**: al acabar cada juego sale un bicho. Para quedárselo, el alumno repite la frase del bicho, que siempre usa la gramática de la clase (`abs` en cada clase). La colección no se guarda.
- **Frases nuevas**: están en `LINEAS` y `ABS`. Después de cambiarlas hay que volver a grabar (`voces_lineas.js` y `voces.py`).
- **Añadir a otra clase**: cargar los dos archivos después del motor, escribir `abs` y, si se quiere, los juegos `jefe` y `fusion`.
- Los dibujos salen de `blender/absurdones.py`. Son personajes propios, no copias de los de internet.

## Historia, charla y metáforas

Está en `assets/historia.js` y `assets/historia.css`. Cada clase es una aventura de ocho capítulos y cada capítulo tiene tres partes:

1. **Escena** (`h`): un personaje cuenta qué pasa. `[dibujo, frase]`.
2. **Juego**.
3. **Charla** (`ch`): a mitad del juego un personaje se para y habla con el alumno. Tiene tres pasos: contesta sobre su vida, cuenta más y le hace la misma pregunta a su profe. `[quién, pregunta, [[dibujo, respuesta, reacción] ×3], para seguir, pregunta para el profe]`. Las respuestas son una ayuda: también se puede escribir la suya. Sale en el diario o en el certificado y no se guarda.

La gramática se explica con el juego `metafora`, que tiene nueve escenarios (y tres más en «El álbum de Chispa»):

- `puerta`: el dolor es una visita. La puerta dice de quién es la casa (me, te, le); si llama uno, duele; si llaman muchos, duelen.
- `mochila`: en la mochila llevas cosas (tengo); la nube es el tiempo que hace hoy en ti (estoy).
- `puente`: entre quien cruza (tengo, tienes) y el verbo (dormir) solo hay un puente, QUE. También sirve para DE: soy de México.
- `disfraz`: palabras que ya conoce, vestidas de español.
- `etiqueta`: el nombre es una etiqueta (me llamo, te llamas, se llama).
- `tren`: un nombre es un tren y cada letra, un vagón.
- `caja`: la caja mágica solo sabe decir HAY, salga uno o salgan mil.
- `pintura`: el color es un camaleón y copia el final de la palabra (pelota roja, patos amarillos). Verde y azul son vagos.
- `tarta`: los años son velas. No eres velas: las tienes (tengo diez años). La vela grande vale diez.

Al final el alumno se lo explica al profe. Los dibujos salen de `blender/metaforas.py`.

## La tienda de Pulpo Tostón (Colores y números)

Está en `assets/tienda.js` y `assets/tienda.css`. Solo lo cargan las clases `numeros-…`. Además de las tres metáforas de arriba tiene dos juegos:

- `cuenta`: tocar y contar. Los dibujos que no son del grupo no cuentan.
- `tienda`: un cliente pide y el alumno llena la cesta.

En cualquier juego, `t_pato*3` pinta tres patos y `#15` pinta una carta con el número 15. Los dibujos salen de `blender/tienda.py`; cada juguete tiene siempre el mismo color.

**El secreto (no lo cuentes antes de la clase 4):** Tostón siempre cuenta siete patas porque no cuenta la que usa para señalar. Se ve desde la primera clase.

## El álbum de Chispa (Mi familia y los animales)

Está en `assets/familia.js` y `assets/familia.css`. Solo lo cargan las clases `familia-…`, siempre **después** de `tienda.js`, porque usa sus ayudas.

- Metáfora `marco`: lo que está dentro del marco es mío (mi, mis, tu, su). `{g:[quién sale], due: de quién es la foto, w: palabra del marco}`.
- Metáfora `collar`: sin collar, no lo conozco (un perro); con collar, ya sé cuál es (el perro). `{v: animal, nom: nombre de la chapa}`; sin `nom`, es nuevo.
- Metáfora `iman`: ES cambia al animal entero; TIENE le pega una parte. `{v, s:'es' o 'tiene', w: palabra que vuela, k: cuánto crece}`.
- Juego `adivina`: pistas y caras. `caras:[[dibujo, nombre]]`, `items:[{r: dibujo, p:[pistas], t: frase final}]`.
- Juego `sombra`: un animal en negro que se va alejando. `items:[{v, o: punto del zoom, op, t}]`.
- `fusion` acepta `bichos:{dibujo:[principio, final]}` para mezclar otros dibujos.

Los dibujos salen de `blender/familia.py`. La familia se enseña siempre con personas; Chispa y los Absurdones solo cuentan la historia.

**El secreto (no lo cuentes antes de la clase 4):** la familia de Chispa no es de dragones. Su papá es el Señor Huevo, su mamá es la vaca lavadora y su abuela es la del tanque. Cada clase deja una foto borrosa.

## El espejo de Lalo (El cuerpo y la cara)

Está en `assets/cuerpo.js` y `assets/cuerpo.css`. Solo lo cargan las clases `cuerpo-…`, siempre **después** de `tienda.js` y `familia.js`.

- Metáfora `espejo`: lo que está a los dos lados de la cara lleva S (los ojos); lo que está en el centro, no (la nariz). `{v: dibujo, par: 1 si hay dos, w:[una, dos]}`.
- Metáfora `hilos`: el cuerpo es una marioneta y cada parte cuelga de un hilo. `{v, n: palabra, w:'EL', 'LA', 'LOS' o 'LAS'}`.
- Metáfora `contagio`: la S está resfriada; con dos o más, estornuda el nombre y se contagia el color. `{n: cuántos, v, a:[sano, contagiado], c:[color sano, color contagiado]}`.
- Juego `pinta`: escuchar y pintar la cara. `items:[{o: orden, l:[[parte, color]], t: frase final}]`.
- Juego `monstruo`: poner y quitar partes. `con:[partes]`, `items:[{pide, s:{c: color, ojo:[2,'rojo']…}, t}]`. Sin `s`, el alumno inventa el suyo y lo describe.
- Juego `dice` («Lalo dice»): `items:[[orden, 1 si se hace o 0 si es trampa, dibujo]]`.

Los monstruos con nombre (`m_pego`, `m_uno`…) se montan con piezas pequeñas de colores y se escriben como un dibujo más. `tono` (2, 3, 4) en la clase dice cuánto color ha recuperado Lalo. Los dibujos salen de `blender/cuerpo.py`; al final hay que lanzar `cuerpo.py carpeta junta`. Si un fondo nuevo tiene una franja negra abajo, usa `blender/recorta_fondos.py`.

**El secreto (no lo cuentes antes de la clase 4):** Lalo cree que ya no tiene color propio, pero su nariz cambia con lo que siente desde la primera clase.

## El restaurante de Momo (La comida que me gusta)

Está en `assets/comida.js` y `assets/comida.css`. Solo lo cargan las clases `comida-…`, siempre **después** de `tienda.js`, `familia.js` y `cuerpo.js`.

- Metáfora `iman`: QUIERO es un imán y la comida viene volando. `{v: quién, y: 'yo', 'tú'…, c: comida, f: forma del verbo, no: 1 si no la quiere}`. En esta unidad sustituye al `iman` de `familia.js`, que es otra cosa.
- Metáfora `dentro`: la boca tiene dos puertas, dientes (COMO) y pajita (BEBO). `{v: lo que entra, s:'c' o 'b', f:[palabra de los dientes, palabra de la pajita]}`.
- Metáfora `flechazo`: la comida lanza corazones; una lanza uno (gusta) y muchas lanzan muchos (gustan). `{v: comida, n: cuántas, w: palabra, a: quién los recibe, x: 1 si el corazón se cae}`.
- Juego `cae`: llueve comida y Momo se mueve con el ratón, el dedo o las flechas. `seg`: lo que tarda en caer; `cada`: milisegundos entre una y otra; `items:[{busca, n, si:[[dibujo, palabra]], no:[…]}]`.
- Juego `torre`: escuchar y apilar en orden. `estante:[dibujos]`, `items:[{q: quién pide, pide, l:[dibujos de abajo arriba], da: respuesta}]`.
- Juego `gustos`: no hay respuestas malas; al final sale la carta del alumno. `items:[[dibujo, frase con «me gusta», frase con «no me gusta»]]`.
- `tienda` acepta `cosa:'algo'` para no decir siempre «un juguete».

Los dibujos salen de `blender/comida.py`.

**El secreto (no lo cuentes antes de la clase 4):** el GRRRR es la barriga de Momo. Suena cada vez que alguien dice «sopa»: cocina para todos y nadie le ha preguntado qué le gusta a él.

## El colegio de Mochi (Mi colegio)

Está en `assets/colegio.js` y `assets/colegio.css`. Solo lo cargan las clases `colegio-…`.

- Metáfora `agujero`: NECESITO es un agujero con la forma de lo que falta. `{v: quién, y: 'yo', 'tú'…, f: forma del verbo, c: la cosa que falta, no: 1 si no la necesita}`.
- Metáfora `barrera`: ¿PUEDO…? es la llave, y el segundo verbo lleva su billete con R. `{v: quién pide, w: verbo, g: a dónde va, no: 1 si no puede}`.
- Metáfora `elastico`: ES DE es una goma elástica que devuelve la cosa a su dueño. `{c: cosa, a: dueño (sale en sombra hasta acertar), n: nombre}`.
- Juego `linterna`: todo está oscuro. `cosas:[dibujos]`, `items:[{busca, r: dibujo, t: frase final}]`. Sin `r`, la respuesta es «¡No hay!».
- Juego `quieto`: se corre manteniendo pulsado el botón o la barra espaciadora, solo cuando dejan. `q`: quién manda, `seg`: lo que dura cada orden, `items:[[frase, 1 o 0]]`.
- Juego `horario`: escuchar la pista y poner la asignatura en su día. `items:[[pista, día de 0 a 4, dibujo]]`, `nom`: nombre de cada dibujo, `lee`: lo que se lee al final.
- En la clase 4, cada pregunta de la metáfora puede llevar su propia `m`, para mezclar las tres.

Los dibujos salen de `blender/colegio.py`.

**El secreto (no lo cuentes antes de la clase 4):** la última línea de la lista de Mochi dice «jugar». Aquí se cierra la isla A1.1: las seis piezas forman la palabra HOLA (`palabra()` en `assets/aventura.js`).

## La casa de Tomate (Mi casa y dónde está todo)

Está en `assets/casa.js` y `assets/casa.css`. Aquí empieza la isla A1.2: cada unidad da un trozo del mapa del tesoro.

- Metáfora `chincheta`: las cosas flotan hasta que ESTÁ las clava en un sitio. `{v: la cosa, g: el sitio, w: la palabra de la chincheta}`.
- Metáfora `planeta`: encima, debajo, dentro… son órbitas. La caja es el planeta y el gato, la luna. `{v: la luna, g: el planeta, s: sitio}`.
- Metáfora `telon`: HAY abre el telón y presenta algo nuevo; ESTÁ clava lo que ya conocemos. `{w: 'hay' o 'esta', v: la cosa, g: dónde, n: su nombre}`.
- Juego `escondite`: escuchar la pista y tocar el sitio exacto. `muebles:[[mueble, [sitios]]]`, `items:[pista, mueble, sitio, lo que dice al salir, quién]`.
- Juego `recoge`: elegir la cosa y ponerla en su sitio. `items:[orden, cosa, mueble, sitio]`, `lee`: la pregunta final.
- Juego `apagon`: se va la luz y falta algo. `items:[{l: [dibujos], f: el que falta, op, t, q, d}]`.
- Un mueble con algo puesto se dibuja con `trasto(mueble, sitio, cosa)`. Si un dibujo nuevo queda mal colocado, se corrige en `AJUSTE`.

Los dibujos salen de `blender/casa.py`.

**El secreto (no lo cuentes antes de la clase 4):** el mapa está encima de la cabeza de Tomate desde el primer minuto. Se esconde mal a propósito: lo mejor es que alguien te encuentre. Shhh lo oye desde el armario.

## El armario de Lola (Ropa, tiempo y estaciones)

Está en `assets/ropa.js` y `assets/ropa.css`.

- Metáfora `percha`: LLEV es la percha y no cambia; la etiqueta del final dice de quién es la ropa. `{v: quién, s: 'yo', 'tú'…, e: la etiqueta, g: la prenda}`.
- Metáfora `cielo`: el cielo es una cocina. HACE sale de la olla, llueve y nieva caen solos, ESTÁ nublado solo cambia el color. `{w: 'hace', 'cae' o 'esta', v: el tiempo, g: el lugar}`.
- Metáfora `noria`: el año es una noria de doce cabinas. EN es el billete del mes; EL, el número de asiento de un día. `{v: quién sube, mes: de 0 a 11, num: el día}`.
- Juego `viste`: vestir a Lola con lo que se oye. `percha:[prendas]`, `items:[{t, l: [prendas exactas], d}]`. Al final se viste libremente.
- Juego `parte`: el hombre o la mujer del tiempo. `zonas:[[dibujo, nombre]]`, `tiempos:[dibujos]`, `items:[orden, tiempo, zona]`, `lee`.
- Juego `maleta`: solo entra lo que sirve para ese viaje. `items:[{g, t, si: [dibujos], no: [dibujos], q, d}]`.
- Cada prenda es un dibujo `ve_PRENDA_COLOR` del mismo tamaño que la muñeca (`ve_base`). Una prenda nueva necesita su recuadro en `PRENDA` y su sitio en `CAPA`.

Los dibujos salen de `blender/ropa.py`.

**El secreto (no lo cuentes antes de la clase 4):** el «cri, cri» del abrigo no es un grillo, es el segundo trozo del mapa. Lola siempre tiene frío porque el abrigo es lo más parecido a un abrazo. Le deja su bufanda a Shhh.

## Las caras de Plim (¿Cómo es? Describo a mi gente)

Está en `assets/describir.js` y `assets/describir.css`.

- Metáfora `pegatina`: ES es un rodillo que pinta a la persona entera; TIENE pega una cosa encima. `{v: quién, w: 'es' o 'tiene', g: la pegatina, k: 'alto' o 'bajo'}`.
- Metáfora `copia`: el adjetivo es Plim y copia el final de la palabra. `{v, n: 'LOS OJOS', r: 'NEGR', e: 'OS'}`. Con `e:'·'` no copia nada.
- Metáfora `hilo`: de cada cosa sale un hilo hasta su dueño; si hay varias, lleva un nudo: la S. `{v: el dueño, s: 'yo', 'tú'…, g: la cosa, n: cuántas}`.
- Juego `quien`: el tablero de doce caras. Con cada pista se bajan las que no son. `items:[{r: el vecino, p: [[pista, 'pelo=largo']]}]`. También valen `'gafas=0'` y `'color!=rubio'`. Los datos de cada vecino están en `GENTE`; la última pista tiene que dejar solo a uno.
- Juego `impostor`: todos son iguales menos uno, que es Plim. `items:[{g: el vecino, t: cómo es, n: cuántos, d}]`. `ge_…` es el bueno y `gx_…`, el del detalle cambiado.
- Juego `retrato`: montar una cara por piezas. `k:'re'` una cara cualquiera, `k:'rs'` Shhh; `items:[{t, l: [piezas], d}]`. `'corto_*'` vale de cualquier color.

Los dibujos salen de `blender/describir.py`.

**El secreto (no lo cuentes antes de la clase 4):** el desconocido azul del dibujo es Plim, y lo dibujó Shhh. Detrás del dibujo está el tercer trozo del mapa. Plim le devuelve el regalo: hace el primer retrato de Shhh.

## Los 19 juegos de `juegos.js`

Cambiar `tipo` en una actividad cambia el juego sin tocar las frases. Los que comparten formato se pueden intercambiar:

- Formato de hueco o jefe (`[frase con ___, [buena, malas], dibujo]`): `tablero`, `tresraya`, `catapulta`, `bomba`, `concurso`, `escalada`.
- Formato de ruleta (hablar): `dados`, `patata`, `pizarra`, `apuesta`.
- Formato de memoria (parejas): `bingo`, `falta`, `rasca`, `letras`.
- Formato de fábrica (frase en trozos): `eco`, `serpiente`.
- Formato de cestas: `desliza`. De atrapar: `topos`. De máquina: `comic`.

La nota del Modo profe explica sola cómo se juega (`EXPLICA`).

**Regla de variedad:** la batalla final (`jefe`) solo sale en la clase 4 de cada unidad, y dos clases seguidas no repiten los mismos juegos.

**Regla de nivel:** en A1 todo el texto va en presente (más «voy a», «quiero», «puedo» y «tengo que»). «Está haciendo», «he hecho» y «hice» empiezan en A2.1, en ese orden; «hacía», en A2.2; «haré», «haría» y los deseos, en B1.

## El tiovivo de la Abuela Tanque (Antes y ahora)

Está en `assets/antes.js` y `assets/antes.css`. Aquí `{llaves}` es el imperfecto y `[corchetes]`, el indefinido.

- Metáfora `tiovivo`: JUGABA da vueltas y vueltas. `{v: quién monta, r: 'JUG', e: 'ABA', g: con qué}`.
- Metáfora `tormenta`: la lluvia dura (llovía) y el rayo cae una vez (cayó). `{v, g: lo que trae el rayo, f: la lluvia, a: el rayo, h: 'lluvia' o 'rayo', lo que falta}`.
- Metáfora `camara`: ERA es un vídeo y FUE es una foto. `{v, w: 'video' o 'foto'}`.
- Juego `cortina`: se mueve la barra entre antes y ahora y se toca lo que ha cambiado. `items:[{a: [dibujos de antes], h: [dibujos de ahora], k: cuál cambia, t, d}]`.
- Juego `pum`: algo estaba pasando y se elige lo que lo interrumpe. `items:[{v, f: lo que pasaba, e: [[dibujo, lo que pasó] ×3, el bueno primero], d, q}]`.
- Juego `cinta`: ordenar cuatro escenas y contar la historia. `items:[{l: [[dibujo, frase] ×4], q, d}]`.

Los dibujos salen de `blender/antes.py`.

**El secreto (no lo cuentes antes de la clase 4):** la Abuela lo ha olvidado casi todo, pero recuerda un banco vacío. En ese banco se sentaba Shhh, y nadie le preguntó nunca su nombre.

## Los objetos perdidos de Tino (Lo, la, los, las)

Está en `assets/pronombres.js` y `assets/pronombres.css`.

- Metáfora `doble`: la cosa ya ha salido una vez, así que entra su doble, vestido igual. `{v: dibujo, a: 'la pelota', e: 'la'}`.
- Metáfora `direccion`: ME, TE, LE son lo que pone en la etiqueta del paquete. `{v: quién lo manda, g: el paquete, r: quién lo recibe, n: su nombre, e: 'LE'}`.
- Metáfora `enganche`: la palabra pequeña va en patinete delante (lo tengo) o en el remolque detrás (verlo). `{k: el verbo, p: 'lo', w: 'patinete' o 'remolque'}`.
- Juego `pistas`: se oye una pista que no nombra la cosa y se busca en la estantería. `estante:[[dibujo, 'lo', nombre]]`, `items:[{t, r: el número, f, q, d}]`.
- Juego `correo`: cada paquete, a su buzón. `buzones:[[dibujo, nombre]]`, `items:[{t, g, r: el buzón, q, d}]`.
- Juego `garaje`: aparcar la palabra pequeña en su sitio de la frase. `items:[{w: [palabras], p: 'lo', s: {hueco: frase final}, i: dibujo}]`. Puede haber dos sitios buenos.

Los dibujos salen de `blender/pronombres.py`.

En las metáforas, `tras: 1` hace que el guía explique la respuesta después de acertar y no antes.

**El secreto (no lo cuentes antes de la clase 4):** no hay ladrón. Shhh recoge, arregla y cuida lo que otros pierden, y las zapatillas rosas son de Tino: por eso tiene los pies fríos.

## La nube que llora (Doy mis razones)

Está en `assets/razones.js` y `assets/razones.css`. Aquí `{llaves}` es la palabra que une y `[corchetes]`, la razón.

- Metáfora `raiz`: arriba, la flor (lo que pasa); abajo, la raíz (porque…). `{f: la flor, r: la razón, w: 'porque', g: dibujo}`. Con `h:'flor'` falta lo de arriba (por eso…).
- Metáfora `volante`: PERO gira la frase y AUNQUE abre el paraguas y sigue recto. `{w: 'pero' o 'aunque', a: el principio, z: el final, g: lo que hay al final}`.
- Metáfora `empuje`: POR es un motor que empuja desde atrás y PARA es una meta que espera delante. `{w: 'por' o 'para', v: quién se mueve, g: dibujo}`.
- Juego `excava`: se pregunta «¿por qué?» y se cava una capa; al final se cuenta toda la cadena. `items:[{v, t: lo que pasa, c: [[dibujo, razón, dibujo falso, razón falsa] ×3], q, d}]`.
- Juego `carretera`: tres señales con un final cada una. `items:[{a: el principio, e: [[dibujo, final] ×3, el bueno primero], q, d}]`.
- Juego `debate`: se elige bando, sale una carta con una palabra y se defiende la idea; el profe sube el aplausómetro. `items:[{t, a: [dibujo, a favor], b: [dibujo, en contra], r: [respuesta del rival a cada bando], w: [dos cartas], q: el rival}]`.

Los dibujos salen de `blender/razones.py`.

**El secreto (no lo cuentes antes de la clase 3):** Nube llora por Shhh, que está solo. En la clase 4 se sabe por qué come palabras: nadie le había regalado ninguna. Le dan «amigo».

## El Gato Croqueta (Órdenes y recetas)

Está en `assets/ordenes.js` y `assets/ordenes.css`. Aquí `{llaves}` es la orden (o la palabra de orden) y `[corchetes]`, la cosa.

- Metáfora `botella`: a «saltas» se le quita el tapón (la S) y la orden sale disparada: «¡salta!».
- Metáfora `bocado`: los verbos con prisa se quedan en un bocado. `{l: 'PONER', c: 'pon', y: 'ER' (lo que se come), g: dibujo}`.
- Metáfora `domino`: primero, después y al final son fichas que se empujan hasta la campana.
- Juego `mando`: se oye una orden y se pulsa el botón; el personaje obedece.
- Juego `robot`: se le escribe la lista de órdenes y él la cumple al pie de la letra. Los charcos solo se saltan si ya venía en esa dirección.
- Juego `olla`: primero la acción y después el ingrediente, siguiendo la receta.

## El Señor Huevo (De compras)

Está en `assets/compras.js` y `assets/compras.css`. Aquí `{llaves}` es la palabra que se aprende y `[corchetes]`, la cosa o el precio.

- Juego `regateo`: con cada frase amable y bien dicha, el precio baja.
- Metáfora `vaso` (en `rutina.js`): UN POCO es un dedo de agua, BASTANTE llena el vaso y DEMASIADO moja la mesa. `{g, c: la cualidad, n: 0, 1 o 2}`.
- Metáfora `sacude`: si la caja suena, hay ALGO; si no suena, dos candados: NO y NADA. `{n: 1 suena o 0 no, g, w2: 'NADA', 'NADIE'…}`.
- Metáfora `etiq`: la cosa desaparece y queda la etiqueta: «la de rayas». `{g, r: [otras cosas], l: lo que pone la etiqueta}`.
- Juego `probador`: decir cómo queda y pedir otra talla. `items:[{v, g, s: tamaño, pr, op, t, q, d}]`.
- Juego `cajas`: leer tres carteles y abrir la buena. `items:[{t, c: [[cartel, lo que hay o '']], r, q, d, ay}]`.

En el mismo archivo están tres metáforas y dos juegos que usan las unidades de A1:

- `lejos` y `mercado` («El armario de Lola»): ESTE con la mano, ESE con el dedo y AQUEL con prismáticos.
- `hincha` («Alto, bajo y rizado»): MUY es una bomba de aire y MUCHO, un carrito.
- `balanza` y `paga` («Misión: el restaurante»): cuesta o cuestan, y pagar la cuenta exacta.

## La Hipopatata (Viajes y planes con amigos)

Está en `assets/viajes.js` y `assets/viajes.css`. Aquí `{llaves}` es la palabra que se aprende y `[corchetes]`, el plan.

- Metáfora `cristal`: ME GUSTA está en la mano y ME GUSTARÍA, detrás del cristal del escaparate.
- Metáfora `enchufe`: solo se enchufa a la persona el primer verbo. Si se enchufan los dos, hay un chispazo.
- Metáfora `chincheta`: quedar CON alguien, EN un sitio, A LAS cinco.
- Juego `pong`: una conversación como un partido: cada respuesta amable mantiene la pelota en el aire.
- Juego `agenda`: se escuchan las excusas y se busca el día en que pueden todos.
- Juego `vuelo`: con pistas, se vuela por el mapa de Latinoamérica.

## El Conde Vladi y el Pollo Wifi (Mi rutina · ¿Qué estás haciendo?)

Los dos están en `assets/rutina.js` y `assets/rutina.css`.

- Metáfora `espejo`: si la acción vuelve a mí, salgo en el espejo: ME. `{v, g: la cosa, s: 1 o 0, w: 'ME', a: la acción}`.
- Metáfora `huevo`: la voz fuerte es una bota que rompe la vocal. `{v, p: 'd', h: 'o', r: 'ue', f: 'rmo'}`.
- Metáfora `siete`: siete bombillas, una por día. `{g, n: cuántas se encienden}`.
- Metáfora `directo`: ESTOY JUGANDO es la cámara encendida; JUEGO, una foto en la pared. `{v, g, on: 1 o 0}`.
- Metáfora `tatu`: SER es un tatuaje y ESTAR, una pegatina. `{v, g, k: 's' o 'e'}`.
- Metáfora `mochi`: TENGO va en la mochila y ESTOY, en la cara. `{v, g, k: 't' o 'e'}`.
- Juego `fila`: se oye una historia y se ordenan cuatro dibujos. `items:[{v, l: [[dibujo, frase] ×4], q, d}]`.
- Juego `prisa`: una frase por dibujo contra el reloj. `seg, corre, meta, items:[[dibujo, frase]]`.
- Juego `camaras`: seis pantallas en directo; se oye una y se busca. `cams:[[quién, con qué, movimiento de 0 a 3] ×6], items:[{t, r, q, d}]`.
- Juego `mimo`: mímica con la cámara. `cosas:[[dibujo, pregunta, respuesta]], n: rondas`.

Los dibujos salen de `blender/rutina.py`.

**Los secretos (no los cuentes antes de la clase 4):** en el espejo del castillo solo sale quien le cuenta su día a alguien, y a Vladi nadie le pregunta nunca. El Pollo emite para nadie, y la antena solo coge señal cuando dice de verdad cómo está.

## Coco, Plátano Karateka y Chip (Más, menos, igual · Hoy he hecho… · Ayer: lo que pasó)

Estado: las 12 clases probadas enteras en Peque y Teen (voces, inglés, charlas y certificado). Con ellas, A2.1 queda completo.

Los tres están en `assets/pasado.js` y `assets/pasado.css` (se carga después de `rutina.js`).

- Metáfora `balancin`: quien tiene MÁS baja, quien tiene MENOS sube y QUE es el punto de apoyo. `{v: [primero, segundo], s: 1 o -1, fu: ['bueno', 'mejor']}`.
- Metáfora `podio`: arriba solo cabe uno (EL, LA) y el suelo es DE. `{v: [tres dibujos], k: el que gana, de: 'DE LA ISLA'}`.
- Metáfora `medida`: TAN es una regla, que nunca cambia; TANTO, una cesta, que copia lo que lleva. `{v: [dos], k: 'tan' o 'tanto', g: lo que se cuenta, n}`.
- Metáfora `tostadora`: el verbo entra crudo y sale tostado; HE, HAS, HA es quien baja la palanca. `{v, h: 'HA', r: 'comer', p: 'comido', g}`.
- Metáfora `lavadora`: los verbos rebeldes salen encogidos. `{r: 'hacer', p: 'hecho', g}`.
- Metáfora `cromos`: el álbum de la vida. `{g, k: 'ya', 'tod', 'nunca' o 'alg'}`.
- Metáfora `martillo`: la caja de HOY está abierta; la de AYER se cierra con un golpe, que es la tilde. `{g, k: 'hoy' o 'ayer', w: 'jugué', a: qué letra recibe el golpe}`.
- Metáfora `vestuario`: para entrar en ayer, algunos verbos se cambian de ropa. `{r: 'tener', p: 'tuve', g}`.
- Metáfora `tendal`: primero, luego y al final son las pinzas de la historia. `{l: [tres dibujos], w: [tres pinzas], k: la que falta}`.
- Juego `mide`: apostar, medir y comparar con números de verdad. `items:[{p, a: [dibujo, nombre, número], b, u: 'metros', t, q, d}]`.
- Juego `cartas`: batalla de cartas con cuatro números. `rival, cat:[[palabra, dibujo] ×4], items:[{yo: [dibujo, nombre, [4]], el, t: [4 frases]}]`.
- Juego `mentira`: dos verdades y una mentira; la última ronda es del alumno. `items:[{v, f: [[dibujo, frase] ×3], r: la mentira, d}]`.
- Juego `pruebas`: tres pistas, cuatro sospechosos. `items:[{pr, p: [[dibujo, pista] ×3], s: [4], r, t, q, d}]`.
- Juego `coartada`: memorizar un día y responder hora por hora. `q, items:[{h: '10:00', g, p, t, d}]`.
- Juego `teledia`: presentar una noticia; el profe lleva los sonidos. `items:[{ti, g: [3 dibujos], t}]`.

Los dibujos salen de `blender/pasado.py`. En `mide` solo van datos comprobados.

**Los secretos (no los cuentes antes de la clase 4):** el mar crece cuando la gente compite a gritos y encoge cuando habla. El Plátano no tiene miedo del mar, sino de ir solo. La isla no la rompió Shhh: todos discutían por una tortilla.

## Madame Queso, la Nevera Borde y Doña Muela (El futuro · Consejos y buenos modales · Todos los pasados juntos)

Las tres unidades están en `assets/explico.js` y `assets/explico.css` (se carga después de `rutina.js` y `pasado.js`).

- Metáfora `cohete`: VIAJARÉ. El verbo sube entero y el final es el fuego. `{v, r: 'VIAJAR', e: 'É', g}`.
- Metáfora `apretada`: TENDRÉ. La maleta no cierra: sale una letra y a veces entra una D. `{r: 'TENER', x: [letras que salen], p: 'D' o '', e: 'É', g}`.
- Metáfora `expende`: SI ESTUDIO, APROBARÉ. La moneda es de ahora y la lata cae después. `{c: moneda, w: lata, g, k: 'moneda' o 'lata'}`.
- Metáfora `manopla`: pedir a gritos es dar una bandeja a 200 grados; ¿PODRÍAS…? es la manopla. `{v, g, w}`.
- Metáfora `zapatos`: YO QUE TÚ, HABLARÍA (sus zapatos en mis pies) y DEBERÍAS HABLAR (un cartel en su camino). `{v, g, w, k: 'yo' o 'tu'}`.
- Metáfora `globo`: HARÍA. La cesta es la del futuro; el globo, ÍA. `{v, r: 'HAR', e: 'ÍA', g}`.
- Metáfora `chicle`: HOY HE sigue pegado al zapato; AYER FUI ya está en la papelera. `{g, cu: 'ESTA SEMANA', k: 'he' o 'fui', w}`.
- Metáfora `mesadj`: ERA es la música de fondo, FUE es un golpe y HA SIDO, el directo. `{g, k: 'fondo', 'golpe' o 'directo', w}`.
- Metáfora `nieve`: HABÍA SALIDO son las huellas: alguien pasó antes de que llegaras. `{v: quién llega, a: lo que pasó antes, g, w}`.
- Juego `destino`: la bola cae entre clavos y decide el futuro. `items:[{p: pregunta, h: [[dibujo, predicción] ×5]}]`.
- Juego `cadena`: si…, … El final de una frase empieza la siguiente. `items:[{g, s: principio, p: [{g, f, n: el final en presente, x}]}]`.
- Juego `nevera`: la puerta solo se abre si lo pides bien. `items:[{g, r: el grito, op: [buena, malas], b, m}]`.
- Juego `consejo`: tres consejos y tres futuros con estrellas. `items:[{v, p: problema, a: [[dibujo, consejo, dibujo, qué pasa, 1 a 3] ×3]}]`.
- Juego `millon`: gastar un millón antes de que acabe el tiempo. `min, cosas:[[dibujo, nombre, precio, frase]]`.
- Juego `juicio`: tres frases del testigo; una es falsa y hay una prueba que lo demuestra. `items:[{v, f: [[dibujo, frase] ×3], r: la falsa, pb: [[dibujo, prueba] ×3], e: la prueba buena, t, d}]`.
- Juego `rebobina`: se ve el desastre y se rebobina para saber qué había pasado. `items:[{g: [3 dibujos], pr, op: [[dibujo, final]], …}]`. La primera opción es la buena; en pantalla se mezclan.

Los dibujos salen de `blender/explico.py`.

**Los secretos (no los cuentes antes de la clase 4 de cada unidad):** lo negro que ve Madame Queso no es un final terrible: es el ojo de Shhh, que mira desde el otro lado. La Nevera escribía las notas anónimas del consultorio, porque nadie pregunta a una nevera cómo está. A Doña Muela le duele cuando alguien miente porque ella vio a Shhh levantar la mano y no lo dijo.

## Caracamión (Mi día y la hora)

Está en `assets/dia.js` y `assets/dia.css`.

- Metáfora `sello`: se arranca el papelito (-AR, -ER, -IR) y se pone el sello de la persona. `{v, g, r: 'HABL', c: 'AR', e: 'O'}`.
- Metáfora `llave`: el final del verbo abre la puerta de una sola persona. `{w: 'yo', 'tu' o 'el', v, r: 'HABL', e: 'AS'}`. Con `h: 1` se adivina la puerta.
- Metáfora `pizza`: «y» es lo que ya te has comido y «menos», lo que falta. `{v, h, m, e: 'las tres menos cuarto'}`; en las menos cuarto, `h` es la hora anterior.
- Juego `estampa`: sellar cuando el final bueno pasa por debajo. `items:[{y: 'yo', r, c, e: [bueno, otros], g, t, q, d}]`.
- Juego `ponhora`: se oye una hora y se pone en el reloj. `items:[{t, h, m, q, d}]`, `paso`: 15 o 5 minutos.
- Juego `semana`: cada plan, en su día y su momento. `items:[{t, r: [día de 0 a 6, 0 mañana, 1 tarde o 2 noche], g, q, d}]`, `lee`: la pregunta final.

Los dibujos salen de `blender/dia.py`.

**El secreto (no lo cuentes antes de la clase 4):** la carta es para el propio Caracamión. La manda Shhh, y el sobre está vacío: no tiene palabras. Desplegado, es el cuarto trozo del mapa.

## Tuki (Hago frases y preguntas)

Está en `assets/frases.js` y `assets/frases.css`.

- Metáfora `conductor`: QUIÉN conduce y QUÉ HACE es el motor. `{v, n: 'la Vaca', a: 'come pizza', w: 'quien' o 'hace', lo que falta}`.
- Metáfora `gancho`: EN, CON y A unen dos vagones. `{a, z, e: 'en', k y c: colores, g}`. Con `e: ''` van pegados, sin gancho.
- Metáfora `cana`: cada pregunta pesca una cosa distinta. `{v, q: '¿Dónde?', g, z: la respuesta}`.
- Juego `vagones`: cargar la frase por orden. `items:[{w: [[trozo, 'quien', 'hace', 'que', 'donde', 'cuando' o 'con']], x: [los que sobran], t, q, d}]`.
- Juego `pesca`: pescar lo que contesta a la pregunta. `items:[{t, si: [[dibujo, texto]], no: [[dibujo, texto]], q, d}]`.
- Juego `misterio`: preguntar y adivinar quién es. `caras:[[dibujo, nombre]]`, `items:[{r: la cara, p: [[pregunta, respuesta]], t, q, d}]`.

Los dibujos salen de `blender/frases.py`.

**El secreto (no lo cuentes antes de la clase 4):** en el último vagón viaja Shhh. Contesta con golpes: uno es sí y dos es no. Nadie llega a oír su nombre: justo entonces hay un túnel.

## El Váter Volador (La ciudad y mis planes)

Está en `assets/ciudad.js` y `assets/ciudad.css`.

- Metáfora `gotas`: A y EL se juntan en una gota, AL. A y LA son agua y aceite. `{v, g, s: 'el cine', e: 'al'}`.
- Metáfora `cinturon`: si hay asiento, EN; con los pies, A PIE. `{v, g: el transporte, w: 'en' o 'a', e: el cartel}`.
- Metáfora `trampolin`: VOY A es la tabla y el segundo verbo salta entero. `{v, p: 'voy', z: 'nadar', h: 'p', 'a' o 'z', lo que falta}`.
- Juego `gps`: escuchar y girar. `items:[{l: [una indicación por paso], p: 'rrd' (r recto, d derecha, i izquierda), g, f, q, d}]`. El camino cabe en 7 × 5 casillas.
- Juego `vuela`: volar y cruzar por la puerta buena. `items:[{a: 'Voy ___ cine.', op: [buena, malas], t, g, q, d}]`.

Los dibujos salen de `blender/ciudad.py`.

**El secreto (no lo cuentes antes de la clase 4):** el tesoro es la casa de Shhh. Dentro hay una cama, un plato y una lista de amigos vacía. Con esta unidad se completa la palabra AMIGO.

## El plató de Clic (miniserie de B1.1)

Sustituye a las cuatro clases antiguas de contar historias. Está en `assets/cine.js` y `assets/cine.css`; solo lo cargan las clases `clic-…`.

- Una **miniserie** son cuatro clases con historia y certificado propios dentro de una unidad. En `mapa.json` va en la unidad, en `serie`; en la clase, `casa` dice a qué unidad pertenece. No usa ninguna de las cuatro clases de la unidad ni da pieza del mapa.
- Metáfora `fantasma`: una idea sola no se ve; el recuerdo es la sábana y el porqué es el «¡buu!». `{id: idea, v: dibujo, p:'m' recuerdo o 'e' porqué, me: recuerdo, op, pr, t, d, b}`.
- Metáfora `visor`: una opinión no sale en la pantalla de la cámara; una acción, sí. `{f: frase, v: dibujos, si: 1 si se ve, op}`.
- Metáfora `plato`: el imperfecto es el decorado (`h:'d'`) y el indefinido es la acción que entra de golpe (`h:'a'`). `{h, f, v, d1: decorado, a1: acción}`.
- Juego `rodaje`: hablar por tomas con cronómetro. `items:[{f: foto, pasos:[[título, segundos, 'principio…', dibujo]]}]`.
- Juego `carta`: escribir una carta formal frase a frase. `items:[[[buena, malas…], ayuda, título]]`.

Los dibujos salen de `blender/cine.py`.

**El secreto (no lo cuentes antes de la clase 4):** la película de Clic no está rota. Clic cerró el ojo por miedo cuando Shhh le pidió ayuda.

## Voz

Las voces de las clases con motor están hechas por ordenador con **Supertonic 3** (Supertone Inc., licencia OpenRAIL-M). Se puede usar en proyectos comerciales, pero hay que decir que la voz es generada: no quites la línea del pie de `index.html`.

## Publicación en Cloudflare

El proyecto `biblioteca-ele` (Workers) publica solo la carpeta `biblioteca` cada vez que se guarda algo en la rama `claude/spanish-tutoring-platform-5w2e32`. La configuración está en `wrangler.jsonc`, en la raíz; `.assetsignore` dice qué no se publica. Orden de publicación: `npx wrangler deploy --config wrangler.jsonc`.
