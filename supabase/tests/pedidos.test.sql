-- Pruebas de crear_pedido y RLS. Correr sobre una base con stubs + migraciones + seed.
-- Cada prueba imprime OK o aborta con el motivo.
\set ON_ERROR_STOP 1
begin;

create function pg_temp.pedido(items jsonb, extra jsonb default '{}') returns jsonb language sql as $$
  select jsonb_build_object(
    'menu_id', '00000000-0000-4000-8000-000000000001',
    'slot_id', (select id from public.delivery_slots order by fecha, hora_inicio limit 1),
    'cliente', jsonb_build_object('nombre', 'Ana Prueba', 'telefono', '1122334455'),
    'modalidad', 'retiro', 'envase', 'reutilizable', 'medio_pago', 'efectivo',
    'items', items) || extra
$$;
create function pg_temp.items(variadic pares text[]) returns jsonb language sql as $$
  select jsonb_agg(jsonb_build_object('dish_id', (select id from public.dishes where slug = pares[i]),
                                      'cantidad', pares[i + 1]::int))
  from generate_series(1, array_length(pares, 1), 2) i
$$;
create function pg_temp.espera_error(p jsonb, codigo text) returns text language plpgsql as $$
begin
  perform public.crear_pedido(p);
  raise exception 'FALLÓ: se esperaba %', codigo;
exception when others then
  if sqlerrm <> codigo then raise exception 'FALLÓ: se esperaba %, llegó %', codigo, sqlerrm; end if;
  return 'OK ' || codigo;
end $$;
create function pg_temp.ok(cond boolean, msg text) returns text language plpgsql as $$
begin
  if cond is not true then raise exception 'FALLÓ: %', msg; end if;
  return 'OK ' || msg;
end $$;
grant execute on all functions in schema pg_temp to anon, authenticated;

set local role anon;

-- 1. Pedido válido: 5 viandas, precio calculado en el servidor
select pg_temp.ok((
  select (r ->> 'total')::numeric = 57500 and r ->> 'estado' = 'confirmado' and r ->> 'estado_pago' = 'efectivo_pendiente'
  from (select public.crear_pedido(pg_temp.pedido(pg_temp.items(
    'cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'))) r) x
), 'pedido válido');

-- 2. Precio enviado por el navegador se ignora
select pg_temp.ok((
  select (public.crear_pedido(pg_temp.pedido(
    jsonb_set(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'),
              '{0,precio}', '1'), '{"total": 5}')) ->> 'total')::numeric = 57500
), 'precio del navegador ignorado');

-- 3-8. Rechazos
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2')), 'MINIMO_NO_ALCANZADO');
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','3','milanesa-de-suprema','2')), 'CANTIDAD_INVALIDA');
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','cuadril-al-horno','2','tarta-de-calabaza','1')), 'PLATO_REPETIDO');
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'), '{"modalidad":"envio"}'), 'DATOS_INCOMPLETOS');
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'), '{"cliente":{"nombre":"Ana"}}'), 'DATOS_INCOMPLETOS');
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'), '{"medio_pago":"mercado_pago"}'), 'MEDIO_PAGO_NO_DISPONIBLE');

-- 9. Estados según medio de pago y comentario
select pg_temp.ok((public.crear_pedido(pg_temp.pedido(
  pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'),
  '{"medio_pago":"transferencia","modalidad":"envio","direccion":"Calle 1"}')) ->> 'estado') = 'pendiente_pago', 'transferencia → pendiente_pago');
select pg_temp.ok((public.crear_pedido(pg_temp.pedido(
  pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'),
  '{"comentario":"Sin cebolla, soy alérgica"}')) ->> 'estado') = 'pendiente_revision', 'comentario → pendiente_revision');

-- 10. Anónimo no puede leer ni insertar pedidos directamente
select pg_temp.ok((select count(*) from public.orders) = 0 and (select count(*) from public.customers) = 0, 'anon no ve pedidos');
do $$ begin
  insert into public.orders (menu_id, customer_id, slot_id, modalidad, envase, medio_pago, total_viandas, subtotal, total)
  values ('00000000-0000-4000-8000-000000000001', gen_random_uuid(), gen_random_uuid(), 'retiro', 'reutilizable', 'efectivo', 99, 0, 0);
  raise exception 'FALLÓ: anon insertó un pedido';
exception when insufficient_privilege then raise notice 'OK anon no inserta pedidos';
end $$;

-- 11. Anónimo ve el menú publicado, pero no la configuración interna
select pg_temp.ok((select count(*) from public.weekly_menu_items) = 8, 'menú público visible');
select pg_temp.ok((select count(*) from public.business_settings) = 0, 'configuración oculta');
select pg_temp.ok((select pedido_minimo from public.negocio_publico) = 5, 'negocio_publico visible');

-- 12. Seguimiento por token devuelve el pedido sin datos personales
reset role;
select pg_temp.ok((
  select public.seguimiento_pedido(token_seguimiento) ? 'items'
     and not public.seguimiento_pedido(token_seguimiento) ? 'telefono'
  from public.orders order by numero limit 1), 'seguimiento');

-- 13. Historial registrado al crear y al cambiar de estado
update public.orders set estado = 'en_preparacion' where numero = (select min(numero) from public.orders);
select pg_temp.ok((select count(*) from public.order_status_history) = (select count(*) from public.orders) + 1, 'historial');

-- 14. Cupo de franja: se llena y rechaza
update public.delivery_slots set capacidad = 12 where id = (select id from public.delivery_slots order by fecha, hora_inicio limit 1);
set local role anon;
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1')), 'FRANJA_COMPLETA');

-- 15. Menú cerrado rechaza pedidos
reset role;
update public.weekly_menus set pedidos_hasta = now() - interval '1 minute';
set local role anon;
select pg_temp.espera_error(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1')), 'PEDIDOS_CERRADOS');

-- 16. Cliente logueado ve solo sus pedidos
reset role;
insert into auth.users (id) values ('11111111-1111-4111-8111-111111111111'), ('22222222-2222-4222-8222-222222222222');
update public.weekly_menus set pedidos_hasta = null;
update public.delivery_slots set capacidad = 100;
set local role authenticated;
set local request.jwt.claim.sub = '11111111-1111-4111-8111-111111111111';
select public.crear_pedido(pg_temp.pedido(pg_temp.items('cuadril-al-horno','2','milanesa-de-suprema','2','tarta-de-calabaza','1'))) is not null as creado \gset
select pg_temp.ok((select count(*) from public.orders) = 1, 'cliente ve 1 pedido propio');
set local request.jwt.claim.sub = '22222222-2222-4222-8222-222222222222';
select pg_temp.ok((select count(*) from public.orders) = 0, 'otro cliente no lo ve');

-- 17. Staff (cocina) ve todos los pedidos pero no edita platos
reset role;
insert into public.user_roles values ('22222222-2222-4222-8222-222222222222', 'cocina');
set local role authenticated;
select pg_temp.ok((select count(*) from public.orders) > 1, 'cocina ve todos');
do $$ declare n int; begin
  update public.dishes set precio = 1; get diagnostics n = row_count;
  if n <> 0 then raise exception 'FALLÓ: cocina editó platos'; end if;
  raise notice 'OK cocina no edita platos';
end $$;

rollback;
