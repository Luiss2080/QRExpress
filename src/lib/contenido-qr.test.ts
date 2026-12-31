import { describe, expect, it } from "vitest";
import { armarContenido } from "./contenido-qr";

const base = { valor: "", mensaje: "", clave: "" };

describe("armarContenido", () => {
  it("antepone https a un dominio", () => {
    expect(armarContenido("url", { ...base, valor: "qrexpress.bo" })).toBe("https://qrexpress.bo");
  });
  it("agrega el código 591 a un celular de 8 dígitos y codifica el mensaje", () => {
    expect(armarContenido("whatsapp", { ...base, valor: "7552 2261", mensaje: "Hola, quiero un menú" })).toBe(
      "https://wa.me/59175522261?text=Hola%2C%20quiero%20un%20men%C3%BA",
    );
  });
  it("arma el formato WIFI con escape de caracteres especiales", () => {
    expect(armarContenido("wifi", { ...base, valor: "Casa;1", clave: "a:b" })).toBe("WIFI:T:WPA;S:Casa\\;1;P:a\\:b;;");
  });
  it("una red sin clave usa nopass", () => {
    expect(armarContenido("wifi", { ...base, valor: "Salon" })).toBe("WIFI:T:nopass;S:Salon;P:;;");
  });
  it("correo con asunto", () => {
    expect(armarContenido("correo", { ...base, valor: "hola@qrexpress.bo", mensaje: "Consulta" })).toBe("mailto:hola@qrexpress.bo?subject=Consulta");
  });
  it("vacío devuelve cadena vacía", () => {
    expect(armarContenido("texto", base)).toBe("");
  });
});
