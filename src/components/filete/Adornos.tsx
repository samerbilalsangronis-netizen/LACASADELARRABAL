"use client";

import Image from "next/image";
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

/**
 * Cartel antiguo de chapa con una frase, como las que se pintaban en los
 * carros y colectivos. Adorno: la cornucopia arriba o dos dragones enfrentados.
 */
export function CartelFrase({
  frase,
  firma,
  adorno,
}: {
  frase: string;
  firma?: string;
  adorno?: "cornucopia" | "dragones";
}) {
  const entra = {
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.9, ease: [0.34, 1.3, 0.64, 1] as const },
  };
  return (
    <div className="overflow-hidden bg-noche px-5 py-16 md:py-20">
      <div className="relative mx-auto max-w-5xl">
        {adorno === "cornucopia" && (
          <motion.div
            {...entra}
            initial={{ opacity: 0, y: 30, scale: 0.8 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            className="relative z-10 mx-auto -mb-[6%] w-[min(60vw,300px)]"
            aria-hidden="true"
          >
            <Image src="/filete/cornucopia.webp" alt="" width={800} height={575} className="h-auto w-full drop-shadow-[0_10px_18px_rgb(0_0_0/0.5)]" />
          </motion.div>
        )}
        <div className="flex items-center justify-center gap-2">
          {adorno === "dragones" && (
            <motion.div
              {...entra}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="hidden w-48 shrink-0 -scale-x-100 md:block"
              aria-hidden="true"
            >
              <Image src="/filete/dragon.webp" alt="" width={700} height={582} className="h-auto w-full" />
            </motion.div>
          )}
          <motion.figure
            {...entra}
            initial={{ opacity: 0, y: 30, rotate: -2 }}
            whileInView={{ opacity: 1, y: 0, rotate: -0.6 }}
            className="relative w-full max-w-3xl"
          >
            <Image src="/filete/chapa-cartel.webp" alt="" width={1600} height={525} className="h-auto w-full drop-shadow-[0_20px_30px_rgb(0_0_0/0.55)]" />
            <div className="absolute inset-x-[12%] inset-y-[20%] flex flex-col items-center justify-center text-center">
              <blockquote className="letra-cartel letra-oro text-[clamp(1.2rem,5.6vw,3.2rem)] leading-[1.1]">{frase}</blockquote>
              {firma && (
                <figcaption className="mt-[2%] text-[clamp(0.5rem,1.4vw,0.75rem)] font-semibold uppercase tracking-[0.25em] text-marfil/60">
                  {firma}
                </figcaption>
              )}
            </div>
          </motion.figure>
          {adorno === "dragones" && (
            <motion.div
              {...entra}
              initial={{ opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="hidden w-48 shrink-0 md:block"
              aria-hidden="true"
            >
              <Image src="/filete/dragon.webp" alt="" width={700} height={582} className="h-auto w-full" />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Luz de farol que titila apenas. */
export function LuzFarol({ className }: { className: string }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`pointer-events-none absolute rounded-full bg-[radial-gradient(closest-side,rgb(255_214_130/0.75),rgb(242_196_109/0.25)_45%,transparent)] mix-blend-screen ${className}`}
      animate={{ opacity: [0.85, 1, 0.7, 1, 0.9, 1] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", times: [0, 0.2, 0.35, 0.5, 0.8, 1] }}
    />
  );
}
