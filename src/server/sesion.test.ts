import { beforeAll, describe, expect, it } from "vitest";
import { crearToken, leerToken } from "./sesion";

beforeAll(() => {
  process.env.SESSION_SECRET = "secreto-de-prueba-123456";
});

const datos = { uid: 1, nombre: "Prueba", email: "p@qrexpress.bo", rol: "admin" as const };

describe("sesión firmada", () => {
  it("lee lo que firmó", () => {
    expect(leerToken(crearToken(datos))?.uid).toBe(1);
  });
  it("rechaza un cuerpo alterado", () => {
    const [, firma] = crearToken(datos).split(".");
    const falso = Buffer.from(JSON.stringify({ ...datos, rol: "admin", exp: 9999999999 })).toString("base64url");
    expect(leerToken(`${falso}.${firma}`)).toBeNull();
  });
  it("rechaza una sesión vencida", () => {
    const hace = Date.now() - 9 * 3600 * 1000;
    expect(leerToken(crearToken(datos, hace))).toBeNull();
  });
  it("sin token devuelve nulo", () => {
    expect(leerToken(undefined)).toBeNull();
  });
});
