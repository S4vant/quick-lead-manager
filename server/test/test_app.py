import pytest
from unittest.mock import AsyncMock

from app.core import rabbit


@pytest.mark.asyncio
async def test_health_and_cors(client):
    root = await client.get("/")
    assert root.status_code == 200
    assert root.json() == {"status": "OK"}

    preflight = await client.options(
        "/api/v1/projects/",
        headers={
            "Origin": "http://localhost:3000",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert preflight.status_code == 200
    assert preflight.headers["access-control-allow-origin"] == "http://localhost:3000"

    production_preflight = await client.options(
        "/api/v1/projects/",
        headers={
            "Origin": "https://s4vant.ddns.net",
            "Access-Control-Request-Method": "GET",
        },
    )
    assert production_preflight.status_code == 200
    assert production_preflight.headers["access-control-allow-origin"] == "https://s4vant.ddns.net"


@pytest.mark.asyncio
async def test_project_and_lead_request_validation(client):
    invalid_project = await client.post("/api/v1/projects/", json={})
    assert invalid_project.status_code == 422

    invalid_lead = await client.post(
        "/api/v1/leads/",
        json={"project_id": "not-an-id"},
    )
    assert invalid_lead.status_code == 422


@pytest.mark.asyncio
async def test_rabbit_connection_waits_for_broker(monkeypatch, capsys):
    connection = object()
    connect_robust = AsyncMock(return_value=connection)
    monkeypatch.setattr(rabbit.aio_pika, "connect_robust", connect_robust)

    assert await rabbit.get_connection() is connection

    connect_robust.assert_awaited_once_with(rabbit.RABBIT_URL, fail_fast=False)
    assert rabbit.RABBIT_URL not in capsys.readouterr().out
