import { redirect } from "next/navigation";
import { PanelShell } from "@/components/panel/PanelShell";
import { leerConteos } from "@/server/conteos";
import { sesionActual } from "@/server/sesion";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const s = await sesionActual();
  if (!s) redirect("/login");
  return (
    <PanelShell usuario={{ nombre: s.nombre, email: s.email, rol: s.rol }} conteos={await leerConteos()}>
      {children}
    </PanelShell>
  );
}
