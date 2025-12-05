// backend/controllers/cart.controller.js
const pool = require('../db');

// Ajouter un produit au panier (AUTH REQUISE)
exports.addToCart = async (req, res) => {
  try {
    const userId = req.user.id; // Depuis le middleware auth
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'Product ID requis' });
    }

    // Vérifier que le produit existe
    const productCheck = await pool.query(
      'SELECT * FROM products WHERE id = $1',
      [productId]
    );

    if (productCheck.rows.length === 0) {
      return res.status(404).json({ message: 'Produit non trouvé' });
    }

    // Chercher ou créer le panier de l'utilisateur
    let cartResult = await pool.query(
      'SELECT * FROM cart WHERE user_id = $1',
      [userId]
    );

    let cartId;
    if (cartResult.rows.length === 0) {
      // Créer un nouveau panier
      const newCart = await pool.query(
        'INSERT INTO cart (user_id) VALUES ($1) RETURNING id',
        [userId]
      );
      cartId = newCart.rows[0].id;
    } else {
      cartId = cartResult.rows[0].id;
    }

    // Vérifier si le produit existe déjà dans le panier
    const existingItem = await pool.query(
      'SELECT * FROM cart_items WHERE cart_id = $1 AND product_id = $2',
      [cartId, productId]
    );

    if (existingItem.rows.length > 0) {
      // Mettre à jour la quantité
      await pool.query(
        'UPDATE cart_items SET quantity = quantity + $1 WHERE cart_id = $2 AND product_id = $3',
        [quantity, cartId, productId]
      );
    } else {
      // Ajouter un nouvel article
      await pool.query(
        'INSERT INTO cart_items (cart_id, product_id, quantity) VALUES ($1, $2, $3)',
        [cartId, productId, quantity]
      );
    }

    res.json({ message: 'Produit ajouté au panier', success: true });

  } catch (err) {
    console.error('Erreur addToCart:', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Récupérer le panier de l'utilisateur
exports.getCartItems = async (req, res) => {
  try {
    const userId = req.user.id;

    const result = await pool.query(
      `SELECT ci.id, ci.product_id, ci.quantity, p.name, p.price, p.image
       FROM cart c
       JOIN cart_items ci ON ci.cart_id = c.id
       JOIN products p ON p.id = ci.product_id
       WHERE c.user_id = $1`,
      [userId]
    );

    res.json({ items: result.rows });

  } catch (err) {
    console.error('Erreur getCartItems:', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};

// Supprimer un article du panier
exports.removeFromCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const itemId = parseInt(req.params.itemId, 10);

    await pool.query(
      `DELETE FROM cart_items 
       WHERE id = $1 
       AND cart_id IN (SELECT id FROM cart WHERE user_id = $2)`,
      [itemId, userId]
    );

    res.json({ message: 'Article supprimé', success: true });

  } catch (err) {
    console.error('Erreur removeFromCart:', err);
    res.status(500).json({ message: 'Erreur serveur' });
  }
};