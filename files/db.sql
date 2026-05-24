CREATE DATABASE IF NOT EXISTS bicitaxis_db;
USE bicitaxis_db;

CREATE TABLE IF NOT EXISTS bicitaxis (
    id INT AUTO_INCREMENT PRIMARY KEY,
    numero_unidad VARCHAR(20) NOT NULL UNIQUE,
    codigo_operador VARCHAR(20) NOT NULL,
    nombre_chofer VARCHAR(100) DEFAULT 'Sin asignar',
    zona_patrullaje VARCHAR(50) NOT NULL,
    estado VARCHAR(20) DEFAULT 'Activo'
);

INSERT INTO bicitaxis (numero_unidad, codigo_operador, nombre_chofer, zona_patrullaje, estado) VALUES
('BC-TLAL-01', 'OP-2026-01', 'Juan Carlos Pérez', 'Tenayuca', 'Activo'),
('BC-TLAL-02', 'OP-2026-02', 'María Elena Gómez', 'Los Reyes Ixtacala', 'Alerta'),
('BC-TLAL-03', 'OP-2026-03', 'Luis Alberto Rodríguez', 'Tlalnepantla Centro', 'En Taller'),
('BC-TLAL-04', 'OP-2026-04', 'Ricardo Mendieta', 'Valle Ceylán', 'Activo'),
('BC-TLAL-05', 'OP-2026-05', 'Sofía Hernández', 'San Javier', 'Inactivo');