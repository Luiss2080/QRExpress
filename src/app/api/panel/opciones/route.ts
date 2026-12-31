import { NextResponse } from "next/server";
import { consultar } from "@/server/db";
import { sesionActual } from "@/server/sesion";

const CONSULTAS: Record<string, string> = {
  campanas: "SELECT id, nombre FROM campanas ORDER BY nombre",
  usuarios: "SELECT id, nombre FROM usuarios WHERE estado = 'activo' ORDER BY nombre",
  ciudades: "SELECT DISTINCT ciudad AS id, ciudad AS nombre FROM escaneos ORDER BY ciudad",
  planes: "SELECT id, CONCAT(nombre, ' · Bs ', precio_bs) AS nombre FROM planes ORDER BY precio_bs",
};

/** Listas para los selectores de los formularios. */
export async function GET(req: Request) {
  if (!(await sesionActual())) return NextResponse.json({ error: "Sin sesión." }, { status: 401 });
  const sql = CONSULTAS[new URL(req.url).searchParams.get("de") ?? ""];
  return sql ? NextResponse.json(await consultar(sql)) : NextResponse.json({ error: "Lista desconocida." }, { status: 404 });
}
