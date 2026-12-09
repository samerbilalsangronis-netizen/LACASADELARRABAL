"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { negocio } from "@/data/negocio";
import { opiniones, type Opinion } from "@/data/opiniones";

const EASE = [0.65, 0, 0.35, 1] as const;
const GIROS = [-3, 2, -1.5, 3, -2.5, 1.5];

/** "Lo que opinan nuestros clientes": fotos tipo polaroid de lo que comparten en Instagram. */
export function Opiniones() {
  const hay = opiniones.length > 0;
  return (
    <section id="opiniones" className="overflow-hidden bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="rotulo text-terracota">Lo que opinan nuestros clientes</p>
            <h2 className="titulo mt-3 text-6xl md:text-8xl">
              Sus mesas, <span className="titulo-ital text-terracota">nuestra comida.</span>
            </h2>
          </div>
          <p className="text-lg leading-relaxed text-bosque/80">
            {hay
              ? "Fotos que comparten quienes ya comen como en casa."
              : "Cuando recibas tus viandas, sacales una foto y etiquetanos. Las mejores aparecen acá."}{" "}
            <a
              href={negocio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-bosque underline decoration-terracota decoration-2 underline-offset-4"
            >
              {negocio.instagramUsuario}
            </a>
          </p>
        </div>
      </div>

      {hay ? <Cinta items={opiniones} /> : <Invitacion />}
    </section>
  );
}

/** Cinta que se desplaza sola (se pausa al pasar el mouse). */
function Cinta({ items }: { items: Opinion[] }) {
  const reducido = useReducedMotion();
  // Se repite para que el bucle no tenga cortes, aun con pocas fotos.
  const base = items.length < 6 ? [...items, ...items, ...items].slice(0, Math.max(6, items.length)) : items;
  const tira = reducido ? base : [...base, ...base];
  return (
    <div className="group mt-16 py-4 md:mt-20">
      <div
        className={`flex w-max ${
          reducido ? "max-w-full overflow-x-auto px-5 pb-4" : "animate-[cinta_60s_linear_infinite] group-hover:[animation-play-state:paused]"
        }`}
      >
        {tira.map((o, i) => (
          <Polaroid key={`${o.id}-${i}`} o={o} giro={GIROS[i % GIROS.length]} oculto={!reducido && i >= base.length} />
        ))}
      </div>
    </div>
  );
}

function Polaroid({ o, giro, oculto }: { o: Opinion; giro: number; oculto?: boolean }) {
  const contenido = (
    <>
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-bosque">
        <Image src={o.foto} alt={`Foto de @${o.usuario}`} fill sizes="280px" className="object-cover" />
      </div>
      <p className="mt-4 text-sm font-semibold text-bosque">@{o.usuario}</p>
      {o.texto && <p className="titulo-ital mt-1 text-lg leading-snug text-bosque/80">“{o.texto}”</p>}
    </>
  );
  const cls =
    "mr-6 block w-60 shrink-0 bg-papel p-3 pb-5 shadow-[4px_4px_0_var(--color-bosque)] transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 md:mr-10 md:w-72";
  const props = { className: cls, style: { rotate: `${giro}deg` }, "aria-hidden": oculto || undefined };
  return o.enlace ? (
    <a {...props} href={o.enlace} target="_blank" rel="noopener noreferrer" tabIndex={oculto ? -1 : undefined}>
      {contenido}
    </a>
  ) : (
    <figure {...props}>{contenido}</figure>
  );
}

/** Sin fotos todavía: marcos vacíos que invitan a etiquetarnos. */
function Invitacion() {
  return (
    <div className="mx-auto mt-16 grid max-w-6xl gap-6 px-5 sm:grid-cols-3 md:mt-20 md:gap-10">
      {[0, 1, 2].map((i) => (
        <motion.a
          key={i}
          href={negocio.instagram}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 30, rotate: GIROS[i] * 2 }}
          whileInView={{ opacity: 1, y: 0, rotate: GIROS[i] }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, delay: i * 0.1, ease: EASE }}
          className={`group block bg-papel p-3 pb-5 shadow-[4px_4px_0_var(--color-bosque)] ${i > 0 ? "hidden sm:block" : ""}`}
        >
          <div className="grid aspect-[4/5] place-items-center border-2 border-dashed border-bosque/25 text-center transition-colors group-hover:border-terracota">
            <div className="px-6">
              <svg viewBox="0 0 24 24" className="mx-auto h-10 w-10 text-terracota" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <p className="titulo mt-4 text-2xl text-bosque">{i === 0 ? "Tu foto acá" : i === 1 ? "Tu mesa acá" : "Tu tupper acá"}</p>
              <p className="mt-2 text-sm text-bosque/60">Etiquetanos en {negocio.instagramUsuario}</p>
            </div>
          </div>
        </motion.a>
      ))}
    </div>
  );
}
