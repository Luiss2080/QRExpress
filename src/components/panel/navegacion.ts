import { BarChart3, Boxes, CreditCard, Gauge, Megaphone, MessageSquareText, QrCode, ScanLine, Settings, Users, type LucideIcon } from "lucide-react";
import type { Modulo } from "@/lib/permisos";

export type ItemNav = { modulo: Modulo; texto: string; href: string; icono: LucideIcon; conteo?: ConteoClave };
export type ConteoClave = "codigos" | "campanas" | "consultas" | "usuarios" | "pagos";
export type GrupoNav = { titulo: string; detalle: string; icono: LucideIcon; tono: "fucsia" | "menta" | "mixto"; items: ItemNav[] };

/** Menú por categorías plegables, con contadores por módulo. */
export const GRUPOS: GrupoNav[] = [
  {
    titulo: "Operación",
    detalle: "Códigos y escaneos",
    icono: Gauge,
    tono: "fucsia",
    items: [
      { modulo: "inicio", texto: "Inicio", href: "/panel", icono: BarChart3 },
      { modulo: "codigos", texto: "Códigos", href: "/panel/codigos", icono: QrCode, conteo: "codigos" },
      { modulo: "campanas", texto: "Campañas", href: "/panel/campanas", icono: Megaphone, conteo: "campanas" },
      { modulo: "escaneos", texto: "Escaneos", href: "/panel/escaneos", icono: ScanLine },
    ],
  },
  {
    titulo: "Negocio",
    detalle: "Clientes y cobros",
    icono: Boxes,
    tono: "menta",
    items: [
      { modulo: "consultas", texto: "Consultas", href: "/panel/consultas", icono: MessageSquareText, conteo: "consultas" },
      { modulo: "pagos", texto: "Pagos simulados", href: "/panel/pagos", icono: CreditCard, conteo: "pagos" },
    ],
  },
  {
    titulo: "Administración",
    detalle: "Equipo y ajustes",
    icono: Settings,
    tono: "mixto",
    items: [
      { modulo: "usuarios", texto: "Usuarios", href: "/panel/usuarios", icono: Users, conteo: "usuarios" },
      { modulo: "ajustes", texto: "Ajustes", href: "/panel/ajustes", icono: Settings },
    ],
  },
];
