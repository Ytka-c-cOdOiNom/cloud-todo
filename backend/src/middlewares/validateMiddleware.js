const AppError = require('../lib/errors');

const validate = (schema) => (req, res, next) => {
  const { error, value } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const details = error.details.map(d => ({ field: d.path[0], message: d.message }));
    return next(new AppError('VALIDATION_ERROR', 'Вхідні дані некоректні', 400, details));
  }
  req.body = value;
  next();
};

module.exports = validate;