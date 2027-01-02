"use client";

import { createPortal } from "react-dom";

export type Globo = { texto: string; y: number } | null;

/** Globo de ayuda del menú plegado: va fijo para que el desplazamiento del menú no lo recorte. */
export function GloboMenu({ globo }: { globo: Globo }) {
  if (!globo) return null;
  // Va al body: el menú tiene transformación y recorta lo que sobresale.
  return createPortal(
    <span role="tooltip" style={{ top: globo.y }} className="pointer-events-none fixed left-[5.5rem] z-50 hidden -translate-y-1/2 animate-abrir rounded-xl bg-grafito px-3 py-2 text-sm font-bold whitespace-nowrap text-white shadow-xl ring-1 ring-menta/60 lg:block">
      <i aria-hidden="true" className="absolute top-1/2 -left-1 size-2.5 -translate-y-1/2 rotate-45 rounded-[2px] bg-menta" />
      {globo.texto}
    </span>,
    document.body,
  );
}
