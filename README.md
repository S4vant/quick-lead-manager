# Quick Lead Manager

## Переменные окружения

Все сервисы запускаются через Docker Compose. Для локального запуска скопируйте `test.env` в корень проекта как `.env` и задайте собственные учетные данные.

Локальная сборка и запуск:

```bash
docker compose up --build -d
```

В production Docker-образы API, Worker, Frontend и Nginx публикуются в GitHub Container Registry (GHCR). Сервер скачивает образы по тегу коммита и запускает их через Docker Compose; сборка на production-хосте не выполняется.

Публичный адрес интерфейса — `https://s4vant.ddns.net`. Браузер обращается к API через тот же домен по `/api/v1`; API-документация доступна локально на сервере по `http://localhost:8900/docs`.

## Тесты сервера

Тесты используют отдельную SQLite in-memory базу и не требуют запущенных PostgreSQL или RabbitMQ:

```powershell
cd server
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-test.txt
.\.venv\Scripts\python.exe -m pytest
```

## CI/CD через GitHub Actions и GHCR

Workflow `.github/workflows/ci-cd.yml` выполняет следующие этапы:

1. Запускает backend-тесты Pytest, устанавливает frontend-зависимости, выполняет ESLint и production build Next.js.
2. Проверяет синтаксис Docker Compose.
3. Собирает отдельные Docker-образы API, Worker, Frontend и Nginx.
4. При push в `main` публикует образы в GHCR с двумя тегами: SHA коммита и `latest`.
5. После успешной публикации self-hosted runner на Windows-хосте авторизуется в GHCR, скачивает образы с SHA-тегом и обновляет контейнеры через Docker Compose.

Pull Request в `main` или `develop` запускает проверки и сборку образов, но не публикует их и не выполняет деплой. Push в `develop` также выполняет проверки и сборку без публикации. Публикация и автоматический деплой выполняются только для push в `main`. Ручной запуск workflow на `main` также выполняет публикацию и деплой.

### Настройка GitHub

В репозитории откройте **Settings → Secrets and variables → Actions** и добавьте:

- `GHCR_USERNAME` — имя пользователя GitHub, которому принадлежит пакет.
- `GHCR_TOKEN` — Personal Access Token (classic) с правом `read:packages`. Токен используется только сервером для скачивания приватных образов. Не добавляйте его в файлы репозитория.

Для публикации образов workflow использует встроенный `GITHUB_TOKEN` с разрешением `packages: write`. В настройках пакетов GHCR проверьте, что пакеты доступны этому репозиторию для публикации. При необходимости свяжите пакеты с репозиторием `S4vant/quick-lead-manager`.

### Настройка Windows-хоста

1. Установите Docker Desktop и Git. Убедитесь, что Docker Engine запущен.
2. Клонируйте репозиторий в `E:\Apps\quick-lead-manager`, переключите его на ветку `main`.
3. Создайте в этой папке рабочий `.env` с параметрами PostgreSQL, RabbitMQ и Certbot. Файл должен оставаться локальным и не попадать в Git.
4. В GitHub откройте **Settings → Actions → Runners → New self-hosted runner**, выберите Windows x64 и выполните предложенные команды.
5. Добавьте runner метку `qlm-deploy`. Запустите runner как службу от пользователя, который имеет доступ к Docker Desktop и каталогу деплоя.
6. Добавьте в GitHub Secrets значения `GHCR_USERNAME` и `GHCR_TOKEN`, как описано выше.

После успешного push в `main` runner обновит checkout до коммита workflow, выполнит вход в GHCR, скачает четыре опубликованных образа и применит Compose-конфигурацию. На сервере сохраняются данные PostgreSQL и сертификаты в Docker volumes. Секреты приложения хранятся только в локальном `.env`.

Self-hosted runner не запускается для Pull Request. Ограничьте право прямого push в `main` доверенными участниками и включите обязательные проверки/ревью в настройках защиты ветки.

### Первый запуск Nginx и HTTPS

На роутере направьте внешний TCP 80 на порт 80 этого компьютера и внешний TCP 443 на порт 443. Удалите прежнее перенаправление внешнего порта 8900: API не должен быть доступен напрямую из интернета. Разрешите входящие TCP 80/443 в Windows Firewall. DNS-имя `s4vant.ddns.net` должно указывать на публичный IP компьютера.

В `E:\Apps\quick-lead-manager\.env` укажите `LETSENCRYPT_EMAIL`. Первый запуск выполняется вручную после первого успешного деплоя образов:

```powershell
Set-Location E:\Apps\quick-lead-manager
docker compose up -d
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
