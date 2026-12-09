-- Generado por scripts/generar-seed.ts — no editar a mano.
insert into public.business_settings (id) values (1) on conflict do nothing;
insert into public.menu_categories (id, nombre, descripcion, orden, activa) values ('equilibrado', 'Equilibrado', 'Comida casera, con verduras de estación y pensada por nutricionistas.', 0, true) on conflict (id) do nothing;
insert into public.menu_categories (id, nombre, descripcion, orden, activa) values ('keto', 'Keto', 'Viandas de la modalidad cetogénica.', 1, false) on conflict (id) do nothing;
insert into public.menu_categories (id, nombre, descripcion, orden, activa) values ('vegano', 'Vegano', 'Preparaciones 100 % de origen vegetal.', 2, false) on conflict (id) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('cuadril-al-horno', 'equilibrado', 'Cuadril al horno con chimichurri', 'Cuadril tierno en láminas finas con chimichurri casero, berenjenas y morrones grillados y papas al romero.', '/viandas/01-cuadril-al-horno.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('milanesa-de-suprema', 'equilibrado', 'Milanesa crocante de suprema', 'Rebozada en avena y sésamo y horneada, con calabaza asada, chauchas salteadas y papas rústicas.', '/viandas/02-milanesa-de-pollo.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('arrollado-de-suprema', 'equilibrado', 'Arrollado de suprema', 'Relleno de zanahoria, morrón y cebolla salteados, con arroz yamaní primavera (choclo y arvejas).', '/viandas/03-arrollado-de-pollo.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('albondigas-de-cuadril', 'equilibrado', 'Albóndigas caseras de cuadril', 'Con zanahoria, en salsa de morrones asados, sobre quinoa con cebolla de verdeo.', '/viandas/04-albondigas-con-quinoa.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('solomillo-a-la-naranja', 'equilibrado', 'Solomillo de cerdo a la naranja', 'Glaseado con naranja y jengibre, con cuscús de zanahoria, morrón y cebolla asados.', '/viandas/05-solomillo-de-cerdo.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('tarta-de-calabaza', 'equilibrado', 'Tarta integral de calabaza', 'Masa integral casera rellena de calabaza asada y cebolla, con suprema grillada.', '/viandas/06-tarta-de-calabaza-y-pollo.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('canelones-ricota-espinaca', 'equilibrado', 'Canelones de ricota y espinaca', 'Crepes integrales rellenos de ricota y espinaca, con salsa de tomates asados y albahaca fresca.', '/viandas/07-canelones-de-ricota-y-espinaca.webp', true, 11500, 2) on conflict (slug) do nothing;
insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values ('merluza-en-papillote', 'equilibrado', 'Merluza en papillote', 'Cocida en su jugo con tomate, limón y hierbas frescas, con ensalada tibia de garbanzos, chauchas y cebolla morada.', '/viandas/08-merluza-en-papillote.webp', true, 11500, 2) on conflict (slug) do nothing;

insert into public.weekly_menus (id, nombre, fecha_inicio, fecha_fin, estado, pedidos_hasta)
values ('00000000-0000-4000-8000-000000000001', 'Semana del 8 al 10 de diciembre', '2026-12-08', '2026-12-10', 'publicado', null)
on conflict (id) do nothing;

insert into public.weekly_menu_items (menu_id, dish_id, orden)
select '00000000-0000-4000-8000-000000000001', d.id, s.orden
from unnest(array['cuadril-al-horno', 'milanesa-de-suprema', 'arrollado-de-suprema', 'albondigas-de-cuadril', 'solomillo-a-la-naranja', 'tarta-de-calabaza', 'canelones-ricota-espinaca', 'merluza-en-papillote']) with ordinality s(slug, orden)
join public.dishes d on d.slug = s.slug
on conflict do nothing;

insert into public.delivery_slots (menu_id, fecha, hora_inicio, hora_fin, capacidad)
select '00000000-0000-4000-8000-000000000001', f::date, h.ini, h.fin, 60
from generate_series('2026-12-08'::date, '2026-12-10'::date, interval '1 day') f,
     (values ('10:00'::time, '12:00'::time), ('19:00'::time, '21:00'::time)) h(ini, fin)
on conflict do nothing;
