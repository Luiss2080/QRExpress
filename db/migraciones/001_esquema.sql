-- Esquema propio de QRExpress (base `qrexpress`). Idempotente.
CREATE TABLE IF NOT EXISTS usuarios (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  email VARCHAR(160) NOT NULL UNIQUE,
  clave_hash VARCHAR(255) NOT NULL,
  rol ENUM('admin','editor','lector') NOT NULL DEFAULT 'lector',
  estado ENUM('activo','suspendido') NOT NULL DEFAULT 'activo',
  ciudad VARCHAR(80) NOT NULL DEFAULT 'Santa Cruz de la Sierra',
  telefono VARCHAR(30) NULL,
  ultimo_acceso DATETIME NULL,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS recuperaciones (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT UNSIGNED NOT NULL,
  token_hash CHAR(64) NOT NULL UNIQUE,
  expira DATETIME NOT NULL,
  usado_en DATETIME NULL,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS ajustes (
  clave VARCHAR(60) PRIMARY KEY,
  valor VARCHAR(500) NOT NULL DEFAULT ''
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS campanas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  descripcion VARCHAR(300) NOT NULL DEFAULT '',
  rubro ENUM('gastronomia','comercio','eventos','educacion','salud','turismo') NOT NULL DEFAULT 'comercio',
  estado ENUM('activa','pausada','finalizada') NOT NULL DEFAULT 'activa',
  inicio DATE NOT NULL,
  fin DATE NULL,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS codigos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(20) NOT NULL UNIQUE,
  nombre VARCHAR(120) NOT NULL,
  tipo ENUM('url','whatsapp','wifi','correo','ubicacion','texto','menu') NOT NULL DEFAULT 'url',
  destino VARCHAR(500) NOT NULL,
  campana_id INT UNSIGNED NULL,
  color_modulo CHAR(7) NOT NULL DEFAULT '#16181d',
  color_fondo CHAR(7) NOT NULL DEFAULT '#ffffff',
  dinamico TINYINT(1) NOT NULL DEFAULT 1,
  estado ENUM('activo','pausado','archivado') NOT NULL DEFAULT 'activo',
  propietario_id INT UNSIGNED NULL,
  creado DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (campana_id) REFERENCES campanas(id) ON DELETE SET NULL,
  FOREIGN KEY (propietario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  INDEX (estado), INDEX (tipo)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS escaneos (
  id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  codigo_id INT UNSIGNED NOT NULL,
  fecha DATETIME NOT NULL,
  dispositivo ENUM('celular','tablet','computadora') NOT NULL DEFAULT 'celular',
  sistema ENUM('Android','iOS','Windows','macOS','Otro') NOT NULL DEFAULT 'Android',
  ciudad VARCHAR(80) NOT NULL DEFAULT 'Santa Cruz de la Sierra',
  FOREIGN KEY (codigo_id) REFERENCES codigos(id) ON DELETE CASCADE,
  INDEX (fecha), INDEX (codigo_id, fecha)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS planes (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(60) NOT NULL UNIQUE,
  precio_bs DECIMAL(10,2) NOT NULL DEFAULT 0,
  codigos_max INT UNSIGNED NOT NULL,
  escaneos_max INT UNSIGNED NOT NULL,
  detalle VARCHAR(300) NOT NULL DEFAULT ''
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS pagos (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  usuario_id INT UNSIGNED NULL,
  plan_id INT UNSIGNED NULL,
  monto_bs DECIMAL(10,2) NOT NULL,
  metodo ENUM('qr_simulado','tarjeta_simulada','transferencia_simulada') NOT NULL DEFAULT 'qr_simulado',
  estado ENUM('aprobado','pendiente','rechazado') NOT NULL DEFAULT 'aprobado',
  fecha DATETIME NOT NULL,
  FOREIGN KEY (usuario_id) REFERENCES usuarios(id) ON DELETE SET NULL,
  FOREIGN KEY (plan_id) REFERENCES planes(id) ON DELETE SET NULL,
  INDEX (fecha)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS consultas (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(120) NOT NULL,
  contacto VARCHAR(160) NOT NULL,
  mensaje VARCHAR(600) NOT NULL,
  origen ENUM('chat','formulario','whatsapp') NOT NULL DEFAULT 'chat',
  estado ENUM('nueva','en_curso','resuelta') NOT NULL DEFAULT 'nueva',
  fecha DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  INDEX (estado)
) ENGINE=InnoDB;
