import { NextResponse } from "next/server";
import { cerrarSesion } from "@/server/sesion";

export async function POST() {
  await cerrarSesion();
  return NextResponse.json({ ok: true });
}
