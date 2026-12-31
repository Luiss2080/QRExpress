import { CAMPANAS, CODIGOS, ESCANEOS } from "./config-operacion";
import { CONSULTAS, PAGOS, USUARIOS } from "./config-negocio";
import type { ModuloUI } from "./tipos";

/** Configuración visual de cada módulo con tabla; Ajustes tiene su propia pantalla. */
export const MODULOS_UI: Record<string, ModuloUI> = { codigos: CODIGOS, campanas: CAMPANAS, escaneos: ESCANEOS, consultas: CONSULTAS, pagos: PAGOS, usuarios: USUARIOS };
