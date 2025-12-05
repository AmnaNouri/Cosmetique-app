// backend/controllers/auth.controller.js
const db = require('../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const secret = process.env.JWT_SECRET || 'secret_key'; // Assure-toi d'avoir un secret

// SIGNUP
exports.signup = async (req, res) => {
  try {
    const { username, email, password, role } = req.body;

    if (!username || !email || !password || !role)
      return res.status(400).json({ message: "Tous les champs sont obligatoires" });

    const existing = await db.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (existing.rows.length > 0)
      return res.status(400).json({ message: "Email déjà utilisé" });

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.query(
      `INSERT INTO users (username, email, password, role, created_at)
       VALUES ($1, $2, $3, $4, NOW())`,
      [username, email, hashedPassword, role]
    );

    res.status(201).json({ message: "Utilisateur créé avec succès" });

  } catch (err) {
    console.error("Erreur signup:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};

// LOGIN
exports.login = async (req, res) => {
  try {
    const { username, password } = req.body;

    const rows = await db.query(
      "SELECT * FROM users WHERE username = $1",
      [username]
    );

    if (rows.rows.length === 0)
      return res.status(401).json({ message: "Utilisateur non trouvé" });

    const user = rows.rows[0];
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword)
      return res.status(401).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: "1h" });

    res.json({
      token,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        role: user.role
      }
    });

  } catch (err) {
    console.error("Erreur login:", err);
    res.status(500).json({ message: "Erreur serveur" });
  }
};


// LOGOUT
exports.logout = (req, res) => {
    // Si tu gères le token côté frontend, logout se fait juste côté client
    res.json({ message: "Déconnexion réussie" });
};

// Récupérer l'utilisateur actuel
exports.getCurrentUser = async (req, res) => {
    try {
        // req.user contient les infos décodées du token
        const userId = req.user.id;

        const rows = await db.query(
            "SELECT id, username, email, role FROM users WHERE id = $1",
            [userId]
        );

        if (rows.rows.length === 0)
            return res.status(404).json({ message: "Utilisateur non trouvé" });

        res.json(rows.rows[0]);

    } catch (err) {
        console.error("Erreur getCurrentUser:", err);
        res.status(500).json({ message: "Erreur serveur" });
    }
};

