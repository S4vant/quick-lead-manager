import asyncio
from logging.config import fileConfig

from sqlalchemy import engine_from_config, pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import AsyncEngine, create_async_engine, AsyncSession

from alembic import context
from app.core.config import settings  # поправь путь если у тебя иначе
from app.core.db import Base       # база всех моделей
from app import models
from migrations.seed import seed_base_roles
print("Database URL for migrations:", settings.DATABASE_URL)

# Alembic Config object
config = context.config

# Load loggers
if config.config_file_name is not None:
    fileConfig(config.config_file_name)

# Metadata for autogenerate
target_metadata = Base.metadata


# ----------- ASYNC ------------
def get_url():
    return settings.DATABASE_URL

def make_sync_url(async_url: str) -> str:
    return async_url.replace("+asyncpg", "+psycopg2")
def run_migrations_offline():
    """Запуск миграций в оффлайн-режиме."""
    url = get_url()
    context.configure(
        url=url,
        target_metadata=target_metadata,
        literal_binds=True,
        compare_type=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def run_migrations_online():
    """Запуск миграций в онлайн-режиме."""
    configuration = config.get_section(config.config_ini_section)
    configuration["sqlalchemy.url"] = make_sync_url(get_url())

    connectable = engine_from_config(
        configuration,
        prefix="sqlalchemy.",
        poolclass=pool.NullPool,
    )

    with connectable.connect() as connection:
        context.configure(
            connection=connection,
            target_metadata=target_metadata,
            compare_type=True,
        )

        with context.begin_transaction():
            context.run_migrations()

        # --- СИДИРУЕМ БАЗОВЫЕ РОЛИ ---
        # seed_base_roles(connection)

    connectable.dispose()


if context.is_offline_mode():
    run_migrations_offline()
else:
    run_migrations_online()