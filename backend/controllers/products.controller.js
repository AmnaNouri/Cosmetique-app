const db = require('../db');


exports.getAllProducts = async (_req, res) => {
  try {
    const rows = await db.query("SELECT * FROM products ORDER BY id");
    res.json(rows.rows);
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

exports.getProductById = async (req, res) => {
  try {
    const id = Number(req.params.id);

    const result = await db.query("SELECT * FROM products WHERE id = $1", [id]);

    if (result.rows.length === 0)
      return res.status(404).json({ error: "Not found" });

    res.json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

exports.createProduct = async (req, res) => {
  try {
    const { name, category, price, label, image, description } = req.body;

    const result = await db.query(
      `INSERT INTO products (name, category, price, label, image, description)
       VALUES ($1,$2,$3,$4,$5,$6) RETURNING *`,
      [name, category, price, label || '', image || '', description || '']
    );

    res.status(201).json(result.rows[0]);

  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name, category, price, label, image, description } = req.body;

    await db.query(
      `UPDATE products
       SET name=$1, category=$2, price=$3, label=$4, image=$5, description=$6
       WHERE id=$7`,
      [name, category, price, label || '', image || '', description || '', id]
    );

    const updated = await db.query("SELECT * FROM products WHERE id = $1", [id]);

    res.json(updated.rows[0]);

  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const id = Number(req.params.id);
    await db.query("DELETE FROM products WHERE id = $1", [id]);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: "Database error" });
  }
};
