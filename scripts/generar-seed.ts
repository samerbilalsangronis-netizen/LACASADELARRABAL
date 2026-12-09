// Genera supabase/seed.sql a partir de src/data/menu.ts (menú de la semana en curso).
// Uso: node scripts/generar-seed.ts > supabase/seed.sql
import { menu } from "../src/data/menu.ts";

const q = (s: string | null | undefined) =>
  s == null ? "null" : `'${String(s).replace(/'/g, "''")}'`;

const out: string[] = [];
out.push("-- Generado por scripts/generar-seed.ts — no editar a mano.");
out.push("insert into public.business_settings (id) values (1) on conflict do nothing;");
menu.categorias.forEach((c, i) =>
  out.push(
    `insert into public.menu_categories (id, nombre, descripcion, orden, activa) values (${q(c.id)}, ${q(c.nombre)}, ${q(c.descripcion)}, ${i}, ${c.disponible ? "true" : "false"}) on conflict (id) do nothing;`,
  ),
);
for (const v of menu.viandas) {
  out.push(
    `insert into public.dishes (slug, categoria_id, nombre, descripcion, foto_url, foto_provisional, precio, max_por_cliente) values (${q(v.id)}, ${q(v.categoria)}, ${q(v.nombre)}, ${q(v.descripcion)}, ${q(v.foto)}, ${v.fotoProvisional ? "true" : "false"}, ${v.precio}, ${v.maxPorPedido}) on conflict (slug) do nothing;`,
  );
}
out.push(`
insert into public.weekly_menus (id, nombre, fecha_inicio, fecha_fin, estado, pedidos_hasta)
values ('00000000-0000-4000-8000-000000000001', ${q(menu.semana)}, '2026-12-08', '2026-12-10', 'publicado', null)
on conflict (id) do nothing;

insert into public.weekly_menu_items (menu_id, dish_id, orden)
select '00000000-0000-4000-8000-000000000001', d.id, s.orden
from unnest(array[${menu.viandas.map((v) => q(v.id)).join(", ")}]) with ordinality s(slug, orden)
join public.dishes d on d.slug = s.slug
on conflict do nothing;

insert into public.delivery_slots (menu_id, fecha, hora_inicio, hora_fin, capacidad)
select '00000000-0000-4000-8000-000000000001', f::date, h.ini, h.fin, 60
from generate_series('2026-12-08'::date, '2026-12-10'::date, interval '1 day') f,
     (values ('10:00'::time, '12:00'::time), ('19:00'::time, '21:00'::time)) h(ini, fin)
on conflict do nothing;`);
console.log(out.join("\n"));
