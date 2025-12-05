const bcrypt = require('bcrypt');
const pool = require('./db');

async function createAdmin() {
  try {
    // Vérifier si l'admin existe déjà
    const res = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      ['admin@cosmostat.com']
    );

    if (res.rows.length > 0) {
      console.log('Admin existe déjà !');
      process.exit();
    }

    const hashedPassword = await bcrypt.hash('admin123', 10);

    await pool.query(
      "INSERT INTO users (username, email, password, role) VALUES ($1, $2, $3, $4)",
      ['admin', 'admin@cosmostat.com', hashedPassword, 'admin']
    );

    console.log('Admin créé !');
    process.exit();

  } catch (err) {
    console.error('Erreur création admin:', err);
    process.exit(1);
  }
}

createAdmin();
