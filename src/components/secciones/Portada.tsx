"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { menu } from "@/data/menu";

const PLATOS = menu.viandas.filter((v) => v.categoria === "equilibrado");
const CADA = 3200;
const EASE = [0.65, 0, 0.35, 1] as const;
const REBOTE = [0.34, 1.56, 0.64, 1] as const;

/**
 * Portada fileteada: el cartel de la casa entra colgado de cadenas y se hamaca;
 * al lado, el marco fileteado va pasando los platos de la semana con su nombre
 * en la cinta. Flores, hoja y pájaro siguen al mouse (parallax).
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

      <motion.div
        style={{ y: salidaY, opacity: salidaOp }}
        className="relative mx-auto grid min-h-dvh max-w-6xl items-center gap-8 px-5 pb-14 pt-24 md:grid-cols-[1.1fr_0.9fr] md:gap-10 md:pb-12"
      >
        {/* Cartel colgado + bajada + botones */}
        <div className="relative z-20 text-center">
          <Cartel listo={listo} reducido={reducido} />
          <Aparece listo={listo} delay={0.9}>
            <p className="titulo mt-5 text-[1.8rem] text-marfil md:mt-7 md:text-[2.6rem]">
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
        </div>

        {/* Marco con los platos que van pasando */}
        <Vitrina listo={listo} reducido={reducido} mx={sx} my={sy} />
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
  "absolute bottom-[78%] h-[12vh] w-1.5 rounded-full md:h-[60vh] bg-[repeating-linear-gradient(180deg,var(--color-oro)_0_7px,var(--color-oro-osc)_7px_9px,transparent_9px_12px)]";

/** El cartel cae colgado de dos cadenas, se balancea y queda hamacándose. */
function Cartel({ listo, reducido }: { listo: boolean; reducido: boolean }) {
  return (
    <h1 className="relative mx-auto w-[min(88vw,560px)]">
      <span className="sr-only">La Casa del Arrabal: comida de casa para tu semana</span>
      <motion.span
        aria-hidden="true"
        className="block origin-top"
        initial={reducido ? { opacity: 0 } : { y: "-160%", rotate: -14 }}
        animate={!listo ? undefined : reducido ? { opacity: 1 } : { y: "0%", rotate: [-14, 9, -5, 3, -1.5, 0] }}
        transition={{
          y: { type: "spring", stiffness: 80, damping: 12 },
          rotate: { duration: 2.2, ease: "easeOut", times: [0, 0.25, 0.45, 0.65, 0.82, 1] },
          opacity: { duration: 0.6 },
        }}
      >
        <motion.span
          className="relative block origin-top"
          animate={listo && !reducido ? { rotate: [0, 1.2, 0, -1.2, 0] } : undefined}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2.2 }}
        >
          <span className={`${CADENA} left-[24%]`} />
          <span className={`${CADENA} right-[24%]`} />
          <Image
            src="/filete/cartel.webp"
            alt=""
            width={1600}
            height={533}
            priority
            className="relative h-auto w-full drop-shadow-[0_18px_28px_rgb(0_0_0/0.6)]"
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

