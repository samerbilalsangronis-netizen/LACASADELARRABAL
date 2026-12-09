"use client";

import { useEffect, useRef, useState } from "react";
import { animate } from "motion";

const CLAVE = "arrabal-intro-vista";
/** Secuencia acelerada (≈2,6 s) + una pausa breve para leer el logo. */
const DURACION_MS = 3000;
const EASE = [0.65, 0, 0.35, 1] as const;

/**
 * Animación oficial del logo. Al terminar, la casa "vuela" hasta su lugar en la
 * cabecera (#marca-header) y el resto del logo se desvanece.
 * El overlay se renderiza en el servidor; un script en línea lo oculta antes del
 * primer pintado si ya se vio en esta sesión o si se prefiere movimiento reducido.
 */
export function Intro({ svg }: { svg: string }) {
  const overlay = useRef<HTMLDivElement>(null);
  const logo = useRef<HTMLDivElement>(null);
  const cerrando = useRef(false);
  const [terminado, setTerminado] = useState(false);

  useEffect(() => {
    // Ya vista en esta sesión: el CSS (.intro-omitida) mantiene el overlay oculto.
    if (document.documentElement.classList.contains("intro-omitida")) return;
    document.documentElement.classList.add("intro-activa");
    const t = window.setTimeout(() => cerrar(true), DURACION_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finalizar() {
    try {
      sessionStorage.setItem(CLAVE, "1");
    } catch {
      /* modo privado */
    }
    document.documentElement.classList.remove("intro-activa");
    setTerminado(true);
  }

  async function cerrar(volar: boolean) {
    if (cerrando.current) return;
    cerrando.current = true;
    // Avisa a la portada para que empiece a construir la casa.
    window.dispatchEvent(new Event("arrabal:intro-cierra"));
    const ov = overlay.current;
    const lg = logo.current;
    const destino = document.getElementById("marca-header");
    if (!ov || !lg) return finalizar();

    if (!volar || !destino) {
      await animate(ov, { opacity: 0 }, { duration: 0.5, ease: EASE });
      return finalizar();
    }

    // Geometría: la casa ocupa x 214–586, y 60–395 del viewBox 800×660 del logo.
    const L = lg.getBoundingClientRect();
    const T = destino.getBoundingClientRect();
    const k = L.width / 800;
    const s = T.width / (372 * k);
    const tx = T.left - L.left - 214 * k * s;
    const ty = T.top - L.top - 60 * k * s;

    const textos = lg.querySelectorAll("#nombre, #lema, #loto");
    animate(textos, { opacity: 0 }, { duration: 0.25 });
    animate(ov, { backgroundColor: "rgba(14,42,34,0)" }, { duration: 0.8, ease: EASE });
    await animate(lg, { x: tx, y: ty, scale: s }, { duration: 0.9, ease: EASE });
    destino.style.opacity = "1";
    finalizar();
  }

  if (terminado) return null;

  return (
    <div ref={overlay} id="intro" className="intro" role="presentation">
      <div
        ref={logo}
        className="intro__logo playing"
        aria-label="La Casa del Arrabal"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <button type="button" className="intro__saltar" onClick={() => cerrar(false)}>
        Saltar
      </button>
    </div>
  );
}

/** Script que corre antes del primer pintado. */
export const scriptIntro = `(function(){try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||sessionStorage.getItem('${CLAVE}')){document.documentElement.classList.add('intro-omitida')}}catch(e){}})();`;
