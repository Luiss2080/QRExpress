"use client";

import { useEffect, useRef, useState } from "react";

/** Número que cuenta hasta su valor al entrar en pantalla. */
export function Contador({ valor, sufijo = "" }: { valor: number; sufijo?: string }) {
  const [n, setN] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (quieto) return setN(valor);
      const t0 = performance.now();
      const paso = (t: number) => {
        const p = Math.min(1, (t - t0) / 1200);
        setN(Math.round(valor * (1 - (1 - p) ** 3)));
        if (p < 1) requestAnimationFrame(paso);
      };
      requestAnimationFrame(paso);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [valor]);
  return <span ref={ref}>{n.toLocaleString("es-BO")}{sufijo}</span>;
}
