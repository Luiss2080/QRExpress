import { Activity, Banknote, Clock, CreditCard, Mail, MapPin, MessageSquareText, Phone, QrCode, Send, Shield, User, UserCog, Users, Wallet } from "lucide-react";
import { ETIQUETAS } from "./etiquetas";
import type { Opcion, ModuloUI } from "./tipos";

const op = (...v: string[]): Opcion[] => v.map((x) => [x, ETIQUETAS[x] ?? x]);
const n = (v: number | undefined) => (v ?? 0).toLocaleString("es-BO");

export const CONSULTAS: ModuloUI = {
  modulo: "consultas", grupo: "Negocio", titulo: "Consultas de", resalte: "clientes", etiqueta: "Bandeja de entrada", icono: MessageSquareText,
  texto: "Lo que preguntan por el chat, el formulario y WhatsApp, para responder a tiempo.",
  singular: "consulta", tabsTitulo: "Estado de la consulta",
  tabs: op("nueva", "en_curso", "resuelta"),
  columnas: [
    { clave: "nombre", titulo: "Persona", icono: User, principal: true },
    { clave: "contacto", titulo: "Contacto", icono: Phone },
    { clave: "mensaje", titulo: "Mensaje", icono: MessageSquareText },
    { clave: "origen", titulo: "Origen", icono: Send, formato: "etiqueta" },
    { clave: "fecha", titulo: "Fecha", icono: Clock, formato: "fechaHora" },
    { clave: "estado", titulo: "Estado", icono: Activity, formato: "estado" },
  ],
  filtros: [{ clave: "origen", etiqueta: "Origen", opciones: op("chat", "formulario", "whatsapp") }],
  campos: [{ nombre: "estado", etiqueta: "Estado de la consulta", tipo: "enum", opciones: op("nueva", "en_curso", "resuelta"), requerido: true, ancho: "completo" }],
  cifras: (c) => [
    { icono: MessageSquareText, etiqueta: "Consultas", valor: n(c.total) },
    { icono: Mail, etiqueta: "Nuevas", valor: n(c.nuevas), tono: "fucsia", detalle: "Esperan respuesta" },
    { icono: Activity, etiqueta: "En curso", valor: n(c.en_curso), tono: "grafito" },
    { icono: Shield, etiqueta: "Resueltas", valor: n(c.resueltas), tono: "menta" },
  ],
  vacio: { titulo: "Bandeja al día", texto: "No hay consultas con ese criterio." },
};

export const PAGOS: ModuloUI = {
  modulo: "pagos", grupo: "Negocio", titulo: "Pagos", resalte: "simulados", etiqueta: "Cobros de práctica", icono: CreditCard,
  texto: "Los cobros de los planes son simulados: no se mueve dinero real.",
  singular: "pago", nuevo: "Registrar pago", tabsTitulo: "Estado del pago",
  tabs: op("aprobado", "pendiente", "rechazado"),
  columnas: [
    { clave: "usuario", titulo: "Cliente", icono: User, principal: true },
    { clave: "plan", titulo: "Plan", icono: Wallet },
    { clave: "monto_bs", titulo: "Monto", icono: Banknote, formato: "bs" },
    { clave: "metodo", titulo: "Método", icono: CreditCard, formato: "etiqueta" },
    { clave: "fecha", titulo: "Fecha", icono: Clock, formato: "fechaHora" },
    { clave: "estado", titulo: "Estado", icono: Activity, formato: "estado" },
  ],
  filtros: [
    { clave: "metodo", etiqueta: "Método", opciones: op("qr_simulado", "tarjeta_simulada", "transferencia_simulada") },
    { clave: "plan", etiqueta: "Plan", de: "planes" },
  ],
  campos: [
    { nombre: "usuario_id", etiqueta: "Cliente", tipo: "ref", de: "usuarios", requerido: true },
    { nombre: "plan_id", etiqueta: "Plan", tipo: "ref", de: "planes", requerido: true, ayuda: "El monto sale del precio del plan." },
    { nombre: "metodo", etiqueta: "Método", tipo: "enum", opciones: op("qr_simulado", "tarjeta_simulada", "transferencia_simulada") },
    { nombre: "estado", etiqueta: "Estado", tipo: "enum", opciones: op("aprobado", "pendiente", "rechazado") },
  ],
  cifras: (c) => [
    { icono: CreditCard, etiqueta: "Pagos simulados", valor: n(c.total) },
    { icono: Banknote, etiqueta: "Aprobado", valor: `Bs ${n(c.aprobado)}`, tono: "menta", detalle: "Simulado" },
    { icono: Clock, etiqueta: "Pendiente", valor: `Bs ${n(c.pendiente)}`, tono: "grafito", detalle: "Simulado" },
    { icono: Shield, etiqueta: "Rechazados", valor: n(c.rechazados), tono: "fucsia" },
  ],
  vacio: { titulo: "No hay pagos con ese criterio", texto: "Registra un pago simulado para probar el flujo de cobro." },
};

export const USUARIOS: ModuloUI = {
  modulo: "usuarios", grupo: "Administración", titulo: "Equipo y", resalte: "usuarios", etiqueta: "Quién entra al panel", icono: Users,
  texto: "Administra las cuentas y el rol de cada persona: administrador, editor o lector.",
  singular: "usuario", nuevo: "Nuevo usuario", tabsTitulo: "Rol",
  tabs: op("admin", "editor", "lector"),
  columnas: [
    { clave: "nombre", titulo: "Persona", icono: User, principal: true },
    { clave: "email", titulo: "Correo", icono: Mail },
    { clave: "rol", titulo: "Rol", icono: UserCog, formato: "estado" },
    { clave: "ciudad", titulo: "Ciudad", icono: MapPin },
    { clave: "codigos", titulo: "Códigos", icono: QrCode, formato: "numero" },
    { clave: "estado", titulo: "Estado", icono: Activity, formato: "estado" },
  ],
  filtros: [{ clave: "estado", etiqueta: "Estado", opciones: op("activo", "suspendido") }],
  campos: [
    { nombre: "nombre", etiqueta: "Nombre completo", tipo: "texto", requerido: true, ancho: "completo" },
    { nombre: "email", etiqueta: "Correo", tipo: "email", requerido: true },
    { nombre: "telefono", etiqueta: "Teléfono", tipo: "texto" },
    { nombre: "rol", etiqueta: "Rol", tipo: "enum", opciones: op("admin", "editor", "lector"), requerido: true },
    { nombre: "estado", etiqueta: "Estado", tipo: "enum", opciones: op("activo", "suspendido") },
    { nombre: "ciudad", etiqueta: "Ciudad", tipo: "texto" },
    { nombre: "clave", etiqueta: "Clave", tipo: "clave", ayuda: "Mínimo 8 caracteres con letras y números. En una edición, déjala vacía para conservar la actual." },
  ],
  cifras: (c) => [
    { icono: Users, etiqueta: "Usuarios", valor: n(c.total) },
    { icono: Shield, etiqueta: "Administradores", valor: n(c.admins), tono: "fucsia" },
    { icono: UserCog, etiqueta: "Editores", valor: n(c.editores), tono: "menta" },
    { icono: Activity, etiqueta: "Suspendidos", valor: n(c.suspendidos), tono: "grafito" },
  ],
  vacio: { titulo: "No hay usuarios con ese criterio", texto: "Invita a alguien del equipo con el botón Nuevo usuario." },
};
