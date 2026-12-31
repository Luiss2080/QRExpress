# Calidad frente a hagamostech.com: cabecera, pie, chat y widgets

Referencia leída completa: `Layout/{Header,Footer,MegaMenuServicios,MenuCuenta,MenuPanel,PanelDesplegable}.jsx` y `Widgets/ChatWhatsApp.jsx` de HagamosTech, capturado a 1440 y 390 px.

| Pieza | HagamosTech | QRExpress antes | Qué faltaba → estado |
|---|---|---|---|
| Menús de la barra | 7 menús con panel, subrayado animado y flecha hacia su botón | 1 megamenú y 5 enlaces planos | Paneles Códigos, Producto y Ayuda, subrayado y flecha → hecho |
| Panel | Columnas con icono, conteo, líneas de color, brillo, entrada escalonada, franja inferior con acción | Rejilla de 5 opciones | `PanelDesplegable` + `PanelMenu` con conteo y franja → hecho |
| Tarjeta lateral | Tarjeta destacada y datos de contacto | Ninguna | QR real «Escanéame» (Producto) y contacto real (Ayuda) → hecho |
| Cuenta | Icono de usuario con panel propio | Botón «Ingresar» suelto | `MenuCuenta` con salida a Cuadri → hecho |
| Barra al bajar | Se encoge y se desenfoca | Solo se desenfocaba | Altura 64 → 56 px → hecho |
| Botón principal | Brillo que cruza al pasar | Sin brillo | Brillo e icono que gira → hecho |
| Menú móvil | Pantalla completa, secciones plegables, fondo bloqueado | Lista simple bajo la barra | `MenuMovil` a pantalla completa, bloqueo de fondo, Escape → hecho |
| Teclado | Escape devuelve el foco al botón; cierra al cambiar de ruta | Solo Escape | Foco devuelto y cierre por ruta → hecho |
| Pie: línea y fondo | Línea animada, rejilla, entrada una sola vez | Borde plano | Línea fucsia/menta, columnas con entrada → hecho |
| Pie: contacto | Teléfono en negrita, copiar correo, estado de atención | Estado de atención | Copiar número de WhatsApp con aviso → hecho |
| Pie: legales | Privacidad, Términos, Cookies, volver arriba | Créditos y volver arriba | Páginas `/privacidad` y `/terminos` → hecho (sin banner de cookies: el sitio no usa cookies de seguimiento) |
| Chat: apertura | Botón con onda, etiqueta al pasar el mouse | Botón fijo | Onda, flotación y aviso descartable → hecho |
| Chat: flujo | Opciones guiadas con icono, «escribiendo…», borrador «así llega» | Sugerencias de texto y respuesta inmediata | Cinco temas con icono, indicador de escritura, memoria en la sesión, «Charla nueva» → hecho |
| Paso a WhatsApp | Mensaje armado y editable | Enlace fijo | Ventana propia con 4 opciones y borrador; el chat arma el mensaje con las últimas preguntas → hecho |
| Accesibilidad | Escape, clic afuera | Solo Escape | Foco atrapado y devuelto, clic afuera, movimiento reducido (sin demora de escritura) → hecho |

## Pieza propia del rubro
**«¿Se leerá mi QR?»**: Cuadri mide el enlace del cliente con el mismo generador del sitio (versión, módulos) y dice el lado mínimo impreso para leerlo a 1 m. El tamaño es una estimación (módulo de 1,5 mm más zona de silencio), no una garantía. HagamosTech no tiene nada equivalente. Además, el QR «Escanéame» del pie y del panel Producto es un código real del sitio.

## No comprobado
- Prueba en un celular físico; solo se revisó en un viewport de 390 px.
- Lectores de pantalla reales; se cuidaron roles, nombres y `role="status"`.
