// Pruebas de rutas de la API del panel con los tres roles. Uso: npm run api:probar (con el servidor en BASE_URL).
// Las cuentas salen de las variables DEV_* del .env.local; no se imprimen.
const base = process.env.BASE_URL ?? "http://localhost:3000";
let fallos = 0;
let total = 0;

async function entrar(rol) {
  const R = rol.toUpperCase();
  const r = await fetch(`${base}/api/auth/login`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: process.env[`DEV_${R}_EMAIL`], clave: process.env[`DEV_${R}_PASS`] }) });
  if (!r.ok) throw new Error(`No se pudo iniciar sesión como ${rol} (${r.status}).`);
  const cookie = r.headers.getSetCookie().map((c) => c.split(";")[0]).join("; ");
  return (metodo, ruta, cuerpo) => fetch(`${base}/api${ruta}`, { method: metodo, headers: { "Content-Type": "application/json", cookie }, body: cuerpo ? JSON.stringify(cuerpo) : undefined });
}
function esperar(nombre, real, esperado) {
  total++;
  const ok = real === esperado;
  if (!ok) fallos++;
  console.log(`${ok ? "OK " : "MAL"} ${nombre}: ${real}${ok ? "" : ` (se esperaba ${esperado})`}`);
}

const sin = await fetch(`${base}/api/panel/codigos`);
esperar("sin sesión → listar códigos", sin.status, 401);

const lector = await entrar("lector");
esperar("lector lista códigos", (await lector("GET", "/panel/codigos")).status, 200);
esperar("lector no crea códigos", (await lector("POST", "/panel/codigos", { nombre: "x" })).status, 403);
esperar("lector no borra códigos", (await lector("DELETE", "/panel/codigos/1")).status, 403);
esperar("lector no ve usuarios", (await lector("GET", "/panel/usuarios")).status, 403);
esperar("lector no ve pagos", (await lector("GET", "/panel/pagos")).status, 403);
esperar("lector no ve ajustes", (await lector("GET", "/panel/ajustes")).status, 403);

const editor = await entrar("editor");
const nuevo = await editor("POST", "/panel/codigos", { nombre: "Prueba de API", tipo: "url", destino: "https://example.org/prueba" });
esperar("editor crea un código", nuevo.status, 201);
const { id } = await nuevo.json();
esperar("editor valida campos vacíos", (await editor("POST", "/panel/codigos", { nombre: "" })).status, 422);
esperar("editor edita su código", (await editor("PUT", `/panel/codigos/${id}`, { estado: "pausado" })).status, 200);
esperar("editor lee el código", (await editor("GET", `/panel/codigos/${id}`)).status, 200);
esperar("editor borra su código", (await editor("DELETE", `/panel/codigos/${id}`)).status, 200);
esperar("el código borrado ya no existe", (await editor("GET", `/panel/codigos/${id}`)).status, 404);
esperar("editor no borra campañas", (await editor("DELETE", "/panel/campanas/1")).status, 403);
esperar("editor no ve usuarios", (await editor("GET", "/panel/usuarios")).status, 403);
esperar("escaneos son solo lectura", (await editor("POST", "/panel/escaneos", {})).status, 403);

const admin = await entrar("admin");
esperar("admin lista usuarios", (await admin("GET", "/panel/usuarios")).status, 200);
esperar("módulo desconocido", (await admin("GET", "/panel/nada")).status, 404);
const lista = await (await admin("GET", "/panel/codigos?tab=activo&porPagina=3")).json();
esperar("paginación respeta porPagina", lista.filas.length, 3);
esperar("pestañas traen conteos", typeof lista.conteos.todos, "number");
esperar("ajustes rechaza un enlace sin https", (await admin("PUT", "/panel/ajustes", { red_x: "x.com/qrexpress" })).status, 422);
const ajustes = await (await admin("GET", "/panel/ajustes")).json();
esperar("admin guarda ajustes válidos", (await admin("PUT", "/panel/ajustes", { nombre_negocio: ajustes.nombre_negocio, red_x: ajustes.red_x })).status, 200);
const yo = await (await admin("GET", "/panel/usuarios?q=Administraci")).json();
esperar("admin no puede borrarse a sí mismo", (await admin("DELETE", `/panel/usuarios/${yo.filas[0].id}`)).status, 409);

console.log(`\n${total - fallos}/${total} pruebas correctas.`);
process.exit(fallos ? 1 : 0);
