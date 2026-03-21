require('dotenv').config();
const express = require('express');
const taskRoutes = require('./routes/taskRoutes');
const authMiddleware = require('./middlewares/authMiddleware');
const errorMiddleware = require('./middlewares/errorMiddleware');
const loggingMiddleware = require('./middlewares/loggingMiddleware');
const prisma = require('./lib/prisma');

const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PATCH', 'DELETE', 'PUT'],
  allowedHeaders: ['Content-Type', 'X-API-Key']
}));

// 1. Logging & Request ID
app.use(loggingMiddleware);

// 2. Auth & Routes
app.use('/api', authMiddleware, taskRoutes);
app.get('/health', (req, res) => res.json({ status: 'OK' }));

// 3. Centralized Error Handler
app.use(errorMiddleware);

const PORT = process.env.PORT || 3000;
const server = app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// Graceful Shutdown
process.on('SIGTERM', () => {
  console.log('SIGTERM signal received: closing HTTP server');
  server.close(async () => {
    await prisma.$disconnect();
    console.log('HTTP server closed & Prisma disconnected');
  });
});

const swaggerUi = require('swagger-ui-express');
const swaggerJsdoc = require('swagger-jsdoc');

const swaggerOptions = {
  definition: {
    openapi: '3.0.0',
    info: { title: 'Cloud ToDo API', version: '1.0.0' },
  },
  apis: ['./src/routes/*.js'], 
};

const specs = swaggerJsdoc(swaggerOptions);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));
module.exports = app;