module.exports = (err, req, res, next) => {
  let { status, code, message, details } = err;
  if (err.code === 'P2025') {
    status = 404;
    code = 'NOT_FOUND';
    message = 'Запис не знайдено у базі даних';
  }

  res.status(status || 500).json({
    code: code || 'INTERNAL_ERROR',
    message: message || 'Внутрішня помилка сервера',
    details: details || [],
    requestId: req.requestId
  });
};