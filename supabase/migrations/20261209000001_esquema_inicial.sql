-- ════════════════════════════════════════════════════════════════════
-- La Casa del Arrabal — Esquema inicial (Fase 2: pedidos reales)
-- Ver docs/PROMPT_MAESTRO.md §7, §9, §18–§23, §34–§37.
-- Montos en pesos argentinos (ARS), numeric(12,2).
-- ════════════════════════════════════════════════════════════════════

create extension if not exists pgcrypto;

-- ─── Tipos ───────────────────────────────────────────────────────────
create type public.estado_menu as enum (
  'borrador', 'programado', 'publicado', 'pedidos_cerrados',
  'en_produccion', 'finalizado', 'archivado'
);

create type public.estado_pedido as enum (
  'recibido', 'pendiente_revision', 'pendiente_pago', 'confirmado',
  'programado_produccion', 'en_preparacion', 'en_empaque', 'listo',
  'en_reparto', 'entregado', 'retirado', 'cancelado'
);

create type public.estado_pago as enum (
  'pendiente', 'en_revision', 'aprobado', 'rechazado',
  'efectivo_pendiente', 'reembolsado_parcial', 'reembolsado'
);

create type public.modalidad_entrega as enum ('retiro', 'envio');
create type public.tipo_envase as enum ('reutilizable', 'descartable');
create type public.medio_pago as enum ('efectivo', 'transferencia', 'debito', 'credito', 'mercado_pago');
create type public.rol_app as enum ('admin', 'cocina', 'empaque', 'caja', 'reparto', 'nutricion');

-- ─── Usuarios y roles ────────────────────────────────────────────────
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  nombre text,
  telefono text,
  created_at timestamptz not null default now()
);

create table public.user_roles (
  user_id uuid not null references auth.users (id) on delete cascade,
  rol public.rol_app not null,
  primary key (user_id, rol)
);

create or replace function public.tiene_rol(r public.rol_app)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid() and rol = r);
$$;

create or replace function public.es_staff()
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (select 1 from public.user_roles where user_id = auth.uid());
$$;

-- ─── Configuración del negocio (una sola fila) ───────────────────────
create table public.business_settings (
  id smallint primary key default 1 check (id = 1),
  nombre text not null default 'La Casa del Arrabal',
  whatsapp text,
  instagram text default 'https://www.instagram.com/casadel.arrabal/',
  pedido_minimo integer not null default 5 check (pedido_minimo > 0),
  transferencia_alias text,
  transferencia_cbu text,
  transferencia_titular text,
  transferencia_banco text,
  medios_pago_activos public.medio_pago[] not null
    default array['efectivo', 'transferencia', 'debito', 'credito']::public.medio_pago[],
  updated_at timestamptz not null default now()
);

-- ─── Catálogo ────────────────────────────────────────────────────────
create table public.menu_categories (
  id text primary key,                      -- 'equilibrado', 'keto', 'vegano'
  nombre text not null,
  descripcion text,
  orden integer not null default 0,
  activa boolean not null default true
);

create table public.dishes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  categoria_id text not null references public.menu_categories (id),
  nombre text not null,
  descripcion text,
  foto_url text,
  foto_provisional boolean not null default true,
  precio numeric(12, 2) not null check (precio >= 0),
  max_por_cliente integer not null default 2 check (max_por_cliente > 0),
  apto_freezer boolean,                     -- null = no confirmado
  activo boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ─── Menús semanales ─────────────────────────────────────────────────
create table public.weekly_menus (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  fecha_inicio date not null,
  fecha_fin date not null check (fecha_fin >= fecha_inicio),
  publica_desde timestamptz,
  pedidos_desde timestamptz,
  pedidos_hasta timestamptz,
  estado public.estado_menu not null default 'borrador',
  pedido_minimo integer check (pedido_minimo > 0),   -- null = usa business_settings
  created_at timestamptz not null default now()
);

create table public.weekly_menu_items (
  id uuid primary key default gen_random_uuid(),
  menu_id uuid not null references public.weekly_menus (id) on delete cascade,
  dish_id uuid not null references public.dishes (id),
  precio numeric(12, 2) check (precio >= 0),         -- null = precio del plato
  max_por_cliente integer check (max_por_cliente > 0), -- null = máximo del plato
  orden integer not null default 0,
  unique (menu_id, dish_id)
);

