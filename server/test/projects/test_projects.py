import pytest

@pytest.mark.asyncio
async def test_create_project(client_with_db):
    data = {"name": "Project A", "description": "test"}
    resp = await client_with_db.post("/projects", json=data)
    assert resp.status_code == 201
    assert resp.json()["name"] == "Project A"


@pytest.mark.asyncio
async def test_update_project(client_with_db):
    create = await client_with_db.post("/projects", json={
        "name": "Old",
        "description": "desc"
    })
    pid = create.json()["id"]

    update = await client_with_db.put(f"/projects/{pid}", json={"name": "New"})
    assert update.status_code == 200
    assert update.json()["name"] == "New"
