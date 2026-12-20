# Quick Lead Manager

Quick Lead Manager — система управления заявками (leads), проектами и пользователями.

## Быстрый запуск одной командой

Требуется установленный Docker Engine или Docker Desktop с Docker Compose v2.

```bash
docker compose up -d
```

Команда скачивает готовые образы из GitHub Container Registry (GHCR) и запускает весь стек. Сборка исходного кода на локальном компьютере не требуется. По умолчанию используется тег `develop`.

После запуска:
- Web-интерфейс: http://localhost
- API: http://localhost:8900/docs
- RabbitMQ Management: http://localhost:15672 (логин `username`, пароль `password`)

Остановка:

```bash
docker compose down
```

Остановка с удалением данных БД:

```bash
docker compose down -v
```

**Важно:** значения учетных данных по умолчанию предназначены только для демонстрационного локального запуска. Для постоянного или публичного развертывания задайте собственные пароли через переменные окружения или файл `.env`. Не открывайте порты PostgreSQL и RabbitMQ в интернет.

## Docker-образы в GHCR

Образы приложения:
- API: `ghcr.io/s4vant/quick-lead-manager-api:develop`
- Worker: `ghcr.io/s4vant/quick-lead-manager-worker:develop`
- Frontend: `ghcr.io/s4vant/quick-lead-manager-frontend:develop`
- Nginx: `ghcr.io/s4vant/quick-lead-manager-nginx:develop`

Страница пакетов: https://github.com/S4vant?tab=packages

Каждый образ также публикуется с тегом конкретного SHA коммита. Для воспроизводимого запуска можно указать одинаковый `IMAGE_TAG` для всех четырёх образов:

```bash
IMAGE_TAG=<commit-sha> docker compose up -d
```

Если пакеты GHCR приватные, перед запуском выполните `docker login ghcr.io`. Для публичного запуска пакеты должны иметь видимость Public; её необходимо включить в настройках каждого опубликованного пакета GHCR.

## Переменные окружения

Для локального запуска Compose использует демонстрационные значения по умолчанию. Чтобы задать собственные параметры, создайте файл `.env` рядом с `docker-compose.yml`. В частности, можно задать:

- `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`
- `RABBITMQ_USER`, `RABBITMQ_PASSWORD`
- `APP_NAME`, `ENVIRONMENT`, `CORS_ORIGINS`
- `IMAGE_TAG`

Файл `.env` не следует коммитить в репозиторий.

## Локальная сборка из исходников

Если требуется не скачать готовые образы, а собрать приложение из локального кода, используйте отдельный override-файл или добавьте директивы `build` к соответствующим сервисам. Основной Compose-манифест ориентирован на запуск опубликованных образов.

## CI/CD через GitHub Actions

Workflow `.github/workflows/ci-cd.yml` выполняет:

1. Backend-тесты Pytest.
2. Установку зависимостей frontend, ESLint и production build Next.js.
3. Проверку конфигурации Docker Compose и Nginx.
4. Сборку Docker-образов API, Worker, Frontend и Nginx.
5. Публикацию образов в GHCR для push в `main` и `develop`.
6. Автоматический деплой на Windows-хост через self-hosted runner для push в `main`: runner скачивает образы по SHA-тегу и обновляет Compose без сборки на сервере.

Pull Request запускает проверки и сборку, но не публикует образы и не выполняет деплой. Ветка `develop` публикует тег `develop`, пригодный для демонстрационного запуска. Ветка `main` публикует тег `latest` и SHA-теги.

Для публикации workflow использует встроенный `GITHUB_TOKEN` с разрешением `packages: write`. Для автоматического скачивания приватных пакетов на production-хосте в GitHub Actions Secrets задаются `GHCR_USERNAME` и `GHCR_TOKEN` (PAT classic с `read:packages`).

## Настройка self-hosted runner

1. Установите Docker Desktop и Git на Windows-хост.
2. Клонируйте репозиторий в `E:\Apps\quick-lead-manager`, переключите его на `main`.
3. Создайте локальный `.env` с production-учётными данными.
4. В GitHub откройте **Settings → Actions → Runners → New self-hosted runner**, выберите Windows x64 и выполните предложенные команды.
5. Добавьте runner метку `qlm-deploy`. Убедитесь, что служба runner имеет доступ к Docker Engine и каталогу проекта.
6. Добавьте GitHub Secrets `GHCR_USERNAME` и `GHCR_TOKEN`.

После успешного push в `main` runner обновит рабочую копию, авторизуется в GHCR, скачает образы по SHA-тегу и выполнит `docker compose pull` и `docker compose up -d`.

## HTTPS и внешний доступ

Для локальной сдачи достаточно адреса http://localhost. Для публичного доступа настройте DNS, проброс TCP-портов 80 и 443 на хост и правила Windows Firewall. Укажите `LETSENCRYPT_EMAIL` в локальном `.env`, запустите HTTP-версию Nginx и выполните первичное получение сертификата через профиль `certbot-init`:

```powershell
docker compose --profile certbot-init run --rm certbot-init
docker compose restart nginx
```

После получения сертификата Nginx переключится на HTTPS-конфигурацию при перезапуске.

## Тесты сервера

Тесты используют SQLite in-memory и не требуют запущенных PostgreSQL или RabbitMQ:

```powershell
cd server
py -3.12 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements-test.txt
.\.venv\Scripts\python.exe -m pytest
```

## Основные API-маршруты

- Пользователи: `/api/v1/users/`
- Проекты: `/api/v1/projects/`
- Заявки: `/api/v1/leads/`
- Документация API: `/docs` (внутри API-контейнера, опубликована на локальном порту 8900)
