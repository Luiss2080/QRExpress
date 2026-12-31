import { normalizeQrInput } from "./qr-utils";

export type TipoGenerador = "url" | "whatsapp" | "wifi" | "correo" | "texto";

export type Campos = { valor: string; mensaje: string; clave: string };

/** Escapa los caracteres especiales del formato WIFI: del estándar de lectores. */
function escaparWifi(v: string): string {
  return v.replace(/([\\;,:"])/g, "\\$1");
}

/** Convierte lo que escribe la persona en el texto exacto que debe codificar el QR. */
export function armarContenido(tipo: TipoGenerador, c: Campos): string {
  const v = c.valor.trim();
  if (!v) return "";
  switch (tipo) {
    case "url":
      return normalizeQrInput(v, "url");
    case "whatsapp": {
      let n = v.replace(/[^\d]/g, "");
      if (n.length === 8) n = `591${n}`; // celular boliviano sin código de país
      if (!n) return "";
      const m = c.mensaje.trim();
      return `https://wa.me/${n}${m ? `?text=${encodeURIComponent(m)}` : ""}`;
    }
    case "wifi":
      return `WIFI:T:${c.clave.trim() ? "WPA" : "nopass"};S:${escaparWifi(v)};P:${escaparWifi(c.clave.trim())};;`;
    case "correo":
      return `mailto:${v}${c.mensaje.trim() ? `?subject=${encodeURIComponent(c.mensaje.trim())}` : ""}`;
    default:
      return v;
  }
}
