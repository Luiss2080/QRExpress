import { NextResponse } from "next/server";
import { guardia } from "@/server/guardia";
import { actualizar, borrar, leer } from "@/server/recursos";

type Ctx = { params: Promise<{ modulo: string; id: string }> };

export async function GET(_: Request, { params }: Ctx) {
  const { modulo, id } = await params;
  const g = await guardia(modulo, "ver");
  if (!g.ok) return g.respuesta;
  const fila = await leer(g.recurso, Number(id));
  return fila ? NextResponse.json(fila) : NextResponse.json({ error: "No existe." }, { status: 404 });
}

export async function PUT(req: Request, { params }: Ctx) {
  const { modulo, id } = await params;
  const g = await guardia(modulo, "editar");
  if (!g.ok) return g.respuesta;
  const cuerpo = (await req.json().catch(() => null)) as Record<string, unknown> | null;
  if (!cuerpo) return NextResponse.json({ error: "Cuerpo no válido." }, { status: 400 });
  const r = await actualizar(g.recurso, Number(id), cuerpo);
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: r.error, errores: r.errores }, { status: r.estado });
}

export async function DELETE(_: Request, { params }: Ctx) {
  const { modulo, id } = await params;
  const g = await guardia(modulo, "borrar");
  if (!g.ok) return g.respuesta;
  const r = await borrar(g.recurso, Number(id), g.sesion.uid);
  return r.ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: r.error }, { status: r.estado });
}
