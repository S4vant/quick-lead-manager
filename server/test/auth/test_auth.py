import pytest


@pytest.mark.asyncio
async def test_register_login_current_user_and_logout(client):
    registration = await client.post(
        "/api/v1/auth/register",
        json={
            "email": "auth@example.com",
            "password": "secure-pass",
            "first_name": "Auth",
            "last_name": "User",
        },
    )
    assert registration.status_code == 201
    assert "password_hash" not in registration.json()

    duplicate = await client.post(
        "/api/v1/auth/register",
        json={"email": "auth@example.com", "password": "secure-pass"},
    )
    assert duplicate.status_code == 400

    login = await client.post(
        "/api/v1/auth/login",
        json={"email": "auth@example.com", "password": "secure-pass"},
    )
    assert login.status_code == 200
    assert login.json() == {"message": "logged in"}
    assert "session_id" in login.cookies
    assert "httponly" in login.headers["set-cookie"].lower()

    token = login.cookies["session_id"]
    session_cookie = {"Cookie": f"session_id={token}"}
    current_user = await client.get("/api/v1/auth/me", headers=session_cookie)
    assert current_user.status_code == 200
    assert current_user.json()["email"] == "auth@example.com"

    logout = await client.post("/api/v1/auth/logout", headers=session_cookie)
    assert logout.status_code == 200
    assert logout.json() == {"message": "logged out"}
    expired_session = await client.get("/api/v1/auth/me", headers=session_cookie)
    assert expired_session.status_code == 401


@pytest.mark.asyncio
async def test_auth_rejects_missing_or_invalid_credentials(client, user):
    missing_cookie = await client.get("/api/v1/auth/me")
    assert missing_cookie.status_code == 401

    invalid_cookie = await client.get(
        "/api/v1/auth/me",
        headers={"Cookie": "session_id=not-a-session"},
    )
    assert invalid_cookie.status_code == 401

    wrong_password = await client.post(
        "/api/v1/auth/login",
        json={"email": user["email"], "password": "wrong-pass"},
    )
    assert wrong_password.status_code == 401
