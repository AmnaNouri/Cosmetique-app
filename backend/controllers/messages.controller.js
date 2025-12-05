const pool = require('../db'); // ton pool MySQL

exports.createMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    const [result] = await pool.query(
      'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
      [name, email, message]
    );

    res.status(201).json({ message: 'Message enregistré', id: result.insertId });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Erreur serveur' });
  }
};
