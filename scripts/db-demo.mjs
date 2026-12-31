// Datos de demostración de Santa Cruz de la Sierra. Vacía y vuelve a llenar la base propia `qrexpress`.
// Los pagos son simulados y así quedan marcados en el método. Uso: npm run db:demo
import { hashearClave } from '../src/lib/clave.mjs';
import { abrir } from './lib-db.mjs';

let semilla = 20261231;
const azar = () => ((semilla = (semilla * 1664525 + 1013904223) % 4294967296) / 4294967296);
const elegir = (lista) => lista[Math.floor(azar() * lista.length)];
const ponderado = (pares) => {
  let r = azar() * pares.reduce((s, [, p]) => s + p, 0);
  for (const [v, p] of pares) if ((r -= p) <= 0) return v;
  return pares[0][0];
};
const dia = (atras, hora = 12, min = 0) => {
  const f = new Date(Date.now() - atras * 86400000);
  f.setHours(hora, min, 0, 0);
  return f.toISOString().slice(0, 19).replace('T', ' ');
};
const soloFecha = (atras) => dia(atras).slice(0, 10);

const planes = [
  ['Libre', 0, 5, 1000, 'Cinco códigos dinámicos y mil escaneos al mes para empezar.'],
  ['Negocio', 79, 50, 25000, 'Cincuenta códigos, campañas y estadísticas por ciudad y dispositivo.'],
  ['Cadena', 249, 500, 250000, 'Códigos casi ilimitados, varios usuarios y exportación de datos.'],
];

const personas = [
  ['Luis Rocha Vargas', 'admin'], ['Daniela Roca Parada', 'editor'], ['Marcelo Súarez Egüez', 'editor'],
  ['Andrea Justiniano', 'lector'], ['Jhonny Mamani Quispe', 'lector'], ['Carolina Banegas', 'editor'],
  ['Rodrigo Chávez Antelo', 'lector'], ['Paola Hurtado Cuéllar', 'lector'], ['Gustavo Arteaga', 'editor'],
  ['Fabiola Salvatierra', 'lector'], ['Henry Cuéllar Mendoza', 'lector'], ['Mariela Supayabe', 'lector'],
];

const campanas = [
  ['Menú del mediodía Equipetrol', 'Cartas y menús de almuerzo en restaurantes del anillo Equipetrol.', 'gastronomia'],
  ['Feria Exposición Santa Cruz', 'Puntos de información y entradas para visitantes de la feria.', 'eventos'],
  ['Catálogo de temporada', 'Catálogos de ropa y calzado en locales del Casco Viejo.', 'comercio'],
  ['Ruta del Casco Viejo', 'Fichas históricas en la plaza 24 de Septiembre y calles vecinas.', 'turismo'],
  ['Matrícula abierta 2027', 'Inscripciones y horarios de institutos técnicos.', 'educacion'],
  ['Consultorios del Plan Tres Mil', 'Citas por WhatsApp y horarios de atención de consultorios.', 'salud'],
  ['Mercado Los Pozos', 'Puestos con pedido por WhatsApp y pago por QR.', 'comercio'],
  ['Carnaval cruceño', 'Programa de comparsas y puntos de venta autorizados.', 'eventos'],
];

const tipos = ['url', 'whatsapp', 'wifi', 'correo', 'ubicacion', 'texto', 'menu'];
const paresColor = [['#16181d', '#ffffff'], ['#d4147a', '#ffffff'], ['#0b6e4f', '#f2fff9'], ['#3b1d4a', '#ffffff'], ['#16181d', '#c9f5df'], ['#a3166a', '#fff7fb']];
const zonas = ['Equipetrol', 'Plan Tres Mil', 'Casco Viejo', 'Urbarí', 'Los Pozos', 'Villa 1.º de Mayo', 'Las Palmas', 'Hamacas'];
const destinoDe = (tipo, n) => {
  const z = zonas[n % zonas.length].toLowerCase().replace(/[^a-z0-9]+/g, '-');
  if (tipo === 'whatsapp') return `https://wa.me/5917${String(1000000 + ((n * 7919) % 8999999))}?text=Hola%2C%20vi%20su%20c%C3%B3digo%20QR`;
  if (tipo === 'correo') return `mailto:contacto${n}@qrexpress.bo?subject=Consulta%20desde%20QR`;
  if (tipo === 'ubicacion') return `https://maps.google.com/?q=-17.78${n % 10},-63.18${(n * 3) % 10}`;
  if (tipo === 'wifi') return `WIFI:T:WPA;S:Salon-${z};P:clave${1000 + n};;`;
  if (tipo === 'texto') return `Atención de lunes a sábado de 08:30 a 19:00. Zona ${zonas[n % zonas.length]}.`;
  if (tipo === 'menu') return `https://carta.qrexpress.bo/${z}/${n}`;
  return `https://qrexpress.bo/p/${z}/${n}`;
};
const nombres = {
  url: 'Página de', whatsapp: 'Pedidos por WhatsApp', wifi: 'Wifi del local', correo: 'Contacto por correo',
  ubicacion: 'Cómo llegar a', texto: 'Horario de', menu: 'Carta digital',
};

