from sqlalchemy import insert
from sqlalchemy.orm import Session
from app.models.role import Role

def seed_base_roles(connection):
    BASE_ROLES = [
        {"name": "manager", "description": "Full manager access"},
        {"name": "operator", "description": "Operational staff"},
        {"name": "client", "description": "Client account"},
        {"name": "test", "description": "Test role for development"},
    ]

    # Создаем ORM сессию через sessionmaker
    from sqlalchemy.orm import sessionmaker
    SessionLocal = sessionmaker(bind=connection)
    session = SessionLocal()

    try:
        for data in BASE_ROLES:
            exists = session.query(Role).filter_by(name=data["name"]).first()
            if not exists:
                session.add(Role(**data))
        session.commit()
    finally:
        session.close()
