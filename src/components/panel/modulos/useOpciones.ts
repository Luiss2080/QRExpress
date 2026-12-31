"use client";

import { useEffect, useState } from "react";
import type { Opcion } from "./tipos";

const cache = new Map<string, Opcion[]>();

/** Opciones de un selector que vienen de la base (campañas, planes, ciudades…). */
export function useOpciones(de: string | undefined): Opcion[] {
  const [lista, setLista] = useState<Opcion[]>(de ? (cache.get(de) ?? []) : []);
  useEffect(() => {
    if (!de || cache.has(de)) return;
    let vivo = true;
    fetch(`/api/panel/opciones?de=${de}`)
      .then((r) => (r.ok ? r.json() : []))
      .then((f: { id: number | string; nombre: string }[]) => {
        const o = f.map((x): Opcion => [String(x.id), x.nombre]);
        cache.set(de, o);
        if (vivo) setLista(o);
      })
      .catch(() => undefined);
    return () => { vivo = false; };
  }, [de]);
  return lista;
}
