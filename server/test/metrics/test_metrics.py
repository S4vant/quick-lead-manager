import pytest


@pytest.mark.asyncio
async def test_daily_metrics_include_created_records(client, project):
    user = await client.post(
        "/api/v1/users/",
        json={"email": "metrics@example.com", "password": "secure-pass"},
    )
    lead = await client.post(
        "/api/v1/leads/",
        json={"project_id": project["id"], "name": "Metric lead"},
    )
    assert user.status_code == 201
    assert lead.status_code == 200

    response = await client.get("/api/v1/metrics/?days=1")
    assert response.status_code == 200
    assert len(response.json()["data"]) == 1
    counts = response.json()["data"][0]
    assert counts["users_count"] == 1
    assert counts["projects_count"] == 1
    assert counts["leads_count"] == 1


@pytest.mark.asyncio
async def test_monthly_metrics_return_twelve_months(client):
    users = await client.get("/api/v1/metrics/users/")
    assert users.status_code == 200
    assert len(users.json()["data"]) == 12

    roles = await client.get("/api/v1/metrics/roles/")
    assert roles.status_code == 200
    assert len(roles.json()["data"]) == 12
