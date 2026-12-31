import { Activity, CalendarDays, Clock, Globe, Layers, MapPin, Megaphone, Monitor, QrCode, ScanLine, Shapes, Smartphone, Tag, Zap } from "lucide-react";
import { ETIQUETAS } from "./etiquetas";
import type { Opcion, ModuloUI } from "./tipos";

const op = (...v: string[]): Opcion[] => v.map((x) => [x, ETIQUETAS[x] ?? x]);
const n = (v: number | undefined) => (v ?? 0).toLocaleString("es-BO");

export const CODIGOS: ModuloUI = {
  modulo: "codigos", grupo: "Operación", titulo: "Mis", resalte: "códigos QR", etiqueta: "Códigos dinámicos", icono: QrCode,
  texto: "Crea, pausa y cambia el destino de tus códigos sin volver a imprimirlos.",
  singular: "código", nuevo: "Nuevo código", tabsTitulo: "Estado del código",
  tabs: op("activo", "pausado", "archivado"),
  columnas: [
    { clave: "nombre", titulo: "Código", icono: QrCode, principal: true },
    { clave: "tipo", titulo: "Tipo", icono: Shapes, formato: "etiqueta" },
    { clave: "campana", titulo: "Campaña", icono: Megaphone },
    { clave: "escaneos", titulo: "Escaneos", icono: ScanLine, formato: "numero" },
    { clave: "ultimo_escaneo", titulo: "Último escaneo", icono: Clock, formato: "fechaHora" },
    { clave: "estado", titulo: "Estado", icono: Activity, formato: "estado" },
  ],
  filtros: [
    { clave: "tipo", etiqueta: "Tipo", opciones: op("url", "whatsapp", "wifi", "correo", "ubicacion", "texto", "menu") },
    { clave: "campana", etiqueta: "Campaña", de: "campanas" },
  ],
  campos: [
    { nombre: "nombre", etiqueta: "Nombre del código", tipo: "texto", requerido: true, ancho: "completo" },
    { nombre: "tipo", etiqueta: "Tipo", tipo: "enum", opciones: op("url", "whatsapp", "wifi", "correo", "ubicacion", "texto", "menu"), requerido: true },
    { nombre: "estado", etiqueta: "Estado", tipo: "enum", opciones: op("activo", "pausado", "archivado") },
    { nombre: "destino", etiqueta: "Destino", tipo: "texto", requerido: true, ancho: "completo", ayuda: "Enlace, número, texto o dato que abre el QR. Puedes cambiarlo cuando quieras." },
    { nombre: "campana_id", etiqueta: "Campaña", tipo: "ref", de: "campanas" },
    { nombre: "dinamico", etiqueta: "Código dinámico", tipo: "bool", ayuda: "Permite cambiar el destino sin reimprimir." },
    { nombre: "color_modulo", etiqueta: "Color de los módulos", tipo: "color" },
    { nombre: "color_fondo", etiqueta: "Color del fondo", tipo: "color" },
  ],
  cifras: (c) => [
    { icono: QrCode, etiqueta: "Códigos creados", valor: n(c.total) },
    { icono: Activity, etiqueta: "Activos", valor: n(c.activos), tono: "menta", detalle: `${n(c.pausados)} en pausa` },
    { icono: Zap, etiqueta: "Dinámicos", valor: n(c.dinamicos), tono: "grafito", detalle: "Destino editable" },
    { icono: ScanLine, etiqueta: "Escaneos en 30 días", valor: n(c.escaneos30), tono: "menta" },
  ],
  vacio: { titulo: "Aún no hay códigos aquí", texto: "Crea tu primer código QR dinámico o quita los filtros." },
};

