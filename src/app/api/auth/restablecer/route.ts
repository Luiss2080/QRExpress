import { NextResponse } from "next/server";
import { restablecer } from "@/server/auth";

export async function POST(req: Request) {
  const c = (await req.json().catch(() => null)) as { token?: string; clave?: string } | null;
  if (!c?.token || !c?.clave) return NextResponse.json({ error: "Faltan datos." }, { status: 400 });
  const r = await restablecer(c.token, c.clave);
  return NextResponse.json(r.ok ? { ok: true } : { error: r.error }, { status: r.ok ? 200 : 400 });
}
