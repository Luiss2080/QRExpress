import { NextResponse } from "next/server";
import { leerAgente } from "@/lib/agente";
import { ejecutar, uno } from "@/server/db";

type Ctx = { params: Promise<{ slug: string }> };
const esc = (t: string) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);
const pagina = (titulo: string, texto: string, estado: number) =>
  new NextResponse(`<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title><body style="font-family:system-ui;background:#16181d;color:#f6f7f9;display:grid;place-items:center;min-height:100vh;margin:0;text-align:center;padding:24px"><main><h1 style="color:#ff4fa6">${esc(titulo)}</h1><p style="max-width:32rem;font-size:1.15rem;overflow-wrap:anywhere">${esc(texto)}</p></main></body></html>`, { status: estado, headers: { "content-type": "text/html; charset=utf-8" } });

/** Enlace corto de un código dinámico: registra el escaneo y lleva al destino vigente. */
export async function GET(req: Request, { params }: Ctx) {
  const { slug } = await params;
  const c = await uno<{ id: number; tipo: string; destino: string; estado: string }>("SELECT id, tipo, destino, estado FROM codigos WHERE slug = ?", [slug]);
  if (!c) return pagina("Código no encontrado", "Este código QR no existe o fue eliminado.", 404);
  if (c.estado !== "activo") return pagina("Código en pausa", "Quien lo publicó lo pausó por ahora. Vuelve a intentarlo más tarde.", 410);

  const { dispositivo, sistema } = leerAgente(req.headers.get("user-agent") ?? "");
  const ciudad = req.headers.get("x-vercel-ip-city");
  await ejecutar("INSERT INTO escaneos (codigo_id, fecha, dispositivo, sistema, ciudad) VALUES (?, NOW(), ?, ?, COALESCE(?, 'Santa Cruz de la Sierra'))", [c.id, dispositivo, sistema, ciudad ? decodeURIComponent(ciudad) : null]);

  const d = c.destino.trim();
  if (/^https?:\/\//i.test(d)) return NextResponse.redirect(d, 302);
  if (c.tipo === "whatsapp" && /^\d{8,15}$/.test(d)) return NextResponse.redirect(`https://wa.me/${d}`, 302);
  if (c.tipo === "correo" && /^\S+@\S+\.\S+$/.test(d)) return NextResponse.redirect(`mailto:${d}`, 302);
  if (c.tipo === "ubicacion") return NextResponse.redirect(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(d)}`, 302);
  return pagina(c.tipo === "wifi" ? "Datos de la red Wi-Fi" : "Mensaje del código", d, 200);
}
