const taskService = require('../services/taskService');
const taskRepository = require('../repositories/taskRepository');

jest.mock('../repositories/taskRepository');

describe('TaskService Unit Tests', () => {
  
  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Тест 1: Валідація title при створенні
  test('createTask має викидати помилку, якщо title занадто короткий', async () => {
    const invalidData = { title: 'Ab' };
    
    await expect(taskService.createTask(invalidData))
      .rejects
      .toThrow('Title must be between 3 and 120 characters');
  });

  // Тест 2: Отримання за ID
  test('getTaskById має повертати задачу, якщо вона існує', async () => {
    const mockTask = { id: '1', title: 'Test Task' };
    taskRepository.getById.mockResolvedValue(mockTask);

    const result = await taskService.getTaskById('1');
    
    expect(result).toEqual(mockTask);
    expect(taskRepository.getById).toHaveBeenCalledWith('1');
  });

  // Тест 3: Валідація опису
  test('createTask має викидати помилку, якщо description більше 500 символів', async () => {
    const longDescription = 'a'.repeat(501);
    const data = { title: 'Valid Title', description: longDescription };

    await expect(taskService.createTask(data))
      .rejects
      .toThrow('Description must not exceed 500 characters');
  });

  // Тест 4: Валідація title при оновленні
  test('updateTask має викидати помилку при спробі встановити занадто довгий title', async () => {
    const longTitle = 'a'.repeat(121);
    const data = { title: longTitle };

    await expect(taskService.updateTask('1', data))
      .rejects
      .toThrow('Title must be between 3 and 120 characters');
  });

  // Тест 5: Логіка оновлення
  test('updateTask має викликати репозиторій з правильними даними', async () => {
    const id = '123';
    const updateData = { status: 'DONE', priority: 'HIGH' };
    taskRepository.update.mockResolvedValue({ id, ...updateData });

    const result = await taskService.updateTask(id, updateData);

    expect(result.status).toBe('DONE');
    expect(taskRepository.update).toHaveBeenCalledWith(id, updateData);
  });

  // Тест 6: Логіка видалення
  test('deleteTask має викликати метод репозиторію з правильним ID', async () => {
    const id = 'uuid-123';
    taskRepository.delete.mockResolvedValue({ id });

    await taskService.deleteTask(id);

    expect(taskRepository.delete).toHaveBeenCalledWith(id);
  });
});