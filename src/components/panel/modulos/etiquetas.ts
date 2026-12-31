/** Etiquetas legibles para los valores guardados en la base (nunca se muestran los códigos crudos). */
export const ETIQUETAS: Record<string, string> = {
  // estados de códigos, campañas, pagos, consultas y usuarios
  activo: "Activo", pausado: "Pausado", archivado: "Archivado",
  activa: "Activa", pausada: "Pausada", finalizada: "Finalizada",
  aprobado: "Aprobado", pendiente: "Pendiente", rechazado: "Rechazado",
  nueva: "Nueva", en_curso: "En curso", resuelta: "Resuelta", suspendido: "Suspendido",
  // roles
  admin: "Administrador", editor: "Editor", lector: "Lector",
  // tipos de código
  url: "Enlace web", whatsapp: "WhatsApp", wifi: "Wi-Fi", correo: "Correo", ubicacion: "Ubicación", texto: "Texto", menu: "Menú digital",
  // rubros
  gastronomia: "Gastronomía", comercio: "Comercio", eventos: "Eventos", educacion: "Educación", salud: "Salud", turismo: "Turismo",
  // dispositivos
  celular: "Celular", tablet: "Tableta", computadora: "Computadora",
  // origen de consultas
  chat: "Chat", formulario: "Formulario",
  // métodos de pago (siempre simulados)
  qr_simulado: "QR simulado", tarjeta_simulada: "Tarjeta simulada", transferencia_simulada: "Transferencia simulada",
};

export const etiqueta = (v: unknown): string => {
  const s = String(v ?? "");
  return ETIQUETAS[s] ?? s;
};

export type Tono = "menta" | "fucsia" | "grafito" | "ambar";

/** Color de la insignia según el valor. */
export const TONO_VALOR: Record<string, Tono> = {
  activo: "menta", activa: "menta", aprobado: "menta", resuelta: "menta", admin: "fucsia",
  pausado: "ambar", pausada: "ambar", pendiente: "ambar", en_curso: "ambar", editor: "menta",
  archivado: "grafito", finalizada: "grafito", lector: "grafito",
  rechazado: "fucsia", suspendido: "fucsia", nueva: "fucsia",
};

export const fechaCorta = (v: unknown): string => {
  if (!v) return "Sin registro";
  const d = new Date(String(v).replace(" ", "T"));
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleDateString("es-BO", { day: "2-digit", month: "short", year: "numeric" });
};

export const fechaHora = (v: unknown): string => {
  if (!v) return "Sin registro";
  const d = new Date(String(v).replace(" ", "T"));
  return Number.isNaN(d.getTime()) ? String(v) : d.toLocaleString("es-BO", { day: "2-digit", month: "short", hour: "2-digit", minute: "2-digit" });
};

export const bs = (v: unknown): string => `Bs ${Number(v ?? 0).toLocaleString("es-BO")}`;
