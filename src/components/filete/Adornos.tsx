"use client";

import { motion } from "motion/react";

const EASE = [0.65, 0, 0.35, 1] as const;

/**
 * Filete divisor: dos líneas de oro con firuletes en las puntas, bolitas y un
 * rombo rojo al centro. Se dibuja al entrar en pantalla.
 */
export function Divisor({ className = "" }: { className?: string }) {
  const trazo = {
    initial: { pathLength: 0 },
    whileInView: { pathLength: 1 },
    viewport: { once: true, amount: 0.8 },
    transition: { duration: 1.2, ease: EASE },
  };
  return (
    <svg viewBox="0 0 400 40" className={`h-auto w-full max-w-md ${className}`} aria-hidden="true">
      <g fill="none" stroke="var(--color-oro)" strokeWidth="2" strokeLinecap="round">
        <motion.path {...trazo} d="M178 20 H70 C52 20 44 8 30 8 C18 8 14 20 22 26 C28 30 36 26 34 20" />
        <motion.path {...trazo} d="M222 20 H330 C348 20 356 8 370 8 C382 8 386 20 378 26 C372 30 364 26 366 20" />
        <motion.path {...trazo} stroke="var(--color-celeste)" strokeWidth="1.2" d="M176 26 H96 M224 26 H304" />
      </g>
      <motion.g
        initial={{ scale: 0, rotate: -45 }}
        whileInView={{ scale: 1, rotate: 0 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 0.6, delay: 0.5, ease: [0.34, 1.56, 0.64, 1] }}
        style={{ transformOrigin: "200px 20px", transformBox: "view-box" }}
      >
        <path d="M200 6 L214 20 L200 34 L186 20 Z" fill="var(--color-rojo)" stroke="var(--color-oro)" strokeWidth="2" />
        <circle cx="200" cy="20" r="3.5" fill="var(--color-oro)" />
        {[160, 240, 120, 280].map((x) => (
          <circle key={x} cx={x} cy="20" r="3" fill="var(--color-marfil)" stroke="var(--color-oro)" strokeWidth="1" />
        ))}
      </motion.g>
    </svg>
  );
}

/** Firulete de esquina dibujado (para los carteles de frases). */
function Firulete({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 60 60" className={`absolute h-10 w-10 md:h-14 md:w-14 ${className}`} aria-hidden="true">
      <g fill="none" stroke="var(--color-oro)" strokeWidth="2.4" strokeLinecap="round">
        <path d="M6 54 V22 C6 10 14 6 24 6 H54" />
        <path d="M12 46 C12 30 18 20 30 18 C40 16 44 26 36 30 C30 33 26 27 30 24" />
      </g>
      <circle cx="44" cy="12" r="3" fill="var(--color-rojo)" />
      <circle cx="12" cy="40" r="2.4" fill="var(--color-celeste)" />
    </svg>
  );
}

/**
 * Cartel antiguo con una frase, como las que se pintaban en los carros y
 * colectivos: chapa laqueada, doble filete de oro y rojo, letra de cartel.
 */
export function CartelFrase({ frase, firma }: { frase: string; firma?: string }) {
  return (
    <div className="bg-noche px-5 py-16 md:py-20">
      <motion.figure
        initial={{ opacity: 0, y: 30, rotate: -2 }}
        whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.9, ease: [0.34, 1.3, 0.64, 1] }}
        className="relative mx-auto max-w-3xl rounded-[1.4rem] bg-[radial-gradient(ellipse_at_50%_30%,#1b3a2d,#0a1712_75%)] px-10 py-10 text-center shadow-[inset_0_0_0_3px_var(--color-oro),inset_0_0_0_7px_#0a1712,inset_0_0_0_9px_var(--color-rojo),0_24px_50px_rgb(0_0_0/0.55)] md:px-20 md:py-14"
      >
        <Firulete className="left-3 top-3" />
        <Firulete className="right-3 top-3 -scale-x-100" />
        <Firulete className="bottom-3 left-3 -scale-y-100" />
        <Firulete className="bottom-3 right-3 -scale-100" />
        <blockquote className="letra-cartel letra-oro text-[clamp(2rem,5.4vw,3.8rem)] leading-[1.15]">{frase}</blockquote>
        {/* Cinta celeste y blanca */}
        <div className="mx-auto mt-5 h-2.5 w-40 rounded-full bg-[linear-gradient(180deg,var(--color-celeste)_0_33%,#fff_33%_66%,var(--color-celeste)_66%)] shadow-[0_2px_0_rgb(0_0_0/0.4)]" aria-hidden="true" />
        {firma && <figcaption className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-marfil/60">{firma}</figcaption>}
      </motion.figure>
    </div>
  );
}
