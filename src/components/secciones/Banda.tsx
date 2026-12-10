"use client";

import ScrollVelocity from "@/components/bits/ScrollVelocity";

/** Cinta de frases entre secciones: avanza sola y se acelera con el scroll. */
export function Banda() {
  return (
    <div className="overflow-hidden bg-noche" aria-label="Comida de casa, menú nuevo cada semana, retiro o envío, traé tu tupper, aptas freezer">
      <div className="guarda" aria-hidden="true" />
      <div aria-hidden="true" className="bg-noche-2 py-5 text-oro md:py-7">
        <ScrollVelocity
          texts={["Comida de casa ❦ Menú nuevo cada semana ❦", "Retiro o envío ❦ Traé tu tupper ❦ Aptas freezer ❦"]}
          velocity={40}
          numCopies={4}
          skewWithVelocity={6}
          outlineAlternate
          gap={32}
          fontSize="clamp(2.4rem, 6.5vw, 5.5rem)"
          fontWeight={600}
          scrollerClassName="py-1"
          scrollerStyle={{ fontFamily: "var(--font-display)", fontVariationSettings: '"SOFT" 100', filter: "drop-shadow(2px 3px 0 #000)", letterSpacing: "-0.01em" }}
        />
      </div>
      <div className="guarda" aria-hidden="true" />
    </div>
  );
}
