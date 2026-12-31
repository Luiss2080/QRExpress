import { uno } from "./db";
import type { ConteoClave } from "@/components/panel/navegacion";

/** Contadores del menú lateral en una sola consulta. */
export async function leerConteos(): Promise<Record<ConteoClave, number>> {
  const f = await uno<Record<ConteoClave, number>>(
    `SELECT
       (SELECT COUNT(*) FROM codigos WHERE estado = 'activo') AS codigos,
       (SELECT COUNT(*) FROM campanas WHERE estado = 'activa') AS campanas,
       (SELECT COUNT(*) FROM consultas WHERE estado = 'nueva') AS consultas,
       (SELECT COUNT(*) FROM usuarios) AS usuarios,
       (SELECT COUNT(*) FROM pagos WHERE estado = 'pendiente') AS pagos`,
  );
  return f ?? { codigos: 0, campanas: 0, consultas: 0, usuarios: 0, pagos: 0 };
}
