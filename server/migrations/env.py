import asyncio
from logging.config import fileConfig

from sqlalchemy import pool
from sqlalchemy.engine import Connection
from sqlalchemy.ext.asyncio import AsyncEngine, create_async_engine, AsyncSession

from alembic import context
from app.core.config import settings  # поправь путь если у тебя иначе
from app.core.db import Base       # база всех моделей
from app import models
from app.modules.roles.utils import seed_base_roles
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


async def run_migrations_online():
    connectable = create_async_engine(
        get_url(),
        future=True,
        poolclass=pool.NullPool,
    )

    async with connectable.connect() as connection:

        

        # Запускаем миграции
        await connection.run_sync(do_run_migrations)
        # Создаем сессию, привязанную к connection
        async with AsyncSession(bind=connection) as session:
            await seed_base_roles(session)

    await connectable.dispose()
    

def do_run_migrations(connection: Connection):
    """SYNC function called inside async context."""
    context.configure(
        connection=connection,
        target_metadata=target_metadata,
        compare_type=True,
        compare_server_default=True,
    )

    with context.begin_transaction():
        context.run_migrations()


def run_async_migrations():
    asyncio.run(run_migrations_online())


# Alembic entrypoint
if context.is_offline_mode():
    raise RuntimeError("Offline mode is not supported with async migrations.")
else:
    run_async_migrations()
