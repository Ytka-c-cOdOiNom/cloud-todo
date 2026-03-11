const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const validate = require('../middlewares/validateMiddleware');
const { createTaskSchema, updateTaskSchema } = require('../dtos/task.dto');

router.post('/tasks', validate(createTaskSchema), taskController.create);
router.patch('/tasks/:id', validate(updateTaskSchema), taskController.update);

router.get('/tasks', taskController.getAll);
router.get('/tasks/:id', taskController.getById);
router.delete('/tasks/:id', taskController.delete);

module.exports = router;