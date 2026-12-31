// Comprueba que la base propia tenga todas las tablas y datos demo coherentes. Sale con código 1 si algo falla.
import { abrir } from './lib-db.mjs';

const pool = await abrir();
const esperadas = ['usuarios', 'recuperaciones', 'ajustes', 'campanas', 'codigos', 'escaneos', 'planes', 'pagos', 'consultas'];
const [[{ bd }]] = await pool.query('SELECT DATABASE() AS bd');
let fallos = 0;
const revisar = (ok, texto) => { console.log(`${ok ? 'OK ' : 'ERR'} ${texto}`); if (!ok) fallos++; };

revisar(bd === 'qrexpress', `base conectada: ${bd}`);
for (const t of esperadas) {
  const [[{ n }]] = await pool.query(`SELECT COUNT(*) AS n FROM \`${t}\``).catch(() => [[{ n: -1 }]]);
  revisar(n >= 0, `tabla ${t}${n >= 0 ? ` (${n} filas)` : ' no existe'}`);
  if (['usuarios', 'campanas', 'codigos', 'escaneos', 'planes', 'pagos', 'consultas', 'ajustes'].includes(t)) revisar(n > 0, `${t} tiene datos demo`);
}
const [[huerf]] = await pool.query('SELECT COUNT(*) AS n FROM escaneos e LEFT JOIN codigos c ON c.id=e.codigo_id WHERE c.id IS NULL');
revisar(huerf.n === 0, 'ningún escaneo huérfano');
const [[sinHash]] = await pool.query("SELECT COUNT(*) AS n FROM usuarios WHERE clave_hash NOT LIKE 'scrypt$%'");
revisar(sinHash.n === 0, 'todas las claves guardadas con hash');
const [[nopagos]] = await pool.query("SELECT COUNT(*) AS n FROM pagos WHERE metodo NOT LIKE '%simulad%'");
revisar(nopagos.n === 0, 'todos los pagos marcados como simulados');
await pool.end();
process.exit(fallos ? 1 : 0);
