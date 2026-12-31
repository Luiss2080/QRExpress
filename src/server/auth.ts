import { hashearClave, hashToken, nuevoToken, verificarClave } from "@/lib/clave.mjs";
import type { Rol } from "@/lib/permisos";
import { ejecutar, uno } from "./db";
import type { Sesion } from "./sesion";

type Fila = { id: number; nombre: string; email: string; clave_hash: string; rol: Rol; estado: "activo" | "suspendido" };

const intentos = new Map<string, { n: number; hasta: number }>();
const MAX_INTENTOS = 5;
const BLOQUEO_MS = 15 * 60 * 1000;

function bloqueado(llave: string): boolean {
  const r = intentos.get(llave);
  return !!r && r.n >= MAX_INTENTOS && r.hasta > Date.now();
}
function fallo(llave: string) {
  const r = intentos.get(llave);
  intentos.set(llave, { n: (r && r.hasta > Date.now() ? r.n : 0) + 1, hasta: Date.now() + BLOQUEO_MS });
}

export type ResultadoLogin = { ok: true; datos: Omit<Sesion, "exp"> } | { ok: false; error: string; estado: number };

export async function iniciarSesion(email: string, clave: string, ip: string): Promise<ResultadoLogin> {
  const llave = `${email.toLowerCase()}|${ip}`;
  if (bloqueado(llave)) return { ok: false, estado: 429, error: "Demasiados intentos. Espera 15 minutos o recupera tu clave." };
  const u = await uno<Fila>("SELECT id, nombre, email, clave_hash, rol, estado FROM usuarios WHERE email = ?", [email.trim().toLowerCase()]);
  if (!u || !verificarClave(clave, u.clave_hash)) {
    fallo(llave);
    return { ok: false, estado: 401, error: "Correo o clave incorrectos." };
  }
  if (u.estado !== "activo") return { ok: false, estado: 403, error: "Tu cuenta está suspendida. Habla con el administrador." };
  intentos.delete(llave);
  await ejecutar("UPDATE usuarios SET ultimo_acceso = NOW() WHERE id = ?", [u.id]);
  return { ok: true, datos: { uid: u.id, nombre: u.nombre, email: u.email, rol: u.rol } };
}

/** Acceso rápido por rol: solo desarrollo, con las cuentas de las variables de entorno. */
export async function accesoRapido(rol: Rol): Promise<ResultadoLogin> {
  if (process.env.NODE_ENV === "production") return { ok: false, estado: 404, error: "No disponible." };
  const email = process.env[`DEV_${rol.toUpperCase()}_EMAIL`];
  const pass = process.env[`DEV_${rol.toUpperCase()}_PASS`];
  if (!email || !pass) return { ok: false, estado: 404, error: "Ese acceso no está configurado." };
  return iniciarSesion(email, pass, "dev");
}

export function claveValida(clave: string): string | null {
  if (clave.length < 8) return "La clave debe tener al menos 8 caracteres.";
  if (!/[A-Za-z]/.test(clave) || !/\d/.test(clave)) return "La clave debe mezclar letras y números.";
  return null;
}

const HORA_MS = 60 * 60 * 1000;

/** Crea un token de un solo uso (solo se guarda su hash). Devuelve el token en claro o null si el correo no existe. */
export async function crearRecuperacion(email: string): Promise<string | null> {
  const u = await uno<{ id: number }>("SELECT id FROM usuarios WHERE email = ? AND estado = 'activo'", [email.trim().toLowerCase()]);
  if (!u) return null;
  await ejecutar("UPDATE recuperaciones SET usado_en = NOW() WHERE usuario_id = ? AND usado_en IS NULL", [u.id]);
  const { token, hash } = nuevoToken();
  await ejecutar("INSERT INTO recuperaciones (usuario_id, token_hash, expira) VALUES (?,?,?)", [
    u.id,
    hash,
    new Date(Date.now() + HORA_MS).toISOString().slice(0, 19).replace("T", " "),
  ]);
  return token;
}

export async function tokenVigente(token: string): Promise<boolean> {
  const r = await uno("SELECT id FROM recuperaciones WHERE token_hash = ? AND usado_en IS NULL AND expira > UTC_TIMESTAMP()", [hashToken(token)]);
  return !!r;
}

export async function restablecer(token: string, clave: string): Promise<{ ok: boolean; error?: string }> {
  const malaClave = claveValida(clave);
  if (malaClave) return { ok: false, error: malaClave };
  // Marcar usado primero: si dos solicitudes llegan a la vez, solo una afecta una fila.
  const marca = await ejecutar("UPDATE recuperaciones SET usado_en = NOW() WHERE token_hash = ? AND usado_en IS NULL AND expira > UTC_TIMESTAMP()", [hashToken(token)]);
  if (marca.affectedRows !== 1) return { ok: false, error: "El enlace venció o ya se usó. Pide uno nuevo." };
  const fila = await uno<{ usuario_id: number }>("SELECT usuario_id FROM recuperaciones WHERE token_hash = ?", [hashToken(token)]);
  await ejecutar("UPDATE usuarios SET clave_hash = ? WHERE id = ?", [hashearClave(clave), fila!.usuario_id]);
  return { ok: true };
}
