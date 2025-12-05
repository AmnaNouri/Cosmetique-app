const jwt = require('jsonwebtoken');
const secret = 'ton_secret_jwt';

module.exports = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader)
    return res.status(401).json({ error: "No token provided" });

  const token = authHeader.split(" ")[1];

  jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
    if (err) return res.status(403).json({ error: "Invalid token" });

    req.user = decoded;
    next();
  });
}
function authenticateToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

    if (!token) return res.status(401).json({ message: "Token manquant" });

    jwt.verify(token, secret, (err, user) => {
        if (err) return res.status(403).json({ message: "Token invalide" });
        req.user = user; // stocke les infos du token dans req.user
        next();
    });
};
