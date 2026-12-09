"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { menu, type Vianda } from "@/data/menu";

type Cantidades = Record<string, number>;

interface CarritoValor {
  cantidades: Cantidades;
  items: { vianda: Vianda; cantidad: number }[];
  totalViandas: number;
  totalImporte: number;
  faltan: number;
  abierto: boolean;
  setAbierto: (v: boolean) => void;
  cambiar: (id: string, delta: number) => void;
  vaciar: () => void;
}

const CarritoContext = createContext<CarritoValor | null>(null);
const CLAVE = "arrabal-carrito-v1";

export function CarritoProvider({ children }: { children: ReactNode }) {
  const [cantidades, setCantidades] = useState<Cantidades>({});
  const [abierto, setAbierto] = useState(false);
  const [cargado, setCargado] = useState(false);

  // El carrito temporal vive en localStorage (permitido por el §35 del prompt maestro).
  useEffect(() => {
    try {
      const guardado = localStorage.getItem(CLAVE);
      // Se lee después de hidratar para no desajustar el HTML del servidor.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (guardado) setCantidades(JSON.parse(guardado));
    } catch {
      /* carrito corrupto: se ignora */
    }
    setCargado(true);
  }, []);

  useEffect(() => {
    if (cargado) localStorage.setItem(CLAVE, JSON.stringify(cantidades));
  }, [cantidades, cargado]);

  const cambiar = useCallback((id: string, delta: number) => {
    const vianda = menu.viandas.find((v) => v.id === id);
    if (!vianda) return;
    setCantidades((prev) => {
      const actual = prev[id] ?? 0;
      const nueva = Math.max(0, Math.min(vianda.maxPorPedido, actual + delta));
      const next = { ...prev, [id]: nueva };
      if (nueva === 0) delete next[id];
      return next;
    });
  }, []);

  const vaciar = useCallback(() => setCantidades({}), []);

  const valor = useMemo<CarritoValor>(() => {
    const items = menu.viandas
      .filter((v) => (cantidades[v.id] ?? 0) > 0)
      .map((vianda) => ({ vianda, cantidad: cantidades[vianda.id] }));
    const totalViandas = items.reduce((s, i) => s + i.cantidad, 0);
    const totalImporte = items.reduce(
      (s, i) => s + i.cantidad * i.vianda.precio,
      0,
    );
    return {
      cantidades,
      items,
      totalViandas,
      totalImporte,
      faltan: Math.max(0, menu.pedidoMinimo - totalViandas),
      abierto,
      setAbierto,
      cambiar,
      vaciar,
    };
  }, [cantidades, abierto, cambiar, vaciar]);

  return (
    <CarritoContext.Provider value={valor}>{children}</CarritoContext.Provider>
  );
}

export function useCarrito() {
  const ctx = useContext(CarritoContext);
  if (!ctx) throw new Error("useCarrito debe usarse dentro de CarritoProvider");
  return ctx;
}
