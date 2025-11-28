# Quick Lead Manager

Единый рабочий стол для отделов продаж: управляет лидами, проектами и командами, синхронизирует данные через API и воркера, а на фронте показывает понятные дашборды и таблицы.

## Возможности
- **Управление лидами**: создание, обновление, удаление и привязка заявок к проектам.
- **Гибкая работа с проектами**: учет участников, ролей, показателей и метрик выполнения.
- **Ролевая модель и авторизация**: регистрация, логин, refresh‑сессии, права на уровне API.
- **Диаграммы и таблицы**: интерактивные графики, фильтры, сортировка на фронтенде.
- **Очереди и фоновые задачи**: RabbitMQ воркер обрабатывает тяжелые операции и метрики.
- **Готовность к продакшену**: Docker-compose поднимает PostgreSQL, API, RabbitMQ и воркер одной командой.

## Технологии
- **Backend**: FastAPI 0.121+, SQLAlchemy ORM, Alembic, PostgreSQL 18, RabbitMQ, aio-pika, Argon2.
- **Frontend**: Next.js 16 (App Router, React 19), Tailwind CSS 4, Radix UI, TanStack Query & Table, Zustand, Recharts.
- **Инфраструктура**: Docker, docker-compose, uvicorn, pytest, Bun/NPM для клиента.

## Структура репозитория

```
quick-lead-manager/
├─ README.md                 # Основная документация (этот файл)
├─ frontend/                 # Next.js 16 клиент
│  ├─ src/
│  │  ├─ app/                # App Router, auth + защищенные layout'ы
│  │  ├─ api/                # HTTP-клиенты (axios) к backend API
│  │  ├─ components/         # UI-компоненты, формы, графики, таблицы
│  │  ├─ hooks/, store/, lib/# кастомные хуки, Zustand, утилиты
│  │  └─ types/, validation/ # Zod-схемы и типы домена
│  ├─ public/                # Статические ассеты (svg, фон, видео)
│  └─ Dockerfile             # Контейнер фронтенда
├─ server/                   # FastAPI backend + worker
│  ├─ app/
│  │  ├─ api/v1/             # Роутеры auth, leads, projects, roles, users
│  │  ├─ core/               # Настройки, БД, RabbitMQ, запуск
│  │  ├─ models/             # SQLAlchemy модели (Lead, Project, User ...)
│  │  └─ modules/            # Сервисы, схемы и бизнес-логика по областям
│  ├─ migrations/            # Alembic migration scripts + seed
│  ├─ test/                  # Pytest-ы для users и projects
│  ├─ worker/                # RabbitMQ worker, схемы и конфиг
│  ├─ Dockerfile             # API-контейнер
│  └─ docker-compose.yml     # Полный стек: Postgres, API, worker, RabbitMQ
└─ ...
```

## Быстрый старт

### 1. Подготовьте переменные окружения
Создайте файл `server/.env` (используется docker-compose и `Settings`) и заполните значениями:

```
POSTGRES_HOST=localhost
POSTGRES_PORT=5432
POSTGRES_DB=quicklead
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
```

При необходимости добавьте `CORS_ORIGINS`, `ENVIRONMENT` и параметры для внешних сервисов.

### 2. Запуск стека через Docker
```bash
cd server
docker compose up --build
```
- API будет доступно на `http://localhost:8000/docs`.
- PostgreSQL — `localhost:<POSTGRES_PORT>`.
- RabbitMQ UI — `http://localhost:15672` (username/password из compose).

### 3. Локальный запуск без Docker

**Backend**
```bash
cd server
python -m venv .venv && .venv\Scripts\activate  
pip install -e .
alembic upgrade head
fastapi dev app/main.py 
```

**Worker**
```bash
cd server
python worker/Worker.py
```

**Frontend**
```bash
cd frontend
bun install   # или npm install / pnpm install
bun dev       # http://localhost:3000
```

## Основные API-эндпоинты
- `POST /api/v1/auth/login`, `POST /api/v1/auth/register`, `GET /api/v1/auth/me`.
- Пользователи: CRUD (`/api/v1/users`, `/api/v1/users/{user_id}`) + фильтры по ролям и проектам.
- Проекты: CRUD (`/api/v1/projects`) + привязка пользователей и лидов (`/api/v1/projects/{project_id}/users|leads`).
- Лиды: CRUD (`/api/v1/leads`, `/api/v1/leads/{lead_id}`) + связь с проектами.
- Метрики и роли: `/api/v1/metrics`, `/api/v1/roles`.

Swagger доступны по `http://localhost:8000/docs`
