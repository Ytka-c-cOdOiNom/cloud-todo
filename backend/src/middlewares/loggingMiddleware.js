const crypto = require('crypto');

module.exports = (req, res, next) => {
  req.requestId = req.header('X-Request-Id') || crypto.randomUUID();
  res.setHeader('X-Request-Id', req.requestId);
  
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} - RID: ${req.requestId}`);
  next();
};