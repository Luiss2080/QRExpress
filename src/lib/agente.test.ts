import { describe, expect, it } from "vitest";
import { leerAgente } from "./agente";

describe("leerAgente", () => {
  it("reconoce celular Android, iPhone y computadora", () => {
    expect(leerAgente("Mozilla/5.0 (Linux; Android 14; Pixel 7) Mobile Safari")).toEqual({ dispositivo: "celular", sistema: "Android" });
    expect(leerAgente("Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) Mobile")).toEqual({ dispositivo: "celular", sistema: "iOS" });
    expect(leerAgente("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome")).toEqual({ dispositivo: "computadora", sistema: "Windows" });
  });
  it("reconoce tabletas", () => {
    expect(leerAgente("Mozilla/5.0 (iPad; CPU OS 17_0 like Mac OS X)").dispositivo).toBe("tablet");
    expect(leerAgente("Mozilla/5.0 (Linux; Android 13; SM-X700) Safari").dispositivo).toBe("tablet");
  });
});
