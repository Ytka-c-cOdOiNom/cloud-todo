const Joi = require('joi');

const createTaskSchema = Joi.object({
  title: Joi.string().min(3).max(120).required(),
  description: Joi.string().max(500).optional(),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH').default('MEDIUM'),
  dueDate: Joi.date().optional()
});

const updateTaskSchema = Joi.object({
  title: Joi.string().min(3).max(120),
  description: Joi.string().max(500),
  status: Joi.string().valid('NEW', 'IN_PROGRESS', 'DONE'),
  priority: Joi.string().valid('LOW', 'MEDIUM', 'HIGH'),
  dueDate: Joi.date()
}).min(1);

module.exports = { createTaskSchema, updateTaskSchema };