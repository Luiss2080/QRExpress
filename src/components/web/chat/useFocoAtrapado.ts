import { useEffect, type RefObject } from "react";

const ENFOCABLES = 'a[href],button:not([disabled]),input:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/** Mantiene Tab dentro de la ventana mientras está abierta y devuelve el foco a quien la abrió. */
export function useFocoAtrapado(ref: RefObject<HTMLElement | null>, activo: boolean) {
  useEffect(() => {
    if (!activo || !ref.current) return;
    const previo = document.activeElement as HTMLElement | null;
    const caja = ref.current;
    caja.querySelector<HTMLElement>("input,textarea")?.focus({ preventScroll: true });
    const alTeclear = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const lista = [...caja.querySelectorAll<HTMLElement>(ENFOCABLES)];
      if (!lista.length) return;
      const primero = lista[0];
      const ultimo = lista[lista.length - 1];
      if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
      else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    };
    caja.addEventListener("keydown", alTeclear);
    return () => { caja.removeEventListener("keydown", alTeclear); previo?.focus?.({ preventScroll: true }); };
  }, [ref, activo]);
}
