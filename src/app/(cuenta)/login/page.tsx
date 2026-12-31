import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AccesoRapido } from "@/components/cuenta/AccesoRapido";
import { CuentaLayout } from "@/components/cuenta/CuentaLayout";
import { FormularioLogin } from "@/components/cuenta/FormularioLogin";
import type { Rol } from "@/lib/permisos";
import { sesionActual } from "@/server/sesion";

export const metadata: Metadata = { title: "Ingresar" };
export const dynamic = "force-dynamic";

/** Los roles con acceso rápido salen de las variables de entorno y solo en desarrollo. */
function rolesRapidos(): Rol[] {
  if (process.env.NODE_ENV === "production") return [];
  return (["admin", "editor", "lector"] as Rol[]).filter((r) => process.env[`DEV_${r.toUpperCase()}_EMAIL`] && process.env[`DEV_${r.toUpperCase()}_PASS`]);
}

export default async function Login() {
  if (await sesionActual()) redirect("/panel");
  return (
    <CuentaLayout titulo="Entra a tu panel" texto="Gestiona tus códigos, campañas y escaneos." pestana="ingresar" antes={<AccesoRapido roles={rolesRapidos()} />}>
      <FormularioLogin />
    </CuentaLayout>
  );
}
