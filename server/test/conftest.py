import os
import sys
from pathlib import Path

import pytest_asyncio
from httpx import ASGITransport, AsyncClient
from sqlalchemy.ext.asyncio import AsyncSession, async_sessionmaker, create_async_engine

BASE_DIR = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(BASE_DIR))

os.environ.setdefault("POSTGRES_USER", "test")
os.environ.setdefault("POSTGRES_PASSWORD", "test")
os.environ.setdefault("POSTGRES_DB", "test")

from app.core.db import Base, get_db
from app.main import app
from app.models.permission import Permission
from app.models.role import Role

engine = create_async_engine("sqlite+aiosqlite:///:memory:")
TestingSessionLocal = async_sessionmaker(engine, expire_on_commit=False, class_=AsyncSession)


async def override_get_db():
    async with TestingSessionLocal() as session:
        yield session


@pytest_asyncio.fixture
async def client():
    async with engine.begin() as connection:
        await connection.run_sync(Base.metadata.drop_all)
        await connection.run_sync(Base.metadata.create_all)

    async with TestingSessionLocal() as session:
        session.add_all(
            [
                Role(id=1, name="manager", description="Full manager access"),
                Role(id=2, name="operator", description="Operational staff"),
                Role(id=3, name="client", description="Client account"),
                Permission(id=1, code="leads:read", description="Read leads"),
            ]
        )
        await session.commit()

    app.dependency_overrides[get_db] = override_get_db
    try:
        async with AsyncClient(
            transport=ASGITransport(app=app),
            base_url="http://test",
        ) as test_client:
            yield test_client
    finally:
        app.dependency_overrides.pop(get_db, None)


@pytest_asyncio.fixture
async def project(client):
    response = await client.post(
        "/api/v1/projects/",
        json={"name": "Test project", "description": "Fixture project"},
    )
    assert response.status_code == 200
    return response.json()


@pytest_asyncio.fixture
async def user(client):
    response = await client.post(
        "/api/v1/users/",
        json={
            "email": "fixture@example.com",
            "password": "secure-pass",
            "first_name": "Test",
            "last_name": "User",
        },
    )
    assert response.status_code == 201
    return response.json()
