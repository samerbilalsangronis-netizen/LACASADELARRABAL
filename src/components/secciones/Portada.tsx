"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { menu } from "@/data/menu";
import { CasaIlustrada, ORIGEN_VENTANA } from "./CasaIlustrada";

const FOTO = menu.viandas[0].foto;

/**
 * Portada narrativa (estilo FINO, con la casa del logo como protagonista):
 * 1. Titular y casa dibujada.  2. Se enciende la ventana.
 * 3. Dentro de la ventana aparece la comida.  4. La cámara entra por la ventana.
 */
export function Portada() {
  const ref = useRef<HTMLElement>(null);
  const reducido = useReducedMotion();
  const listo = useIntroTerminada();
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
  const humo = useTransform(p, [0.4, 0.5], [1, 0]);
  const escala = useTransform(p, [0.46, 0.86], [1, 30], { clamp: true });
  const vista = useTransform(p, [0.8, 0.88], [0, 1]);
  const vistaTextoOp = useTransform(p, [0.86, 0.94], [0, 1]);
  const marco = useTransform(p, [0.86, 0.94], [1, 0]);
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
            style={{ scale: escala, transformOrigin: ORIGEN_VENTANA }}
            className="w-[min(78vw,44vh)]"
          >
            <CasaIlustrada listo={listo} foto={FOTO} brillo={brillo} comida={comida} humo={humo} />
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
          {/* Una sola foto continua (como en los vidrios) y el marco de la ventana encima */}
          <Image src={FOTO} alt="" fill sizes="100vw" className="object-cover object-center" />
          <motion.div style={{ opacity: marco }} aria-hidden className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-bosque md:w-4" />
          <motion.div style={{ opacity: marco }} aria-hidden className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-bosque md:h-4" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(14_42_34/0.55),rgb(14_42_34/0.3)_70%)]" />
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

/** true cuando la intro ya no tapa la portada (o nunca se mostró). */
function useIntroTerminada() {
  const [listo, setListo] = useState(false);
  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains("intro-omitida")) {
      const t = window.setTimeout(() => setListo(true), 150);
      return () => window.clearTimeout(t);
    }
    const alCerrar = () => setListo(true);
    window.addEventListener("arrabal:intro-cierra", alCerrar);
    return () => window.removeEventListener("arrabal:intro-cierra", alCerrar);
  }, []);
  return listo;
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
