// Aplica en orden los archivos de db/migraciones sobre la base propia `qrexpress`.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { abrir } from './lib-db.mjs';

const carpeta = path.resolve('db/migraciones');
const pool = await abrir();
for (const archivo of (await readdir(carpeta)).filter((f) => f.endsWith('.sql')).sort()) {
  await pool.query(await readFile(path.join(carpeta, archivo), 'utf8'));
  console.log(`Migración aplicada: ${archivo}`);
}
await pool.end();