/** Marco fileteado que pasa los platos de la semana, con adornos en parallax. */
function Vitrina({
  listo,
  reducido,
  mx,
  my,
}: {
  listo: boolean;
  reducido: boolean;
  mx: MotionValue<number>;
  my: MotionValue<number>;
}) {
  const [i, setI] = useState(0);
  const [pausa, setPausa] = useState(false);
  useEffect(() => {
    if (!listo || pausa || reducido) return;
    const t = window.setInterval(() => setI((n) => (n + 1) % PLATOS.length), CADA);
    return () => window.clearInterval(t);
  }, [listo, pausa, reducido]);
  const plato = PLATOS[i];

  const marcoP = useCapa(mx, my, -14);
  const flor1 = useCapa(mx, my, 40);
  const flor2 = useCapa(mx, my, -34);
  const hoja = useCapa(mx, my, 26);
  const pajaro = useCapa(mx, my, -48);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, rotate: 6 }}
      animate={listo ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
      transition={{ duration: 1, delay: 0.5, ease: [0.34, 1.3, 0.64, 1] }}
      onPointerEnter={() => setPausa(true)}
      onPointerLeave={() => setPausa(false)}
      className="relative mx-auto w-[min(62vw,40vh)] md:w-[min(100%,50vh)]"
    >
      <motion.div style={hoja} aria-hidden="true" className="absolute -left-[24%] top-[58%] w-[46%]">
        <Image src="/filete/hoja-izq.webp" alt="" width={460} height={372} className="h-auto w-full" />
      </motion.div>

      <motion.div style={pajaro} aria-hidden="true" className="absolute -right-[28%] top-[3%] z-20 w-[42%]">
        <motion.div
          initial={{ x: 160, y: -60, opacity: 0 }}
          animate={listo ? { x: 0, y: 0, opacity: 1 } : undefined}
          transition={{ duration: 1.4, delay: 1.1, ease: EASE }}
        >
          <motion.div
            animate={listo && !reducido ? { y: [0, -8, 0], rotate: [0, -3, 0] } : undefined}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: 2.5 }}
          >
            <Image src="/filete/pajaro.webp" alt="" width={460} height={300} className="h-auto w-full" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Marco con la foto */}
      <motion.div style={marcoP} className="relative z-10 aspect-[900/1138] w-full">
        <div className="absolute bottom-[8.6%] left-[7.4%] right-[7.6%] top-[13%] overflow-hidden bg-noche-2">
          <AnimatePresence initial={false}>
            <motion.div
              key={plato.id}
              initial={{ opacity: 0, scale: 1.15 }}
              animate={{ opacity: 1, scale: 1.03 }}
              exit={{ opacity: 0 }}
              transition={{ opacity: { duration: 0.8 }, scale: { duration: CADA / 1000 + 0.8, ease: "linear" } }}
              className="absolute inset-0"
            >
              <Image src={plato.foto} alt={plato.nombre} fill sizes="(min-width: 768px) 40vw, 62vw" className="object-cover" />
            </motion.div>
          </AnimatePresence>
        </div>
        <Image src="/filete/marco.webp" alt="" fill sizes="(min-width: 768px) 40vw, 62vw" priority className="pointer-events-none object-contain" />
      </motion.div>

      <motion.div style={flor1} aria-hidden="true" className="absolute -left-[14%] -top-[4%] z-20 w-[30%]">
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          animate={listo ? { scale: 1, rotate: -12 } : undefined}
          transition={{ duration: 0.8, delay: 1.2, ease: REBOTE }}
        >
          <Image src="/filete/flor-roja.webp" alt="" width={460} height={408} className="h-auto w-full" />
        </motion.div>
      </motion.div>
      <motion.div style={flor2} aria-hidden="true" className="absolute -right-[10%] bottom-[22%] z-20 w-[24%]">
        <motion.div
          initial={{ scale: 0, rotate: 90 }}
          animate={listo ? { scale: 1, rotate: 10 } : undefined}
          transition={{ duration: 0.8, delay: 1.35, ease: REBOTE }}
        >
          <Image src="/filete/flor-celeste.webp" alt="" width={460} height={385} className="h-auto w-full" />
        </motion.div>
      </motion.div>

      {/* Cinta con el nombre del plato */}
      <div className="relative z-30 -mx-[14%] -mt-[10%]">
        <Image src="/filete/cinta.webp" alt="" width={1400} height={433} className="h-auto w-full drop-shadow-[0_8px_14px_rgb(0_0_0/0.5)]" />
        <div className="absolute inset-x-[15%] bottom-[30%] top-[30%] grid place-items-center overflow-hidden text-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={plato.id}
              initial={{ y: "110%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              exit={{ y: "-110%", opacity: 0 }}
              transition={{ duration: 0.45, ease: EASE }}
              className="titulo-ital truncate px-1 text-[clamp(0.68rem,3.3vw,1.3rem)] md:text-[clamp(0.8rem,1.9vh,1.3rem)] font-semibold leading-tight text-rojo-osc"
            >
              {plato.nombre}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-1 flex justify-center gap-1.5">
        {PLATOS.map((p, n) => (
          <button
            key={p.id}
            type="button"
            aria-label={`Ver ${p.nombre}`}
            aria-pressed={n === i}
            onClick={() => setI(n)}
            className="grid h-6 place-items-center px-0.5"
          >
            <span className={`block h-2 rounded-full transition-all duration-300 ${n === i ? "w-6 bg-oro" : "w-2 bg-marfil/30 hover:bg-marfil/60"}`} />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/** Los ornamentos de las esquinas crecen desde su rincón. */
function Esquinas({ listo }: { listo: boolean }) {
  const pos = [
    { c: "left-0 top-20 hidden md:block", o: "0% 0%", f: "" },
    { c: "right-0 top-20 hidden md:block", o: "100% 0%", f: "-scale-x-100" },
    { c: "left-0 bottom-0", o: "0% 100%", f: "-scale-y-100" },
    { c: "right-0 bottom-0", o: "100% 100%", f: "-scale-100" },
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      {pos.map(({ c, o, f }, n) => (
        <motion.div
          key={c}
          initial={{ scale: 0, opacity: 0 }}
          animate={listo ? { scale: 1, opacity: 1 } : undefined}
          transition={{ duration: 0.9, delay: 0.2 + n * 0.12, ease: [0.34, 1.3, 0.64, 1] }}
          style={{ transformOrigin: o }}
          className={`absolute w-[22vw] max-w-[190px] p-2 md:w-[12vw] md:p-4 ${c}`}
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
