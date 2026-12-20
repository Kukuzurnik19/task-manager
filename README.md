# Task Manager

Веб-приложение для управления задачами. Создание, просмотр, смена статуса и удаление задач. Интерфейс - канбан-доска с тремя колонками.

**Стек:** 
- Frontend: React + JavaScript
- Backend: Node.js
- База данных: PostgreSQL
- Дополнительно: Python
- Git для контроля версий

## Требования

- Node.js 20+
- PostgreSQL 16+
- Python 3.9+ (только для экспорта в CSV)
- Docker Desktop - для запуска в контейнерах

## REST API

Сервер работает на порту `3001`.

| Метод | Адрес | Что делает |
|---|---|---|
| `GET` | `/tasks` | Возвращает все задачи |
| `POST` | `/tasks` | Создаёт задачу |
| `PUT` | `/tasks/:id` | Меняет статус |
| `DELETE` | `/tasks/:id` | Удаляет задачу |

При создании передаются `title` (обязательно) и `description`. Статус по умолчанию — `new`.
При смене статуса допустимые значения: `new`, `in_progress`, `done`.

Проверить работу сервера можно напрямую: `http://localhost:3001/tasks`.

## Структура проекта
```
task-manager/
├── backend/
│ ├── .env - параметры подключения к базе
│ ├── crud.js - содержит все CRUD-методы
│ ├── database.js - подключение к PostgreSQL
│ ├── Dockerfile - образ для контейнера бэкенда
│ ├── package.json - зависимости сервера
│ └── server.js - запуск Express
├── database/
│ └── init.sql - создание таблицы tasks
├── frontend/
│ ├── Dockerfile - образ для контейнера фронтенда
│ ├── index.html - точка входа Vite
│ ├── package.json - зависимости сайта
│ ├── vite.config.js - настройка сборщика
│ └── src/
│     ├── App.jsx - интерфейс канбан-доски
│     ├── App.css - стили приложения
│     └── main.jsx - рендер React
├── .gitignore - исключения для Git
├── docker-compose.yml - запуск всех сервисов одной командой
├── export_tasks.py - экспорт задач в CSV
└── README.md - документация проекта
```
## Запуск через Docker

При запуске через Docker, контейнер с базой работает на порту `5433`, локальная база остаётся на `5432`.

**Команда для запуска сайта:** `docker compose up --build`

Поднимутся три контейнера:

- `task_manager_db` — PostgreSQL 16
- `task_manager_backend` — Express на порту 3001
- `task_manager_frontend` — Vite на порту 5173

Сайт откроется по адресу `http://localhost:5173`. 

После этих действий сайт готов к эксплуатации.

Данные сохраняются в томе `pgdata` между перезапусками. Полностью сбросить базу: `docker compose down -v`

## Запуск локально

1. Создайте базу `task_manager` в pgAdmin.
2. Выполните в ней содержимое `database/init.sql`.
3. В файле `backend/.env` укажите свой пароль от PostgreSQL в поле `DB_PASSWORD`.
4. Откройте терминал и выполните запросы для запуска сервера:
   - cd backend
   - npm install
   - npm run dev
5. В другом терминале выполните запросы для запуска сайта:
   - cd frontend
   - npm install
   - npm run dev

6. Откройте `http://localhost:5173`.

Бэкенд перезапускается сам при изменении кода (nodemon), фронтенд — через hot reload (Vite).

## Экспорт в CSV

Скрипт `export_tasks.py` читает задачи из локальной базы (порт 5432, настройки из `backend/.env`) и пишет их в `tasks_export.csv`.

Установка зависимостей:
`py -3.9 -m pip install psycopg2-binary python-dotenv`

Запуск:
`py -3.9 export_tasks.py`

## Особенности

Локальный запуск и Docker используют разные базы данных. Задачи, добавленные через Docker, не видны при локальном запуске, и наоборот. Такое решение не вызывает конфликтов портов и паролей.
