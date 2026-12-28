/** Trazos chicos de la portada. Van dibujados para no depender de la letra. */

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;

export const ArrowOut = () => (
  <svg viewBox="0 0 12 12" className="arrow" aria-hidden="true">
    <path d="M2.5 9.5 L9.5 2.5 M4 2.5 H9.5 V8" {...stroke} />
  </svg>
);

export const ArrowDown = () => (
  <svg viewBox="0 0 12 12" className="arrow" aria-hidden="true">
    <path d="M6 1.5 V10 M2.5 6.5 L6 10 L9.5 6.5" {...stroke} />
  </svg>
);

export const HalfCircle = () => (
  <svg viewBox="0 0 20 20" className="half" aria-hidden="true">
    <circle cx="10" cy="10" r="7.2" {...stroke} />
    <path d="M10 2.8 A7.2 7.2 0 0 1 10 17.2 Z" fill="currentColor" />
  </svg>
);
