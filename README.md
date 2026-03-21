# 📝 Cloud ToDo API + Web Client (MVP)

Повнофункціональний хмарний застосунок для керування задачами, побудований за принципами Cloud-Native.

## 🔗 Живі посилання
- **Frontend (CloudFront):** [https://dktrmdb2vll9b.cloudfront.net](https://dktrmdb2vll9b.cloudfront.net)
- **API Endpoint (App Runner):** [https://927awcm2xb.us-east-1.awsapprunner.com/api/tasks](https://927awcm2xb.us-east-1.awsapprunner.com/api/tasks)

## ⚙️ Змінні оточення (Environment Variables)
Для локального запуску створіть файл `.env` у папці `backend/` з наступними змінними:
\`\`\`env
PORT=3000
DATABASE_URL="postgresql://user:password@localhost:5432/todo_db?schema=public"
API_KEY="your_api_key_here"
\`\`\`

## 🐳 Локальний запуск (Docker Compose)
Проєкт містить `compose.yaml` для швидкого підняття локальної бази даних PostgreSQL.
1. Запустіть базу даних:
   \`\`\`bash
   docker-compose up -d
   \`\`\`
2. Встановіть залежності бекенду:
   \`\`\`bash
   cd backend
   npm install
   \`\`\`
3. Запустіть локальний сервер:
   \`\`\`bash
   npm start
   \`\`\`

## 🗄 Як зробити міграції
Для створення таблиць у базі даних (як локально, так і в хмарі) використовується Prisma:
\`\`\`bash
# Перейдіть у папку backend
cd backend

# Для локальної розробки (створює таблиці та генерує клієнт)
npx prisma migrate dev

# Для застосування міграцій на продакшені (AWS RDS)
npx prisma migrate deploy
\`\`\`