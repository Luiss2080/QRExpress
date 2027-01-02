import { BarChart3, Boxes, CreditCard, Gauge, Megaphone, MessageSquareText, QrCode, ScanLine, Settings, Users, type LucideIcon } from "lucide-react";
import type { Modulo } from "@/lib/permisos";

export type ItemNav = { modulo: Modulo; texto: string; href: string; icono: LucideIcon; color: string; conteo?: ConteoClave };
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
      { modulo: "inicio", color: "bg-sky-400/20 text-sky-300", texto: "Inicio", href: "/panel", icono: BarChart3 },
      { modulo: "codigos", color: "bg-fucsia/25 text-fucsia-claro", texto: "Códigos", href: "/panel/codigos", icono: QrCode, conteo: "codigos" },
      { modulo: "campanas", color: "bg-amber-400/20 text-amber-300", texto: "Campañas", href: "/panel/campanas", icono: Megaphone, conteo: "campanas" },
      { modulo: "escaneos", color: "bg-menta/20 text-menta", texto: "Escaneos", href: "/panel/escaneos", icono: ScanLine },
    ],
  },
  {
    titulo: "Negocio",
    detalle: "Clientes y cobros",
    icono: Boxes,
    tono: "menta",
    items: [
      { modulo: "consultas", color: "bg-violet-400/20 text-violet-300", texto: "Consultas", href: "/panel/consultas", icono: MessageSquareText, conteo: "consultas" },
      { modulo: "pagos", color: "bg-emerald-400/20 text-emerald-300", texto: "Pagos simulados", href: "/panel/pagos", icono: CreditCard, conteo: "pagos" },
    ],
  },
  {
    titulo: "Administración",
    detalle: "Equipo y ajustes",
    icono: Settings,
    tono: "mixto",
    items: [
      { modulo: "usuarios", color: "bg-cyan-400/20 text-cyan-300", texto: "Usuarios", href: "/panel/usuarios", icono: Users, conteo: "usuarios" },
      { modulo: "ajustes", color: "bg-rose-400/20 text-rose-300", texto: "Ajustes", href: "/panel/ajustes", icono: Settings },
    ],
  },
];
