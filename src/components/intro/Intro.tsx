"use client";

import { useEffect, useRef, useState } from "react";

const CLAVE = "arrabal-intro-vista";
/** Duración de la secuencia oficial (4,1 s) + una pausa breve para leer el logo. */
const DURACION_MS = 4700;

/**
 * Animación oficial del logo (docs/referencias/logo-animado.html).
 * El overlay se renderiza en el servidor; un script en línea lo oculta antes del
 * primer pintado si ya se vio en esta sesión o si se prefiere movimiento reducido.
 */
export function Intro({ svg }: { svg: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [saliendo, setSaliendo] = useState(false);
  const [terminado, setTerminado] = useState(false);

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-omitida")) {
      setTerminado(true);
      return;
    }
    document.documentElement.classList.add("intro-activa");
    const t = window.setTimeout(() => cerrar(), DURACION_MS);
    return () => window.clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function cerrar() {
    try {
      sessionStorage.setItem(CLAVE, "1");
    } catch {
      /* modo privado: se ignora */
    }
    setSaliendo(true);
    window.setTimeout(() => {
      setTerminado(true);
      document.documentElement.classList.remove("intro-activa");
    }, 700);
  }

  if (terminado) return null;

  return (
    <div
      ref={ref}
      id="intro"
      className={`intro ${saliendo ? "intro--saliendo" : ""}`}
      role="presentation"
    >
      <div
        className="intro__logo playing"
        aria-label="La Casa del Arrabal"
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      <button type="button" className="intro__saltar" onClick={cerrar}>
        Saltar
      </button>
    </div>
  );
}

/** Script que corre antes del primer pintado. */
export const scriptIntro = `(function(){try{var r=matchMedia('(prefers-reduced-motion: reduce)').matches;if(r||sessionStorage.getItem('${CLAVE}')){document.documentElement.classList.add('intro-omitida')}}catch(e){}})();`;
