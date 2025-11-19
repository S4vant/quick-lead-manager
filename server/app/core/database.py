from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base
from server.app.core.config import settings

# echo=True = SQL logging — включать только на dev
engine = create_engine(settings.DATABASE_URL, future=True)

SessionLocal = sessionmaker(
    autocommit=False,
    autoflush=False,
    bind=engine,
)

Base = declarative_base()


# FastAPI dependency
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
