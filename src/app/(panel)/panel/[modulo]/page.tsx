import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { MODULOS_UI } from "@/components/panel/modulos/config";
import { ModuloPagina } from "@/components/panel/modulos/ModuloPagina";
import { puede } from "@/lib/permisos";
import { sesionActual } from "@/server/sesion";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ modulo: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const ui = MODULOS_UI[(await params).modulo];
  return { title: ui ? `${ui.titulo} ${ui.resalte}` : "Panel" };
}

export default async function PaginaModulo({ params }: Props) {
  const { modulo } = await params;
  const ui = MODULOS_UI[modulo];
  if (!ui) notFound();
  const s = await sesionActual();
  if (!s) redirect("/login");
  if (!puede(s.rol, ui.modulo, "ver")) redirect("/panel");
  return <ModuloPagina modulo={modulo} rol={s.rol} />;
}
