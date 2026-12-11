import pytest


@pytest.mark.asyncio
async def test_project_crud_and_pagination(client, project):
    second = await client.post(
        "/api/v1/projects/",
        json={"name": "Second project", "status": "paused"},
    )
    assert second.status_code == 200
    assert second.json()["api_key"].startswith("sk_")

    listed = await client.get("/api/v1/projects/?skip=1&limit=1")
    assert listed.status_code == 200
    assert len(listed.json()) == 1

    updated = await client.put(
        f"/api/v1/projects/{project['id']}",
        json={"name": "Renamed project"},
    )
    assert updated.status_code == 200
    assert updated.json()["name"] == "Renamed project"
    assert updated.json()["description"] == project["description"]

    fetched = await client.get(f"/api/v1/projects/{project['id']}")
    assert fetched.status_code == 200
    assert fetched.json()["id"] == project["id"]

    deleted = await client.delete(f"/api/v1/projects/{second.json()['id']}")
    assert deleted.status_code == 200
    assert deleted.json() == {"status": "deleted"}


@pytest.mark.asyncio
async def test_project_missing_resources_return_404(client):
    assert (await client.get("/api/v1/projects/999")).status_code == 404
    assert (await client.put("/api/v1/projects/999", json={"name": "Missing"})).status_code == 404
    assert (await client.delete("/api/v1/projects/999")).status_code == 404


@pytest.mark.asyncio
async def test_project_user_assignment(client, project, user):
    project_id = project["id"]
    user_id = user["id"]

    added = await client.put(f"/api/v1/projects/{project_id}/users/{user_id}")
    assert added.status_code == 200
    assert (await client.get(f"/api/v1/projects/{project_id}/users")).json()[0]["id"] == user_id

    removed = await client.delete(f"/api/v1/projects/{project_id}/users/{user_id}")
    assert removed.status_code == 200
    assert (await client.get(f"/api/v1/projects/{project_id}/users")).json() == []

    assert (await client.put("/api/v1/projects/999/users/999")).status_code == 400


@pytest.mark.asyncio
async def test_project_leads_route(client, project):
    lead = await client.post(
        "/api/v1/leads/",
        json={"project_id": project["id"], "name": "Project lead"},
    )
    assert lead.status_code == 200

    response = await client.get(f"/api/v1/projects/{project['id']}/leads")
    assert response.status_code == 200
    assert [item["id"] for item in response.json()] == [lead.json()["id"]]
