"use client";

import Image from "next/image";
import { motion, type MotionValue } from "motion/react";

/**
 * La ventana fileteada de la portada (pieza ilustrada con los vidrios calados).
 * Detrás de los vidrios va la luz cálida y, al bajar, la foto del plato.
 * Los vidrios ocupan x 24,3–74,8 % e y 18,2–69 % de la imagen (884×1100):
 * su centro es el punto por donde entra la cámara.
 */
export const ORIGEN_VENTANA = "49.55% 43.6%";
const VIDRIOS = { left: "24.3%", top: "18.2%", width: "50.5%", height: "50.8%" };

type Props = {
  listo: boolean;
  foto: string;
  brillo: MotionValue<number>;
  comida: MotionValue<number>;
};

export function VentanaFileteada({ listo, foto, brillo, comida }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.94 }}
      animate={listo ? { opacity: 1, y: 0, scale: 1 } : undefined}
      transition={{ duration: 0.9, delay: 0.15, ease: [0.34, 1.3, 0.64, 1] }}
      className="relative aspect-[884/1100] w-full"
    >
      {/* Resplandor de la ventana encendida */}
      <motion.div
        style={{ opacity: brillo }}
        aria-hidden="true"
        className="absolute left-[10%] top-[5%] h-[75%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(242_196_109/0.55),transparent)] blur-2xl"
      />
      <div className="absolute overflow-hidden bg-[#6b4413]" style={VIDRIOS} aria-hidden="true">
        <motion.div
          style={{ opacity: brillo }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_60%,#ffe9b0,#f2c46d_45%,#c98a2c)]"
        />
        <motion.div style={{ opacity: comida }} className="absolute inset-0">
          <Image src={foto} alt="" fill sizes="40vw" className="object-cover" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(242_196_109/0.35))]" />
        </motion.div>
      </div>
      <Image
        src="/filete/ventana.webp"
        alt=""
        fill
        sizes="(min-width: 768px) 46vh, 74vw"
        priority
        className="pointer-events-none select-none object-contain"
      />
    </motion.div>
  );
}
