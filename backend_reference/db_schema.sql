-- Create Database
CREATE DATABASE IF NOT EXISTS knowbike_db;
USE knowbike_db;

-- Bikes Table
CREATE TABLE IF NOT EXISTS bikes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    brand VARCHAR(100) NOT NULL,
    price VARCHAR(50),
    image_url VARCHAR(500),
    type VARCHAR(50), -- Cruiser, Sports, etc.
    engine_cc VARCHAR(50),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Specifications Table (One-to-One with Bikes for normalization)
CREATE TABLE IF NOT EXISTS specifications (
    bike_id INT,
    mileage VARCHAR(50),
    max_power VARCHAR(50),
    weight VARCHAR(50),
    FOREIGN KEY (bike_id) REFERENCES bikes(id) ON DELETE CASCADE
);

-- Seed Data
INSERT INTO bikes (name, brand, price, image_url, type, engine_cc) VALUES 
('Royal Enfield Classic 350', 'Royal Enfield', '₹ 1.93 Lakh', 'https://image2url.com/r2/default/images/1768582735106-b573a97b-313a-4720-8101-bf4916ca038b.jpg', 'Cruiser', '349 cc'),
('Yamaha MT 15 V2', 'Yamaha', '₹ 1.68 Lakh', '...', 'Street', '155 cc'),
('TVS Raider 125', 'TVS', '₹ 95,219', '...', 'Commuter', '124.8 cc');

INSERT INTO specifications (bike_id, mileage, max_power, weight) VALUES
(1, '41.55 kmpl', '20.2 bhp', '195 kg'),
(2, '56.87 kmpl', '18.1 bhp', '139 kg'),
(3, '56.7 kmpl', '11.2 bhp', '123 kg');
