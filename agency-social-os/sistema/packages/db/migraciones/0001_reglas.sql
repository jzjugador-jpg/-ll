-- Aislamiento por agencia (Row-Level Security). La aplicación entra como aso_app, que no puede saltárselo.
create function es_sistema() returns boolean language sql stable as $$ select coalesce(current_setting('app.sistema', true), '') = 'si' $$;--> statement-breakpoint
create function agencia_actual() returns uuid language sql stable as $$ select nullif(current_setting('app.agencia', true), '')::uuid $$;--> statement-breakpoint
grant usage on schema public to aso_app;--> statement-breakpoint
grant select, insert, update, delete on all tables in schema public to aso_app;--> statement-breakpoint
alter table miembros enable row level security;--> statement-breakpoint
create policy agencia on miembros using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table invitaciones enable row level security;--> statement-breakpoint
create policy agencia on invitaciones using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table auditoria enable row level security;--> statement-breakpoint
create policy agencia on auditoria using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table eventos enable row level security;--> statement-breakpoint
create policy agencia on eventos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table correos enable row level security;--> statement-breakpoint
create policy agencia on correos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table archivos enable row level security;--> statement-breakpoint
create policy agencia on archivos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table clientes enable row level security;--> statement-breakpoint
create policy agencia on clientes using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table metas enable row level security;--> statement-breakpoint
create policy agencia on metas using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table minutas enable row level security;--> statement-breakpoint
create policy agencia on minutas using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table enlaces enable row level security;--> statement-breakpoint
create policy agencia on enlaces using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table publicaciones enable row level security;--> statement-breakpoint
create policy agencia on publicaciones using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table comentarios enable row level security;--> statement-breakpoint
create policy agencia on comentarios using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table conexiones enable row level security;--> statement-breakpoint
create policy agencia on conexiones using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table envios enable row level security;--> statement-breakpoint
create policy agencia on envios using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table enlaces_cortos enable row level security;--> statement-breakpoint
create policy agencia on enlaces_cortos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table metricas enable row level security;--> statement-breakpoint
create policy agencia on metricas using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table videos enable row level security;--> statement-breakpoint
create policy agencia on videos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table versiones_video enable row level security;--> statement-breakpoint
create policy agencia on versiones_video using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table tasas enable row level security;--> statement-breakpoint
create policy agencia on tasas using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table contadores enable row level security;--> statement-breakpoint
create policy agencia on contadores using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table documentos enable row level security;--> statement-breakpoint
create policy agencia on documentos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table pagos enable row level security;--> statement-breakpoint
create policy agencia on pagos using (es_sistema() or workspace_id = agencia_actual()) with check (es_sistema() or workspace_id = agencia_actual());--> statement-breakpoint
alter table agencias enable row level security;--> statement-breakpoint
create policy agencia on agencias using (es_sistema() or id = agencia_actual()) with check (es_sistema() or id = agencia_actual());--> statement-breakpoint
alter table usuarios enable row level security;--> statement-breakpoint
create policy sistema on usuarios using (es_sistema()) with check (es_sistema());--> statement-breakpoint
create policy del_equipo on usuarios for select using (exists (select 1 from miembros m where m.usuario_id = usuarios.id and m.workspace_id = agencia_actual()));--> statement-breakpoint
alter table sesiones enable row level security;--> statement-breakpoint
create policy sistema on sesiones using (es_sistema()) with check (es_sistema());--> statement-breakpoint
alter table intentos enable row level security;--> statement-breakpoint
create policy sistema on intentos using (es_sistema()) with check (es_sistema());--> statement-breakpoint
-- Las llaves foráneas no pasan por RLS: estas impiden enlazar filas de dos agencias distintas.
alter table clientes add constraint clientes_ws_id unique (workspace_id, id);--> statement-breakpoint
alter table publicaciones add constraint publicaciones_ws_id unique (workspace_id, id);--> statement-breakpoint
alter table archivos add constraint archivos_ws_id unique (workspace_id, id);--> statement-breakpoint
alter table videos add constraint videos_ws_id unique (workspace_id, id);--> statement-breakpoint
alter table documentos add constraint documentos_ws_id unique (workspace_id, id);--> statement-breakpoint
alter table metas add constraint metas_cliente_id_ws foreign key (workspace_id, cliente_id) references clientes (workspace_id, id);--> statement-breakpoint
alter table minutas add constraint minutas_cliente_id_ws foreign key (workspace_id, cliente_id) references clientes (workspace_id, id);--> statement-breakpoint
alter table enlaces add constraint enlaces_cliente_id_ws foreign key (workspace_id, cliente_id) references clientes (workspace_id, id);--> statement-breakpoint
alter table publicaciones add constraint publicaciones_cliente_id_ws foreign key (workspace_id, cliente_id) references clientes (workspace_id, id);--> statement-breakpoint
alter table videos add constraint videos_cliente_id_ws foreign key (workspace_id, cliente_id) references clientes (workspace_id, id);--> statement-breakpoint
alter table documentos add constraint documentos_cliente_id_ws foreign key (workspace_id, cliente_id) references clientes (workspace_id, id);--> statement-breakpoint
alter table comentarios add constraint comentarios_publicacion_id_ws foreign key (workspace_id, publicacion_id) references publicaciones (workspace_id, id) on delete cascade;--> statement-breakpoint
alter table envios add constraint envios_publicacion_id_ws foreign key (workspace_id, publicacion_id) references publicaciones (workspace_id, id) on delete cascade;--> statement-breakpoint
alter table enlaces_cortos add constraint enlaces_cortos_publicacion_id_ws foreign key (workspace_id, publicacion_id) references publicaciones (workspace_id, id) on delete cascade;--> statement-breakpoint
alter table metricas add constraint metricas_publicacion_id_ws foreign key (workspace_id, publicacion_id) references publicaciones (workspace_id, id) on delete cascade;--> statement-breakpoint
alter table comentarios add constraint comentarios_video_id_ws foreign key (workspace_id, video_id) references videos (workspace_id, id) on delete cascade;--> statement-breakpoint
alter table versiones_video add constraint versiones_video_video_id_ws foreign key (workspace_id, video_id) references videos (workspace_id, id) on delete cascade;--> statement-breakpoint
alter table videos add constraint videos_video_archivo_id_ws foreign key (workspace_id, video_archivo_id) references archivos (workspace_id, id);--> statement-breakpoint
alter table videos add constraint videos_audio_archivo_id_ws foreign key (workspace_id, audio_archivo_id) references archivos (workspace_id, id);--> statement-breakpoint
alter table versiones_video add constraint versiones_video_archivo_id_ws foreign key (workspace_id, archivo_id) references archivos (workspace_id, id);--> statement-breakpoint
alter table publicaciones add constraint publicaciones_archivo_id_ws foreign key (workspace_id, archivo_id) references archivos (workspace_id, id);--> statement-breakpoint
alter table clientes add constraint clientes_logo_id_ws foreign key (workspace_id, logo_id) references archivos (workspace_id, id);--> statement-breakpoint
alter table pagos add constraint pagos_documento_id_ws foreign key (workspace_id, documento_id) references documentos (workspace_id, id);--> statement-breakpoint
alter table documentos add constraint documentos_origen_id_ws foreign key (workspace_id, origen_id) references documentos (workspace_id, id);--> statement-breakpoint
-- Lo fiscal no se edita ni se borra: solo cambia su estado. Se corrige con notas.
create function proteger_documento() returns trigger language plpgsql as $$
begin
  if tg_op = 'DELETE' then
    if old.tipo = 'proforma' then return old; end if;
    raise exception 'INMUTABLE: un documento fiscal no se borra';
  end if;
  if (to_jsonb(new) - 'estado') is distinct from (to_jsonb(old) - 'estado') then
    raise exception 'INMUTABLE: un documento emitido no se edita';
  end if;
  if old.estado in ('anulado', 'emitida') and new.estado <> old.estado then
    raise exception 'INMUTABLE: ese documento ya está cerrado';
  end if;
  return new;
end $$;--> statement-breakpoint
create trigger documento_inmutable before update or delete on documentos for each row execute function proteger_documento();--> statement-breakpoint
alter table documentos add constraint control_solo_libre check (tipo = 'proforma' and control is null and via is null or tipo <> 'proforma' and control is not null and via is not null);--> statement-breakpoint
create unique index una_factura_por_origen on documentos (workspace_id, origen_id, tipo) where origen_id is not null;--> statement-breakpoint
alter table pagos add constraint pago_positivo check (monto_cent > 0);--> statement-breakpoint
revoke update, delete on auditoria from aso_app;--> statement-breakpoint
revoke delete on pagos from aso_app;
