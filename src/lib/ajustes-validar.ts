/** Campos editables de Ajustes y su validación (compartida por el formulario y la API). */
export type CampoAjuste = { clave: string; etiqueta: string; tipo: "texto" | "correo" | "telefono" | "url"; max: number; requerido?: boolean; ayuda?: string };

export const CAMPOS_MARCA: CampoAjuste[] = [
  { clave: "nombre_negocio", etiqueta: "Nombre del negocio", tipo: "texto", max: 80, requerido: true },
  { clave: "horario", etiqueta: "Horario de atención", tipo: "texto", max: 120 },
];
export const CAMPOS_CONTACTO: CampoAjuste[] = [
  { clave: "correo_contacto", etiqueta: "Correo de contacto", tipo: "correo", max: 160, requerido: true },
  { clave: "whatsapp_numero", etiqueta: "WhatsApp (con código de país)", tipo: "telefono", max: 20, requerido: true, ayuda: "Solo números, por ejemplo 59175522261." },
  { clave: "direccion", etiqueta: "Dirección", tipo: "texto", max: 200 },
];
export const CAMPOS_REDES: CampoAjuste[] = [
  { clave: "red_tiktok", etiqueta: "TikTok", tipo: "url", max: 300 },
  { clave: "red_whatsapp", etiqueta: "WhatsApp (enlace)", tipo: "url", max: 300 },
  { clave: "red_instagram", etiqueta: "Instagram", tipo: "url", max: 300 },
  { clave: "red_facebook", etiqueta: "Facebook", tipo: "url", max: 300 },
  { clave: "red_x", etiqueta: "X", tipo: "url", max: 300 },
];
export const TODOS_AJUSTES = [...CAMPOS_MARCA, ...CAMPOS_CONTACTO, ...CAMPOS_REDES];

export function validarAjuste(c: CampoAjuste, crudo: unknown): string | null {
  const v = typeof crudo === "string" ? crudo.trim() : "";
  if (!v) return c.requerido ? `${c.etiqueta} es obligatorio.` : null;
  if (v.length > c.max) return `${c.etiqueta} admite hasta ${c.max} caracteres.`;
  if (c.tipo === "correo" && !/^\S+@\S+\.\S+$/.test(v)) return "Escribe un correo válido.";
  if (c.tipo === "telefono" && !/^\d{8,15}$/.test(v)) return "Escribe solo números, entre 8 y 15 dígitos.";
  if (c.tipo === "url" && !/^https:\/\/[^\s.]+\.[^\s]+$/.test(v)) return "Escribe un enlace completo que empiece con https://.";
  return null;
}

/** Devuelve los valores limpios o los errores por clave. */
export function validarAjustes(cuerpo: Record<string, unknown>): { ok: true; datos: Record<string, string> } | { ok: false; errores: Record<string, string> } {
  const errores: Record<string, string> = {};
  const datos: Record<string, string> = {};
  for (const c of TODOS_AJUSTES) {
    if (!(c.clave in cuerpo)) continue;
    const e = validarAjuste(c, cuerpo[c.clave]);
    if (e) errores[c.clave] = e;
    else datos[c.clave] = String(cuerpo[c.clave] ?? "").trim();
  }
  return Object.keys(errores).length ? { ok: false, errores } : { ok: true, datos };
}
