from pydantic_settings import BaseSettings, SettingsConfigDict
import os
class Settings(BaseSettings):
    """
    Глобальные настройки приложения.
    """
    # App settings
    APP_NAME: str = "QuickLead Manager"
    ENVIRONMENT: str = "development"

    # Database settings
    POSTGRES_HOST: str
    POSTGRES_PORT: int
    POSTGRES_USER: str
    POSTGRES_PASSWORD: str
    POSTGRES_DB: str
    CORS_ORIGINS: list[str] = ["http://localhost:3000", "http://client:3000", "http://127.0.0.1:3000"]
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
        return f"amqp://username:password@{host}:5672/"
settings = Settings()