CREATE DATABASE IF NOT EXISTS agricultura;
USE agricultura;

CREATE TABLE IF NOT EXISTS cultura_agricola (
  id INT AUTO_INCREMENT PRIMARY KEY,
  codigo_cultura VARCHAR(50) NOT NULL UNIQUE,
  nome_cultura VARCHAR(100) NOT NULL,
  ano_safra INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_codigo_cultura (codigo_cultura),
  INDEX idx_ano_safra (ano_safra)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO cultura_agricola (codigo_cultura, nome_cultura, ano_safra) VALUES
('SOJA-2024', 'Soja', 2024),
('MILHO-2024', 'Milho', 2024),
('TRIGO-2024', 'Trigo', 2024),
('CAFE-2024', 'Café', 2024),
('ARROZ-2025', 'Arroz', 2025);