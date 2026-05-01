-- ============================================================
--  Script SQL - Base de Datos: ventas_db
--  Tabla: distritos
--  Autor: Sistema CRUD Full-Stack MVC
-- ============================================================

CREATE DATABASE IF NOT EXISTS ventas_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE ventas_db;

DROP TABLE IF EXISTS distritos;

CREATE TABLE distritos (
  id_dis      INT          NOT NULL AUTO_INCREMENT,
  nom_dis     VARCHAR(100) NOT NULL,
  cod_postal  VARCHAR(10)  NOT NULL,
  PRIMARY KEY (id_dis)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- ============================================================
--  Datos de prueba (30 registros)
-- ============================================================
INSERT INTO distritos (nom_dis, cod_postal) VALUES
  ('Miraflores',        'LIM01'),
  ('San Isidro',        'LIM02'),
  ('Barranco',          'LIM03'),
  ('Surco',             'LIM04'),
  ('La Molina',         'LIM05'),
  ('San Borja',         'LIM06'),
  ('Jesús María',       'LIM07'),
  ('Lince',             'LIM08'),
  ('Magdalena del Mar', 'LIM09'),
  ('Pueblo Libre',      'LIM10'),
  ('Chorrillos',        'LIM11'),
  ('Villa María',       'LIM12'),
  ('San Miguel',        'LIM13'),
  ('Breña',             'LIM14'),
  ('Rímac',             'LIM15'),
  ('El Agustino',       'LIM16'),
  ('Santa Anita',       'LIM17'),
  ('Ate Vitarte',       'LIM18'),
  ('San Juan de Lurigancho', 'LIM19'),
  ('Comas',             'LIM20'),
  ('Independencia',     'LIM21'),
  ('Los Olivos',        'LIM22'),
  ('San Martín de Porres', 'LIM23'),
  ('Carabayllo',        'LIM24'),
  ('Puente Piedra',     'LIM25'),
  ('Ventanilla',        'CAL01'),
  ('Callao',            'CAL02'),
  ('Bellavista',        'CAL03'),
  ('La Perla',          'CAL04'),
  ('Carmen de la Legua','CAL05');
