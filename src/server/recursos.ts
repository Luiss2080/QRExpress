import { consultar, ejecutar, uno } from "./db";
import { RECURSOS } from "./recursos-def";
import type { Recurso } from "./recursos-tipos";
import { validar } from "./validar";

export type Consulta = { q?: string; tab?: string; pagina?: number; porPagina?: number; filtros?: Record<string, string> };
export type Listado = {
  filas: Record<string, unknown>[];
  total: number;
  pagina: number;
  porPagina: number;
  conteos: Record<string, number>;
  cifras: Record<string, number>;
};

export const recursoDe = (nombre: string): Recurso | null => RECURSOS[nombre] ?? null;

function condiciones(r: Recurso, c: Consulta, conTab: boolean): { where: string; params: unknown[] } {
  const partes: string[] = [];
  const params: unknown[] = [];
  const q = c.q?.trim();
  if (q) {
    partes.push(`(${r.buscar.map((col) => `${col} LIKE ?`).join(" OR ")})`);
    r.buscar.forEach(() => params.push(`%${q}%`));
  }
  for (const [clave, columna] of Object.entries(r.filtros)) {
    const v = c.filtros?.[clave];
    if (v) {
      partes.push(`${columna} = ?`);
      params.push(v);
    }
  }
  if (conTab && r.tab && c.tab && c.tab !== "todos") {
    partes.push(`${r.tab} = ?`);
    params.push(c.tab);
  }
  return { where: partes.length ? `WHERE ${partes.join(" AND ")}` : "", params };
}

export async function listar(r: Recurso, c: Consulta): Promise<Listado> {
  const porPagina = Math.min(50, Math.max(1, c.porPagina ?? 10));
  const filtrado = condiciones(r, c, true);
  const base = condiciones(r, c, false);
  const [{ n }] = await consultar<{ n: number }>(`SELECT COUNT(*) AS n FROM ${r.from} ${filtrado.where}`, filtrado.params);
  const total = Number(n);
  const pagina = Math.min(Math.max(1, c.pagina ?? 1), Math.max(1, Math.ceil(total / porPagina)));
  const filas = await consultar<Record<string, unknown>>(
    `SELECT ${r.columnas} FROM ${r.from} ${filtrado.where} ORDER BY ${r.orden} LIMIT ? OFFSET ?`,
    [...filtrado.params, porPagina, (pagina - 1) * porPagina],
  );
  const conteos: Record<string, number> = {};
  if (r.tab) {
    const g = await consultar<{ valor: string; n: number }>(`SELECT ${r.tab} AS valor, COUNT(*) AS n FROM ${r.from} ${base.where} GROUP BY ${r.tab}`, base.params);
    for (const x of g) conteos[x.valor] = Number(x.n);
    conteos.todos = g.reduce((s, x) => s + Number(x.n), 0);
  }
  const f = (await uno<Record<string, number | null>>(r.cifras)) ?? {};
  const cifras = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, Number(v ?? 0)]));
  return { filas, total, pagina, porPagina, conteos, cifras };
}

export async function leer(r: Recurso, id: number) {
  return uno<Record<string, unknown>>(`SELECT ${r.columnas} FROM ${r.from} WHERE t.id = ?`, [id]);
}

export type Resultado = { ok: true; id: number } | { ok: false; estado: number; error: string; errores?: Record<string, string> };

async function guardar(r: Recurso, cuerpo: Record<string, unknown>, id: number | null, propietario: number): Promise<Resultado> {
  const v = validar(r.campos, cuerpo, id !== null);
  if (!v.ok) return { ok: false, estado: 422, error: "Revisa los campos marcados.", errores: v.errores };
  let datos = v.datos;
  try {
    if (r.antes) datos = await r.antes(datos, id);
  } catch (e) {
    return { ok: false, estado: 422, error: (e as Error).message };
  }
  if (id === null && r.modulo === "codigos") datos.propietario_id = propietario;
  const columnas = Object.keys(datos);
  try {
    if (id === null) {
      const res = await ejecutar(`INSERT INTO ${r.tabla} (${columnas.join(",")}) VALUES (${columnas.map(() => "?").join(",")})`, columnas.map((c) => datos[c]));
      return { ok: true, id: res.insertId };
    }
    if (columnas.length) await ejecutar(`UPDATE ${r.tabla} SET ${columnas.map((c) => `${c} = ?`).join(",")} WHERE id = ?`, [...columnas.map((c) => datos[c]), id]);
    return { ok: true, id };
  } catch (e) {
    if ((e as { code?: string }).code === "ER_DUP_ENTRY") return { ok: false, estado: 409, error: "Ya existe un registro con ese dato único (por ejemplo, el correo)." };
    throw e;
  }
}

export const crear = (r: Recurso, cuerpo: Record<string, unknown>, propietario: number) => guardar(r, cuerpo, null, propietario);
export const actualizar = (r: Recurso, id: number, cuerpo: Record<string, unknown>) => guardar(r, cuerpo, id, 0);

export async function borrar(r: Recurso, id: number, usuarioId: number): Promise<Resultado> {
  const motivo = r.noBorrar ? await r.noBorrar(id, usuarioId) : null;
  if (motivo) return { ok: false, estado: 409, error: motivo };
  const res = await ejecutar(`DELETE FROM ${r.tabla} WHERE id = ?`, [id]);
  return res.affectedRows ? { ok: true, id } : { ok: false, estado: 404, error: "El registro ya no existe." };
}
