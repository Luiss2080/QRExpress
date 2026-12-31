export type Rol = "admin" | "editor" | "lector";

export const ROLES: Record<Rol, string> = { admin: "Administrador", editor: "Editor", lector: "Lector" };

export type Modulo = "inicio" | "codigos" | "campanas" | "escaneos" | "consultas" | "pagos" | "usuarios" | "ajustes";
export type Accion = "ver" | "crear" | "editar" | "borrar";

const MATRIZ: Record<Rol, Partial<Record<Modulo, Accion[]>>> = {
  admin: {
    inicio: ["ver"], codigos: ["ver", "crear", "editar", "borrar"], campanas: ["ver", "crear", "editar", "borrar"], escaneos: ["ver"],
    consultas: ["ver", "editar", "borrar"], pagos: ["ver", "crear", "editar", "borrar"], usuarios: ["ver", "crear", "editar", "borrar"], ajustes: ["ver", "editar"],
  },
  editor: {
    inicio: ["ver"], codigos: ["ver", "crear", "editar", "borrar"], campanas: ["ver", "crear", "editar"], escaneos: ["ver"], consultas: ["ver", "editar"],
  },
  lector: { inicio: ["ver"], codigos: ["ver"], campanas: ["ver"], escaneos: ["ver"], consultas: ["ver"] },
};

export function puede(rol: Rol, modulo: Modulo, accion: Accion): boolean {
  return MATRIZ[rol][modulo]?.includes(accion) ?? false;
}

export function modulosVisibles(rol: Rol): Modulo[] {
  return (Object.keys(MATRIZ[rol]) as Modulo[]).filter((m) => puede(rol, m, "ver"));
}