create table public.delivery_slots (
  id uuid primary key default gen_random_uuid(),
  menu_id uuid not null references public.weekly_menus (id) on delete cascade,
  fecha date not null,
  hora_inicio time not null,
  hora_fin time not null check (hora_fin > hora_inicio),
  capacidad integer not null check (capacidad >= 0),  -- en viandas
  activa boolean not null default true,
  unique (menu_id, fecha, hora_inicio)
);

-- ─── Clientes y pedidos ──────────────────────────────────────────────
create table public.customers (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users (id) on delete set null,
  nombre text not null,
  telefono text not null,
  email text,
  created_at timestamptz not null default now()
);

create table public.orders (
  id uuid primary key default gen_random_uuid(),
  numero bigint generated always as identity unique,
  token_seguimiento uuid not null unique default gen_random_uuid(),
  menu_id uuid not null references public.weekly_menus (id),
  customer_id uuid not null references public.customers (id),
  slot_id uuid not null references public.delivery_slots (id),
  modalidad public.modalidad_entrega not null,
  direccion text,
  envase public.tipo_envase not null,
  medio_pago public.medio_pago not null,
  sin_sal boolean not null default false,
  tiene_plan_nutricional boolean not null default false,
  comentario text,
  total_viandas integer not null check (total_viandas > 0),
  subtotal numeric(12, 2) not null,
  costo_envio numeric(12, 2) not null default 0,
  total numeric(12, 2) not null,
  estado public.estado_pedido not null default 'recibido',
  estado_pago public.estado_pago not null default 'pendiente',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  check (modalidad = 'retiro' or coalesce(trim(direccion), '') <> '')
);

-- Copia histórica: los cambios posteriores del plato no alteran el pedido (§36).
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  dish_id uuid not null references public.dishes (id),
  nombre text not null,
  descripcion text,
  categoria_id text not null,
  precio_unitario numeric(12, 2) not null,
  cantidad integer not null check (cantidad > 0)
);

create table public.order_status_history (
  id bigint generated always as identity primary key,
  order_id uuid not null references public.orders (id) on delete cascade,
  estado_anterior public.estado_pedido,
  estado_nuevo public.estado_pedido,
  estado_pago_anterior public.estado_pago,
  estado_pago_nuevo public.estado_pago,
  nota text,
  user_id uuid default auth.uid(),
  created_at timestamptz not null default now()
);

create table public.payments (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders (id) on delete cascade,
  medio public.medio_pago not null,
  monto numeric(12, 2) not null,
  estado public.estado_pago not null default 'pendiente',
  proveedor_id text unique,                 -- id de Mercado Pago (idempotencia)
  detalle jsonb,
  created_at timestamptz not null default now()
);

-- ─── Índices ─────────────────────────────────────────────────────────
create index on public.weekly_menu_items (menu_id);
create index on public.delivery_slots (menu_id);
create index on public.orders (menu_id, estado);
create index on public.orders (slot_id) where estado <> 'cancelado';
create index on public.orders (customer_id);
create index on public.order_items (order_id);
create index on public.order_status_history (order_id);
create index on public.payments (order_id);

-- ─── Historial automático de estados ─────────────────────────────────
create or replace function public.registrar_cambio_estado()
returns trigger
language plpgsql security definer set search_path = public
as $$
begin
  if tg_op = 'INSERT' then
    insert into public.order_status_history (order_id, estado_nuevo, estado_pago_nuevo, nota)
    values (new.id, new.estado, new.estado_pago, 'Pedido creado');
  elsif new.estado is distinct from old.estado or new.estado_pago is distinct from old.estado_pago then
    new.updated_at := now();
    insert into public.order_status_history
      (order_id, estado_anterior, estado_nuevo, estado_pago_anterior, estado_pago_nuevo)
    values (new.id, old.estado, new.estado, old.estado_pago, new.estado_pago);
  end if;
  return new;
end;
$$;

create trigger orders_historial_insert after insert on public.orders
  for each row execute function public.registrar_cambio_estado();
create trigger orders_historial_update before update on public.orders
  for each row execute function public.registrar_cambio_estado();

-- ─── Cupo de una franja (viandas ya comprometidas) ───────────────────
create or replace function public.cupo_disponible(p_slot uuid)
returns integer
language sql stable security definer set search_path = public
as $$
  select s.capacidad - coalesce((
    select sum(o.total_viandas) from public.orders o
    where o.slot_id = s.id and o.estado <> 'cancelado'
  ), 0)::integer
  from public.delivery_slots s where s.id = p_slot;
$$;

