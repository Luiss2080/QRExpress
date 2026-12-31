/**
 * Medidor de legibilidad: un QR se lee mal si los módulos y el fondo se parecen
 * o si el módulo es más claro que el fondo (muchos lectores no invierten colores).
 */
export type Legibilidad = {
  contraste: number;
  puntaje: number;
  nivel: "excelente" | "buena" | "arriesgada" | "ilegible";
  consejo: string;
};

function canal(v: number): number {
  const c = v / 255;
  return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

export function luminancia(hex: string): number {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return 0;
  const n = parseInt(m[1], 16);
  return 0.2126 * canal((n >> 16) & 255) + 0.7152 * canal((n >> 8) & 255) + 0.0722 * canal(n & 255);
}

export function contraste(a: string, b: string): number {
  const [x, y] = [luminancia(a), luminancia(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

export function medirLegibilidad(modulo: string, fondo: string): Legibilidad {
  const c = contraste(modulo, fondo);
  const invertido = luminancia(modulo) > luminancia(fondo);
  const puntaje = Math.max(0, Math.min(100, Math.round(((c - 1) / 8) * 100)));
  if (invertido) {
    return { contraste: c, puntaje: Math.min(puntaje, 35), nivel: "arriesgada", consejo: "El módulo es más claro que el fondo: algunos lectores no lo reconocen. Usa módulo oscuro sobre fondo claro." };
  }
  if (c < 3) return { contraste: c, puntaje, nivel: "ilegible", consejo: "Los colores se parecen demasiado. Oscurece el módulo o aclara el fondo." };
  if (c < 5) return { contraste: c, puntaje, nivel: "arriesgada", consejo: "Se lee en buena luz, pero puede fallar impreso en papel brillante o con poca luz." };
  if (c < 8) return { contraste: c, puntaje, nivel: "buena", consejo: "Se leerá bien en la mayoría de celulares y papeles." };
  return { contraste: c, puntaje, nivel: "excelente", consejo: "Contraste alto: se lee rápido incluso de lejos o con poca luz." };
}
