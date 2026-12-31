import { CreditCard, Megaphone, MessageSquareText, QrCode, ScanLine, Users } from "lucide-react";
import { bs, etiqueta, fechaCorta, fechaHora } from "../modulos/etiquetas";
import type { Fila } from "../modulos/tipos";
import type { PanelDatos } from "./PanelColor";

export type Detalle = { etiqueta: string; valor: string; ancho?: boolean };
export type Ficha = { titulo: string; subtitulo: string; panel: PanelDatos; detalles: Detalle[] };

const t = (v: unknown, vacio = "Sin dato") => (v === null || v === undefined || v === "" ? vacio : String(v));
const num = (v: unknown) => Number(v ?? 0).toLocaleString("es-BO");

/** Datos reales de una fila repartidos entre el panel de color y la columna de contenido, sin repetirse. */
export function fichaDe(modulo: string, f: Fila): Ficha {
  switch (modulo) {
    case "codigos":
      return {
        titulo: t(f.nombre), subtitulo: `Código ${t(f.slug)} · creado el ${fechaCorta(f.creado)}`,
        panel: { area: "Código QR", icono: QrCode, destacado: { etiqueta: "escaneos en total", valor: num(f.escaneos) },
          datos: [{ etiqueta: "Tipo", valor: etiqueta(f.tipo) }, { etiqueta: "Estado", valor: etiqueta(f.estado) }, { etiqueta: "Campaña", valor: t(f.campana, "Sin campaña") }, { etiqueta: "Dinámico", valor: f.dinamico ? "Sí" : "No" }] },
        detalles: [
          { etiqueta: "Destino", valor: t(f.destino), ancho: true }, { etiqueta: "Propietario", valor: t(f.propietario, "Sin asignar") },
          { etiqueta: "Último escaneo", valor: f.ultimo_escaneo ? fechaHora(f.ultimo_escaneo) : "Aún sin escaneos" },
        ],
      };
    case "campanas":
      return {
        titulo: t(f.nombre), subtitulo: `Campaña de ${etiqueta(f.rubro).toLowerCase()} · ${etiqueta(f.estado).toLowerCase()}`,
        panel: { area: "Campaña", icono: Megaphone, destacado: { etiqueta: "escaneos acumulados", valor: num(f.escaneos) },
          datos: [{ etiqueta: "Códigos", valor: num(f.codigos) }, { etiqueta: "Estado", valor: etiqueta(f.estado) }, { etiqueta: "Rubro", valor: etiqueta(f.rubro) }, { etiqueta: "Inicio", valor: fechaCorta(f.inicio) }] },
        detalles: [{ etiqueta: "Descripción", valor: t(f.descripcion, "Sin descripción"), ancho: true }, { etiqueta: "Fin", valor: f.fin ? fechaCorta(f.fin) : "Sin fecha de cierre" }, { etiqueta: "Creada", valor: fechaCorta(f.creado) }],
      };
    case "escaneos":
      return {
        titulo: `Escaneo de ${t(f.codigo)}`, subtitulo: `Registrado el ${fechaHora(f.fecha)}`,
        panel: { area: "Escaneo", icono: ScanLine, destacado: { etiqueta: "ciudad del escaneo", valor: t(f.ciudad) },
          datos: [{ etiqueta: "Dispositivo", valor: etiqueta(f.dispositivo) }, { etiqueta: "Sistema", valor: t(f.sistema) }] },
        detalles: [{ etiqueta: "Código", valor: t(f.codigo) }, { etiqueta: "Tipo de código", valor: etiqueta(f.tipo) }, { etiqueta: "Fecha y hora", valor: fechaHora(f.fecha) }],
      };
    case "consultas":
      return {
        titulo: t(f.nombre), subtitulo: `Consulta por ${etiqueta(f.origen).toLowerCase()} · ${fechaHora(f.fecha)}`,
        panel: { area: "Consulta", icono: MessageSquareText, destacado: { etiqueta: "estado actual", valor: etiqueta(f.estado) }, datos: [{ etiqueta: "Origen", valor: etiqueta(f.origen) }, { etiqueta: "Recibida", valor: fechaCorta(f.fecha) }] },
        detalles: [{ etiqueta: "Contacto", valor: t(f.contacto) }, { etiqueta: "Mensaje", valor: t(f.mensaje), ancho: true }],
      };
    case "pagos":
      return {
        titulo: `Pago de ${t(f.usuario)}`, subtitulo: `Plan ${t(f.plan)} · cobro simulado`,
        panel: { area: "Pago simulado", icono: CreditCard, destacado: { etiqueta: "monto del plan", valor: bs(f.monto_bs) },
          datos: [{ etiqueta: "Estado", valor: etiqueta(f.estado) }, { etiqueta: "Método", valor: etiqueta(f.metodo) }], pie: "No se movió dinero real." },
        detalles: [{ etiqueta: "Cliente", valor: t(f.usuario) }, { etiqueta: "Plan", valor: t(f.plan) }, { etiqueta: "Fecha", valor: fechaHora(f.fecha) }, { etiqueta: "Origen del cobro", valor: "Pasarela de práctica de QRExpress" },
          { etiqueta: "Aviso", valor: "Este cobro es simulado: sirve para probar el flujo de planes y no mueve dinero real.", ancho: true }],
      };
    default:
      return {
        titulo: t(f.nombre), subtitulo: `${etiqueta(f.rol)} · ${etiqueta(f.estado).toLowerCase()}`,
        panel: { area: "Usuario", icono: Users, destacado: { etiqueta: "códigos a su nombre", valor: num(f.codigos) },
          datos: [{ etiqueta: "Rol", valor: etiqueta(f.rol) }, { etiqueta: "Estado", valor: etiqueta(f.estado) }, { etiqueta: "Ciudad", valor: t(f.ciudad) }, { etiqueta: "Alta", valor: fechaCorta(f.creado) }] },
        detalles: [{ etiqueta: "Correo", valor: t(f.email) }, { etiqueta: "Teléfono", valor: t(f.telefono, "Sin teléfono") }, { etiqueta: "Último acceso", valor: f.ultimo_acceso ? fechaHora(f.ultimo_acceso) : "Aún no ingresó" }],
      };
  }
}
