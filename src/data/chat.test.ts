import { describe, expect, it } from "vitest";
import { mensajeParaWhatsApp, responder, TEMAS } from "./chat";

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
  it("sin preguntas, deja un saludo simple", () => {
    expect(mensajeParaWhatsApp([])).toBe("Hola QRExpress, quiero información.");
  });
});
