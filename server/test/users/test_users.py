import pytest


@pytest.mark.asyncio
async def test_user_crud_and_password_is_not_exposed(client, user):
    user_id = user["id"]
    assert "password_hash" not in user

    listed = await client.get("/api/v1/users/")
    assert listed.status_code == 200
    assert [item["id"] for item in listed.json()] == [user_id]

    fetched = await client.get(f"/api/v1/users/{user_id}")
    assert fetched.status_code == 200
    assert fetched.json()["email"] == "fixture@example.com"

    updated = await client.put(
        f"/api/v1/users/{user_id}",
        json={"first_name": "Updated", "is_active": False},
    )
    assert updated.status_code == 200
    assert updated.json()["first_name"] == "Updated"
    assert updated.json()["is_active"] is False

    deleted = await client.delete(f"/api/v1/users/{user_id}")
    assert deleted.status_code == 204
    assert deleted.content == b""
    assert (await client.get(f"/api/v1/users/{user_id}")).status_code == 404
    assert (await client.delete(f"/api/v1/users/{user_id}")).status_code == 404


@pytest.mark.asyncio
async def test_user_validation_and_duplicate_email(client, user):
    duplicate = await client.post(
        "/api/v1/users/",
        json={"email": user["email"], "password": "secure-pass"},
    )
    assert duplicate.status_code == 400

    invalid = await client.post(
        "/api/v1/users/",
        json={"email": "not-an-email", "password": "short"},
    )
    assert invalid.status_code == 422


@pytest.mark.asyncio
async def test_user_project_lead_and_role_relations(client, project, user):
    user_id = user["id"]
    project_id = project["id"]
    await client.put(f"/api/v1/projects/{project_id}/users/{user_id}")
    lead = await client.post(
        "/api/v1/leads/",
        json={"project_id": project_id, "name": "Assigned lead"},
    )
    assert lead.status_code == 200

    projects = await client.get(f"/api/v1/users/{user_id}/projects")
    assert projects.status_code == 200
    assert projects.json() == [{"id": project_id, "name": project["name"]}]

    leads = await client.get(f"/api/v1/users/{user_id}/leads")
    assert leads.status_code == 200
    assert [item["id"] for item in leads.json()] == [lead.json()["id"]]

    by_role = await client.get("/api/v1/users/role/client")
    assert by_role.status_code == 200
    assert [item["id"] for item in by_role.json()] == [user_id]
    assert (await client.get("/api/v1/users/999/projects")).status_code == 404
    assert (await client.get("/api/v1/users/999/leads")).status_code == 404


@pytest.mark.asyncio
async def test_user_registration_rejects_missing_role(client):
    response = await client.post(
        "/api/v1/auth/register",
        json={"email": "missing-role@example.com", "password": "secure-pass", "role_id": 999},
    )
    assert response.status_code == 400
