import { describe, expect, it } from "vitest";
import { contraste, medirLegibilidad } from "./legibilidad";

describe("legibilidad del QR", () => {
  it("negro sobre blanco da el contraste máximo de 21", () => {
    expect(contraste("#000000", "#ffffff")).toBeCloseTo(21, 0);
  });
  it("colores casi iguales son ilegibles", () => {
    expect(medirLegibilidad("#dddddd", "#ffffff").nivel).toBe("ilegible");
  });
  it("módulo claro sobre fondo oscuro se marca como arriesgado", () => {
    const r = medirLegibilidad("#ffffff", "#16181d");
    expect(r.nivel).toBe("arriesgada");
    expect(r.puntaje).toBeLessThanOrEqual(35);
  });
  it("grafito sobre blanco es excelente", () => {
    expect(medirLegibilidad("#16181d", "#ffffff").nivel).toBe("excelente");
  });
  it("un hex inválido no rompe el cálculo", () => {
    expect(Number.isFinite(contraste("zzz", "#ffffff"))).toBe(true);
  });
});
