import Image from "next/image";
import Link from "next/link";
import { ExternalLink, MapPinned, ScanLine } from "lucide-react";
import { FOTOS } from "@/data/fotos";
import { Mascota } from "@/components/marca/Mascota";
import { Seccion } from "../Seccion";

/** Fotos libres con crédito alternadas con una ilustración propia (Cuadri). */
export function Ciudad() {
  const [a, b, c, d] = FOTOS;
  return (
    <Seccion icono={MapPinned} malla="izquierda" id="ciudad" fondo="fondo-menta" oscuro={false} etiqueta="Hecho en Santa Cruz" titulo="Tus códigos, en los lugares que" resalte="la gente recorre" texto="Del Casco Viejo a los parques: un QR bien puesto convierte un paseo en información útil.">
      <div className="grid gap-5 lg:grid-cols-3">
        {[a, null, c, null, b, d].map((f, i) =>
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
                  {f.nota ? ` · ${f.nota}` : ""}
                </p>
              </figcaption>
            </figure>
          ) : (
            <div key={`ilu-${i}`} style={{ animationDelay: `${i * 90}ms` }} className={`animate-aparecer flex flex-col items-center justify-center gap-4 rounded-3xl bg-linear-to-br p-8 text-center shadow-xl ${i === 1 ? "from-fucsia to-fucsia-hondo text-white" : "from-grafito to-grafito-2 text-white"}`}>
              {i === 1 ? <Mascota className="size-40 animate-flotar" /> : <ScanLine className="size-24 animate-flotar text-menta" aria-hidden="true" />}
              <h3 className="text-2xl font-extrabold">{i === 1 ? "Cuadri los vigila por ti" : "Un cartel, mil consultas"}</h3>
              <p className="text-pretty text-white/90">{i === 1 ? "Si un código se pausa o deja de escanearse, te lo cuenta en el panel." : "Imprímelo una vez: cambia el destino cuando quieras y mira cuánta gente lo escanea."}</p>
            </div>
          ),
        )}
      </div>
      <p className="mt-8 text-center text-sm text-grafito/80">
        Todas las fotos son de Wikimedia Commons con licencia libre. <Link href="/creditos" className="font-bold underline">Ver los créditos</Link>
      </p>
    </Seccion>
  );
}