export const CAMPANAS: ModuloUI = {
  modulo: "campanas", grupo: "Operación", titulo: "Mis", resalte: "campañas", etiqueta: "Agrupa y compara", icono: Megaphone,
  texto: "Reúne códigos por promoción o evento y mide cuál rinde más.",
  singular: "campaña", nuevo: "Nueva campaña", tabsTitulo: "Estado de la campaña",
  tabs: op("activa", "pausada", "finalizada"),
  columnas: [
    { clave: "nombre", titulo: "Campaña", icono: Megaphone, principal: true },
    { clave: "rubro", titulo: "Rubro", icono: Layers, formato: "etiqueta" },
    { clave: "inicio", titulo: "Inicio", icono: CalendarDays, formato: "fecha" },
    { clave: "codigos", titulo: "Códigos", icono: QrCode, formato: "numero" },
    { clave: "escaneos", titulo: "Escaneos", icono: ScanLine, formato: "numero" },
    { clave: "estado", titulo: "Estado", icono: Activity, formato: "estado" },
  ],
  filtros: [{ clave: "rubro", etiqueta: "Rubro", opciones: op("gastronomia", "comercio", "eventos", "educacion", "salud", "turismo") }],
  campos: [
    { nombre: "nombre", etiqueta: "Nombre de la campaña", tipo: "texto", requerido: true, ancho: "completo" },
    { nombre: "descripcion", etiqueta: "Descripción", tipo: "area", ancho: "completo" },
    { nombre: "rubro", etiqueta: "Rubro", tipo: "enum", opciones: op("gastronomia", "comercio", "eventos", "educacion", "salud", "turismo"), requerido: true },
    { nombre: "estado", etiqueta: "Estado", tipo: "enum", opciones: op("activa", "pausada", "finalizada") },
    { nombre: "inicio", etiqueta: "Fecha de inicio", tipo: "fecha", requerido: true },
    { nombre: "fin", etiqueta: "Fecha de fin", tipo: "fecha" },
  ],
  cifras: (c) => [
    { icono: Megaphone, etiqueta: "Campañas", valor: n(c.total) },
    { icono: Activity, etiqueta: "Activas", valor: n(c.activas), tono: "menta", detalle: `${n(c.pausadas)} en pausa` },
    { icono: Layers, etiqueta: "Finalizadas", valor: n(c.finalizadas), tono: "grafito" },
    { icono: QrCode, etiqueta: "Códigos agrupados", valor: n(c.codigos), tono: "menta" },
  ],
  vacio: { titulo: "No hay campañas con ese criterio", texto: "Crea una campaña para agrupar tus códigos." },
};

export const ESCANEOS: ModuloUI = {
  modulo: "escaneos", grupo: "Operación", titulo: "Registro de", resalte: "escaneos", etiqueta: "Solo lectura", icono: ScanLine,
  texto: "Cada vez que alguien abre uno de tus códigos queda aquí, con su dispositivo y su ciudad.",
  singular: "escaneo", tabsTitulo: "Dispositivo",
  tabs: op("celular", "tablet", "computadora"),
  columnas: [
    { clave: "codigo", titulo: "Código", icono: QrCode, principal: true },
    { clave: "fecha", titulo: "Fecha", icono: Clock, formato: "fechaHora" },
    { clave: "dispositivo", titulo: "Dispositivo", icono: Smartphone, formato: "etiqueta" },
    { clave: "sistema", titulo: "Sistema", icono: Monitor },
    { clave: "ciudad", titulo: "Ciudad", icono: MapPin },
    { clave: "tipo", titulo: "Tipo", icono: Tag, formato: "etiqueta" },
  ],
  filtros: [
    { clave: "sistema", etiqueta: "Sistema", opciones: [["Android", "Android"], ["iOS", "iOS"], ["Windows", "Windows"], ["macOS", "macOS"], ["Otro", "Otro"]] },
    { clave: "ciudad", etiqueta: "Ciudad", de: "ciudades" },
  ],
  campos: [],
  cifras: (c) => [
    { icono: ScanLine, etiqueta: "Escaneos registrados", valor: n(c.total) },
    { icono: Clock, etiqueta: "Últimas 24 horas", valor: n(c.hoy), tono: "menta" },
    { icono: CalendarDays, etiqueta: "Últimos 7 días", valor: n(c.semana), tono: "grafito" },
    { icono: Globe, etiqueta: "Ciudades alcanzadas", valor: n(c.ciudades), tono: "menta" },
  ],
  vacio: { titulo: "Sin escaneos con ese criterio", texto: "Cambia los filtros o espera a que alguien escanee tus códigos." },
};
