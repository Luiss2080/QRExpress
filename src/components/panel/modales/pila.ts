"use client";

import { useEffect, useRef } from "react";

/** Pila de modales abiertos: Escape y el foco solo actúan sobre el de encima. */
const pila: symbol[] = [];
const FOCO = 'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Atrapa el foco, cierra con Escape solo si es el modal superior y devuelve el foco al cerrar. */
export function useModal(abierto: boolean, alCerrar: () => void, ocupado = false) {
  const caja = useRef<HTMLElement | null>(null);
  const cerrar = useRef(alCerrar);
  const bloqueado = useRef(ocupado);
  useEffect(() => { cerrar.current = alCerrar; bloqueado.current = ocupado; });

  useEffect(() => {
    if (!abierto) return;
    const id = Symbol("modal");
    pila.push(id);
    const previo = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    const primero = caja.current?.querySelector<HTMLElement>("[data-foco-inicial]") ?? caja.current?.querySelector<HTMLElement>(FOCO);
    primero?.focus();

    const alTeclear = (e: KeyboardEvent) => {
      if (pila[pila.length - 1] !== id) return;
      if (e.key === "Escape") {
        e.stopPropagation();
        if (!bloqueado.current) cerrar.current();
        return;
      }
      if (e.key !== "Tab" || !caja.current) return;
      const f = [...caja.current.querySelectorAll<HTMLElement>(FOCO)].filter((x) => x.offsetParent !== null);
      if (!f.length) return;
      const a = f[0];
      const z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener("keydown", alTeclear, true);
    return () => {
      document.removeEventListener("keydown", alTeclear, true);
      pila.splice(pila.indexOf(id), 1);
      // El fondo vuelve a desplazarse solo cuando no queda ningún modal, sin importar el orden de cierre.
      if (!pila.length) document.body.style.overflow = "";
      previo?.focus?.();
    };
  }, [abierto]);

  return caja;
}
