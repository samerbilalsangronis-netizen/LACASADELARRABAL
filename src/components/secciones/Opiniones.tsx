"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { negocio } from "@/data/negocio";
import { opiniones, type Opinion } from "@/data/opiniones";
import { Divisor } from "../filete/Adornos";

const EASE = [0.65, 0, 0.35, 1] as const;
const GIROS = [-3, 2, -1.5, 3, -2.5, 1.5];

/** "Lo que opinan nuestros clientes": fotos tipo polaroid de lo que comparten en Instagram. */
export function Opiniones() {
  const hay = opiniones.length > 0;
  return (
    <section id="opiniones" className="fondo-vino overflow-hidden py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-8 md:grid-cols-[1.4fr_1fr] md:items-end">
          <div>
            <p className="chapa">Lo que opinan nuestros clientes</p>
            <h2 className="titulo mt-3 text-6xl text-marfil md:text-8xl">
              Sus mesas, <span className="titulo-ital letra-oro">nuestra comida.</span>
            </h2>
            <Divisor className="mt-6" />
          </div>
          <p className="text-lg leading-relaxed text-marfil/80">
            {hay
              ? "Fotos que comparten quienes ya comen como en casa."
              : "Cuando recibas tus viandas, sacales una foto y etiquetanos. Las mejores aparecen acá."}{" "}
            <a
              href={negocio.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-oro underline decoration-oro/60 decoration-2 underline-offset-4"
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
      <Marco>
        <Image src={o.foto} alt={`Foto de @${o.usuario}`} fill sizes="280px" className="object-cover" />
      </Marco>
      <p className="mt-3 text-sm font-semibold text-oro">@{o.usuario}</p>
      {o.texto && <p className="titulo-ital mt-1 text-lg leading-snug text-marfil/85">“{o.texto}”</p>}
    </>
  );
  const cls =
    "mr-6 block w-60 shrink-0 text-center transition-transform duration-300 hover:rotate-0 hover:-translate-y-1 md:mr-10 md:w-72";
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
          className={`group block ${i > 0 ? "hidden sm:block" : ""}`}
        >
          <Marco>
            <div className="grid h-full place-items-center bg-noche/80 text-center transition-colors group-hover:bg-noche/60">
            <div className="px-4">
              <svg viewBox="0 0 24 24" className="mx-auto h-10 w-10 text-oro" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
              </svg>
              <p className="titulo mt-4 text-2xl text-marfil">{i === 0 ? "Tu foto acá" : i === 1 ? "Tu mesa acá" : "Tu tupper acá"}</p>
              <p className="mt-2 text-sm text-marfil/60">Etiquetanos en {negocio.instagramUsuario}</p>
            </div>
            </div>
          </Marco>
        </motion.a>
      ))}
    </div>
  );
}

/** Marco fileteado con la foto (o la invitación) en el hueco. */
function Marco({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative aspect-[900/1138] w-full">
      <div className="absolute bottom-[8.6%] left-[7.4%] right-[7.6%] top-[13%] overflow-hidden bg-noche-2">{children}</div>
      <Image src="/filete/marco.webp" alt="" fill sizes="300px" className="pointer-events-none object-contain" />
    </div>
  );
}
