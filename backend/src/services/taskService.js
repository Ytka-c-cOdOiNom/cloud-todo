// src/services/taskService.js
const taskRepository = require('../repositories/taskRepository');

class TaskService {
  async createTask(taskData) {
    if (!taskData.title || taskData.title.length < 3 || taskData.title.length > 120) {
      throw new Error('Title must be between 3 and 120 characters');
    }
    if (taskData.description && taskData.description.length > 500) {
      throw new Error('Description must not exceed 500 characters');
    }

    return await taskRepository.create(taskData);
  }

  async getAllTasks(query) {
    return await taskRepository.getAll(query);
  }

  async deleteTask(id) {
    return await taskRepository.delete(id);
  }

  async getTaskById(id) {
    return await taskRepository.getById(id);
  }

  async updateTask(id, data) {
    if (data.title && (data.title.length < 3 || data.title.length > 120)) {
      throw new Error('Title must be between 3 and 120 characters');
    }

    if (data.description && data.description.length > 500) {
      throw new Error('Description must not exceed 500 characters');
    }

    return await taskRepository.update(id, data);
  }
} 

module.exports = new TaskService();