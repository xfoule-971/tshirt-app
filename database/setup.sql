CREATE DATABASE IF NOT EXISTS tshirt_app
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
USE tshirt_app;

-- ADMINISTRATEUR
CREATE TABLE IF NOT EXISTS admin (
    id INT AUTO_INCREMENT PRIMARY KEY,
    identifiant VARCHAR(50) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL
);

-- ECOLES
CREATE TABLE IF NOT EXISTS ecoles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    actif BOOLEAN DEFAULT TRUE
);

-- CLIENTS
CREATE TABLE IF NOT EXISTS clients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    telephone VARCHAR(20) NOT NULL,
    pays VARCHAR(5) DEFAULT 'FR',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- PRODUITS
CREATE TABLE IF NOT EXISTS produits (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    prix_base DECIMAL(10,2),
    image VARCHAR(255),
    actif BOOLEAN DEFAULT TRUE
);

-- LOGOS (LIÉS AUX ECOLES)
CREATE TABLE IF NOT EXISTS logos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(100),
    image VARCHAR(255),
    ecole_id INT,
    actif BOOLEAN DEFAULT TRUE,
    FOREIGN KEY (ecole_id) REFERENCES ecoles(id)
);

-- TAILLES
CREATE TABLE tailles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nom VARCHAR(10),
    prix_supplement DECIMAL(10,2)
);

-- COMMANDES
CREATE TABLE commandes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    client_id INT,
    statut ENUM('en_attente','en_preparation','pret','livre') DEFAULT 'en_attente',
    total DECIMAL(10,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (client_id) REFERENCES clients(id)
);

-- ITEMS
CREATE TABLE commande_items (
    id INT AUTO_INCREMENT PRIMARY KEY,
    commande_id INT,
    produit_id INT,
    logo_id INT,
    taille_id INT,
    quantite INT,
    prix_unitaire DECIMAL(10,2),
    FOREIGN KEY (commande_id) REFERENCES commandes(id)
);

-- ==========================================================
-- UTILISATEUR RESTREINT
-- ==========================================================

CREATE USER IF NOT EXISTS 'bacchus971'@'localhost' IDENTIFIED BY 'adminpetitbourg';
GRANT SELECT, INSERT, UPDATE, DELETE ON `tshirt_app`.* TO 'bacchus971'@'localhost';
FLUSH PRIVILEGES;

-- ==========================================================
-- INSERTIONS DES DONNÉES
-- ==========================================================

-- ECOLES
INSERT INTO ecoles (nom) VALUES
('Ecole Ludger Marie'),
('Ecole Max Durimel'),
('Ecole Abel Jacoby'),
('Ecole Sainte-Marie');

-- PRODUITS
INSERT INTO produits (nom, prix_base, image) VALUES
('T-shirt blanc', 10.00, 'tshirt-blanc.png'),
('T-shirt bleu', 11.00, 'tshirt-bleu.png'),
('T-shirt rouge', 12.00, 'tshirt-rouge.png'),
('T-shirt vert', 13.00, 'tshirt-vert.png');

-- LOGOS
INSERT INTO logos (nom, image, ecole_id) VALUES
('Logo Ludger Marie', 'logo1.png', 1),
('Logo Max Durimel', 'logo2.png', 2),
('Logo Abel Jacoby', 'logo3.png', 3),
('Logo Sainte-Marie', 'logo4.png', 4);

-- TAILLES
INSERT INTO tailles (nom, prix_supplement) VALUES
('S', 0),
('M', 0),
('L', 0),
('XL', 1);