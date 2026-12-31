import { Briefcase, CalendarDays, GraduationCap, Link2, MapPin, MessageCircle, Store, Utensils, Wifi, type LucideIcon } from "lucide-react";

export const WHATSAPP_NUMERO = "59175522261";

export type EnlaceMenu = { nombre: string; texto: string; href: string; icono: LucideIcon };

/** Panel grande del menú «Códigos» (como el megamenú de servicios de HagamosTech). */
export const MEGA_CODIGOS: EnlaceMenu[] = [
  { nombre: "Enlace a una página", texto: "Tu web, tu tienda o un formulario.", href: "/#generador", icono: Link2 },
  { nombre: "Pedidos por WhatsApp", texto: "El cliente te escribe con el mensaje ya armado.", href: "/#generador", icono: MessageCircle },
  { nombre: "Wifi del local", texto: "Conectan sin pedirte la clave.", href: "/#generador", icono: Wifi },
  { nombre: "Cómo llegar", texto: "Abre el mapa en tu dirección.", href: "/#tipos", icono: MapPin },
  { nombre: "Carta digital", texto: "Menú que cambias sin reimprimir.", href: "/#dinamico", icono: Utensils },
];

export const MENU_PRINCIPAL = [
  { nombre: "Cómo funciona", href: "/#pasos" },
  { nombre: "Casos de uso", href: "/#casos" },
  { nombre: "Planes", href: "/#planes" },
  { nombre: "Preguntas", href: "/#preguntas" },
  { nombre: "Manual", href: "/ayuda" },
];

export const PIE_PRODUCTO = [
  { nombre: "Generador gratis", href: "/#generador", icono: Link2 },
  { nombre: "QR dinámicos", href: "/#dinamico", icono: CalendarDays },
  { nombre: "Tipos de código", href: "/#tipos", icono: Store },
  { nombre: "Planes y precios", href: "/#planes", icono: Briefcase },
];
export const PIE_AYUDA = [
  { nombre: "Manual de uso", href: "/ayuda", icono: GraduationCap },
  { nombre: "Preguntas frecuentes", href: "/#preguntas", icono: MessageCircle },
  { nombre: "Casos de uso", href: "/#casos", icono: Store },
  { nombre: "Ingresar al panel", href: "/login", icono: Briefcase },
];
