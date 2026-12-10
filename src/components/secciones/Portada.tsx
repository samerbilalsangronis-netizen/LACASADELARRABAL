"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  type MotionValue,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { menu } from "@/data/menu";
import { VentanaFileteada, ORIGEN_VENTANA } from "./VentanaFileteada";

const FOTO = menu.viandas[0].foto;

/**
 * Portada fileteada: el cartel de la casa sobre la chapa verde noche y la
 * ventana fileteada encendida. Al bajar, los vidrios muestran la comida y la
 * cámara entra por la ventana hasta la mesa.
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
  const esquinas = useTransform(p, [0.4, 0.6], [1, 0]);
  const msgOp = useTransform(p, [0.2, 0.28, 0.42, 0.5], [0, 1, 1, 0]);
  const msgY = useTransform(p, [0.2, 0.28], [30, 0]);
  const brillo = useTransform(p, [0.1, 0.28], [0.75, 1]);
  const comida = useTransform(p, [0.28, 0.46], [0, 1]);
  const escala = useTransform(p, [0.46, 0.86], [1, 22], { clamp: true });
  const vista = useTransform(p, [0.8, 0.88], [0, 1]);
  const vistaTextoOp = useTransform(p, [0.86, 0.94], [0, 1]);
  const marco = useTransform(p, [0.86, 0.94], [1, 0]);
  const vistaTextoY = useTransform(p, [0.86, 0.94], [40, 0]);
  const pista = useTransform(p, [0, 0.06], [1, 0]);

  if (reducido) return <PortadaEstatica />;

  return (
    <section id="inicio" ref={ref} className="relative h-[420vh]">
      <div className="fondo-noche sticky top-0 h-dvh overflow-hidden">
        <Esquinas opacidad={esquinas} />

        {/* Cartel y bajada */}
        <motion.div
          style={{ opacity: titularOp, y: titularY }}
          className="absolute inset-x-0 top-0 z-10 px-5 pt-20 text-center md:pt-24"
        >
          <h1>
            <span className="sr-only">La Casa del Arrabal: comida de casa para tu semana</span>
            <motion.span
              initial={{ opacity: 0, scale: 0.9, y: -10 }}
              animate={listo ? { opacity: 1, scale: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, ease: [0.34, 1.4, 0.64, 1] }}
              className="mx-auto block w-[min(90vw,560px)] drop-shadow-[0_10px_24px_rgb(0_0_0/0.6)] md:w-[min(52vw,600px)]"
              aria-hidden="true"
            >
              <Image src="/filete/cartel.webp" alt="" width={1600} height={533} priority className="h-auto w-full" />
            </motion.span>
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={listo ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="titulo mt-3 text-[1.7rem] text-marfil md:mt-4 md:text-[2.6rem]"
          >
            Comida de casa, <span className="titulo-ital letra-oro">para tu semana.</span>
          </motion.p>
        </motion.div>

        {/* La ventana */}
        <div className="absolute inset-x-0 bottom-[12vh] flex justify-center md:bottom-[3vh]">
          <motion.div
            style={{ scale: escala, transformOrigin: ORIGEN_VENTANA }}
            className="w-[min(84vw,48vh)] md:w-[min(40vw,46vh)]"
          >
            <VentanaFileteada listo={listo} foto={FOTO} brillo={brillo} comida={comida} />
          </motion.div>
        </div>

        {/* Mensaje intermedio */}
        <motion.div
          style={{ opacity: msgOp, y: msgY }}
          className="pointer-events-none absolute inset-x-0 top-24 z-10 px-5 text-center md:top-28"
        >
          <p className="titulo mx-auto max-w-3xl text-4xl text-marfil md:text-6xl">
            Cocinamos como en casa,
            <br />
            <span className="titulo-ital letra-oro">para que vos no tengas que hacerlo.</span>
          </p>
        </motion.div>

        {/* Pista de scroll */}
        <motion.div
          style={{ opacity: pista }}
          className="absolute bottom-6 right-6 z-10 hidden flex-col items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-oro/80 md:flex"
        >
          Deslizá y pasá
          <motion.span
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="block h-6 w-px bg-oro/60"
          />
        </motion.div>

        {/* Vista a través de la ventana: la comida, partida por el marco dorado */}
        <motion.div style={{ opacity: vista }} className="absolute inset-0 z-20">
          <Image src={FOTO} alt="" fill sizes="100vw" className="object-cover object-center" />
          <motion.div style={{ opacity: marco }} aria-hidden className="absolute inset-y-0 left-1/2 w-3 -translate-x-1/2 bg-oro md:w-4" />
          <motion.div style={{ opacity: marco }} aria-hidden className="absolute inset-x-0 top-1/2 h-3 -translate-y-1/2 bg-oro md:h-4" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgb(10_23_18/0.78),rgb(10_23_18/0.45)_75%)]" />
          <motion.div
            style={{ opacity: vistaTextoOp, y: vistaTextoY }}
            className="absolute inset-0 grid place-items-center px-5 text-center text-marfil"
          >
            <div>
              <p className="rotulo text-oro">Pasá, que ya está la comida</p>
              <p className="titulo mt-4 text-5xl md:text-8xl">
                El menú de <span className="titulo-ital letra-oro">esta semana</span>
              </p>
              <a href="#menu" className="boton-filete mt-10 px-8 py-4">
                Ver los 8 platos
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/** Ornamentos en las cuatro esquinas (la misma pieza, espejada). */
function Esquinas({ opacidad }: { opacidad?: MotionValue<number> }) {
  const pos = [
    "left-0 top-20 hidden md:block",
    "right-0 top-20 hidden -scale-x-100 md:block",
    "left-0 bottom-0 -scale-y-100",
    "right-0 bottom-0 -scale-100",
  ];
  return (
    <motion.div style={{ opacity: opacidad }} aria-hidden="true" className="pointer-events-none absolute inset-0">
      {pos.map((c) => (
        <div key={c} className={`absolute w-[26vw] max-w-[230px] p-2 md:w-[16vw] md:p-4 ${c}`}>
          <Image src="/filete/esquina.webp" alt="" width={700} height={721} className="h-auto w-full" />
        </div>
      ))}
    </motion.div>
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
    <section id="inicio" className="fondo-noche relative px-5 pb-24 pt-28 text-center">
      <Esquinas />
      <h1>
        <span className="sr-only">La Casa del Arrabal: comida de casa para tu semana</span>
        <Image src="/filete/cartel.webp" alt="" width={1600} height={533} priority className="mx-auto h-auto w-[min(90vw,600px)]" />
      </h1>
      <p className="titulo mt-4 text-3xl text-marfil md:text-5xl">
        Comida de casa, <span className="titulo-ital letra-oro">para tu semana.</span>
      </p>
      <a href="#menu" className="boton-filete mt-10 px-8 py-4">
        Ver el menú de la semana
      </a>
    </section>
  );
}
