import { consultar } from "./db";

export type RedId = "tiktok" | "whatsapp" | "instagram" | "facebook" | "x";
export const REDES: { id: RedId; nombre: string }[] = [
  { id: "tiktok", nombre: "TikTok" },
  { id: "whatsapp", nombre: "WhatsApp" },
  { id: "instagram", nombre: "Instagram" },
  { id: "facebook", nombre: "Facebook" },
  { id: "x", nombre: "X" },
];

export type Ajustes = Record<string, string>;

export async function leerAjustes(): Promise<Ajustes> {
  try {
    const filas = await consultar<{ clave: string; valor: string }>("SELECT clave, valor FROM ajustes");
    return Object.fromEntries(filas.map((f) => [f.clave, f.valor]));
  } catch {
    return {};
  }
}

/** Solo las redes con enlace: una red sin enlace no se muestra. */
export function redesVisibles(a: Ajustes): { id: RedId; nombre: string; url: string }[] {
  return REDES.map((r) => ({ ...r, url: (a[`red_${r.id}`] ?? "").trim() })).filter((r) => /^https?:\/\//.test(r.url));
}
