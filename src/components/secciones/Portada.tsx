"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { menu } from "@/data/menu";
import { platosAnteriores } from "@/data/platosAnteriores";
import { LuzFarol } from "../filete/Adornos";

const EASE = [0.65, 0, 0.35, 1] as const;
const REBOTE = [0.34, 1.56, 0.64, 1] as const;

/**
 * Portada fileteada: el cartel de la casa, grande y al centro, entra colgado
 * de cadenas y se hamaca. A los lados, dos faroles encendidos; cuando haya
 * fotos de platos anteriores (data/platosAnteriores), un collage en su lugar.
 * Flores, pájaro y faroles siguen al mouse (parallax).
 */
export function Portada() {
  const ref = useRef<HTMLElement>(null);
  const reducido = useReducedMotion() ?? false;
  const listo = useIntroTerminada();

  // Parallax con el mouse: -0,5…0,5 suavizado.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 60, damping: 18 });
  const sy = useSpring(my, { stiffness: 60, damping: 18 });

  // Al salir con el scroll, el contenido sube y se apaga un poco.
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const salidaY = useTransform(scrollYProgress, [0, 1], [0, reducido ? 0 : -120]);
  const salidaOp = useTransform(scrollYProgress, [0, 0.8], [1, reducido ? 1 : 0.2]);
  const hayCollage = platosAnteriores.length > 0;

  return (
    <section
      id="inicio"
      ref={ref}
      onPointerMove={(e) => {
        if (reducido || e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      className="fondo-noche relative overflow-hidden"
    >
      <Esquinas listo={listo} />
      {hayCollage ? (
        <Collage listo={listo} mx={sx} my={sy} />
      ) : (
        <Faroles listo={listo} mx={sx} my={sy} />
      )}

      <motion.div
        style={{ y: salidaY, opacity: salidaOp }}
        className="relative z-10 mx-auto flex min-h-dvh max-w-4xl flex-col items-center justify-center px-5 pb-14 pt-24 text-center"
      >
        <div className="relative">
          <Cartel listo={listo} reducido={reducido} />
          <Adornos listo={listo} reducido={reducido} mx={sx} my={sy} />
        </div>
        <Aparece listo={listo} delay={0.9}>
          <p className="titulo mt-5 text-[1.8rem] text-marfil md:mt-6 md:text-[2.6rem]">
            Comida de casa, <span className="titulo-ital letra-oro">para tu semana.</span>
          </p>
        </Aparece>
        <Aparece listo={listo} delay={1.05}>
          <p className="mx-auto mt-3 max-w-md text-marfil/70 md:text-lg">
            {menu.semana}. Elegí tus platos y comé como en casa.
          </p>
        </Aparece>
        <Aparece listo={listo} delay={1.2}>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <a href="#menu" className="boton-filete px-8 py-4">
              Ver el menú
            </a>
            <a
              href="#como-funciona"
              className="rounded-full px-5 py-3 font-semibold text-oro underline decoration-oro/50 decoration-2 underline-offset-4 transition-colors hover:text-marfil"
            >
              Cómo funciona
            </a>
          </div>
        </Aparece>
      </motion.div>
    </section>
  );
}

function Aparece({ listo, delay, children }: { listo: boolean; delay: number; children: React.ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={listo ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

const CADENA =
  "absolute bottom-[78%] h-[10vh] w-1.5 rounded-full [mask-image:linear-gradient(to_bottom,transparent,black_65%)] md:h-[15vh] bg-[repeating-linear-gradient(180deg,var(--color-oro)_0_7px,var(--color-oro-osc)_7px_9px,transparent_9px_12px)]";

/** El cartel cae colgado de dos cadenas, se balancea y queda hamacándose. */
function Cartel({ listo, reducido }: { listo: boolean; reducido: boolean }) {
  return (
    <h1 className="relative mx-auto w-[min(90vw,820px,105vh)]">
      <span className="sr-only">La Casa del Arrabal: comida de casa para tu semana</span>
      <motion.span
        aria-hidden="true"
        className="block origin-top"
        initial={reducido ? { opacity: 0 } : { y: "-160%", rotate: -12 }}
        animate={!listo ? undefined : reducido ? { opacity: 1 } : { y: "0%", rotate: [-12, 8, -4.5, 2.5, -1, 0] }}
        transition={{
          y: { type: "spring", stiffness: 80, damping: 12 },
          rotate: { duration: 2.2, ease: "easeOut", times: [0, 0.25, 0.45, 0.65, 0.82, 1] },
          opacity: { duration: 0.6 },
        }}
      >
        <motion.span
          className="relative block origin-top"
          animate={listo && !reducido ? { rotate: [0, 1, 0, -1, 0] } : undefined}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
        >
          <span className={`${CADENA} left-[26%]`} />
          <span className={`${CADENA} right-[26%]`} />
          <Image
            src="/filete/cartel.webp"
            alt=""
            width={1600}
            height={533}
            priority
            className="relative h-auto w-full drop-shadow-[0_22px_32px_rgb(0_0_0/0.65)]"
          />
          {/* Chapita colgada del cartel */}
          <motion.span
            className="relative -mt-2 block origin-top"
            animate={listo && !reducido ? { rotate: [0, -3, 0, 3, 0] } : undefined}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 2.4 }}
          >
            <span className="mx-auto flex w-24 justify-between px-3" aria-hidden="true">
              <span className="h-4 w-1 rounded-full bg-[repeating-linear-gradient(180deg,var(--color-oro)_0_4px,transparent_4px_6px)]" />
              <span className="h-4 w-1 rounded-full bg-[repeating-linear-gradient(180deg,var(--color-oro)_0_4px,transparent_4px_6px)]" />
            </span>
            <span className="chapa !rotate-0">Viandas caseras · Menú semanal</span>
          </motion.span>
        </motion.span>
      </motion.span>
    </h1>
  );
}

/** Desplazamiento de un adorno según su profundidad. */
function useCapa(mx: MotionValue<number>, my: MotionValue<number>, f: number) {
  const x = useTransform(mx, (v) => v * f);
  const y = useTransform(my, (v) => v * f);
  return { x, y };
}

const REBOTE_FLOR = { duration: 0.8, ease: REBOTE };

/** Flores y pájaro alrededor del cartel, que aparecen después de que cae. */
function Adornos({ listo, reducido, mx, my }: { listo: boolean; reducido: boolean; mx: MotionValue<number>; my: MotionValue<number> }) {
  const f1 = useCapa(mx, my, 30);
  const f2 = useCapa(mx, my, -26);
  const pj = useCapa(mx, my, -40);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <motion.div style={f1} className="absolute -left-[4%] -top-[10%] w-[15%]">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={listo ? { scale: 1, rotate: -14 } : undefined}
          transition={{ ...REBOTE_FLOR, delay: 1.5 }}
        >
          <Image src="/filete/flor-roja.webp" alt="" width={460} height={408} className="h-auto w-full drop-shadow-[0_6px_10px_rgb(0_0_0/0.5)]" />
        </motion.div>
      </motion.div>
      <motion.div style={f2} className="absolute -right-[2%] top-[32%] w-[11%]">
        <motion.div
          initial={{ scale: 0, rotate: 90 }}
          animate={listo ? { scale: 1, rotate: 12 } : undefined}
          transition={{ ...REBOTE_FLOR, delay: 1.65 }}
        >
          <Image src="/filete/flor-celeste.webp" alt="" width={460} height={385} className="h-auto w-full drop-shadow-[0_6px_10px_rgb(0_0_0/0.5)]" />
        </motion.div>
      </motion.div>
      <motion.div style={pj} className="absolute -right-[14%] -top-[22%] hidden w-[20%] md:block">
        <motion.div
          initial={{ x: 200, y: -80, opacity: 0 }}
          animate={listo ? { x: 0, y: 0, opacity: 1 } : undefined}
          transition={{ duration: 1.4, delay: 1.4, ease: EASE }}
        >
          <motion.div
            animate={listo && !reducido ? { y: [0, -8, 0], rotate: [0, -3, 0] } : undefined}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 2.8 }}
          >
            <Image src="/filete/pajaro.webp" alt="" width={460} height={300} className="h-auto w-full" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/** Dos faroles encendidos a los lados, como una calle del arrabal. */
function Faroles({ listo, mx, my }: { listo: boolean; mx: MotionValue<number>; my: MotionValue<number> }) {
  const izq = useCapa(mx, my, 14);
  const der = useCapa(mx, my, -14);
  const lados = [
    { capa: izq, pos: "left-[2%]", espejo: "-scale-x-100", desde: -80 },
    { capa: der, pos: "right-[2%]", espejo: "", desde: 80 },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {lados.map(({ capa, pos, espejo, desde }, n) => (
        <motion.div key={pos} style={capa} className={`absolute bottom-0 ${pos}`}>
          <motion.div
            initial={{ opacity: 0, x: desde }}
            animate={listo ? { opacity: 1, x: 0 } : undefined}
            transition={{ duration: 1.1, delay: 0.6 + n * 0.15, ease: EASE }}
            className={`relative h-[min(68vh,560px)] ${espejo}`}
          >
            <Image src="/filete/farol.webp" alt="" width={520} height={984} className="h-full w-auto drop-shadow-[0_10px_20px_rgb(0_0_0/0.5)]" />
            <LuzFarol className="-left-[14%] -top-[4%] h-[26%] w-[60%]" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

/** Collage de fotos reales de platos anteriores, en marquitos alrededor del cartel. */
const LUGARES = [
  "left-[3%] top-[18%] -rotate-6",
  "left-[8%] top-[52%] rotate-3",
  "left-[2%] bottom-[4%] -rotate-2",
  "right-[3%] top-[16%] rotate-6",
  "right-[9%] top-[50%] -rotate-3",
  "right-[2%] bottom-[5%] rotate-2",
];
function Collage({ listo, mx, my }: { listo: boolean; mx: MotionValue<number>; my: MotionValue<number> }) {
  const lejos = useCapa(mx, my, 18);
  const cerca = useCapa(mx, my, -24);
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      {platosAnteriores.slice(0, LUGARES.length).map((p, n) => (
        <motion.div key={p.foto} style={n % 2 ? cerca : lejos} className={`absolute w-[min(14vw,200px)] ${LUGARES[n]}`}>
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={listo ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.8, delay: 1 + n * 0.12, ease: REBOTE }}
            className="relative aspect-[900/1138]"
          >
            <div className="absolute bottom-[8.6%] left-[7.4%] right-[7.6%] top-[13%] overflow-hidden bg-noche-2">
              <Image src={p.foto} alt="" fill sizes="200px" className="object-cover" />
            </div>
            <Image src="/filete/marco.webp" alt="" fill sizes="200px" className="object-contain drop-shadow-[0_10px_16px_rgb(0_0_0/0.5)]" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}

/** Los ornamentos de las esquinas de arriba crecen desde su rincón. */
function Esquinas({ listo }: { listo: boolean }) {
  const pos = [
    { c: "left-0 top-16 md:top-20", o: "0% 0%", f: "" },
    { c: "right-0 top-16 md:top-20", o: "100% 0%", f: "-scale-x-100" },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden md:block">
      {pos.map(({ c, o, f }, n) => (
        <motion.div
          key={c}
          initial={{ scale: 0, opacity: 0 }}
          animate={listo ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.9, delay: 0.2 + n * 0.12, ease: [0.34, 1.3, 0.64, 1] }}
          style={{ transformOrigin: o }}
          className={`absolute w-[12vw] max-w-[190px] p-4 ${c}`}
        >
          <div className={f}>
            <Image src="/filete/esquina.webp" alt="" width={700} height={721} className="h-auto w-full" />
          </div>
        </motion.div>
      ))}
    </div>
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
