"use client";

import { motion, type MotionValue } from "motion/react";

/**
 * La casa de la portada: ilustración plana con relleno, techo de tejas,
 * postigos, jardinera y humo de chimenea. Se construye al terminar la intro.
 * La ventana (centro en 200,237 del viewBox 400×420) es el punto por donde
 * entra la cámara: ver ORIGEN_VENTANA.
 */
export const ORIGEN_VENTANA = "50% 56.43%";

const TINTA = "var(--color-bosque)";
type Curva = readonly [number, number, number, number];
const pop: Curva = [0.34, 1.56, 0.64, 1];
const suave: Curva = [0.65, 0, 0.35, 1];

type Props = {
  listo: boolean;
  foto: string;
  brillo: MotionValue<number>;
  comida: MotionValue<number>;
  humo: MotionValue<number>;
};

export function CasaIlustrada({ listo, foto, brillo, comida, humo }: Props) {
  /** Aparece creciendo desde un punto de su propia caja. */
  const crece = (delay: number, origen: string, desde: { scaleX?: number; scaleY?: number; scale?: number }, ease: Curva = pop) => ({
    initial: { ...desde, opacity: 0 },
    animate: listo ? { scaleX: 1, scaleY: 1, scale: 1, opacity: 1 } : undefined,
    transition: { duration: 0.6, delay, ease },
    style: { transformOrigin: origen, transformBox: "fill-box" as const },
  });

  return (
    <svg viewBox="0 0 400 420" className="h-auto w-full overflow-visible" aria-hidden="true">
      <defs>
        <pattern id="tejas" width="22" height="14" patternUnits="userSpaceOnUse">
          <rect width="22" height="14" fill="var(--color-terracota)" />
          <path d="M0 0 A11 11 0 0 0 22 0" fill="none" stroke="var(--color-terracota-osc)" strokeWidth="2.5" />
        </pattern>
        <clipPath id="vidrios">
          <rect x="162" y="196" width="36" height="36" />
          <rect x="202" y="196" width="36" height="36" />
          <rect x="162" y="236" width="36" height="36" />
          <rect x="202" y="236" width="36" height="36" />
        </clipPath>
      </defs>

      {/* Suelo */}
      <motion.ellipse cx="200" cy="389" rx="188" ry="13" fill="var(--color-salvia)" {...crece(0, "50% 50%", { scaleX: 0 }, suave)} />

      {/* Humo */}
      <motion.g style={{ opacity: humo }}>
        {[0, 1, 2].map((i) => (
          <motion.circle
            key={i}
            cx="269"
            cy="62"
            r="9"
            fill="var(--color-papel)"
            stroke={TINTA}
            strokeOpacity="0.35"
            strokeWidth="2.5"
            initial={{ opacity: 0 }}
            animate={listo ? { y: [0, -58], x: [0, 10, -4], scale: [0.5, 1.5], opacity: [0, 1, 0] } : undefined}
            transition={{ duration: 3.2, delay: 1.3 + i * 1.07, repeat: Infinity, ease: "easeOut" }}
          />
        ))}
      </motion.g>

      {/* Chimenea (detrás del techo) */}
      <motion.g {...crece(0.6, "50% 100%", { scaleY: 0 })}>
        <rect x="252" y="80" width="34" height="80" fill="var(--color-terracota-osc)" stroke={TINTA} strokeWidth="4" />
        <rect x="245" y="70" width="48" height="13" rx="2" fill={TINTA} />
      </motion.g>

      {/* Cuerpo: sombra plana + paredes */}
      <motion.g {...crece(0.1, "50% 100%", { scaleY: 0 }, suave)}>
        <rect x="87" y="177" width="240" height="215" rx="2" fill={TINTA} />
        <rect x="80" y="170" width="240" height="215" rx="2" fill="var(--color-crema)" stroke={TINTA} strokeWidth="4" />
        <g stroke="var(--color-dorado)" strokeWidth="3" strokeLinecap="round" opacity="0.7">
          <path d="M98 196 H118 M104 206 H124 M286 300 H306 M96 318 H112 M292 196 H306 M140 360 H160" />
        </g>
      </motion.g>

      {/* Techo de tejas */}
      <motion.g
        initial={{ y: -70, opacity: 0 }}
        animate={listo ? { y: 0, opacity: 1 } : undefined}
        transition={{ duration: 0.7, delay: 0.35, ease: pop }}
      >
        <path d="M57 193 L207 59 L357 193 Z" fill={TINTA} />
        <path d="M50 186 L200 52 L350 186 Z" fill="url(#tejas)" stroke={TINTA} strokeWidth="4.5" strokeLinejoin="round" />
        <circle cx="200" cy="138" r="20" fill="var(--color-papel)" stroke={TINTA} strokeWidth="4" />
        <text
          x="200"
          y="147"
          textAnchor="middle"
          fontSize="25"
          fill="var(--color-terracota)"
          style={{ fontFamily: "var(--font-display)", fontStyle: "italic", fontWeight: 600 }}
        >
          A
        </text>
      </motion.g>

      {/* Postigos */}
      {[
        { x: 124, origen: "100% 50%" },
        { x: 246, origen: "0% 50%" },
      ].map(({ x, origen }) => (
        <motion.g key={x} {...crece(0.9, origen, { scaleX: 0 })}>
          <rect x={x} y="190" width="30" height="88" rx="2" fill="var(--color-salvia)" stroke={TINTA} strokeWidth="3.5" />
          <path d={[0, 1, 2, 3, 4, 5].map((i) => `M${x + 6} ${203 + i * 12} H${x + 24}`).join(" ")} stroke={TINTA} strokeWidth="2.2" strokeLinecap="round" opacity="0.55" />
        </motion.g>
      ))}

      {/* Ventana: brillo, vidrios, comida y marco */}
      <motion.rect x="146" y="180" width="108" height="108" rx="8" fill="var(--color-ventana)" style={{ opacity: brillo, filter: "blur(14px)" }} />
      <motion.g {...crece(0.7, "50% 50%", { scale: 0 })}>
        <rect x="156" y="190" width="88" height="88" rx="4" fill={TINTA} />
        <g fill="#24453a">
          <rect x="162" y="196" width="36" height="36" />
          <rect x="202" y="196" width="36" height="36" />
          <rect x="162" y="236" width="36" height="36" />
          <rect x="202" y="236" width="36" height="36" />
        </g>
        <motion.g fill="var(--color-ventana)" style={{ opacity: brillo }}>
          <rect x="162" y="196" width="36" height="36" />
          <rect x="202" y="196" width="36" height="36" />
          <rect x="162" y="236" width="36" height="36" />
          <rect x="202" y="236" width="36" height="36" />
        </motion.g>
        <path d="M168 202 L178 202 M168 202 L168 212" stroke="var(--color-papel)" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
        <motion.image
          href={foto}
          x="162"
          y="196"
          width="76"
          height="76"
          preserveAspectRatio="xMidYMid slice"
          clipPath="url(#vidrios)"
          style={{ opacity: comida }}
        />
      </motion.g>

      {/* Jardinera */}
      <motion.g {...crece(1.05, "50% 100%", { scaleY: 0 })}>
        <g fill="var(--color-hoja)" stroke={TINTA} strokeWidth="2.5">
          <ellipse cx="160" cy="276" rx="9" ry="13" transform="rotate(-25 160 276)" />
          <ellipse cx="186" cy="272" rx="8" ry="14" transform="rotate(12 186 272)" />
          <ellipse cx="214" cy="272" rx="8" ry="14" transform="rotate(-12 214 272)" />
          <ellipse cx="240" cy="276" rx="9" ry="13" transform="rotate(25 240 276)" />
        </g>
        {[
          { cx: 172, cy: 266, c: "var(--color-ventana)" },
          { cx: 200, cy: 262, c: "var(--color-papel)" },
          { cx: 228, cy: 266, c: "var(--color-ventana)" },
        ].map((f) => (
          <g key={f.cx}>
            <circle cx={f.cx} cy={f.cy} r="8" fill={f.c} stroke={TINTA} strokeWidth="2.5" />
            <circle cx={f.cx} cy={f.cy} r="3" fill="var(--color-terracota)" />
          </g>
        ))}
        <rect x="146" y="282" width="108" height="20" rx="3" fill="var(--color-terracota)" stroke={TINTA} strokeWidth="3.5" />
      </motion.g>

      {/* Puerta */}
      <motion.g {...crece(0.8, "50% 100%", { scaleY: 0 })}>
        <path d="M262 385 V321 A21 21 0 0 1 304 321 V385 Z" fill={TINTA} />
        <path d="M270 330 A13 13 0 0 1 296 330" fill="none" stroke="var(--color-ventana)" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
        <circle cx="296" cy="352" r="3.2" fill="var(--color-ventana)" />
        <rect x="254" y="381" width="58" height="9" rx="2" fill="var(--color-dorado)" stroke={TINTA} strokeWidth="3" />
      </motion.g>

      {/* Maceta */}
      <motion.g {...crece(1.15, "50% 100%", { scale: 0 })}>
        <g fill="var(--color-hoja)" stroke={TINTA} strokeWidth="2.5">
          <path d="M114 356 C100 346 96 330 102 318 C114 326 118 342 114 356 Z" />
          <path d="M115 356 C128 344 134 328 128 314 C116 324 112 340 115 356 Z" />
          <path d="M114 356 C112 338 114 322 114 306 C122 320 120 340 114 356 Z" />
        </g>
        <path d="M97 354 H131 L127 385 H101 Z" fill="var(--color-terracota)" stroke={TINTA} strokeWidth="3.5" strokeLinejoin="round" />
      </motion.g>
    </svg>
  );
}
