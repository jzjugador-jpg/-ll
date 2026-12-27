CREATE TABLE "agencias" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"nombre" text NOT NULL,
	"rif" text DEFAULT '' NOT NULL,
	"razon_social" text DEFAULT '' NOT NULL,
	"direccion_fiscal" text DEFAULT '' NOT NULL,
	"especial" boolean DEFAULT false NOT NULL,
	"calendario_token" text NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "agencias_calendario_token_unique" UNIQUE("calendario_token")
);
--> statement-breakpoint
CREATE TABLE "archivos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"nombre" text NOT NULL,
	"tipo" text NOT NULL,
	"bytes" bigint NOT NULL,
	"clave" text NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "auditoria" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"usuario_id" uuid,
	"autor" text NOT NULL,
	"accion" text NOT NULL,
	"entidad" text NOT NULL,
	"entidad_id" uuid,
	"detalle" text DEFAULT '' NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "clientes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"nombre" text NOT NULL,
	"rubro" text DEFAULT '' NOT NULL,
	"color" text NOT NULL,
	"logo_id" uuid,
	"web" text DEFAULT '' NOT NULL,
	"contacto_nombre" text DEFAULT '' NOT NULL,
	"contacto_email" text DEFAULT '' NOT NULL,
	"contacto_tel" text DEFAULT '' NOT NULL,
	"razon_social" text DEFAULT '' NOT NULL,
	"rif" text DEFAULT '' NOT NULL,
	"direccion_fiscal" text DEFAULT '' NOT NULL,
	"plan" text NOT NULL,
	"mensual_cent" bigint NOT NULL,
	"dia_cobro" smallint NOT NULL,
	"ret_iva" smallint NOT NULL,
	"islr_centesimas" smallint NOT NULL,
	"redes" text[] NOT NULL,
	"tono" text DEFAULT '' NOT NULL,
	"persona" text DEFAULT '' NOT NULL,
	"oferta" text DEFAULT '' NOT NULL,
	"competidores" text DEFAULT '' NOT NULL,
	"pilares" text[] DEFAULT '{}'::text[] NOT NULL,
	"prohibidas" text[] DEFAULT '{}'::text[] NOT NULL,
	"etiquetas" text[] DEFAULT '{}'::text[] NOT NULL,
	"archivado" timestamp with time zone,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "comentarios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"publicacion_id" uuid,
	"video_id" uuid,
	"de" text NOT NULL,
	"autor" text NOT NULL,
	"texto" text NOT NULL,
	"segundo" integer,
	"resuelto" boolean DEFAULT false NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "conexiones" (
	"workspace_id" uuid NOT NULL,
	"red" text NOT NULL,
	"modo" text NOT NULL,
	"url" text DEFAULT '' NOT NULL,
	"secreto" text DEFAULT '' NOT NULL,
	CONSTRAINT "conexiones_workspace_id_red_pk" PRIMARY KEY("workspace_id","red")
);
--> statement-breakpoint
CREATE TABLE "contadores" (
	"workspace_id" uuid NOT NULL,
	"serie" text NOT NULL,
	"valor" integer NOT NULL,
	CONSTRAINT "contadores_workspace_id_serie_pk" PRIMARY KEY("workspace_id","serie")
);
--> statement-breakpoint
CREATE TABLE "correos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"para" text NOT NULL,
	"asunto" text NOT NULL,
	"cuerpo" text NOT NULL,
	"estado" text NOT NULL,
	"error" text DEFAULT '' NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "documentos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"cliente_id" uuid NOT NULL,
	"tipo" text NOT NULL,
	"numero" text NOT NULL,
	"control" text,
	"via" text,
	"receptor" jsonb NOT NULL,
	"concepto" text NOT NULL,
	"usd_cent" bigint NOT NULL,
	"tasa" bigint NOT NULL,
	"exento" boolean NOT NULL,
	"pct_divisas" smallint NOT NULL,
	"totales" jsonb NOT NULL,
	"fecha" date NOT NULL,
	"vence" date NOT NULL,
	"estado" text NOT NULL,
	"origen_id" uuid,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "enlaces" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"cliente_id" uuid NOT NULL,
	"tipo" text NOT NULL,
	"token_hash" text NOT NULL,
	"expira" timestamp with time zone NOT NULL,
	"revocado" boolean DEFAULT false NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "enlaces_token_hash_unique" UNIQUE("token_hash")
);
--> statement-breakpoint
CREATE TABLE "enlaces_cortos" (
	"codigo" text PRIMARY KEY NOT NULL,
	"workspace_id" uuid NOT NULL,
	"publicacion_id" uuid NOT NULL,
	"red" text NOT NULL,
	"destino" text NOT NULL,
	"clics" integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE "envios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"publicacion_id" uuid NOT NULL,
	"red" text NOT NULL,
	"estado" text DEFAULT 'pendiente' NOT NULL,
	"url" text DEFAULT '' NOT NULL,
	"error" text DEFAULT '' NOT NULL,
	"intentos" integer DEFAULT 0 NOT NULL,
	"actualizado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "eventos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"tipo" text NOT NULL,
	"datos" jsonb NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL,
	"procesado" timestamp with time zone
);
--> statement-breakpoint
CREATE TABLE "intentos" (
	"clave" text PRIMARY KEY NOT NULL,
	"cuenta" integer NOT NULL,
	"desde" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "invitaciones" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"email" text NOT NULL,
	"rol" text NOT NULL,
	"token_hash" text NOT NULL,
	"expira" timestamp with time zone NOT NULL,
	"usada" boolean DEFAULT false NOT NULL,
	CONSTRAINT "invitaciones_token_hash_unique" UNIQUE("token_hash")
);
--> statement-breakpoint
CREATE TABLE "metas" (
	"workspace_id" uuid NOT NULL,
	"cliente_id" uuid NOT NULL,
	"periodo" text NOT NULL,
	"alcance" integer NOT NULL,
	"guardados" integer NOT NULL,
	"clics" integer NOT NULL,
	CONSTRAINT "metas_cliente_id_periodo_pk" PRIMARY KEY("cliente_id","periodo")
);
--> statement-breakpoint
CREATE TABLE "metricas" (
	"workspace_id" uuid NOT NULL,
	"publicacion_id" uuid NOT NULL,
	"red" text NOT NULL,
	"alcance" integer NOT NULL,
	"guardados" integer NOT NULL,
	"compartidos" integer NOT NULL,
	"clics" integer NOT NULL,
	"retencion" smallint,
	"actualizado" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "metricas_publicacion_id_red_pk" PRIMARY KEY("publicacion_id","red")
);
--> statement-breakpoint
CREATE TABLE "miembros" (
	"workspace_id" uuid NOT NULL,
	"usuario_id" uuid NOT NULL,
	"rol" text NOT NULL,
	CONSTRAINT "miembros_workspace_id_usuario_id_pk" PRIMARY KEY("workspace_id","usuario_id")
);
--> statement-breakpoint
CREATE TABLE "minutas" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"cliente_id" uuid NOT NULL,
	"texto" text NOT NULL,
	"autor" text NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "pagos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"documento_id" uuid NOT NULL,
	"monto_cent" bigint NOT NULL,
	"forma" text NOT NULL,
	"fecha" date NOT NULL,
	"referencia" text DEFAULT '' NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "publicaciones" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"cliente_id" uuid NOT NULL,
	"titulo" text NOT NULL,
	"copy" text DEFAULT '' NOT NULL,
	"formato" text NOT NULL,
	"pilar" text NOT NULL,
	"redes" text[] NOT NULL,
	"textos" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"primer_comentario" text DEFAULT '' NOT NULL,
	"archivo_id" uuid,
	"programada_para" timestamp with time zone NOT NULL,
	"estado" text DEFAULT 'borrador' NOT NULL,
	"enviada_cliente" timestamp with time zone,
	"aprobada" timestamp with time zone,
	"publicada" timestamp with time zone,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "sesiones" (
	"id" text PRIMARY KEY NOT NULL,
	"usuario_id" uuid NOT NULL,
	"workspace_id" uuid NOT NULL,
	"expira" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "tasas" (
	"workspace_id" uuid NOT NULL,
	"fecha" date NOT NULL,
	"valor" bigint NOT NULL,
	CONSTRAINT "tasas_workspace_id_fecha_pk" PRIMARY KEY("workspace_id","fecha")
);
--> statement-breakpoint
CREATE TABLE "usuarios" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text NOT NULL,
	"nombre" text NOT NULL,
	"clave" text NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "usuarios_email_unique" UNIQUE("email")
);
--> statement-breakpoint
CREATE TABLE "versiones_video" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"video_id" uuid NOT NULL,
	"numero" integer NOT NULL,
	"archivo_id" uuid NOT NULL,
	"resultado" jsonb NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "videos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"workspace_id" uuid NOT NULL,
	"cliente_id" uuid NOT NULL,
	"titulo" text NOT NULL,
	"video_archivo_id" uuid NOT NULL,
	"audio_archivo_id" uuid,
	"opciones" jsonb NOT NULL,
	"estado" text DEFAULT 'subido' NOT NULL,
	"error" text DEFAULT '' NOT NULL,
	"creado" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "archivos" ADD CONSTRAINT "archivos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "auditoria" ADD CONSTRAINT "auditoria_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clientes" ADD CONSTRAINT "clientes_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "clientes" ADD CONSTRAINT "clientes_logo_id_archivos_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."archivos"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comentarios" ADD CONSTRAINT "comentarios_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comentarios" ADD CONSTRAINT "comentarios_publicacion_id_publicaciones_id_fk" FOREIGN KEY ("publicacion_id") REFERENCES "public"."publicaciones"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "comentarios" ADD CONSTRAINT "comentarios_video_id_videos_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "conexiones" ADD CONSTRAINT "conexiones_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "contadores" ADD CONSTRAINT "contadores_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "correos" ADD CONSTRAINT "correos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "documentos" ADD CONSTRAINT "documentos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "documentos" ADD CONSTRAINT "documentos_cliente_id_clientes_id_fk" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enlaces" ADD CONSTRAINT "enlaces_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enlaces" ADD CONSTRAINT "enlaces_cliente_id_clientes_id_fk" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enlaces_cortos" ADD CONSTRAINT "enlaces_cortos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "enlaces_cortos" ADD CONSTRAINT "enlaces_cortos_publicacion_id_publicaciones_id_fk" FOREIGN KEY ("publicacion_id") REFERENCES "public"."publicaciones"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "envios" ADD CONSTRAINT "envios_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "envios" ADD CONSTRAINT "envios_publicacion_id_publicaciones_id_fk" FOREIGN KEY ("publicacion_id") REFERENCES "public"."publicaciones"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "eventos" ADD CONSTRAINT "eventos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "invitaciones" ADD CONSTRAINT "invitaciones_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metas" ADD CONSTRAINT "metas_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metas" ADD CONSTRAINT "metas_cliente_id_clientes_id_fk" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metricas" ADD CONSTRAINT "metricas_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "metricas" ADD CONSTRAINT "metricas_publicacion_id_publicaciones_id_fk" FOREIGN KEY ("publicacion_id") REFERENCES "public"."publicaciones"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "miembros" ADD CONSTRAINT "miembros_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "miembros" ADD CONSTRAINT "miembros_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "minutas" ADD CONSTRAINT "minutas_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "minutas" ADD CONSTRAINT "minutas_cliente_id_clientes_id_fk" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pagos" ADD CONSTRAINT "pagos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "pagos" ADD CONSTRAINT "pagos_documento_id_documentos_id_fk" FOREIGN KEY ("documento_id") REFERENCES "public"."documentos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "publicaciones" ADD CONSTRAINT "publicaciones_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "publicaciones" ADD CONSTRAINT "publicaciones_cliente_id_clientes_id_fk" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "publicaciones" ADD CONSTRAINT "publicaciones_archivo_id_archivos_id_fk" FOREIGN KEY ("archivo_id") REFERENCES "public"."archivos"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sesiones" ADD CONSTRAINT "sesiones_usuario_id_usuarios_id_fk" FOREIGN KEY ("usuario_id") REFERENCES "public"."usuarios"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sesiones" ADD CONSTRAINT "sesiones_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "tasas" ADD CONSTRAINT "tasas_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "versiones_video" ADD CONSTRAINT "versiones_video_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "versiones_video" ADD CONSTRAINT "versiones_video_video_id_videos_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "versiones_video" ADD CONSTRAINT "versiones_video_archivo_id_archivos_id_fk" FOREIGN KEY ("archivo_id") REFERENCES "public"."archivos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "videos" ADD CONSTRAINT "videos_workspace_id_agencias_id_fk" FOREIGN KEY ("workspace_id") REFERENCES "public"."agencias"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "videos" ADD CONSTRAINT "videos_cliente_id_clientes_id_fk" FOREIGN KEY ("cliente_id") REFERENCES "public"."clientes"("id") ON DELETE restrict ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "videos" ADD CONSTRAINT "videos_video_archivo_id_archivos_id_fk" FOREIGN KEY ("video_archivo_id") REFERENCES "public"."archivos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "videos" ADD CONSTRAINT "videos_audio_archivo_id_archivos_id_fk" FOREIGN KEY ("audio_archivo_id") REFERENCES "public"."archivos"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "auditoria_workspace_id_creado_index" ON "auditoria" USING btree ("workspace_id","creado");--> statement-breakpoint
