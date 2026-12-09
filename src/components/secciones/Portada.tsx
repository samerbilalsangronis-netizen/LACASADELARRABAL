"use client";

import Image from "next/image";
import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { menu } from "@/data/menu";

const FOTO = menu.viandas[0].foto;

/**
 * Portada narrativa (estilo FINO, con la casa del logo como protagonista):
 * 1. Titular y casa dibujada.  2. Se enciende la ventana.
 * 3. Dentro de la ventana aparece la comida.  4. La cámara entra por la ventana.
 */
export function Portada() {
  const ref = useRef<HTMLElement>(null);
  const reducido = useReducedMotion();
  const { scrollYProgress: p } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const titularOp = useTransform(p, [0, 0.16], [1, 0]);
  const titularY = useTransform(p, [0, 0.16], [0, -80]);
  const msgOp = useTransform(p, [0.2, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const msgY = useTransform(p, [0.2, 0.28], [30, 0]);
  const brillo = useTransform(p, [0.1, 0.28], [0, 1]);
  const comida = useTransform(p, [0.28, 0.46], [0, 1]);
  const resto = useTransform(p, [0.34, 0.5], [1, 0]);
  const escala = useTransform(p, [0.46, 0.86], [1, 30], { clamp: true });
  const vista = useTransform(p, [0.8, 0.88], [0, 1]);
  const vistaTextoOp = useTransform(p, [0.86, 0.94], [0, 1]);
  const vistaTextoY = useTransform(p, [0.86, 0.94], [40, 0]);
  const pista = useTransform(p, [0, 0.06], [1, 0]);

  if (reducido) return <PortadaEstatica />;

  return (
    <section id="inicio" ref={ref} className="relative h-[420vh] bg-papel">
      <div className="sticky top-0 h-dvh overflow-hidden">
        {/* Titular */}
        <motion.div
          style={{ opacity: titularOp, y: titularY }}
          className="absolute inset-x-0 top-0 z-10 px-5 pt-24 text-center md:pt-28"
        >
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="rotulo text-terracota"
          >
            Viandas caseras · {menu.semana}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.65, 0, 0.35, 1] }}
            className="titulo mx-auto mt-4 max-w-4xl text-[3.1rem] md:text-[6.2rem]"
          >
            Comida de casa,{" "}
            <span className="titulo-ital text-terracota">para tu semana.</span>
          </motion.h1>
        </motion.div>

        {/* La casa */}
        <div className="absolute inset-0 grid place-items-center pt-40 md:pt-60">
          <motion.div
            style={{ scale: escala, transformOrigin: "50% 43%" }}
            className="w-[min(78vw,44vh)]"
          >
            <Casa brillo={brillo} comida={comida} resto={resto} />
          </motion.div>
        </div>

        {/* Mensaje intermedio */}
        <motion.div
          style={{ opacity: msgOp, y: msgY }}
          className="pointer-events-none absolute inset-x-0 top-24 z-10 px-5 text-center md:top-28"
        >
          <p className="titulo mx-auto max-w-3xl text-4xl md:text-6xl">
            Cocinamos como en casa,
            <br />
            <span className="titulo-ital text-terracota">para que vos no tengas que hacerlo.</span>
          </p>
        </motion.div>

        {/* Pista de scroll */}
        <motion.div
          style={{ opacity: pista }}
          className="absolute inset-x-0 bottom-6 z-10 flex flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-bosque/60"
        >
          Deslizá y pasá
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="block h-6 w-px bg-bosque/40"
          />
        </motion.div>

        {/* Vista a través de la ventana: la comida, partida por el marco */}
        <motion.div style={{ opacity: vista }} className="absolute inset-0 z-20">
          <div className="grid h-full w-full grid-cols-2 grid-rows-2 gap-3 bg-bosque md:gap-4">
            {["0% 0%", "100% 0%", "0% 100%", "100% 100%"].map((pos) => (
              <div key={pos} className="relative overflow-hidden">
                <Image
                  src={FOTO}
                  alt=""
                  fill
                  sizes="50vw"
                  className="object-cover"
                  style={{ objectPosition: pos, transform: "scale(2)", transformOrigin: pos }}
                />
              </div>
            ))}
          </div>
          <div className="absolute inset-0 bg-bosque/45" />
          <motion.div
            style={{ opacity: vistaTextoOp, y: vistaTextoY }}
            className="absolute inset-0 grid place-items-center px-5 text-center text-papel"
          >
            <div>
              <p className="rotulo text-ventana">Pasá, que ya está la comida</p>
              <p className="titulo mt-4 text-5xl md:text-8xl">
                El menú de <span className="titulo-ital text-ventana">esta semana</span>
              </p>
              <a
                href="#menu"
                className="mt-10 inline-block rounded-full bg-terracota px-8 py-4 font-semibold text-papel shadow-[3px_3px_0_var(--color-bosque)] transition-transform hover:-translate-y-0.5"
              >
                Ver los 8 platos
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/** La casa del logo, dibujada en grande. La ventana muestra la comida. */
function Casa({
  brillo,
  comida,
  resto,
}: {
  brillo: MotionValue<number>;
  comida: MotionValue<number>;
  resto: MotionValue<number>;
}) {
  const trazo = { fill: "none", stroke: "var(--color-bosque)", strokeLinecap: "round", strokeLinejoin: "round" } as const;
  const dibujo = (delay: number) => ({
    initial: { pathLength: 0 },
    animate: { pathLength: 1 },
    transition: { duration: 0.9, delay, ease: [0.65, 0, 0.35, 1] as const },
  });
  return (
    <svg viewBox="214 60 372 335" className="h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <clipPath id="vidrios">
          <rect x="383" y="187" width="15" height="15" />
          <rect x="402" y="187" width="15" height="15" />
          <rect x="383" y="206" width="15" height="15" />
          <rect x="402" y="206" width="15" height="15" />
        </clipPath>
      </defs>
      <motion.g style={{ opacity: resto }}>
        <motion.path {...trazo} {...dibujo(0.9)} strokeWidth={2.4} stroke="var(--color-dorado)" d="M322 386 C261 358 224 302 224 244 C224 146 302 69 400 69 C498 69 576 148 576 245 C576 305 539 360 478 386" />
        <motion.path {...trazo} {...dibujo(0.6)} strokeWidth={3.4} d="M349 366 Q353 361 357 351 L399 250 L443 355 Q447 365 452 366 M369 328 L430 328" />
        <motion.g
          initial={{ scale: 0, rotate: -8 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ duration: 0.7, delay: 1.2, ease: [0.65, 0, 0.35, 1] }}
          style={{ transformOrigin: "431px 371px", transformBox: "view-box" }}
          stroke="var(--color-hoja)"
        >
          <path d="M431 371 C451 357 465 335 476 302" fill="none" strokeWidth={3} strokeLinecap="round" />
          <path d="M458 343 C443 339 435 325 438 312 C450 316 461 329 458 343 Z" fill="var(--color-hoja)" />
          <path d="M466 326 C481 326 491 318 496 304 C480 304 470 313 466 326 Z" fill="var(--color-hoja)" />
          <path d="M476 304 C467 290 470 276 480 267 C486 280 484 294 476 304 Z" fill="var(--color-hoja)" />
        </motion.g>
      </motion.g>

      <motion.path {...trazo} {...dibujo(0.1)} strokeWidth={3.6} d="M251 237 L399.5 115 L549 237" />
      <motion.path {...trazo} {...dibujo(0.4)} strokeWidth={3.2} d="M464 167.6 L464.3 126 L497.5 126.4 L497.5 195" />
      <motion.path {...trazo} {...dibujo(0.45)} strokeWidth={3.4} d="M274 218 L273.5 347 M526 218 L526.5 347" />
      <motion.path {...trazo} {...dibujo(0.45)} strokeWidth={2.4} d="M262 347 L538 347" stroke="var(--color-bosque)" opacity={0.25} />

      {/* Ventana */}
      <motion.rect x="376" y="180" width="48" height="48" rx="3" fill="var(--color-ventana)" style={{ opacity: brillo, filter: "blur(10px)" }} />
      <g fill="var(--color-ventana)">
        <rect x="383" y="187" width="15" height="15" rx="0.7" />
        <rect x="402" y="187" width="15" height="15" rx="0.7" />
        <rect x="383" y="206" width="15" height="15" rx="0.7" />
        <rect x="402" y="206" width="15" height="15" rx="0.7" />
      </g>
      <motion.image
        href={FOTO}
        x="383"
        y="187"
        width="34"
        height="34"
        preserveAspectRatio="xMidYMid slice"
        clipPath="url(#vidrios)"
        style={{ opacity: comida }}
      />
      <rect x="379" y="183" width="42" height="42" rx="0.8" fill="none" stroke="var(--color-bosque)" strokeWidth="2.2" />
    </svg>
  );
}

function PortadaEstatica() {
  return (
    <section id="inicio" className="bg-papel px-5 pb-24 pt-32 text-center">
      <p className="rotulo text-terracota">Viandas caseras · {menu.semana}</p>
      <h1 className="titulo mx-auto mt-4 max-w-4xl text-5xl md:text-8xl">
        Comida de casa, <span className="titulo-ital text-terracota">para tu semana.</span>
      </h1>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/isotipo.svg" alt="" className="mx-auto mt-12 w-56" />
      <a href="#menu" className="mt-10 inline-block rounded-full bg-terracota px-8 py-4 font-semibold text-papel">
        Ver el menú de la semana
      </a>
    </section>
  );
}
