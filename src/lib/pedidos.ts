/**
 * Conexión con la base de pedidos (Supabase / PostgREST) usando fetch.
 * Si faltan las variables de entorno, `hayBase` es false y la web sigue con el
 * flujo sin backend (WhatsApp o formulario).
 *
 * Variables (Vercel → Settings → Environment Variables):
 *   NEXT_PUBLIC_SUPABASE_URL       https://xxxx.supabase.co
 *   NEXT_PUBLIC_SUPABASE_ANON_KEY  clave pública "anon" / "publishable"
 * Son públicas por diseño: la seguridad la ponen las políticas RLS y crear_pedido().
 */

const URL_BASE = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/$/, "") ?? "";
const CLAVE = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";

export const hayBase = Boolean(URL_BASE && CLAVE);

async function api<T>(ruta: string, init?: RequestInit): Promise<T> {
  const r = await fetch(`${URL_BASE}/rest/v1/${ruta}`, {
    ...init,
    headers: {
      apikey: CLAVE,
      Authorization: `Bearer ${CLAVE}`,
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });
  const cuerpo = await r.json().catch(() => null);
  if (!r.ok) throw new ErrorPedido(cuerpo?.message ?? `HTTP_${r.status}`, cuerpo?.hint);
  return cuerpo as T;
}

export class ErrorPedido extends Error {
  constructor(
    public codigo: string,
    public detalle?: string,
  ) {
    super(codigo);
  }
  /** Mensaje para mostrarle al cliente. */
  get paraCliente(): string {
    const m: Record<string, string> = {
      MENU_NO_DISPONIBLE: "El menú de esta semana todavía no está disponible.",
      PEDIDOS_CERRADOS: "Los pedidos de esta semana ya cerraron. ¡Te esperamos la próxima!",
      DATOS_INCOMPLETOS: this.detalle ?? "Faltan datos para tomar el pedido.",
      MEDIO_PAGO_NO_DISPONIBLE: "Ese medio de pago no está disponible por ahora.",
      PEDIDO_VACIO: "Tu pedido está vacío.",
      PLATO_NO_DISPONIBLE: "Uno de los platos ya no está disponible. Revisá tu pedido.",
      PLATO_REPETIDO: "Hay un plato repetido en el pedido.",
      CANTIDAD_INVALIDA: `Superaste el máximo por plato${this.detalle ? ` (${this.detalle})` : ""}.`,
      MINIMO_NO_ALCANZADO: this.detalle ?? "No llegaste al mínimo de viandas.",
      FRANJA_NO_DISPONIBLE: "Ese horario ya no está disponible. Elegí otro.",
      FRANJA_COMPLETA: "Ese horario se llenó. Elegí otro día u horario.",
    };
    return m[this.codigo] ?? "No pudimos registrar el pedido. Probá de nuevo en un momento.";
  }
}

export interface Franja {
  id: string;
  fecha: string; // 2026-12-08
  hora_inicio: string; // 10:00:00
  hora_fin: string;
  cupo: number;
}

export interface MenuActivo {
  id: string;
  dishIdPorSlug: Record<string, string>;
  franjas: Franja[];
  negocio: {
    whatsapp: string | null;
    transferencia_alias: string | null;
    transferencia_titular: string | null;
    transferencia_banco: string | null;
  } | null;
}

/** Menú publicado más reciente, sus platos y las franjas con cupo. */
export async function cargarMenuActivo(): Promise<MenuActivo> {
  const menus = await api<
    { id: string; weekly_menu_items: { dish_id: string; dishes: { slug: string } | null }[] }[]
  >(
    "weekly_menus?select=id,weekly_menu_items(dish_id,dishes(slug))&estado=eq.publicado&order=fecha_inicio.desc&limit=1",
  );
  const m = menus[0];
  if (!m) throw new ErrorPedido("MENU_NO_DISPONIBLE");
  const [franjas, negocio] = await Promise.all([
    api<Franja[]>(`franjas_disponibles?menu_id=eq.${m.id}&order=fecha,hora_inicio`),
    api<MenuActivo["negocio"][]>(
      "negocio_publico?select=whatsapp,transferencia_alias,transferencia_titular,transferencia_banco",
    ).catch(() => [null]),
  ]);
  const dishIdPorSlug: Record<string, string> = {};
  for (const i of m.weekly_menu_items ?? []) if (i.dishes) dishIdPorSlug[i.dishes.slug] = i.dish_id;
  return { id: m.id, dishIdPorSlug, franjas: franjas ?? [], negocio: negocio?.[0] ?? null };
}

export type Modalidad = "retiro" | "envio";
export type Envase = "reutilizable" | "descartable";
export type MedioPago = "efectivo" | "transferencia" | "debito" | "credito" | "mercado_pago";

export interface NuevoPedido {
  menu_id: string;
  slot_id: string;
  cliente: { nombre: string; telefono: string; email?: string };
  modalidad: Modalidad;
  direccion?: string;
  envase: Envase;
  medio_pago: MedioPago;
  sin_sal: boolean;
  comentario?: string;
  items: { dish_id: string; cantidad: number }[];
}

export interface PedidoCreado {
  id: string;
  numero: number;
  token_seguimiento: string;
  estado: string;
  estado_pago: string;
  total_viandas: number;
  total: number;
}

export function crearPedido(p: NuevoPedido) {
  return api<PedidoCreado>("rpc/crear_pedido", { method: "POST", body: JSON.stringify({ p }) });
}

export interface Seguimiento {
  numero: number;
  estado: string;
  estado_pago: string;
  total_viandas: number;
  total: number;
  modalidad: Modalidad;
  fecha: string;
  hora_inicio: string;
  hora_fin: string;
  items: { nombre: string; cantidad: number }[];
}

export function seguirPedido(token: string) {
  return api<Seguimiento | null>("rpc/seguimiento_pedido", {
    method: "POST",
    body: JSON.stringify({ p_token: token }),
  });
}

// ─── Presentación ────────────────────────────────────────────────────

const DIAS = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];

export function etiquetaFranja(f: Pick<Franja, "fecha" | "hora_inicio" | "hora_fin">) {
  const d = new Date(`${f.fecha}T12:00:00`);
  const h = (t: string) => t.slice(0, 5).replace(/:00$/, "");
  return `${DIAS[d.getDay()]} ${d.getDate()} · ${h(f.hora_inicio)} a ${h(f.hora_fin)} h`;
}

export const ESTADOS: Record<string, { titulo: string; texto: string }> = {
  recibido: { titulo: "Recibido", texto: "Tenemos tu pedido." },
  pendiente_revision: {
    titulo: "En revisión",
    texto: "Vamos a revisar tus comentarios y te escribimos para confirmar.",
  },
  pendiente_pago: { titulo: "Esperando el pago", texto: "Apenas se acredite, lo confirmamos." },
  confirmado: { titulo: "Confirmado", texto: "Tu pedido está confirmado." },
  programado_produccion: { titulo: "Programado", texto: "Ya está en la planificación de cocina." },
  en_preparacion: { titulo: "En preparación", texto: "Lo estamos cocinando." },
  en_empaque: { titulo: "Empacando", texto: "Lo estamos preparando para entregar." },
  listo: { titulo: "Listo", texto: "Tu pedido está listo." },
  en_reparto: { titulo: "En camino", texto: "Tu pedido salió para entregarse." },
  entregado: { titulo: "Entregado", texto: "¡Que lo disfrutes!" },
  retirado: { titulo: "Retirado", texto: "¡Que lo disfrutes!" },
  cancelado: { titulo: "Cancelado", texto: "Este pedido fue cancelado." },
};
