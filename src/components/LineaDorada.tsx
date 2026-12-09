"use client";

import { motion, useReducedMotion } from "motion/react";

/** Línea dorada fina que se dibuja al entrar en pantalla, como el trazo del logo. */
export function LineaDorada({
  className = "",
  centro = false,
}: {
  className?: string;
  centro?: boolean;
}) {
  const reducido = useReducedMotion();
  return (
    <svg
      className={`block h-3 w-full ${className}`}
      viewBox="0 0 400 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <motion.path
        d={centro ? "M200 6 L4 6 M200 6 L396 6" : "M4 6 L396 6"}
        fill="none"
        stroke="var(--color-dorado)"
        strokeWidth={1.2}
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
        initial={reducido ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}
