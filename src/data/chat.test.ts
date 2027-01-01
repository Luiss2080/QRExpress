import { describe, expect, it } from "vitest";
import { mensajeParaWhatsApp, responder, responderConEnlace, TEMAS } from "./chat";

describe("chat de Cuadri", () => {
  it("cada respuesta rápida tiene respuesta propia o es una acción", () => {
    for (const t of TEMAS) {
      if (t.pregunta === "¿Se leerá mi QR?") continue;
      expect(responder(t.pregunta), t.etiqueta).not.toBeNull();
    }
  });
  it("el mensaje de WhatsApp recoge las últimas preguntas", () => {
    const texto = mensajeParaWhatsApp([
      { de: "cuadri", texto: "Hola" },
      { de: "yo", texto: "¿Cuánto cuesta?" },
      { de: "yo", texto: "¿Sirve para mi menú?" },
    ]);
    expect(texto).toContain("¿Cuánto cuesta?");
    expect(texto).toContain("menú");
  });
  it("las respuestas de precio y de wifi llevan el enlace a la sección correcta", () => {
    expect(responderConEnlace("¿Cuánto cuesta?")?.enlace?.href).toBe("/#planes");
    expect(responderConEnlace("¿Cómo hago un QR de wifi?")?.enlace?.href).toBe("/#generador");
    expect(responderConEnlace("capital de Francia")).toBeNull();
  });
  it("sin preguntas, deja un saludo simple", () => {
    expect(mensajeParaWhatsApp([])).toBe("Hola QRExpress, quiero información.");
  });
});
