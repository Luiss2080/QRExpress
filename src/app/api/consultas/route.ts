import { NextResponse } from "next/server";
import { ejecutar } from "@/server/db";

const ultimos = new Map<string, number>();

/** Guarda una consulta enviada desde el chat o el formulario público. */
export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") ?? "local";
  const ahora = Date.now();
  if (ahora - (ultimos.get(ip) ?? 0) < 4000) {
    return NextResponse.json({ error: "Espera unos segundos antes de enviar otra consulta." }, { status: 429 });
  }
  const cuerpo = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  const nombre = String(cuerpo?.nombre ?? "").trim().slice(0, 120);
  const contacto = String(cuerpo?.contacto ?? "").trim().slice(0, 160);
  const mensaje = String(cuerpo?.mensaje ?? "").trim().slice(0, 600);
  const origen = cuerpo?.origen === "formulario" ? "formulario" : "chat";
  if (nombre.length < 2 || contacto.length < 6 || mensaje.length < 5) {
    return NextResponse.json({ error: "Completa tu nombre, un contacto y tu consulta." }, { status: 400 });
  }
  ultimos.set(ip, ahora);
  await ejecutar("INSERT INTO consultas (nombre, contacto, mensaje, origen) VALUES (?,?,?,?)", [nombre, contacto, mensaje, origen]);
  return NextResponse.json({ ok: true }, { status: 201 });
}
