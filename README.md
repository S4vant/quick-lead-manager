# quick-lead-manager API

## Переменные окружения

Все параметры разработки хранятся в едином файле `.env` в корне проекта. Backend и worker читают его напрямую при локальном запуске; Docker Compose передает его сервисам автоматически. Frontend загружает тот же файл из корня проекта, включая `NEXT_PUBLIC_BACKEND_URL`.

Перед запуском проверьте значения в корневом `.env`, затем запустите backend-сервисы командой:

```bash
docker compose up --build
```

Для запуска frontend локально:

```bash
cd frontend
bun install
bun run dev
```

## Пользователи
- `POST /api/v1/users/ - Создать пользователя`
- `GET /api/v1/users/ - Список пользователей`
- `GET /api/v1/users/{user_id} - Получить пользователя`
- `PUT /api/v1/users/{user_id} - Обновить пользователя`
- `DELETE /api/v1/users/{user_id} - Удалить пользователя`
- `GET /api/v1/users/{user_id}/projects - Проекты пользователя`
- `GET /api/v1/users/role/{role_name} - Пользователи по роли`
## Проекты
- `POST /api/v1/projects/ - Создать проект`
- `GET /api/v1/projects/ - Список проектов`
- `GET /api/v1/projects/{project_id} - Получить проект`
- `PUT /api/v1/projects/{project_id} - Обновить проект`
- `DELETE /api/v1/projects/{project_id} - Удалить проект`
## Пользователи и проекты
- `GET /api/v1/projects/{project_id}/users - Пользователи проекта`
- `PUT /api/v1/projects/{project_id}/users/{user_id} - Добавить пользователя в проект`
- `DELETE /api/v1/projects/{project_id}/users/{user_id} - Удалить пользователя из проекта`
## Заявки
- `POST /api/v1/leads/ - создать заявку`
- `GET /api/v1/leads/ - получить список заявок`
- `GET /api/v1/leads/{lead_id} - получить заявку по id`
- `PATCH /api/v1/leads/{lead_id} - обновить заявку по id`
- `DELETE /api/v1/leads/{lead_id} - удалить заявку`
## Заявки и проекты
- `GET /api/v1/projects/{project_id}/leads` - все заявки в проекте