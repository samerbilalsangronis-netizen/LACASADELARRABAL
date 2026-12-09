"use client";

import { useEffect, useState } from "react";
import { useCarrito } from "./carrito/CarritoProvider";

const enlaces = [
  { href: "#menu", texto: "Menú semanal" },
  { href: "#como-funciona", texto: "Cómo funciona" },
  { href: "#entregas", texto: "Entregas" },
  { href: "#preguntas", texto: "Preguntas" },
];

export function Encabezado() {
  const { totalViandas, setAbierto } = useCarrito();
  const [solido, setSolido] = useState(false);
  const [menuAbierto, setMenuAbierto] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolido(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-colors duration-500 ${
        solido || menuAbierto
          ? "bg-bosque/95 backdrop-blur-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <a href="#inicio" className="flex items-center gap-3 text-crema">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/isotipo.svg" alt="" className="h-9 w-auto md:h-10" />
          <span className="versalitas whitespace-nowrap text-base leading-none sm:text-lg md:text-xl">
            La Casa del Arrabal
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {enlaces.map((e) => (
            <a
              key={e.href}
              href={e.href}
              className="text-sm text-crema/80 transition-colors hover:text-ventana"
            >
              {e.texto}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setAbierto(true)}
            className="relative flex items-center gap-2 whitespace-nowrap rounded-full border border-dorado/50 px-3 py-2 text-sm text-crema transition-colors hover:border-dorado sm:px-4"
            aria-label={`Ver tu pedido: ${totalViandas} viandas`}
          >
            <span className="hidden sm:inline">Tu pedido</span>
            <svg className="sm:hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9H3z" /></svg>
            <span
              className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs font-semibold transition-colors ${
                totalViandas > 0
                  ? "bg-ventana text-bosque"
                  : "bg-crema/10 text-crema/70"
              }`}
            >
              {totalViandas}
            </span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center text-crema md:hidden"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-expanded={menuAbierto}
            aria-label="Abrir menú"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {menuAbierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="border-t border-dorado/20 px-5 pb-6 md:hidden" aria-label="Móvil">
          {enlaces.map((e) => (
            <a
              key={e.href}
              href={e.href}
              onClick={() => setMenuAbierto(false)}
              className="block border-b border-crema/10 py-4 font-serif text-2xl text-crema"
            >
              {e.texto}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