-- ════════════════════════════════════════════════════════════════════
-- crear_pedido: única vía para crear pedidos. Todo se valida aquí,
-- nunca se confía en importes calculados en el navegador (§18).
-- ════════════════════════════════════════════════════════════════════
create or replace function public.crear_pedido(p jsonb)
returns jsonb
language plpgsql security definer set search_path = public
as $$
declare
  v_menu public.weekly_menus;
  v_slot public.delivery_slots;
  v_minimo integer;
  v_item jsonb;
  v_dish record;
  v_cant integer;
  v_total_viandas integer := 0;
  v_subtotal numeric(12, 2) := 0;
  v_customer uuid;
  v_order public.orders;
  v_estado public.estado_pedido;
  v_estado_pago public.estado_pago;
  v_medio public.medio_pago;
  v_modalidad public.modalidad_entrega;
  v_comentario text := nullif(trim(p ->> 'comentario'), '');
  v_nombre text := nullif(trim(p #>> '{cliente,nombre}'), '');
  v_telefono text := nullif(trim(p #>> '{cliente,telefono}'), '');
  v_vistos uuid[] := '{}';
begin
  -- Menú abierto a pedidos
  select * into v_menu from public.weekly_menus where id = (p ->> 'menu_id')::uuid;
  if not found or v_menu.estado <> 'publicado' then
    raise exception 'MENU_NO_DISPONIBLE' using hint = 'El menú no está publicado.';
  end if;
  if (v_menu.pedidos_desde is not null and now() < v_menu.pedidos_desde)
     or (v_menu.pedidos_hasta is not null and now() > v_menu.pedidos_hasta) then
    raise exception 'PEDIDOS_CERRADOS' using hint = 'Los pedidos de esta semana están cerrados.';
  end if;

  -- Datos del cliente
  if v_nombre is null or v_telefono is null then
    raise exception 'DATOS_INCOMPLETOS' using hint = 'Faltan el nombre o el teléfono.';
  end if;

  v_modalidad := (p ->> 'modalidad')::public.modalidad_entrega;
  v_medio := (p ->> 'medio_pago')::public.medio_pago;
  if not exists (select 1 from public.business_settings where id = 1 and v_medio = any (medios_pago_activos)) then
    raise exception 'MEDIO_PAGO_NO_DISPONIBLE';
  end if;
  if v_modalidad = 'envio' and coalesce(trim(p ->> 'direccion'), '') = '' then
    raise exception 'DATOS_INCOMPLETOS' using hint = 'Falta la dirección de entrega.';
  end if;

  -- Ítems: deben pertenecer al menú, sin repetir, dentro del máximo
  if jsonb_typeof(p -> 'items') <> 'array' or jsonb_array_length(p -> 'items') = 0 then
    raise exception 'PEDIDO_VACIO';
  end if;
  for v_item in select * from jsonb_array_elements(p -> 'items') loop
    v_cant := (v_item ->> 'cantidad')::integer;
    select d.id, d.nombre, d.descripcion, d.categoria_id,
           coalesce(mi.precio, d.precio) as precio,
           coalesce(mi.max_por_cliente, d.max_por_cliente) as maximo
      into v_dish
      from public.weekly_menu_items mi
      join public.dishes d on d.id = mi.dish_id
     where mi.menu_id = v_menu.id and d.id = (v_item ->> 'dish_id')::uuid and d.activo;
    if not found then
      raise exception 'PLATO_NO_DISPONIBLE' using hint = coalesce(v_item ->> 'dish_id', '');
    end if;
    if v_dish.id = any (v_vistos) then
      raise exception 'PLATO_REPETIDO';
    end if;
    v_vistos := v_vistos || v_dish.id;
    if v_cant is null or v_cant < 1 or v_cant > v_dish.maximo then
      raise exception 'CANTIDAD_INVALIDA' using hint = format('%s: máximo %s', v_dish.nombre, v_dish.maximo);
    end if;
    v_total_viandas := v_total_viandas + v_cant;
    v_subtotal := v_subtotal + v_cant * v_dish.precio;
  end loop;

  v_minimo := coalesce(v_menu.pedido_minimo, (select pedido_minimo from public.business_settings where id = 1), 5);
  if v_total_viandas < v_minimo then
    raise exception 'MINIMO_NO_ALCANZADO' using hint = format('El mínimo es de %s viandas.', v_minimo);
  end if;

  -- Franja: se bloquea la fila para que dos pedidos no superen el cupo a la vez
  select * into v_slot from public.delivery_slots
   where id = (p ->> 'slot_id')::uuid and menu_id = v_menu.id and activa
   for update;
  if not found then
    raise exception 'FRANJA_NO_DISPONIBLE';
  end if;
  if public.cupo_disponible(v_slot.id) < v_total_viandas then
    raise exception 'FRANJA_COMPLETA' using hint = 'Elegí otro día u horario.';
  end if;

  -- Estado inicial (§15, §22, §23):
  -- con comentarios (posibles alergias o cambios) → revisión manual antes de cobrar;
  -- transferencia o Mercado Pago → pendiente de pago;
  -- efectivo o tarjeta al entregar → confirmado, cobro pendiente.
  if v_comentario is not null or coalesce((p ->> 'plan_nutricional')::boolean, false) then
    v_estado := 'pendiente_revision';
  elsif v_medio in ('transferencia', 'mercado_pago') then
    v_estado := 'pendiente_pago';
  else
    v_estado := 'confirmado';
  end if;
  v_estado_pago := case when v_medio = 'efectivo' then 'efectivo_pendiente' else 'pendiente' end;

  -- Cliente: se reutiliza si está logueado
  if auth.uid() is not null then
    insert into public.customers (user_id, nombre, telefono, email)
    values (auth.uid(), v_nombre, v_telefono, nullif(trim(p #>> '{cliente,email}'), ''))
    on conflict (user_id) do update
      set nombre = excluded.nombre, telefono = excluded.telefono,
          email = coalesce(excluded.email, public.customers.email)
    returning id into v_customer;
  else
    insert into public.customers (nombre, telefono, email)
    values (v_nombre, v_telefono, nullif(trim(p #>> '{cliente,email}'), ''))
    returning id into v_customer;
  end if;

  insert into public.orders (
    menu_id, customer_id, slot_id, modalidad, direccion, envase, medio_pago,
    sin_sal, tiene_plan_nutricional, comentario,
    total_viandas, subtotal, costo_envio, total, estado, estado_pago
  ) values (
    v_menu.id, v_customer, v_slot.id, v_modalidad,
    case when v_modalidad = 'envio' then trim(p ->> 'direccion') end,
    (p ->> 'envase')::public.tipo_envase, v_medio,
    coalesce((p ->> 'sin_sal')::boolean, false),
    coalesce((p ->> 'plan_nutricional')::boolean, false),
    v_comentario,
    v_total_viandas, v_subtotal, 0, v_subtotal, v_estado, v_estado_pago
  ) returning * into v_order;

  insert into public.order_items (order_id, dish_id, nombre, descripcion, categoria_id, precio_unitario, cantidad)
  select v_order.id, d.id, d.nombre, d.descripcion, d.categoria_id,
         coalesce(mi.precio, d.precio), (i ->> 'cantidad')::integer
    from jsonb_array_elements(p -> 'items') i
    join public.weekly_menu_items mi on mi.menu_id = v_menu.id and mi.dish_id = (i ->> 'dish_id')::uuid
    join public.dishes d on d.id = mi.dish_id;

  return jsonb_build_object(
    'id', v_order.id,
    'numero', v_order.numero,
    'token_seguimiento', v_order.token_seguimiento,
    'estado', v_order.estado,
    'estado_pago', v_order.estado_pago,
    'total_viandas', v_order.total_viandas,
    'total', v_order.total
  );
end;
$$;

-- Seguimiento público por token: solo datos no sensibles (§27).
create or replace function public.seguimiento_pedido(p_token uuid)
returns jsonb
language sql stable security definer set search_path = public
as $$
  select jsonb_build_object(
    'numero', o.numero,
    'estado', o.estado,
    'estado_pago', o.estado_pago,
    'total_viandas', o.total_viandas,
    'total', o.total,
    'modalidad', o.modalidad,
    'fecha', s.fecha,
    'hora_inicio', s.hora_inicio,
    'hora_fin', s.hora_fin,
    'items', (select jsonb_agg(jsonb_build_object('nombre', i.nombre, 'cantidad', i.cantidad))
                from public.order_items i where i.order_id = o.id)
  )
  from public.orders o join public.delivery_slots s on s.id = o.slot_id
  where o.token_seguimiento = p_token;
$$;

-- ════════════════════════════════════════════════════════════════════
-- Seguridad: Row Level Security (§34, §37)
-- ════════════════════════════════════════════════════════════════════
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.business_settings enable row level security;
alter table public.menu_categories enable row level security;
alter table public.dishes enable row level security;
alter table public.weekly_menus enable row level security;
alter table public.weekly_menu_items enable row level security;
alter table public.delivery_slots enable row level security;
alter table public.customers enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_status_history enable row level security;
alter table public.payments enable row level security;

-- Un menú es público cuando está publicado (o cerrado) y llegó su fecha de publicación
create or replace function public.menu_es_publico(p_menu uuid)
returns boolean
language sql stable security definer set search_path = public
as $$
  select exists (
    select 1 from public.weekly_menus m
    where m.id = p_menu
      and m.estado in ('publicado', 'pedidos_cerrados')
      and (m.publica_desde is null or m.publica_desde <= now())
  );
$$;

-- Lectura pública del catálogo
create policy "categorias públicas" on public.menu_categories for select using (activa or public.es_staff());
create policy "platos públicos" on public.dishes for select using (activo or public.es_staff());
create policy "menús públicos" on public.weekly_menus for select using (public.menu_es_publico(id) or public.es_staff());
create policy "ítems de menús públicos" on public.weekly_menu_items for select using (public.menu_es_publico(menu_id) or public.es_staff());
create policy "franjas de menús públicos" on public.delivery_slots for select using ((activa and public.menu_es_publico(menu_id)) or public.es_staff());

-- Escritura del catálogo: solo administración
create policy "admin gestiona categorías" on public.menu_categories for all using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));
create policy "admin gestiona platos" on public.dishes for all using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));
create policy "admin gestiona menús" on public.weekly_menus for all using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));
create policy "admin gestiona ítems" on public.weekly_menu_items for all using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));
create policy "admin gestiona franjas" on public.delivery_slots for all using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));

