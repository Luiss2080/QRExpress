import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Settings } from "lucide-react";
import { FormularioAjustes } from "@/components/panel/ajustes/FormularioAjustes";
import { CabeceraPagina } from "@/components/panel/CabeceraPagina";
import { puede } from "@/lib/permisos";
import { leerAjustes } from "@/server/ajustes";
import { sesionActual } from "@/server/sesion";

export const metadata: Metadata = { title: "Ajustes de la marca" };
export const dynamic = "force-dynamic";

export default async function Ajustes() {
  const s = await sesionActual();
  if (!s) redirect("/login");
  if (!puede(s.rol, "ajustes", "ver")) redirect("/panel");
  return (
    <>
      <CabeceraPagina grupo="Administración" titulo="Ajustes de la" resalte="marca" etiqueta="Datos públicos" icono={Settings}
        texto="Lo que escribas aquí aparece en la web, el login y el pie de página." />
      <FormularioAjustes inicial={await leerAjustes()} editable={puede(s.rol, "ajustes", "editar")} />
    </>
  );
}
