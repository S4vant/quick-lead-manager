import pytest


@pytest.mark.asyncio
async def test_role_crud_and_duplicate_name(client):
    listed = await client.get("/api/v1/roles/")
    assert listed.status_code == 200
    assert {role["name"] for role in listed.json()} == {"manager", "operator", "client"}

    created = await client.post(
        "/api/v1/roles/",
        json={
            "name": "auditor",
            "description": "Read-only access",
            "permissions": ["leads:read"],
        },
    )
    assert created.status_code == 200
    role_id = created.json()["id"]
    assert created.json()["permissions"] == [
        {"id": 1, "code": "leads:read", "description": "Read leads"}
    ]

    duplicate = await client.post("/api/v1/roles/", json={"name": "auditor"})
    assert duplicate.status_code == 400

    updated = await client.put(
        f"/api/v1/roles/{role_id}",
        json={"name": "reviewer", "description": "Updated description", "permissions": []},
    )
    assert updated.status_code == 200
    assert updated.json()["name"] == "reviewer"
    assert updated.json()["permissions"] == []

    assert (await client.get(f"/api/v1/roles/{role_id}")).json()["name"] == "reviewer"
    assert (await client.get("/api/v1/roles/by-name/reviewer")).status_code == 200

    deleted = await client.delete(f"/api/v1/roles/{role_id}")
    assert deleted.status_code == 200
    assert deleted.json() == {"detail": "Role deleted"}


@pytest.mark.asyncio
async def test_missing_role_returns_404(client):
    assert (await client.get("/api/v1/roles/999")).status_code == 404
    assert (
        await client.put(
            "/api/v1/roles/999",
            json={"name": "missing", "permissions": []},
        )
    ).status_code == 404
    assert (await client.delete("/api/v1/roles/999")).status_code == 404
    assert (await client.get("/api/v1/roles/by-name/missing")).status_code == 404
