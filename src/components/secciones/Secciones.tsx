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
import { IconoBolsa, IconoCalendario, IconoFreezer, IconoTupper } from "./IconosEntrega";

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
    <section id="como-funciona" className="mantel mantel-crema bg-terracota py-24 text-papel md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <p className="rotulo text-ventana">Cómo funciona</p>
        <h2 className="titulo mt-3 max-w-3xl text-6xl md:text-8xl">
          Tu semana, <span className="titulo-ital text-ventana">resuelta.</span>
        </h2>

        <div ref={ref} className="relative mt-16">
          {/* Línea que recorre los pasos: vertical en móvil, horizontal en escritorio */}
          <div className="absolute bottom-4 left-[27px] top-4 w-0.5 bg-papel/25 md:bottom-auto md:left-7 md:right-7 md:top-[27px] md:h-0.5 md:w-auto" aria-hidden="true">
            <motion.div className="h-full w-full origin-top bg-ventana md:hidden" style={{ scaleY: linea }} />
            <motion.div className="hidden h-full bg-ventana md:block" style={{ width: ancho }} />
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
  const fondo = useTransform(progreso, [umbral - 0.02, umbral], ["#c4583a", "#f2c46d"]);
  const color = useTransform(progreso, [umbral - 0.02, umbral], ["#f7f0e3", "#0e2a22"]);
  const escala = useTransform(progreso, [umbral - 0.02, umbral, umbral + 0.05], [1, 1.2, 1]);
  return (
    <li className="flex gap-6 md:block">
      <motion.span
        style={{ backgroundColor: fondo, color, scale: escala }}
        className="titulo grid h-14 w-14 shrink-0 place-items-center rounded-full border-2 border-ventana text-2xl"
      >
        {i + 1}
      </motion.span>
      <div>
        <h3 className="titulo mt-1 text-4xl md:mt-6">{t}</h3>
        <p className="mt-3 max-w-xs text-[1.05rem] font-medium leading-relaxed text-papel">{d}</p>
      </div>
    </li>
  );
}

export function Entregas() {
  const bloques = [
    { t: "Martes, miércoles y jueves", d: `De ${menu.franjas.join(" o de ")}.`, Icono: IconoCalendario },
    { t: "Retiro o envío", d: "Retirás por el local coordinando día y horario, o te lo llevamos a tu casa.", Icono: IconoBolsa },
    { t: "Traé tu tupper", d: "Usá tu envase reutilizable o pedí envases descartables.", Icono: IconoTupper },
    { t: "Aptas freezer", d: "Todas las viandas se pueden congelar. Organizá tu semana sin apuro.", Icono: IconoFreezer },
  ];
  return (
    <section id="entregas" className="bg-salvia py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-10 md:grid-cols-2 md:items-end">
          <h2 className="titulo text-6xl md:text-8xl">
            De nuestra casa <span className="titulo-ital text-terracota-osc">a la tuya.</span>
          </h2>
          <p className="text-lg leading-relaxed text-bosque/80">
            Cada vianda trae {menu.porcion.join(", ").replace(/, ([^,]*)$/, " y $1")}. Todas a{" "}
            <strong>{precio(menu.viandas[0].precio)}</strong>.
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
              className="group rounded-3xl bg-papel p-7 shadow-[4px_4px_0_var(--color-bosque)]"
            >
              <div className="-ml-1 inline-block transition-transform duration-300 ease-out group-hover:-rotate-6 group-hover:scale-110">
                <b.Icono />
              </div>
              <h3 className="titulo mt-4 text-2xl">{b.t}</h3>
              <p className="mt-2 leading-relaxed text-bosque/70">{b.d}</p>
            </motion.div>
          ))}
        </div>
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
    <section id="preguntas" className="bg-papel py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 md:grid-cols-[0.8fr_1.2fr]">
        <h2 className="titulo text-6xl md:text-7xl">
          Lo que más <span className="titulo-ital text-terracota">nos preguntan</span>
        </h2>
        <div className="divide-y-2 divide-dashed divide-bosque/15 border-y-2 border-dashed border-bosque/15">
          {faqs.map((f) => (
            <details key={f.p} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-xl font-semibold md:text-2xl">
                {f.p}
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-crema text-xl transition-transform duration-300 group-open:rotate-45 group-open:bg-ventana">
                  +
                </span>
              </summary>
              <p className="mt-4 max-w-xl leading-relaxed text-bosque/70">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className="bg-bosque pb-36 pt-20 text-papel">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.svg" alt="La Casa del Arrabal — El bienestar empieza en casa" className="w-full max-w-sm" />
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <a href={negocio.instagram} target="_blank" rel="noopener noreferrer" className="rounded-full bg-papel px-6 py-3 text-sm font-semibold text-bosque transition-colors hover:bg-ventana">
            Instagram {negocio.instagramUsuario}
          </a>
          {negocio.whatsapp && (
            <a href={`https://wa.me/${negocio.whatsapp}`} target="_blank" rel="noopener noreferrer" className="rounded-full bg-papel px-6 py-3 text-sm font-semibold text-bosque transition-colors hover:bg-ventana">
              WhatsApp
            </a>
          )}
        </div>
        <p className="mt-12 text-xs text-papel/50">© 2026 {negocio.nombre}. Las fotos de los platos son ilustrativas.</p>
      </div>
    </footer>
  );
}
