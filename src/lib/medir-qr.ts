import QRCode from "qrcode";

export type MedidaQr = {
  version: number;
  modulos: number;
  /** Lado mínimo orientativo, en cm, para leerlo a 1 m (módulo de 1,5 mm más zona de silencio). */
  ladoMinimoCm: number;
  nivel: "facil" | "medio" | "denso";
};

/** Mide un contenido con el mismo generador del sitio y estima cuánto debe medir impreso. */
export function medirQr(contenido: string): MedidaQr {
  const texto = contenido.trim();
  if (!texto) throw new Error("Escribe un enlace o un texto.");
  const qr = QRCode.create(texto, { errorCorrectionLevel: "M" });
  const modulos = qr.modules.size;
  const ladoMinimoCm = Math.ceil(((modulos + 8) * 1.5) / 10);
  return { version: qr.version, modulos, ladoMinimoCm, nivel: modulos <= 33 ? "facil" : modulos <= 57 ? "medio" : "denso" };
}
