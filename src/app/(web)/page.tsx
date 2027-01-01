import { leerAjustes } from "@/server/ajustes";
import { Casos } from "@/components/web/secciones/Casos";
import { Ciudad } from "@/components/web/secciones/Ciudad";
import { Cierre } from "@/components/web/secciones/Cierre";
import { Cinta } from "@/components/web/secciones/Cinta";
import { Dinamico } from "@/components/web/secciones/Dinamico";
import { Hero } from "@/components/web/secciones/Hero";
import { Pasos } from "@/components/web/secciones/Pasos";
import { Planes } from "@/components/web/secciones/Planes";
import { Preguntas } from "@/components/web/secciones/Preguntas";
import { Taller } from "@/components/web/secciones/Taller";
import { Tipos } from "@/components/web/secciones/Tipos";

export const dynamic = "force-dynamic";

export default async function Inicio() {
  const a = await leerAjustes();
  return (
    <>
      <Hero />
      <Cinta />
      <Tipos />
      <Taller />
      <Dinamico />
      <Pasos />
      <Casos />
      <Ciudad />
      <Planes />
      <Preguntas />
      <Cierre whatsapp={a.whatsapp_numero || "59175522261"} />
    </>
  );
}
