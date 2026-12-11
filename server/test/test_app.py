import pytest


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


@pytest.mark.asyncio
async def test_project_and_lead_request_validation(client):
    invalid_project = await client.post("/api/v1/projects/", json={})
    assert invalid_project.status_code == 422

    invalid_lead = await client.post(
        "/api/v1/leads/",
        json={"project_id": "not-an-id"},
    )
    assert invalid_lead.status_code == 422
