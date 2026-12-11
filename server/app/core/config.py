from pydantic_settings import BaseSettings, SettingsConfigDict
import os
from pathlib import Path


ROOT_ENV_FILE = Path(__file__).resolve().parents[3] / ".env"


class Settings(BaseSettings):
    """
    Глобальные настройки приложения.
    """
    # App settings
    APP_NAME: str = "QuickLead Manager"
    ENVIRONMENT: str = "development"

    # Database settings
    POSTGRES_HOST: str = "localhost"
    POSTGRES_PORT: int = 5436
    POSTGRES_DOCKER_HOST: str = "db"
    POSTGRES_DOCKER_PORT: int = 5432
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "*"]

    RABBITMQ_USER: str = "username"
    RABBITMQ_PASSWORD: str = "password"
    RABBITMQ_HOST: str = "localhost"
    RABBITMQ_PORT: int = 5672
    RABBITMQ_DOCKER_HOST: str = "rabbitmq"
    RABBITMQ_DOCKER_PORT: int = 5672

    model_config = SettingsConfigDict(
        env_file=ROOT_ENV_FILE,
        env_file_encoding="utf-8",
        extra="ignore",
    )

    def running_in_docker(self) -> bool:
        return os.path.exists("/.dockerenv")

    @property
    def DATABASE_URL(self) -> str:
        """Генерируем корректный SQLAlchemy URL в зависимости от окружения."""
        host = self.POSTGRES_DOCKER_HOST if self.running_in_docker() else self.POSTGRES_HOST
        port = self.POSTGRES_DOCKER_PORT if self.running_in_docker() else self.POSTGRES_PORT
        return (
            f"postgresql+asyncpg://{self.POSTGRES_USER}:{self.POSTGRES_PASSWORD}"
            f"@{host}:{port}/{self.POSTGRES_DB}"
        )
    @property
    def RABBIT_URL(self) -> str:
        """Генерируем корректный URL RabbitMQ в зависимости от окружения."""
        host = self.RABBITMQ_DOCKER_HOST if self.running_in_docker() else self.RABBITMQ_HOST
        port = self.RABBITMQ_DOCKER_PORT if self.running_in_docker() else self.RABBITMQ_PORT
        return f"amqp://{self.RABBITMQ_USER}:{self.RABBITMQ_PASSWORD}@{host}:{port}/"


settings = Settings()