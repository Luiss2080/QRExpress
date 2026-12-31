# Comparación con las referencias

Una pieza cuenta como hecha solo si el archivo de referencia fue leído. «Leído» = abierto en esta etapa (F4–F7).
Las piezas de F1–F3 las cerró una etapa anterior; aquí se vuelve a contrastar la estructura de cabecera y pie y se deja marcado lo no releído.

| Pieza | Referencia leída | Qué tiene QRExpress | Commit |
|---|---|---|---|
| Tabla con icono por columna, centrada | CrucePass `backend/panel/src/blocks.jsx` (Table) | `TablaModulo.tsx`, títulos con icono, celdas centradas, estado vacío con acción | c36d86d |
| Filtros, buscador y pestañas con conteo | CrucePass `blocks.jsx` (filtro) + `App.jsx` | `BarraFiltros.tsx` con selectores desde la base y conteo por pestaña | 8867d03 |
| Paginación | CrucePass `blocks.jsx` | `Paginacion.tsx` completa, centrada, con elipsis y total | d424faa |
| Cifras y encabezado de módulo | CrucePass `App.jsx` | `Cifras.tsx`, `CabeceraPagina.tsx` (miga, icono, etiqueta, título resaltado, acciones) | 76dc53f |
| Páginas de módulo | CrucePass `pages/` (estructura) | ruta `[modulo]` + 6 configuraciones en `modulos/` | 76dc53f |
| Ajustes con cinco redes | Reglas B2 (sin archivo propio) | `FormularioAjustes.tsx` + API con validación | 00b45dc |
| Armazón de modal en dos columnas | LaBoutique `pages/Gestion/components/ModalGestion.jsx`, `components/PanelLateralModal.jsx` | `Modal.tsx`: panel de color + cabecera con icono + pie centrado | cd44704 |
| Modal de ver | LaBoutique `Clientes/components/DetalleClienteModal.jsx` | `ModalVer.tsx` + `fichas.ts` (sin repetir datos entre columnas) y QR con PNG/SVG | 6174602 |
| Modal de crear/editar | LaBoutique `ModalClienteForm` (estructura vista en ModalGestion) | `ModalFormulario.tsx` con errores por campo | 00cd201 |
| Confirmación propia | LaBoutique `components/Modales/ModalConfirmacion` (reexportado en `Gestion/components/ModalConfirmacion.jsx`) | `ModalConfirmacion.tsx`, sin `window.confirm` | 3a6e0f5 |
| Escape solo el de encima y foco atrapado | LaBoutique `ModalGestion.jsx` (Escape) | `pila.ts` (pila de modales) | cd44704 |
| Cabecera con mega menú | HagamosTech `Layout/Header.jsx`, `MegaMenuServicios.jsx` | `web/Header.tsx` con mega menú y cierre diferido (hecho en F1; estructura contrastada ahora) | commits de F1 |
| Pie en columnas con iconos | HagamosTech `Layout/Footer.jsx` | `web/Footer.tsx`, títulos centrados con icono, 4 columnas en XL | commits de F1 |
| Login de dos zonas, hero, secciones | FULIEB `CuentaLayout.astro` | hechos en F1–F2; **no releídos en esta etapa** | — |
| Fotos libres con crédito | Reglas C | `Ciudad.tsx` + `data/fotos.ts` (CC BY-SA 4.0, Wikimedia Commons) | 1b803b0 |

## Lo que se superó
Código con QR descargable (PNG/SVG) dentro de su ficha y enlace corto `/q/<slug>` que registra escaneos reales; los modales encadenan Ver → Borrar con la confirmación encima.

## No hecho o no comprobado
- Menos de 4 fotos: dos descartadas por mostrar marcas o por ser poco útiles; la API de Commons limitó las consultas.
- Login/hero/pie de F1–F2 no se releyeron contra FULIEB en esta etapa.
