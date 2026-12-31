/** Respuestas de Cuadri: se elige por palabras clave, sin enviar nada a servicios externos. */
export const SALUDO = "¡Hola! Soy Cuadri. Te ayudo con códigos QR: precios, cómo funcionan los dinámicos o qué tipo te conviene.";

export const SUGERENCIAS = ["¿Qué es un QR dinámico?", "¿Cuánto cuesta?", "¿Sirve para mi menú?", "Dejar una consulta"];

export const MEDIR_QR = "¿Se leerá mi QR?";

/** Respuestas rápidas guiadas: cada una lleva el icono y la pregunta que se envía. */
export const TEMAS = [
  { icono: "carta", etiqueta: "QR para mi carta o menú", pregunta: "¿Sirve para mi menú?" },
  { icono: "wifi", etiqueta: "Wifi de mi local", pregunta: "¿Cómo hago un QR de wifi?" },
  { icono: "pedidos", etiqueta: "Pedidos por WhatsApp", pregunta: "¿Puedo recibir pedidos por WhatsApp?" },
  { icono: "medir", etiqueta: "¿Se leerá mi QR? Medirlo", pregunta: MEDIR_QR },
  { icono: "precio", etiqueta: "Planes y precios", pregunta: "¿Cuánto cuesta?" },
] as const;

type Mensaje = { de: "cuadri" | "yo"; texto: string };

/** Mensaje de WhatsApp armado con lo que la persona preguntó en el chat. */
export function mensajeParaWhatsApp(mensajes: Mensaje[]): string {
  const preguntas = mensajes.filter((m) => m.de === "yo").map((m) => m.texto).slice(-3);
  if (!preguntas.length) return "Hola QRExpress, quiero información.";
  return `Hola QRExpress, estuve hablando con Cuadri. Me interesa: ${preguntas.join("; ")}.`;
}

const RESPUESTAS: { claves: string[]; texto: string }[] = [
  { claves: ["dinamic", "dinámic", "cambiar", "reimprimir"], texto: "Un QR dinámico apunta a un enlace corto de QRExpress. Si cambias el destino desde el panel, el código impreso sigue igual: no reimprimes nada, y además cuenta los escaneos." },
  { claves: ["precio", "cuesta", "plan", "pagar", "bs"], texto: "El plan Libre es gratis con 5 códigos. Negocio cuesta Bs 79 al mes (50 códigos) y Cadena Bs 249 (500 códigos). En esta demostración los cobros son simulados." },
  { claves: ["menu", "menú", "carta", "restaurante", "comida"], texto: "Sí. Crea un QR de «Carta digital» y cambia los platos o precios cuando quieras sin volver a imprimir la mesa." },
  { claves: ["wifi", "red"], texto: "En el generador elige «Wifi», escribe el nombre y la clave, y tus clientes se conectan escaneando. La clave queda dentro del código; no se envía a ningún servidor." },
  { claves: ["color", "leer", "lee", "legib", "contraste"], texto: "Usa módulo oscuro sobre fondo claro. El generador mide la legibilidad por contraste y te avisa si el código puede fallar al imprimirse." },
  { claves: ["whatsapp", "pedido"], texto: "El tipo «WhatsApp» arma el enlace con tu número y un mensaje inicial. Para pedidos, es el más usado en Santa Cruz." },
  { claves: ["pedidos", "recibir"], texto: "Con el tipo «WhatsApp» el cliente te escribe con el pedido ya redactado. Si cambias de número, lo actualizas en el panel y no reimprimes nada." },
  { claves: ["gratis", "libre", "descarg"], texto: "El generador de la portada es gratis: descargas el PNG sin crear cuenta. La cuenta sirve para códigos dinámicos y estadísticas." },
];

export function responder(pregunta: string): string | null {
  const p = pregunta.toLowerCase();
  return RESPUESTAS.find((r) => r.claves.some((c) => p.includes(c)))?.texto ?? null;
}