CREATE INDEX "clientes_workspace_id_index" ON "clientes" USING btree ("workspace_id");--> statement-breakpoint
CREATE UNIQUE INDEX "cliente_nombre" ON "clientes" USING btree ("workspace_id",lower("nombre")) WHERE archivado is null;--> statement-breakpoint
CREATE UNIQUE INDEX "documento_numero" ON "documentos" USING btree ("workspace_id","tipo","numero");--> statement-breakpoint
CREATE UNIQUE INDEX "documento_control" ON "documentos" USING btree ("workspace_id","control");--> statement-breakpoint
CREATE UNIQUE INDEX "corto_unico" ON "enlaces_cortos" USING btree ("publicacion_id","red");--> statement-breakpoint
CREATE UNIQUE INDEX "envio_unico" ON "envios" USING btree ("publicacion_id","red");--> statement-breakpoint
CREATE INDEX "eventos_pendientes" ON "eventos" USING btree ("creado") WHERE procesado is null;--> statement-breakpoint
CREATE INDEX "publicaciones_workspace_id_cliente_id_programada_para_index" ON "publicaciones" USING btree ("workspace_id","cliente_id","programada_para");--> statement-breakpoint
CREATE UNIQUE INDEX "version_unica" ON "versiones_video" USING btree ("video_id","numero");