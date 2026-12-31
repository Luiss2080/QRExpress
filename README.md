<div align="center">
  <img src="docs/assets/logo.svg" width="96" alt="Logo de QRExpress" />
  <h1>QRExpress</h1>
  <p><b>Códigos QR que cambias sin reimprimir, con estadísticas de escaneos por campaña.</b></p>
  <p>Next.js 16 · React 19 · TypeScript · Tailwind 4 · MySQL propia (<code>qrexpress</code>)</p>
  <p>
    <a href="#-inicio-rápido">Inicio rápido</a> ·
    <a href="#-qué-incluye">Qué incluye</a> ·
    <a href="#-pruebas">Pruebas</a> ·
    <a href="#-seguridad">Seguridad</a> ·
    <a href="#-lo-que-todavía-no-existe">Limitaciones</a>
  </p>
</div>

## 🎬 Vista rápida

| Portada con el generador | Acceso con Cuadri, la mascota |
|---|---|
| <img src="docs/screenshots/portada.png" alt="Portada de QRExpress con título, cifras y el generador de códigos QR" width="480" /> | <img src="docs/screenshots/login.png" alt="Pantalla de acceso en dos zonas: escena con ventajas y redes, y tarjeta con acceso rápido por rol" width="480" /> |

| Generador (se crea en el navegador) | Panel: resumen del mes | Panel: códigos |
|---|---|---|
| <img src="docs/screenshots/generador.png" alt="Generador con tipos, colores, medidor de legibilidad y descarga PNG" width="320" /> | <img src="docs/screenshots/dashboard.png" alt="Panel con cifras, escaneos por día y sistema del celular" width="320" /> | <img src="docs/screenshots/codigos.png" alt="Módulo de códigos con filtros, pestañas con conteo y tabla" width="320" /> |

## ✨ Qué incluye

- **Web pública:** generador gratis (enlace, WhatsApp, wifi, correo, texto) con medidor de legibilidad y descarga PNG; QR dinámicos; casos de uso por rol; planes; preguntas; manual (`/ayuda`); créditos de fotos (`/creditos`).
- **Panel:** Inicio, Códigos, Campañas, Escaneos, Consultas, Pagos simulados, Usuarios y Ajustes. Cada módulo con cifras, filtros, pestañas con conteo, tabla, paginación y modales de ver, crear, editar y borrar con confirmación propia.
- **QR dinámico:** cada código apunta a `/q/<slug>`, registra el escaneo (dispositivo y sistema) y redirige al destino vigente; el papel impreso no cambia.
- **Acceso:** pantalla completa en dos zonas, mascota que reacciona al escribir, ver clave, recuperación de clave y acceso rápido por rol (solo desarrollo).
- **Redes:** TikTok, WhatsApp, Instagram, Facebook y X, desde Ajustes; una red sin enlace no se muestra.
- **Base de datos propia:** MySQL `qrexpress` con 9 tablas (`usuarios`, `recuperaciones`, `ajustes`, `campanas`, `codigos`, `escaneos`, `planes`, `pagos`, `consultas`).
- **Fotos:** cuatro de Wikimedia Commons con licencia libre y crédito visible, alternadas con ilustraciones propias (`src/data/fotos.ts`).

## 🚀 Inicio rápido

```bash
git clone https://github.com/Luiss2080/QRExpress.git
cd QRExpress
npm ci
# .env.local con DB_*, SESSION_SECRET y, solo en desarrollo, NEXT_PUBLIC_DEV_QUICK y DEV_*
npm run db:demo      # crea las tablas y carga datos de demostración
npm run dev          # http://localhost:3000
```

Otros comandos: `npm run build`, `npm run start`, `npm run lint`, `npm test`, `npm run typecheck`, `npm run db:verificar` y `npm run api:probar` (con el servidor en marcha y `BASE_URL`).

<details>
<summary>Estructura de carpetas</summary>

```text
src/app/            rutas: (web), (cuenta), (panel), api, q
src/components/     web, cuenta, panel, ui, marca
src/server/         base de datos, sesión, permisos, recursos del panel
src/lib/            lógica pura (QR, legibilidad, contenido) con sus pruebas
db/migraciones/     esquema SQL
scripts/            migrar, datos de demostración, verificar y probar la API
docs/               manual, comparación con las referencias, capturas, SDD
legacy_vanilla_js/  versión histórica en JS puro; no se compila ni se despliega
```

</details>

## 🧪 Pruebas

```bash
npm test            # 49 pruebas en 10 archivos (vitest)
npm run api:probar  # 23 comprobaciones de rutas con los tres roles
```

Cubren la lógica de `src/lib/` y `src/server/` y las rutas de la API con administrador, editor y lector. El CI (`.github/workflows/ci.yml`) corre lint, pruebas y build.

## 🔒 Seguridad

- Sesión firmada con `SESSION_SECRET`; claves con hash; permisos por rol comprobados en cada ruta de la API.
- Las cuentas de acceso rápido solo existen en desarrollo y salen de variables de entorno (`DEV_*`).
- Recuperación de clave sin SMTP: en desarrollo el enlace se muestra en pantalla; en producción haría falta un servicio de correo.
- Los cobros del panel son **simulados**: no se mueve dinero real.

## 🚧 Lo que todavía no existe

- Envío real de correos y pasarela de pago real.
- Escáner por webcam y generación masiva por CSV.
- Modo oscuro con interruptor.
- `legacy_vanilla_js/` es histórico y no está verificado.

## 📄 Licencia

No hay archivo `LICENSE` en la raíz: sin licencia definida, todos los derechos reservados por defecto. Solo `legacy_vanilla_js/` incluye su propia licencia MIT, que cubre únicamente ese directorio.

<div align="center">
  <sub>Hecho por Luiss2080 · Santa Cruz de la Sierra, Bolivia</sub>
</div>
