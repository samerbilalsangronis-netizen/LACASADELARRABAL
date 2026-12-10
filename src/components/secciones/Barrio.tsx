"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { LuzFarol } from "../filete/Adornos";

/** Panorama del arrabal de noche: el barrio de donde sale la comida. */
export function Barrio() {
  const ref = useRef<HTMLElement>(null);
  const reducido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const escala = useTransform(scrollYProgress, [0, 1], [reducido ? 1 : 1.08, 1]);

  return (
    <section ref={ref} aria-label="El barrio" className="relative overflow-hidden bg-noche">
      <div className="relative mx-auto max-w-[1916px]">
        <motion.div style={{ scale: escala }} className="relative">
          <Image src="/filete/panorama.webp" alt="Calle empedrada del arrabal de noche, con un farol y el almacén de la esquina iluminado" width={1916} height={821} sizes="100vw" className="h-auto w-full" />
          <LuzFarol className="left-[71%] top-[12%] h-[26%] w-[10%]" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
          className="px-5 pb-12 pt-6 text-center md:absolute md:inset-y-0 md:left-[30%] md:right-[30%] md:flex md:flex-col md:items-center md:justify-center md:p-0"
        >
          <p className="chapa">Planes de alimentación saludable</p>
          <p className="letra-cartel letra-oro mt-4 text-[clamp(2rem,3.6vw,3.6rem)] leading-[1.1]">
            Comer sano, con alma de arrabal.
          </p>
          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-marfil/85 [text-shadow:0_1px_6px_rgb(0_0_0/0.9)] md:text-base">
            Viandas pensadas por nutricionistas, con porciones medidas y verduras de estación.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
