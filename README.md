# Quick Lead Manager

## Переменные окружения

Все сервисы запускаются через Docker Compose. Скопируйте `test.env` в `.env` в корне проекта и задайте свои учетные данные.

Запустите приложение:

```bash
docker compose up --build -d
```

После настройки Nginx публичный адрес интерфейса — `https://s4vant.ddns.net`. Браузер обращается к API через тот же домен по `/api/v1`; API-документация доступна локально на компьютере сервера по `http://localhost:8900/docs`.

## Тесты сервера

Тесты используют отдельную SQLite in-memory базу и не требуют запущенных PostgreSQL или RabbitMQ:

```powershell
cd server
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-test.txt
.\.venv\Scripts\python.exe -m pytest
```

## CI/CD через GitHub Actions

Workflow `.github/workflows/ci-cd.yml` запускает тесты и сборку Docker Compose на Pull Request в `main` и при push в `main`. После успешного push он деплоит приложение на Windows-компьютер через self-hosted runner.

Однократная настройка:

1. Создайте копию репозитория в `E:\Apps\quick-lead-manager`, переключите её на `main` и положите туда рабочий `.env`. Не храните `.env` в Git.
2. В GitHub откройте **Settings → Actions → Runners → New self-hosted runner**, выберите Windows x64 и выполните показанные там команды на компьютере.
3. При настройке runner добавьте метку `qlm-deploy`. Запустите runner как службу от пользователя, у которого есть доступ к Docker Desktop и папке деплоя.
4. Убедитесь, что на компьютере запущен Docker Desktop. После этого PR проверяются автоматически, а push в `main` обновляет Docker Compose в папке деплоя. Workflow можно запустить вручную через вкладку **Actions** на ветке `main`.

Self-hosted runner не запускается для Pull Request; ограничьте push в `main` доверенными участниками и включите обязательное ревью изменений.

### Первый запуск Nginx и HTTPS

На роутере направьте внешний TCP 80 на порт 80 этого компьютера и внешний TCP 443 на порт 443. Удалите прежнее перенаправление внешнего порта 8900: API больше не должен быть доступен напрямую из интернета. Разрешите входящие TCP 80/443 в Windows Firewall. DNS-имя `s4vant.ddns.net` должно указывать на публичный IP компьютера.

В `E:\Apps\quick-lead-manager\.env` укажите `LETSENCRYPT_EMAIL` для выпуска сертификата. Не коммитьте `.env`. Первый запуск выполняется один раз вручную:

```powershell
Set-Location E:\Apps\quick-lead-manager
docker compose up -d --build
docker compose --profile certbot-init run --rm certbot-init
docker compose restart nginx
```

Сначала Nginx поднимется в режиме HTTP, чтобы Certbot мог подтвердить домен. После выпуска сертификата перезапуск Nginx включит HTTPS и перенаправление с HTTP. Certbot далее проверяет необходимость продления каждые 12 часов и перезагружает Nginx после обновления сертификата. Фронтенд отправляет API-запросы на `/api/v1` того же домена; Nginx проксирует `/api/` в API, остальные пути — во фронтенд.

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