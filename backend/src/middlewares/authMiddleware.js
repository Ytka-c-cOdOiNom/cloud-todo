module.exports = (req, res, next) => {
  const apiKey = req.header('X-API-Key');
  if (apiKey && apiKey === process.env.API_KEY) {
    next();
  } else {
    res.status(401).json({ code: 'UNAUTHORIZED', message: 'Invalid API Key' });
  }
};