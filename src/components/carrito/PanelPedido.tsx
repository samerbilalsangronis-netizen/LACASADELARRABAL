"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { menu } from "@/data/menu";
import { negocio } from "@/data/negocio";
import { precio, plural } from "@/lib/formato";
import {
  cargarMenuActivo,
  crearPedido,
  ErrorPedido,
  ESTADOS,
  etiquetaFranja,
  hayBase,
  type Envase,
  type MedioPago,
  type MenuActivo,
  type Modalidad,
  type PedidoCreado,
} from "@/lib/pedidos";
import { useCarrito } from "./CarritoProvider";

const MODALIDAD: Record<string, Modalidad> = {
  "Retiro por el local": "retiro",
  "Envío a domicilio": "envio",
};
const ENVASE: Record<string, Envase> = {
  "Uso mi tupper reutilizable": "reutilizable",
  "Envase descartable": "descartable",
};
const PAGO: Record<string, MedioPago> = {
  Efectivo: "efectivo",
  "Transferencia bancaria": "transferencia",
  "Tarjeta de débito": "debito",
  "Tarjeta de crédito": "credito",
};

type Remoto =
  | { estado: "inactivo" }
  | { estado: "cargando" }
  | { estado: "listo"; menu: MenuActivo }
  | { estado: "error"; mensaje: string };

interface Datos {
  nombre: string;
  telefono: string;
  modalidad: string;
  direccion: string;
  dia: string;
  franja: string;
  /** Franja elegida cuando los pedidos van a la base. */
  slot: string;
  envase: string;
  pago: string;
  sinSal: boolean;
  comentario: string;
}

const inicial: Datos = {
  nombre: "",
  telefono: "",
  modalidad: "",
  direccion: "",
  dia: "",
  franja: "",
  slot: "",
  envase: "",
  pago: "",
  sinSal: false,
  comentario: "",
};

/**
 * Panel del pedido. Fase 1 (sin backend): el pedido se envía por WhatsApp con un
 * mensaje prearmado o, si todavía no hay número cargado, se copia el resumen y se
 * abre el formulario actual de Tally. Con la base configurada (ver src/lib/pedidos.ts)
 * el pedido se registra en Supabase, que valida precios, mínimos y cupos.
 */
