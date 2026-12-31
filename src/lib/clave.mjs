// Claves y tokens: scrypt con sal propia y comparación en tiempo constante. Sin dependencias.
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';

/** @param {string} clave */
export function hashearClave(clave) {
  const sal = randomBytes(16).toString('hex');
  const hash = scryptSync(clave, sal, 64).toString('hex');
  return `scrypt$${sal}$${hash}`;
}

/** @param {string} clave @param {string} guardada */
export function verificarClave(clave, guardada) {
  const [esquema, sal, hash] = guardada.split('$');
  if (esquema !== 'scrypt' || !sal || !hash) return false;
  const calculado = scryptSync(clave, sal, 64);
  const esperado = Buffer.from(hash, 'hex');
  return esperado.length === calculado.length && timingSafeEqual(calculado, esperado);
}

/** Token aleatorio para enviar al usuario; en la base solo se guarda su hash. */
export function nuevoToken() {
  const token = randomBytes(32).toString('base64url');
  return { token, hash: hashToken(token) };
}

/** @param {string} token */
export function hashToken(token) {
  return createHash('sha256').update(token).digest('hex');
}
