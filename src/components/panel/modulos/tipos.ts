import type { LucideIcon } from "lucide-react";
import type { Cifra } from "../Cifras";
import type { Modulo } from "@/lib/permisos";

export type Fila = Record<string, unknown>;
export type Formato = "texto" | "estado" | "fecha" | "fechaHora" | "bs" | "numero" | "etiqueta" | "color" | "dinamico";

export type Columna = { clave: string; titulo: string; icono: LucideIcon; formato?: Formato; principal?: boolean };
export type Opcion = [valor: string, texto: string];
export type FiltroDef = { clave: string; etiqueta: string; opciones?: Opcion[]; de?: string };
export type ListadoRespuesta = {
  filas: Fila[]; total: number; pagina: number; porPagina: number; conteos: Record<string, number>; cifras: Record<string, number>;
};

export type CampoForm = {
  nombre: string; etiqueta: string; tipo: "texto" | "area" | "enum" | "fecha" | "color" | "bool" | "ref" | "email" | "clave";
  opciones?: Opcion[]; de?: string; ayuda?: string; ancho?: "medio" | "completo"; requerido?: boolean;
};

export type ModuloUI = {
  modulo: Modulo; grupo: string; titulo: string; resalte: string; etiqueta: string; texto: string; icono: LucideIcon;
  singular: string; nuevo?: string; tabs: Opcion[]; tabsTitulo: string;
  columnas: Columna[]; filtros: FiltroDef[]; campos: CampoForm[];
  cifras: (c: Record<string, number>) => Cifra[];
  vacio: { titulo: string; texto: string };
};
