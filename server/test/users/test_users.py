import pytest

@pytest.mark.asyncio
async def test_create_user(client_with_db):
    data = {
        "email": "test@example.com",
        "password": "qwerty",
        "first_name": "John",
        "last_name": "Doe",
        "role_id": 1
    }

    response = await client_with_db.post("/api/v1/users/", json=data)
    assert response.status_code == 200
    assert response.json()["email"] == data["email"]


@pytest.mark.asyncio
async def test_get_user(client_with_db):
    # сначала создаём
    create_resp = await client_with_db.post("/api/v1/users/", json={
        "email": "u2@example.com",
        "password": "123456",
        "first_name": "Test",
        "last_name": "User",
        "role_id": 1
    })

    user_id = create_resp.json()["id"]

    # теперь получаем
    resp = await client_with_db.get(f"/api/v1/users/{user_id}")
    assert resp.status_code == 200
    assert resp.json()["id"] == user_id
