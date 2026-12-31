import type { Modulo } from "@/lib/permisos";

export type CampoDef = {
  nombre: string;
  tipo: "texto" | "enum" | "numero" | "fecha" | "color" | "bool" | "ref" | "email" | "clave";
  requerido?: boolean;
  max?: number;
  min?: number;
  opciones?: readonly string[];
  ref?: "campanas" | "usuarios" | "planes";
  /** Etiqueta para los mensajes de error. */
  etiqueta: string;
};

export type Recurso = {
  modulo: Modulo;
  tabla: string;
  /** Cláusula FROM con alias `t` para la tabla principal. */
  from: string;
  /** Columnas devueltas al listar y al leer una fila. */
  columnas: string;
  buscar: string[];
  /** Columna usada para las pestañas con conteo. */
  tab?: string;
  filtros: Record<string, string>;
  orden: string;
  campos: CampoDef[];
  /** SQL de una sola fila con las cifras del módulo. */
  cifras: string;
  soloLectura?: boolean;
  /** Ajusta los datos validados antes de guardar. */
  antes?: (d: Record<string, unknown>, id: number | null) => Promise<Record<string, unknown>>;
  /** Devuelve un mensaje si no se debe borrar la fila. */
  noBorrar?: (id: number, usuarioId: number) => Promise<string | null>;
};
