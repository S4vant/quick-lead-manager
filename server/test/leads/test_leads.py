import pytest


@pytest.mark.asyncio
async def test_lead_crud_and_filters(client, project):
    project_id = project["id"]
    first = await client.post(
        "/api/v1/leads/",
        json={
            "project_id": project_id,
            "name": "Alice Example",
            "email": "alice@example.com",
            "phone": "+123456789",
            "dynamic_fields": {"source": "web"},
        },
    )
    second = await client.post(
        "/api/v1/leads/",
        json={"project_id": project_id, "name": "Bob Example", "status": "contacted"},
    )
    assert first.status_code == 200
    assert first.json()["project"]["id"] == project_id
    assert second.status_code == 200

    filtered = await client.get("/api/v1/leads/?name=alice&status=new")
    assert filtered.status_code == 200
    assert [item["id"] for item in filtered.json()] == [first.json()["id"]]

    fetched = await client.get(f"/api/v1/leads/{first.json()['id']}")
    assert fetched.status_code == 200
    assert fetched.json()["dynamic_fields"] == {"source": "web"}

    updated = await client.patch(
        f"/api/v1/leads/{first.json()['id']}",
        json={"status": "qualified", "comment": "Follow up"},
    )
    assert updated.status_code == 200
    assert updated.json()["status"] == "qualified"
    assert updated.json()["name"] == "Alice Example"

    deleted = await client.delete(f"/api/v1/leads/{second.json()['id']}")
    assert deleted.status_code == 200
    assert deleted.json() == {"message": "Lead deleted"}


@pytest.mark.asyncio
async def test_lead_invalid_project_and_missing_resources(client):
    invalid_project = await client.post(
        "/api/v1/leads/",
        json={"project_id": 999, "name": "Orphan"},
    )
    assert invalid_project.status_code == 400

    assert (await client.get("/api/v1/leads/999")).status_code == 404
    assert (await client.patch("/api/v1/leads/999", json={"name": "Missing"})).status_code == 404
    assert (await client.delete("/api/v1/leads/999")).status_code == 404


@pytest.mark.asyncio
async def test_lead_query_validation(client):
    assert (await client.get("/api/v1/leads/?skip=-1")).status_code == 422
    assert (await client.get("/api/v1/leads/?limit=501")).status_code == 422
