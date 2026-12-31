export type Agente = { dispositivo: "celular" | "tablet" | "computadora"; sistema: "Android" | "iOS" | "Windows" | "macOS" | "Otro" };

/** Dispositivo y sistema a partir del User-Agent, con los valores que guarda la tabla de escaneos. */
export function leerAgente(ua: string): Agente {
  const sistema = /android/i.test(ua) ? "Android" : /iphone|ipad|ipod/i.test(ua) ? "iOS" : /windows/i.test(ua) ? "Windows" : /mac os x|macintosh/i.test(ua) ? "macOS" : "Otro";
  const dispositivo = /ipad|tablet/i.test(ua) || (/android/i.test(ua) && !/mobile/i.test(ua)) ? "tablet" : /mobi|iphone|android/i.test(ua) ? "celular" : "computadora";
  return { dispositivo, sistema };
}
