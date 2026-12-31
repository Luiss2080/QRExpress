import { NextResponse } from "next/server";
import { iniciarSesion } from "@/server/auth";
import { abrirSesion } from "@/server/sesion";

export async function POST(req: Request) {
  const c = (await req.json().catch(() => null)) as { email?: string; clave?: string } | null;
  if (!c?.email || !c?.clave) return NextResponse.json({ error: "Escribe tu correo y tu clave." }, { status: 400 });
  const r = await iniciarSesion(c.email, c.clave, req.headers.get("x-forwarded-for") ?? "local");
  if (!r.ok) return NextResponse.json({ error: r.error }, { status: r.estado });
  await abrirSesion(r.datos);
  return NextResponse.json({ ok: true, rol: r.datos.rol });
}
