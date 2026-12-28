# Agency Social OS

Plataforma para agencias de redes sociales en Venezuela. Todo el texto de la interfaz va en español sencillo, de tú.

## Estructura
- `packages/shared`: reglas de negocio puras, esquemas Zod, errores (`ErrorApp`) y contrato de eventos. Sin acceso a red ni base de datos.
- `packages/db`: esquema Drizzle, migraciones y acceso. `packages/almacen`: archivos en disco o S3/R2.
- `apps/web`: Next.js. Las páginas llaman a `src/servicios`; `src/app/acciones.ts` solo traduce formularios.
- `apps/jobs`: BullMQ. Correos, publicación y video. `apps/media-worker`: FastAPI + FFmpeg, sin base de datos.
- `apps/escritorio`: el programa instalable (Electron). La misma web, con PGlite en vez de PostgreSQL, las tareas de `apps/jobs/src/local.ts` en vez de BullMQ y el video en `src/edicion.ts` en vez de Python. `enEscritorio()` dice dónde está corriendo.

## Programa de escritorio
- PGlite tiene una sola conexión: dentro de una transacción usa siempre su `tx`. Otra transacción adentro falla a propósito.
- La web solo escucha en `127.0.0.1` y exige la llave `x-aso-llave`, que cambia en cada arranque. Las páginas piden cosas al sistema por `window.aso` (`src/puente.ts`); lo que se agregue pasa por `pedidos` en `principal.ts`.
- Nada de lo que ve la persona puede mostrar un enlace a `127.0.0.1`: el cliente no lo puede abrir.
- Un cambio en la edición de video se hace en `edicion.py` y en `edicion.ts`.

## Interfaz
- Todo lo de un cliente vive en `/clientes/[id]` y sus pestañas; Inicio y Calendario juntan a todos. Una acción principal por pantalla.
- Un solo CSS, `app/estilo.css`. Azul solo para lo que se puede tocar; el color del cliente solo lo identifica.
- El tutorial (`componentes/guia.tsx`) señala elementos con `data-guia`. Si mueves o renombras uno, ajusta sus pasos. Fuera del ejemplo nunca le envía nada a un cliente.

## Reglas que no se rompen
1. Todo dato de una agencia se lee con `enAgencia`. `enSistema` es solo para lo que ocurre antes de conocer la agencia. Cada tabla nueva lleva `workspace_id`, RLS y llaves foráneas compuestas (ver `0001_reglas.sql`).
2. Cada servicio empieza con `exigir(ctx, permiso)` si escribe o muestra dinero, y deja rastro con `anotar`.
3. El sistema nunca genera números de control fiscal. Vienen de Formas Libres o de una imprenta digital autorizada, a través de `EmisorFiscal`.
4. Un documento emitido no se edita ni se borra. Se corrige con una nota de crédito. La base de datos lo impide.
5. Dinero en céntimos enteros; tasa en diezmilésimas.
6. Los proveedores externos van detrás de una interfaz: `SocialPublisherAdapter`, `ProveedorCorreo`, `GeneradorPlan`, `EmisorFiscal`, `Almacen`.
7. Los módulos se avisan con `emitir`, dentro de la misma transacción. La base de datos es la verdad; Redis solo reparte.
8. El video se procesa en `media-worker`, nunca en la web.
9. Lo que no se pudo confirmar no se muestra como publicado.

## Comprobar
`pnpm tipos && pnpm pruebas`; `pnpm pruebas:bd` con `DATABASE_URL` apuntando a una base de pruebas; `python apps/media-worker/pruebas/test_edicion.py`; `pnpm --filter escritorio pruebas` repite las garantías de la base de datos sobre PGlite.

## Pendiente
Módulos 2 a 5 del Prompt Maestro completo no llegaron en el PDF. Lo construido sale de su tabla funcional.
Falta: APIs directas de Meta, TikTok, LinkedIn y YouTube; ingesta automática de métricas; Canva Autofill y carruseles; correo masivo segmentado; Google Calendar en dos sentidos; tasa BCV automática; imprenta digital; notas de débito; ventas sugeridas.
