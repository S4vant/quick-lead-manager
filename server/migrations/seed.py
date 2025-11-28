from sqlalchemy import inspect, select
from app.models.role import Role

BASE_ROLES = [
    {"name": "manager", "description": "Full manager access"},
    {"name": "operator", "description": "Operational staff"},
    {"name": "client", "description": "Client account"},
]


def seed_base_roles(connection):
    inspector = inspect(connection)

    # Если таблицы roles нет — значит миграции ещё не накатились, выходим
    # if "roles" not in inspector.get_table_names():
    #     return

    # Создаём синхронный Session
    from sqlalchemy.orm import Session
    session = Session(bind=connection)

    try:
        for data in BASE_ROLES:
            exists = session.execute(
                select(Role).where(Role.name == data["name"])
            ).scalar_one_or_none()

            if not exists:
                session.add(Role(**data))

        session.commit()
    except Exception:
        session.rollback()
        raise
    finally:
        session.close()
