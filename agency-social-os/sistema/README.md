# Agency Social OS

## Probarlo gratis, sin dominio
En GitHub Codespaces, abre la terminal y corre `bash agency-social-os/sistema/probar.sh`. También sirve en cualquier computadora con Docker. Trae una agencia de ejemplo y el registro abierto. Si olvidas tu clave: `bash agency-social-os/sistema/probar.sh clave correo@ejemplo.com`. Es solo para probar: se apaga cuando no lo usas y GitHub lo borra tras 30 días sin abrirlo.

## Instalarlo en un servidor
Necesitas un servidor Linux con Docker (4 GB de memoria como punto de partida; más si editas videos largos) y un dominio que apunte a él. Cloudflare Pages no sirve para esto: ahí solo caben páginas estáticas.

1. En Cloudflare, crea un registro DNS tipo A con la dirección del servidor, en modo «Solo DNS».
2. Copia esta carpeta al servidor y corre `bash instalar.sh tu-dominio.com`.
3. Abre tu dominio y crea tu agencia enseguida. La primera persona queda como dueña y el registro se cierra.

Para actualizar, reemplaza los archivos, conserva `.env` y corre `bash instalar.sh`.

## Copia de seguridad
`docker compose exec -T postgres pg_dump -U postgres aso | gzip > copia.sql.gz`. Guarda también `.env` y el volumen `archivos`.

## Si alguien olvida su clave
`docker compose exec web node scripts/clave.ts correo@ejemplo.com` muestra una clave nueva.

## Servicios opcionales
Se escriben en `.env`; después se corre otra vez `bash instalar.sh`.
- **Correos:** `RESEND_API_KEY` y `CORREO_DE` (un correo de tu dominio, verificado en Resend). Sin esto, los avisos quedan en Ajustes y los enlaces se envían por WhatsApp.
- **Textos con IA:** `ANTHROPIC_API_KEY`. Sin esto, el plan del mes trae solo títulos. La ficha de la marca se envía a Anthropic al usarlo, y el modelo elegido exige que tu cuenta permita guardar los datos 30 días. Si el modelo rechaza un pedido, se reintenta con otro de forma automática.
- **Archivos en Cloudflare R2:** `ALMACEN=s3` y las cuatro variables `S3_`.
- **Publicación automática:** en Ajustes, con una dirección de Make, Zapier o n8n. Recibe el texto, la imagen o video y una firma `x-aso-firma` (HMAC-SHA256 de `x-aso-fecha` + `.` + cuerpo). Si responde `{"url": "…"}` queda publicada; si no, el sistema pide confirmarla.

## Desarrollo
Node 22.18+, pnpm, PostgreSQL 16, Redis, Python 3.11+ y FFmpeg. Copia `.env.example` a `.env`, y luego: `pnpm install`, `pnpm bd:migrar`, `pnpm dev`. El servicio de video: `pip install -r requirements.txt` y `uvicorn servicio:app` en `apps/media-worker`, con `SECRETO` en el entorno.
