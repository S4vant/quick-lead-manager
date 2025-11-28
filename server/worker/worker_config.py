from pydantic_settings import BaseSettings, SettingsConfigDict
import os
class Settings(BaseSettings):
    """
    настройки приложения для воркера.
    """

    # Database settings
    POSTGRES_HOST: str
    POSTGRES_PORT: int
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    model_config = SettingsConfigDict(env_file=".env", env_file_encoding="utf-8")
    POSTGRES_HOST: str = "localhost"

    def running_in_docker(self) -> bool:
        return os.path.exists("/.dockerenv")

    @property
    def DATABASE_URL(self) -> str:
        """Генерируем корректный SQLAlchemy URL в зависимости от окружения."""
        host = "db" if self.running_in_docker() else self.POSTGRES_HOST
        port = "5432" if self.running_in_docker() else self.POSTGRES_PORT
        return (
            f"postgresql+asyncpg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}"
            f"@{host}:{port}/{self.POSTGRES_DB}"
        )
    @property
    def RABBIT_URL(self) -> str:
        """Генерируем корректный URL RabbitMQ в зависимости от окружения."""
        host = "rabbitmq" if self.running_in_docker() else "localhost"
        return f"amqp://username:password@localhost:5672/"
settings = Settings()