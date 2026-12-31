# Comparación con las referencias

Una pieza cuenta como hecha solo si el archivo de referencia fue leído completo.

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
| Cabecera con mega menú | HagamosTech `Layout/Header.jsx` (524 líneas), `Layout/MegaMenuServicios.jsx` (73), leídos completos | `web/Header.tsx`: mega menú con cierre diferido y Escape; faltaba la franja inferior con texto y acción, ya añadida | 90c0f1f |
| Pie en columnas con iconos | HagamosTech `Layout/Footer.jsx` (286), leído completo | `web/Footer.tsx`: campo «Necesito…» a WhatsApp con mascota, 4 columnas con icono, estado «Atendiendo ahora», redes; faltaban volver arriba y enlaces legales/créditos, añadidos | e3fd363, 64c4999, af6a816 |
| Widgets (chat WhatsApp) | HagamosTech `Widgets/ChatWhatsApp.jsx` (leídas 120 de 207 líneas) | mascota con chat a la izquierda y WhatsApp a la derecha; **no comparado entero** | — |
| Login de dos zonas | FULIEB `layouts/CuentaLayout.astro`, `pages/login.astro`, `cuenta/{AccesoRapido,CampoClave,FormularioLogin,Pestanas.astro,UliIngreso,BotonEnvio,FormularioRecuperar,FormularioRestablecer,useEnvio}`, `ui/Redes.tsx` (el archivo `pie/Redes.astro` no existe; las redes están en `ui/Redes.tsx`), todos completos | `cuenta/CuentaLayout.tsx` y compañía. Faltaba: mosaico que cubra la escena, mascota que reacciona (ojos cerrados con la clave, duda con error), formas flotantes tras la tarjeta | 7179227, ea477b3, b993c3a, 15bde94 |
| Hero y secciones de la portada | Reglas A1 a A5 revisadas en capturas a 1440 y 390 (no se leyó el `Portada.astro` de FULIEB: **hero no comparado con su archivo**) | Corregidos: resalte ilegible sobre fucsia, botones de planes desalineados, hueco en el manual | a5e8a00, 53c6ee7, 3ca0dfe |
| Fotos libres con crédito | Reglas C | 4 fotos de Wikimedia Commons (CC BY / CC BY-SA) alternadas con 2 ilustraciones y página `/creditos` | 9b47a2c, d536af6, 7c5799a, 0da18b7, 818fcea |

## Lo que se superó
Código con QR descargable (PNG/SVG) dentro de su ficha y enlace corto `/q/<slug>` que registra escaneos reales; los modales encadenan Ver → Borrar con la confirmación encima.

## No hecho o no comprobado
- Hero de la portada no comparado con el archivo de FULIEB; `Widgets/ChatWhatsApp.jsx` leído en parte.
- Fotos: se descartó una por mostrar una marca; Commons no ofrece búsqueda por licencia sin pausas, se hicieron pocas consultas.
- Capturas del README a 1440 px; en celular solo se revisaron tramos, no se regeneraron.
