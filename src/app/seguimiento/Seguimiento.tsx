"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ESTADOS, etiquetaFranja, hayBase, seguirPedido, type Seguimiento as Datos } from "@/lib/pedidos";
import { precio, plural } from "@/lib/formato";

/** Línea de tiempo simplificada que ve el cliente. */
const ETAPAS = [
  { clave: "confirmado", nombre: "Confirmado", incluye: ["confirmado", "programado_produccion"] },
  { clave: "cocina", nombre: "En cocina", incluye: ["en_preparacion", "en_empaque"] },
  { clave: "listo", nombre: "Listo", incluye: ["listo", "en_reparto"] },
  { clave: "entregado", nombre: "Entregado", incluye: ["entregado", "retirado"] },
];

type Estado =
  | { tipo: "cargando" }
  | { tipo: "error"; mensaje: string }
  | { tipo: "ok"; pedido: Datos };

export function Seguimiento() {
  const [estado, setEstado] = useState<Estado>({ tipo: "cargando" });

  useEffect(() => {
    const token = new URLSearchParams(window.location.search).get("t") ?? "";
    const valido = /^[0-9a-f-]{36}$/i.test(token);
    Promise.resolve()
      .then(() => {
        if (!hayBase) throw new Error("El seguimiento de pedidos todavía no está activo.");
        if (!valido) throw new Error("El enlace de seguimiento no es válido.");
        return seguirPedido(token);
      })
      .then((pedido) => {
        if (!pedido) throw new Error("No encontramos ese pedido.");
        setEstado({ tipo: "ok", pedido });
      })
      .catch((e: Error) =>
        setEstado({
          tipo: "error",
          mensaje: e.message.startsWith("HTTP_") || e.message === "Failed to fetch"
            ? "No pudimos consultar el pedido. Probá de nuevo en un momento."
            : e.message,
        }),
      );
  }, []);

  return (
    <main className="min-h-dvh bg-papel px-5 py-16 text-bosque">
      <div className="mx-auto max-w-lg">
        <Link href="/" className="flex items-center gap-3 text-bosque">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/isotipo.svg" alt="" className="h-10 w-auto" />
          <span className="titulo text-xl">La Casa del Arrabal</span>
        </Link>

        {estado.tipo === "cargando" && <p className="mt-16 text-bosque/60">Buscando tu pedido…</p>}

        {estado.tipo === "error" && (
          <div className="mt-16">
            <h1 className="titulo text-4xl text-bosque">Uy.</h1>
            <p className="mt-3 text-bosque/70">{estado.mensaje}</p>
          </div>
        )}

        {estado.tipo === "ok" && <Detalle p={estado.pedido} />}
      </div>
    </main>
  );
}

function Detalle({ p }: { p: Datos }) {
  const info = ESTADOS[p.estado] ?? ESTADOS.recibido;
  const actual = ETAPAS.findIndex((e) => e.incluye.includes(p.estado));
  const cancelado = p.estado === "cancelado";
  return (
    <>
      <p className="rotulo mt-14 text-terracota">Pedido N.º {p.numero}</p>
      <h1 className="titulo mt-2 text-5xl text-bosque">{info.titulo}</h1>
      <p className="mt-3 text-bosque/70">{info.texto}</p>

      {!cancelado && (
        <ol className="mt-10 grid grid-cols-4 gap-2" aria-label="Avance del pedido">
          {ETAPAS.map((e, i) => {
            const hecho = actual >= i;
            return (
              <li key={e.clave} className="text-center">
                <div className={`h-2 rounded-full ${hecho ? "bg-terracota" : "bg-bosque/15"}`} />
                <p className={`mt-2 text-xs ${hecho ? "font-semibold text-bosque" : "text-bosque/50"}`}>
                  {e.nombre}
                </p>
              </li>
            );
          })}
        </ol>
      )}

      <div className="mt-10 rounded-2xl border border-bosque/15 bg-crema/60 p-6 text-bosque">
        <p className="rotulo text-bosque/60">{p.modalidad === "envio" ? "Entrega" : "Retiro"}</p>
        <p className="mt-1 font-semibold">{etiquetaFranja(p)}</p>
        <ul className="mt-5 space-y-1 text-sm">
          {p.items.map((i) => (
            <li key={i.nombre} className="flex justify-between gap-4">
              <span>{i.nombre}</span>
              <span className="tabular-nums">× {i.cantidad}</span>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex justify-between border-t border-bosque/15 pt-4">
          <span>{plural(p.total_viandas, "vianda", "viandas")}</span>
          <strong className="tabular-nums">{precio(p.total)}</strong>
        </div>
        {p.estado_pago === "pendiente" && p.estado === "pendiente_pago" && (
          <p className="mt-4 text-sm text-terracota-osc">Pago pendiente.</p>
        )}
      </div>
    </>
  );
}
