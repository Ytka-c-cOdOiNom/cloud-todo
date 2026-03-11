const prisma = require('../lib/prisma');

class TaskRepository {
  async getAll(params = {}) {
  const { status, priority, limit = 10, offset = 0 } = params;
  
  const where = {};
  if (status) where.status = status;
  if (priority) where.priority = priority;

  const tasks = await prisma.task.findMany({
    where,
    take: parseInt(limit),
    skip: parseInt(offset),
    orderBy: { createdAt: 'desc' }
  });
  const priorityOrder = { 'HIGH': 1, 'MEDIUM': 2, 'LOW': 3 };
  return tasks.sort((a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]);
}

  async create(data) {
    return await prisma.task.create({ data });
  }

  async getById(id) {
    return await prisma.task.findUnique({ where: { id } });
  }

  async update(id, data) {
    return await prisma.task.update({ where: { id }, data });
  }

  async delete(id) {
    return await prisma.task.delete({ where: { id } });
  }
}

module.exports = new TaskRepository();