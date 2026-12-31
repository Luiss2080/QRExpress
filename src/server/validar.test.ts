import { describe, expect, it } from "vitest";
import { RECURSOS } from "./recursos-def";
import { validar } from "./validar";

const campos = RECURSOS.codigos.campos;

describe("validar", () => {
  it("acepta un código completo", () => {
    const r = validar(campos, { nombre: "Menú", tipo: "url", destino: "https://x.bo", color_modulo: "#16181D" }, false);
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.datos.color_modulo).toBe("#16181d");
  });
  it("marca los obligatorios que faltan", () => {
    const r = validar(campos, { tipo: "url" }, false);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errores)).toEqual(expect.arrayContaining(["nombre", "destino"]));
  });
  it("rechaza un tipo fuera de la lista y un color mal escrito", () => {
    const r = validar(campos, { nombre: "a", tipo: "ftp", destino: "x", color_modulo: "rojo" }, false);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(Object.keys(r.errores)).toEqual(expect.arrayContaining(["tipo", "color_modulo"]));
  });
  it("en una edición parcial no exige lo que no se envía", () => {
    expect(validar(campos, { estado: "pausado" }, true).ok).toBe(true);
  });
  it("exige clave segura en usuarios", () => {
    const r = validar(RECURSOS.usuarios.campos, { nombre: "Ana", email: "ana@x.bo", rol: "lector", clave: "corta" }, false);
    expect(r.ok).toBe(false);
  });
  it("normaliza el correo a minúsculas", () => {
    const r = validar(RECURSOS.usuarios.campos, { nombre: "Ana", email: "ANA@X.BO", rol: "lector", clave: "Clave2026x" }, false);
    expect(r.ok && r.datos.email).toBe("ana@x.bo");
  });
});
