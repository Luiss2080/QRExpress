import { createElement } from "react";
import { Activity, CalendarDays, KeyRound, Link2, Mail, MapPin, Megaphone, MessageSquareText, Phone, Shapes, Store, Tag, UserRound, type LucideIcon } from "lucide-react";

const POR_NOMBRE: Record<string, LucideIcon> = {
  nombre: Tag, destino: Link2, descripcion: MessageSquareText, mensaje: MessageSquareText, email: Mail, correo: Mail,
  telefono: Phone, contacto: Phone, ciudad: MapPin, rubro: Store, estado: Activity, campana_id: Megaphone,
  inicio: CalendarDays, fin: CalendarDays, clave: KeyRound, rol: UserRound, usuario_id: UserRound,
};

/** El icono de cada campo sale de su nombre y, si no está, de su tipo. */
export function IconoCampo({ nombre, tipo, className }: { nombre: string; tipo: string; className: string }) {
  const icono = POR_NOMBRE[nombre] ?? (tipo === "fecha" ? CalendarDays : tipo === "clave" ? KeyRound : Shapes);
  return createElement(icono, { className, "aria-hidden": true });
}
