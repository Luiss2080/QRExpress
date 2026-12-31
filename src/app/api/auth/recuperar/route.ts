import { NextResponse } from "next/server";
import { crearRecuperacion } from "@/server/auth";

/**
 * Pide un enlace de recuperación. La respuesta es la misma exista o no el correo.
 * Sin servicio de correo configurado, en desarrollo el enlace se devuelve en la respuesta
 * y en producción solo se registra en el servidor.
 */
export async function POST(req: Request) {
  const c = (await req.json().catch(() => null)) as { email?: string } | null;
  const email = c?.email?.trim() ?? "";
  if (!/^\S+@\S+\.\S+$/.test(email)) return NextResponse.json({ error: "Escribe un correo válido." }, { status: 400 });
  const token = await crearRecuperacion(email);
  const origen = new URL(req.url).origin;
  const enlace = token ? `${origen}/restablecer/${token}` : null;
  if (enlace && process.env.NODE_ENV === "production") console.info(`[recuperación] enlace generado para ${email}`);
  return NextResponse.json({
    ok: true,
    mensaje: "Si el correo está registrado, recibirás un enlace que vale una hora y una sola vez.",
    ...(enlace && process.env.NODE_ENV !== "production" ? { enlaceDesarrollo: enlace } : {}),
  });
}
