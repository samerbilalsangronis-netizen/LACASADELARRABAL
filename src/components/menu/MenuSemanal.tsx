"use client";

import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { menu, type CategoriaId, type Vianda } from "@/data/menu";
import { negocio } from "@/data/negocio";
import { precio } from "@/lib/formato";
import { useCarrito } from "../carrito/CarritoProvider";
import { LineaDorada } from "../LineaDorada";

export function MenuSemanal() {
  const [categoria, setCategoria] = useState<CategoriaId>("equilibrado");
  const actual = menu.categorias.find((c) => c.id === categoria)!;
  const viandas = menu.viandas.filter((v) => v.categoria === categoria);

  return (
    <section id="menu" className="bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <header className="mx-auto max-w-2xl text-center">
          <p className="rotulo text-dorado">{menu.semana}</p>
          <h2 className="versalitas mt-4 text-5xl text-bosque md:text-6xl">
            El menú de la semana
          </h2>
          <LineaDorada centro className="mx-auto mt-6 max-w-40" />
          <p className="mt-6 text-lg text-carbon/75">
            Elegí tus viandas. Podés pedir hasta 2 de cada plato y combinar
            modalidades. El pedido mínimo es de {menu.pedidoMinimo} viandas.
          </p>
        </header>

        {/* Selector de modalidad */}
        <div
          role="tablist"
          aria-label="Modalidad de alimentación"
          className="mt-12 flex justify-center gap-1 border-b border-bosque/15"
        >
          {menu.categorias.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={c.id === categoria}
              onClick={() => setCategoria(c.id)}
              className={`relative px-5 pb-4 pt-2 font-serif text-xl transition-colors md:px-8 md:text-2xl ${
                c.id === categoria ? "text-bosque" : "text-carbon/45 hover:text-carbon/70"
              }`}
            >
              {c.nombre}
              {c.id === categoria && (
                <motion.span
                  layoutId="pestana"
                  className="absolute inset-x-3 -bottom-px h-0.5 bg-dorado"
                />
              )}
            </button>
          ))}
        </div>
        <p className="mt-5 text-center text-sm text-carbon/60">{actual.descripcion}</p>

        {actual.disponible ? (
          <>
            <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-xs uppercase tracking-[0.18em] text-hoja">
              {menu.porcion.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <div className="mt-16 grid gap-x-10 gap-y-20 md:grid-cols-2">
              {viandas.map((v, i) => (
                <TarjetaVianda key={v.id} vianda={v} indice={i} />
              ))}
            </div>
          </>
        ) : (
          <div className="mx-auto mt-16 max-w-md text-center">
            <p className="font-serif text-2xl text-bosque">
              Estamos preparando el menú {actual.nombre} de esta semana.
            </p>
            <p className="mt-4 text-carbon/70">
              Mientras tanto, consultanos por Instagram y te contamos qué hay.
            </p>
            <a
              href={negocio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-block rounded-full border border-bosque px-6 py-3 text-sm text-bosque transition-colors hover:bg-bosque hover:text-crema"
            >
              Escribinos en {negocio.instagramUsuario}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}

function TarjetaVianda({ vianda, indice }: { vianda: Vianda; indice: number }) {
  const { cantidades, cambiar } = useCarrito();
  const reducido = useReducedMotion();
  const cantidad = cantidades[vianda.id] ?? 0;
  const enMaximo = cantidad >= vianda.maxPorPedido;

  return (
    <motion.article
      initial={reducido ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.8, delay: (indice % 2) * 0.12, ease: [0.65, 0, 0.35, 1] }}
      className={indice % 2 === 1 ? "md:mt-24" : ""}
    >
      <div className="group relative aspect-[4/5] overflow-hidden bg-profundo">
        <Image
          src={vianda.foto}
          alt={vianda.nombre}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-[1.4s] ease-[cubic-bezier(.65,0,.35,1)] group-hover:scale-[1.03]"
        />
        {cantidad > 0 && (
          <span className="absolute right-4 top-4 rounded-full bg-ventana px-3 py-1 text-xs font-semibold text-bosque">
            {cantidad} en tu pedido
          </span>
        )}
      </div>

      <div className="mt-6 flex gap-5">
        <span className="font-serif text-3xl leading-none text-dorado">
          {String(vianda.numero).padStart(2, "0")}
        </span>
        <div className="flex-1">
          <h3 className="font-serif text-2xl leading-tight text-bosque md:text-[1.7rem]">
            {vianda.nombre}
          </h3>
          <p className="mt-2 leading-relaxed text-carbon/70">{vianda.descripcion}</p>

          <div className="mt-5 flex items-center justify-between border-t border-bosque/15 pt-4">
            <span className="text-lg text-bosque">{precio(vianda.precio)}</span>
            <div className="flex items-center" aria-label={`Cantidad de ${vianda.nombre}`}>
              <button
                type="button"
                onClick={() => cambiar(vianda.id, -1)}
                disabled={cantidad === 0}
                className="grid h-10 w-10 place-items-center rounded-full border border-bosque/30 text-xl text-bosque transition-colors hover:border-bosque disabled:opacity-30"
                aria-label={`Quitar una ${vianda.nombre}`}
              >
                −
              </button>
              <span className="w-10 text-center text-lg tabular-nums" aria-live="polite">
                {cantidad}
              </span>
              <button
                type="button"
                onClick={() => cambiar(vianda.id, 1)}
                disabled={enMaximo}
                className="grid h-10 w-10 place-items-center rounded-full bg-bosque text-xl text-crema transition-colors hover:bg-profundo disabled:opacity-30"
                aria-label={`Agregar una ${vianda.nombre}`}
              >
                +
              </button>
            </div>
          </div>
          {enMaximo && (
            <p className="mt-2 text-right text-xs text-carbon/55">
              Máximo {vianda.maxPorPedido} por pedido
            </p>
          )}
        </div>
      </div>
    </motion.article>
  );
}
