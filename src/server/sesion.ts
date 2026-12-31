import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import type { Rol } from "@/lib/permisos";

export const COOKIE = "qr_sesion";
const DURACION_S = 60 * 60 * 8;

export type Sesion = { uid: number; nombre: string; email: string; rol: Rol; exp: number };

function secreto(): string {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 16) throw new Error("Falta SESSION_SECRET (mínimo 16 caracteres) en el entorno.");
  return s;
}

const firmar = (cuerpo: string) => createHmac("sha256", secreto()).update(cuerpo).digest("base64url");

/** Crea el valor de la cookie: cuerpo en base64url y firma HMAC. */
export function crearToken(datos: Omit<Sesion, "exp">, ahora = Date.now()): string {
  const cuerpo = Buffer.from(JSON.stringify({ ...datos, exp: Math.floor(ahora / 1000) + DURACION_S })).toString("base64url");
  return `${cuerpo}.${firmar(cuerpo)}`;
}

export function leerToken(token: string | undefined, ahora = Date.now()): Sesion | null {
  if (!token) return null;
  const [cuerpo, firma] = token.split(".");
  if (!cuerpo || !firma) return null;
  const esperada = Buffer.from(firmar(cuerpo));
  const recibida = Buffer.from(firma);
  if (esperada.length !== recibida.length || !timingSafeEqual(esperada, recibida)) return null;
  try {
    const s = JSON.parse(Buffer.from(cuerpo, "base64url").toString()) as Sesion;
    return s.exp > Math.floor(ahora / 1000) ? s : null;
  } catch {
    return null;
  }
}

export async function sesionActual(): Promise<Sesion | null> {
  return leerToken((await cookies()).get(COOKIE)?.value);
}

export async function abrirSesion(datos: Omit<Sesion, "exp">): Promise<void> {
  (await cookies()).set(COOKIE, crearToken(datos), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: DURACION_S,
  });
}

export async function cerrarSesion(): Promise<void> {
  (await cookies()).delete(COOKIE);
}
