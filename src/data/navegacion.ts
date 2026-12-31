import { BarChart3, BookOpen, Briefcase, CalendarDays, CircleHelp, GraduationCap, Link2, MapPin, Palette, QrCode, Repeat2, Store, Utensils, Wifi, MessageCircle, Mail, type LucideIcon } from "lucide-react";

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

export type ItemPanel = { nombre: string; texto: string; href: string; icono: LucideIcon };
export type ColumnaPanel = { titulo: string; icono: LucideIcon; items: ItemPanel[] };
export type MenuHeader = {
  id: string;
  etiqueta: string;
  icono: LucideIcon;
  columnas: ColumnaPanel[];
  /** Texto de la franja inferior y su enlace. */
  pie: { texto: string; enlace: string; href: string };
  /** El panel «Producto» muestra además un QR real que se puede escanear. */
  conQr?: boolean;
  /** El panel «Ayuda» muestra datos de contacto reales. */
  conContacto?: boolean;
};

/** Menús con panel desplegable de la cabecera (estructura como el megamenú de HagamosTech). */
export const MENUS_HEADER: MenuHeader[] = [
  {
    id: "codigos",
    etiqueta: "Códigos",
    icono: QrCode,
    columnas: [
      { titulo: "Para vender", icono: Store, items: [MEGA_CODIGOS[0], MEGA_CODIGOS[1], MEGA_CODIGOS[4]] },
      { titulo: "Para tu local", icono: MapPin, items: [MEGA_CODIGOS[2], MEGA_CODIGOS[3], { nombre: "Contacto por correo", texto: "El cliente te escribe con asunto listo.", href: "/#generador", icono: Mail }] },
    ],
    pie: { texto: "Todos los tipos se crean gratis desde la portada.", enlace: "Ver los tipos", href: "/#tipos" },
  },
  {
    id: "producto",
    etiqueta: "Producto",
    icono: Repeat2,
    conQr: true,
    columnas: [
      { titulo: "Cómo se usa", icono: Palette, items: [
        { nombre: "Cómo funciona", texto: "Tres pasos: crear, imprimir, cambiar.", href: "/#pasos", icono: Repeat2 },
        { nombre: "QR dinámicos", texto: "Cambias el destino sin reimprimir.", href: "/#dinamico", icono: CalendarDays },
        { nombre: "Casos de uso", texto: "Restaurantes, ferias, consultorios.", href: "/#casos", icono: Store },
      ] },
      { titulo: "Cuentas", icono: BarChart3, items: [
        { nombre: "Planes y precios", texto: "Libre gratis; Negocio y Cadena en Bs.", href: "/#planes", icono: Briefcase },
        { nombre: "Estadísticas", texto: "Escaneos por día, ciudad y celular.", href: "/#dinamico", icono: BarChart3 },
        { nombre: "Ingresar al panel", texto: "Tus códigos y campañas en un lugar.", href: "/login", icono: GraduationCap },
      ] },
    ],
    pie: { texto: "Prueba con tu celular: el código de la derecha abre este sitio.", enlace: "Ver planes", href: "/#planes" },
  },
  {
    id: "ayuda",
    etiqueta: "Ayuda",
    icono: CircleHelp,
    conContacto: true,
    columnas: [
      { titulo: "Aprende", icono: BookOpen, items: [
        { nombre: "Manual de uso", texto: "Paso a paso para cada tipo de código.", href: "/ayuda", icono: BookOpen },
        { nombre: "Preguntas frecuentes", texto: "Precios, lectura, impresión.", href: "/#preguntas", icono: CircleHelp },
        { nombre: "Créditos de fotos", texto: "Autores y licencias de las imágenes.", href: "/creditos", icono: Palette },
      ] },
    ],
    pie: { texto: "¿Dudas con un código? Cuadri responde al instante.", enlace: "Escribir por WhatsApp", href: "#whatsapp" },
  },
];
