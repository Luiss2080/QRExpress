"use client";

import { useEffect, useState } from "react";
import { Plus } from "lucide-react";
import { CabeceraPagina } from "../CabeceraPagina";
import { Cifras } from "../Cifras";
import { puede, type Rol } from "@/lib/permisos";
import { BarraFiltros } from "./BarraFiltros";
import { MODULOS_UI } from "./config";
import { GestorModales, type Peticion } from "./GestorModales";
import { Paginacion } from "./Paginacion";
import { TablaModulo } from "./TablaModulo";
import { CONSULTA_INICIAL, useListado, type Consulta } from "./useListado";

/** Pantalla estándar de un módulo: encabezado, cifras, filtros, pestañas, tabla y paginación. */
export function ModuloPagina({ modulo, rol }: { modulo: string; rol: Rol }) {
  const ui = MODULOS_UI[modulo];
  const [consulta, setConsulta] = useState<Consulta>(CONSULTA_INICIAL);
  const { datos, cargando, error, recargar } = useListado(modulo, consulta);
  const [peticion, setPeticion] = useState<Peticion>(null);
  const crear = puede(rol, ui.modulo, "crear");
  const puedeEditar = puede(rol, ui.modulo, "editar") && ui.campos.length > 0;
  const puedeBorrar = puede(rol, ui.modulo, "borrar");
  const cifras = ui.cifras(datos?.cifras ?? {});

  useEffect(() => {
    // El enlace «Nuevo código» del inicio abre el formulario al llegar.
    /* eslint-disable react-hooks/set-state-in-effect */
    if (crear && ui.nuevo && new URLSearchParams(window.location.search).get("nuevo") === "1") setPeticion({ tipo: "crear" });
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [crear, ui.nuevo]);

  return (
    <>
      <CabeceraPagina
        grupo={ui.grupo} titulo={ui.titulo} resalte={ui.resalte} etiqueta={ui.etiqueta} texto={ui.texto} icono={ui.icono}
        acciones={ui.nuevo && crear ? (
          <button type="button" onClick={() => setPeticion({ tipo: "crear" })} className="flex h-11 items-center gap-2 rounded-xl bg-fucsia px-4 text-sm font-extrabold text-white shadow-md shadow-fucsia/30 hover:bg-fucsia-hondo">
            <Plus className="size-4" aria-hidden="true" /> {ui.nuevo}
          </button>
        ) : undefined}
      />
      <Cifras items={cifras} />
      <section className="overflow-hidden rounded-2xl border border-grafito/10 bg-white text-grafito shadow-sm">
        <BarraFiltros ui={ui} consulta={consulta} conteos={datos?.conteos ?? {}} alCambiar={setConsulta} />
        {error ? (
          <div role="alert" className="flex flex-col items-center gap-3 px-6 py-12 text-center">
            <p className="font-bold text-fucsia-hondo">{error}</p>
            <button type="button" onClick={recargar} className="h-11 rounded-xl bg-grafito px-5 text-sm font-extrabold text-white hover:bg-fucsia">Reintentar</button>
          </div>
        ) : (
          <>
            <TablaModulo
              ui={ui} filas={datos?.filas ?? []} cargando={cargando}
              puedeEditar={puedeEditar} puedeBorrar={puedeBorrar}
              alVer={(fila) => setPeticion({ tipo: "ver", fila })} alEditar={(fila) => setPeticion({ tipo: "editar", fila })} alBorrar={(fila) => setPeticion({ tipo: "borrar", fila })}
              alLimpiar={() => setConsulta({ ...CONSULTA_INICIAL })}
            />
            {datos && datos.total > 0 && <Paginacion pagina={datos.pagina} total={datos.total} porPagina={datos.porPagina} alCambiar={(p) => setConsulta({ ...consulta, pagina: p })} />}
          </>
        )}
      </section>
      <GestorModales ui={ui} peticion={peticion} alCambiar={setPeticion} resumen={cifras} puedeEditar={puedeEditar} puedeBorrar={puedeBorrar} alActualizar={recargar} />
    </>
  );
}
