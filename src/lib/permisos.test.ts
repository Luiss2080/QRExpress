import { describe, expect, it } from "vitest";
import { modulosVisibles, puede } from "./permisos";

describe("permisos por rol", () => {
  it("el lector solo mira", () => {
    expect(puede("lector", "codigos", "ver")).toBe(true);
    expect(puede("lector", "codigos", "editar")).toBe(false);
  });
  it("el editor no administra usuarios ni ajustes", () => {
    expect(puede("editor", "usuarios", "ver")).toBe(false);
    expect(modulosVisibles("editor")).not.toContain("ajustes");
  });
  it("el admin borra usuarios", () => {
    expect(puede("admin", "usuarios", "borrar")).toBe(true);
  });
});