const pool = await abrir();
const sql = (q, p) => pool.query(q, p);
await sql('SET FOREIGN_KEY_CHECKS=0');
for (const t of ['escaneos', 'pagos', 'consultas', 'recuperaciones', 'codigos', 'campanas', 'planes', 'usuarios', 'ajustes']) await sql(`TRUNCATE TABLE ${t}`);
await sql('SET FOREIGN_KEY_CHECKS=1');

for (const p of planes) await sql('INSERT INTO planes (nombre, precio_bs, codigos_max, escaneos_max, detalle) VALUES (?,?,?,?,?)', p);

// Cuentas de desarrollo: salen de variables de entorno, nunca del código.
const dev = [['admin', 'Administración QRExpress'], ['editor', 'Equipo editor'], ['lector', 'Consulta y reportes']]
  .map(([rol, nombre]) => [process.env[`DEV_${rol.toUpperCase()}_EMAIL`], process.env[`DEV_${rol.toUpperCase()}_PASS`], rol, nombre])
  .filter(([e, p]) => e && p);
for (const [email, pass, rol, nombre] of dev) {
  await sql('INSERT INTO usuarios (nombre,email,clave_hash,rol,ultimo_acceso,creado) VALUES (?,?,?,?,?,?)', [nombre, email, hashearClave(pass), rol, dia(0, 9), dia(120)]);
}
let n = 0;
for (const [nombre, rol] of personas) {
  n++;
  const email = nombre.normalize('NFD').replace(/[^\w ]/g, '').toLowerCase().split(' ').slice(0, 2).join('.') + '@qrexpress.bo';
  const estado = n % 11 === 0 ? 'suspendido' : 'activo';
  const tel = `7${String(2000000 + n * 83719).slice(0, 7)}`;
  await sql('INSERT INTO usuarios (nombre,email,clave_hash,rol,estado,telefono,ultimo_acceso,creado) VALUES (?,?,?,?,?,?,?,?)',
    [nombre, email, hashearClave(`demo-${n}-${Math.round(azar() * 1e9)}`), rol, estado, tel, dia(Math.floor(azar() * 20), 8 + (n % 9)), dia(60 + n * 9)]);
}
const [usuarios] = await sql('SELECT id FROM usuarios');

for (let i = 0; i < campanas.length; i++) {
  const [nombre, descripcion, rubro] = campanas[i];
  const estado = i === 7 ? 'finalizada' : i === 4 ? 'pausada' : 'activa';
  await sql('INSERT INTO campanas (nombre,descripcion,rubro,estado,inicio,fin) VALUES (?,?,?,?,?,?)',
    [nombre, descripcion, rubro, estado, soloFecha(150 - i * 15), estado === 'finalizada' ? soloFecha(20) : null]);
}

const total = 64;
const popularidad = [];
for (let i = 1; i <= total; i++) {
  const tipo = ponderado([['url', 4], ['whatsapp', 4], ['menu', 3], ['ubicacion', 2], ['wifi', 1.5], ['texto', 1], ['correo', 1]]);
  const [modulo, fondo] = paresColor[i % paresColor.length];
  const zona = zonas[i % zonas.length];
  const nombre = ['url', 'ubicacion', 'texto'].includes(tipo) ? `${nombres[tipo]} ${zona}` : `${nombres[tipo]} ${zona}`;
  const estado = i % 13 === 0 ? 'archivado' : i % 9 === 0 ? 'pausado' : 'activo';
  const slug = (i * 2654435761 % 4294967296).toString(36).slice(0, 6).padStart(6, 'q');
  const [r] = await sql(
    'INSERT INTO codigos (slug,nombre,tipo,destino,campana_id,color_modulo,color_fondo,dinamico,estado,propietario_id,creado) VALUES (?,?,?,?,?,?,?,?,?,?,?)',
    [slug, nombre, tipo, destinoDe(tipo, i), 1 + (i % campanas.length), modulo, fondo, tipo === 'wifi' || tipo === 'texto' ? 0 : 1, estado, usuarios[i % usuarios.length].id, dia(10 + i * 2)]);
  popularidad.push({ id: r.insertId, peso: 0.2 + azar() ** 2 * 3, activo: estado === 'activo', desde: 10 + i * 2 });
}

