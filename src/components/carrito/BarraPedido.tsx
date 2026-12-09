"use client";

import { AnimatePresence, motion } from "motion/react";
import { menu } from "@/data/menu";
import { precio, plural } from "@/lib/formato";
import { useCarrito } from "./CarritoProvider";

/** Barra inferior persistente (§11): total, importe y cuánto falta para el mínimo. */
export function BarraPedido() {
  const { totalViandas, totalImporte, faltan, setAbierto, abierto } = useCarrito();
  const visible = totalViandas > 0 && !abierto;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: "110%" }}
          animate={{ y: 0 }}
          exit={{ y: "110%" }}
          transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-ventana/40 bg-bosque text-papel"
        >
          <div className="mx-auto flex max-w-6xl items-center gap-4 px-5 py-3 md:py-4">
            <div className="min-w-0 flex-1">
              <p className="text-sm md:text-base">
                Llevás <strong className="font-semibold">{plural(totalViandas, "vianda", "viandas")}</strong>
                <span className="text-papel/60"> · {precio(totalImporte)}</span>
              </p>
              <p className="mt-0.5 text-xs text-papel/70 md:text-sm">
                {faltan > 0
                  ? `Agregá ${faltan} más para completar tu pedido mínimo de ${menu.pedidoMinimo}.`
                  : "¡Listo! Ya podés completar tu pedido."}
              </p>
              <div className="mt-2 h-0.5 w-full max-w-xs bg-papel/10" aria-hidden="true">
                <motion.div
                  className="h-full bg-ventana"
                  animate={{ width: `${Math.min(100, (totalViandas / menu.pedidoMinimo) * 100)}%` }}
                  transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
                />
              </div>
            </div>
            <button
              type="button"
              onClick={() => setAbierto(true)}
              className={`shrink-0 rounded-full px-5 py-3 text-sm font-medium transition-colors ${
                faltan > 0
                  ? "border border-papel/30 text-papel hover:border-papel"
                  : "bg-ventana text-bosque hover:bg-papel"
              }`}
            >
              {faltan > 0 ? "Ver pedido" : "Continuar"}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
