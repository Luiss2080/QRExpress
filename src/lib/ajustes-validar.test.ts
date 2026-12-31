import { describe, expect, it } from "vitest";
import { validarAjustes } from "./ajustes-validar";

describe("validación de Ajustes", () => {
  it("acepta datos correctos y limpia espacios", () => {
    const r = validarAjustes({ nombre_negocio: " QRExpress ", correo_contacto: "hola@qrexpress.bo", red_x: "https://x.com/qrexpress" });
    expect(r).toEqual({ ok: true, datos: { nombre_negocio: "QRExpress", correo_contacto: "hola@qrexpress.bo", red_x: "https://x.com/qrexpress" } });
  });
  it("rechaza enlaces sin https, correos malos y nombre vacío", () => {
    const r = validarAjustes({ nombre_negocio: "", correo_contacto: "mal", red_tiktok: "tiktok.com/x", whatsapp_numero: "12ab" });
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errores).sort()).toEqual(["correo_contacto", "nombre_negocio", "red_tiktok", "whatsapp_numero"]);
  });
  it("permite dejar una red vacía para ocultarla", () => {
    expect(validarAjustes({ red_facebook: "" })).toEqual({ ok: true, datos: { red_facebook: "" } });
  });
});