-- Configuración: la lee el staff; los datos públicos se exponen con la vista de abajo
create policy "staff lee configuración" on public.business_settings for select using (public.es_staff());
create policy "admin edita configuración" on public.business_settings for update using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));

-- Perfiles y roles
create policy "cada uno ve su perfil" on public.profiles for select using (id = auth.uid() or public.tiene_rol('admin'));
create policy "cada uno edita su perfil" on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());
create policy "cada uno crea su perfil" on public.profiles for insert with check (id = auth.uid());
create policy "ver roles propios" on public.user_roles for select using (user_id = auth.uid() or public.tiene_rol('admin'));
create policy "admin asigna roles" on public.user_roles for all using (public.tiene_rol('admin')) with check (public.tiene_rol('admin'));

-- Clientes y pedidos: el cliente ve lo suyo, el staff ve todo.
-- No hay política de INSERT: los pedidos solo se crean con crear_pedido().
create policy "cliente ve su ficha" on public.customers for select using (user_id = auth.uid() or public.es_staff());
create policy "staff edita clientes" on public.customers for update using (public.tiene_rol('admin') or public.tiene_rol('caja')) with check (true);

create policy "cliente ve sus pedidos" on public.orders for select using (
  public.es_staff() or exists (select 1 from public.customers c where c.id = customer_id and c.user_id = auth.uid())
);
create policy "staff actualiza pedidos" on public.orders for update using (public.es_staff()) with check (public.es_staff());