// Escaneos de los últimos 90 días con picos en fin de semana y almuerzo.
const lote = [];
for (let atras = 89; atras >= 0; atras--) {
  const finde = [0, 6].includes(new Date(Date.now() - atras * 86400000).getDay());
  for (const c of popularidad) {
    if (!c.activo || atras > c.desde) continue;
    const cuantos = Math.round(c.peso * (finde ? 3.2 : 2) * (0.5 + azar()) * (1 + (90 - atras) / 120));
    for (let k = 0; k < cuantos; k++) {
      const hora = ponderado([[8, 2], [11, 3], [12, 6], [13, 6], [14, 2], [18, 4], [19, 5], [20, 4], [21, 2]]);
      lote.push([c.id, dia(atras, hora, Math.floor(azar() * 60)),
        ponderado([['celular', 88], ['tablet', 4], ['computadora', 8]]),
        ponderado([['Android', 66], ['iOS', 26], ['Windows', 6], ['macOS', 1], ['Otro', 1]]),
        ponderado([['Santa Cruz de la Sierra', 78], ['Montero', 6], ['Warnes', 5], ['La Guardia', 4], ['Cotoca', 3], ['Camiri', 2], ['Cochabamba', 2]])]);
    }
  }
}
for (let i = 0; i < lote.length; i += 800) {
  await sql('INSERT INTO escaneos (codigo_id,fecha,dispositivo,sistema,ciudad) VALUES ?', [lote.slice(i, i + 800)]);
}

// Cobros simulados: ningún pago es real.
for (let i = 0; i < 36; i++) {
  const plan = ponderado([[2, 5], [3, 1], [1, 2]]);
  const monto = planes[plan - 1][1];
  await sql('INSERT INTO pagos (usuario_id,plan_id,monto_bs,metodo,estado,fecha) VALUES (?,?,?,?,?,?)',
    [usuarios[i % usuarios.length].id, plan, monto, ponderado([['qr_simulado', 6], ['tarjeta_simulada', 2], ['transferencia_simulada', 2]]),
      ponderado([['aprobado', 8], ['pendiente', 1.5], ['rechazado', 0.5]]), dia(Math.floor(azar() * 85), 9 + (i % 9))]);
}

const consultas = [
  ['Roxana Mendieta', 'roxana.mendieta@correo.bo', '¿Puedo cambiar el destino de un QR ya impreso en mis menús?', 'chat'],
  ['Pedro Antelo', '72100455', 'Necesito un QR para el wifi de mi hostal, ¿lo puedo imprimir en A5?', 'whatsapp'],
  ['Silvia Rojas', 'silvia@institutotecnico.bo', 'Queremos 30 códigos para una feria de matrícula.', 'formulario'],
  ['Carlos Flores', '77880012', '¿Cuánto cuesta el plan Negocio y cómo se paga?', 'chat'],
  ['Elena Vaca', 'elena.vaca@correo.bo', '¿Los códigos siguen funcionando si cancelo el plan?', 'chat'],
  ['Mauricio Ribera', '69043321', 'Quiero ver cuántas personas escanean por zona.', 'whatsapp'],
  ['Teresa Guzmán', 'teresa@consultorio.bo', '¿Se pueden poner dos colores en el código sin que falle?', 'formulario'],
  ['Álvaro Peña', 'alvaro.pena@correo.bo', 'Mi QR no se lee con el celular de mi cliente.', 'chat'],
  ['Natalia Soria', '70215566', '¿Pueden hacer un código para mi tienda del Mercado Los Pozos?', 'whatsapp'],
  ['Iván Camacho', 'ivan@feria.bo', 'Necesitamos reporte de escaneos por día de feria.', 'formulario'],
];
for (let i = 0; i < consultas.length; i++) {
  const [nombre, contacto, mensaje, origen] = consultas[i];
  await sql('INSERT INTO consultas (nombre,contacto,mensaje,origen,estado,fecha) VALUES (?,?,?,?,?,?)',
    [nombre, contacto, mensaje, origen, i < 4 ? 'nueva' : i < 7 ? 'en_curso' : 'resuelta', dia(i * 2, 10 + i)]);
}

// Redes: el enlace vacío oculta la red en la web y en el login.
const redes = { red_whatsapp: 'https://wa.me/59175522261', red_tiktok: 'https://www.tiktok.com/@qrexpress.bo', red_instagram: 'https://www.instagram.com/qrexpress.bo', red_facebook: 'https://www.facebook.com/qrexpress.bo', red_x: 'https://x.com/qrexpress_bo' };
const ajustes = { ...redes, nombre_negocio: 'QRExpress', whatsapp_numero: '59175522261', correo_contacto: 'hola@qrexpress.bo', direccion: 'Av. San Martín 250, Equipetrol, Santa Cruz de la Sierra', horario: 'Lunes a sábado, 08:30 a 19:00' };
for (const [k, v] of Object.entries(ajustes)) await sql('INSERT INTO ajustes (clave,valor) VALUES (?,?)', [k, v]);

console.log(`Demo lista: ${usuarios.length} usuarios, ${campanas.length} campañas, ${total} códigos, ${lote.length} escaneos.`);
await pool.end();
