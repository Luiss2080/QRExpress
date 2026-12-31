"use client";

import { useState } from "react";

/** Envío de formularios JSON con estado de carga, error y respuesta. */
export function useEnvio<T = Record<string, unknown>>(url: string) {
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  async function enviar(cuerpo: unknown): Promise<{ ok: boolean; datos: T & { error?: string } }> {
    setCargando(true);
    setError(null);
    try {
      const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(cuerpo) });
      const datos = (await r.json().catch(() => ({}))) as T & { error?: string };
      if (!r.ok) setError(datos.error ?? "No se pudo completar. Inténtalo otra vez.");
      return { ok: r.ok, datos };
    } catch {
      setError("No hay conexión con el servidor. Revisa tu internet.");
      return { ok: false, datos: {} as T & { error?: string } };
    } finally {
      setCargando(false);
    }
  }
  return { enviar, cargando, error, setError };
}
