import { describe, expect, it } from "vitest";
import { calcularAhorro, costoPlanAnual } from "./Ahorro";
import { medirDensidad } from "./Densidad";
import { formatoPapel, ladoMinimo } from "./Distancia";

describe("taller del QR", () => {
  it("el lado mínimo es una décima parte de la distancia", () => {
    expect(ladoMinimo(300)).toBe(30);
    expect(ladoMinimo(10)).toBe(2);
    expect(formatoPapel(30)).toBe("un afiche de 60 × 90 cm");
  });
  it("elige el plan según los códigos", () => {
    expect(costoPlanAnual(5).anual).toBe(0);
    expect(costoPlanAnual(20)).toEqual({ plan: "Negocio", anual: 948 });
    expect(costoPlanAnual(501).plan).toBe("Cadena");
  });
  it("calcula el ahorro frente a reimprimir", () => {
    const r = calcularAhorro(20, 25, 4);
    expect(r.impreso).toBe(2000);
    expect(r.ahorro).toBe(1052);
    expect(r.meses).toBeGreaterThan(0);
  });
  it("un enlace largo da más módulos que uno corto", () => {
    expect(medirDensidad("https://www.mitienda.bo/catalogo-de-temporada-2027?utm_source=cartel&utm_medium=qr").n).toBeGreaterThan(medirDensidad("https://qrexpress.bo/q/k7x2p9").n);
  });
});
