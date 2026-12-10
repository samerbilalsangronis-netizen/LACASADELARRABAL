"use client";

import { useEffect, useState } from "react";
import { useCarrito } from "./carrito/CarritoProvider";

const enlaces = [
  { href: "#menu", texto: "Menú" },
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
      className={`fixed inset-x-0 top-0 z-40 text-marfil transition-[background-color,box-shadow] duration-500 ${
        solido || menuAbierto ? "bg-noche/95 shadow-[0_1px_0_var(--color-oro-osc)] backdrop-blur-sm" : ""
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20">
        <a href="#inicio" className="flex items-center gap-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            id="marca-header"
            src="/brand/isotipo.svg"
            alt=""
            width={44}
            height={40}
            className="h-10 w-auto md:h-11"
          />
          <span className="titulo whitespace-nowrap text-lg leading-none md:text-xl">
            La Casa del Arrabal
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {enlaces.map((e) => (
            <a
              key={e.href}
              href={e.href}
              className="text-sm font-medium text-marfil/80 transition-colors hover:text-oro"
            >
              {e.texto}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setAbierto(true)}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-rojo px-3 py-2 text-sm font-medium text-marfil shadow-[inset_0_0_0_1.5px_var(--color-oro)] transition-colors hover:bg-rojo-osc sm:px-4"
            aria-label={`Ver tu pedido: ${totalViandas} viandas`}
          >
            <span className="hidden sm:inline">Tu pedido</span>
            <svg className="sm:hidden" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true"><path d="M3 11 12 4l9 7v9H3z" /></svg>
            <span
              className={`grid h-6 min-w-6 place-items-center rounded-full px-1.5 text-xs font-bold ${
                totalViandas > 0 ? "bg-oro text-noche" : "bg-marfil/15 text-marfil/80"
              }`}
            >
              {totalViandas}
            </span>
          </button>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center md:hidden"
            onClick={() => setMenuAbierto((v) => !v)}
            aria-expanded={menuAbierto}
            aria-label="Abrir menú"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {menuAbierto ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 8h16M4 16h16" />}
            </svg>
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="border-t border-oro/20 px-5 pb-6 md:hidden" aria-label="Móvil">
          {enlaces.map((e) => (
            <a
              key={e.href}
              href={e.href}
              onClick={() => setMenuAbierto(false)}
              className="titulo block border-b border-oro/15 py-4 text-3xl"
            >
              {e.texto}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
