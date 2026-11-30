-- Ejecutar en Supabase > SQL Editor
-- Tabla donde el ESP32 (vía gps.jsp) guarda la posición de cada unidad.

create table if not exists public.ubicaciones (
  id          bigint generated always as identity primary key,
  unidad_id   bigint           not null,      -- = unidades.id
  lat         double precision not null,
  lng         double precision not null,
  velocidad   real             not null default 0,   -- km/h
  created_at  timestamptz      not null default now()
);

create index if not exists ubicaciones_unidad_fecha_idx
  on public.ubicaciones (unidad_id, created_at desc);

-- Seguridad: RLS activado.
alter table public.ubicaciones enable row level security;

-- Cualquiera (la web) puede LEER las posiciones.
-- Si prefieres que solo vean el mapa usuarios con sesión, cambia "to anon, authenticated"
-- por "to authenticated".
drop policy if exists "ubicaciones lectura" on public.ubicaciones;
create policy "ubicaciones lectura"
  on public.ubicaciones for select
  to anon, authenticated
  using (true);

-- NO hay policy de INSERT a propósito: nadie con la llave publicable puede escribir.
-- Solo gps.jsp escribe, usando la service_role key (que se salta RLS) guardada en el servidor.

-- Actualizaciones en vivo en el mapa (Realtime)
alter publication supabase_realtime add table public.ubicaciones;

-- (Opcional) limpieza: conservar solo 30 días. Ejecútalo a mano o prográmalo con pg_cron.
-- delete from public.ubicaciones where created_at < now() - interval '30 days';
