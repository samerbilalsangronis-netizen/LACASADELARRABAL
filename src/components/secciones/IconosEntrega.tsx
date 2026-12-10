/**
 * Íconos de la sección Entregas, dibujados con el mismo trazo que la casa de la portada
 * (tinta bosque, rellenos planos de la paleta).
 */
const T = {
  fill: "none",
  stroke: "var(--color-bosque)",
  strokeWidth: 3,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Base({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 64 64" className="h-16 w-16" aria-hidden="true">
      {children}
    </svg>
  );
}

export function IconoCalendario() {
  return (
    <Base>
      <rect x="10" y="15" width="44" height="40" rx="6" {...T} fill="var(--color-papel)" />
      <path d="M10 27V21a6 6 0 0 1 6-6h32a6 6 0 0 1 6 6v6Z" {...T} fill="var(--color-terracota)" />
      <path d="M22 9v11M42 9v11" {...T} />
      <g fill="var(--color-bosque)">
        <circle cx="21" cy="36" r="2.4" />
        <circle cx="32" cy="36" r="2.4" />
        <circle cx="43" cy="36" r="2.4" />
        <circle cx="21" cy="46" r="2.4" />
        <circle cx="32" cy="46" r="2.4" />
      </g>
      <circle cx="43" cy="46" r="5.5" {...T} strokeWidth={2.5} fill="var(--color-ventana)" />
    </Base>
  );
}

export function IconoBolsa() {
  return (
    <Base>
      <path d="M3 34h7M1 42h9M5 50h5" {...T} strokeWidth={2.5} />
      <path d="M24 25v-4a8 8 0 0 1 16 0v4" {...T} />
      <path d="M14 25h36l-3 29H17Z" {...T} fill="var(--color-ventana)" />
      <path d="M25 47v-7l7-6 7 6v7Z" {...T} strokeWidth={2.5} fill="var(--color-terracota)" />
    </Base>
  );
}

export function IconoTupper() {
  return (
    <Base>
      <path d="M25 6q3 4 0 8t0 8M39 6q3 4 0 8t0 8" {...T} strokeWidth={2.5} opacity="0.55" />
      <path d="M14 32h36l-2.5 18a5 5 0 0 1-5 4.3H21.5a5 5 0 0 1-5-4.3Z" {...T} fill="var(--color-papel)" />
      <rect x="9" y="25" width="46" height="8" rx="3" {...T} fill="var(--color-hoja)" />
      <path d="M27 25v-3h10v3" {...T} strokeWidth={2.5} />
      <path d="M22 43c4-4 7 2 10-1s6-3 10 0" {...T} strokeWidth={2.5} stroke="var(--color-terracota)" />
    </Base>
  );
}

export function IconoFreezer() {
  return (
    <Base>
      <circle cx="32" cy="32" r="22" fill="var(--color-salvia)" opacity="0.55" />
      <g {...T}>
        <path d="M32 11v42M13.8 21.5l36.4 21M13.8 42.5l36.4-21" />
        <path d="M27 15l5 5 5-5M27 49l5-5 5 5" strokeWidth={2.5} />
        <path d="M16 28l6.8-1.9L21 19.3M48 36l-6.8 1.9 1.8 6.8" strokeWidth={2.5} />
        <path d="M16 36l6.8 1.9-1.8 6.8M48 28l-6.8-1.9 1.8-6.8" strokeWidth={2.5} />
      </g>
      <circle cx="32" cy="32" r="4.5" {...T} strokeWidth={2.5} fill="var(--color-ventana)" />
    </Base>
  );
}
