const request = require('supertest');
const app = require('../index');
const taskService = require('../services/taskService');

jest.mock('../services/taskService');

describe('API Integration Tests', () => {
  const apiKey = process.env.API_KEY || 'my_super_secret_key_123';

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // Тест 1: Успішне створення задачі
  test('POST /api/tasks має створювати задачу та повертати 201', async () => {
    const newTask = { title: 'Integration Test', priority: 'HIGH' };
    taskService.createTask.mockResolvedValue({ id: 'uuid-1', ...newTask });

    const response = await request(app)
      .post('/api/tasks')
      .set('X-API-Key', apiKey)
      .send(newTask);

    expect(response.status).toBe(201);
    expect(response.body.title).toBe(newTask.title);
  });

  // Тест 2: Помилка авторизації
  test('POST /api/tasks має повертати 401 без API Key', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .send({ title: 'No Auth' });

    expect(response.status).toBe(401);
    expect(response.body.code).toBe('UNAUTHORIZED');
  });

  // Тест 3: Помилка валідації
  test('POST /api/tasks має повертати 400 при некоректних даних', async () => {
    const response = await request(app)
      .post('/api/tasks')
      .set('X-API-Key', apiKey)
      .send({ title: 'Ab', priority: 'WRONG' });

    expect(response.status).toBe(400);
    expect(response.body.code).toBe('VALIDATION_ERROR');
    expect(response.body.details).toBeDefined();
  });
});