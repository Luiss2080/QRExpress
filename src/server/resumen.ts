import { consultar, uno } from "./db";

export type Resumen = {
  escaneos30: number;
  escaneosPrev30: number;
  codigosActivos: number;
  campanasActivas: number;
  ingresos30: number;
  consultasNuevas: number;
  horaPico: number | null;
  serie: { dia: string; n: number }[];
  ciudades: { nombre: string; n: number }[];
  sistemas: { nombre: string; n: number }[];
  top: { id: number; nombre: string; tipo: string; n: number }[];
};

/** Cifras del inicio calculadas con SQL propio sobre escaneos, códigos y pagos. */
export async function leerResumen(): Promise<Resumen> {
  const f = (await uno<Record<string, number | null>>(
    `SELECT
       (SELECT COUNT(*) FROM escaneos WHERE fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY)) AS e30,
       (SELECT COUNT(*) FROM escaneos WHERE fecha < DATE_SUB(NOW(), INTERVAL 30 DAY) AND fecha >= DATE_SUB(NOW(), INTERVAL 60 DAY)) AS e60,
       (SELECT COUNT(*) FROM codigos WHERE estado = 'activo') AS ca,
       (SELECT COUNT(*) FROM campanas WHERE estado = 'activa') AS cm,
       (SELECT COALESCE(SUM(monto_bs),0) FROM pagos WHERE estado = 'aprobado' AND fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY)) AS ing,
       (SELECT COUNT(*) FROM consultas WHERE estado = 'nueva') AS cn,
       (SELECT HOUR(fecha) FROM escaneos WHERE fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY HOUR(fecha) ORDER BY COUNT(*) DESC LIMIT 1) AS hp`,
  ))!;
  const serie = await consultar<{ dia: string; n: number }>(
    `SELECT DATE_FORMAT(fecha, '%Y-%m-%d') AS dia, COUNT(*) AS n FROM escaneos WHERE fecha >= DATE_SUB(CURDATE(), INTERVAL 29 DAY) GROUP BY dia ORDER BY dia`,
  );
  const ciudades = await consultar<{ nombre: string; n: number }>(
    `SELECT ciudad AS nombre, COUNT(*) AS n FROM escaneos WHERE fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY ciudad ORDER BY n DESC LIMIT 5`,
  );
  const sistemas = await consultar<{ nombre: string; n: number }>(
    `SELECT sistema AS nombre, COUNT(*) AS n FROM escaneos WHERE fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY sistema ORDER BY n DESC`,
  );
  const top = await consultar<{ id: number; nombre: string; tipo: string; n: number }>(
    `SELECT c.id, c.nombre, c.tipo, COUNT(e.id) AS n FROM codigos c JOIN escaneos e ON e.codigo_id = c.id
     WHERE e.fecha >= DATE_SUB(NOW(), INTERVAL 30 DAY) GROUP BY c.id ORDER BY n DESC LIMIT 6`,
  );
  return {
    escaneos30: Number(f.e30), escaneosPrev30: Number(f.e60), codigosActivos: Number(f.ca), campanasActivas: Number(f.cm),
    ingresos30: Number(f.ing), consultasNuevas: Number(f.cn), horaPico: f.hp === null ? null : Number(f.hp),
    serie: serie.map((s) => ({ ...s, n: Number(s.n) })), ciudades: ciudades.map((s) => ({ ...s, n: Number(s.n) })),
    sistemas: sistemas.map((s) => ({ ...s, n: Number(s.n) })), top: top.map((s) => ({ ...s, n: Number(s.n) })),
  };
}

/** Variación porcentual con signo; si no hay base devuelve null en vez de dividir por cero. */
export function variacion(actual: number, previo: number): number | null {
  return previo > 0 ? Math.round(((actual - previo) / previo) * 100) : null;
}
