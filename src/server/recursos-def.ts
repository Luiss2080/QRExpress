import { hashearClave } from "@/lib/clave.mjs";
import { uno } from "./db";
import type { Recurso } from "./recursos-tipos";

const TIPOS_CODIGO = ["url", "whatsapp", "wifi", "correo", "ubicacion", "texto", "menu"] as const;

function slugAleatorio(): string {
  return Math.random().toString(36).slice(2, 8).padEnd(6, "q");
}

export const RECURSOS: Record<string, Recurso> = {
  codigos: {
    modulo: "codigos",
    tabla: "codigos",
    from: "codigos t LEFT JOIN campanas c ON c.id = t.campana_id LEFT JOIN usuarios u ON u.id = t.propietario_id",
    columnas: `t.id, t.slug, t.nombre, t.tipo, t.destino, t.campana_id, c.nombre AS campana, t.color_modulo, t.color_fondo, t.dinamico, t.estado,
      t.propietario_id, u.nombre AS propietario, t.creado, (SELECT COUNT(*) FROM escaneos e WHERE e.codigo_id = t.id) AS escaneos,
      (SELECT MAX(fecha) FROM escaneos e WHERE e.codigo_id = t.id) AS ultimo_escaneo`,
    buscar: ["t.nombre", "t.slug", "t.destino"],
    tab: "t.estado",
    filtros: { tipo: "t.tipo", campana: "t.campana_id" },
    orden: "t.creado DESC, t.id DESC",
    campos: [
      { nombre: "nombre", etiqueta: "El nombre", tipo: "texto", requerido: true, max: 120 },
      { nombre: "tipo", etiqueta: "El tipo", tipo: "enum", requerido: true, opciones: TIPOS_CODIGO },
      { nombre: "destino", etiqueta: "El destino", tipo: "texto", requerido: true, max: 500 },
      { nombre: "campana_id", etiqueta: "La campaña", tipo: "ref", ref: "campanas" },
      { nombre: "color_modulo", etiqueta: "El color del módulo", tipo: "color" },
      { nombre: "color_fondo", etiqueta: "El color del fondo", tipo: "color" },
      { nombre: "dinamico", etiqueta: "Dinámico", tipo: "bool" },
      { nombre: "estado", etiqueta: "El estado", tipo: "enum", opciones: ["activo", "pausado", "archivado"] },
    ],
    cifras: `SELECT COUNT(*) AS total, SUM(estado='activo') AS activos, SUM(estado='pausado') AS pausados, SUM(dinamico=1) AS dinamicos,
      (SELECT COUNT(*) FROM escaneos WHERE fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY)) AS escaneos30 FROM codigos`,
    antes: async (d, id) => {
      if (id === null) {
        let slug = slugAleatorio();
        while (await uno("SELECT id FROM codigos WHERE slug = ?", [slug])) slug = slugAleatorio();
        d.slug = slug;
        d.propietario_id ??= null;
      }
      return d;
    },
  },
  campanas: {
    modulo: "campanas",
    tabla: "campanas",
    from: "campanas t",
    columnas: `t.id, t.nombre, t.descripcion, t.rubro, t.estado, t.inicio, t.fin, t.creado,
      (SELECT COUNT(*) FROM codigos c WHERE c.campana_id = t.id) AS codigos,
      (SELECT COUNT(*) FROM escaneos e JOIN codigos c ON c.id = e.codigo_id WHERE c.campana_id = t.id) AS escaneos`,
    buscar: ["t.nombre", "t.descripcion"],
    tab: "t.estado",
    filtros: { rubro: "t.rubro" },
    orden: "t.inicio DESC, t.id DESC",
    campos: [
      { nombre: "nombre", etiqueta: "El nombre", tipo: "texto", requerido: true, max: 120 },
      { nombre: "descripcion", etiqueta: "La descripción", tipo: "texto", max: 300 },
      { nombre: "rubro", etiqueta: "El rubro", tipo: "enum", requerido: true, opciones: ["gastronomia", "comercio", "eventos", "educacion", "salud", "turismo"] },
      { nombre: "estado", etiqueta: "El estado", tipo: "enum", opciones: ["activa", "pausada", "finalizada"] },
      { nombre: "inicio", etiqueta: "La fecha de inicio", tipo: "fecha", requerido: true },
      { nombre: "fin", etiqueta: "La fecha de fin", tipo: "fecha" },
    ],
    cifras: `SELECT COUNT(*) AS total, SUM(estado='activa') AS activas, SUM(estado='pausada') AS pausadas, SUM(estado='finalizada') AS finalizadas,
      (SELECT COUNT(*) FROM codigos WHERE campana_id IS NOT NULL) AS codigos FROM campanas`,
  },
  escaneos: {
    modulo: "escaneos",
    tabla: "escaneos",
    from: "escaneos t JOIN codigos c ON c.id = t.codigo_id",
    columnas: "t.id, t.codigo_id, c.nombre AS codigo, c.tipo, t.fecha, t.dispositivo, t.sistema, t.ciudad",
    buscar: ["c.nombre", "t.ciudad"],
    tab: "t.dispositivo",
    filtros: { sistema: "t.sistema", ciudad: "t.ciudad", codigo: "t.codigo_id" },
    orden: "t.fecha DESC, t.id DESC",
    campos: [],
    soloLectura: true,
    cifras: `SELECT COUNT(*) AS total, SUM(fecha >= DATE_SUB(NOW(), INTERVAL 1 DAY)) AS hoy, SUM(fecha >= DATE_SUB(NOW(), INTERVAL 7 DAY)) AS semana,
      COUNT(DISTINCT ciudad) AS ciudades FROM escaneos`,
  },
  consultas: {
    modulo: "consultas",
    tabla: "consultas",
    from: "consultas t",
    columnas: "t.id, t.nombre, t.contacto, t.mensaje, t.origen, t.estado, t.fecha",
    buscar: ["t.nombre", "t.contacto", "t.mensaje"],
    tab: "t.estado",
    filtros: { origen: "t.origen" },
    orden: "t.fecha DESC, t.id DESC",
    campos: [{ nombre: "estado", etiqueta: "El estado", tipo: "enum", requerido: true, opciones: ["nueva", "en_curso", "resuelta"] }],
    cifras: `SELECT COUNT(*) AS total, SUM(estado='nueva') AS nuevas, SUM(estado='en_curso') AS en_curso, SUM(estado='resuelta') AS resueltas FROM consultas`,
  },
  pagos: {
    modulo: "pagos",
    tabla: "pagos",
    from: "pagos t LEFT JOIN usuarios u ON u.id = t.usuario_id LEFT JOIN planes p ON p.id = t.plan_id",
    columnas: "t.id, t.usuario_id, u.nombre AS usuario, t.plan_id, p.nombre AS plan, t.monto_bs, t.metodo, t.estado, t.fecha",
    buscar: ["u.nombre", "p.nombre"],
    tab: "t.estado",
    filtros: { metodo: "t.metodo", plan: "t.plan_id" },
    orden: "t.fecha DESC, t.id DESC",
    campos: [
      { nombre: "usuario_id", etiqueta: "El usuario", tipo: "ref", ref: "usuarios", requerido: true },
      { nombre: "plan_id", etiqueta: "El plan", tipo: "ref", ref: "planes", requerido: true },
      { nombre: "metodo", etiqueta: "El método", tipo: "enum", opciones: ["qr_simulado", "tarjeta_simulada", "transferencia_simulada"] },
      { nombre: "estado", etiqueta: "El estado", tipo: "enum", opciones: ["aprobado", "pendiente", "rechazado"] },
    ],
    cifras: `SELECT COUNT(*) AS total, COALESCE(SUM(CASE WHEN estado='aprobado' THEN monto_bs END),0) AS aprobado,
      COALESCE(SUM(CASE WHEN estado='pendiente' THEN monto_bs END),0) AS pendiente, SUM(estado='rechazado') AS rechazados FROM pagos`,
    antes: async (d, id) => {
      // El monto sale del plan elegido y la fecha del momento: no se escribe a mano.
      if (d.plan_id !== undefined) {
        const plan = await uno<{ precio_bs: number }>("SELECT precio_bs FROM planes WHERE id = ?", [d.plan_id]);
        d.monto_bs = plan?.precio_bs ?? 0;
      }
      if (id === null) d.fecha = new Date().toISOString().slice(0, 19).replace("T", " ");
      return d;
    },
  },
  usuarios: {
    modulo: "usuarios",
    tabla: "usuarios",
    from: "usuarios t",
    columnas: `t.id, t.nombre, t.email, t.rol, t.estado, t.ciudad, t.telefono, t.ultimo_acceso, t.creado,
      (SELECT COUNT(*) FROM codigos c WHERE c.propietario_id = t.id) AS codigos`,
    buscar: ["t.nombre", "t.email", "t.ciudad"],
    tab: "t.rol",
    filtros: { estado: "t.estado" },
    orden: "t.creado DESC, t.id DESC",
    campos: [
      { nombre: "nombre", etiqueta: "El nombre", tipo: "texto", requerido: true, max: 120 },
      { nombre: "email", etiqueta: "El correo", tipo: "email", requerido: true, max: 160 },
      { nombre: "rol", etiqueta: "El rol", tipo: "enum", requerido: true, opciones: ["admin", "editor", "lector"] },
      { nombre: "estado", etiqueta: "El estado", tipo: "enum", opciones: ["activo", "suspendido"] },
      { nombre: "ciudad", etiqueta: "La ciudad", tipo: "texto", max: 80 },
      { nombre: "telefono", etiqueta: "El teléfono", tipo: "texto", max: 30 },
      { nombre: "clave", etiqueta: "La clave", tipo: "clave" },
    ],
    cifras: `SELECT COUNT(*) AS total, SUM(rol='admin') AS admins, SUM(rol='editor') AS editores, SUM(estado='suspendido') AS suspendidos FROM usuarios`,
    antes: async (d, id) => {
      if (id === null && !d.clave) throw new Error("La clave es obligatoria para un usuario nuevo.");
      if (d.clave) d.clave_hash = hashearClave(String(d.clave));
      delete d.clave;
      return d;
    },
    noBorrar: async (id, usuarioId) => (id === usuarioId ? "No puedes borrar tu propia cuenta mientras la usas." : null),
  },
};
