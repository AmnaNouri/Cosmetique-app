const express = require('express');
const router = express.Router();
const db = require('../db');

router.post('/', async (req, res) => {
  try {
    const { name, email, message } = req.body;

    await db.query(
      "INSERT INTO messages (name, email, message) VALUES ($1, $2, $3)",
      [name, email, message]
    );

    res.json({ success: true, message: "Message envoyé avec succès" });

  } catch (error) {
    console.error("Erreur insertion message :", error);
    res.status(500).json({ success: false, error: "Erreur serveur" });
  }
});

module.exports = router;
