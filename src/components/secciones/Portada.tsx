"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { menu } from "@/data/menu";

const ease = [0.65, 0, 0.35, 1] as const;

export function Portada() {
  const ref = useRef<HTMLElement>(null);
  const reducido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yFoto = useTransform(scrollYProgress, [0, 1], ["0%", reducido ? "0%" : "12%"]);
  const yFoto2 = useTransform(scrollYProgress, [0, 1], ["0%", reducido ? "0%" : "-18%"]);

  const entrada = (retraso: number) =>
    reducido
      ? {}
      : {
          initial: { opacity: 0, y: 20 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.9, delay: retraso, ease },
        };

  return (
    <section
      id="inicio"
      ref={ref}
      className="grano relative overflow-hidden bg-bosque pb-24 pt-32 text-crema md:min-h-dvh md:pb-0 md:pt-0"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:min-h-dvh md:grid-cols-[1.05fr_1fr]">
        <div className="md:py-32">
          <motion.p {...entrada(0.1)} className="rotulo text-dorado">
            Viandas caseras · {menu.semana}
          </motion.p>
          <motion.h1
            {...entrada(0.2)}
            className="mt-6 font-serif text-[2.9rem] leading-[1.02] md:text-7xl"
          >
            Tu bienestar,
            <br />
            <em className="text-ventana">a tu manera.</em>
          </motion.h1>
          <motion.p {...entrada(0.35)} className="mt-8 max-w-md text-lg leading-relaxed text-crema/75">
            Organizá tu semana, elegí tus comidas y disfrutá de una alimentación
            saludable sin preocuparte por cocinar.
          </motion.p>
          <motion.div {...entrada(0.5)} className="mt-10 flex flex-wrap gap-3">
            <a
              href="#menu"
              className="rounded-full bg-ventana px-7 py-4 text-sm font-medium text-bosque transition-colors hover:bg-crema"
            >
              Ver el menú de la semana
            </a>
            <a
              href="#como-funciona"
              className="rounded-full border border-crema/30 px-7 py-4 text-sm text-crema transition-colors hover:border-crema"
            >
              Cómo funciona
            </a>
          </motion.div>
          <motion.ul
            {...entrada(0.65)}
            className="mt-14 grid max-w-md grid-cols-3 gap-4 border-t border-dorado/25 pt-6 text-sm text-crema/70"
          >
            <li><span className="block font-serif text-3xl text-crema">8</span>platos esta semana</li>
            <li><span className="block font-serif text-3xl text-crema">❄</span>aptas freezer</li>
            <li><span className="block font-serif text-3xl text-crema">{menu.pedidoMinimo}</span>viandas mínimo</li>
          </motion.ul>
        </div>

        <div className="relative h-[460px] md:h-[640px]">
          <motion.div
            style={{ y: yFoto }}
            initial={reducido ? false : { clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: 1.3, delay: 0.25, ease }}
            className="absolute right-0 top-0 h-[82%] w-[78%] overflow-hidden"
          >
            <Image
              src={menu.viandas[0].foto}
              alt={menu.viandas[0].nombre}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 80vw"
              className="object-cover"
            />
          </motion.div>
          <motion.div
            style={{ y: yFoto2 }}
            initial={reducido ? false : { clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            transition={{ duration: 1.3, delay: 0.55, ease }}
            className="absolute bottom-0 left-0 h-[48%] w-[48%] overflow-hidden border-[6px] border-bosque"
          >
            <Image
              src={menu.viandas[6].foto}
              alt={menu.viandas[6].nombre}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
          </motion.div>
          {/* Marco dorado fino, eco del trazo del logo */}
          <motion.div
            aria-hidden="true"
            initial={reducido ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="pointer-events-none absolute right-[-14px] top-[14px] h-[82%] w-[78%] border border-dorado/60"
          />
        </div>
      </div>
    </section>
  );
}
