import type { ReactNode } from "react";

type Props = {
  id: string;
  etiqueta: string;
  /** Distancia en px entre el centro del botón y el centro de la cabecera, para ubicar la flecha. */
  flecha: number;
  alEntrar: () => void;
  alSalir: () => void;
  children: ReactNode;
};

/** Contenedor común de los paneles: flecha hacia su botón, línea de color, brillo y cuadrícula de fondo. */
export function PanelDesplegable({ id, etiqueta, flecha, alEntrar, alSalir, children }: Props) {
  const posicion = `clamp(28px, calc(50% + ${flecha}px), calc(100% - 28px))`;
  return (
    <div
      id={id}
      role="region"
      aria-label={`Menú ${etiqueta}`}
      onMouseEnter={alEntrar}
      onMouseLeave={alSalir}
      className="absolute top-full left-1/2 z-50 w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 animate-abrir pt-3"
    >
      <div className="relative">
        <span aria-hidden="true" className="absolute -top-1.5 z-20 size-3 -translate-x-1/2 rotate-45 rounded-tl-[3px] border-t border-l border-menta/60 bg-grafito-2" style={{ left: posicion }} />
        <div className="relative overflow-hidden rounded-2xl border border-menta/25 bg-grafito-2 shadow-[0_28px_80px_rgb(0_0_0/0.7),0_0_50px_-18px_rgb(62_230_168/0.35)]">
          <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgb(255_255_255/0.04)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/0.04)_1px,transparent_1px)] bg-size-[28px_28px]" />
          <span aria-hidden="true" className="pointer-events-none absolute -top-28 h-48 w-96 -translate-x-1/2 rounded-full bg-fucsia/15 blur-3xl" style={{ left: posicion }} />
          <span aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-menta to-transparent" />
          <div className="relative">{children}</div>
        </div>
      </div>
    </div>
  );
}
