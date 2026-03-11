// src/middlewares/authMiddleware.js
module.exports = (req, res, next) => {
  const apiKey = process.env.API_KEY || 'my_super_secret_key_123';
  const userKey = req.header('X-API-Key');

  if (!userKey || userKey !== apiKey) {
    return res.status(401).json({ code: 'UNAUTHORIZED', message: 'Невірний API Key' });
  }
  next();
};