"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import QRCode from "qrcode";

type Props = { slug: string; nombre: string; colorModulo: string; colorFondo: string };
const descargar = (href: string, nombre: string) => {
  const a = document.createElement("a");
  a.href = href;
  a.download = nombre;
  a.click();
};

/** El QR del código en su ficha, con descarga en PNG y SVG. Apunta al enlace corto /q/<slug>. */
export function QrFicha({ slug, nombre, colorModulo, colorFondo }: Props) {
  const [png, setPng] = useState("");
  const [svg, setSvg] = useState("");
  const [enlace, setEnlace] = useState("");

  useEffect(() => {
    const url = `${window.location.origin}/q/${slug}`;
    const color = { dark: colorModulo, light: colorFondo };
    let vivo = true;
    Promise.all([QRCode.toDataURL(url, { width: 640, margin: 2, color, errorCorrectionLevel: "M" }), QRCode.toString(url, { type: "svg", margin: 2, color })]).then(([p, s]) => {
      if (!vivo) return;
      setPng(p);
      setSvg(s);
      setEnlace(url);
    });
    return () => { vivo = false; };
  }, [slug, colorModulo, colorFondo]);

  const archivo = nombre.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || slug;
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-grafito/10 bg-grafito/4 p-4 text-center">
      <div className="size-44 overflow-hidden rounded-2xl bg-white p-1 shadow-md ring-1 ring-grafito/10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {png ? <img src={png} alt={`Código QR de ${nombre}`} className="size-full" /> : <div className="size-full animate-pulso rounded-xl bg-grafito/10" />}
      </div>
      <p className="max-w-full truncate text-xs font-bold text-grafito/75" title={enlace}>{enlace || "Generando…"}</p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" disabled={!png} onClick={() => descargar(png, `${archivo}.png`)} className="flex h-10 items-center gap-2 rounded-xl bg-fucsia px-4 text-sm font-extrabold text-white hover:bg-fucsia-hondo disabled:opacity-50"><Download className="size-4" aria-hidden="true" /> PNG</button>
        <button type="button" disabled={!svg} onClick={() => descargar(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`, `${archivo}.svg`)} className="flex h-10 items-center gap-2 rounded-xl bg-grafito px-4 text-sm font-extrabold text-white hover:bg-menta-hondo disabled:opacity-50"><Download className="size-4" aria-hidden="true" /> SVG</button>
      </div>
    </div>
  );
}
