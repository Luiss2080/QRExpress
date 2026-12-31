import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Mascota } from "@/components/marca/Mascota";
import { LogoRed } from "@/components/ui/Redes";

export function Cierre({ whatsapp }: { whatsapp: string }) {
  return (
    <section className="relative isolate overflow-hidden fondo-fucsia px-4 py-16 text-center sm:px-6 sm:py-20">
      <span className="mx-auto flex size-28 animate-flotar items-center justify-center rounded-3xl bg-grafito shadow-xl shadow-black/40"><Mascota className="size-20" /></span>
      <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-extrabold sm:text-5xl">
        Tu primer código <span className="text-menta">en un minuto</span>
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">Pruébalo gratis o cuéntanos por WhatsApp qué necesitas y lo armamos contigo.</p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href={`https://wa.me/${whatsapp}?text=${encodeURIComponent("Hola QRExpress, quiero información.")}`} target="_blank" rel="noopener noreferrer" className="inline-flex h-14 items-center gap-2.5 rounded-full bg-[#25D366] px-8 text-lg font-extrabold text-grafito transition hover:-translate-y-1">
          <LogoRed id="whatsapp" className="size-6" /> Escribir por WhatsApp
        </a>
        <Link href="/#generador" className="inline-flex h-14 items-center gap-2 rounded-full bg-grafito px-8 text-lg font-extrabold transition hover:-translate-y-1 hover:bg-grafito-2">
          Crear mi código <ArrowRight className="size-5" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
