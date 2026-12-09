"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

/** Entrada suave al hacer scroll: desplazamiento corto y fundido, sin rebotes. */
export function Revelar({
  children,
  retraso = 0,
  className,
}: {
  children: ReactNode;
  retraso?: number;
  className?: string;
}) {
  const reducido = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reducido ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: retraso, ease: [0.65, 0, 0.35, 1] }}
    >
      {children}
    </motion.div>
  );
}
