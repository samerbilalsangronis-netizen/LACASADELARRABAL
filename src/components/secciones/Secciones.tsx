"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { menu } from "@/data/menu";
import { negocio } from "@/data/negocio";
import { precio } from "@/lib/formato";
import Image from "next/image";
import { Divisor, LuzFarol } from "../filete/Adornos";

const EASE = [0.65, 0, 0.35, 1] as const;

const pasos = [
  { t: "Elegí", d: "Mirá el menú de la semana y elegí tus platos. Podés combinar modalidades." },
  { t: "Armá", d: `Sumá al menos ${menu.pedidoMinimo} viandas, hasta 2 de cada plato. ¿Sin sal? Avisanos.` },
  { t: "Coordiná", d: "Retiro o envío a domicilio, el día y el horario que te queden mejor." },
  { t: "Disfrutá", d: "Recibí tus viandas listas. Heladera o freezer, como prefieras." },
];

/** Los pasos se encienden a medida que una línea los recorre con el scroll. */
export function ComoFunciona() {
  const ref = useRef<HTMLDivElement>(null);
  const reducido = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const linea = useTransform(scrollYProgress, [0, 1], [reducido ? 1 : 0, 1]);
  const ancho = useTransform(linea, (v) => `${v * 100}%`);

  return (
    <section id="como-funciona" className="fondo-vino relative overflow-hidden py-24 text-marfil md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid items-center gap-10 md:grid-cols-[1fr_0.85fr]">
          <div>
            <p className="chapa">Cómo funciona</p>
            <h2 className="titulo mt-3 max-w-3xl text-6xl md:text-8xl">
              Tu semana, <span className="titulo-ital letra-oro">resuelta.</span>
            </h2>
            <Divisor className="mt-6" />
          </div>
          <motion.div
            initial={{ opacity: 0, y: 30, rotate: 3 }}
            whileInView={{ opacity: 1, y: 0, rotate: 1.2 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.9, ease: [0.34, 1.3, 0.64, 1] }}
            className="relative"
          >
            <Image
              src="/filete/almacen.webp"
              alt="Almacén de barrio de noche, con la vidriera iluminada y el toldo a rayas"
              width={1100}
              height={825}
              sizes="(min-width: 768px) 45vw, 100vw"
              className="h-auto w-full rounded-md shadow-[0_24px_50px_rgb(0_0_0/0.55)]"
            />
            <LuzFarol className="left-[8%] top-[6%] h-[22%] w-[14%]" />
          </motion.div>
        </div>

        <div ref={ref} className="relative mt-16">
          {/* Línea que recorre los pasos: vertical en móvil, horizontal en escritorio */}
          <div className="absolute bottom-4 left-[39px] top-4 w-0.5 bg-marfil/20 md:bottom-auto md:left-10 md:right-10 md:top-[39px] md:h-0.5 md:w-auto" aria-hidden="true">
            <motion.div className="h-full w-full origin-top bg-oro md:hidden" style={{ scaleY: linea }} />
            <motion.div className="hidden h-full bg-oro md:block" style={{ width: ancho }} />
          </div>

          <ol className="relative grid gap-12 md:grid-cols-4 md:gap-8">
            {pasos.map((paso, i) => (
              <Paso key={paso.t} i={i} {...paso} progreso={linea} />
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

function Paso({ i, t, d, progreso }: { i: number; t: string; d: string; progreso: MotionValue<number> }) {
  const umbral = Math.max(0.02, i / 3.2);
  const encendido = useTransform(progreso, [umbral - 0.02, umbral], [0.45, 1]);
  const escala = useTransform(progreso, [umbral - 0.02, umbral, umbral + 0.05], [1, 1.2, 1]);
  return (
    <li className="flex gap-6 md:block">
      <motion.span
        style={{ opacity: encendido, scale: escala }}
        className="relative grid h-20 w-20 shrink-0 place-items-center"
      >
        <Image src="/filete/medallon.webp" alt="" width={700} height={717} className="absolute inset-0 h-full w-full object-contain" />
        <span className="titulo letra-oro relative -mt-1.5 text-3xl">{i + 1}</span>
      </motion.span>
      <div>
        <h3 className="titulo mt-1 text-4xl md:mt-6">{t}</h3>
        <p className="mt-3 max-w-xs text-[1.05rem] font-medium leading-relaxed text-marfil/90">{d}</p>
      </div>
    </li>
  );
}

export function Entregas() {
  const bloques = [
    { t: "Martes, miércoles y jueves", d: `De ${menu.franjas.join(" o de ")}.`, icono: "/filete/icono-1.webp" },
    { t: "Retiro o envío", d: "Retirás por el local coordinando día y horario, o te lo llevamos a tu casa.", icono: "/filete/icono-2.webp" },
    { t: "Traé tu tupper", d: "Usá tu envase reutilizable o pedí envases descartables.", icono: "/filete/icono-3.webp" },
    { t: "Aptas freezer", d: "Todas las viandas se pueden congelar. Organizá tu semana sin apuro.", icono: "/filete/icono-4.webp" },
  ];
  return (
    <section id="entregas" className="fondo-noche relative overflow-hidden py-24 md:py-32">
      <Image src="/filete/pajaro.webp" alt="" width={460} height={300} aria-hidden="true" className="pointer-events-none absolute right-6 top-10 hidden w-48 md:block" />
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <h2 className="titulo text-6xl text-marfil md:text-8xl">
            De nuestra casa <span className="titulo-ital letra-celeste">a la tuya.</span>
            <Divisor className="mt-6" />
          </h2>
          <p className="text-lg leading-relaxed text-marfil/75">
            Cada vianda trae {menu.porcion.join(", ").replace(/, ([^,]*)$/, " y $1")}. Todas a{" "}
            <strong className="text-oro">{precio(menu.viandas[0].precio)}</strong>.
          </p>
        </div>
        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {bloques.map((b, i) => (
            <motion.div
              key={b.t}
              initial={{ opacity: 0, y: 30, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1 : -1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: EASE }}
              className="group rounded-3xl bg-noche-2/90 p-7 text-center shadow-[inset_0_0_0_1.5px_var(--color-oro-osc),0_14px_30px_rgb(0_0_0/0.35)]"
            >
              <div className="mx-auto w-28 transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                <Image src={b.icono} alt="" width={420} height={500} className="h-auto w-full drop-shadow-[0_6px_10px_rgb(0_0_0/0.45)]" />
              </div>
              <h3 className="titulo mt-5 text-2xl text-oro">{b.t}</h3>
              <p className="mt-2 leading-relaxed text-marfil/70">{b.d}</p>
            </motion.div>
          ))}
        </div>

        {/* El carro de reparto entra andando */}
        <motion.div
          initial="fuera"
          whileInView="dentro"
          viewport={{ once: true, amount: 0.5 }}
          className="relative mt-16 overflow-hidden"
          aria-hidden="true"
        >
          <motion.div
            variants={{ fuera: { x: "-120vw" }, dentro: { x: "0vw" } }}
            transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto w-[min(88vw,520px)]"
          >
            <motion.div
              animate={{ y: [0, -3, 0, -2, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: "easeInOut" }}
            >
              <Image src="/filete/carro.webp" alt="" width={900} height={479} className="h-auto w-full drop-shadow-[0_12px_14px_rgb(0_0_0/0.45)]" />
            </motion.div>
          </motion.div>
          <div className="mx-auto mt-1 h-px max-w-3xl bg-[repeating-linear-gradient(90deg,var(--color-oro)_0_14px,transparent_14px_24px)] opacity-60" />
        </motion.div>
      </div>
    </section>
  );
}

const faqs = [
  { p: "¿Cuál es el pedido mínimo?", r: `${menu.pedidoMinimo} viandas en total. Podés combinarlas entre los menús Equilibrado, Keto y Vegano.` },
  { p: "¿Puedo pedirlas sin sal?", r: "Sí. Indicalo al confirmar tu pedido y las preparamos sin sal." },
  { p: "¿Se pueden congelar?", r: "Sí, todas las viandas son aptas freezer." },
  { p: "Tengo un plan nutricional, ¿me sirve?", r: "Contanos en los comentarios del pedido o escribinos por Instagram y vemos juntos cómo adaptarlo." },
  { p: "¿Cómo pago?", r: `${negocio.mediosDePago.slice(0, -1).join(", ")} o ${negocio.mediosDePago.at(-1)?.toLowerCase()}.` },
  { p: "Tengo alergias o intolerancias, ¿qué hago?", r: "Avisanos siempre en los comentarios, antes de confirmar, y te decimos si podemos prepararlo de forma segura." },
];

export function Preguntas() {
  return (
    <section id="preguntas" className="bg-noche py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr]">
        <div>
          <h2 className="titulo text-6xl text-marfil md:text-7xl">
            Lo que más <span className="titulo-ital letra-oro">nos preguntan</span>
          </h2>
          <Divisor className="mt-6" />
          <div className="relative mt-10 hidden w-44 md:block" aria-hidden="true">
            <Image src="/filete/farol.webp" alt="" width={520} height={984} className="h-auto w-full" />
            <LuzFarol className="-left-[14%] -top-[4%] h-[26%] w-[60%]" />
          </div>
        </div>
        <div className="divide-y divide-oro/25 border-y border-oro/25">
          {faqs.map((f) => (
            <details key={f.p} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold text-marfil md:text-2xl">
                {f.p}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-noche-2 text-xl text-oro shadow-[inset_0_0_0_1.5px_var(--color-oro)] transition-transform duration-300 group-open:rotate-45 group-open:bg-rojo group-open:text-marfil">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-xl leading-relaxed text-marfil/70">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className="fondo-noche pb-36 text-marfil">
      <div className="guarda" aria-hidden="true" />
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pt-16 text-center">
        <Image src="/filete/silueta.webp" alt="" width={1600} height={340} aria-hidden="true" className="mb-10 h-auto w-full max-w-3xl opacity-95" />
        <Image src="/filete/cartel.webp" alt="La Casa del Arrabal" width={1600} height={533} className="h-auto w-full max-w-md" />
        <p className="titulo-ital mt-4 text-xl text-oro">El bienestar empieza en casa</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={negocio.instagram} target="_blank" rel="noopener noreferrer" className="boton-filete px-6 py-3 text-sm">
            Instagram {negocio.instagramUsuario}
          </a>
          {negocio.whatsapp && (
            <a href={`https://wa.me/${negocio.whatsapp}`} target="_blank" rel="noopener noreferrer" className="boton-filete px-6 py-3 text-sm">
              WhatsApp
            </a>
          )}
        </div>
        <p className="mt-12 text-xs text-marfil/50">© 2026 {negocio.nombre}. Las fotos de los platos son ilustrativas.</p>
      </div>
    </footer>
  );
}
