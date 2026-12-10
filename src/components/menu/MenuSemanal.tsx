"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { menu, type CategoriaId, type Vianda } from "@/data/menu";
import { negocio } from "@/data/negocio";
import { precio } from "@/lib/formato";
import CircularText from "@/components/bits/CircularText";
import ClickSpark from "@/components/bits/ClickSpark";
import { useCarrito } from "../carrito/CarritoProvider";
import { Divisor } from "../filete/Adornos";

const CHISPAS = ["#c22433", "#e8b64a", "#74b9e6"];

const EASE = [0.65, 0, 0.35, 1] as const;

export function MenuSemanal() {
  const [categoria, setCategoria] = useState<CategoriaId>("equilibrado");
  const [activa, setActiva] = useState(0);
  const actual = menu.categorias.find((c) => c.id === categoria)!;
  const viandas = menu.viandas.filter((v) => v.categoria === categoria);
  const destacada = viandas[activa] ?? viandas[0];

  return (
    <section id="menu" className="relative bg-noche pb-28">
      <div className="guarda" aria-hidden="true" />
      <div className="mx-auto max-w-6xl px-5 pt-24 md:pt-32">
        <header className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* Sello giratorio */}
          <div className="absolute -top-20 right-0 hidden w-[200px] sm:block md:-top-24 md:right-0">
            <Image src="/filete/medallon.webp" alt="" width={700} height={717} className="h-auto w-full drop-shadow-[0_8px_18px_rgb(0_0_0/0.5)]" />
            <div className="absolute left-1/2 top-[46%] -translate-x-1/2 -translate-y-1/2">
              <CircularText
                text="MENÚ NUEVO CADA SEMANA ✦ "
                size={112}
                fontSize={10}
                fontWeight={700}
                letterSpacing={1.6}
                spinDuration={18}
                onHover="slowDown"
                color="var(--color-oro)"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/isotipo.svg" alt="" className="h-9 w-auto" />
              </CircularText>
            </div>
          </div>
          <div>
            <p className="chapa">{menu.semana}</p>
            <h2 className="titulo mt-3 text-6xl text-marfil md:text-8xl">
              El menú <span className="titulo-ital letra-oro">de la semana</span>
            </h2>
            <Divisor className="mt-6" />
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-marfil/70">
            Elegí hasta 2 de cada plato y combiná modalidades. El pedido mínimo es de{" "}
            <strong className="text-oro">{menu.pedidoMinimo} viandas</strong>.
          </p>
        </header>

        {/* Modalidades */}
        <div role="tablist" aria-label="Modalidad de alimentación" className="mt-12 flex flex-wrap gap-2">
          {menu.categorias.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === categoria}
              onClick={() => {
                setCategoria(c.id);
                setActiva(0);
              }}
              className={`relative rounded-full px-6 py-3 text-base font-semibold transition-colors ${
                c.id === categoria ? "text-marfil" : "text-marfil/75 hover:bg-marfil/10"
              }`}
            >
              {c.id === categoria && (
                <motion.span layoutId="pestana" className="absolute inset-0 rounded-full bg-rojo shadow-[inset_0_0_0_2px_var(--color-oro)]" transition={{ duration: 0.45, ease: EASE }} />
              )}
              <span className="relative">{c.nombre}</span>
              {!c.disponible && <span className="relative ml-2 text-xs opacity-60">pronto</span>}
            </button>
          ))}
        </div>

        {actual.disponible ? (
          <div className="mt-14 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
            {/* Casita fija con el plato activo (solo escritorio) */}
            <div className="hidden md:block">
              <div className="sticky top-28">
                <div className="relative mx-auto aspect-[900/1138] max-w-[440px]">
                  <div className="absolute bottom-[8.6%] left-[7.4%] right-[7.6%] top-[13%] overflow-hidden bg-noche-2">
                    <AnimatePresence initial={false}>
                      <motion.div
                        key={destacada.id}
                        initial={{ opacity: 0, scale: 1.08 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.6, ease: EASE }}
                        className="absolute inset-0"
                      >
                        <Image src={destacada.foto} alt={destacada.nombre} fill sizes="40vw" className="object-cover" />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <Image src="/filete/marco.webp" alt="" fill sizes="440px" className="pointer-events-none object-contain" />
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={destacada.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="absolute -right-2 top-[16%]"
                    >
                      <span className="sticker text-sm">N.º {destacada.numero}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <ul className="mt-5 flex flex-wrap justify-center gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-oro/80">
                  {menu.porcion.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>

            <ol className="divide-y divide-oro/25 border-y border-oro/25">
              {viandas.map((v, i) => (
                <FilaVianda key={v.id} vianda={v} activa={i === activa} onVisible={() => setActiva(i)} />
              ))}
            </ol>
          </div>
        ) : (
          <div className="fondo-noche mt-14 rounded-[2rem] px-6 py-20 text-center shadow-[inset_0_0_0_2px_var(--color-oro-osc)]">
            <p className="titulo mx-auto max-w-xl text-4xl text-marfil">
              El menú {actual.nombre} de esta semana <span className="titulo-ital letra-oro">se está cocinando.</span>
            </p>
            <a
              href={negocio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="boton-filete mt-8 px-7 py-4"
            >
              Preguntanos en {negocio.instagramUsuario}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function FilaVianda({
  vianda,
  activa,
  onVisible,
}: {
  vianda: Vianda;
  activa: boolean;
  onVisible: () => void;
}) {
  const { cantidades, cambiar } = useCarrito();
  const cantidad = cantidades[vianda.id] ?? 0;
  const enMaximo = cantidad >= vianda.maxPorPedido;

  return (
    <motion.li
      onViewportEnter={onVisible}
      viewport={{ amount: 0.6, margin: "-30% 0px -30% 0px" }}
      className="py-8 md:py-10"
    >
      {/* Foto en móvil */}
      <div className="relative mb-6 aspect-[5/4] overflow-hidden rounded-2xl bg-noche-2 shadow-[0_0_0_2px_var(--color-oro),0_0_0_5px_var(--color-noche),0_0_0_6px_var(--color-oro-osc)] md:hidden">
        <Image src={vianda.foto} alt={vianda.nombre} fill sizes="100vw" className="object-cover" />
      </div>

      <div className="flex gap-5">
        <span
          className={`titulo w-14 shrink-0 text-5xl transition-colors duration-500 ${
            activa ? "letra-oro" : "text-marfil/15"
          }`}
        >
          {String(vianda.numero).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h3 className="titulo text-[1.9rem] leading-[1.05] text-marfil md:text-[2.4rem]">{vianda.nombre}</h3>
          <p className="mt-3 leading-relaxed text-marfil/65">{vianda.descripcion}</p>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="titulo text-2xl text-oro">{precio(vianda.precio)}</span>
            <ClickSpark sparkColor={CHISPAS} sparkCount={10} sparkRadius={34} sparkSize={9} shape="star" disabled={enMaximo} className="!h-auto !w-auto">
            {cantidad === 0 ? (
              <button
                type="button"
                onClick={() => cambiar(vianda.id, 1)}
                className="boton-filete px-6 py-3"
                aria-label={`Agregar una ${vianda.nombre}`}
              >
                Agregar
              </button>
            ) : (
              <div className="flex items-center gap-1 rounded-full bg-noche-2 p-1 text-marfil shadow-[inset_0_0_0_1.5px_var(--color-oro)]" aria-label={`Cantidad de ${vianda.nombre}`}>
                <button
                  type="button"
                  onClick={() => cambiar(vianda.id, -1)}
                  data-sin-chispa
                  className="grid h-10 w-10 place-items-center rounded-full text-xl hover:bg-marfil/10"
                  aria-label={`Quitar una ${vianda.nombre}`}
                >
                  −
                </button>
                <motion.span
                  key={cantidad}
                  initial={{ scale: 1.5 }}
                  animate={{ scale: 1 }}
                  className="w-8 text-center text-lg font-bold tabular-nums"
                  aria-live="polite"
                >
                  {cantidad}
                </motion.span>
                <button
                  type="button"
                  onClick={() => cambiar(vianda.id, 1)}
                  disabled={enMaximo}
                  className="grid h-10 w-10 place-items-center rounded-full bg-oro text-xl text-noche disabled:opacity-30"
                  aria-label={`Agregar una ${vianda.nombre}`}
                >
                  +
                </button>
              </div>
            )}
            </ClickSpark>
          </div>
          {enMaximo && <p className="mt-2 text-right text-xs text-marfil/55">Máximo {vianda.maxPorPedido} por pedido</p>}
        </div>
      </div>
    </motion.li>
  );
}
