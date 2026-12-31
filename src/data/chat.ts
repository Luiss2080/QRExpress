/** Respuestas de Cuadri: se elige por palabras clave, sin enviar nada a servicios externos. */
export const SALUDO = "¡Hola! Soy Cuadri. Te ayudo con códigos QR: precios, cómo funcionan los dinámicos o qué tipo te conviene.";

export const SUGERENCIAS = ["¿Qué es un QR dinámico?", "¿Cuánto cuesta?", "¿Sirve para mi menú?", "Dejar una consulta"];

const RESPUESTAS: { claves: string[]; texto: string }[] = [
  { claves: ["dinamic", "dinámic", "cambiar", "reimprimir"], texto: "Un QR dinámico apunta a un enlace corto de QRExpress. Si cambias el destino desde el panel, el código impreso sigue igual: no reimprimes nada, y además cuenta los escaneos." },
  { claves: ["precio", "cuesta", "plan", "pagar", "bs"], texto: "El plan Libre es gratis con 5 códigos. Negocio cuesta Bs 79 al mes (50 códigos) y Cadena Bs 249 (500 códigos). En esta demostración los cobros son simulados." },
  { claves: ["menu", "menú", "carta", "restaurante", "comida"], texto: "Sí. Crea un QR de «Carta digital» y cambia los platos o precios cuando quieras sin volver a imprimir la mesa." },
  { claves: ["wifi", "red"], texto: "En el generador elige «Wifi», escribe el nombre y la clave, y tus clientes se conectan escaneando. La clave queda dentro del código; no se envía a ningún servidor." },
  { claves: ["color", "leer", "lee", "legib", "contraste"], texto: "Usa módulo oscuro sobre fondo claro. El generador mide la legibilidad por contraste y te avisa si el código puede fallar al imprimirse." },
  { claves: ["whatsapp", "pedido"], texto: "El tipo «WhatsApp» arma el enlace con tu número y un mensaje inicial. Para pedidos, es el más usado en Santa Cruz." },
  { claves: ["gratis", "libre", "descarg"], texto: "El generador de la portada es gratis: descargas el PNG sin crear cuenta. La cuenta sirve para códigos dinámicos y estadísticas." },
];

export function responder(pregunta: string): string | null {
  const p = pregunta.toLowerCase();
  return RESPUESTAS.find((r) => r.claves.some((c) => p.includes(c)))?.texto ?? null;
}
