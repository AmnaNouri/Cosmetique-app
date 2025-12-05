-- backend/sql/cosmostat_init.sql

CREATE DATABASE IF NOT EXISTS cosmostat;
USE cosmostat;

-- =============================
--   INITIALISATION POSTGRESQL
-- =============================

-- ⚠️ IMPORTANT : créer d'abord la base à part, pas ici
-- CREATE DATABASE cosmostat;

-- =============================
--   TABLE USERS
-- =============================
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) DEFAULT 'user'
);

-- =============================
--   TABLE PRODUCTS
-- =============================
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  category VARCHAR(100),
  price NUMERIC(10,2),
  label VARCHAR(100),
  image VARCHAR(255),
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- =============================
--   TABLE CART
-- =============================
CREATE TABLE cart (
  id SERIAL PRIMARY KEY,
  user_id INTEGER REFERENCES users(id),
  product_id INTEGER REFERENCES products(id),
  quantity INTEGER DEFAULT 1
);

-- =============================
--   TABLE MESSAGES
-- =============================
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  email VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);


INSERT INTO products (name, category, price, label, image, description) VALUES
('Crème Visage Hydratante', 'soin du visage', 19.90, 'Nouveau', 'assets/images/creme-visage.jpg', 'Hydratation légère et non grasse.'),
('Shampoing Doux', 'cheveux', 12.50, 'Bio', 'assets/images/shampoing.jpg', 'Formule douce pour usage quotidien.'),
('Lotion Corps', 'corps', 14.00, '', 'assets/images/lotion-corps.jpg', 'Peau douce et nourrie.'),
('Sérum Vitamine C', 'soin du visage', 29.90, 'Best Seller', 'assets/images/serum-vitc.jpg', 'Illumine le teint et réduit les taches.'),
('Gel Nettoyant Purifiant', 'soin du visage', 17.50, 'Nouveau', 'assets/images/gel-nettoyant.jpg', 'Élimine les impuretés.'),
('Crème Corps Ultra-Nourrissante', 'corps', 22.00, 'Bio', 'assets/images/creme-corps.jpg', 'Nutrition intense.'),
('Gommage Corps au Café', 'corps', 18.90, '', 'assets/images/gommage-cafe.jpg', 'Exfolie et stimule la circulation.'),
('Masque Capillaire Réparateur', 'cheveux', 24.50, 'Top', 'assets/images/masque-cheveux.jpg', 'Répare les pointes abîmées.'),
('Huile Capillaire Nourrissante', 'cheveux', 19.00, '', 'assets/images/huile-cheveux.jpg', 'Réduit les frisottis.'),
('Mousse Nettoyante Douce', 'soin du visage', 16.90, 'Nouveau', 'assets/images/mousse-nettoyante.jpg', 'Nettoyage en douceur.'),
('Crème Anti-Âge Régénérante', 'soin du visage', 34.90, 'Premium', 'assets/images/creme-antiage.jpg', 'Lisse les rides.'),
('Huile Corps Relaxante à la Lavande', 'corps', 21.00, 'Bio', 'assets/images/huile-lavande.jpg', 'Apaise et hydrate.'),
('Brume Corps Parfumée', 'corps', 14.90, '', 'assets/images/brume-corps.jpg', 'Parfum doux.'),
('Shampoing Réparateur à la Kératine', 'cheveux', 18.50, 'Best Seller', 'assets/images/shampoing-keratine.jpg', 'Renforce les fibres capillaires.'),
('Spray Anti-Frisottis', 'cheveux', 15.00, '', 'assets/images/spray-frisottis.jpg', 'Discipline les cheveux.'),
('Gel Nettoyant Purifiant', 'soin du visage', 17.50, 'Nouveau', 'assets/images/gel-purifiant.jpg', 'Réduit l’excès de sébum.'),
('Beurre Corporel Karité', 'corps', 19.00, 'Bio', 'assets/images/beurre-karite.jpg', 'Hydrate intensément.'),
('Gommage Corps Sucre Vanille', 'corps', 15.90, '', 'assets/images/gommage-vanille.jpg', 'Parfum vanille.'),
('Masque Capillaire Nourrissant Coco', 'cheveux', 22.00, 'Bio', 'assets/images/masque-coco.jpg', 'Nourrit les cheveux secs.'),
('Sérum Lissant Anti-Frizz', 'cheveux', 18.50, 'Nouveau', 'assets/images/serum-antifrizz.jpg', 'Contrôle les frisottis.');