create policy "ítems de pedidos visibles" on public.order_items for select using (
  exists (select 1 from public.orders o where o.id = order_id)   -- hereda la RLS de orders
);
create policy "historial visible" on public.order_status_history for select using (
  exists (select 1 from public.orders o where o.id = order_id)
);
create policy "pagos: staff de caja y admin" on public.payments for all
  using (public.tiene_rol('admin') or public.tiene_rol('caja'))
  with check (public.tiene_rol('admin') or public.tiene_rol('caja'));

-- Datos públicos del negocio. El alias de transferencia se muestra al cliente
-- después de pedir; CBU y demás datos internos quedan fuera.
create view public.negocio_publico with (security_invoker = false) as
  select nombre, whatsapp, instagram, pedido_minimo, medios_pago_activos,
         transferencia_alias, transferencia_titular, transferencia_banco
  from public.business_settings where id = 1;

-- Franjas con cupo restante (para el selector de horario)
create view public.franjas_disponibles with (security_invoker = true) as
  select s.id, s.menu_id, s.fecha, s.hora_inicio, s.hora_fin,
         greatest(public.cupo_disponible(s.id), 0) as cupo
  from public.delivery_slots s;

-- ─── Permisos de ejecución ───────────────────────────────────────────
revoke all on function public.crear_pedido(jsonb) from public;
grant execute on function public.crear_pedido(jsonb) to anon, authenticated;
grant execute on function public.seguimiento_pedido(uuid) to anon, authenticated;
grant select on public.negocio_publico, public.franjas_disponibles to anon, authenticated;
