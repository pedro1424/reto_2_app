CREATE DATABASE IF NOT EXISTS hidrolarez
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE hidrolarez;

CREATE TABLE IF NOT EXISTS clientes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nombre VARCHAR(100) NOT NULL,
  correo VARCHAR(120) NOT NULL,
  telefono VARCHAR(20) NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  UNIQUE INDEX uq_clientes_correo (correo)
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS contactos (
  id INT AUTO_INCREMENT PRIMARY KEY,
  cliente_id INT NOT NULL,
  mensaje TEXT NOT NULL,
  creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_contactos_fecha (creado_en),
  CONSTRAINT fk_contactos_cliente FOREIGN KEY (cliente_id)
    REFERENCES clientes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE USER IF NOT EXISTS 'hidro_user'@'localhost' IDENTIFIED BY 'larez.27';
GRANT SELECT, INSERT, UPDATE ON hidrolarez.* TO 'hidro_user'@'localhost';
FLUSH PRIVILEGES;