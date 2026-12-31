import { NextResponse } from "next/server";
import { guardia } from "@/server/guardia";
import { crear, listar } from "@/server/recursos";

type Ctx = { params: Promise<{ modulo: string }> };

export async function GET(req: Request, { params }: Ctx) {
  const g = await guardia((await params).modulo, "ver");
  if (!g.ok) return g.respuesta;
  const u = new URL(req.url).searchParams;
  const filtros: Record<string, string> = {};
  for (const k of Object.keys(g.recurso.filtros)) if (u.get(k)) filtros[k] = u.get(k)!;
  const datos = await listar(g.recurso, { q: u.get("q") ?? "", tab: u.get("tab") ?? "todos", pagina: Number(u.get("pagina") ?? 1), porPagina: Number(u.get("porPagina") ?? 10), filtros });
  return NextResponse.json(datos);
}

export async function POST(req: Request, { params }: Ctx) {
  const g = await guardia((await params).modulo, "crear");
  if (!g.ok) return g.respuesta;
  const cuerpo = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!cuerpo) return NextResponse.json({ error: "Cuerpo no válido." }, { status: 400 });
  const r = await crear(g.recurso, cuerpo, g.sesion.uid);
  return r.ok ? NextResponse.json({ ok: true, id: r.id }, { status: 201 }) : NextResponse.json({ error: r.error, errores: r.errores }, { status: r.estado });
}
