import type { Metadata } from "next";
import Link from "next/link";
import { CuentaLayout } from "@/components/cuenta/CuentaLayout";
import { FormularioRestablecer } from "@/components/cuenta/FormularioRestablecer";
import { tokenVigente } from "@/server/auth";

export const metadata: Metadata = { title: "Clave nueva" };
export const dynamic = "force-dynamic";

export default async function Restablecer({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const vigente = await tokenVigente(token);
  return (
    <CuentaLayout titulo={vigente ? "Elige tu clave nueva" : "Enlace no válido"} texto={vigente ? "Este enlace sirve una sola vez." : "Venció o ya se usó."}>
      {vigente ? (
        <FormularioRestablecer token={token} />
      ) : (
        <Link href="/recuperar" className="flex h-13 items-center justify-center rounded-xl bg-fucsia font-extrabold text-white hover:bg-fucsia-hondo">Pedir un enlace nuevo</Link>
      )}
    </CuentaLayout>
  );
}
