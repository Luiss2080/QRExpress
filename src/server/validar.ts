import type { CampoDef } from "./recursos-tipos";

export type Validacion = { ok: true; datos: Record<string, unknown> } | { ok: false; errores: Record<string, string> };

/** Valida el cuerpo recibido contra los campos del recurso. En una edición solo se revisan los campos enviados. */
export function validar(campos: CampoDef[], cuerpo: Record<string, unknown>, parcial: boolean): Validacion {
  const datos: Record<string, unknown> = {};
  const errores: Record<string, string> = {};
  for (const c of campos) {
    const crudo = cuerpo[c.nombre];
    if (crudo === undefined && parcial) continue;
    const vacio = crudo === undefined || crudo === null || (typeof crudo === "string" && crudo.trim() === "");
    if (vacio) {
      if (c.requerido && !(c.tipo === "clave" && parcial)) errores[c.nombre] = `${c.etiqueta} es obligatorio.`;
      else if (c.tipo === "bool") datos[c.nombre] = 0;
      else if (parcial && (c.tipo === "fecha" || c.tipo === "ref")) datos[c.nombre] = null;
      else if (parcial && c.tipo === "texto") datos[c.nombre] = "";
      continue;
    }
    const v = typeof crudo === "string" ? crudo.trim() : crudo;
    switch (c.tipo) {
      case "texto":
      case "email":
      case "clave": {
        const t = String(v);
        if (c.max && t.length > c.max) errores[c.nombre] = `${c.etiqueta} admite hasta ${c.max} caracteres.`;
        else if (c.tipo === "email" && !/^\S+@\S+\.\S+$/.test(t)) errores[c.nombre] = "Escribe un correo válido.";
        else if (c.tipo === "clave" && (t.length < 8 || !/[A-Za-z]/.test(t) || !/\d/.test(t))) errores[c.nombre] = "La clave debe tener 8 caracteres con letras y números.";
        else datos[c.nombre] = c.tipo === "email" ? t.toLowerCase() : t;
        break;
      }
      case "enum":
        if (!c.opciones?.includes(String(v))) errores[c.nombre] = `${c.etiqueta} no es válido.`;
        else datos[c.nombre] = v;
        break;
      case "numero": {
        const n = Number(v);
        if (!Number.isFinite(n) || (c.min !== undefined && n < c.min) || (c.max !== undefined && n > c.max)) errores[c.nombre] = `${c.etiqueta} no es válido.`;
        else datos[c.nombre] = n;
        break;
      }
      case "fecha":
        if (!/^\d{4}-\d{2}-\d{2}$/.test(String(v)) || Number.isNaN(Date.parse(String(v)))) errores[c.nombre] = `${c.etiqueta} debe ser una fecha válida.`;
        else datos[c.nombre] = v;
        break;
      case "color":
        if (!/^#[0-9a-fA-F]{6}$/.test(String(v))) errores[c.nombre] = `${c.etiqueta} debe ser un color como #16181d.`;
        else datos[c.nombre] = String(v).toLowerCase();
        break;
      case "bool":
        datos[c.nombre] = v === true || v === 1 || v === "1" || v === "true" ? 1 : 0;
        break;
      case "ref": {
        const n = Number(v);
        if (!Number.isInteger(n) || n <= 0) errores[c.nombre] = `${c.etiqueta} no es válido.`;
        else datos[c.nombre] = n;
        break;
      }
    }
  }
  return Object.keys(errores).length ? { ok: false, errores } : { ok: true, datos };
}
