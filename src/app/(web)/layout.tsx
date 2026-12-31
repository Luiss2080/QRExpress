import { leerAjustes, redesVisibles } from "@/server/ajustes";
import { Footer } from "@/components/web/Footer";
import { Header } from "@/components/web/Header";
import { MascotaChat } from "@/components/web/MascotaChat";

export const dynamic = "force-dynamic";

export default async function WebLayout({ children }: { children: React.ReactNode }) {
  const a = await leerAjustes();
  const whatsapp = a.whatsapp_numero || "59175522261";
  const direccion = a.direccion || "Santa Cruz de la Sierra, Bolivia";
  const horario = a.horario || "Lunes a sábado, 08:30 a 19:00";
  return (
    <>
      <Header whatsapp={whatsapp} horario={horario} direccion={direccion} />
      <main className="flex-1">{children}</main>
      <Footer
        redes={redesVisibles(a)}
        whatsapp={whatsapp}
        direccion={direccion}
        horario={horario}
      />
      <MascotaChat whatsapp={whatsapp} />
    </>
  );
}
