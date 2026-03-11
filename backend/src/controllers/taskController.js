const taskService = require('../services/taskService');
const AppError = require('../lib/errors');

class TaskController {
  async create(req, res, next) {
    try {
      const task = await taskService.createTask(req.body);
      res.status(201).json(task);
    } catch (err) {
      next(err);
    }
  }

  async getAll(req, res, next) {
    try {
      const tasks = await taskService.getAllTasks(req.query);
      res.json(tasks);
    } catch (err) {
      next(err);
    }
  }

  async getById(req, res, next) {
    try {
      const task = await taskService.getTaskById(req.params.id);
      if (!task) {
        throw new AppError('NOT_FOUND', 'Задачу з таким ID не знайдено', 404);
      }
      res.json(task);
    } catch (err) {
      next(err);
    }
  }

  async update(req, res, next) {
    try {
      const task = await taskService.updateTask(req.params.id, req.body);
      res.json(task);
    } catch (err) {
      next(err);
    }
  }

  async delete(req, res, next) {
    try {
      await taskService.deleteTask(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = new TaskController();