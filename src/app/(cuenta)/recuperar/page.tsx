import type { Metadata } from "next";
import { CuentaLayout } from "@/components/cuenta/CuentaLayout";
import { FormularioRecuperar } from "@/components/cuenta/FormularioRecuperar";

export const metadata: Metadata = { title: "Recuperar clave" };

export default function Recuperar() {
  return (
    <CuentaLayout titulo="Recupera tu clave" texto="Escribe tu correo y te damos un enlace de un solo uso." pestana="recuperar">
      <FormularioRecuperar />
    </CuentaLayout>
  );
}
