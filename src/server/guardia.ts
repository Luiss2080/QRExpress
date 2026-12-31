import { NextResponse } from "next/server";
import { puede, type Accion } from "@/lib/permisos";
import { recursoDe } from "./recursos";
import type { Recurso } from "./recursos-tipos";
import { sesionActual, type Sesion } from "./sesion";

export type Contexto = { ok: true; recurso: Recurso; sesion: Sesion } | { ok: false; respuesta: NextResponse };

/** Comprueba sesión, existencia del módulo y permiso del rol para la acción. */
export async function guardia(modulo: string, accion: Accion): Promise<Contexto> {
  const sesion = await sesionActual();
  if (!sesion) return { ok: false, respuesta: NextResponse.json({ error: "Tu sesión venció. Ingresa de nuevo." }, { status: 401 }) };
  const recurso = recursoDe(modulo);
  if (!recurso) return { ok: false, respuesta: NextResponse.json({ error: "Módulo desconocido." }, { status: 404 }) };
  if ((recurso.soloLectura && accion !== "ver") || !puede(sesion.rol, recurso.modulo, accion)) {
    return { ok: false, respuesta: NextResponse.json({ error: "Tu rol no permite esta acción." }, { status: 403 }) };
  }
  return { ok: true, recurso, sesion };
}
