import { NextResponse } from "next/server";
import { validarAjustes } from "@/lib/ajustes-validar";
import { puede, type Accion } from "@/lib/permisos";
import { leerAjustes } from "@/server/ajustes";
import { ejecutar } from "@/server/db";
import { sesionActual } from "@/server/sesion";

async function permitido(accion: Accion) {
  const s = await sesionActual();
  if (!s) return NextResponse.json({ error: "Tu sesión venció. Ingresa de nuevo." }, { status: 401 });
  if (!puede(s.rol, "ajustes", accion)) return NextResponse.json({ error: "Tu rol no permite esta acción." }, { status: 403 });
  return null;
}

export async function GET() {
  const no = await permitido("ver");
  return no ?? NextResponse.json(await leerAjustes());
}

export async function PUT(req: Request) {
  const no = await permitido("editar");
  if (no) return no;
  const cuerpo = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!cuerpo) return NextResponse.json({ error: "Cuerpo no válido." }, { status: 400 });
  const v = validarAjustes(cuerpo);
  if (!v.ok) return NextResponse.json({ error: "Revisa los campos marcados.", errores: v.errores }, { status: 422 });
  for (const [clave, valor] of Object.entries(v.datos)) {
    await ejecutar("INSERT INTO ajustes (clave, valor) VALUES (?, ?) ON DUPLICATE KEY UPDATE valor = VALUES(valor)", [clave, valor]);
  }
  return NextResponse.json({ ok: true });
}
