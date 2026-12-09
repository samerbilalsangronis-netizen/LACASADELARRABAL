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

const CHISPAS = ["#c4583a", "#f2c46d", "#6f8a4f"];

const EASE = [0.65, 0, 0.35, 1] as const;

export function MenuSemanal() {
  const [categoria, setCategoria] = useState<CategoriaId>("equilibrado");
  const [activa, setActiva] = useState(0);
  const actual = menu.categorias.find((c) => c.id === categoria)!;
  const viandas = menu.viandas.filter((v) => v.categoria === categoria);
  const destacada = viandas[activa] ?? viandas[0];

  return (
    <section id="menu" className="relative bg-papel pb-28 pt-24 md:pt-32">
      <div className="mx-auto max-w-6xl px-5">
        <header className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          {/* Sello giratorio */}
          <div className="absolute -top-14 right-0 hidden sm:block md:-top-20 md:right-2">
            <CircularText
              text="MENÚ NUEVO CADA SEMANA ✦ "
              size={132}
              fontSize={12}
              fontWeight={700}
              letterSpacing={2}
              spinDuration={18}
              onHover="slowDown"
              color="var(--color-papel)"
              className="rounded-full bg-bosque shadow-[3px_3px_0_var(--color-terracota)]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/isotipo.svg" alt="" className="h-12 w-auto" />
            </CircularText>
          </div>
          <div>
            <p className="rotulo text-terracota">{menu.semana}</p>
            <h2 className="titulo mt-3 text-6xl md:text-8xl">
              El menú <span className="titulo-ital text-terracota">de la semana</span>
            </h2>
          </div>
          <p className="max-w-sm text-lg leading-relaxed text-bosque/70">
            Elegí hasta 2 de cada plato y combiná modalidades. El pedido mínimo es de{" "}
            <strong className="text-bosque">{menu.pedidoMinimo} viandas</strong>.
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
                c.id === categoria ? "text-papel" : "text-bosque hover:bg-crema"
              }`}
            >
              {c.id === categoria && (
                <motion.span layoutId="pestana" className="absolute inset-0 rounded-full bg-bosque" transition={{ duration: 0.45, ease: EASE }} />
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
                <div className="mantel relative rounded-[2rem] bg-crema p-8">
                  <div className="casita relative aspect-[4/5] overflow-hidden bg-bosque">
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
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={destacada.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.3 }}
                      className="absolute -right-4 top-10"
                    >
                      <span className="sticker text-sm">N.º {destacada.numero}</span>
                    </motion.div>
                  </AnimatePresence>
                </div>
                <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-xs font-semibold uppercase tracking-[0.14em] text-hoja">
                  {menu.porcion.map((x) => (
                    <li key={x}>{x}</li>
                  ))}
                </ul>
              </div>
            </div>

            <ol className="divide-y-2 divide-dashed divide-bosque/15 border-y-2 border-dashed border-bosque/15">
              {viandas.map((v, i) => (
                <FilaVianda key={v.id} vianda={v} activa={i === activa} onVisible={() => setActiva(i)} />
              ))}
            </ol>
          </div>
        ) : (
          <div className="mantel mt-14 rounded-[2rem] bg-crema px-6 py-20 text-center">
            <p className="titulo mx-auto max-w-xl text-4xl">
              El menú {actual.nombre} de esta semana <span className="titulo-ital text-terracota">se está cocinando.</span>
            </p>
            <a
              href={negocio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full bg-bosque px-7 py-4 font-semibold text-papel transition-colors hover:bg-terracota"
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
      <div className="casita relative mb-6 aspect-[5/4] overflow-hidden bg-bosque md:hidden">
        <Image src={vianda.foto} alt={vianda.nombre} fill sizes="100vw" className="object-cover" />
      </div>

      <div className="flex gap-5">
        <span
          className={`titulo w-14 shrink-0 text-5xl transition-colors duration-500 ${
            activa ? "text-terracota" : "text-bosque/20"
          }`}
        >
          {String(vianda.numero).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h3 className="titulo text-[1.9rem] leading-[1.05] md:text-[2.4rem]">{vianda.nombre}</h3>
          <p className="mt-3 leading-relaxed text-bosque/70">{vianda.descripcion}</p>

          <div className="mt-6 flex items-center justify-between gap-4">
            <span className="titulo text-2xl">{precio(vianda.precio)}</span>
            <ClickSpark sparkColor={CHISPAS} sparkCount={10} sparkRadius={34} sparkSize={9} shape="star" disabled={enMaximo} className="!h-auto !w-auto">
            {cantidad === 0 ? (
              <button
                type="button"
                onClick={() => cambiar(vianda.id, 1)}
                className="rounded-full bg-terracota px-6 py-3 font-semibold text-papel shadow-[3px_3px_0_var(--color-bosque)] transition-transform hover:-translate-y-0.5 active:translate-y-0 active:shadow-none"
                aria-label={`Agregar una ${vianda.nombre}`}
              >
                Agregar
              </button>
            ) : (
              <div className="flex items-center gap-1 rounded-full bg-bosque p-1 text-papel" aria-label={`Cantidad de ${vianda.nombre}`}>
                <button
                  type="button"
                  onClick={() => cambiar(vianda.id, -1)}
                  data-sin-chispa
                  className="grid h-10 w-10 place-items-center rounded-full text-xl hover:bg-papel/10"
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
                  className="grid h-10 w-10 place-items-center rounded-full bg-ventana text-xl text-bosque disabled:opacity-30"
                  aria-label={`Agregar una ${vianda.nombre}`}
                >
                  +
                </button>
              </div>
            )}
            </ClickSpark>
          </div>
          {enMaximo && <p className="mt-2 text-right text-xs text-bosque/55">Máximo {vianda.maxPorPedido} por pedido</p>}
        </div>
      </div>
    </motion.li>
  );
}
