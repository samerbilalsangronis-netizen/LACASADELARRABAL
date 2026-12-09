import { menu } from "@/data/menu";
import { negocio } from "@/data/negocio";
import { precio } from "@/lib/formato";
import { LineaDorada } from "../LineaDorada";
import { Revelar } from "../Revelar";

const pasos = [
  { t: "Elegí", d: "Mirá el menú de la semana y elegí tus platos. Podés combinar modalidades." },
  { t: "Armá", d: `Sumá al menos ${menu.pedidoMinimo} viandas, hasta 2 de cada plato. Si las querés sin sal, avisanos.` },
  { t: "Coordiná", d: "Elegí retiro o envío a domicilio, el día y el horario que te quedan mejor." },
  { t: "Disfrutá", d: "Recibí tus viandas listas. Guardalas en la heladera o en el freezer." },
];

export function ComoFunciona() {
  return (
    <section id="como-funciona" className="grano relative bg-profundo py-24 text-crema md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Revelar>
          <p className="rotulo text-dorado">Cómo funciona</p>
          <h2 className="versalitas mt-4 max-w-xl text-5xl md:text-6xl">
            Tu semana resuelta en cuatro pasos
          </h2>
        </Revelar>
        <ol className="mt-16 grid gap-12 md:grid-cols-4 md:gap-8">
          {pasos.map((p, i) => (
            <Revelar key={p.t} retraso={i * 0.1}>
              <li>
                <span className="font-serif text-6xl text-dorado/70">{i + 1}</span>
                <LineaDorada className="mt-4" />
                <h3 className="mt-5 font-serif text-3xl">{p.t}</h3>
                <p className="mt-3 leading-relaxed text-crema/70">{p.d}</p>
              </li>
            </Revelar>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function Entregas() {
  const bloques = [
    {
      t: "Entregas",
      d: `${menu.diasEntrega.join(", ").replace(/, ([^,]*)$/, " y $1")}. De ${menu.franjas.join(" o de ")}.`,
    },
    { t: "Retiro o envío", d: "Retirás por el local coordinando día y horario, o te lo llevamos a tu casa." },
    { t: "Traé tu tupper", d: "Podés usar tu propio envase reutilizable o pedir envases descartables." },
    { t: "Aptas freezer", d: "Todas las viandas se pueden congelar. Organizá tu semana sin apuro." },
  ];
  return (
    <section id="entregas" className="bg-crema py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-16 px-5 md:grid-cols-[1fr_1.4fr]">
        <Revelar>
          <p className="rotulo text-dorado">Entregas y envases</p>
          <h2 className="versalitas mt-4 text-5xl text-bosque md:text-6xl">Comida de casa, a tu casa</h2>
          <p className="mt-6 text-lg leading-relaxed text-carbon/70">
            Cada vianda: {menu.porcion.join(", ").replace(/, ([^,]*)$/, " y $1")}.
            Todo a {precio(menu.viandas[0].precio)} por vianda.
          </p>
        </Revelar>
        <dl className="grid gap-x-10 gap-y-12 sm:grid-cols-2">
          {bloques.map((b, i) => (
            <Revelar key={b.t} retraso={i * 0.08}>
              <dt className="font-serif text-2xl text-bosque">{b.t}</dt>
              <LineaDorada className="mt-3 max-w-16" />
              <dd className="mt-3 leading-relaxed text-carbon/70">{b.d}</dd>
            </Revelar>
          ))}
        </dl>
      </div>
    </section>
  );
}

const faqs = [
  {
    p: "¿Cuál es el pedido mínimo?",
    r: `${menu.pedidoMinimo} viandas en total. Podés combinarlas entre los menús Equilibrado, Keto y Vegano.`,
  },
  { p: "¿Puedo pedir mis viandas sin sal?", r: "Sí. Indicalo al confirmar tu pedido y las preparamos sin sal." },
  { p: "¿Las viandas se pueden congelar?", r: "Sí, todas las viandas son aptas freezer." },
  {
    p: "¿Tengo un plan nutricional, me sirve?",
    r: "Contanos en los comentarios del pedido o escribinos por Instagram y vemos juntos cómo adaptarlo.",
  },
  {
    p: "¿Cómo pago?",
    r: `${negocio.mediosDePago.slice(0, -1).join(", ")} o ${negocio.mediosDePago.at(-1)?.toLowerCase()}.`,
  },
  {
    p: "¿Tengo alergias o intolerancias, qué hago?",
    r: "Avisanos siempre en los comentarios del pedido, antes de confirmarlo, y te confirmamos si podemos prepararlo de forma segura.",
  },
];

export function Preguntas() {
  return (
    <section id="preguntas" className="border-t border-bosque/10 bg-crema py-24 md:py-32">
      <div className="mx-auto max-w-3xl px-5">
        <Revelar>
          <p className="rotulo text-center text-dorado">Preguntas frecuentes</p>
          <h2 className="versalitas mt-4 text-center text-5xl text-bosque">Lo que más nos preguntan</h2>
        </Revelar>
        <div className="mt-14 divide-y divide-bosque/15 border-y border-bosque/15">
          {faqs.map((f) => (
            <details key={f.p} className="group py-6">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-bosque md:text-2xl">
                {f.p}
                <span className="text-2xl text-dorado transition-transform duration-300 group-open:rotate-45">+</span>
              </summary>
              <p className="mt-4 max-w-2xl leading-relaxed text-carbon/70">{f.r}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Pie() {
  return (
    <footer className="grano relative bg-bosque pb-36 pt-20 text-crema">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-5 text-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/logo.svg" alt="La Casa del Arrabal — El bienestar empieza en casa" className="w-full max-w-sm" />
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={negocio.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border border-dorado/50 px-6 py-3 text-sm transition-colors hover:border-dorado"
          >
            Instagram {negocio.instagramUsuario}
          </a>
          {negocio.whatsapp && (
            <a
              href={`https://wa.me/${negocio.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-dorado/50 px-6 py-3 text-sm transition-colors hover:border-dorado"
            >
              WhatsApp
            </a>
          )}
        </div>
        <p className="mt-12 text-xs text-crema/50">
          © 2026 {negocio.nombre}. Las fotos de los platos son ilustrativas.
        </p>
      </div>
    </footer>
  );
}
