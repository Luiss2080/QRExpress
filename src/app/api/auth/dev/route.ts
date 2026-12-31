import { NextResponse } from "next/server";
import { accesoRapido } from "@/server/auth";
import { abrirSesion } from "@/server/sesion";
import type { Rol } from "@/lib/permisos";

/** Acceso rápido por rol. Solo existe fuera de producción. */
export async function POST(req: Request) {
  const c = (await req.json().catch(() => null)) as { rol?: Rol } | null;
  if (!c?.rol || !["admin", "editor", "lector"].includes(c.rol)) return NextResponse.json({ error: "Rol no válido." }, { status: 400 });
  const r = await accesoRapido(c.rol);
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.estado });
  await abrirSesion(r.datos);
  return NextResponse.json({ ok: true });
}
