// Uso: PGHOST=… PGPORT=… PGUSER=… PGDATABASE=arrabal WEB=http://localhost:3100 node supabase/tests/e2e-pedido.js
// La web debe compilarse con NEXT_PUBLIC_SUPABASE_URL=http://supabase.test y cualquier clave.
// Prueba de punta a punta: la web habla con una "Supabase" falsa que ejecuta
// cada llamada como SQL real (rol anon) en el Postgres local.
const { chromium } = require('playwright');
const { execFileSync } = require('child_process');

function sql(q) {
  try {
    const out = execFileSync('psql', ['-d', process.env.PGDATABASE || 'arrabal', '-X', '-q', '-t', '-A',
      '-v', 'ON_ERROR_STOP=1', '-v', 'VERBOSITY=default', '-c', `set role anon; ${q}`], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
    return { ok: true, body: out.trim() || 'null' };
  } catch (e) {
    const err = String(e.stderr);
    const message = (err.match(/ERROR:\s+(.+)/) || [])[1]?.trim() || 'ERROR';
    const hint = (err.match(/HINT:\s+(.+)/) || [])[1]?.trim();
    return { ok: false, body: JSON.stringify({ message, hint }) };
  }
}
const lit = (s) => `$j$${s}$j$`;

function responder(url, method, body) {
  const u = new URL(url); const ruta = u.pathname.replace('/rest/v1/', '');
  if (ruta === 'weekly_menus')
    return sql(`select coalesce(json_agg(x),'[]') from (select m.id, (select coalesce(json_agg(json_build_object('dish_id', i.dish_id, 'dishes', json_build_object('slug', d.slug))),'[]') from weekly_menu_items i join dishes d on d.id=i.dish_id where i.menu_id=m.id) weekly_menu_items from weekly_menus m where estado='publicado' order by fecha_inicio desc limit 1) x`);
  if (ruta === 'franjas_disponibles') {
    const id = u.searchParams.get('menu_id').replace('eq.', '');
    return sql(`select coalesce(json_agg(f order by fecha, hora_inicio),'[]') from franjas_disponibles f where menu_id=${lit(id)}::uuid`);
  }
  if (ruta === 'negocio_publico') return sql(`select coalesce(json_agg(n),'[]') from negocio_publico n`);
  if (ruta === 'rpc/crear_pedido') return sql(`select crear_pedido(${lit(JSON.stringify(JSON.parse(body).p))}::jsonb)`);
  if (ruta === 'rpc/seguimiento_pedido') return sql(`select seguimiento_pedido(${lit(JSON.parse(body).p_token)}::uuid)`);
  return { ok: false, body: JSON.stringify({ message: 'RUTA_DESCONOCIDA ' + ruta }) };
}

(async () => {
  const b = await chromium.launch();
  const ctx = await b.newContext({ viewport: { width: 420, height: 900 } });
  const llamadas = [];
  await ctx.route('http://supabase.test/**', async (route) => {
    const r = route.request();
    const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*', 'access-control-allow-methods': '*' };
    if (r.method() === 'OPTIONS') return route.fulfill({ status: 204, headers: cors });
    const res = responder(r.url(), r.method(), r.postData());
    llamadas.push(new URL(r.url()).pathname + ' → ' + (res.ok ? 200 : 400));
    route.fulfill({ status: res.ok ? 200 : 400, headers: { ...cors, 'content-type': 'application/json' }, body: res.body });
  });
  await ctx.addInitScript(() => {
    sessionStorage.setItem('arrabal-intro-vista', '1');
    if (!localStorage.getItem('arrabal-carrito-v1'))
      localStorage.setItem('arrabal-carrito-v1', JSON.stringify({ 'cuadril-al-horno': 2, 'milanesa-de-suprema': 2, 'tarta-de-calabaza': 2 }));
  });
  const pg = await ctx.newPage();
  const errs = []; pg.on('pageerror', (e) => errs.push(e.message));
  await pg.goto((process.env.WEB || 'http://localhost:3100') + '', { waitUntil: 'networkidle' });
  await pg.getByRole('button', { name: /Ver tu pedido/ }).click();
  await pg.getByRole('button', { name: 'Continuar con la entrega' }).click();
  
  await pg.getByText(/Martes 8 · 10 a 12 h/).waitFor();
  const completo = await pg.getByText(/Martes 8 · 10 a 12 h · completo/).count();
  await pg.getByLabel('Nombre y apellido').fill('Ana Prueba');
  await pg.getByLabel('Teléfono / WhatsApp').fill('1122334455');
  await pg.locator('aside').getByText('Envío a domicilio', { exact: true }).click();
  await pg.getByLabel('Dirección de entrega').fill('Calle Falsa 123');
  await pg.locator('aside').getByText(/Miércoles 9 · 19 a 21 h/).click();
  await pg.locator('aside').getByText('Uso mi tupper reutilizable', { exact: true }).click();
  await pg.locator('aside').getByText('Transferencia bancaria', { exact: true }).click();
  await pg.screenshot({ path: require('os').tmpdir() + '/e2e-form.png', fullPage: false });
  await pg.getByRole('button', { name: 'Confirmar pedido' }).click();
  await pg.getByText(/Pedido N.º \d+/).waitFor({ timeout: 8000 });
  await pg.screenshot({ path: require('os').tmpdir() + '/e2e-confirmacion.png' });
  const texto = await pg.locator('aside').innerText();
  const href = await pg.getByRole('link', { name: 'Seguir mi pedido' }).getAttribute('href');
  await pg.goto((process.env.WEB || 'http://localhost:3100') + '' + href, { waitUntil: 'networkidle' });
  await pg.getByText(/Pedido N.º/).waitFor({ timeout: 8000 });
  await pg.screenshot({ path: require('os').tmpdir() + '/e2e-seguimiento.png' });
  const seg = await pg.locator('main').innerText();
  const enBase = sql("reset role; select json_build_object('n', count(*), 'total', max(total), 'estado', max(estado::text), 'dir', max(direccion)) from orders").body;
  console.log(JSON.stringify({ completo, alias: texto.includes('casa.arrabal.mp'), total: texto.match(/\$\s?[\d.]+/)?.[0], seguimientoOk: seg.includes('Esperando el pago') && seg.includes('Cuadril'), enBase, llamadas, errs }, null, 1));
  await b.close();
})();
