import { describe, expect, it } from "vitest";
import { variacion } from "./resumen";

describe("variacion", () => {
  it("calcula el cambio porcentual", () => {
    expect(variacion(150, 100)).toBe(50);
    expect(variacion(50, 100)).toBe(-50);
  });
  it("sin base previa no inventa un porcentaje", () => {
    expect(variacion(10, 0)).toBeNull();
  });
});
