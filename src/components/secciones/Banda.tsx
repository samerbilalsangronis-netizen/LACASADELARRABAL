"use client";

import ScrollVelocity from "@/components/bits/ScrollVelocity";

/** Cinta de frases entre secciones: avanza sola y se acelera con el scroll. */
export function Banda() {
  return (
    <div className="overflow-hidden border-y-4 border-bosque bg-ventana py-6 text-bosque md:py-8" aria-label="Comida de casa, menú nuevo cada semana, retiro o envío, traé tu tupper, aptas freezer">
      <div aria-hidden="true">
        <ScrollVelocity
          texts={["Comida de casa ✦ Menú nuevo cada semana ✦", "Retiro o envío ✦ Traé tu tupper ✦ Aptas freezer ✦"]}
          velocity={40}
          numCopies={4}
          skewWithVelocity={6}
          outlineAlternate
          gap={32}
          fontSize="clamp(2.4rem, 6.5vw, 5.5rem)"
          fontWeight={600}
          scrollerClassName="py-1"
          scrollerStyle={{ fontFamily: "var(--font-display)", fontVariationSettings: '"SOFT" 100', filter: "none", letterSpacing: "-0.01em" }}
        />
      </div>
    </div>
  );
}