export function PanelPedido() {
  const { abierto, setAbierto, items, totalViandas, totalImporte, faltan, cambiar, vaciar } =
    useCarrito();
  const [remoto, setRemoto] = useState<Remoto>({ estado: "inactivo" });
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");
  const [creado, setCreado] = useState<PedidoCreado | null>(null);
  const conBase = remoto.estado === "listo" ? remoto.menu : null;
  const [pasoElegido, setPaso] = useState<"resumen" | "datos" | "enviado">("resumen");
  const paso =
    pasoElegido === "enviado"
      ? creado && items.length > 0
        ? "resumen" // pedido registrado y el carrito volvió a llenarse: pedido nuevo
        : "enviado"
      : items.length === 0
        ? "resumen"
        : pasoElegido;

  async function cargarRemoto() {
    if (!hayBase) return;
    setRemoto({ estado: "cargando" });
    try {
      setRemoto({ estado: "listo", menu: await cargarMenuActivo() });
    } catch (e) {
      setRemoto({
        estado: "error",
        mensaje: e instanceof ErrorPedido ? e.paraCliente : "No pudimos conectar con el sistema de pedidos.",
      });
    }
  }

  function continuar() {
    setPaso("datos");
    if (remoto.estado !== "listo") cargarRemoto();
  }
  const [datos, setDatos] = useState<Datos>(inicial);
  const [copiado, setCopiado] = useState(false);

  useEffect(() => {
    if (!abierto) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [abierto, setAbierto]);


  const set = <K extends keyof Datos>(k: K, v: Datos[K]) =>
    setDatos((d) => ({ ...d, [k]: v }));

  function mensaje() {
    const lineas = [
      `¡Hola! Quiero hacer un pedido — ${menu.semana}`,
      "",
      ...items.map((i) => `• ${i.cantidad} × ${i.vianda.nombre}`),
      "",
      `Total: ${plural(totalViandas, "vianda", "viandas")} — ${precio(totalImporte)}`,
      datos.sinSal ? "Sin sal: sí" : "",
      "",
      `Nombre: ${datos.nombre}`,
      `Teléfono: ${datos.telefono}`,
      `Entrega: ${datos.modalidad}${datos.direccion ? ` — ${datos.direccion}` : ""}`,
      `Día: ${datos.dia} · ${datos.franja}`,
      `Envase: ${datos.envase}`,
      `Pago: ${datos.pago}`,
      datos.comentario ? `Comentario: ${datos.comentario}` : "",
    ];
    return lineas.filter((l, i, a) => !(l === "" && a[i - 1] === "")).join("\n");
  }

  async function enviarABase(menuActivo: MenuActivo) {
    setEnviando(true);
    setErrorEnvio("");
    try {
      const r = await crearPedido({
        menu_id: menuActivo.id,
        slot_id: datos.slot,
        cliente: { nombre: datos.nombre.trim(), telefono: datos.telefono.trim() },
        modalidad: MODALIDAD[datos.modalidad],
        direccion: MODALIDAD[datos.modalidad] === "envio" ? datos.direccion.trim() : undefined,
        envase: ENVASE[datos.envase],
        medio_pago: PAGO[datos.pago],
        sin_sal: datos.sinSal,
        comentario: datos.comentario.trim() || undefined,
        items: items.map((i) => ({
          dish_id: menuActivo.dishIdPorSlug[i.vianda.id] ?? i.vianda.id,
          cantidad: i.cantidad,
        })),
      });
      setCreado(r);
      vaciar();
      setPaso("enviado");
    } catch (err) {
      const e = err instanceof ErrorPedido ? err : new ErrorPedido("RED");
      setErrorEnvio(e.paraCliente);
      if (e.codigo === "FRANJA_COMPLETA" || e.codigo === "FRANJA_NO_DISPONIBLE") {
        set("slot", "");
        cargarRemoto();
      }
    } finally {
      setEnviando(false);
    }
  }

  async function enviar(e: FormEvent) {
    e.preventDefault();
    if (conBase) return enviarABase(conBase);
    const texto = mensaje();
    if (negocio.whatsapp) {
      window.open(
        `https://wa.me/${negocio.whatsapp}?text=${encodeURIComponent(texto)}`,
        "_blank",
        "noopener",
      );
    } else {
      try {
        await navigator.clipboard.writeText(texto);
        setCopiado(true);
      } catch {
        setCopiado(false);
      }
      window.open(negocio.formularioPedidos, "_blank", "noopener");
    }
    setPaso("enviado");
  }

  const esEnvio = datos.modalidad === "Envío a domicilio";

  return (
    <AnimatePresence>
      {abierto && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-bosque/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setAbierto(false)}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Tu pedido"
            className="fixed inset-y-0 right-0 z-50 flex w-full max-w-md flex-col bg-papel text-bosque shadow-[inset_5px_0_0_var(--color-oro)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
          >
            <div className="flex items-center justify-between border-b border-bosque/15 px-6 py-5">
              <div>
                <p className="rotulo text-terracota">{menu.semana}</p>
                <h2 className="titulo mt-1 text-4xl text-bosque">Tu pedido</h2>
              </div>
              <button
                type="button"
                onClick={() => setAbierto(false)}
                className="grid h-10 w-10 place-items-center rounded-full text-bosque hover:bg-bosque/5"
                aria-label="Cerrar"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18" /></svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6">
              {items.length === 0 && paso !== "enviado" && (
                <div className="py-16 text-center">
                  <p className="titulo text-2xl text-bosque">Todavía no elegiste viandas.</p>
                  <a
                    href="#menu"
                    onClick={() => setAbierto(false)}
                    className="mt-6 inline-block text-sm text-bosque underline decoration-terracota underline-offset-4"
                  >
                    Ver el menú de la semana
                  </a>
                </div>
              )}

              {items.length > 0 && paso === "resumen" && (
                <ul className="divide-y divide-bosque/10">
                  {items.map(({ vianda, cantidad }) => (
                    <li key={vianda.id} className="flex gap-4 py-4">
                      <div className="relative h-20 w-16 shrink-0 overflow-hidden bg-bosque">
                        <Image src={vianda.foto} alt="" fill sizes="64px" className="object-cover" />
                      </div>
                      <div className="flex-1">
                        <p className="titulo text-lg leading-tight text-bosque">{vianda.nombre}</p>
                        <p className="mt-1 text-sm text-bosque/60">{precio(vianda.precio)} c/u</p>
                        <div className="mt-2 flex items-center gap-3">
                          <button type="button" onClick={() => cambiar(vianda.id, -1)} className="h-7 w-7 rounded-full border border-bosque/30 text-bosque" aria-label={`Quitar una ${vianda.nombre}`}>−</button>
                          <span className="tabular-nums">{cantidad}</span>
                          <button type="button" onClick={() => cambiar(vianda.id, 1)} disabled={cantidad >= vianda.maxPorPedido} className="h-7 w-7 rounded-full border border-bosque/30 text-bosque disabled:opacity-30" aria-label={`Agregar una ${vianda.nombre}`}>+</button>
                        </div>
                      </div>
                      <p className="text-bosque tabular-nums">{precio(vianda.precio * cantidad)}</p>
                    </li>
                  ))}
                </ul>
              )}

              {items.length > 0 && paso === "datos" && (
                <form id="form-pedido" onSubmit={enviar} className="space-y-6">
                  <Campo label="Nombre y apellido">
                    <input required value={datos.nombre} onChange={(e) => set("nombre", e.target.value)} className={inputCls} autoComplete="name" />
                  </Campo>
                  <Campo label="Teléfono / WhatsApp">
                    <input required type="tel" value={datos.telefono} onChange={(e) => set("telefono", e.target.value)} className={inputCls} autoComplete="tel" />
                  </Campo>
                  <Opciones label="Modalidad de entrega" opciones={negocio.modalidadesEntrega} valor={datos.modalidad} onChange={(v) => set("modalidad", v)} />
                  {esEnvio && (
                    <Campo label="Dirección de entrega">
                      <input required value={datos.direccion} onChange={(e) => set("direccion", e.target.value)} className={inputCls} autoComplete="street-address" />
                    </Campo>
                  )}
                  {remoto.estado === "cargando" && (
                    <p className="text-sm text-bosque/60">Buscando días y horarios disponibles…</p>
                  )}
                  {remoto.estado === "error" && (
                    <p role="alert" className="rounded-lg bg-crema px-4 py-3 text-sm text-bosque">
                      {remoto.mensaje} Igual podés enviarnos el pedido{" "}
                      {negocio.whatsapp ? "por WhatsApp" : "con el formulario"}.
                    </p>
                  )}
                  {conBase ? (
                    <Opciones
                      label="Día y horario de entrega"
                      opciones={conBase.franjas.map((f) => f.id)}
                      etiqueta={(id) => {
                        const f = conBase.franjas.find((x) => x.id === id)!;
                        return etiquetaFranja(f) + (f.cupo < totalViandas ? " · completo" : "");
                      }}
                      deshabilitada={(id) => (conBase.franjas.find((x) => x.id === id)?.cupo ?? 0) < totalViandas}
                      valor={datos.slot}
                      onChange={(v) => set("slot", v)}
                    />
                  ) : remoto.estado !== "cargando" ? (
                    <>
                      <Opciones label="Día de entrega" opciones={menu.diasEntrega} valor={datos.dia} onChange={(v) => set("dia", v)} />
                      <Opciones label="Horario" opciones={menu.franjas} valor={datos.franja} onChange={(v) => set("franja", v)} />
                    </>
                  ) : null}
                  <Opciones label="Envase" opciones={negocio.envases} valor={datos.envase} onChange={(v) => set("envase", v)} />
                  <Opciones label="Método de pago" opciones={negocio.mediosDePago} valor={datos.pago} onChange={(v) => set("pago", v)} />
                  <label className="flex cursor-pointer items-center gap-3 text-bosque">
                    <input type="checkbox" checked={datos.sinSal} onChange={(e) => set("sinSal", e.target.checked)} className="h-5 w-5 accent-bosque" />
                    Quiero mis viandas sin sal
                  </label>
                  <Campo label="Modificaciones o comentarios (opcional)">
                    <textarea rows={3} value={datos.comentario} onChange={(e) => set("comentario", e.target.value)} className={inputCls} placeholder="Alergias, ingredientes que no comés, etc." />
                  </Campo>
                </form>
              )}

              {paso === "enviado" && creado && (
                <Confirmacion pedido={creado} medio={datos.pago} negocioRemoto={conBase?.negocio ?? null} />
              )}

              {paso === "enviado" && !creado && (
                <div className="py-10 text-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/brand/isotipo.svg" alt="" className="mx-auto h-24 w-auto" />
                  <p className="mt-6 titulo text-3xl text-bosque">¡Gracias!</p>
                  {negocio.whatsapp ? (
                    <p className="mt-3 text-bosque/70">Te abrimos WhatsApp con tu pedido listo para enviar.</p>
                  ) : (
                    <p className="mt-3 text-bosque/70">
                      {copiado ? "Copiamos el resumen de tu pedido. " : ""}
                      Te abrimos nuestro formulario para confirmarlo: completalo con las mismas viandas.
                    </p>
                  )}
                  <a href={negocio.formularioPedidos} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-sm text-bosque underline decoration-terracota underline-offset-4">
                    Abrir el formulario de nuevo
                  </a>
                </div>
              )}
            </div>

            {items.length > 0 && paso !== "enviado" && (
              <div className="border-t border-bosque/15 bg-papel px-6 py-5">
                <div className="flex items-baseline justify-between">
                  <span className="text-bosque/70">{plural(totalViandas, "vianda", "viandas")}</span>
                  <span className="titulo text-2xl text-bosque tabular-nums">{precio(totalImporte)}</span>
                </div>
                {faltan > 0 && (
                  <p className="mt-2 text-sm text-bosque/70">
                    Agregá {faltan} más para llegar al mínimo de {menu.pedidoMinimo}.
                  </p>
                )}
                {errorEnvio && paso === "datos" && (
                  <p role="alert" className="mt-3 rounded-lg bg-terracota/10 px-4 py-3 text-sm text-terracota-osc">
                    {errorEnvio}
                  </p>
                )}
                {paso === "resumen" ? (
                  <button
                    type="button"
                    disabled={faltan > 0}
                    onClick={continuar}
                    className="mt-4 w-full rounded-full bg-terracota py-4 font-semibold text-papel shadow-[3px_3px_0_var(--color-bosque)] transition-colors hover:bg-terracota-osc disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Continuar con la entrega
                  </button>
                ) : (
                  <div className="mt-4 flex gap-3">
                    <button type="button" onClick={() => setPaso("resumen")} className="rounded-full border border-bosque/30 px-5 py-4 text-bosque">
                      Volver
                    </button>
                    <button
                      type="submit"
                      form="form-pedido"
                      disabled={enviando || remoto.estado === "cargando"}
                      className="flex-1 rounded-full bg-terracota py-4 font-semibold text-papel shadow-[3px_3px_0_var(--color-bosque)] transition-colors hover:bg-terracota-osc disabled:opacity-50"
                    >
                      {enviando
                        ? "Enviando…"
                        : conBase || !negocio.whatsapp
                          ? "Confirmar pedido"
                          : "Enviar por WhatsApp"}
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

const inputCls =
  "mt-2 w-full border-b border-bosque/30 bg-transparent py-2 text-bosque outline-none transition-colors focus:border-terracota";

function Campo({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="rotulo text-bosque/60">{label}</span>
      {children}
    </label>
  );
}

function Opciones({
  label,
  opciones,
  valor,
  onChange,
  etiqueta = (o) => o,
  deshabilitada = () => false,
}: {
  label: string;
  opciones: string[];
  valor: string;
  onChange: (v: string) => void;
  etiqueta?: (o: string) => string;
  deshabilitada?: (o: string) => boolean;
}) {
  return (
    <fieldset>
      <legend className="rotulo text-bosque/60">{label}</legend>
      <div className="mt-3 flex flex-wrap gap-2">
        {opciones.map((o) => (
          <label
            key={o}
            className={`rounded-full border px-4 py-2 text-sm transition-colors ${
              deshabilitada(o)
                ? "cursor-not-allowed border-bosque/10 text-bosque/35 line-through"
                : valor === o
                  ? "cursor-pointer border-bosque bg-bosque text-papel"
                  : "cursor-pointer border-bosque/25 text-bosque hover:border-bosque/60"
            }`}
          >
            <input
              type="radio"
              name={label}
              value={o}
              checked={valor === o}
              onChange={() => onChange(o)}
              disabled={deshabilitada(o)}
              required
              className="sr-only"
            />
            {etiqueta(o)}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function Confirmacion({
  pedido,
  medio,
  negocioRemoto,
}: {
  pedido: PedidoCreado;
  medio: string;
  negocioRemoto: MenuActivo["negocio"];
}) {
  const estado = ESTADOS[pedido.estado] ?? ESTADOS.recibido;
  const whatsapp = negocioRemoto?.whatsapp || negocio.whatsapp;
  const alias = negocioRemoto?.transferencia_alias;
  const seguimiento = `/seguimiento?t=${pedido.token_seguimiento}`;
  const aviso = `¡Hola! Hice el pedido N.º ${pedido.numero} (${plural(pedido.total_viandas, "vianda", "viandas")}, ${precio(pedido.total)}).`;
  return (
    <div className="py-8 text-center">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/isotipo.svg" alt="" className="mx-auto h-24 w-auto" />
      <p className="rotulo mt-6 text-terracota">Pedido N.º {pedido.numero}</p>
      <p className="titulo mt-2 text-3xl text-bosque">¡Gracias! {estado.titulo}.</p>
      <p className="mt-3 text-bosque/70">{estado.texto}</p>
      <p className="mt-4 text-bosque">
        {plural(pedido.total_viandas, "vianda", "viandas")} · <strong>{precio(pedido.total)}</strong>
      </p>

      {PAGO[medio] === "transferencia" && (
        <div className="mx-auto mt-6 max-w-xs rounded-xl border border-bosque/20 bg-crema px-5 py-4 text-left text-sm text-bosque">
          <p className="font-semibold">Datos para transferir</p>
          {alias ? (
            <>
              <p className="mt-2">
                Alias: <strong className="select-all">{alias}</strong>
              </p>
              {negocioRemoto?.transferencia_titular && <p>Titular: {negocioRemoto.transferencia_titular}</p>}
              {negocioRemoto?.transferencia_banco && <p>Banco: {negocioRemoto.transferencia_banco}</p>}
            </>
          ) : (
            <p className="mt-2">Te los enviamos por WhatsApp en un rato.</p>
          )}
          <p className="mt-2 text-bosque/70">Cuando transfieras, mandanos el comprobante con tu número de pedido.</p>
        </div>
      )}

      <div className="mt-8 flex flex-col items-center gap-3">
        <a
          href={seguimiento}
          className="rounded-full bg-bosque px-6 py-3 font-semibold text-papel"
        >
          Seguir mi pedido
        </a>
        {whatsapp && (
          <a
            href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(aviso)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-bosque underline decoration-terracota underline-offset-4"
          >
            Avisarnos por WhatsApp
          </a>
        )}
        <p className="text-xs text-bosque/50">Guardá el enlace de seguimiento para ver el estado cuando quieras.</p>
      </div>
    </div>
  );
}
