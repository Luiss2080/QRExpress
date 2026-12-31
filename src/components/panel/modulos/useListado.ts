"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ListadoRespuesta } from "./tipos";

export type Consulta = { q: string; tab: string; pagina: number; filtros: Record<string, string> };
export const CONSULTA_INICIAL: Consulta = { q: "", tab: "todos", pagina: 1, filtros: {} };

/** Carga el listado del módulo con búsqueda diferida y descarta respuestas viejas. */
export function useListado(modulo: string, consulta: Consulta) {
  const [datos, setDatos] = useState<ListadoRespuesta | null>(null);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState("");
  const [version, setVersion] = useState(0);
  const turno = useRef(0);

  useEffect(() => {
    const mio = ++turno.current;
    const u = new URLSearchParams({ q: consulta.q, tab: consulta.tab, pagina: String(consulta.pagina), porPagina: "10", ...consulta.filtros });
    const espera = setTimeout(async () => {
      setCargando(true);
      try {
        const r = await fetch(`/api/panel/${modulo}?${u}`);
        const j = await r.json();
        if (mio !== turno.current) return;
        if (!r.ok) setError(j.error ?? "No se pudo cargar la lista.");
        else { setDatos(j); setError(""); }
      } catch {
        if (mio === turno.current) setError("No hay conexión con el servidor. Reintenta en un momento.");
      } finally {
        if (mio === turno.current) setCargando(false);
      }
    }, consulta.q ? 300 : 0);
    return () => clearTimeout(espera);
  }, [modulo, consulta, version]);

  const recargar = useCallback(() => setVersion((v) => v + 1), []);
  return { datos, cargando, error, recargar };
}
