import mysql, { type Pool, type RowDataPacket, type ResultSetHeader } from "mysql2/promise";

const globalPool = globalThis as unknown as { __qrPool?: Pool };

function crearPool(): Pool {
  return mysql.createPool({
    host: process.env.DB_HOST ?? "127.0.0.1",
    port: Number(process.env.DB_PORT ?? 3306),
    database: process.env.DB_NAME ?? "qrexpress",
    user: process.env.DB_USER ?? "qrexpress",
    password: process.env.DB_PASS ?? "",
    connectionLimit: Number(process.env.DB_POOL ?? 3),
    dateStrings: true,
    charset: "utf8mb4",
  });
}

export const pool: Pool = (globalPool.__qrPool ??= crearPool());

const espera = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Consulta con reintento cuando MySQL responde «Too many connections». */
export async function consultar<T = RowDataPacket>(sql: string, params: unknown[] = []): Promise<T[]> {
  for (let intento = 1; ; intento++) {
    try {
      const [filas] = await pool.query(sql, params);
      return filas as T[];
    } catch (e) {
      if ((e as { code?: string }).code !== "ER_CON_COUNT_ERROR" || intento >= 5) throw e;
      await espera(600 * intento);
    }
  }
}

export async function ejecutar(sql: string, params: unknown[] = []): Promise<ResultSetHeader> {
  for (let intento = 1; ; intento++) {
    try {
      const [res] = await pool.query(sql, params);
      return res as ResultSetHeader;
    } catch (e) {
      if ((e as { code?: string }).code !== "ER_CON_COUNT_ERROR" || intento >= 5) throw e;
      await espera(600 * intento);
    }
  }
}

export async function uno<T = RowDataPacket>(sql: string, params: unknown[] = []): Promise<T | null> {
  return (await consultar<T>(sql, params))[0] ?? null;
}
