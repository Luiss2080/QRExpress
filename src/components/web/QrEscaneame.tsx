"use client";

import { useEffect, useState } from "react";
import QRCode from "qrcode";

/** QR real del sitio, dibujado en el navegador: módulos grafito sobre blanco para que lea bien. */
export function QrEscaneame({ lado = 120, url }: { lado?: number; url?: string }) {
  const [svg, setSvg] = useState("");
  useEffect(() => {
    let vivo = true;
    QRCode.toString(url ?? window.location.origin, { type: "svg", margin: 1, color: { dark: "#16181d", light: "#ffffff" } }).then((s) => vivo && setSvg(s));
    return () => { vivo = false; };
  }, [url]);
  return (
    <span role="img" aria-label="Código QR que abre QRExpress" className="block rounded-2xl bg-white p-1.5 shadow-lg shadow-black/40 ring-2 ring-fucsia [&>svg]:size-full" style={{ width: lado, height: lado }} dangerouslySetInnerHTML={{ __html: svg }} />
  );
}
