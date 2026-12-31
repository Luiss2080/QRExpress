import { describe, expect, it } from "vitest";
import { medirQr } from "./medir-qr";

describe("medirQr", () => {
  it("un enlace corto da un código fácil de leer", () => {
    const m = medirQr("https://qrexpress.bo/menu");
    expect(m.nivel).toBe("facil");
    expect(m.modulos).toBeLessThanOrEqual(33);
    expect(m.ladoMinimoCm).toBeGreaterThanOrEqual(5);
  });
  it("un texto largo exige más módulos y más tamaño", () => {
    const corto = medirQr("https://qrexpress.bo/a");
    const largo = medirQr("https://ejemplo.bo/" + "producto-largo/".repeat(12));
    expect(largo.modulos).toBeGreaterThan(corto.modulos);
    expect(largo.ladoMinimoCm).toBeGreaterThan(corto.ladoMinimoCm);
  });
  it("rechaza el texto vacío", () => {
    expect(() => medirQr("  ")).toThrow("Escribe");
  });
});
