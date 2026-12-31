import Image from "next/image";
import { ExternalLink } from "lucide-react";
import { FOTOS } from "@/data/fotos";
import { Mascota } from "@/components/marca/Mascota";
import { Seccion } from "../Seccion";

/** Fotos libres con crédito alternadas con una ilustración propia (Cuadri). */
export function Ciudad() {
  const [a, b] = FOTOS;
  return (
    <Seccion id="ciudad" fondo="fondo-menta" oscuro={false} etiqueta="Hecho en Santa Cruz" titulo="Tus códigos, en los lugares que" resalte="la gente recorre" texto="Del Casco Viejo a los parques: un QR bien puesto convierte un paseo en información útil.">
      <div className="grid gap-5 lg:grid-cols-3">
        {[a, null, b].map((f, i) =>
          f ? (
            <figure key={f.id} style={{ animationDelay: `${i * 90}ms` }} className="group animate-aparecer flex flex-col overflow-hidden rounded-3xl bg-white text-center text-grafito shadow-xl transition hover:-translate-y-1">
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image src={f.archivo} alt={f.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" className="object-cover transition duration-700 group-hover:scale-105" />
              </div>
              <figcaption className="flex flex-1 flex-col items-center gap-2 p-5">
                <h3 className="text-xl font-extrabold">{f.titulo}</h3>
                <p className="text-pretty text-grafito/80">{f.texto}</p>
                <p className="mt-auto pt-2 text-xs text-grafito/70">
                  Foto: {f.autor} ·{" "}
                  <a href={f.licenciaUrl} target="_blank" rel="noopener noreferrer" className="font-bold underline">{f.licencia}</a> ·{" "}
                  <a href={f.fuente} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-bold underline">Wikimedia Commons <ExternalLink className="size-3" aria-hidden="true" /></a>
                </p>
              </figcaption>
            </figure>
          ) : (
            <div key="cuadri" style={{ animationDelay: "90ms" }} className="animate-aparecer flex flex-col items-center justify-center gap-4 rounded-3xl bg-linear-to-br from-fucsia to-fucsia-hondo p-8 text-center text-white shadow-xl">
              <Mascota className="size-40 animate-flotar" />
              <h3 className="text-2xl font-extrabold">Cuadri los vigila por ti</h3>
              <p className="text-pretty text-white/90">Si un código se pausa o deja de escanearse, te lo cuenta en el panel.</p>
            </div>
          ),
        )}
      </div>
    </Seccion>
  );
}
