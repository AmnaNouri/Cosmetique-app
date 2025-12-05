// server.js
const express = require('express');
const cors = require('cors');
const pool = require('./db'); // Connexion PostgreSQL
const dotenv = require('dotenv');

const authRoutes = require('./routes/auth.routes');
const productsRoutes = require('./routes/products.routes');
const messagesRoutes = require('./routes/messages.routes');
const cartRoutes = require('./routes/cart.routes');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productsRoutes);
app.use('/api/messages', messagesRoutes);
app.use('/api/cart', cartRoutes);

// Healthcheck
app.get('/', (req, res) => res.json({ ok: true }));

// Fonction pour vérifier le hash admin
async function checkAdmin() {
  try {
    const result = await pool.query("SELECT * FROM users WHERE role = 'admin'");
    
    if (result.rows.length > 0) {
      const admin = result.rows[0];
      console.log("Admin trouvé:", admin.username);
      console.log("Admin DB hash:", admin.password);
    } else {
      console.log("⚠️ Aucun admin trouvé !");
    }
  } catch (err) {
    console.error("❌ Erreur DB:", err);
  }
}

// Lancer le serveur
app.listen(PORT, '127.0.0.1', async () => {
  console.log(`✅ Server running on http://127.0.0.1:${PORT}`);
  await checkAdmin();
});